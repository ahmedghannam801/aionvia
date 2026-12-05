// The idempotency of a write.
//
// WHAT IT MEANS
// -------------
// An operation is idempotent when sending the same request twice has the
// same effect as sending it once. Not "nearly the same effect": the same.
//
// Two different things break that, and they are fixed in two different ways.
//
//   * THE OPERATION RUNS TWICE. Two rows, two emails, two charges. This is
//     stopped by a UNIQUE constraint on a key that identifies the operation.
//     The database is the only place that can enforce it, because it is the
//     only place that sees two requests at the same time.
//
//   * THE OPERATION IS REFUSED THE SECOND TIME. The row is there, and the
//     retry is answered with a failure the caller did not expect. This is
//     fixed by reading the row that is already there and answering with it.
//     A refusal is not a duplicate — but it is not idempotency either.
//
// THE KEY
// -------
// The key identifies the OPERATION, not the content. A key derived from what
// the request says would refuse a second, genuine application to the same
// company — two different things the candidate did, which look the same from
// the outside.
//
// So the key comes from the caller: the client generates one when the user
// starts the action and sends it with every attempt. A retry of the same
// action carries the same key and is answered with the same result; a second
// action carries a different one and is a second operation.
//
// A request without a key is not idempotent, and that is deliberate: the
// caller that does not send one has not said what it wants.

/**
 * Whether an error is a UNIQUE violation.
 *
 * Postgres reports it with the code `23505`. The name of the constraint is
 * in the message, which is what tells two different unique constraints apart.
 */
export function isUniqueViolation(error: unknown, constraint?: string): boolean {
  const code =
    (error as { code?: string })?.code ??
    (error as { error?: { code?: string } })?.error?.code;
  if (code !== '23505') return false;
  if (!constraint) return true;

  const message = String(
    (error as { message?: unknown })?.message ??
      (error as { error?: { message?: unknown } })?.error?.message ??
      error
  );
  return message.includes(constraint);
}

/**
 * The key the caller sent, if it sent a usable one.
 *
 * A key that is empty, or that is longer than the column, is not a key. It
 * is ignored, and the operation is not idempotent — which is the caller's
 * choice to make.
 */
export function readIdempotencyKey(
  header: string | string[] | undefined,
  body: unknown
): string | null {
  const fromHeader = Array.isArray(header) ? header[0] : header;
  const candidate =
    (typeof fromHeader === 'string' ? fromHeader.trim() : '') ||
    (body && typeof body === 'object'
      ? String((body as { idempotencyKey?: unknown }).idempotencyKey ?? '').trim()
      : '');

  if (!candidate) return null;
  if (candidate.length > 200) return null;
  return candidate;
}
