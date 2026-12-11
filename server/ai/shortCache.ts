/**
 * A short-lived, per-process cache for the reads an AI route repeats.
 *
 * WHY THIS EXISTS
 * ---------------
 * The deployed application runs on Cloudflare Workers, which caps the number
 * of subrequests one invocation may make. Every Supabase read is a subrequest,
 * and a route that loads the same record twice (once for the match report and
 * once for the writing) spends that budget on the same rows. The tailored-CV
 * route ran out of it and answered "Too many subrequests by single Worker
 * invocation" — a failure the candidate saw as "the CV could not be written".
 *
 * The cache is deliberately tiny: one process, a few seconds, one entry per
 * key. It exists to stop a request paying twice for the same read, not to be a
 * source of truth. Anything that changes a record clears the user's entries.
 */

interface Entry {
  value: unknown;
  expiresAt: number;
}

const entries = new Map<string, Entry>();

/** How long a cached read may be reused. */
export const SHORT_CACHE_TTL_MS = 30_000;

/**
 * The value for `key`, computed once per TTL.
 *
 * A rejected load is never cached: a transient failure must be retried by the
 * next caller rather than repeated for everybody.
 */
export async function cached<T>(key: string, load: () => Promise<T>): Promise<T> {
  const hit = entries.get(key);
  if (hit && hit.expiresAt > Date.now()) return hit.value as T;

  const value = await load();
  entries.set(key, { value, expiresAt: Date.now() + SHORT_CACHE_TTL_MS });
  // A small map that cannot grow without bound in a long-lived process.
  if (entries.size > 200) {
    const now = Date.now();
    for (const [entryKey, entry] of entries) {
      if (entry.expiresAt <= now) entries.delete(entryKey);
    }
  }
  return value;
}

/** Drops every cached read for one user, after that user's record changed. */
export function clearUserCache(userId: string): void {
  for (const key of entries.keys()) {
    if (key.includes(userId)) entries.delete(key);
  }
}

/** Drops everything. Used by the tests. */
export function clearShortCache(): void {
  entries.clear();
}
