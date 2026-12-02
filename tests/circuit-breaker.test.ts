import { test, describe } from 'node:test';
import assert from 'node:assert/strict';

import { CircuitBreaker } from '../server/ai/circuitBreaker.ts';

describe('CircuitBreaker', () => {
  test('stays closed until the failure threshold is reached', () => {
    const breaker = new CircuitBreaker({ failureThreshold: 3, resetTimeoutMs: 100 });
    breaker.recordFailure(10);
    breaker.recordFailure(11);
    assert.equal(breaker.getState(11), 'closed');
    assert.equal(breaker.tryAcquire(11), true);
    breaker.recordFailure(12);
    assert.equal(breaker.getState(12), 'open');
    assert.equal(breaker.tryAcquire(50), false);
  });

  test('allows exactly one half-open probe after the reset timeout', () => {
    const breaker = new CircuitBreaker({ failureThreshold: 1, resetTimeoutMs: 100 });
    breaker.recordFailure(10);
    assert.equal(breaker.tryAcquire(109), false);
    assert.equal(breaker.getState(110), 'half-open');
    assert.equal(breaker.tryAcquire(110), true);
    assert.equal(breaker.tryAcquire(110), false);
  });

  test('closes and resets failures after a successful probe', () => {
    const breaker = new CircuitBreaker({ failureThreshold: 1, resetTimeoutMs: 100 });
    breaker.recordFailure(10);
    assert.equal(breaker.tryAcquire(110), true);
    breaker.recordSuccess();
    assert.equal(breaker.getState(111), 'closed');
    assert.equal(breaker.tryAcquire(111), true);
  });

  test('reopens after a failed half-open probe', () => {
    const breaker = new CircuitBreaker({ failureThreshold: 1, resetTimeoutMs: 100 });
    breaker.recordFailure(10);
    assert.equal(breaker.tryAcquire(110), true);
    breaker.recordFailure(111);
    assert.equal(breaker.getState(111), 'open');
    assert.equal(breaker.getRetryAfterMs(111), 100);
  });
});
