// The application's measurements.
//
// WHAT IS MEASURED AND HOW
// -------------------------
// Three things, and they are three different kinds of thing:
//
//   * EVENTS. One line per notable thing that happened, written as JSON.
//     This is the signal an operator reads. Cloudflare collects the Workers
//     logs from every isolate, so the events are the whole picture.
//
//   * COUNTERS AND TIMERS. How many things happened and how long they took,
//     grouped by a small set of labels. These are read by the administration
//     endpoint, so an operator can see the shape of the traffic without
//     reading logs.
//
//   * SPANS. The tracing API. The repository already declares
//     `@opentelemetry/api`, so the tracing calls are made here and nowhere
//     else.
//
// WHY THE SPANS ARE NOT THE SIGNAL
// --------------------------------
// `@opentelemetry/api` is the API, not an implementation. Without a tracing
// SDK registering a provider, a span is created and dropped: there is no
// exporter, no collector and no trace to look at. That is the honest state of
// this repository, and it is why the events and the counters carry the
// measurements instead.
//
// The spans are still created, at the same places, with the same attributes.
// When an SDK is added — one dependency and one registration — the traces
// appear without anything else having to change. That is the point of using
// the API that is already there rather than writing a tracing system.
//
// WHAT IS NEVER MEASURED
// ----------------------
// Nothing that identifies a person and nothing that carries a secret. The
// request body is never read, the authorization header is never read, the
// query string is never read, and no environment variable is ever read. The
// route is recorded as its TEMPLATE (`/api/cvs/:id`), so the number of
// distinct labels stays small and a user id never becomes a label.

import { trace, SpanStatusCode, type Span } from '@opentelemetry/api';

const tracer = trace.getTracer('aionvia', '1.0.0');

/** The labels a measurement is grouped by. */
export type MetricLabels = Record<string, string>;

/** A count of things, grouped by labels. */
class Counter {
  private readonly values = new Map<string, number>();

  constructor(
    readonly name: string,
    readonly help: string
  ) {}

  inc(labels: MetricLabels = {}, amount = 1): void {
    const key = labelKey(labels);
    this.values.set(key, (this.values.get(key) ?? 0) + amount);
  }

  get(labels: MetricLabels = {}): number {
    return this.values.get(labelKey(labels)) ?? 0;
  }

  snapshot(): Record<string, number> {
    return Object.fromEntries(this.values);
  }

  reset(): void {
    this.values.clear();
  }
}

/** The shape of a duration: how many, how long in total, and the extremes. */
interface TimerState {
  count: number;
  totalMs: number;
  minMs: number;
  maxMs: number;
}

/** How long things took, grouped by labels. */
class Timer {
  private readonly values = new Map<string, TimerState>();

  constructor(
    readonly name: string,
    readonly help: string
  ) {}

  observe(durationMs: number, labels: MetricLabels = {}): void {
    const key = labelKey(labels);
    const state = this.values.get(key);
    if (!state) {
      this.values.set(key, {
        count: 1,
        totalMs: durationMs,
        minMs: durationMs,
        maxMs: durationMs,
      });
      return;
    }
    state.count += 1;
    state.totalMs += durationMs;
    state.minMs = Math.min(state.minMs, durationMs);
    state.maxMs = Math.max(state.maxMs, durationMs);
  }

  snapshot(): Record<string, { count: number; totalMs: number; minMs: number; maxMs: number; avgMs: number }> {
    const result: Record<string, { count: number; totalMs: number; minMs: number; maxMs: number; avgMs: number }> = {};
    for (const [key, state] of this.values) {
      result[key] = {
        ...state,
        avgMs: state.count > 0 ? Math.round(state.totalMs / state.count) : 0,
      };
    }
    return result;
  }

  reset(): void {
    this.values.clear();
  }
}

function labelKey(labels: MetricLabels): string {
  const keys = Object.keys(labels).sort();
  if (keys.length === 0) return '';
  return keys.map((key) => `${key}=${labels[key]}`).join(',');
}

/**
 * The measurements the application keeps.
 *
 * Every counter and every timer here answers a question an operator actually
 * asks: is the API slow, is it failing, are the providers failing, is the
 * queue backing up, is the database slow, and how many requests is the
 * platform refusing.
 */
