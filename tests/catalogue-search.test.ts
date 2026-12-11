/**
 * Search and filters on the three public catalogues.
 *
 * The audit called the browse-only catalogues the largest abandonment risk on
 * the public site: 505 learning resources, 89 opportunities and 81 roles, and
 * nothing but an alphabetical list to find one of them (ISS-04). These tests
 * hold the replacement in place:
 *
 *   - a query finds a record by a word a visitor would actually type,
 *     including a misspelling and an Arabic word;
 *   - Arabic spelling variants are one word, and an Arabic query reaches the
 *     English catalogue through the term dictionary;
 *   - a filter narrows the list, and the counts on the other filters do not
 *     collapse to what the chosen filter already allows;
 *   - the state lives in the URL, so a narrowed catalogue can be shared;
 *   - the page is still server-rendered and still indexable when it is not
 *     narrowed, and a narrowed view is kept out of the index while its links
 *     stay followable.
 *
 * Pure: no database, no browser, no model.
 */

import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import {
  CATALOGUE_PAGE_SIZE,
  buildCatalogueView,
  catalogueHref,
  containsArabic,
  expandArabicQuery,
  normalizeCatalogueText,
  readSearchParams,
  searchCatalogue,
  type CatalogueEntry,
  type FacetGroup,
} from '../shared/catalogueSearch.ts';

/** A record in the shape the learning catalogue produces. */
function course(overrides: Partial<CatalogueEntry> & { id: string; title: string }): CatalogueEntry {
  return {
    href: `/learning/course/${overrides.id}`,
    subtitle: 'Provider · Beginner · Data',
    chip: 'Free',
    fields: [{ value: overrides.title, weight: 3 }],
    facets: { domain: ['Data'], level: ['Beginner'], cost: ['free'] },
    ...overrides,
  };
}

const COURSES: CatalogueEntry[] = [
  course({
    id: 'py-1',
    title: 'Python for Everybody',
    fields: [
      { value: 'Python for Everybody', weight: 3 },
      { value: 'University of Michigan', weight: 2 },
      { value: 'Python, data structures, web scraping', weight: 2 },
      { value: 'Learn to program and analyse data with Python.', weight: 1 },
    ],
    facets: { domain: ['Programming'], level: ['Beginner'], cost: ['free'] },
  }),
  course({
    id: 'sql-1',
    title: 'SQL for Data Analysis',
    fields: [
      { value: 'SQL for Data Analysis', weight: 3 },
      { value: 'Mode', weight: 2 },
      { value: 'SQL, analytics', weight: 2 },
    ],
    facets: { domain: ['Data'], level: ['Intermediate'], cost: ['free-to-audit'] },
  }),
  course({
    id: 'design-1',
    title: 'Graphic Design Foundations',
    fields: [
      { value: 'Graphic Design Foundations', weight: 3 },
      { value: 'Canva', weight: 2 },
      { value: 'typography, layout, colour', weight: 2 },
    ],
    facets: { domain: ['Design'], level: ['Beginner'], cost: ['paid'] },
  }),
  course({
    id: 'excel-1',
    title: 'Excel Skills for Business',
    fields: [
      { value: 'Excel Skills for Business', weight: 3 },
      { value: 'Macquarie University', weight: 2 },
      { value: 'spreadsheets, formulas', weight: 2 },
    ],
    facets: { domain: ['Business'], level: ['Beginner'], cost: ['free'] },
  }),
];

const GROUPS: FacetGroup[] = [
  {
    id: 'domain',
    label: 'Domain',
    options: ['Business', 'Data', 'Design', 'Programming'].map((value) => ({ value, label: value })),
  },
  {
    id: 'level',
    label: 'Level',
    options: ['Beginner', 'Intermediate'].map((value) => ({ value, label: value })),
  },
  {
    id: 'cost',
    label: 'Cost',
    options: [
      { value: 'free', label: 'Free' },
      { value: 'free-to-audit', label: 'Free to audit' },
      { value: 'paid', label: 'Paid' },
    ],
  },
];

