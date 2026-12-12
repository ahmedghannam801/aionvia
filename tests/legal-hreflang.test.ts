/**
 * The Arabic and English legal pages have to announce each other.
 *
 * A page that exists twice, once per language, and says nothing about it is
 * two documents competing for the same query. Each head now carries the
 * alternates, with `x-default` pointing at the English one.
 */

import { describe, test } from 'node:test';
import assert from 'node:assert/strict';

import { alternatesFor, resolvePublicPage } from '../server/seo/publicPages.ts';

describe('the alternates between the two languages', () => {
  test('a page with a twin names both and the default', () => {
    const alternates = alternatesFor('/privacy');
    assert.deepEqual(alternates, [
      { hreflang: 'en', path: '/privacy' },
      { hreflang: 'ar', path: '/privacy/ar' },
      { hreflang: 'x-default', path: '/privacy' },
    ]);
  });

  test('the Arabic address names the same pair', () => {
    assert.deepEqual(alternatesFor('/privacy/ar'), alternatesFor('/privacy'));
  });

  test('a page with no twin says nothing', () => {
    // The terms are published in English only, by design.
    assert.equal(alternatesFor('/terms'), undefined);
  });
});

describe('the pages themselves', () => {
  test('the Arabic privacy page is Arabic and is a document of its own', async () => {
    const page = await resolvePublicPage('/privacy/ar');
    assert.ok(page, 'no page at /privacy/ar');
    assert.match(page!.html, /<html lang="ar"/);
    assert.match(page!.html, /dir="rtl"/);
    assert.match(page!.html, /الخصوصية والتحليلات/);
    assert.match(page!.html, /rel="alternate" hreflang="en" href="https:\/\/aionvia\.site\/privacy"/);
  });

  test('the English privacy page points at its Arabic twin', async () => {
    const page = await resolvePublicPage('/privacy');
    assert.ok(page);
    assert.match(page!.html, /hreflang="ar" href="https:\/\/aionvia\.site\/privacy\/ar"/);
  });

  test('the contact pair carries the alternates in both directions', async () => {
    for (const path of ['/contact', '/contact/ar']) {
      const page = await resolvePublicPage(path);
      assert.ok(page, `no page at ${path}`);
      assert.match(page!.html, /hreflang="ar" href="https:\/\/aionvia\.site\/contact\/ar"/);
      assert.match(page!.html, /hreflang="x-default" href="https:\/\/aionvia\.site\/contact"/);
    }
  });
});
