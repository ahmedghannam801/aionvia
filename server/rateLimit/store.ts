// The counters.
//
// The counters live in the database, because the database is the one thing
// every Worker isolate agrees on. A counter kept in a JavaScript `Map` is a
// counter per isolate, and the effective limit is the configured limit
// multiplied by the number of isolates that happen to be serving traffic.
//
// WHAT HAPPENS WHEN THE COUNTERS ARE NOT THERE YET
// -------------------------------------------------
// The counters arrive with a database migration, and a migration is applied
// on its own schedule. The application must not break in the window between
// the deployment and the migration, so the store falls back to an in-process
// counter when the database cannot be reached or does not have the function
// yet.
//
// The fallback is not a silent one. It is logged, it is reported in the
// decision, and the administration view can show which limits are currently
// being counted per isolate. The fallback is the behaviour the application
// had before this change; the distributed counter is the improvement.

import { createHash } from 'node:crypto';

import { getSupabaseServer } from '../db/supabase.ts';
import { metrics } from '../observability/telemetry.ts';
import type { RateLimitDecision, RateLimitRule, RateLimitSubject } from './rules.ts';

/**
 * How the fallback counter behaves.
 *
 * It is the same fixed window as the database counter: the window starts at
 * the first request and is not restarted by a request that arrives later.
 */
interface MemoryBucket {
  used: number;
  resetAt: number;
}

/**
 * The in-process fallback counters.
 *
 * They are bounded on purpose. An isolate that serves a lot of distinct
 * callers must not grow this map for ever, so the oldest buckets are dropped
 * when the map grows past its ceiling.
 */
const memoryBuckets = new Map<string, MemoryBucket>();

const MEMORY_BUCKET_CEILING = 5_000;

/** When the last sweep ran. The sweep removes the buckets that expired. */
let lastMemorySweep = Date.now();

function sweepMemoryBuckets(now: number): void {
  if (now - lastMemorySweep < 60_000) return;
  lastMemorySweep = now;
  for (const [key, bucket] of memoryBuckets) {
    if (bucket.resetAt <= now) memoryBuckets.delete(key);
  }
}

/**
 * The in-process fallback counter.
 *
 * It reads the bucket and reports what the count would be. The count is only
 * changed by `applyMemoryUsage`, so that a set of rules can be decided
 * together: a rule that is refused must not consume anything.
 */
function readMemoryBucket(
  key: string,
  limit: number,
  windowMs: number,
  cost: number
): { allowed: boolean; used: number; resetAt: number } {
  const now = Date.now();
  sweepMemoryBuckets(now);

  let bucket = memoryBuckets.get(key);
  if (!bucket || bucket.resetAt <= now) {
    bucket = { used: 0, resetAt: now + windowMs };
    memoryBuckets.set(key, bucket);
  }

  if (memoryBuckets.size > MEMORY_BUCKET_CEILING) {
    // The map is only allowed to grow to the ceiling. The bucket that has been
    // around the longest is the one that goes.
    const oldest = memoryBuckets.keys().next();
    if (!oldest.done) memoryBuckets.delete(oldest.value);
  }

  if (bucket.used + cost > limit) {
    return { allowed: false, used: bucket.used, resetAt: bucket.resetAt };
  }

  return { allowed: true, used: bucket.used + cost, resetAt: bucket.resetAt };
}

/** Writes the counts of a set of rules that was allowed as a whole. */
function applyMemoryUsage(
  updates: Array<{ key: string; used: number; resetAt: number }>
): void {
  for (const update of updates) {
    memoryBuckets.set(update.key, { used: update.used, resetAt: update.resetAt });
  }
}

function releaseInMemory(key: string, cost: number): void {
  const bucket = memoryBuckets.get(key);
  if (!bucket) return;
  bucket.used = Math.max(0, bucket.used - cost);
}

