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

import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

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

describe('the route to it', () => {
  // A page the renderer can build is still a 404 if nothing serves it: the
  // Arabic address is two segments deep, and the one-segment Express pattern
  // does not match it. The registration is checked here so that a renderer
  // change cannot quietly take the page offline again.
  test('the application serves the two-segment Arabic address', () => {
    const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
    const source = readFileSync(resolve(root, 'app.ts'), 'utf8');
    assert.match(source, /app\.get\('\/careers\/:slug\/ar', publicPageHandler\)/);
    // The same trap twice: /learning/ar matches none of the one-segment
    // patterns, and a page nobody routes to is a page nobody reads.
    assert.match(source, /app\.get\('\/learning\/ar', publicPageHandler\)/);
  });
});

describe('the Arabic career index', () => {
  test('is Arabic from the heading to the filters', async () => {
    const page = await resolvePublicPage('/careers/ar');
    assert.ok(page, 'no page at /careers/ar');
    const html = page!.html;
    assert.match(html, /<html lang="ar"/);
    assert.match(html, /dir="rtl"/);
    assert.match(html, /<h1>المسارات المهنية<\/h1>/);
    assert.match(html, /<form class="browse-search" method="get" action="\/careers\/ar"/);
    assert.match(html, /<button class="button" type="submit">ابحث<\/button>/);
    assert.match(html, /<h3 id="facet-domain">المجال<\/h3>/);
    assert.match(html, /<h3 id="facet-level">المستوى<\/h3>/);
    assert.match(html, /<h3 id="facet-salary">نطاق الراتب<\/h3>/);
  });

  test('carries none of the browser chrome in English', async () => {
    const page = await resolvePublicPage('/careers/ar');
    const html = page!.html;
    for (const english of ['>Search<', '>Filters<', '>Clear all<', 'Skip to results', 'Remove this filter']) {
      assert.ok(!html.includes(english), `English chrome left on the Arabic index: ${english}`);
    }
  });

  test('a search answers in Arabic and the cards lead to the Arabic pages', async () => {
    const page = await resolvePublicPage('/careers/ar', 'q=' + encodeURIComponent('بيانات'));
    assert.ok(page);
    const html = page!.html;
    assert.match(html, /<h2 id="results-heading">\d+ دورًا تطابق «بيانات»<\/h2>/);
    assert.match(html, /يعرض \d+ من \d+ نتيجة مطابقة/);
    assert.match(html, /href="\/careers\/data-analyst\/ar"/);
    assert.match(html, /noindex/);
    assert.match(html, /<link rel="canonical" href="https:\/\/aionvia\.site\/careers\/ar" \/>/);
  });

  test('the pair names each other and the switch leads across', async () => {
    assert.deepEqual(alternatesFor('/careers/ar'), [
      { hreflang: 'en', path: '/careers' },
      { hreflang: 'ar', path: '/careers/ar' },
      { hreflang: 'x-default', path: '/careers' },
    ]);
    const arabic = await resolvePublicPage('/careers/ar');
    assert.match(arabic!.html, /href="\/careers"[^>]*lang="en"[^>]*>English</);
    const english = await resolvePublicPage('/careers');
    assert.match(english!.html, new RegExp(`hreflang="ar" href="${SITE}/careers/ar"`));
    assert.match(english!.html, /href="\/careers\/ar"[^>]*lang="ar"[^>]*>العربية</);
    assert.match(english!.html, /<h1>Career roles<\/h1>/);
  });
});

describe('the Arabic index says something under each domain', () => {
  test('every domain carries its Arabic summary', async () => {
    const page = await resolvePublicPage('/careers/ar');
    const html = page!.html;
    assert.match(html, /بناء منتجات ومنصات برمجية وتشغيلها\./);
    assert.match(html, /تحويل البيانات إلى قرارات عبر التحليل والنمذجة والتقارير\./);
    assert.match(html, /حماية الأنظمة والبيانات والأشخاص من التهديدات ومن المخاطر التنظيمية\./);
    assert.ok(
      !html.includes('Building, shipping and operating software products and platforms.'),
      'an English domain summary is still on the Arabic index'
    );
  });

  test('the empty state suggests Arabic searches that find something', async () => {
    const empty = await resolvePublicPage('/careers/ar', 'q=zzzqqq');
    assert.match(empty!.html, /href="\/careers\/ar\?q=%D9%85%D8%AD%D9%84%D9%84%20%D8%A8%D9%8A%D8%A7%D9%86%D8%A7%D8%AA"/);
    for (const [query, expected] of [
      ['محلل بيانات', 'دورًا'],
      ['تمريض', 'دور واحد يطابق'],
    ] as const) {
      const page = await resolvePublicPage('/careers/ar', 'q=' + encodeURIComponent(query));
      assert.ok(page!.html.includes(expected), `${query} did not produce "${expected}"`);
    }
  });
});

