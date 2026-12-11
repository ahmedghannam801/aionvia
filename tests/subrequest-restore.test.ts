/**
 * The subrequest counter has to put the worker back as it found it.
 *
 * The generate route wraps fetch so it can count what a generation costs. The
 * wrapper was only removed on the failure path, so a request that succeeded
 * left it installed: the next invocation in the same isolate counted through
 * two wrappers, and the number stopped meaning anything. The route now restores
 * fetch on every exit.
 */

import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const REPO_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const app = readFileSync(join(REPO_ROOT, 'app.ts'), 'utf8');

const start = app.indexOf("app.post('/api/cv/job-description/generate'");
const route = app.slice(start, start + 9000);

describe('the generate route restores the fetch it wrapped', () => {
  test('the route is the one under test', () => {
    assert.ok(start > 0, 'generate route not found in app.ts');
    assert.match(route, /originalFetch/);
  });

  test('it restores on every exit, not only on failure', () => {
    assert.match(route, /finally\s*\{[\s\S]{0,400}globalThis\.fetch = originalFetch;/);
  });

  test('it restores in exactly one place, so no path can skip it', () => {
    const restores = route.match(/globalThis\.fetch = originalFetch;/g) ?? [];
    assert.equal(restores.length, 1);
  });
});
