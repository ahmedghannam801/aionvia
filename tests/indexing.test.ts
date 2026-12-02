/**
 * The indexing invariants.
 * ---------------------------------------------------------------------------
 * A foreign key is a promise that a row points at a row that exists. On the
 * referencing side it is also a join path, and Postgres does not use an index
 * for it unless one exists — so a query that follows the relationship reads
 * the whole referencing table to find the handful of rows that match.
 *
 * These tests hold that invariant against the real schema, in a real
 * Postgres, so the day somebody adds a table with a foreign key and no
 * index, the suite says so.
 */

import { describe, test, before, after } from 'node:test';
import assert from 'node:assert/strict';

import { createCreditDatabase, type CreditDatabase } from './pglite-credits.ts';

interface ForeignKey {
  tableName: string;
  columnName: string;
  referencedTable: string;
}

interface IndexColumn {
  tableName: string;
  indexName: string;
  columnName: string;
  position: number;
  isUnique: boolean;
}

let database: CreditDatabase;

/** Every foreign key in the public schema. */
async function foreignKeys(): Promise<ForeignKey[]> {
  const rows = await database.query<{
    table_name: string;
    column_name: string;
    foreign_table_name: string;
  }>(
    `select tc.table_name as table_name,
            kcu.column_name as column_name,
            ccu.table_name as foreign_table_name
       from information_schema.table_constraints tc
       join information_schema.key_column_usage kcu
         on kcu.constraint_name = tc.constraint_name
        and kcu.table_schema = tc.table_schema
       join information_schema.constraint_column_usage ccu
         on ccu.constraint_name = tc.constraint_name
        and ccu.table_schema = tc.table_schema
      where tc.constraint_type = 'FOREIGN KEY'
        and tc.table_schema = 'public'
        and kcu.table_schema = 'public'
        and ccu.table_schema = 'public'`
  );
  return rows.map((row) => ({
    tableName: row.table_name,
    columnName: row.column_name,
    referencedTable: row.foreign_table_name,
  }));
}

/**
 * Every column that any index covers, with the index it came from.
 *
 * A UNIQUE constraint and a PRIMARY KEY both have an index behind them, and
 * both count: the uniqueness is enforced through them.
 */
async function indexedColumns(): Promise<IndexColumn[]> {
  const rows = await database.query<{
    table_name: string;
    index_name: string;
    column_name: string;
    position: number;
    is_unique: boolean;
  }>(
    `select t.relname as table_name,
            i.relname as index_name,
            a.attname as column_name,
            k.ordinality as position,
            ix.indisunique as is_unique
       from pg_class t
       join pg_namespace n on n.oid = t.relnamespace
       join pg_index ix on ix.indrelid = t.oid
       join pg_class i on i.oid = ix.indexrelid
       join lateral unnest(ix.indkey) with ordinality as k(attnum, ordinality)
         on true
       join pg_attribute a
         on a.attrelid = t.oid and a.attnum = k.attnum
      where n.nspname = 'public'
        and t.relkind = 'r'`
  );
  return rows.map((row) => ({
    tableName: row.table_name,
    indexName: row.index_name,
    columnName: row.column_name,
    position: Number(row.position),
    isUnique: row.is_unique,
  }));
}

before(async () => {
  database = await createCreditDatabase();
});

after(async () => {
  await database?.close();
});

describe('every foreign key has an index behind it', () => {
  test('no foreign key is left without a supporting index', async () => {
    const keys = await foreignKeys();
    const indexed = await indexedColumns();

    // The first column of an index can answer a lookup on that column.
    const leadingColumns = new Set(
      indexed.map((column) => `${column.tableName}.${column.columnName}`)
    );

    const missing = keys.filter(
      (key) => !leadingColumns.has(`${key.tableName}.${key.columnName}`)
    );

    assert.deepEqual(
      missing.map((key) => `${key.tableName}.${key.columnName}`),
      [],
      'a foreign key without an index makes every join that follows it read the whole table'
    );
  });

  test('the indexes the audit asked for are there', async () => {
    const indexed = await indexedColumns();
    const present = new Set(indexed.map((column) => column.indexName));

    for (const name of [
      'idx_ai_messages_profile_id',
      'idx_subscriptions_plan_id',
      'idx_subscriptions_latest_payment_id',
      'idx_payment_requests_plan_id',
      'idx_payment_requests_coupon_id',
      'idx_email_events_email_queue_id',
      'idx_course_skills_skill_id',
      'idx_roadmap_tasks_skill_id',
      'idx_cv_measurements_cv_version_id',
      'idx_subscription_events_payment_request_id',
      'idx_referral_relations_reward_ledger_id',
      'idx_birthday_rewards_privacy_consent_id',
      'idx_birthday_rewards_redeemed_payment_id',
      'idx_admin_users_created_by',
      'idx_announcements_created_by',
      'idx_coupon_definitions_created_by',
      'idx_payment_requests_reviewed_by',
      'idx_application_packages_source_cv_id',
      'idx_application_packages_tailored_cv_id',
      'idx_application_packages_tailored_cv_version_id',
      'idx_application_packages_cover_letter_id',
      'idx_profiles_user_type',
    ]) {
      assert.ok(present.has(name), `${name} must exist`);
    }
  });

  test('the conversation history is indexed by its owner', async () => {
    // The table that grows on every message the candidate sends.
    const indexed = await indexedColumns();
    const aiMessageIndexes = indexed.filter(
      (column) => column.tableName === 'ai_messages'
    );
    const leading = aiMessageIndexes.find(
      (column) => column.columnName === 'profile_id' && column.position === 1
    );
    assert.ok(leading, 'ai_messages must be readable by its owner');
  });
});

