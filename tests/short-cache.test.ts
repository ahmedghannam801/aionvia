/**
 * The reads an AI route repeats are paid for once.
 *
 * Cloudflare Workers cap subrequests per invocation, and the tailored-CV route
 * ran out of them, which the candidate saw as "the CV could not be written".
 * The same record was being read twice in one request; a few seconds of reuse
 * keeps the route inside the budget.
 */

import { describe, test, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { cached, clearShortCache, clearUserCache, SHORT_CACHE_TTL_MS } from '../server/ai/shortCache.ts';

const REPO_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const read = (path: string) => readFileSync(join(REPO_ROOT, path), 'utf8');

describe('the short cache', () => {
  beforeEach(() => clearShortCache());

  test('a second read of the same key is not a second load', async () => {
    let loads = 0;
    const load = async () => {
      loads += 1;
      return { value: loads };
    };
    const first = await cached('k', load);
    const second = await cached('k', load);
    assert.equal(loads, 1);
    assert.deepEqual(first, second);
  });

  test('a different key is a different read', async () => {
    let loads = 0;
    const load = async () => {
      loads += 1;
      return loads;
    };
    await cached('a', load);
    await cached('b', load);
    assert.equal(loads, 2);
  });

  test('a failed load is not cached', async () => {
    let attempts = 0;
    const load = async () => {
      attempts += 1;
      if (attempts === 1) throw new Error('transient');
      return 'ok';
    };
    await assert.rejects(() => cached('boom', load));
    assert.equal(await cached('boom', load), 'ok');
    assert.equal(attempts, 2);
  });

  test('a user can be cleared without touching anybody else', async () => {
    let loads = 0;
    const load = async () => {
      loads += 1;
      return loads;
    };
    await cached('ats-facts:user-1', load);
    await cached('ats-facts:user-2', load);
    clearUserCache('user-1');
    await cached('ats-facts:user-1', load);
    assert.equal(loads, 3);
  });

  test('it is short by design', () => {
    assert.ok(SHORT_CACHE_TTL_MS <= 60_000);
  });
});

describe('the two heavy loaders go through it', () => {
  test('the ATS facts are cached', () => {
    const source = read('server/cv/jobDescription.ts');
    assert.match(source, /cached\(`ats-facts:/);
  });

  test('the grounding profile is cached', () => {
    const source = read('server/ai/groundingProfile.ts');
    assert.match(source, /cached\(`grounding:/);
  });
});
