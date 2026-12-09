/**
 * The single redaction boundary for job provider errors.
 *
 * Upstream provider internals must never reach the user-facing text. This module
 * maps every provider failure code to a fixed, human sentence that is meaningful
 * but contains no provider internals, no URLs, and no upstream status vocabulary.
 *
 * The Arabic translations are in `src/translations/parts/jobs.ts` keyed by these
 * English sentences. The test in `tests/jobs.test.ts:566` asserts every code has
 * its own Arabic sentence.
 */

/** Why a search could not be completed. */
export type JobSearchErrorCode =
  | 'not_configured'
  | 'invalid_credential'
  | 'rate_limited'
  | 'upstream_unavailable'
  | 'upstream_timeout'
  | 'bad_response';

/**
 * The user-facing sentence for a provider failure code.
 *
 * These sentences are the keys in the Arabic translation catalogue. Changing
 * the wording here requires updating `src/translations/parts/jobs.ts` and the
 * corresponding test in `tests/jobs.test.ts`.
 */
export const JOB_SEARCH_ERROR_MESSAGES: Record<JobSearchErrorCode, string> = {
  not_configured:
    'The job provider is not configured on this server yet. The owner has to add the provider credential before live vacancies appear here.',
  invalid_credential:
    'The job provider rejected this server\u2019s credential. The owner has to replace it before live vacancies appear here.',
  rate_limited:
    'The provider is limiting how often this server may search. Wait a moment and try again.',
  upstream_unavailable:
    'The job provider is not answering right now. Try again in a few minutes.',
  upstream_timeout:
    'The job provider took too long to answer. Try again in a few minutes.',
  bad_response:
    'The job provider sent an answer this server could not read. Try again in a few minutes.',
};

/**
 * Converts a provider failure into the user-facing sentence.
 *
 * The raw error (which may contain provider internals, URLs, or upstream
 * vocabulary) is logged server-side only. The return value is safe for the
 * interface and is translation-ready.
 */
export function redactJobSearchError(error: unknown): string {
  if (error instanceof JobSearchError) {
    return JOB_SEARCH_ERROR_MESSAGES[error.code];
  }
  if (error instanceof Error) {
    // Log the raw message for debugging, but return a generic sentence.
    console.warn('Job provider error (redacted):', error.message);
  }
  return JOB_SEARCH_ERROR_MESSAGES.bad_response;
}

/**
 * A failure the product can explain to the user.
 *
 * The `message` property is the developer-facing detail (may contain provider
 * internals). The user-facing sentence is derived from `code` via
 * `redactJobSearchError()`.
 */
export class JobSearchError extends Error {
  readonly code: JobSearchErrorCode;
  /** The HTTP status the API should answer with. */
  readonly status: number;
  /** How long to wait before retrying, in seconds. */
  readonly retryAfterSeconds: number | null;

  constructor(
    code: JobSearchErrorCode,
    message: string,
    status: number,
    retryAfterSeconds: number | null = null
  ) {
    super(message);
    this.name = 'JobSearchError';
    this.code = code;
    this.status = status;
    this.retryAfterSeconds =
      typeof retryAfterSeconds === 'number' && Number.isFinite(retryAfterSeconds) && retryAfterSeconds >= 0
        ? Math.ceil(retryAfterSeconds)
        : null;
  }
}