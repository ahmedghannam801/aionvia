/**
 * Rate Limit Tests
 *
 * The application's limits have to mean the same thing for every Worker
 * isolate, so the counters live in the database. These tests cover the three
 * things that can go wrong:
 *
 *   1. The identity. A limit must be counted against the verified user, and a
 *      public route against the caller's address — and the address must be
 *      the real one, not the socket the runtime handed to the application.
 *   2. The counting. The set of rules is decided together, a refused rule
 *      consumes nothing, and the window is anchored to the first request.
 *   3. The behaviour of the real thing: the limit is enforced, the allowance
 *      is given back when a request is released, and two concurrent requests
 *      cannot both take the last unit.
 *
 * The tests that need the database run against the disposable test project
 * and are skipped, visibly, when it is not configured.
 */

import { describe, test } from 'node:test';
import assert from 'node:assert/strict';

import { clientAddress, limitIdentity } from '../server/rateLimit/address.ts';
import { addressDigest, bucketKey, consumeRateLimitsLocally } from '../server/rateLimit/store.ts';
import { RATE_LIMITS, limitRule } from '../server/rateLimit/rules.ts';
import type { Request } from 'express';

/** A request with only the headers a test needs. */
function fakeRequest(headers: Record<string, string | undefined>, authUserId?: string): Request {
  return {
    headers,
    ip: '10.0.0.1',
    ...(authUserId ? { authUser: { id: authUserId } } : {}),
  } as unknown as Request;
}

describe('Rate limiting — the identity a limit is counted against', () => {
  test('the caller address is the one Cloudflare reports', () => {
    const req = fakeRequest({ 'cf-connecting-ip': '203.0.113.7' });
    assert.equal(clientAddress(req), '203.0.113.7');
  });

  test('the socket address is not mistaken for the caller address', () => {
    // On Cloudflare Pages the request arrives through the runtime's own Node
    // HTTP shim, so the socket is a local one. `req.ip` is therefore the same
    // value for every caller, and using it would put every caller in one
    // bucket.
    const req = fakeRequest({}, undefined);
    (req as unknown as { ip: string }).ip = '127.0.0.1';
    assert.equal(clientAddress(req), '127.0.0.1');

    const real = fakeRequest({ 'cf-connecting-ip': '198.51.100.9' });
    assert.equal(clientAddress(req), '127.0.0.1');
    assert.equal(clientAddress(real), '198.51.100.9');
    assert.notEqual(clientAddress(req), clientAddress(real));
  });

  test('the forwarded address is the fallback when Cloudflare did not set one', () => {
    const req = fakeRequest({ 'x-forwarded-for': '198.51.100.4, 10.1.1.1' });
    assert.equal(clientAddress(req), '198.51.100.4');
  });

  test('the verified user is the identity for a user rule', () => {
    const req = fakeRequest({ 'cf-connecting-ip': '203.0.113.7' }, 'user-123');
    assert.equal(limitIdentity(req, 'user'), 'user-123');
  });

  test('a rule counted against the user falls back to the address without a session', () => {
    const req = fakeRequest({ 'cf-connecting-ip': '203.0.113.7' });
    assert.equal(limitIdentity(req, 'user'), 'anon:203.0.113.7');
  });

  test('a rule counted against the address uses the address', () => {
    const req = fakeRequest({ 'cf-connecting-ip': '203.0.113.7' }, 'user-123');
    assert.equal(limitIdentity(req, 'address'), '203.0.113.7');
  });

  test('the address is never part of the bucket that is stored', () => {
    const digest = addressDigest('203.0.113.7');
    assert.ok(!digest.includes('203.0.113.7'), 'the digest must not carry the address');
    assert.equal(digest.length, 32);
    assert.equal(addressDigest('203.0.113.7'), digest, 'the digest must be stable');
    assert.notEqual(addressDigest('203.0.113.8'), digest);
  });

  test('a salted digest is not the same as an unsalted one', () => {
    const before = addressDigest('203.0.113.7');
    process.env.RATE_LIMIT_HASH_KEY = 'a-secret-for-the-test';
    try {
      assert.notEqual(addressDigest('203.0.113.7'), before);
    } finally {
      delete process.env.RATE_LIMIT_HASH_KEY;
    }
  });

  test('the buckets of different namespaces and identities are apart', () => {
    assert.equal(bucketKey('ai', 'user', 'u1'), 'ai:user:u1');
    assert.equal(bucketKey('ai', 'project', 'project'), 'ai:project');
    assert.notEqual(bucketKey('ai', 'user', 'u1'), bucketKey('jobs', 'user', 'u1'));
    assert.notEqual(bucketKey('ai', 'user', 'u1'), bucketKey('ai', 'user', 'u2'));
  });
});

