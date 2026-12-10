/**
 * The semantic factor, proved without a database or a model call.
 *
 * WHY THIS FILE EXISTS
 * --------------------
 * Two bugs sat between the stored vectors and the card a candidate reads.
 *
 * 1. `embedding` is a pgvector column, and PostgREST answers it as the text
 *    form `[0.01,-0.02,...]`. The code only accepted a JSON array, so every
 *    stored vector looked missing: each search re-embedded every posting (a
 *    paid model call per posting, every time) and no posting could be
 *    compared with a vector that had already been paid for.
 *
 * 2. The comparison asked the database for "the postings closest to this
 *    vector", which is not the question a search asks. A search showing three
 *    postings was answered with the three nearest postings in the whole
 *    table, which were other postings, so a filtered search never carried the
 *    factor at all.
 *
 * These tests state the rules that fix both:
 *
 *   * a stored vector is read in either shape PostgREST uses;
 *   * similarity is the cosine similarity of the two vectors, and an
 *     undecidable comparison is null rather than a made-up zero;
 *   * the comparison covers exactly the postings the search is showing, so
 *     every posting with a vector gets a score and none is dropped for being
 *     far from the query.
 */

import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import {
  cosineSimilarity,
  parseStoredVector,
  similaritiesFor,
} from '../server/jobs/semantic.ts';

describe('reading a stored vector', () => {
  it('reads the text form PostgREST returns for a pgvector column', () => {
    assert.deepEqual(parseStoredVector('[0.5,-0.25,0.125]'), [0.5, -0.25, 0.125]);
  });

  it('reads a JSON array as well', () => {
    assert.deepEqual(parseStoredVector([0.5, -0.25]), [0.5, -0.25]);
  });

  it('refuses what it cannot read rather than guessing', () => {
    assert.equal(parseStoredVector(null), null);
    assert.equal(parseStoredVector(undefined), null);
    assert.equal(parseStoredVector('not a vector'), null);
    assert.equal(parseStoredVector('{"a":1}'), null);
    assert.equal(parseStoredVector([1, 'two', 3]), null);
  });
});

describe('cosine similarity', () => {
  it('is 1 for the same direction', () => {
    assert.equal(cosineSimilarity([1, 2, 3], [1, 2, 3]), 1);
    assert.ok(Math.abs((cosineSimilarity([1, 2, 3], [2, 4, 6]) ?? 0) - 1) < 1e-12);
  });

  it('is 0 for vectors with nothing in common', () => {
    assert.equal(cosineSimilarity([1, 0], [0, 1]), 0);
  });

  it('is -1 for opposite directions', () => {
    assert.ok(Math.abs((cosineSimilarity([1, 2], [-1, -2]) ?? 0) + 1) < 1e-12);
  });

  it('is null when there is nothing to compare', () => {
    assert.equal(cosineSimilarity([], []), null);
    assert.equal(cosineSimilarity([0, 0], [1, 2]), null);
    assert.equal(cosineSimilarity([1, 2], [0, 0]), null);
  });
});

describe('the postings that get a score', () => {
  it('covers every posting with a vector, however far it is from the query', () => {
    const vectors = new Map<string, number[]>([
      ['near', [1, 0]],
      ['far', [0.01, 1]],
      ['sideways', [0, 1]],
    ]);

    const scores = similaritiesFor([1, 0], vectors);

    assert.deepEqual([...scores.keys()].sort(), ['far', 'near', 'sideways']);
    assert.equal(scores.get('near'), 1);
    assert.equal(scores.get('sideways'), 0);
  });

  it('scores a small filtered list rather than the nearest postings overall', () => {
    // The old comparison answered with the nearest postings in the table,
    // which for a three-posting search were three other postings. The
    // comparison now answers for the postings it was given.
    const shown = new Map<string, number[]>([
      ['eg:1', [0.2, 0.9]],
      ['eg:2', [0.4, 0.1]],
      ['eg:3', [0.7, 0.6]],
    ]);

    const scores = similaritiesFor([1, 0], shown);

    assert.equal(scores.size, 3);
    for (const key of shown.keys()) {
      assert.equal(typeof scores.get(key), 'number', `${key} must carry a score`);
    }
  });

  it('leaves a posting without a vector out entirely', () => {
    const scores = similaritiesFor([1, 0], new Map<string, number[]>([['with-vector', [1, 1]]]));

    assert.equal(scores.has('without-vector'), false);
    assert.equal(scores.size, 1);
  });
});
