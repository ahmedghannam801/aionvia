/**
 * The distributed rate-limit counters, against a real Postgres.
 * ---------------------------------------------------------------------------
 * The counters are what make the application's limits mean the same thing for
 * every Worker isolate, so they are tested against a database that behaves
 * like the one in production: real transactions, real unique constraints,
 * real advisory locks, real PL/pgSQL.
 *
 * PGlite is Postgres compiled to WebAssembly, so the SQL in
 * `supabase/migrations` runs here exactly as it runs on the platform. The
 * schema is the production schema, built by applying the real migration files
 * in order — including the migration that creates these counters.
 *
 * These tests are the ones that prove the property the whole change exists
 * for: the count is shared, not per-isolate.
 */

import { describe, test, before, after } from 'node:test';
import assert from 'node:assert/strict';

import { createCreditDatabase, type CreditDatabase } from './pglite-credits.ts';

interface CounterAnswer {
  key: string;
  allowed: boolean;
  limit: number;
  used: number;
  remaining: number;
  reset_at: string;
}

let database: CreditDatabase;

/** Counts one or more buckets and returns the answers, in the order asked. */
async function consume(
  rules: Array<{ key: string; limit: number; windowSeconds: number; cost?: number }>
): Promise<CounterAnswer[]> {
  const rows = await database.query<{ result: CounterAnswer }>(
    `select public.consume_rate_limits(
       $1::jsonb
     ) as result`,
    [JSON.stringify(rules.map((rule) => ({ cost: 1, ...rule })))]
  );
  const answers = rows[0]?.result as unknown as CounterAnswer[];
  return Array.isArray(answers) ? answers : [];
}

/** Gives units back. */
async function release(rules: Array<{ key: string; cost?: number }>): Promise<void> {
  await database.exec(
    `select public.release_rate_limits('${JSON.stringify(
      rules.map((rule) => ({ cost: 1, ...rule }))
    )}'::jsonb)`
  );
}

/** Removes the counters, so a test starts from nothing. */
async function clear(): Promise<void> {
  await database.exec('delete from public.rate_limit_counters');
}

before(async () => {
  database = await createCreditDatabase();
});

after(async () => {
  await database?.close();
});

describe('the distributed counters — the count is shared', () => {
  test('the counters are counted in the database, not in the process', async () => {
    await clear();
    const [answer] = await consume([
      { key: 'test:shared:one', limit: 3, windowSeconds: 60 },
    ]);
    assert.equal(answer.allowed, true);
    assert.equal(answer.used, 1);

    // The count is a row. Another process would see the same row.
    const rows = await database.query<{ used: number }>(
      `select used from public.rate_limit_counters where bucket_key = 'test:shared:one'`
    );
    assert.equal(rows.length, 1);
    assert.equal(Number(rows[0].used), 1);
  });

  test('the allowance is enforced', async () => {
    await clear();
    const answers = [];
    for (let attempt = 0; attempt < 4; attempt += 1) {
      answers.push(
        (await consume([{ key: 'test:limit:one', limit: 3, windowSeconds: 60 }]))[0]
      );
    }

    assert.deepEqual(
      answers.map((answer) => answer.allowed),
      [true, true, true, false]
    );
    // The refused request did not count.
    assert.equal(Number(answers[3].used), 3);
    assert.equal(Number(answers[3].remaining), 0);
  });

  test('two buckets are counted independently', async () => {
    await clear();
    const [first] = await consume([{ key: 'test:independent:a', limit: 1, windowSeconds: 60 }]);
    const [second] = await consume([{ key: 'test:independent:b', limit: 1, windowSeconds: 60 }]);
    assert.equal(first.allowed, true);
    assert.equal(second.allowed, true);
  });

  test('the total allowed never exceeds the limit', async () => {
    await clear();
    let allowed = 0;
    for (let attempt = 0; attempt < 10; attempt += 1) {
      const [answer] = await consume([{ key: 'test:total:one', limit: 4, windowSeconds: 60 }]);
      if (answer.allowed) allowed += 1;
    }
    assert.equal(allowed, 4);
  });
});

