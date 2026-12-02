// The request measurement.
//
// Every request that reaches the application is measured: how long it took,
// what it answered, and whether it was refused. Nothing about the request
// itself is recorded — not the body, not the query string, not the
// authorization header — so the measurement can never carry a secret or
// something personal.
//
// The route is recorded as its TEMPLATE, not as the path that was asked for.
// `/api/cvs/8f2c…` would create a label per CV, and the number of labels is
// what decides whether a measurement is useful or noise.

import type { Request, Response, NextFunction } from 'express';

import { logEvent, metrics } from './telemetry.ts';

/** The route template, when the route has been matched. */
function routeTemplate(req: Request): string {
  const route = (req as Request & { route?: { path?: string } }).route;
  if (route?.path) {
    // A mounted router reports its own path; the full path is the one that
    // makes the label useful.
    const base = (req as Request & { baseUrl?: string }).baseUrl ?? '';
    return `${base}${route.path}`.replace(/\/+/g, '/') || '/';
  }
  // No route matched. The path is still useful — and it is a path, without
  // the query string.
  return req.path || '/';
}

/**
 * The middleware that measures the requests.
 *
 * It must be registered FIRST, so that it measures the whole request and not
 * only the part that is still to come.
 */
export function requestTelemetry(req: Request, res: Response, next: NextFunction): void {
  const startedAt = Date.now();

  res.on('finish', () => {
    const durationMs = Date.now() - startedAt;
    const route = routeTemplate(req);
    const method = req.method;
    const status = res.statusCode;
    const statusClass = `${Math.floor(status / 100)}xx`;

    const labels = { method, route, status: statusClass };

    metrics.httpRequests.inc(labels);
    metrics.httpDuration.observe(durationMs, labels);

    if (status >= 500) {
      metrics.httpErrors.inc(labels);
    }

    if (status === 429) {
      metrics.httpRateLimited.inc({ route });
    }

    // The event is the signal an operator reads. It carries the route, the
    // status and the duration — and nothing that identifies a person.
    logEvent('http_request', {
      method,
      route,
      status,
      durationMs,
      // A slow request is worth saying out loud; a fast one is not.
      ...(durationMs >= 2000 ? { slow: true } : {}),
    });
  });

  next();
}