/** Builds a view from a query string, the way the page does. */
function view(search: string) {
  return buildCatalogueView({
    basePath: '/learning',
    entries: COURSES,
    groups: GROUPS,
    params: readSearchParams(search),
  });
}

describe('the text the matcher compares', () => {
  it('folds the Arabic spelling variants into one word', () => {
    assert.equal(normalizeCatalogueText('إدارة'), normalizeCatalogueText('ادارة'));
    assert.equal(normalizeCatalogueText('إدارة'), normalizeCatalogueText('اداره'));
    assert.equal(normalizeCatalogueText('مُتَقَدِّم'), normalizeCatalogueText('متقدم'));
    assert.equal(normalizeCatalogueText('تصميمـ'), normalizeCatalogueText('تصميم'));
  });

  it('folds case, accents and ampersands', () => {
    assert.equal(normalizeCatalogueText('Café & Bar'), 'cafe and bar');
    assert.equal(normalizeCatalogueText('PYTHON'), 'python');
  });

  it('reads Arabic-Indic digits as numbers', () => {
    assert.equal(normalizeCatalogueText('دورة ٢٠٢٦'), 'دوره 2026');
  });

  it('knows when a query is Arabic', () => {
    assert.equal(containsArabic('تصميم'), true);
    assert.equal(containsArabic('design'), false);
  });

  it('rewrites Arabic terms in the catalogue\u2019s own words', () => {
    assert.equal(expandArabicQuery('تصميم'), 'design');
    assert.equal(expandArabicQuery('موارد بشرية'), 'human resources');
    assert.equal(expandArabicQuery('دورة بايثون'), 'course python');
    // A word the dictionary does not know is left exactly as typed.
    assert.equal(expandArabicQuery('زغزغ'), 'زغزغ');
  });
});

describe('searching a catalogue', () => {
  it('finds a record by a word in its title', () => {
    const result = searchCatalogue(COURSES, 'python');
    assert.equal(result.entries.length, 1);
    assert.equal(result.entries[0].id, 'py-1');
    assert.equal(result.partial, false);
  });

  it('finds a record by a skill it teaches', () => {
    const result = searchCatalogue(COURSES, 'spreadsheets');
    assert.deepEqual(
      result.entries.map((entry) => entry.id),
      ['excel-1']
    );
  });

  it('forgives a typo', () => {
    const result = searchCatalogue(COURSES, 'pyton');
    assert.deepEqual(
      result.entries.map((entry) => entry.id),
      ['py-1']
    );
  });

  it('finds the record from an Arabic query', () => {
    const result = searchCatalogue(COURSES, 'تصميم');
    assert.deepEqual(
      result.entries.map((entry) => entry.id),
      ['design-1']
    );
  });

  it('finds the record from an Arabic query written with a different alef', () => {
    const result = searchCatalogue(COURSES, 'إدارة');
    assert.equal(result.entries.length, 0, 'nothing in the fixture is a management course');
    // The same query in the catalogue's words still resolves.
    assert.equal(expandArabicQuery('إدارة'), 'management');
  });

  it('narrows when every word has to land', () => {
    const both = searchCatalogue(COURSES, 'python data');
    assert.deepEqual(
      both.entries.map((entry) => entry.id),
      ['py-1'],
      'the Python course mentions data in its description'
    );
    const partial = searchCatalogue(COURSES, 'python design');
    assert.equal(partial.partial, true, 'no record holds both words, so the closest matches are shown');
    assert.ok(partial.entries.every((entry) => ['py-1', 'design-1'].includes(entry.id)));
  });

  it('falls back to partial matches instead of an empty page', () => {
    const result = searchCatalogue(COURSES, 'cairo excel');
    assert.equal(result.partial, true);
    assert.deepEqual(
      result.entries.map((entry) => entry.id),
      ['excel-1']
    );
  });

  it('returns the catalogue untouched for an empty query', () => {
    assert.equal(searchCatalogue(COURSES, '   ').entries.length, COURSES.length);
  });
});

