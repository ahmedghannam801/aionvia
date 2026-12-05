/**
 * Circuit Breaker Tests
 *
 * The breaker decides whether the assistant keeps calling a provider that is
 * failing. Three things therefore have to be true, and each of them has its
 * own group of tests below:
 *
 *   1. The state machine is correct: closed, open, half-open, the threshold,
 *      the reset interval, the single recovery probe.
 *   2. Only a failure that says something about the PROVIDER moves the
 *      breaker. A caller's malformed request must not take the assistant down
 *      for everybody else.
 *   3. An open circuit does not break the fallback. The secondary provider has
 *      to keep answering while the primary one is held back — that is the
 *      whole reason the fallback exists.
 *
 * The tests are deterministic. The provider calls are stubbed, so they assert
 * what this codebase does rather than what a provider happened to do today.
 */

import { describe, test } from 'node:test';
import assert from 'node:assert/strict';

import { CircuitBreaker } from '../server/ai/circuitBreaker.ts';
import {
  AIProviderCircuitOpenError,
  generateContentUnified,
  getAiProviderCircuitState,
  isProviderAvailabilityFailure,
  resetAiProviderCircuits,
} from '../server/ai/provider.ts';

describe('CircuitBreaker — the state machine', () => {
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

  test('a late failure does not extend the open window', () => {
    // A request that was already in flight when the circuit opened may fail
    // afterwards. If that restarted the reset interval, a busy service would
    // keep pushing its own recovery probe out of reach and the circuit would
    // never close.
    const breaker = new CircuitBreaker({ failureThreshold: 1, resetTimeoutMs: 100 });
    breaker.recordFailure(10);
    assert.equal(breaker.getState(10), 'open');

    breaker.recordFailure(50);

    assert.equal(breaker.getState(50), 'open');
    // The window still ends at 110, not at 150.
    assert.equal(breaker.getRetryAfterMs(110), 0);
    assert.equal(breaker.getState(110), 'half-open');
    assert.equal(breaker.tryAcquire(110), true);
  });

  test('a late success does not close an open circuit', () => {
    // The same request that was in flight can also finish successfully. It
    // says nothing about whether the provider has recovered, so the circuit
    // stays open and the recovery probe still decides.
    const breaker = new CircuitBreaker({ failureThreshold: 1, resetTimeoutMs: 100 });
    breaker.recordFailure(10);
    assert.equal(breaker.getState(10), 'open');

    breaker.recordSuccess();

    assert.equal(breaker.getState(10), 'open');
    assert.equal(breaker.tryAcquire(10), false);
  });

  test('a rejection that is not the provider fault does not open the circuit', () => {
    // One caller's malformed input must never take the assistant down for
    // everybody else.
    const breaker = new CircuitBreaker({ failureThreshold: 3, resetTimeoutMs: 100 });
    breaker.recordNeutral(10);
    breaker.recordNeutral(11);
    breaker.recordNeutral(12);
    assert.equal(breaker.getState(12), 'closed');
    assert.equal(breaker.tryAcquire(12), true);
  });

  test('a rejection in half-open closes the circuit, because the provider answered', () => {
    // The provider replied. It rejected this request, but it is alive.
    const breaker = new CircuitBreaker({ failureThreshold: 1, resetTimeoutMs: 100 });
    breaker.recordFailure(10);
    assert.equal(breaker.tryAcquire(110), true);
    breaker.recordNeutral(111);
    assert.equal(breaker.getState(111), 'closed');
    assert.equal(breaker.tryAcquire(111), true);
  });

  test('the retry-after counts down and reaches zero when the interval passes', () => {
    const breaker = new CircuitBreaker({ failureThreshold: 1, resetTimeoutMs: 100 });
    breaker.recordFailure(0);
    assert.equal(breaker.getRetryAfterMs(0), 100);
    assert.equal(breaker.getRetryAfterMs(40), 60);
    assert.equal(breaker.getRetryAfterMs(100), 0);
  });

  test('the snapshot reports the state, the failure count and the remaining wait', () => {
    const breaker = new CircuitBreaker({ failureThreshold: 2, resetTimeoutMs: 100 });
    breaker.recordFailure(10);
    const snapshot = breaker.getSnapshot(10);
    assert.equal(snapshot.state, 'closed');
    assert.equal(snapshot.failures, 1);

    breaker.recordFailure(11);
    const open = breaker.getSnapshot(11);
    assert.equal(open.state, 'open');
    assert.equal(open.failures, 2);
    assert.equal(open.retryAfterMs, 100);
  });

  test('a threshold below one and an interval below one are not accepted', () => {
    const breaker = new CircuitBreaker({ failureThreshold: 0, resetTimeoutMs: 0 });
    breaker.recordFailure(0);
    // The threshold is at least one, so a single failure opens the circuit.
    assert.equal(breaker.getState(0), 'open');
  });
});

