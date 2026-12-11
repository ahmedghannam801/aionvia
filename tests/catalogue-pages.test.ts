/**
 * The catalogue pages as a visitor receives them.
 *
 * These run the real page renderer — the same one the Express app and the
 * Cloudflare worker call — and read the HTML it produces. They are the proof
 * that the search and the filters are server-rendered: a crawler, a keyboard
 * and a browser without JavaScript all get the narrowed page in the first
 * response.
 *
 * Pure: no database, no browser, no model.
 */

import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { CAREER_ROLES } from '../shared/careerRoles.ts';
import { resolvePublicPage, courseCost, deadlineBuckets, salaryBand } from '../server/seo/publicPages.ts';

describe('the cost, salary and deadline buckets', () => {
  it('maps each availability to the word on the card', () => {
    assert.equal(courseCost('free'), 'free');
    assert.equal(courseCost('youtube_free'), 'free');
    assert.equal(courseCost('free_with_limitations'), 'free-with-limits');
    assert.equal(courseCost('audit'), 'free-to-audit');
    assert.equal(courseCost('free_course_paid_certificate'), 'free-to-audit');
    assert.equal(courseCost('paid'), 'paid');
  });

  it('reads a salary band from the lower end of the range', () => {
    assert.equal(salaryBand('$65,000 - $110,000 / year'), '60-90');
    assert.equal(salaryBand('$95,000 - $150,000 / year'), '90-120');
    assert.equal(salaryBand('$120,000 - $185,000 / year'), '120-plus');
    assert.equal(salaryBand('$32,000 - $55,000 / year'), 'under-60');
    assert.equal(salaryBand('Varies widely — typically $0 - $200,000+ / year'), 'not-stated');
  });

  it('nests the deadline buckets so a closing opportunity is found by either', () => {
    const now = Date.parse('2026-12-12T00:00:00Z');
    assert.deepEqual(deadlineBuckets('2026-12-15T00:00:00Z', now), ['week', 'month']);
    assert.deepEqual(deadlineBuckets('2026-12-30T00:00:00Z', now), ['month']);
    assert.deepEqual(deadlineBuckets('2027-02-01T00:00:00Z', now), ['later']);
    assert.deepEqual(deadlineBuckets(null, now), ['rolling']);
    assert.deepEqual(deadlineBuckets('not a date', now), ['rolling']);
  });
});

describe('the public catalogue pages', () => {
  it('render a search field and the filters on the career catalogue', async () => {
    const page = await resolvePublicPage('/careers');
    assert.ok(page);
    assert.match(page.html, /<input id="catalogue-q" name="q" type="search"/);
    assert.match(page.html, /<label class="search-label" for="catalogue-q">/);
    assert.match(page.html, /aria-label="Filters"/);
    assert.match(page.html, /Search 81 career roles/);
  });

  it('keep the whole catalogue indexable when nothing is narrowed', async () => {
    const page = await resolvePublicPage('/careers');
    assert.ok(page);
    assert.match(page.html, /<meta name="robots" content="index, follow/);
    assert.match(page.html, /<link rel="canonical" href="https:\/\/aionvia\.site\/careers" \/>/);
    for (const role of CAREER_ROLES) {
      assert.ok(
        page.html.includes(`href="/careers/${role.id}"`),
        `${role.id} is not linked from the catalogue`
      );
    }
  });

  it('answer a search on the server and keep the narrowed view out of the index', async () => {
    const page = await resolvePublicPage('/careers', 'q=data%20analyst');
    assert.ok(page);
    assert.equal(page.status, 200);
    assert.match(page.html, /<meta name="robots" content="noindex, follow" \/>/);
    assert.match(page.html, /<link rel="canonical" href="https:\/\/aionvia\.site\/careers" \/>/);
    assert.match(page.html, /value="data analyst"/);
    assert.match(page.html, /href="\/careers\/data-analyst"/);
    // The narrowed page is a view, not a second document: it says what it is
    // showing instead of repeating the whole catalogue's role sections.
    assert.match(page.html, /<h2 id="results-heading">/);
    assert.match(page.html, /<div class="browse">/);
  });

  it('answer an Arabic query on the server', async () => {
    const page = await resolvePublicPage('/careers', 'q=%D8%AA%D8%B5%D9%85%D9%8A%D9%85');
    assert.ok(page);
    assert.match(page.html, /href="\/careers\/graphic-designer"/);
    assert.match(page.html, /href="\/careers\/ui-ux-designer"/);
  });

  it('say what to do next when nothing matches', async () => {
    const page = await resolvePublicPage('/careers', 'q=zzzqqq');
    assert.ok(page);
    assert.match(page.html, /No roles match \u201czzzqqq\u201d/);
    assert.match(page.html, /Try one of these instead/);
    assert.match(page.html, /Clear the search and filters/);
  });

  it('render the empty catalogue as an empty state, not a broken grid', async () => {
    // With no database the learning catalogue is empty in this suite; the page
    // must still render its search and filters and say so plainly.
    const page = await resolvePublicPage('/learning');
    assert.ok(page);
    assert.match(page.html, /<input id="catalogue-q"/);
    assert.match(page.html, /The resources are being updated/);
    // With nothing in the catalogue there is nothing to filter by, so the
    // filter panel is not offered at all rather than offered empty.
    assert.doesNotMatch(page.html, /aria-label="Filters"/);
  });

  it('ship no client-side JavaScript', async () => {
    const page = await resolvePublicPage('/careers', 'q=design');
    assert.ok(page);
    const scripts = page.html.match(/<script[^>]*>/g) ?? [];
    for (const script of scripts) {
      assert.match(script, /type="application\/ld\+json"/, 'only structured data may be a script');
    }
    assert.doesNotMatch(page.html, /onclick=/i);
  });
});
