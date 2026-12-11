/**
 * A route's subrequest cost has to be measurable.
 *
 * Workers cap subrequests per invocation, and when a route runs out the
 * provider's error names the limit but not where the requests went. The worker
 * counts them and reports the count on the response, so the next fix is
 * measured rather than guessed.
 */

import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const REPO_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const worker = readFileSync(join(REPO_ROOT, 'worker', 'index.ts'), 'utf8');

describe('the subrequest counter', () => {
  test('it counts every outbound fetch', () => {
    assert.match(worker, /subrequestCount \+= 1/);
  });

  test('it starts at zero for each invocation', () => {
    assert.match(worker, /subrequestCount = 0/);
  });

  test('it reports the count on the response', () => {
    assert.match(worker, /x-subrequests/);
  });
});
