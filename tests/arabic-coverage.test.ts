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

import { diffCoverage, literalsIn, unescapeLiteral } from '../scripts/lib/arabicCoverage.mjs';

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

describe('the scan reads the string the component holds, not the source text', () => {
  // Nine strings sat in the baseline as untranslated while their Arabic was
  // already in the catalogue: the scan kept the backslash from the source, so
  // `Today\'s Next Step` was looked up with a backslash in it and never found.
  test('an apostrophe escaped in the source is looked up unescaped', () => {
    const source = "const a = t('Today\\'s Next Step');";
    assert.deepEqual([...literalsIn(source)], ["Today's Next Step"]);
  });

  test('a unicode escape becomes the character it stands for', () => {
    const source = "const a = t('role\\u2019s skills');";
    assert.deepEqual([...literalsIn(source)], ['role\u2019s skills']);
  });

  test('a newline escape becomes a newline', () => {
    assert.equal(unescapeLiteral('one\\ntwo'), 'one\ntwo');
  });

  test('a doubled backslash stays one backslash', () => {
    assert.equal(unescapeLiteral('a\\\\b'), 'a\\b');
  });
});

describe('the baseline is a list of tokens, not of untranslated prose', () => {
  // Anything with a sentence in it belongs in the catalogue. The baseline is
  // for the brand name and for machine tokens such as `{percent}%`.
  test('no baseline entry reads as a sentence', () => {
    const baseline: Record<string, string[]> = JSON.parse(
      readFileSync(join(REPO_ROOT, 'translations', 'arabic-baseline.json'), 'utf8')
    );
    const prose = Object.entries(baseline).flatMap(([file, list]) =>
      list
        .filter((item) => item.trim().split(/\s+/).length > 2)
        .map((item) => `${file}: "${item}"`)
    );
    assert.deepEqual(prose, [], 'translate these instead of recording them as outstanding');
  });
});
