// Quota handling for the Gemini-backed routes.
//
// The provider enforces a hard daily quota per project and per model (20
// generate-content requests a day on the free tier). Two things follow:
//
//  1. A provider 429 must NOT be flattened into a generic 503. "Come back in
//     15 hours" and "try again in 30 seconds" are different problems, and the
//     client and any monitoring need to be able to tell them apart.
//  2. The application needs its own daily budget that mirrors the provider's
//     cap, so a single user cannot spend the whole project's allowance and
//     lock everybody else out for the rest of the day.
//
// The budget therefore has TWO tiers:
//
//   * a per-USER allowance, so one person cannot drain the project;
//   * a per-PROJECT allowance, so the application fails fast with its own
//     clear message before the provider starts rejecting requests.
//
// The per-user allowance is deliberately smaller than the per-project one, so
// a second user always has headroom left when the first one has spent theirs.
//
// WHERE THE COUNT IS KEPT
// -----------------------
// The count is kept in the database, because the API runs as a Cloudflare
// Pages Function and every Worker isolate has its own memory. A counter in a
// JavaScript `Map` is a counter per isolate, so the project's daily cap would
// be the cap multiplied by the number of isolates serving traffic — and the
// whole point of the project cap is that it is a hard ceiling.
//
// The two allowances are counted together, in one call. A request that is
// refused by the user's allowance consumes nothing: it does not spend the
// user's allowance either, and it does not spend the project's allowance on
// the user's behalf.
//
// While the counters are not reachable the budget is counted in the process
// instead. That is the behaviour the application had before, and it is
// reported rather than hidden.

import { consumeRateLimits, releaseRateLimits } from '../rateLimit/store.ts';
import type { RateLimitRule } from '../rateLimit/rules.ts';

/** Matches the provider's daily-request quota error. */
export function isQuotaError(error: unknown): boolean {
  if (!error) return false;
  const status =
    (error as { status?: number; statusCode?: number })?.status ??
    (error as { status?: number; statusCode?: number })?.statusCode;
  if (status === 429) return true;
  const message = String((error as { message?: unknown })?.message ?? error ?? '');
  return (
    message.includes('RESOURCE_EXHAUSTED') ||
    message.includes('429') ||
    /quota/i.test(message)
  );
}

/**
 * Extracts the provider's retry delay, in seconds.
 *
 * The provider reports it as "Please retry in 14h49m36s" in the error
 * message, so that is the primary source. Falls back to the full day.
 */
export function quotaRetryAfterSeconds(error: unknown, fallbackSeconds = 3600): number {
  const message = String((error as { message?: unknown })?.message ?? error ?? '');
  const match = /retry in (\d+)h(?:(\d+)m)?(?:(\d+)s)?/i.exec(message);
  if (match) {
    const hours = Number(match[1] ?? 0);
    const minutes = Number(match[2] ?? 0);
    const seconds = Number(match[3] ?? 0);
    const total = hours * 3600 + minutes * 60 + seconds;
    if (total > 0) return total;
  }
  return fallbackSeconds;
}

/**
 * The provider's free-tier daily cap is 20 requests per model.
 *
 * The project allowance is set to that cap so the application stops cleanly
 * before the provider starts refusing requests, and the per-user allowance is
 * three lower so one user cannot take the whole project allowance.
 */
export const AI_DAILY_LIMIT = Number(process.env.AI_DAILY_LIMIT ?? 15);
export const AI_PROJECT_DAILY_LIMIT = Number(process.env.AI_PROJECT_DAILY_LIMIT ?? 20);

const DAY_MS = 24 * 60 * 60 * 1000;

/** Which allowance rejected the request. */
export type AiBudgetScope = 'user' | 'project';

export interface AiBudgetDecision {
  allowed: boolean;
  /** Seconds until the allowance resets. Only meaningful when blocked. */
  retryAfterSeconds: number;
  /** The allowance that rejected the request. */
  scope: AiBudgetScope;
  /** The limit that applied. */
  limit: number;
  /** How much of that allowance was already spent. */
  used: number;
  /** Where the count was kept. */
  source: 'database' | 'memory';
}

export interface AiBudgetOptions {
  /** Per-user allowance. Defaults to AI_DAILY_LIMIT. */
  userLimit?: number;
  /** Per-project allowance. Defaults to AI_PROJECT_DAILY_LIMIT. */
  projectLimit?: number;
  /**
   * How many units this call costs.
   *
   * A route that makes more than one model call spends more than one unit: the
   * allowance has to reflect the requests that actually reach the provider, or
   * one route would be able to make far more calls than its allowance says it
   * can. Defaults to 1.
   */
  count?: number;
}

