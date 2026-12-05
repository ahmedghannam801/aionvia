// The rate limit middleware.
//
// The counting lives in `store.ts`; this file is the Express part: it decides
// who the caller is, it asks the counter, and it answers with an honest HTTP
// response when the allowance is spent.
//
// The middleware has to run AFTER `requireAuth`, so that the verified user id
// is available. A limit counted against the user id cannot be sidestepped by
// changing a header, and it follows the person across addresses.

import type { Request, Response, NextFunction } from 'express';

import { limitIdentity } from './address.ts';
import { consumeRateLimits } from './store.ts';
import { logEvent, metrics } from '../observability/telemetry.ts';
import type { RateLimitDecision, RateLimitRule } from './rules.ts';

/**
 * The identity of the limit that was applied.
 *
 * The route records it so that a refused request can be explained: "you have
 * used 30 of your 30 requests for this minute" is a different answer from
 * "this is not available right now".
 */
export interface RateLimitedRequest extends Request {
  rateLimitDecision?: RateLimitDecision;
}

/**
 * Express middleware that limits a caller to a fixed number of requests per
 * window.
 *
 * The limit is counted in the database, so it is the same limit for every
 * Worker isolate. While the counters are not reachable the store counts in
 * the process instead, and the application keeps working.
 */
export function rateLimit(rule: RateLimitRule) {
  return async (req: RateLimitedRequest, res: Response, next: NextFunction) => {
    try {
      const identity = limitIdentity(req, rule.subject);
      const [decision] = await consumeRateLimits([{ rule, identity }]);
      if (!decision) return next();

      (req as RateLimitedRequest).rateLimitDecision = decision;

      if (decision.allowed) return next();

      // A refused request is the one an operator wants to see: it says the
      // platform is protecting itself, and it says which limit did it.
      metrics.rateLimitEvents.inc({ namespace: decision.namespace });
      logEvent('rate_limit_refused', {
        namespace: decision.namespace,
        limit: decision.limit,
        used: decision.used,
        retryAfterSeconds: decision.retryAfterSeconds,
        source: decision.source,
      });

      res.setHeader('Retry-After', String(decision.retryAfterSeconds));
      res.setHeader('X-RateLimit-Limit', String(decision.limit));
      res.setHeader('X-RateLimit-Remaining', '0');
      res.setHeader('X-RateLimit-Reset', String(decision.retryAfterSeconds));
      return res.status(429).json({
        error: 'Too many requests. Please slow down and try again shortly.',
        code: 'rate_limit',
        retryAfterSeconds: decision.retryAfterSeconds,
      });
    } catch (error) {
      // A limiter that cannot decide must not take the route down with it.
      // The route's own authentication and validation still apply, and the
      // counter will be counted again on the next request.
      console.error('The rate limiter could not decide:', error);
      return next();
    }
  };
}

/**
 * Express middleware that applies several limits in one go.
 *
 * The limits are counted in one call, so a route with two limits does not pay
 * for two round trips.
 */
export function rateLimitAll(rules: RateLimitRule[]) {
  return async (req: RateLimitedRequest, res: Response, next: NextFunction) => {
    try {
      const decisions = await consumeRateLimits(
        rules.map((rule) => ({ rule, identity: limitIdentity(req, rule.subject) }))
      );
      const refused = decisions.find((decision) => !decision.allowed);

      if (refused) {
        metrics.rateLimitEvents.inc({ namespace: refused.namespace });
        logEvent('rate_limit_refused', {
          namespace: refused.namespace,
          limit: refused.limit,
          used: refused.used,
          retryAfterSeconds: refused.retryAfterSeconds,
          source: refused.source,
        });

        res.setHeader('Retry-After', String(refused.retryAfterSeconds));
        res.setHeader('X-RateLimit-Limit', String(refused.limit));
        res.setHeader('X-RateLimit-Remaining', '0');
        res.setHeader('X-RateLimit-Reset', String(refused.retryAfterSeconds));
        return res.status(429).json({
          error: 'Too many requests. Please slow down and try again shortly.',
          code: 'rate_limit',
          retryAfterSeconds: refused.retryAfterSeconds,
        });
      }

      return next();
    } catch (error) {
      console.error('The rate limiter could not decide:', error);
      return next();
    }
  };
}
