/**
 * Applies one migration to the disposable TEST database.
 * ---------------------------------------------------------------------------
 * The SQL is read from the repository's own file, so what runs is exactly
 * what was committed and tested. The Management API runs it over HTTPS as a
 * single statement batch, which Postgres runs in one transaction: if any
 * statement fails, nothing is left behind.
 *
 * WHY THIS IS A SEPARATE SCRIPT
 * ------------------------------
 * `scripts/apply-migration.mts` applies to the production project. This one
 * applies to the disposable test project, and it REFUSES to run against the
 * production project: the project reference is read from `.env.test`, which
 * the test environment loader already validates against the production
 * reference, and the check is repeated here so that a misconfigured file
 * cannot send a migration to production by accident.
 *
 * The version is recorded in `supabase_migrations.schema_migrations` in the
 * same shape the Supabase CLI uses, so a later `db push` knows the file has
 * already been applied.
 *
 *   npx tsx scripts/apply-migration-test.mts <version> <name>
 *
 * For example:
 *
 *   npx tsx scripts/apply-migration-test.mts 20261204000001 distributed_rate_limits
 */

import { readFileSync } from 'node:fs';
import path from 'node:path';

const PRODUCTION_PROJECT_REF = 'ciihprsfdojzvjnqgbxl';

const [version, name] = process.argv.slice(2);

if (!version || !name) {
  console.error('Usage: apply-migration-test.mts <version> <name>');
  process.exit(1);
}

/** The access token, read from the environment file and never printed. */
function accessToken(): string {
  const env = readFileSync(path.join(process.cwd(), '.env'), 'utf8');
  const match = env.match(/^SUPABASE_ACCESS_TOKEN=(.+)$/m);
  if (!match) throw new Error('the access token is not in .env');
  return match[1].trim().replace(/^["']|["']$/g, '');
}

/**
 * The disposable test project.
 *
 * It is read from `.env.test`, which is the file the test environment loader
 * already validates. The check against the production reference is repeated
 * here: this script must never be able to reach production.
 */
function testProjectRef(): string {
  const env = readFileSync(path.join(process.cwd(), '.env.test'), 'utf8');
  const match = env.match(/^SUPABASE_TEST_PROJECT_REF=(.+)$/m);
  if (!match) throw new Error('the test project reference is not in .env.test');
  const ref = match[1].trim();
  if (ref === PRODUCTION_PROJECT_REF) {
    throw new Error('refusing to apply a migration to the production project');
  }
  return ref;
}

const projectRef = testProjectRef();

/** Runs SQL as the database's owner and returns what it returned. */
async function query(sql: string): Promise<unknown> {
  const response = await fetch(`https://api.supabase.com/v1/projects/${projectRef}/database/query`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken()}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ query: sql }),
  });

  const body = await response.text();
  if (!response.ok) {
    throw new Error(`the database refused the statement: ${response.status} ${body}`);
  }
  try {
    return JSON.parse(body);
  } catch {
    return body;
  }
}

const file = path.join(
  process.cwd(),
  'supabase',
  'migrations',
  `${version}_${name}.sql`
);
const sql = readFileSync(file, 'utf8');

console.log(`applying ${version}_${name}.sql to the TEST project (${sql.length} characters)`);

const outcome = await query(sql);
console.log('the statements ran:', JSON.stringify(outcome).slice(0, 400));

// The history: the version and the file's name, in the shape the Supabase
// CLI writes.
//
// The `statements` column is left empty on purpose. It is a copy of the SQL
// for an operator to read back, and the version and the name are what the
// CLI uses to decide what has already been applied.
await query(
  `insert into supabase_migrations.schema_migrations (version, name)
   values ('${version}', '${name}')
   on conflict (version) do nothing;`
);

const recorded = await query(
  `select version, name, array_length(statements, 1) as statements
     from supabase_migrations.schema_migrations
    where version = '${version}';`
);

console.log('recorded:', JSON.stringify(recorded));
