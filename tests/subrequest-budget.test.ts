/**
 * One AI request must not pay twice for the same context.
 *
 * The deployed runtime caps subrequests per invocation, and every Supabase
 * read is one. The career context is the biggest reader in the request — a
 * dozen tables — and the tailored-CV route asked for it twice: once to compose
 * the feature instruction and once inside the feature itself. That is what put
 * the Gemini call over the cap, and the candidate saw "the CV could not be
 * written".
 */

import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const REPO_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const read = (path: string) => readFileSync(join(REPO_ROOT, path), 'utf8');

describe('the reads a request repeats', () => {
  test('the career context is reused instead of re-read', () => {
    const source = read('server/ai/careerContext.ts');
    assert.match(source, /cached\(cacheKey/, 'the context must go through the short cache');
    assert.match(source, /loadAiCareerContextUncached/, 'with the real load behind it');
  });

  test('the ATS facts and the grounding profile are reused too', () => {
    assert.match(read('server/cv/jobDescription.ts'), /cached\(`ats-facts:/);
    assert.match(read('server/ai/groundingProfile.ts'), /cached\(`grounding:/);
  });

  test('the cache is short enough to stay honest', () => {
    assert.match(read('server/ai/shortCache.ts'), /SHORT_CACHE_TTL_MS = 30_000/);
  });
});
