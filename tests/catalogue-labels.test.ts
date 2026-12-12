/**
 * The catalogue chrome became a parameter so a page could be Arabic.
 *
 * That refactor is only safe if the English pages are untouched by it: the
 * browser is shared by the career, learning and opportunity catalogues, and a
 * label that quietly changed its wording would change three pages at once.
 * The English sentences are pinned here, in the states they appear in.
 */

import { describe, test } from 'node:test';
import assert from 'node:assert/strict';

import { resolvePublicPage } from '../server/seo/publicPages.ts';

describe('the English catalogue chrome', () => {
  test('the whole catalogue reads as it did', async () => {
    const page = await resolvePublicPage('/careers');
    assert.ok(page);
    const html = page!.html;
    for (const part of [
      '<h1>Career roles</h1>',
      '<button class="button" type="submit">Search</button>',
      '<h2 class="facets-heading">Filters</h2>',
      '<h3 id="facet-domain">Domain</h3>',
      '<h3 id="facet-level">Seniority</h3>',
      '<h3 id="facet-salary">Salary band</h3>',
      'Which role are you looking for?',
    ]) {
      assert.ok(html.includes(part), `the English index lost: ${part}`);
    }
  });

  test('a narrowed catalogue still counts and clears in English', async () => {
    const searched = await resolvePublicPage('/careers', 'q=data');
    assert.ok(searched);
    assert.match(searched!.html, /<h2 id="results-heading">\d+ roles for \u201cdata\u201d<\/h2>/);
    assert.match(searched!.html, /Showing \d+ of \d+ roles that match\./);
    assert.match(searched!.html, /Skip to results/);

    const filtered = await resolvePublicPage(
      '/careers',
      'domain=' + encodeURIComponent('Data & Analytics')
    );
    assert.ok(filtered);
    assert.match(filtered!.html, /<span class="active-label">1 filter<\/span>/);
    assert.match(filtered!.html, />Clear all</);
    assert.match(filtered!.html, /Remove this filter/);
  });

  test('the empty state still offers the same way out', async () => {
    const page = await resolvePublicPage('/careers', 'q=zzzqqq');
    assert.ok(page);
    assert.match(page!.html, /No roles match \u201czzzqqq\u201d/);
    assert.match(page!.html, /Nothing matched that\. Try a shorter word/);
    assert.match(page!.html, />Clear the search and filters</);
  });
});
