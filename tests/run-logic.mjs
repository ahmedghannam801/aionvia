// The runner for the test files that need no database.
//
// WHY THIS EXISTS
//
// `tests/runner.mjs` runs every test file, and it needs an explicitly
// designated, non-production Supabase test project before it will start. That
// project is only configured in an opt-in manual CI run, so the files the
// project itself describes as "Pure" — the ones that need no key and no
// database — were only ever executed when somebody remembered to run the
// integration job.
//
// This runner executes exactly those files, with no credentials and no
// database, so that the bulk of the suite is enforced on every push.
//
// HOW A FILE IS CLASSIFIED
//
// A test file is "pure" when nothing it imports (directly or through another
// module) reaches `tests/helpers.ts` or `tests/env.mjs`. Those two modules are
// the only ones that talk to Supabase, so reaching them means the file needs
// the harness. The import graph is followed rather than guessed from the file
// name, so a test that pulls in the harness indirectly is still classified
// correctly.
//
// This file is plain ESM JavaScript, like `tests/runner.mjs`, so that a loader
// problem is reported as a loader problem.

import { spawn } from 'child_process';
import { readdirSync, readFileSync, statSync } from 'fs';
import { join, dirname, resolve, relative } from 'path';
import { fileURLToPath } from 'url';

const TESTS_DIR = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = resolve(TESTS_DIR, '..');

/** The modules that make a test file depend on the database harness. */
const HARNESS_MODULES = [join(TESTS_DIR, 'helpers.ts'), join(TESTS_DIR, 'env.mjs')];

/** Extensions tried when an import has no file extension. */
const RESOLVE_EXTENSIONS = ['', '.ts', '.tsx', '.mjs', '.js', '.json'];

/**
 * The test files this runner owns: every `*.test.ts` directly inside `tests/`.
 *
 * The `tests/vitest/` folder belongs to Vitest (`npm run test:run`), which
 * runs in a browser-like environment, and is deliberately left out.
 */
function listTestFiles() {
  return readdirSync(TESTS_DIR)
    .filter((name) => name.endsWith('.test.ts'))
    .map((name) => join(TESTS_DIR, name))
    .sort();
}

/** Every relative import specifier in a source file. */
function relativeImports(source) {
  const specifiers = new Set();
  const patterns = [
    /\bfrom\s+['"](\.[^'"]+)['"]/g,
    /\bimport\s*\(\s*['"](\.[^'"]+)['"]\s*\)/g,
    /\bimport\s+['"](\.[^'"]+)['"]/g,
    /\brequire\s*\(\s*['"](\.[^'"]+)['"]\s*\)/g,
  ];
  for (const pattern of patterns) {
    let match;
    while ((match = pattern.exec(source)) !== null) {
      specifiers.add(match[1]);
    }
  }
  return [...specifiers];
}

/** Resolves an import specifier to a file on disk, or null when it is not one. */
function resolveSpecifier(fromFile, specifier) {
  const base = resolve(dirname(fromFile), specifier);
  for (const extension of RESOLVE_EXTENSIONS) {
    const candidate = `${base}${extension}`;
    try {
      if (statSync(candidate).isFile()) return candidate;
    } catch {
      // Not this one; try the next extension.
    }
  }
  for (const extension of RESOLVE_EXTENSIONS) {
    if (extension === '') continue;
    const candidate = join(base, `index${extension}`);
    try {
      if (statSync(candidate).isFile()) return candidate;
    } catch {
      // Not this one either.
    }
  }
  return null;
}

/**
 * True when the file reaches the database harness, directly or indirectly.
 *
 * The graph is walked once per file and memoised, because the same module is
 * reached by many test files.
 */
const needsHarnessCache = new Map();

