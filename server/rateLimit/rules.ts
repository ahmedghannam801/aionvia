// The limits themselves, and the identity each one is counted against.
//
// A limit answers two questions: how much is allowed, and against whom. The
// two are kept apart here so that every limit in the application is declared
// in the same shape and can be read in one place.
//
// WHY THE IDENTITY MATTERS
// ------------------------
// A limit that is counted against the wrong thing is worse than no limit at
// all. A limit counted against the caller's verified user id cannot be
// sidestepped by changing a header, and it follows the person across
// addresses. A limit counted against an address protects the deployment from
// an address that is making too many requests. A limit counted against the
// project protects the shared allowance — the provider's daily cap — from
// being spent by everybody at once.
//
// The identity is ALWAYS the verified user id when there is one. A
// client-supplied value is never used for a limit.

/** What a limit is counted against. */
export type RateLimitSubject =
  /** The verified user id. The default for anything authenticated. */
  | 'user'
  /** The caller's address, as a digest. Never the address itself. */
  | 'address'
  /** The whole deployment. Used for the shared provider allowance. */
  | 'project';

export interface RateLimitRule {
  /** The bucket family. Two rules with the same namespace share a budget. */
  namespace: string;
  /** How many units are allowed in the window. Zero means "no limit". */
  limit: number;
  /** The length of the window, in milliseconds. */
  windowMs: number;
  /** What the limit is counted against. */
  subject: RateLimitSubject;
  /** How many units this request costs. Defaults to one. */
  cost?: number;
}

/** The decision the counter reached. */
export interface RateLimitDecision {
  allowed: boolean;
  /** The limit that applied. */
  limit: number;
  /** How much of the allowance was spent when the decision was made. */
  used: number;
  /** How much was left. */
  remaining: number;
  /** Seconds until the allowance is whole again. */
  retryAfterSeconds: number;
  /** Where the decision came from. */
  source: 'database' | 'memory';
  /** The namespace the decision belongs to. */
  namespace: string;
}

/**
 * The limits the application applies.
 *
 * The numbers are the ones the application has always applied, except where a
 * note says otherwise. They are gathered here so that the whole surface is
 * readable in one place — and so that a limit that is switched off is visible
 * as a zero rather than hidden in a route.
 */
export const RATE_LIMITS = {
  /**
   * The AI routes.
   *
   * This is the guard that keeps one caller from spending the whole provider
   * allowance in a minute. It is counted against the verified user id.
   */
  ai: { namespace: 'ai', limit: 30, windowMs: 60_000, subject: 'user' as const },

  /**
   * The account routes: password, address and account deletion.
   *
   * These are the routes a stolen session would use to take the account over,
   * so they are the tightest limit in the application.
   */
  account: { namespace: 'account', limit: 10, windowMs: 60_000, subject: 'user' as const },

  /**
   * The feedback events.
   */
  feedback: { namespace: 'feedback', limit: 30, windowMs: 60_000, subject: 'user' as const },

  /**
   * The job search routes.
   *
   * Every one of them calls a metered upstream service, so they are limited
   * tighter than the general read routes.
   */
  jobs: { namespace: 'jobs', limit: 20, windowMs: 60_000, subject: 'user' as const },

  /**
   * The email-provider test button.
   *
   * One test per five minutes is enough for a human checking the connection
   * and not enough to be used to spend the provider's allowance.
   */
  resendTest: { namespace: 'resend-test', limit: 1, windowMs: 5 * 60_000, subject: 'user' as const },

  /**
   * The public, unauthenticated API surface.
   *
   * This is the only limit counted against an address, because it is the only
   * one that protects the deployment from a caller that has no account.
   */
  publicApi: { namespace: 'public', limit: 120, windowMs: 60_000, subject: 'address' as const },

  /**
   * The administration routes.
   *
   * An administrator does not need a hundred requests a minute, and a session
   * that has been taken over must not be able to enumerate the platform.
   */
  admin: { namespace: 'admin', limit: 60, windowMs: 60_000, subject: 'user' as const },
} as const satisfies Record<string, RateLimitRule>;

/** The rule for a named limit, with the type widened so it can be passed on. */
export function limitRule(name: keyof typeof RATE_LIMITS): RateLimitRule {
  return { ...RATE_LIMITS[name] };
}