describe('the indexes do not fight each other', () => {
  test('no two indexes have the same definition', async () => {
    // The exact definition — the columns, the order, the predicate — is what
    // makes an index the same as another one. Two indexes that differ only
    // in their predicate are not the same index: one of them answers the
    // query the other does not.
    const rows = await database.query<{ definition: string }>(
      `select pg_get_indexdef(i.indexrelid) as definition
         from pg_index i
         join pg_class ic on ic.oid = i.indexrelid
         join pg_namespace n on n.oid = ic.relnamespace
        where n.nspname = 'public'`
    );

    const seen = new Map<string, number>();
    for (const row of rows) {
      seen.set(row.definition, (seen.get(row.definition) ?? 0) + 1);
    }

    const duplicates = [...seen.entries()]
      .filter(([, count]) => count > 1)
      .map(([definition]) => definition);

    assert.deepEqual(
      duplicates,
      [],
      'two indexes with the same definition make every write pay for both'
    );
  });

  test('the indexes that are covered by a unique one are the known ones', async () => {
    // A plain index on the columns a UNIQUE index already covers is a real
    // redundancy: the write pays for both and the plain one answers nothing
    // the unique one does not.
    //
    // The ones that exist are listed here, so a NEW one shows up as a
    // failure. Removing them is a decision to make with the scan counts from
    // `pg_stat_user_indexes` in hand, not a decision to make from a test.
    const rows = await database.query<{ table_name: string; columns: string; index_name: string }>(
      `select t.relname as table_name,
              pg_get_indexdef(ix.indexrelid) as columns,
              ic.relname as index_name
         from pg_index ix
         join pg_class ic on ic.oid = ix.indexrelid
         join pg_class t on t.oid = ix.indrelid
         join pg_namespace n on n.oid = t.relnamespace
        where n.nspname = 'public'
          and not ix.indisunique
          and ix.indpred is null
          and ix.indexprs is null
          and exists (
            select 1
              from pg_index other
             where other.indrelid = ix.indrelid
               and other.indisunique
               and other.indpred is null
               and other.indexprs is null
               and other.indkey::text = ix.indkey::text
          )`
    );

    const known = [
      'idx_daily_credit_grants_profile_date',
      'idx_profile_career_identity_profile_id',
      'idx_referral_codes_code',
    ];

    const found = rows.map((row) => row.index_name).sort();
    assert.deepEqual(
      found,
      known,
      'a plain index that a unique index already covers is a redundancy; a new one has to be looked at'
    );
  });

  test('the new indexes follow the naming convention', async () => {
    const indexed = await indexedColumns();
    const byIndex = new Map<string, IndexColumn[]>();
    for (const column of indexed) {
      const list = byIndex.get(column.indexName) ?? [];
      list.push(column);
      byIndex.set(column.indexName, list);
    }

    const newNames = [...byIndex.keys()].filter((name) =>
      name.startsWith('idx_ai_messages_') ||
      name.startsWith('idx_subscriptions_') ||
      name.startsWith('idx_email_events_') ||
      name.startsWith('idx_application_packages_')
    );

    assert.ok(newNames.length > 0, 'the new indexes must be in the catalog');
    for (const name of newNames) {
      const columns = byIndex.get(name)!;
      const table = columns[0].tableName;
      assert.ok(
        name.startsWith(`idx_${table}_`),
        `${name} must be named after its table and its columns`
      );
    }
  });
});
