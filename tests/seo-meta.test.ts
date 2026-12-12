/**
 * The metadata of a page: one description, and it follows the language.
 *
 * Two defects are pinned here.
 *
 * The same page published two different descriptions of itself. The meta tag
 * and the structured data each carried a copy, and the copies drifted, so a
 * crawler read "career operating system" in one place and "career development
 * platform" in another. The sentence now lives in one module and both sides
 * import it.
 *
 * The document title stayed English in Arabic mode. The interface, the
 * direction and the copy all switched to Arabic and the tab did not, so an
 * Arabic reader's bookmark and share card were English.
 */

import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import { LANDING_DESCRIPTION, LANDING_TITLE } from '../shared/seoCopy.ts';
import { routeMetaFor } from '../src/lib/seo.ts';
import { AR_VIEW_META } from '../src/lib/seoArabic.ts';
import { APP_ROUTES } from '../src/lib/routing.ts';

const REPO_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const read = (path: string) => readFileSync(join(REPO_ROOT, path), 'utf8');

/** Whether a string contains at least one Arabic letter. */
const hasArabic = (value: string) => /[\u0621-\u064A]/.test(value);

describe('one description of the site', () => {
  test('the served page carries the shared sentence', () => {
    const html = read('index.html');
    const description = html.match(/name="description"\s*\n?\s*content="([^"]+)"/)?.[1];
    assert.equal(description, LANDING_DESCRIPTION);
  });

  test('the structured data carries the shared sentence, not a copy of it', () => {
    // Comments are allowed to name the drift; only a live string is a copy.
    const source = read('server/seo/jsonld.ts')
      .replace(/\/\*[\s\S]*?\*\//g, '')
      .replace(/^\s*\/\/.*$/gm, '');
    assert.match(source, /from '\.\.\/\.\.\/shared\/seoCopy\.ts'/, 'jsonld.ts must import the copy');
    assert.doesNotMatch(
      source,
      /career (development platform|operating system)/,
      'jsonld.ts must not hold a second copy of the description'
    );
  });

  test('the landing title is the shared one', () => {
    assert.equal(routeMetaFor('landing').title, LANDING_TITLE);
    assert.equal(routeMetaFor('landing').description, LANDING_DESCRIPTION);
  });
});

describe('the metadata follows the interface language', () => {
  test('the landing title and description are Arabic in Arabic mode', () => {
    const english = routeMetaFor('landing');
    const arabic = routeMetaFor('landing', { language: 'ar' });
    assert.ok(hasArabic(arabic.title), `expected an Arabic title, got "${arabic.title}"`);
    assert.ok(hasArabic(arabic.description), 'expected an Arabic description');
    assert.notEqual(arabic.title, english.title);
    assert.notEqual(arabic.description, english.description);
  });

  test('every route the application can open has an Arabic title and description', () => {
    const missing: string[] = [];
    for (const route of APP_ROUTES) {
      const meta = routeMetaFor(route, { language: 'ar' });
      if (!hasArabic(meta.title)) missing.push(`${route}: no Arabic title`);
      if (!hasArabic(meta.description)) missing.push(`${route}: no Arabic description`);
    }
    assert.deepEqual(missing, []);
  });

  test('the Arabic titles are not the English ones with Arabic glued on', () => {
    // A title that is still half English is the defect, not the fix: the tab
    // has to read as Arabic.
    const latinWords: string[] = [];
    for (const [view, meta] of Object.entries(AR_VIEW_META)) {
      const words = meta.title.match(/[A-Za-z]{4,}/g) ?? [];
      // The brand is written in Arabic, so any Latin word of length here is
      // an untranslated word rather than a name.
      if (words.length > 0) latinWords.push(`${view}: ${words.join(', ')}`);
    }
    assert.deepEqual(latinWords, []);
  });
});
