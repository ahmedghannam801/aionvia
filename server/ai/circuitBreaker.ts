/**
 * A small per-isolate circuit breaker for unreliable upstream providers.
 *
 * State is intentionally local to the Worker instance: a circuit breaker stops
 * ONE instance from repeatedly calling an unhealthy dependency. It is not a
 * global rate limiter and it does not replace distributed admission control.
 * The provider's own quota and the application's daily allowance remain the
 * hard ceilings.
 *
 * THE THREE STATES
 * ----------------
 *   `closed`      the provider is assumed to be healthy. Calls go through.
 *   `open`        the provider is assumed to be unhealthy. Calls are refused
 *                 without reaching the network, so the failing dependency is
 *                 given room to recover.
 *   `half-open`   the reset interval has elapsed. Exactly ONE probe is allowed
 *                 through. If the probe succeeds the circuit closes; if it
 *                 fails the circuit opens again with a fresh interval.
 *
 * WHAT COUNTS AS A FAILURE
 * ------------------------
 * Only a failure that says something about the PROVIDER counts. A request the
 * provider rejected because the request itself was wrong (a malformed prompt,
 * an empty body, an oversized document) proves the opposite: the provider is
 * alive and answering. Counting those failures would let one caller's bad
 * input open the circuit for everybody else, which is a denial of service
 * that the application creates for itself.
 *
 * The caller therefore tells the breaker which kind of failure it saw:
 * `recordFailure()` for an availability failure, `recordNeutral()` for a
 * response that was a rejection rather than an outage.
 *
 * WHY THE OPEN WINDOW IS NOT EXTENDED BY A LATE FAILURE
 * -----------------------------------------------------
 * When the circuit opens, other requests that were already in flight keep
 * running and may fail afterwards. If those late failures restarted the
 * reset interval, a busy service would keep pushing the recovery probe
 * further away and the circuit would never close. The window is therefore
 * set once, when the circuit opens, and is only restarted by a failed
 * half-open probe — which is a deliberate, isolated decision.
 */
export type CircuitBreakerState = 'closed' | 'open' | 'half-open';

export interface CircuitBreakerOptions {
  /** Consecutive availability failures that open the circuit. */
  failureThreshold?: number;
  /** How long the circuit stays open before a probe is allowed. */
  resetTimeoutMs?: number;
}

/** A point-in-time view of the breaker, for monitoring. */
export interface CircuitBreakerSnapshot {
  state: CircuitBreakerState;
  /** Consecutive availability failures counted so far. */
  failures: number;
  /** When the circuit opened. Zero while it is closed. */
  openedAt: number;
  /** How long until a probe is allowed. Zero unless the circuit is open. */
  retryAfterMs: number;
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

  /**
   * Moves an expired open circuit into half-open.
   *
   * The transition is lazy: nothing wakes the breaker up when the interval
   * ends, so the state is brought forward the next time it is looked at. The
   * transition is idempotent, which is what makes it safe to call from a
   * reader as well as from the acquirer.
   */
  private sync(now: number): void {
    if (this.state === 'open' && now - this.openedAt >= this.resetTimeoutMs) {
      this.state = 'half-open';
      this.probeInFlight = false;
    }
  }

  /**
   * Reserves the right to make one call.
   *
   * Returns false when the circuit is open, and when the circuit is half-open
   * and the single probe is already in flight.
   */
  tryAcquire(now = Date.now()): boolean {
    this.sync(now);

    if (this.state === 'open') return false;

    if (this.state === 'half-open') {
      if (this.probeInFlight) return false;
      this.probeInFlight = true;
    }

    return true;
  }

  /**
   * The provider answered and the call succeeded.
   *
   * A call that was already in flight when the circuit opened can finish
   * successfully afterwards. That says nothing about whether the provider has
   * recovered — the outage may well be over for that one request while the
   * dependency is still failing for everybody else. Closing the circuit on it
   * would defeat the breaker, so an open circuit ignores late successes: the
   * reset interval runs its course and the recovery probe decides.
   */
  recordSuccess(): void {
    if (this.state === 'open') return;

    this.failures = 0;
    this.openedAt = 0;
    this.probeInFlight = false;
    this.state = 'closed';
  }

  /**
   * The provider is unavailable: an overload, a timeout, a broken connection.
   *
   * In half-open this is the probe failing, so the circuit re-opens with a
   * fresh interval. In open this is a request that was already in flight when
   * the circuit opened; it is counted, but it does NOT extend the interval.
   */
  recordFailure(now = Date.now()): void {
    this.probeInFlight = false;

    if (this.state === 'half-open') {
      this.state = 'open';
      this.openedAt = now;
      return;
    }

    if (this.state === 'open') {
      // A late failure from a request that was already in flight. The window
      // is left exactly as it was: a busy service must not be able to push its
      // own recovery probe out of reach.
      this.failures += 1;
      return;
    }

    this.failures += 1;
    if (this.failures >= this.failureThreshold) {
      this.state = 'open';
      this.openedAt = now;
    }
  }

  /**
   * The provider answered and rejected the request: the call was wrong, not
   * the provider.
   *
   * In half-open this proves the provider is alive again, so the circuit
   * closes. In closed the failure count is left alone — the provider being
   * reachable says nothing about whether its recent failures were its fault.
   */
  recordNeutral(now = Date.now()): void {
    this.sync(now);

    if (this.state === 'half-open') {
      this.recordSuccess();
      return;
    }
    this.probeInFlight = false;
  }

  /** The state as it stands, with the open interval taken into account. */
  getState(now = Date.now()): CircuitBreakerState {
    this.sync(now);
    return this.state;
  }

  /** How long until a probe is allowed. Zero unless the circuit is open. */
  getRetryAfterMs(now = Date.now()): number {
    this.sync(now);
    if (this.state !== 'open') return 0;
    return Math.max(0, this.resetTimeoutMs - (now - this.openedAt));
  }

  /** A point-in-time view of the breaker, for monitoring. */
  getSnapshot(now = Date.now()): CircuitBreakerSnapshot {
    this.sync(now);
    return {
      state: this.state,
      failures: this.failures,
      openedAt: this.openedAt,
      retryAfterMs: this.getRetryAfterMs(now),
    };
  }
}