/** The rule the personal allowance is counted in. */
function userRule(limit: number, count: number): RateLimitRule {
  return {
    namespace: 'ai-daily-user',
    limit,
    windowMs: DAY_MS,
    subject: 'user',
    cost: count,
  };
}

/** The rule the shared allowance is counted in. */
function projectRule(limit: number, count: number): RateLimitRule {
  return {
    namespace: 'ai-daily-project',
    limit,
    windowMs: DAY_MS,
    subject: 'project',
    cost: count,
  };
}

/**
 * Consumes units of the daily AI budget.
 *
 * Both allowances are checked before either is incremented, so a request that
 * is rejected does not count against the allowance that rejected it, and it
 * does not count against the other allowance either.
 *
 * @param userId The verified caller. When absent, only the project allowance
 *               applies.
 */
export async function consumeDailyAiBudget(
  userId?: string | null,
  options: AiBudgetOptions = {}
): Promise<AiBudgetDecision> {
  const userLimit = Number(options.userLimit ?? AI_DAILY_LIMIT);
  const projectLimit = Number(options.projectLimit ?? AI_PROJECT_DAILY_LIMIT);
  const count = Math.max(1, Math.floor(Number(options.count ?? 1)) || 1);

  const entries: Array<{ rule: RateLimitRule; identity: string }> = [];

  if (userId) {
    entries.push({ rule: userRule(userLimit, count), identity: userId });
  }
  entries.push({ rule: projectRule(projectLimit, count), identity: 'project' });

  const decisions = await consumeRateLimits(entries);
  const source = decisions[0]?.source ?? 'memory';

  // The personal allowance is checked first, so the message names the
  // allowance the caller can actually act on.
  const userDecision = decisions.find(
    (decision) => decision.namespace === 'ai-daily-user'
  );
  if (userDecision && !userDecision.allowed) {
    return {
      allowed: false,
      retryAfterSeconds: userDecision.retryAfterSeconds,
      scope: 'user',
      limit: userDecision.limit,
      used: userDecision.used,
      source,
    };
  }

  const projectDecision = decisions.find(
    (decision) => decision.namespace === 'ai-daily-project'
  );
  if (projectDecision && !projectDecision.allowed) {
    return {
      allowed: false,
      retryAfterSeconds: projectDecision.retryAfterSeconds,
      scope: 'project',
      limit: projectDecision.limit,
      used: projectDecision.used,
      source,
    };
  }

  return {
    allowed: true,
    retryAfterSeconds: 0,
    scope: 'project',
    limit: projectLimit,
    used: projectDecision?.used ?? 0,
    source,
  };
}

/**
 * Gives units back to the daily budget.
 *
 * Used when the provider rejected the call with a quota error: the provider
 * did not serve that request, so it must not count against the application's
 * allowance either. Otherwise an exhausted provider would drain the app's
 * budget as well, and the app would keep saying "try again tomorrow" for a
 * reason that has nothing to do with the app's own limit.
 */
export async function refundDailyAiBudget(userId?: string | null, count = 1): Promise<void> {
  const units = Math.max(1, Math.floor(Number(count)) || 1);

  const entries: Array<{ rule: RateLimitRule; identity: string }> = [];
  if (userId) {
    entries.push({ rule: userRule(AI_DAILY_LIMIT, units), identity: userId });
  }
  entries.push({ rule: projectRule(AI_PROJECT_DAILY_LIMIT, units), identity: 'project' });

  await releaseRateLimits(entries);
}

/**
 * Current usage of the daily budget, for diagnostics.
 *
 * The count is read by counting zero units, which leaves it exactly as it
 * was and still reports what it is.
 */
export async function dailyAiBudgetUsage(
  scope: string
): Promise<{ used: number; limit: number; resetAt: number }> {
  const isProject = scope === 'project';
  const rule = isProject
    ? projectRule(AI_PROJECT_DAILY_LIMIT, 0)
    : userRule(AI_DAILY_LIMIT, 0);

  const decisions = await consumeRateLimits([
    { rule, identity: isProject ? 'project' : `usage:${scope}` },
  ]);
  const decision = decisions[0];

  return {
    used: decision?.used ?? 0,
    limit: isProject ? AI_PROJECT_DAILY_LIMIT : AI_DAILY_LIMIT,
    resetAt: Date.now() + DAY_MS,
  };
}