describe('the distributed counters — a set of rules is decided together', () => {
  test('a refused rule consumes nothing from the other rules in the set', async () => {
    await clear();

    const first = await consume([
      { key: 'test:pair:personal', limit: 1, windowSeconds: 60 },
      { key: 'test:pair:shared', limit: 5, windowSeconds: 60 },
    ]);
    assert.equal(first[0].allowed, true);
    assert.equal(first[1].allowed, true);

    const second = await consume([
      { key: 'test:pair:personal', limit: 1, windowSeconds: 60 },
      { key: 'test:pair:shared', limit: 5, windowSeconds: 60 },
    ]);
    assert.equal(second[0].allowed, false, 'the personal allowance is spent');
    assert.equal(second[1].allowed, true, 'the shared allowance still allows');

    // The shared bucket was spent once, by the first call. The refused call
    // did not touch it.
    const rows = await database.query<{ used: number }>(
      `select used from public.rate_limit_counters where bucket_key = 'test:pair:shared'`
    );
    assert.equal(Number(rows[0].used), 1);
  });

  test('a refused set writes nothing at all', async () => {
    await clear();
    await consume([{ key: 'test:nothing:personal', limit: 1, windowSeconds: 60 }]);
    await consume([
      { key: 'test:nothing:personal', limit: 1, windowSeconds: 60 },
      { key: 'test:nothing:shared', limit: 5, windowSeconds: 60 },
    ]);

    const rows = await database.query<{ bucket_key: string }>(
      `select bucket_key from public.rate_limit_counters`
    );
    const keys = rows.map((row) => row.bucket_key);
    assert.ok(!keys.includes('test:nothing:shared'), 'the shared bucket must not exist');
  });
});

describe('the distributed counters — the window and the units', () => {
  test('the window is anchored to the first request', async () => {
    await clear();
    const [first] = await consume([{ key: 'test:window:one', limit: 2, windowSeconds: 60 }]);
    const firstReset = new Date(first.reset_at).getTime();
    assert.ok(firstReset > Date.now(), 'the window must end in the future');

    await consume([{ key: 'test:window:one', limit: 2, windowSeconds: 60 }]);
    const [third] = await consume([{ key: 'test:window:one', limit: 2, windowSeconds: 60 }]);
    assert.equal(third.allowed, false);
    assert.equal(
      new Date(third.reset_at).getTime(),
      firstReset,
      'the window must not be restarted by a later request'
    );
  });

  test('a request that costs more than one unit spends that many', async () => {
    await clear();
    const [answer] = await consume([
      { key: 'test:cost:one', limit: 5, windowSeconds: 60, cost: 3 },
    ]);
    assert.equal(answer.allowed, true);
    assert.equal(Number(answer.used), 3);
  });

  test('a request that cannot fit is refused without spending anything', async () => {
    await clear();
    const [answer] = await consume([
      { key: 'test:cost:two', limit: 5, windowSeconds: 60, cost: 6 },
    ]);
    assert.equal(answer.allowed, false);
    assert.equal(Number(answer.used), 0);

    const rows = await database.query<{ count: number }>(
      `select count(*)::int as count from public.rate_limit_counters where bucket_key = 'test:cost:two'`
    );
    assert.equal(Number(rows[0].count), 0);
  });

  test('a limit of zero means the limit is switched off', async () => {
    await clear();
    for (let attempt = 0; attempt < 3; attempt += 1) {
      const [answer] = await consume([{ key: 'test:off:one', limit: 0, windowSeconds: 60 }]);
      assert.equal(answer.allowed, true);
    }

    const rows = await database.query<{ count: number }>(
      `select count(*)::int as count from public.rate_limit_counters where bucket_key = 'test:off:one'`
    );
    assert.equal(Number(rows[0].count), 0);
  });
});

