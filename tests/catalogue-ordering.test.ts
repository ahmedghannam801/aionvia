/**
 * Two defects on the public catalogue pages.
 *
 * Related roles printed raw role ids: `relatedRoles` holds ids, the page
 * matched them against titles, the match never hit, and "data-scientist"
 * appeared as text where a reader expects "Data Scientist" and a link.
 *
 * The learning index was sorted alphabetically while the page presented it as
 * recently catalogued, so it opened on "1.8: Obstetrics" and "10 Usability
 * Heuristics".
 */

import { describe, test } from 'node:test';
import assert from 'node:assert/strict';

import {
  resolvePublicPage,
  sortCoursesNewestFirst,
  humaniseRoleName,
  type PublicCourse,
} from '../server/seo/publicPages.ts';

const course = (over: Partial<PublicCourse>): PublicCourse => ({
  id: over.id ?? 'c1',
  title: over.title ?? 'A course',
  provider: 'Provider',
  providerUrl: null,
  category: 'Technology',
  level: 'Beginner',
  durationHours: 4,
  language: 'English',
  url: 'https://example.com',
  availability: 'free',
  availabilityNote: null,
  format: 'course',
  description: null,
  skills: [],
  createdAt: over.createdAt ?? null,
  updatedAt: over.updatedAt ?? null,
});

describe('related roles on a role page', () => {
  test('are named and linked, not printed as ids', async () => {
    const page = await resolvePublicPage('/careers/data-analyst');
    assert.ok(page, 'expected the role page to resolve');
    const html = page.html;

    assert.doesNotMatch(
      html,
      /<li>data-scientist<\/li>/,
      'a related role must not print its id'
    );
    assert.match(
      html,
      /<a href="\/careers\/data-scientist">Data Scientist<\/a>/,
      'a related role must be named and linked to its page'
    );
  });

  test('no related role is a bare slug', async () => {
    const page = await resolvePublicPage('/careers/data-analyst');
    assert.ok(page, 'expected the role page to resolve');
    const related = page.html.split('<h2>Related roles</h2>')[1]?.split('</section>')[0] ?? '';
    const items = [...related.matchAll(/<li>(.*?)<\/li>/g)].map((match) => match[1]);
    assert.ok(items.length > 0, 'expected the page to list related roles');
    for (const item of items) {
      assert.match(item, /^<a href="\/careers\/[^"]+">[^<]+<\/a>$/, `not a link: ${item}`);
    }
  });

  test('a role that has left the catalogue still reads as a name', () => {
    assert.equal(humaniseRoleName('data-scientist'), 'Data Scientist');
    assert.equal(humaniseRoleName('ml-engineer'), 'Ml Engineer');
  });
});

describe('the learning index is newest first', () => {
  test('a later record comes before an earlier one', () => {
    const older = course({ id: 'a', title: 'Alpha', createdAt: '2025-01-01T00:00:00Z' });
    const newer = course({ id: 'b', title: 'Zeta', createdAt: '2026-01-01T00:00:00Z' });
    assert.deepEqual(
      sortCoursesNewestFirst([older, newer]).map((entry) => entry.id),
      ['b', 'a']
    );
  });

  test('alphabetical order does not decide the list', () => {
    const list = [
      course({ id: '1', title: '1.8: Obstetrics', createdAt: '2025-05-01T00:00:00Z' }),
      course({ id: '2', title: '10 Usability Heuristics', createdAt: '2025-09-01T00:00:00Z' }),
      course({ id: '3', title: 'Optimum', createdAt: '2026-02-01T00:00:00Z' }),
    ];
    assert.deepEqual(
      sortCoursesNewestFirst(list).map((entry) => entry.title),
      ['Optimum', '10 Usability Heuristics', '1.8: Obstetrics']
    );
  });

  test('records with no date fall back to the update time, then to the title', () => {
    const list = [
      course({ id: 'x', title: 'Bravo', createdAt: null, updatedAt: '2025-01-01T00:00:00Z' }),
      course({ id: 'y', title: 'Alpha', createdAt: null, updatedAt: null }),
      course({ id: 'z', title: 'Charlie', createdAt: null, updatedAt: null }),
    ];
    assert.deepEqual(
      sortCoursesNewestFirst(list).map((entry) => entry.title),
      ['Bravo', 'Alpha', 'Charlie']
    );
  });
});