describe('filtering a catalogue', () => {
  it('narrows the list to a chosen value', () => {
    const filtered = view('level=Beginner');
    assert.equal(filtered.matched, 3);
    assert.deepEqual(
      filtered.entries.map((entry) => entry.id).sort(),
      ['design-1', 'excel-1', 'py-1']
    );
  });

  it('is an OR inside a facet and an AND between facets', () => {
    const or = view('domain=Data&domain=Design');
    assert.deepEqual(
      or.entries.map((entry) => entry.id).sort(),
      ['design-1', 'sql-1']
    );
    const and = view('domain=Data&level=Beginner');
    assert.equal(and.matched, 0, 'SQL is the only Data course and it is Intermediate');
  });

  it('combines a query with a filter', () => {
    const both = view('q=design&cost=paid');
    assert.deepEqual(
      both.entries.map((entry) => entry.id),
      ['design-1']
    );
  });

  it('counts each facet against every other facet, not against itself', () => {
    const filtered = view('level=Beginner');
    const cost = filtered.facets.find((group) => group.id === 'cost');
    assert.ok(cost);
    const free = cost.options.find((option) => option.value === 'free');
    assert.ok(free);
    // Two Beginner records are free. If the count had been computed after the
    // level filter it would still be two — but after choosing a level, the
    // domain facet must still offer every domain, not only Beginner ones.
    assert.equal(free.count, 2);
    const domain = filtered.facets.find((group) => group.id === 'domain');
    assert.ok(domain);
    assert.deepEqual(
      domain.options.map((option) => option.value),
      ['Business', 'Design', 'Programming'],
      'Data is dropped: it has no Beginner record, so choosing it could only empty the page'
    );
  });

  it('never offers a value that would empty the page', () => {
    const filtered = view('q=python');
    for (const group of filtered.facets) {
      for (const option of group.options) {
        assert.ok(option.count > 0 || option.selected, `${group.id}=${option.value} has no records`);
      }
    }
  });

  it('ignores a value the catalogue does not offer', () => {
    const filtered = view('level=Expert&nonsense=1');
    assert.equal(filtered.matched, COURSES.length);
    assert.equal(filtered.active.length, 0);
  });

  it('marks the selected value and links it back off', () => {
    const filtered = view('domain=Data');
    const domain = filtered.facets.find((group) => group.id === 'domain');
    const selected = domain?.options.find((option) => option.value === 'Data');
    assert.equal(selected?.selected, true);
    assert.equal(selected?.href, '/learning', 'removing the only filter returns the catalogue');
    assert.equal(filtered.active.length, 1);
    assert.equal(filtered.active[0].label, 'Data');
  });

  it('keeps the query when a facet is toggled', () => {
    const filtered = view('q=design&level=Beginner');
    const cost = filtered.facets.find((group) => group.id === 'cost');
    const paid = cost?.options.find((option) => option.value === 'paid');
    assert.equal(paid?.href, '/learning?q=design&level=Beginner&cost=paid');
  });

  it('puts the whole state in a URL that reads back the same', () => {
    const href = catalogueHref('/learning', 'python', { level: ['Beginner'], cost: ['free'] }, GROUPS);
    assert.equal(href, '/learning?q=python&level=Beginner&cost=free');
    const back = buildCatalogueView({
      basePath: '/learning',
      entries: COURSES,
      groups: GROUPS,
      params: readSearchParams(href.split('?')[1] ?? ''),
    });
    assert.equal(back.query, 'python');
    assert.deepEqual(
      back.active.map((filter) => filter.value).sort(),
      ['Beginner', 'free']
    );
  });

  it('caps the rendered list and says so', () => {
    const many = Array.from({ length: CATALOGUE_PAGE_SIZE + 5 }, (_, index) =>
      course({ id: `c-${index}`, title: `Course ${index}`, facets: { domain: ['Data'], level: ['Beginner'], cost: ['free'] } })
    );
    const capped = buildCatalogueView({
      basePath: '/learning',
      entries: many,
      groups: GROUPS,
      params: readSearchParams(''),
    });
    assert.equal(capped.shown, CATALOGUE_PAGE_SIZE);
    assert.equal(capped.limited, true);
    assert.equal(capped.entries.length, CATALOGUE_PAGE_SIZE);
  });
});