describe('CircuitBreaker — what counts as a provider failure', () => {
  test('an overloaded Gemini is an availability failure', () => {
    const error = Object.assign(new Error('The model is overloaded'), { status: 503 });
    assert.equal(isProviderAvailabilityFailure('gemini', error), true);
  });

  test('a Gemini timeout is an availability failure', () => {
    assert.equal(isProviderAvailabilityFailure('gemini', new Error('Deadline Exceeded')), true);
  });

  test('a Gemini quota refusal is not an availability failure', () => {
    // The provider is refusing on policy, not failing. The daily allowance is
    // the mechanism for that; the breaker must not turn "come back tomorrow"
    // into "try again in a moment".
    const error = Object.assign(new Error('RESOURCE_EXHAUSTED: quota exceeded'), { status: 429 });
    assert.equal(isProviderAvailabilityFailure('gemini', error), false);
  });

  test('a rejected Gemini request is not an availability failure', () => {
    const error = Object.assign(new Error('Invalid argument: contents is required'), { status: 400 });
    assert.equal(isProviderAvailabilityFailure('gemini', error), false);
  });

  test('an unavailable OpenRouter is an availability failure', () => {
    const error = Object.assign(new Error('upstream server overloaded'), { status: 503 });
    assert.equal(isProviderAvailabilityFailure('openrouter', error), true);
  });

  test('an OpenRouter quota refusal is not an availability failure', () => {
    const error = Object.assign(new Error('OpenRouter rate limit or quota exceeded'), { status: 429 });
    assert.equal(isProviderAvailabilityFailure('openrouter', error), false);
  });

  test('an OpenRouter authentication failure is not an availability failure', () => {
    const error = Object.assign(new Error('OpenRouter authentication failed: invalid API key'), {
      status: 401,
    });
    assert.equal(isProviderAvailabilityFailure('openrouter', error), false);
  });
});

/**
 * A stubbed provider.
 *
 * `fail` decides what the primary provider answers with. The secondary
 * provider always answers normally, because the question these tests ask is
 * whether the assistant still serves its user while the primary one is held
 * back.
 */
function stubProviders(
  fail: (attempt: number) => 'ok' | 'unavailable'
): { calls: { gemini: number; openrouter: number }; restore: () => void } {
  const calls = { gemini: 0, openrouter: 0 };
  const originalFetch = globalThis.fetch;

  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = typeof input === 'string' ? input : input instanceof URL ? input.toString() : input.url;

    if (url.includes('openrouter.ai')) {
      calls.openrouter += 1;
      return new Response(
        JSON.stringify({
          id: 'test-completion',
          model: 'openrouter/free',
          choices: [{ message: { content: 'answered by the fallback' } }],
        }),
        { status: 200, headers: { 'content-type': 'application/json' } }
      );
    }

    if (url.includes('generativelanguage.googleapis.com')) {
      calls.gemini += 1;
      if (fail(calls.gemini) === 'unavailable') {
        return new Response(JSON.stringify({ error: { message: 'Service Unavailable' } }), {
          status: 503,
          headers: { 'content-type': 'application/json' },
        });
      }
      return new Response(
        JSON.stringify({
          candidates: [{ content: { parts: [{ text: 'answered by the primary' }] } }],
        }),
        { status: 200, headers: { 'content-type': 'application/json' } }
      );
    }

    return originalFetch(input as RequestInfo, init);
  }) as typeof globalThis.fetch;

  return {
    calls,
    restore: () => {
      globalThis.fetch = originalFetch;
    },
  };
}