describe('the distributed counters — giving units back and sweeping', () => {
  test('a released unit is available again', async () => {
    await clear();
    const first = await consume([{ key: 'test:release:one', limit: 1, windowSeconds: 60 }]);
    assert.equal(first[0].allowed, true);

    const refused = await consume([{ key: 'test:release:one', limit: 1, windowSeconds: 60 }]);
    assert.equal(refused[0].allowed, false);

    await release([{ key: 'test:release:one', cost: 1 }]);

    const afterRelease = await consume([{ key: 'test:release:one', limit: 1, windowSeconds: 60 }]);
    assert.equal(afterRelease[0].allowed, true);
  });

  test('a release never pushes the count above the limit', async () => {
    await clear();
    await consume([{ key: 'test:release:two', limit: 5, windowSeconds: 60 }]);
    await release([{ key: 'test:release:two', cost: 10 }]);

    const rows = await database.query<{ used: number }>(
      `select used from public.rate_limit_counters where bucket_key = 'test:release:two'`
    );
    assert.equal(Number(rows[0].used), 0);
  });

  test('the sweep deletes the counters whose window has ended', async () => {
    await clear();
    await consume([{ key: 'test:prune:old', limit: 5, windowSeconds: 60 }]);
    await database.exec(
      `update public.rate_limit_counters set reset_at = now() - interval '2 hours' where bucket_key = 'test:prune:old'`
    );

    const rows = await database.query<{ deleted: number }>(
      `select public.prune_rate_limit_counters(3600) as deleted`
    );
    assert.ok(Number(rows[0].deleted) >= 1);

    const left = await database.query<{ count: number }>(
      `select count(*)::int as count from public.rate_limit_counters where bucket_key = 'test:prune:old'`
    );
    assert.equal(Number(left[0].count), 0);
  });

  test('the sweep leaves a counter whose window is still running', async () => {
    await clear();
    await consume([{ key: 'test:prune:new', limit: 5, windowSeconds: 3600 }]);
    await database.query(`select public.prune_rate_limit_counters(3600)`);

    const left = await database.query<{ count: number }>(
      `select count(*)::int as count from public.rate_limit_counters where bucket_key = 'test:prune:new'`
    );
    assert.equal(Number(left[0].count), 1);
  });
});

describe('the distributed counters — the browser cannot reach them', () => {
  test('the table has row-level security on and no client grant', async () => {
    const rows = await database.query<{ rowsecurity: boolean; anon: string; authenticated: string }>(
      `select c.relrowsecurity as rowsecurity,
              has_table_privilege('anon', 'public.rate_limit_counters', 'select')::text as anon,
              has_table_privilege('authenticated', 'public.rate_limit_counters', 'select')::text as authenticated
         from pg_class c
         join pg_namespace n on n.oid = c.relnamespace
        where n.nspname = 'public' and c.relname = 'rate_limit_counters'`
    );
    assert.equal(rows[0].rowsecurity, true);
    assert.equal(rows[0].anon, 'false');
    assert.equal(rows[0].authenticated, 'false');
  });

  test('the counting function is not executable by the browser', async () => {
    const rows = await database.query<{ anon: boolean; authenticated: boolean; service: boolean }>(
      `select has_function_privilege('anon', 'public.consume_rate_limits(jsonb)', 'execute') as anon,
              has_function_privilege('authenticated', 'public.consume_rate_limits(jsonb)', 'execute') as authenticated,
              has_function_privilege('service_role', 'public.consume_rate_limits(jsonb)', 'execute') as service`
    );
    assert.equal(rows[0].anon, false);
    assert.equal(rows[0].authenticated, false);
    assert.equal(rows[0].service, true);
  });

  test('the function has a pinned search path', async () => {
    const rows = await database.query<{ config: string | null }>(
      `select p.proconfig as config
         from pg_proc p
         join pg_namespace n on n.oid = p.pronamespace
        where n.nspname = 'public' and p.proname = 'consume_rate_limits'`
    );
    assert.ok(rows[0].config, 'the function must pin its search path');
    assert.match(String(rows[0].config), /search_path/);
  });
});