describe('the Arabic learning index', () => {
  // This suite runs without a database, so the catalogue is empty here: what
  // is checked is the chrome, which is the part that would otherwise ship in
  // English. The cards are checked against the live catalogue.
  test('is Arabic around the search box and the page furniture', async () => {
    const page = await resolvePublicPage('/learning/ar');
    assert.ok(page, 'no page at /learning/ar');
    const html = page!.html;
    assert.match(html, /<html lang="ar"/);
    assert.match(html, /<h1>مصادر التعلّم<\/h1>/);
    assert.match(html, /<form class="browse-search" method="get" action="\/learning\/ar"/);
    assert.match(html, /<button class="button" type="submit">ابحث<\/button>/);
    assert.match(html, /ماذا تريد أن تتعلّم؟/);
    assert.match(html, /<h2>تعلّم مقابل فجوتك أنت<\/h2>/);
    assert.match(html, /افتح مركز التعلّم/);
    assert.match(html, /<link rel="canonical" href="https:\/\/aionvia\.site\/learning\/ar" \/>/);
  });

  test('its English page is untouched and names its twin', async () => {
    const english = await resolvePublicPage('/learning');
    assert.ok(english);
    assert.match(english!.html, /<h1>Learning resources<\/h1>/);
    assert.match(english!.html, /<button class="button" type="submit">Search<\/button>/);
    assert.match(english!.html, new RegExp(`hreflang="ar" href="${SITE}/learning/ar"`));
    assert.deepEqual(alternatesFor('/learning/ar'), [
      { hreflang: 'en', path: '/learning' },
      { hreflang: 'ar', path: '/learning/ar' },
      { hreflang: 'x-default', path: '/learning' },
    ]);
  });
});

describe('the Arabic opportunities index', () => {
  // The suite runs without a database, so the catalogue is empty here and the
  // chrome is what gets checked; the cards are checked against the live
  // catalogue.
  test('is Arabic around the search box and the page furniture', async () => {
    const page = await resolvePublicPage('/opportunities/ar');
    assert.ok(page, 'no page at /opportunities/ar');
    const html = page!.html;
    assert.match(html, /<html lang="ar"/);
    assert.match(html, /<h1>الفرص والأنشطة<\/h1>/);
    assert.match(html, /<form class="browse-search" method="get" action="\/opportunities\/ar"/);
    assert.match(html, /أي نوع من الفرص تبحث عنه؟/);
    assert.match(html, /<h2>مطابقة لفجوتك أنت<\/h2>/);
    assert.match(html, /اطّلع على الفرص المطابقة لك/);
    assert.match(html, /<link rel="canonical" href="https:\/\/aionvia\.site\/opportunities\/ar" \/>/);
  });

  test('its English page is untouched and names its twin', async () => {
    const english = await resolvePublicPage('/opportunities');
    assert.ok(english);
    assert.match(english!.html, /<h1>Opportunities &amp; activities<\/h1>/);
    assert.match(english!.html, /<button class="button" type="submit">Search<\/button>/);
    assert.match(english!.html, new RegExp(`hreflang="ar" href="${SITE}/opportunities/ar"`));
    assert.deepEqual(alternatesFor('/opportunities/ar'), [
      { hreflang: 'en', path: '/opportunities' },
      { hreflang: 'ar', path: '/opportunities/ar' },
      { hreflang: 'x-default', path: '/opportunities' },
    ]);
  });
});

