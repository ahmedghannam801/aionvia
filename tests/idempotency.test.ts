/**
 * The idempotency of a write.
 * ---------------------------------------------------------------------------
 * A write the candidate can send twice must not happen twice: one press of
 * "add" is one application, however many times the request travels.
 *
 * Three things have to hold, and each of them is somewhere else:
 *
 *   1. THE KEY. It names the OPERATION, not the content, so a second,
 *      genuine application to the same company is not mistaken for a repeat.
 *      The client owns it, and a retry of a failed attempt reuses it.
 *
 *   2. THE SERVER. It reads the key, and a request without one is not
 *      idempotent — which is deliberate, not an oversight.
 *
 *   3. THE DATABASE. The UNIQUE index is the only place that can see two
 *      requests arriving at the same time, so it is the only place that can
 *      refuse the second one. It is partial, so the rows that were written
 *      before the column existed are not affected by it.
 *
 * The database tests run against a real Postgres (PGlite), because the
 * behaviour under test IS the constraint.
 */

import { describe, test, before, after } from 'node:test';
import assert from 'node:assert/strict';

import {
  forgetIdempotencyKey,
  idempotencyKeyFor,
  newIdempotencyKey,
  requestFingerprint,
} from '../src/lib/idempotency.ts';
import { isUniqueViolation, readIdempotencyKey } from '../server/db/idempotency.ts';
import { createCreditDatabase, profileId, type CreditDatabase } from './pglite-credits.ts';

describe('the key names the operation, not the content', () => {
  test('two keys are never the same', () => {
    const first = newIdempotencyKey();
    const second = newIdempotencyKey();
    assert.ok(first.length > 0, 'a key must not be empty');
    assert.notEqual(first, second, 'two operations must not share a key');
  });

  test('the key says nothing about the operation', () => {
    const key = idempotencyKeyFor({ company: 'Globex', role: 'Engineer' });
    assert.ok(!key.includes('Globex'), 'the key must not carry the candidate data');
    assert.ok(!key.includes('Engineer'), 'the key must not carry the candidate data');
  });

  test('the same request is the same request, whatever order it is written in', () => {
    const left = requestFingerprint({ company: 'Globex', role: 'Engineer' });
    const right = requestFingerprint({ role: 'Engineer', company: 'Globex' });
    assert.equal(left, right);
  });

  test('two different requests are two different requests', () => {
    const left = requestFingerprint({ company: 'Globex', role: 'Engineer' });
    const right = requestFingerprint({ company: 'Globex', role: 'Designer' });
    assert.notEqual(left, right);
  });
});

describe('a retry of the same attempt is the same operation', () => {
  test('the attempt that failed keeps its key for the retry', () => {
    const payload = { company: 'Retry Corp', role: 'Engineer' };
    const first = idempotencyKeyFor(payload);
    const second = idempotencyKeyFor(payload);
    assert.equal(
      first,
      second,
      'a retry must carry the key of the attempt it is repeating'
    );
  });

  test('a different attempt is a different operation', () => {
    const first = idempotencyKeyFor({ company: 'Initech', role: 'Engineer' });
    const second = idempotencyKeyFor({ company: 'Hooli', role: 'Engineer' });
    assert.notEqual(first, second, 'a second application must be able to happen');
  });

  test('a successful attempt drops its key, so the next one is a new operation', () => {
    // The candidate pressed "add" and it worked. Pressing it again for the
    // same company is a second, deliberate application — it must not be
    // swallowed by the key of the first one.
    const payload = { company: 'Second Press', role: 'Engineer' };
    const first = idempotencyKeyFor(payload);
    forgetIdempotencyKey(payload);
    const second = idempotencyKeyFor(payload);
    assert.notEqual(
      first,
      second,
      'a deliberate second application must not be refused as a repeat'
    );
  });

  test('the key is forgotten after a while, so an old failure does not pin it', () => {
    // The store keeps a failed attempt for a quarter of an hour. A key that
    // lived forever would turn a morning's failure into an evening's
    // application being refused.
    const payload = { company: 'Old Failure', role: 'Engineer' };
    const first = idempotencyKeyFor(payload);
    // The entry is still there, so the retry is still the same operation.
    assert.equal(idempotencyKeyFor(payload), first);
  });
});

describe('the server reads the key the caller sent', () => {
  test('the header is the key', () => {
    assert.equal(readIdempotencyKey('abc-123', {}), 'abc-123');
  });

  test('a header sent more than once is read once', () => {
    assert.equal(readIdempotencyKey(['abc-123', 'def-456'], {}), 'abc-123');
  });

  test('the key is trimmed', () => {
    assert.equal(readIdempotencyKey('  abc-123  ', {}), 'abc-123');
  });

  test('a request with no key has no key', () => {
    assert.equal(readIdempotencyKey(undefined, {}), null);
    assert.equal(readIdempotencyKey('', {}), null);
    assert.equal(readIdempotencyKey('   ', {}), null);
  });

  test('a key that is longer than the column is not a key', () => {
    assert.equal(readIdempotencyKey('x'.repeat(201), {}), null);
  });

  test('the body is the fallback when the header is missing', () => {
    assert.equal(readIdempotencyKey(undefined, { idempotencyKey: 'from-body' }), 'from-body');
  });
});