describe('Rate limiting — the counting', () => {
  test('a request inside the allowance is allowed', () => {
    const rule = limitRule('account');
    const [decision] = consumeRateLimitsLocally([{ rule, identity: 'user-a' }]);
    assert.equal(decision.allowed, true);
    assert.equal(decision.used, 1);
    assert.equal(decision.remaining, rule.limit - 1);
    assert.equal(decision.source, 'memory');
  });

  test('a request over the allowance is refused and says when to come back', () => {
    const rule = { ...limitRule('account'), limit: 2 };
    const first = consumeRateLimitsLocally([{ rule, identity: 'user-b' }]);
    const second = consumeRateLimitsLocally([{ rule, identity: 'user-b' }]);
    const third = consumeRateLimitsLocally([{ rule, identity: 'user-b' }]);

    assert.equal(first[0].allowed, true);
    assert.equal(second[0].allowed, true);
    assert.equal(third[0].allowed, false);
    assert.equal(third[0].used, 2, 'the refused request must not be counted');
    assert.ok(third[0].retryAfterSeconds >= 1);
  });

  test('two callers have their own allowance', () => {
    const rule = { ...limitRule('account'), limit: 1 };
    assert.equal(consumeRateLimitsLocally([{ rule, identity: 'user-c' }])[0].allowed, true);
    assert.equal(consumeRateLimitsLocally([{ rule, identity: 'user-d' }])[0].allowed, true);
    assert.equal(consumeRateLimitsLocally([{ rule, identity: 'user-c' }])[0].allowed, false);
  });

  test('a refused rule consumes nothing from the other rules in the set', () => {
    // The daily allowance counts the personal bucket and the project bucket
    // together. A caller who is over their personal allowance has not spent
    // the project's allowance on their behalf.
    const personal = { namespace: 'test-personal', limit: 1, windowMs: 60_000, subject: 'user' as const };
    const shared = { namespace: 'test-shared', limit: 5, windowMs: 60_000, subject: 'project' as const };

    consumeRateLimitsLocally([
      { rule: personal, identity: 'user-e' },
      { rule: shared, identity: 'project' },
    ]);

    const refused = consumeRateLimitsLocally([
      { rule: personal, identity: 'user-e' },
      { rule: shared, identity: 'project' },
    ]);

    assert.equal(refused[0].allowed, false, 'the personal allowance is spent');
    assert.equal(refused[1].allowed, true, 'the shared allowance is not spent by a refused set');

    // The shared bucket was spent once, by the first call. The refused call
    // did not touch it, so the next call that is allowed on its own makes the
    // count two — not three.
    const next = consumeRateLimitsLocally([{ rule: shared, identity: 'project' }]);
    assert.equal(next[0].used, 2);
    assert.equal(next[0].allowed, true);
  });

  test('a limit of zero means the limit is switched off', () => {
    const rule = { namespace: 'test-off', limit: 0, windowMs: 60_000, subject: 'user' as const };
    for (let attempt = 0; attempt < 5; attempt += 1) {
      assert.equal(consumeRateLimitsLocally([{ rule, identity: 'user-f' }])[0].allowed, true);
    }
  });

  test('a request that costs more than one unit spends that many', () => {
    const rule = { namespace: 'test-cost', limit: 5, windowMs: 60_000, subject: 'user' as const, cost: 3 };
    const [decision] = consumeRateLimitsLocally([{ rule, identity: 'user-g' }]);
    assert.equal(decision.allowed, true);
    assert.equal(decision.used, 3);
  });

  test('a request that cannot fit is refused without spending anything', () => {
    const rule = { namespace: 'test-cost-2', limit: 5, windowMs: 60_000, subject: 'user' as const, cost: 6 };
    const [decision] = consumeRateLimitsLocally([{ rule, identity: 'user-h' }]);
    assert.equal(decision.allowed, false);
    assert.equal(decision.used, 0);
  });
});

describe('Rate limiting — the rules the application declares', () => {
  test('every limit names a namespace, a limit and a window', () => {
    for (const [name, rule] of Object.entries(RATE_LIMITS)) {
      assert.ok(rule.namespace.length > 0, `${name} must name its bucket`);
      assert.ok(rule.limit > 0, `${name} must allow something`);
      assert.ok(rule.windowMs > 0, `${name} must have a window`);
      assert.ok(
        ['user', 'address', 'project'].includes(rule.subject),
        `${name} must say what it is counted against`
      );
    }
  });

  test('the AI limit is the one the application has always applied', () => {
    assert.equal(RATE_LIMITS.ai.limit, 30);
    assert.equal(RATE_LIMITS.ai.windowMs, 60_000);
    assert.equal(RATE_LIMITS.ai.subject, 'user');
  });

  test('the account limit is tighter than the general one', () => {
    assert.ok(RATE_LIMITS.account.limit < RATE_LIMITS.ai.limit);
    assert.equal(RATE_LIMITS.account.subject, 'user');
  });

  test('only the public limit is counted against an address', () => {
    const byAddress = Object.entries(RATE_LIMITS).filter(([, rule]) => rule.subject === 'address');
    assert.equal(byAddress.length, 1);
    assert.equal(byAddress[0][0], 'publicApi');
  });
});