export const metrics = {
  /** Every request that reached the application. */
  httpRequests: new Counter('http_requests_total', 'Requests that reached the API.'),
  /** The requests that failed with a server error. */
  httpErrors: new Counter('http_errors_total', 'Requests that answered 5xx.'),
  /** The requests that were refused by a limit. */
  httpRateLimited: new Counter('http_rate_limited_total', 'Requests that answered 429.'),
  /** How long a request took. */
  httpDuration: new Timer('http_request_duration_ms', 'How long a request took.'),

  /** Every call to a model provider. */
  aiCalls: new Counter('ai_calls_total', 'Calls to a model provider.'),
  /** How long a call to a model provider took. */
  aiDuration: new Timer('ai_call_duration_ms', 'How long a call to a model provider took.'),
  /** The calls that were refused because the provider's circuit was open. */
  aiCircuitOpen: new Counter('ai_circuit_open_total', 'Provider calls refused by an open circuit.'),

  /** Every call to the database. */
  dbQueries: new Counter('db_queries_total', 'Calls to the database.'),
  /** How long a call to the database took. */
  dbDuration: new Timer('db_query_duration_ms', 'How long a call to the database took.'),

  /** The limits that were reached. */
  rateLimitEvents: new Counter('rate_limit_events_total', 'Requests refused by a limit.'),
  /** The times the counters could not be reached and the process counted instead. */
  rateLimitFallbacks: new Counter('rate_limit_fallback_total', 'Times a limit was counted in the process.'),

  /** The background jobs the worker handled. */
  jobOutcomes: new Counter('job_outcomes_total', 'Background jobs by outcome.'),
  /** How long a background job took. */
  jobDuration: new Timer('job_processing_duration_ms', 'How long a background job took.'),
} as const;

/**
 * Writes one event.
 *
 * The line is JSON, so the log index can count it, filter it and chart it
 * without anybody reading it first.
 *
 * Nothing that identifies a person and nothing that carries a secret is ever
 * written. The caller decides what goes in; this function refuses to guess.
 */
export function logEvent(event: string, fields: Record<string, unknown> = {}): void {
  const line = {
    event,
    at: new Date().toISOString(),
    ...fields,
  };
  console.log(JSON.stringify(line));
}

/**
 * Runs an operation inside a span.
 *
 * The span carries the attributes that describe the operation. When there is
 * no tracing SDK the span is a no-op and the measurement has to come from
 * somewhere else — so the operation also returns its own duration to the
 * caller, and the caller records it in the timers.
 */
export async function withSpan<T>(
  name: string,
  attributes: Record<string, string | number | boolean>,
  operation: (span: Span) => Promise<T>
): Promise<T> {
  const span = tracer.startSpan(name, { attributes });
  try {
    const result = await operation(span);
    span.setStatus({ code: SpanStatusCode.OK });
    return result;
  } catch (error) {
    span.setStatus({
      code: SpanStatusCode.ERROR,
      message: error instanceof Error ? error.message : String(error),
    });
    throw error;
  } finally {
    span.end();
  }
}

/** The measurements, in a form the administration endpoint can serve. */
export function metricsSnapshot(): Record<string, unknown> {
  return {
    http: {
      requests: metrics.httpRequests.snapshot(),
      errors: metrics.httpErrors.snapshot(),
      rateLimited: metrics.httpRateLimited.snapshot(),
      durationMs: metrics.httpDuration.snapshot(),
    },
    ai: {
      calls: metrics.aiCalls.snapshot(),
      durationMs: metrics.aiDuration.snapshot(),
      circuitOpen: metrics.aiCircuitOpen.snapshot(),
    },
    database: {
      queries: metrics.dbQueries.snapshot(),
      durationMs: metrics.dbDuration.snapshot(),
    },
    rateLimit: {
      events: metrics.rateLimitEvents.snapshot(),
      fallbacks: metrics.rateLimitFallbacks.snapshot(),
    },
    jobs: {
      outcomes: metrics.jobOutcomes.snapshot(),
      durationMs: metrics.jobDuration.snapshot(),
    },
  };
}

/**
 * Forgets the measurements.
 *
 * The counters are held in this process, so they are forgotten when the
 * process is. An operator who wants a clean window asks for one.
 */
export function resetMetrics(): void {
  metrics.httpRequests.reset();
  metrics.httpErrors.reset();
  metrics.httpRateLimited.reset();
  metrics.httpDuration.reset();
  metrics.aiCalls.reset();
  metrics.aiDuration.reset();
  metrics.aiCircuitOpen.reset();
  metrics.dbQueries.reset();
  metrics.dbDuration.reset();
  metrics.rateLimitEvents.reset();
  metrics.rateLimitFallbacks.reset();
  metrics.jobOutcomes.reset();
  metrics.jobDuration.reset();
}
