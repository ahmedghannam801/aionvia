/**
 * Every public role page has an Arabic twin at /careers/<id>/ar.
 *
 * The role pages are generated from the catalogue rather than written out, so
 * the twin, the alternates and the switch back to English all come from the
 * same record. A reader who lands on the Arabic page has to be able to tell
 * it apart from the English one, and a crawler has to be told they are one
 * document in two languages.
 */

import { describe, test } from 'node:test';
import assert from 'node:assert/strict';

import { alternatesFor, resolvePublicPage } from '../server/seo/publicPages.ts';

const SITE = 'https://aionvia.site';

describe('the Arabic role page', () => {
  test('is Arabic, right to left, and titled from the catalogue', async () => {
    const page = await resolvePublicPage('/careers/data-analyst/ar');
    assert.ok(page, 'no page at /careers/data-analyst/ar');
    assert.match(page!.html, /<html lang="ar"/);
    assert.match(page!.html, /dir="rtl"/);
    assert.match(page!.html, /محلّل بيانات/);
    assert.match(page!.html, /<title>/);
    assert.doesNotMatch(page!.html, /<h1>Data Analyst<\/h1>/);
  });

  test('names the English page as its twin, and the English page names it back', async () => {
    const arabic = await resolvePublicPage('/careers/data-analyst/ar');
    assert.match(arabic!.html, new RegExp(`hreflang="en" href="${SITE}/careers/data-analyst"`));
    assert.match(arabic!.html, new RegExp(`hreflang="x-default" href="${SITE}/careers/data-analyst"`));

    const english = await resolvePublicPage('/careers/data-analyst');
    assert.ok(english);
    assert.match(english!.html, new RegExp(`hreflang="ar" href="${SITE}/careers/data-analyst/ar"`));
    assert.match(english!.html, /<h1>Data Analyst<\/h1>/);
  });

  test('the switch on each page leads to the other language', async () => {
    const arabic = await resolvePublicPage('/careers/data-analyst/ar');
    assert.match(arabic!.html, /href="\/careers\/data-analyst"[^>]*lang="en"[^>]*>English</);
    const english = await resolvePublicPage('/careers/data-analyst');
    assert.match(english!.html, /href="\/careers\/data-analyst\/ar"[^>]*lang="ar"[^>]*>العربية</);
  });

  test('the alternates are the same pair from either side', () => {
    const pair = [
      { hreflang: 'en', path: '/careers/data-analyst' },
      { hreflang: 'ar', path: '/careers/data-analyst/ar' },
      { hreflang: 'x-default', path: '/careers/data-analyst' },
    ];
    assert.deepEqual(alternatesFor('/careers/data-analyst'), pair);
    assert.deepEqual(alternatesFor('/careers/data-analyst/ar'), pair);
  });

  test('a role that does not exist still resolves to nothing', async () => {
    assert.ok(!(await resolvePublicPage('/careers/no-such-role/ar')));
  });
});