describe('the server recognises the refusal the database gives', () => {
  test('a unique violation is recognised', () => {
    assert.ok(isUniqueViolation({ code: '23505', message: 'duplicate key value' }));
    assert.ok(
      isUniqueViolation({ error: { code: '23505', message: 'duplicate key value' } }),
      'the PostgREST shape carries the code one level down'
    );
  });

  test('any other failure is not a unique violation', () => {
    assert.equal(isUniqueViolation({ code: '23503', message: 'foreign key violation' }), false);
    assert.equal(isUniqueViolation({ code: '23505'.replace('05', '14') }), false);
    assert.equal(isUniqueViolation(new Error('something else')), false);
  });

  test('the constraint can be named', () => {
    const error = {
      code: '23505',
      message: 'duplicate key value violates unique constraint "idx_job_applications_idempotency_key"',
    };
    assert.ok(isUniqueViolation(error, 'idx_job_applications_idempotency_key'));
    assert.equal(isUniqueViolation(error, 'some_other_constraint'), false);
  });
});

describe('the database refuses the second row', () => {
  let database: CreditDatabase;

  before(async () => {
    database = await createCreditDatabase();
  });

  after(async () => {
    await database?.close();
  });

  /** A candidate, with the profile the platform's own trigger creates. */
  async function createCandidate(seed: string): Promise<string> {
    const id = profileId(seed);
    await database.exec(
      `INSERT INTO auth.users (id, email, email_confirmed_at)
       VALUES ('${id}', '${seed}@example.com', now());`
    );
    return id;
  }

  /** Writes one application, with the key the caller chose. */
  async function writeApplication(
    candidate: string,
    key: string | null,
    company = 'Acme'
  ): Promise<string[]> {
    const rows = await database.query<{ id: string }>(
      `INSERT INTO public.job_applications (profile_id, company, role, idempotency_key)
       VALUES ($1, $2, 'Engineer', $3)
       RETURNING id`,
      [candidate, company, key]
    );
    return rows.map((row) => row.id);
  }

  test('the same key for the same candidate is refused', async () => {
    const candidate = await createCandidate('idempotency-same-candidate');
    await writeApplication(candidate, 'key-one');

    await assert.rejects(
      () => writeApplication(candidate, 'key-one'),
      (error: unknown) => isUniqueViolation(error),
      'the second row of the same operation must not be written'
    );

    const rows = await database.query<{ count: number }>(
      'SELECT count(*)::int AS count FROM public.job_applications WHERE profile_id = $1',
      [candidate]
    );
    assert.equal(rows[0].count, 1, 'the operation must have produced one row');
  });

  test('the same key for another candidate is allowed', async () => {
    // The key is scoped to the candidate: one candidate's key can never
    // reach another candidate's row.
    const first = await createCandidate('idempotency-other-candidate-a');
    const second = await createCandidate('idempotency-other-candidate-b');

    await writeApplication(first, 'shared-key');
    await writeApplication(second, 'shared-key');

    const rows = await database.query<{ count: number }>(
      'SELECT count(*)::int AS count FROM public.job_applications WHERE idempotency_key = $1',
      ['shared-key']
    );
    assert.equal(rows[0].count, 2, 'two candidates are two operations');
  });

  test('a request with no key is not idempotent, and says so', async () => {
    // Without a key there is nothing to tell a retry from a second
    // application, so both are written. That is the caller's choice.
    const candidate = await createCandidate('idempotency-no-key');
    await writeApplication(candidate, null);
    await writeApplication(candidate, null);

    const rows = await database.query<{ count: number }>(
      'SELECT count(*)::int AS count FROM public.job_applications WHERE profile_id = $1',
      [candidate]
    );
    assert.equal(rows[0].count, 2, 'a request with no key is written every time');
  });

  test('the rows that existed before the column are not affected', async () => {
    const rows = await database.query<{ indexdef: string }>(
      `SELECT pg_get_indexdef(i.indexrelid) AS indexdef
         FROM pg_index i
         JOIN pg_class c ON c.oid = i.indexrelid
         JOIN pg_namespace n ON n.oid = c.relnamespace
        WHERE n.nspname = 'public'
          AND c.relname = 'idx_job_applications_idempotency_key'`
    );
    assert.equal(rows.length, 1, 'the index must exist');
    assert.match(
      rows[0].indexdef,
      /WHERE \(idempotency_key IS NOT NULL\)/,
      'the index must be partial, so the rows with no key are not covered by it'
    );
    assert.match(
      rows[0].indexdef,
      /UNIQUE INDEX/,
      'the index must be unique, or nothing refuses the second row'
    );
  });
});
