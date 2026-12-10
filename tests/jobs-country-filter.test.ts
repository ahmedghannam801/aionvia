/**
 * The country filter, proved without a network.
 *
 * WHY THIS FILE EXISTS
 * --------------------
 * A search with `country=eg` used to return the same list as a search with
 * `country=sa`: the country was used to rank postings and never to remove
 * one, and a board that sent a location string instead of a country code was
 * not read at all. The first thing an Egyptian visitor saw was a list of
 * vacancies in the United States, Canada and Austria.
 *
 * These tests state what the filter means now:
 *
 *   * a posting placed in the country stays, and is read as such from either
 *     the country code or the place named in the location line;
 *   * a posting placed in another country is dropped, and a remote posting
 *     restricted to another country is dropped with it, because "remote"
 *     describes where the desk is, not who may apply;
 *   * a remote posting that names a region containing the country, or names
 *     no place at all, stays: it is open to somebody there;
 *   * the same list filtered by two countries keeps different postings, which
 *     is the whole point;
 *   * a search with no country asked for is unchanged and shows everything.
 */

import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { rankJobsForCandidate } from '../server/jobs/feed.ts';
import type { LiveJob } from '../shared/jobs.ts';

function job(overrides: Partial<LiveJob> & { id: string }): LiveJob {
  return {
    title: 'Software Engineer',
    company: 'Example',
    location: null,
    country: null,
    isRemote: null,
    employmentType: null,
    postedAt: '2026-12-01T00:00:00.000Z',
    expiresAt: null,
    expired: false,
    description: null,
    url: null,
    applyUrl: null,
    logoUrl: null,
    salary: null,
    skills: [],
    requiredSkills: [],
    preferredSkills: [],
    skillSource: 'none',
    minEducation: null,
    source: 'remotive',
    sourceLabel: 'Remotive',
    ...overrides,
  } as LiveJob;
}

const cairo = job({ id: 'cairo', location: 'Cairo, Egypt', country: 'eg', title: 'Software Engineer' });
const riyadh = job({ id: 'riyadh', location: 'Riyadh, Saudi Arabia', country: 'sa', title: 'Software Engineer' });
const usCity = job({ id: 'us-city', location: 'Austin, United States', title: 'Software Engineer' });
const usRemote = job({ id: 'us-remote', location: 'Remote - United States', isRemote: true, title: 'Software Engineer' });
const canada = job({ id: 'canada', location: 'Toronto, Canada', title: 'Software Engineer' });
const emea = job({ id: 'emea', location: 'EMEA', isRemote: true, title: 'Software Engineer' });
const anywhere = job({ id: 'anywhere', location: 'Remote', isRemote: true, title: 'Software Engineer' });
const noPlace = job({ id: 'no-place', location: null, title: 'Software Engineer' });

const ids = (jobs: LiveJob[]): string[] => jobs.map((entry) => entry.id);

describe('the country filter', () => {
  it('keeps what is in Egypt or open to somebody in Egypt, and drops the rest', () => {
    const result = rankJobsForCandidate(
      [usCity, canada, emea, usRemote, anywhere, noPlace, cairo],
      { query: 'engineer', country: 'eg' }
    );

    assert.deepEqual(ids(result).sort(), ['anywhere', 'cairo', 'emea', 'no-place']);
  });

  it('puts the posting in the country before the ones that are only open to it', () => {
    const result = rankJobsForCandidate([emea, anywhere, cairo], {
      query: 'engineer',
      country: 'eg',
    });

    assert.equal(result[0].id, 'cairo');
  });

  it('reads the place from the location line when the board sent no country code', () => {
    const locationOnly = job({ id: 'location-only', location: 'Alexandria, Egypt' });
    const result = rankJobsForCandidate([usCity, locationOnly], {
      query: 'engineer',
      country: 'eg',
    });

    assert.deepEqual(ids(result), ['location-only']);
  });

  it('keeps a different set for a different country, so the filter discriminates', () => {
    const jobs = [cairo, riyadh, usCity, usRemote, emea];
    const egypt = ids(rankJobsForCandidate(jobs, { query: 'engineer', country: 'eg' }));
    const saudi = ids(rankJobsForCandidate(jobs, { query: 'engineer', country: 'sa' }));

    assert.ok(egypt.includes('cairo'));
    assert.ok(!egypt.includes('riyadh'));
    assert.ok(saudi.includes('riyadh'));
    assert.ok(!saudi.includes('cairo'));
  });

  it('returns an honest short list rather than filling it with postings elsewhere', () => {
    const result = rankJobsForCandidate([usCity, canada, usRemote], {
      query: 'engineer',
      country: 'eg',
    });

    assert.deepEqual(ids(result), []);
  });

  it('leaves a search with no country asked for untouched', () => {
    const jobs = [cairo, usCity, canada, usRemote, emea];
    const result = rankJobsForCandidate(jobs, { query: 'engineer' });

    assert.deepEqual(ids(result).sort(), ['cairo', 'canada', 'emea', 'us-city', 'us-remote']);
  });

  it('still keeps only the role that was asked for', () => {
    const nurse = job({ id: 'nurse', title: 'Registered Nurse', location: 'Cairo, Egypt', country: 'eg' });
    const result = rankJobsForCandidate([nurse, cairo], { query: 'engineer', country: 'eg' });

    assert.deepEqual(ids(result), ['cairo']);
  });

  it('drops a remote posting that names the United States in shorthand', () => {
    const usShort = job({ id: 'us-short', location: 'Remote - US', isRemote: true, title: 'Software Engineer' });
    const result = rankJobsForCandidate([usShort, cairo], { query: 'engineer', country: 'eg' });

    assert.deepEqual(ids(result), ['cairo']);
  });

  it('reads Europe as a place: closed to Egypt, open to the United Kingdom', () => {
    const europe = job({ id: 'europe', location: 'Remote - Europe', isRemote: true, title: 'Software Engineer' });
    const london = job({ id: 'london', location: 'London', title: 'Software Engineer' });
    const jobs = [europe, london];

    assert.deepEqual(ids(rankJobsForCandidate(jobs, { query: 'engineer', country: 'eg' })), []);
    assert.deepEqual(
      ids(rankJobsForCandidate(jobs, { query: 'engineer', country: 'gb' })).sort(),
      ['europe', 'london']
    );
  });
  it('drops a posting that is restricted to another region', () => {
    const asia = job({ id: 'asia', location: 'Asia', isRemote: true, title: 'Software Engineer' });
    const ukOnly = job({ id: 'uk-only', location: 'UK Only', isRemote: true, title: 'Software Engineer' });
    const jobs = [asia, ukOnly, anywhere];

    assert.deepEqual(ids(rankJobsForCandidate(jobs, { query: 'engineer', country: 'eg' })), ['anywhere']);
    assert.deepEqual(
      ids(rankJobsForCandidate(jobs, { query: 'engineer', country: 'gb' })).sort(),
      ['anywhere', 'uk-only']
    );
    assert.deepEqual(ids(rankJobsForCandidate(jobs, { query: 'engineer', country: 'us' })), ['anywhere']);
  });
});
