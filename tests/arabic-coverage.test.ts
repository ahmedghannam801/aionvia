/**
 * The Arabic catalogue has to stay in step with the English text.
 *
 * The landing page shipped with whole paragraphs in English inside the Arabic
 * interface, and nothing failed when that happened. The check now fails on a
 * string that has no Arabic twin, and on a baseline entry that has been
 * translated but left in the list, so the debt can only shrink.
 */

import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import { diffCoverage } from '../scripts/lib/arabicCoverage.mjs';

const REPO_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');

describe('the Arabic coverage rule', () => {
  test('a catalogue that matches the baseline passes', () => {
    const missing = { 'src/a.tsx': ['Save'] };
    const baseline = { 'src/a.tsx': ['Save'] };
    assert.deepEqual(diffCoverage(missing, baseline), []);
  });

  test('a new English string with no Arabic twin fails', () => {
    const missing = { 'src/a.tsx': ['Save', 'Download your CV'] };
    const baseline = { 'src/a.tsx': ['Save'] };
    const problems = diffCoverage(missing, baseline);
    assert.equal(problems.length, 1);
    assert.match(problems[0], /Download your CV/);
  });

  test('a file that is not in the baseline at all still fails', () => {
    const problems = diffCoverage({ 'src/new.tsx': ['Hello'] }, {});
    assert.equal(problems.length, 1);
  });

  test('a baseline entry that has been translated must be removed', () => {
    const problems = diffCoverage({}, { 'src/a.tsx': ['Save'] });
    assert.equal(problems.length, 1);
    assert.match(problems[0], /is translated now/);
  });
});

describe('the check is wired into the build', () => {
  const pkg = JSON.parse(readFileSync(join(REPO_ROOT, 'package.json'), 'utf8'));

  test('the build runs it', () => {
    assert.match(pkg.scripts.build, /check-arabic-keys/);
  });

  test('it can be run on its own', () => {
    assert.equal(pkg.scripts['check:arabic'], 'tsx scripts/check-arabic-keys.mjs');
  });

  test('the baseline is committed, so the build does not depend on a local run', () => {
    const baseline = JSON.parse(
      readFileSync(join(REPO_ROOT, 'translations', 'arabic-baseline.json'), 'utf8')
    );
    assert.ok(Object.keys(baseline).length > 0);
  });
});
