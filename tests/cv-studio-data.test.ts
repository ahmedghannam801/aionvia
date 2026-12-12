/**
 * The order of the entries on a CV.
 *
 * The order of the experience, the education, the certificates, the
 * languages and the projects is part of the document. It used to be derived
 * from a date on every read, so a candidate could not put the entry that
 * mattered first.
 */

import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import {
  ORDERED_COLLECTIONS,
  isOrderedCollection,
  reorderCollection,
} from '../server/db/ordering.ts';

import { moveItem } from '../src/lib/profileOrderApi.ts';


describe('the order of a CV collection', () => {
  it('only accepts the collections whose order is stored', () => {
    for (const collection of ORDERED_COLLECTIONS) {
      assert.equal(isOrderedCollection(collection), true);
    }
    assert.equal(isOrderedCollection('profiles'), false);
    assert.equal(isOrderedCollection('user_preferences'), false);
    assert.equal(isOrderedCollection(''), false);
    assert.equal(isOrderedCollection(undefined), false);
  });

  it('covers the collections that appear on a CV', () => {
    assert.deepEqual(
      [...ORDERED_COLLECTIONS].sort(),
      ['certifications', 'educations', 'experiences', 'languages', 'projects']
    );
  });

  it('refuses a collection it does not know', async () => {
    // The table name is never taken from the request, so a collection that
    // is not in the list cannot be named at all.
    await assert.rejects(
      async () => reorderCollection('user-1', 'profiles' as never, ['a']),
      /Unknown collection/
    );
  });
});

describe('moving an entry', () => {
  const items = ['a', 'b', 'c', 'd'];

  it('moves an entry up', () => {
    assert.deepEqual(moveItem(items, 2, -1), ['a', 'c', 'b', 'd']);
  });

  it('moves an entry down', () => {
    assert.deepEqual(moveItem(items, 1, 1), ['a', 'c', 'b', 'd']);
  });

  it('leaves the list alone at the ends', () => {
    assert.deepEqual(moveItem(items, 0, -1), items);
    assert.deepEqual(moveItem(items, 3, 1), items);
  });

  it('does not modify the list it was given', () => {
    const original = [...items];
    moveItem(items, 0, 1);
    assert.deepEqual(items, original);
  });
});