/**
 * The salt for the address digest.
 *
 * The salt is optional. Without it the digest is a plain SHA-256 of the
 * address, which is enough to keep the address out of the table but can be
 * reversed by anyone who wants to: there are only so many addresses.
 *
 * `RATE_LIMIT_HASH_KEY` makes the digest un-reversible. It is a server
 * secret; it never reaches the browser, and changing it resets the counters
 * once, which is harmless.
 */
function addressSalt(): string {
  return (process.env.RATE_LIMIT_HASH_KEY ?? '').trim();
}

/**
 * A digest of the caller's address.
 *
 * The table never receives an address. It receives this, which cannot be
 * turned back into one without the salt.
 */
export function addressDigest(address: string): string {
  return createHash('sha256')
    .update(`${addressSalt()}:${address}`)
    .digest('hex')
    .slice(0, 32);
}

/**
 * The bucket a rule is counted in.
 *
 * The namespace keeps two different limits apart, and the identity keeps two
 * different callers apart.
 */
export function bucketKey(namespace: string, subject: RateLimitSubject, identity: string): string {
  switch (subject) {
    case 'user':
      return `${namespace}:user:${identity}`;
    case 'address':
      return `${namespace}:address:${addressDigest(identity)}`;
    case 'project':
    default:
      return `${namespace}:project`;
  }
}

/** How many times the fallback has been used. Reported to the operator. */
let fallbackCount = 0;

/** Whether the last attempt used the database. */
let lastSource: 'database' | 'memory' = 'database';

export function rateLimitStoreState(): {
  source: 'database' | 'memory';
  fallbackCount: number;
  memoryBuckets: number;
} {
  return { source: lastSource, fallbackCount, memoryBuckets: memoryBuckets.size };
}

function decisionFrom(
  namespace: string,
  limit: number,
  allowed: boolean,
  used: number,
  resetAt: number,
  source: 'database' | 'memory'
): RateLimitDecision {
  return {
    allowed,
    limit,
    used,
    remaining: Math.max(limit - used, 0),
    retryAfterSeconds: Math.max(1, Math.ceil((resetAt - Date.now()) / 1000)),
    source,
    namespace,
  };
}

/**
 * Counts one or more rules and answers with a decision for each.
 *
 * All the rules are counted in one call, so a route that has two limits does
 * not pay for two round trips.
 */
/**
 * Counts a set of rules in this process.
 *
 * This is the fallback the application uses when the database counters are
 * not reachable. It follows the same rules as the database version: the set
 * is decided together, and a rule that is refused consumes nothing.
 */
export function consumeRateLimitsLocally(
  entries: Array<{ rule: RateLimitRule; identity: string }>
): RateLimitDecision[] {
  const prepared = entries.map(({ rule, identity }) => ({
    rule,
    key: bucketKey(rule.namespace, rule.subject, identity),
  }));
  const ordered = [...prepared].sort((a, b) => (a.key < b.key ? -1 : a.key > b.key ? 1 : 0));

  const outcomes = ordered.map(({ rule, key }) => {
    const limit = rule.limit;
    if (limit <= 0) {
      return {
        key,
        namespace: rule.namespace,
        limit: 0,
        outcome: { allowed: true, used: 0, resetAt: Date.now() + rule.windowMs },
      };
    }
    return {
      key,
      namespace: rule.namespace,
      limit,
      outcome: readMemoryBucket(
        key,
        limit,
        rule.windowMs,
        Math.max(1, Math.floor(rule.cost ?? 1))
      ),
    };
  });

  const allAllowed = outcomes.every((entry) => entry.outcome.allowed);

  if (allAllowed) {
    applyMemoryUsage(
      outcomes.map((entry) => ({
        key: entry.key,
        used: entry.outcome.used,
        resetAt: entry.outcome.resetAt,
      }))
    );
  }

  return outcomes.map((entry) =>
    decisionFrom(
      entry.namespace,
      entry.limit,
      entry.outcome.allowed,
      entry.outcome.used,
      entry.outcome.resetAt,
      'memory'
    )
  );
}

/**
 * Counts one or more rules and answers with a decision for each.
 *
 * All the rules are counted in one call, so a route that has two limits does
 * not pay for two round trips.
 */
