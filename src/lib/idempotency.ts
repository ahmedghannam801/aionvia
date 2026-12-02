// The key that says which operation a write is.
//
// WHAT IT IS FOR
// --------------
// A write that is sent twice must not happen twice. The way to say "this is
// the same operation" is a key: the first request carries it and creates the
// row, a retry carries the same key and is answered with the row that is
// already there.
//
// THE KEY COMES FROM THE CALLER, NOT FROM THE CONTENT
// ---------------------------------------------------
// A key built from what the request says ("company + role") would refuse a
// second, genuine application to the same company — two different things the
// candidate did, which look identical from the outside. So the key is
// random: it names an operation, it does not describe one.
//
// A RETRY IS THE SAME OPERATION
// -----------------------------
// A retry happens when the candidate pressed "add" and the answer never
// arrived: the network dropped it, the phone lost signal, the tab was
// closed. The candidate presses "add" again with the same details.
//
// Those two presses are the same operation. This module keeps the key of an
// attempt that FAILED, and hands the same key to the next identical attempt.
// So the retry is answered with the application that already exists, instead
// of creating a second one.
//
// Why it is safe to reuse the key after a failure:
//
//   * The failed attempt created nothing. The retry creates the row. Same
//     key or not, the result is one row.
//   * The failed attempt DID create the row, and only the answer was lost.
//     The retry is answered with that row — which is exactly what the
//     candidate wanted to see.
//
// Either way the candidate ends up with one application, not two.
//
// A SUCCESSFUL ATTEMPT FORGETS ITS KEY
// -------------------------------------
// Once an attempt has succeeded there is nothing to retry, so the key is
// dropped. A second, deliberate application to the same company is then a
// new operation and gets a new key — it is a second row, as it should be.
//
// The memory is small and short-lived: a key is forgotten after
// FORGET_AFTER_MS, so a failure this morning does not pin the key of an
// application the candidate makes this evening.

/** How long a failed attempt keeps its key. */
const FORGET_AFTER_MS = 15 * 60 * 1000;

/** How many failed attempts are remembered at once. */
const MAX_REMEMBERED = 32;

interface RememberedAttempt {
  key: string;
  at: number;
}

/** The failed attempts that are waiting to be retried, by request fingerprint. */
const remembered = new Map<string, RememberedAttempt>();

/**
 * A random key for one operation.
 *
 * The randomness is the point: the key names an operation without saying what
 * that operation contains.
 */
export function newIdempotencyKey(): string {
  const globalCrypto = typeof globalThis !== 'undefined' ? globalThis.crypto : undefined;
  if (globalCrypto && typeof globalCrypto.randomUUID === 'function') {
    return globalCrypto.randomUUID();
  }
  if (globalCrypto && typeof globalCrypto.getRandomValues === 'function') {
    const bytes = globalCrypto.getRandomValues(new Uint8Array(16));
    return Array.from(bytes)
      .map((byte) => byte.toString(16).padStart(2, '0'))
      .join('');
  }
  // The last resort, for an environment with no Web Crypto at all.
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`;
}

/**
 * What a request contains, in a form that is the same for the same request.
 *
 * The keys are sorted, so two requests that carry the same details in a
 * different order are the same request.
 */
export function requestFingerprint(payload: unknown): string {
  return stableStringify(payload);
}

/** JSON with the keys of every object in sorted order. */
function stableStringify(value: unknown): string {
  if (value === null || typeof value !== 'object') return JSON.stringify(value) ?? 'null';
  if (Array.isArray(value)) return `[${value.map(stableStringify).join(',')}]`;
  const entries = Object.entries(value as Record<string, unknown>)
    .filter(([, item]) => item !== undefined)
    .sort(([left], [right]) => (left < right ? -1 : left > right ? 1 : 0))
    .map(([key, item]) => `${JSON.stringify(key)}:${stableStringify(item)}`);
  return `{${entries.join(',')}}`;
}

/**
 * The key for the operation this request describes.
 *
 * A request that matches an attempt that failed gets that attempt's key, so
 * the retry is the same operation. Anything else gets a new key.
 */
export function idempotencyKeyFor(payload: unknown): string {
  const fingerprint = requestFingerprint(payload);
  pruneExpired();

  const previous = remembered.get(fingerprint);
  if (previous) {
    previous.at = Date.now();
    return previous.key;
  }

  const key = newIdempotencyKey();
  remember(fingerprint, key);
  return key;
}

/**
 * The attempt succeeded: nothing is waiting to be retried, so the key is
 * dropped and a later, deliberate attempt starts a new operation.
 */
export function forgetIdempotencyKey(payload: unknown): void {
  remembered.delete(requestFingerprint(payload));
}

/** Drops the keys of attempts that failed too long ago to be retried. */
function pruneExpired(): void {
  const cutoff = Date.now() - FORGET_AFTER_MS;
  for (const [fingerprint, attempt] of remembered) {
    if (attempt.at < cutoff) remembered.delete(fingerprint);
  }
  while (remembered.size > MAX_REMEMBERED) {
    const oldest = remembered.keys().next();
    if (oldest.done) break;
    remembered.delete(oldest.value);
  }
}

/** Keeps the key of an attempt that failed, so its retry reuses it. */
function remember(fingerprint: string, key: string): void {
  remembered.set(fingerprint, { key, at: Date.now() });
}