describe('the Arabic record pages', () => {
  test('each record has a pair, recognised from the address', () => {
    assert.deepEqual(alternatesFor('/learning/course/abc'), [
      { hreflang: 'en', path: '/learning/course/abc' },
      { hreflang: 'ar', path: '/learning/course/abc/ar' },
      { hreflang: 'x-default', path: '/learning/course/abc' },
    ]);
    assert.deepEqual(alternatesFor('/opportunities/opp-1/ar'), [
      { hreflang: 'en', path: '/opportunities/opp-1' },
      { hreflang: 'ar', path: '/opportunities/opp-1/ar' },
      { hreflang: 'x-default', path: '/opportunities/opp-1' },
    ]);
  });

  test('the application routes both Arabic record addresses', () => {
    const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
    const source = readFileSync(resolve(root, 'app.ts'), 'utf8');
    assert.match(source, /app\.get\('\/learning\/course\/:id\/ar', publicPageHandler\)/);
    assert.match(source, /app\.get\('\/opportunities\/:id\/ar', publicPageHandler\)/);
  });
});

describe('the Arabic category pages', () => {
  test('the pair is recognised from the address', () => {
    assert.deepEqual(alternatesFor('/learning/category/data/ar'), [
      { hreflang: 'en', path: '/learning/category/data' },
      { hreflang: 'ar', path: '/learning/category/data/ar' },
      { hreflang: 'x-default', path: '/learning/category/data' },
    ]);
  });
});

describe('the Arabic about page', () => {
  test('is Arabic and names its English twin', async () => {
    const page = await resolvePublicPage('/about/ar');
    assert.ok(page, 'no page at /about/ar');
    const html = page!.html;
    assert.match(html, /<html lang="ar"/);
    assert.match(html, /<h1>عن Aionvia<\/h1>/);
    assert.match(html, /<h2>ما تفعله المنصة<\/h2>/);
    assert.match(html, /<link rel="canonical" href="https:\/\/aionvia\.site\/about\/ar" \/>/);
    assert.match(html, /hreflang="en" href="https:\/\/aionvia\.site\/about"/);
    assert.deepEqual(alternatesFor('/about'), [
      { hreflang: 'en', path: '/about' },
      { hreflang: 'ar', path: '/about/ar' },
      { hreflang: 'x-default', path: '/about' },
    ]);
    const english = await resolvePublicPage('/about');
    assert.match(english!.html, /<h1>About Aionvia<\/h1>/);
    assert.match(english!.html, /hreflang="ar" href="https:\/\/aionvia\.site\/about\/ar"/);
  });
});

describe('every Arabic public address reaches the handler', () => {
  // Three times now a page rendered, its alternates were right, and the
  // address answered Express's bare 404 because the route list had no entry
  // for a second segment. This walks every Arabic public path and checks that
  // an Express pattern matches it, exactly or through a parameter.
  const ARABIC_PATHS = [
    '/about/ar',
    '/privacy/ar',
    '/contact/ar',
    '/business-information/ar',
    '/refund-policy/ar',
    '/answers/ar',
    '/faq/ar',
    '/careers/ar',
    '/careers/software-engineer/ar',
    '/learning/ar',
    '/learning/course/abc/ar',
    '/learning/category/data/ar',
    '/opportunities/ar',
    '/opportunities/opp-1/ar',
  ];

  test('each one is forwarded by the Pages worker, not left to the app shell', () => {
    // The worker has its own allowlist of server-rendered paths; a path that
    // misses it falls through to the single-page application and answers with
    // the shell's own 404.
    const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
    const source = readFileSync(resolve(root, 'worker/index.ts'), 'utf8');
    const prefixes = [...source.matchAll(/'\/(careers|learning|opportunities)'/g)].length;
    assert.ok(prefixes > 0, 'no public prefixes found in the worker');
    for (const path of ARABIC_PATHS) {
      const coveredByPrefix = ['/careers', '/learning', '/opportunities'].some(
        (prefix) => path === prefix || path.startsWith(`${prefix}/`)
      );
      assert.ok(
        coveredByPrefix || source.includes(`pathname === '${path}'`),
        `the worker does not forward ${path}`
      );
    }
  });

  test('each one matches a registered route', () => {
    const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
    const source = readFileSync(resolve(root, 'app.ts'), 'utf8');
    const patterns = [...source.matchAll(/app\.get\('([^']+)', publicPageHandler\)/g)].map(
      (match) => match[1]
    );
    assert.ok(patterns.length > 10, 'no public routes found in app.ts');
    for (const path of ARABIC_PATHS) {
      const matched = patterns.some((pattern) =>
        new RegExp(`^${pattern.replace(/:[a-zA-Z]+/g, '[^/]+')}$`).test(path)
      );
      assert.ok(matched, `no route serves ${path}`);
    }
  });
});