export async function consumeRateLimits(
  entries: Array<{ rule: RateLimitRule; identity: string }>
): Promise<RateLimitDecision[]> {
  if (entries.length === 0) return [];

  const prepared = entries.map(({ rule, identity }) => ({
    rule,
    key: bucketKey(rule.namespace, rule.subject, identity),
  }));

  // The rules are sorted by key before they are sent, so two requests with
  // the same rules take the database locks in the same order and cannot
  // deadlock.
  const ordered = [...prepared].sort((a, b) => (a.key < b.key ? -1 : a.key > b.key ? 1 : 0));

  try {
    const supabase = getSupabaseServer();
    const { data, error } = await supabase.rpc('consume_rate_limits', {
      p_rules: ordered.map(({ rule, key }) => ({
        key,
        limit: rule.limit,
        windowSeconds: Math.max(1, Math.round(rule.windowMs / 1000)),
        cost: Math.max(1, Math.floor(rule.cost ?? 1)),
      })),
    });

    if (error) throw new Error(error.message);
    if (!Array.isArray(data)) throw new Error('the counter did not answer with a list');

    lastSource = 'database';

    return ordered.map(({ rule, key }) => {
      const answer = (data as Array<Record<string, unknown>>).find(
        (entry) => entry.key === key
      );
      const resetAt = Number(answer?.reset_at ? new Date(String(answer.reset_at)).getTime() : Date.now());
      return decisionFrom(
        rule.namespace,
        Number(answer?.limit ?? rule.limit),
        answer?.allowed === true,
        Number(answer?.used ?? 0),
        resetAt,
        'database'
      );
    });
  } catch (error) {
    // The counters are not reachable or are not there yet. The application
    // keeps working on its own counters, and says so.
    fallbackCount += 1;
    lastSource = 'memory';
    metrics.rateLimitFallbacks.inc({ namespace: 'all' });
    console.warn(
      'The rate-limit counters are not available; counting in this process instead.',
      error instanceof Error ? error.message : error
    );

    return consumeRateLimitsLocally(entries);
  }
}

/**
 * Gives units back.
 *
 * A unit that was counted but never spent has to come back, or a caller pays
 * for a request that was refused for a reason that was not theirs.
 */
export async function releaseRateLimits(
  entries: Array<{ rule: RateLimitRule; identity: string }>
): Promise<void> {
  if (entries.length === 0) return;

  const prepared = entries.map(({ rule, identity }) => ({
    rule,
    key: bucketKey(rule.namespace, rule.subject, identity),
  }));
  const ordered = [...prepared].sort((a, b) => (a.key < b.key ? -1 : a.key > b.key ? 1 : 0));

  try {
    const supabase = getSupabaseServer();
    const { error } = await supabase.rpc('release_rate_limits', {
      p_rules: ordered.map(({ rule, key }) => ({
        key,
        cost: Math.max(1, Math.floor(rule.cost ?? 1)),
      })),
    });
    if (error) throw new Error(error.message);
  } catch (error) {
    for (const { rule, key } of ordered) {
      releaseInMemory(key, Math.max(1, Math.floor(rule.cost ?? 1)));
    }
    console.warn(
      'The rate-limit counters could not be released; the units stay counted.',
      error instanceof Error ? error.message : error
    );
  }
}

/**
 * Deletes the counters whose window has ended.
 *
 * Called by the background worker, so the table holds the counters of the
 * last hour and no more.
 */
export async function pruneRateLimitCounters(): Promise<number | null> {
  try {
    const supabase = getSupabaseServer();
    const { data, error } = await supabase.rpc('prune_rate_limit_counters', {
      p_older_than_seconds: 3600,
    });
    if (error) throw new Error(error.message);
    return typeof data === 'number' ? data : null;
  } catch (error) {
    console.warn(
      'The rate-limit counters could not be pruned.',
      error instanceof Error ? error.message : error
    );
    return null;
  }
}