function needsHarness(file, seen = new Set()) {
  if (needsHarnessCache.has(file)) return needsHarnessCache.get(file);

  // A cycle stops the walk; a cycle cannot introduce a dependency that the
  // files inside it do not already have.
  if (seen.has(file)) return false;
  seen.add(file);

  let result = false;
  for (const harness of HARNESS_MODULES) {
    if (file === harness) {
      result = true;
      break;
    }
  }

  if (!result) {
    let source = '';
    try {
      source = readFileSync(file, 'utf8');
    } catch {
      source = '';
    }
    for (const specifier of relativeImports(source)) {
      const resolved = resolveSpecifier(file, specifier);
      if (!resolved) continue;
      if (needsHarness(resolved, seen)) {
        result = true;
        break;
      }
    }
  }

  // Only the outermost call may write the cache; an inner call may still be
  // walking the graph.
  if (seen.size === 1) needsHarnessCache.set(file, result);
  return result;
}

/**
 * The test files that can run without the database.
 */
function selectPureFiles() {
  const all = listTestFiles();
  const pure = [];
  const needsHarnessFiles = [];
  for (const file of all) {
    if (needsHarness(file)) needsHarnessFiles.push(file);
    else pure.push(file);
  }
  return { pure, needsHarnessFiles };
}

/**
 * Test files that need a credential this environment does not have.
 *
 * A file listed here is SKIPPED, never reported as passed. The notice below
 * states it plainly, so a skipped file is visible in the output rather than
 * quietly absent.
 */
const CREDENTIAL_GATED = [
  // The provider configuration and the live provider calls. They need an AI
  // provider key; without one the provider cannot serve them.
  { file: 'openrouter.test.ts', needs: 'an AI provider key (GEMINI_API_KEY or OPENROUTER_API_KEY)' },
  // XPay annual token installments require XPay credentials.
  { file: 'xpay-installments.test.ts', needs: 'XPay credentials (XPAY_SECRET_KEY, XPAY_WEBHOOK_SECRET)' },
];

/** The provider keys a credential-gated file is allowed to see. */
const PROVIDER_KEYS = ['GEMINI_API_KEY', 'OPENROUTER_API_KEY', 'XPAY_SECRET_KEY'];

/**
 * The variables that describe a deployment rather than a test.
 *
 * They are removed from the environment the database-free suite runs in,
 * because several of those tests assert what happens when a key is *not*
 * configured — and a developer's `.env` file, or a shell that exports the
 * deployment configuration, would otherwise turn those assertions into
 * failures that have nothing to do with the code under test.
 *
 * The provider keys are in the list because they are deployment keys too, but
 * the files that are allowed to use them are named in CREDENTIAL_GATED and are
 * given the key on purpose, in a run of their own.
 */
const DEPLOYMENT_VARIABLES = [
  'SITE_ORIGIN',
  'SUPABASE_URL',
  'SUPABASE_ANON_KEY',
  'SUPABASE_SERVICE_ROLE_KEY',
  'VITE_SUPABASE_URL',
  'VITE_SUPABASE_PUBLISHABLE_KEY',
  'SUPABASE_ACCESS_TOKEN',
  'RESEND_API_KEY',
  'RESEND_FROM',
  'RESEND_WEBHOOK_SECRET',
  'RESEND_TEST_RECIPIENT',
  'BREVO_API_KEY',
  'BREVO_FROM',
  'BREVO_TRANSACTIONAL_KEY',
  'BREVO_MARKETING_KEY',
  'JSEARCH_RAPIDAPI_KEY',
  'INDEXNOW_KEY',
  'GA4_PROPERTY_ID',
  'GA4_CLIENT_ID',
  'GA4_CLIENT_SECRET',
  'GEMINI_API_KEY',
  'GEMINI_MODEL',
  'OPENROUTER_API_KEY',
  'OPENROUTER_MODEL',
];

/**
 * Splits the pure files into the ones that run on their own and the ones that
 * need a provider key.
 *
 * The two groups are run separately, because only the second group may see a
 * provider key: the rest of the suite asserts what the product does when no
 * provider is configured.
 */