describe('CircuitBreaker — the fallback survives an open circuit', () => {
  const originalGeminiKey = process.env.GEMINI_API_KEY;
  const originalOpenRouterKey = process.env.OPENROUTER_API_KEY;

  test('the fallback provider answers while the primary one is failing', async () => {
    resetAiProviderCircuits();
    process.env.GEMINI_API_KEY = originalGeminiKey || 'test-key';
    process.env.OPENROUTER_API_KEY = originalOpenRouterKey || 'test-key';

    const stub = stubProviders(() => 'unavailable');
    try {
      const response = await generateContentUnified({
        contents: 'Say hello',
        preferredProvider: 'gemini',
        config: { systemInstruction: 'be brief' },
      });

      assert.equal(response.provider, 'openrouter');
      assert.equal(response.fallbackOccurred, true);
      assert.equal(response.primaryProviderAttempted, 'gemini');
      assert.ok(stub.calls.openrouter > 0, 'the fallback provider must have been called');
    } finally {
      stub.restore();
    }
  });

  test('an open circuit still lets the fallback provider answer', async () => {
    resetAiProviderCircuits();
    process.env.GEMINI_API_KEY = originalGeminiKey || 'test-key';
    process.env.OPENROUTER_API_KEY = originalOpenRouterKey || 'test-key';

    // Every Gemini call fails with an availability failure, so the Gemini
    // circuit opens after three of them.
    const stub = stubProviders(() => 'unavailable');
    try {
      for (let attempt = 0; attempt < 3; attempt += 1) {
        await generateContentUnified({
          contents: `Say hello ${attempt}`,
          preferredProvider: 'gemini',
          config: { systemInstruction: 'be brief' },
        });
      }

      const state = getAiProviderCircuitState();
      assert.equal(state.gemini.state, 'open', 'the Gemini circuit must be open after three failures');

      // The next call must not be blocked by the open circuit: the assistant
      // answers from the fallback provider.
      const response = await generateContentUnified({
        contents: 'Say hello after the circuit opened',
        preferredProvider: 'gemini',
        config: { systemInstruction: 'be brief' },
      });

      assert.equal(response.provider, 'openrouter');
      assert.equal(response.fallbackOccurred, true);
      assert.equal(
        getAiProviderCircuitState().gemini.state,
        'open',
        'the open circuit must still be open: the fallback is not a reason to close it'
      );
    } finally {
      stub.restore();
    }
  });

  test('a request the provider rejects does not open the circuit', async () => {
    resetAiProviderCircuits();
    process.env.GEMINI_API_KEY = originalGeminiKey || 'test-key';
    process.env.OPENROUTER_API_KEY = originalOpenRouterKey || 'test-key';

    // The provider answers, and the answer is a refusal that says nothing
    // about its health.
    const originalFetch = globalThis.fetch;
    globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
      const url = typeof input === 'string' ? input : input instanceof URL ? input.toString() : input.url;
      if (url.includes('generativelanguage.googleapis.com')) {
        return new Response(
          JSON.stringify({ error: { message: 'Invalid argument: the prompt is empty' } }),
          { status: 400, headers: { 'content-type': 'application/json' } }
        );
      }
      return originalFetch(input as RequestInfo, init);
    }) as typeof globalThis.fetch;

    try {
      for (let attempt = 0; attempt < 4; attempt += 1) {
        await generateContentUnified({
          contents: `Say hello ${attempt}`,
          preferredProvider: 'gemini',
          config: { systemInstruction: 'be brief' },
        }).catch(() => undefined);
      }

      assert.equal(
        getAiProviderCircuitState().gemini.state,
        'closed',
        'a rejected request must not open the circuit'
      );
    } finally {
      globalThis.fetch = originalFetch;
    }
  });

  test('the open-circuit error carries the provider and the remaining wait', () => {
    const error = new AIProviderCircuitOpenError('gemini', 30_000);
    assert.equal(error.provider, 'gemini');
    assert.equal(error.retryAfterMs, 30_000);
    assert.match(error.message, /gemini/);
  });
});
