/**
 * A small per-isolate circuit breaker for unreliable upstream providers.
 *
 * State is intentionally local to the Worker instance: circuit breakers stop
 * one instance from repeatedly calling an unhealthy dependency. They are not
 * a global rate limiter and do not replace distributed admission control.
 */
export type CircuitBreakerState = 'closed' | 'open' | 'half-open';

export interface CircuitBreakerOptions {
  failureThreshold?: number;
  resetTimeoutMs?: number;
}

export class CircuitBreaker {
  private readonly failureThreshold: number;
  private readonly resetTimeoutMs: number;
  private failures = 0;
  private openedAt = 0;
  private state: CircuitBreakerState = 'closed';
  private probeInFlight = false;

  constructor(options: CircuitBreakerOptions = {}) {
    this.failureThreshold = Math.max(1, Math.floor(options.failureThreshold ?? 3));
    this.resetTimeoutMs = Math.max(1, options.resetTimeoutMs ?? 30_000);
  }

  /** Reserves the single probe allowed after the open interval expires. */
  tryAcquire(now = Date.now()): boolean {
    if (this.state === 'open') {
      if (now - this.openedAt < this.resetTimeoutMs) return false;
      this.state = 'half-open';
      this.probeInFlight = false;
    }

    if (this.state === 'half-open') {
      if (this.probeInFlight) return false;
      this.probeInFlight = true;
    }

    return true;
  }

  recordSuccess(): void {
    this.failures = 0;
    this.openedAt = 0;
    this.probeInFlight = false;
    this.state = 'closed';
  }

  recordFailure(now = Date.now()): void {
    this.probeInFlight = false;
    if (this.state === 'half-open') {
      this.state = 'open';
      this.openedAt = now;
      return;
    }

    this.failures += 1;
    if (this.failures >= this.failureThreshold) {
      this.state = 'open';
      this.openedAt = now;
    }
  }

  getState(now = Date.now()): CircuitBreakerState {
    if (this.state === 'open' && now - this.openedAt >= this.resetTimeoutMs) {
      return 'half-open';
    }
    return this.state;
  }

  getRetryAfterMs(now = Date.now()): number {
    if (this.state !== 'open') return 0;
    return Math.max(0, this.resetTimeoutMs - (now - this.openedAt));
  }
}