function credentialGatedFiles(pureFiles, providerKeys) {
  const plain = [];
  const credentialed = [];
  const gated = [];
  for (const file of pureFiles) {
    const name = relative(TESTS_DIR, file);
    const requirement = CREDENTIAL_GATED.find((entry) => entry.file === name);
    if (!requirement) {
      plain.push(file);
      continue;
    }
    const hasKey = PROVIDER_KEYS.some((key) => providerKeys[key]);
    if (hasKey) {
      credentialed.push(file);
    } else {
      gated.push({ file, needs: requirement.needs });
    }
  }
  return { plain, credentialed, gated };
}

function log(message) {
  console.log(`[logic] ${message}`);
}

/**
 * Reads the repository's `.env` without putting it into the process.
 *
 * The file describes the developer's own deployment. The suite only needs it
 * to know whether a provider key exists, so it is read here and never
 * applied to the environment the tests run in.
 */
function readLocalEnv() {
  const values = {};
  try {
    const source = readFileSync(join(REPO_ROOT, '.env'), 'utf8');
    for (const line of source.split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) continue;
      const separator = trimmed.indexOf('=');
      if (separator <= 0) continue;
      const key = trimmed.slice(0, separator).trim();
      const value = trimmed
        .slice(separator + 1)
        .trim()
        .replace(/^["']/, '')
        .replace(/["']$/, '');
      if (key) values[key] = value;
    }
  } catch {
    // No `.env` in this checkout. That is normal in CI.
  }
  return values;
}

/**
 * The environment a test run gets.
 *
 * It is the process environment with the deployment variables removed, so a
 * test that asserts "no provider is configured" is asserting that, and not
 * that somebody forgot to unset a variable.
 */
function suiteEnvironment(extra = {}) {
  const env = { ...process.env };
  for (const key of DEPLOYMENT_VARIABLES) delete env[key];
  return { ...env, ...extra };
}

const { pure, needsHarnessFiles } = selectPureFiles();

// The local `.env` is read so a checkout that has a provider key runs the
// provider tests instead of skipping them. It is deliberately not applied to
// the environment the tests run in.
const localEnv = readLocalEnv();

/** The provider key to give the credential-gated files, wherever it comes from. */
const providerKeys = {};
for (const key of PROVIDER_KEYS) {
  const value = process.env[key] ?? localEnv[key];
  if (value) providerKeys[key] = value;
}

const { plain, credentialed, gated } = credentialGatedFiles(pure, providerKeys);

log(`found ${listTestFiles().length} test files`);
log(`${needsHarnessFiles.length} need the database harness and are left to \`npm test\``);
log(`${plain.length + credentialed.length} run here without a database`);

for (const entry of gated) {
  log(`SKIPPED (not passed): ${entry.file} needs ${entry.needs}`);
}

if (plain.length === 0 && credentialed.length === 0) {
  console.error('[logic] there is nothing to run.');
  process.exit(1);
}

const loaderArgs = ['--test', '--import', 'tsx', '--test-concurrency=4'];

/**
 * Runs one group of test files and resolves with its exit code.
 */
function runGroup(files, env) {
  return new Promise((resolvePromise) => {
    const child = spawn(process.execPath, [...loaderArgs, ...files], {
      cwd: REPO_ROOT,
      stdio: 'inherit',
      env,
    });

    child.on('exit', (code, signal) => {
      if (signal) {
        console.error(`[logic] the test run was stopped by ${signal}.`);
        resolvePromise(1);
        return;
      }
      resolvePromise(code ?? 1);
    });
  });
}

async function main() {
  let failures = 0;

  if (plain.length > 0) {
    failures += await runGroup(plain, suiteEnvironment());
  }

  if (credentialed.length > 0) {
    log(`running ${credentialed.length} credential-gated file(s) with a provider key`);
    failures += await runGroup(credentialed, suiteEnvironment(providerKeys));
  }

  if (failures > 0) {
    log('the database-free suite FAILED.');
    process.exit(1);
  }

  log('the database-free suite passed.');
  process.exit(0);
}

main();

