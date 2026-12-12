/**
 * Every English string a component shows must have an Arabic twin.
 *
 * The application renders English source text and looks the Arabic up by that
 * exact string. A missing entry is not a crash: it silently renders English
 * inside the Arabic interface, which is how the landing page ended up half
 * translated in Arabic mode.
 *
 * This check makes that visible. It reads the `t('…')` literals out of the
 * components and compares them with the Arabic catalogue.
 *
 * The catalogue is being completed area by area, so the strings that are still
 * missing are recorded in `translations/arabic-baseline.json`. The check fails
 * when:
 *   - a string is missing and is NOT in the baseline (new untranslated text);
 *   - a string in the baseline has since been translated (the list must shrink).
 *
 * Usage:
 *   node scripts/check-arabic-keys.mjs            # check
 *   node scripts/check-arabic-keys.mjs --update   # rewrite the baseline
 *   node scripts/check-arabic-keys.mjs --list     # print what is missing
 */

import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { diffCoverage } from './lib/arabicCoverage.mjs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const BASELINE_PATH = join(ROOT, 'translations', 'arabic-baseline.json');

/**
 * Every string literal that is handed to `t()` in a source file.
 *
 * The first version of this matched `t('…')` only when the literal was the
 * whole argument. That missed the common shape `t(condition ? 'a' : 'b')`, and
 * three sentences of the AI processing modal shipped with no Arabic because of
 * it. So the scan now finds each `t(` and reads to its matching bracket,
 * collecting every string literal inside — quoted or template, one line or
 * several.
 */
function literalsIn(source) {
  const found = new Set();
  for (let i = 0; i < source.length; i += 1) {
    if (source[i] !== 't' || source[i + 1] !== '(') continue;
    const before = source[i - 1];
    if (before && /[A-Za-z0-9_$.]/.test(before)) continue;
    // Read to the matching bracket.
    let depth = 0;
    let end = -1;
    for (let j = i + 1; j < source.length; j += 1) {
      const ch = source[j];
      if (ch === '(') depth += 1;
      else if (ch === ')') {
        depth -= 1;
        if (depth === 0) {
          end = j;
          break;
        }
      }
    }
    if (end === -1) continue;
    const inside = source.slice(i + 2, end);
    // A literal that is the right-hand side of a comparison is a value being
    // tested, not text being shown: `t(x === 'analyze' ? 'A' : 'B')` must not
    // report 'analyze' as an untranslated sentence.
    const isComparison = (index) => /(===|!==|==|!=)\s*$/.test(inside.slice(0, index));
    const quoted = /'((?:[^'\\]|\\.)*)'|"((?:[^"\\]|\\.)*)"/g;
    let match;
    while ((match = quoted.exec(inside)) !== null) {
      const text = match[1] ?? match[2];
      if (!text || !text.trim()) continue;
      if (isComparison(match.index)) continue;
      found.add(text);
    }
    // Template literals without a placeholder, which are looked up whole.
    const template = /`((?:[^`\\]|\\.)*)`/g;
    while ((match = template.exec(inside)) !== null) {
      const text = match[1];
      if (text && text.trim() && !text.includes('${')) found.add(text);
    }
  }
  return found;
}

function walk(dir, out = []) {
  for (const entry of readdirSync(dir)) {
    const path = join(dir, entry);
    const info = statSync(path);
    if (info.isDirectory()) walk(path, out);
    else if (/\.(tsx|ts)$/.test(entry) && !/\.test\./.test(entry)) out.push(path);
  }
  return out;
}

/**
 * The same resolution the interface uses.
 *
 * `t()` in the provider looks a legacy catalogue key up first, then the Arabic
 * source-string catalogue. Checking with anything less would report strings as
 * missing that the product already translates.
 */
async function loadArabic() {
  const [{ translate }, { translations }] = await Promise.all([
    import('../src/translations/sourceStrings.ts'),
    import('../src/translations/index.ts'),
  ]);
  if (typeof translate !== 'function') {
    throw new Error('sourceStrings.ts no longer exports translate()');
  }
  const arabicLegacy = translations.ar ?? {};
  const englishLegacy = translations.en ?? {};
  return (key) => {
    const legacy = arabicLegacy[key];
    if (typeof legacy === 'string' && legacy.trim()) return true;
    const english = englishLegacy[key] ?? key;
    const arabic = translate(key, 'ar');
    return typeof arabic === 'string' && arabic.trim() !== '' && arabic !== english;
  };
}

const args = process.argv.slice(2);
const mode = args.includes('--update') ? 'update' : args.includes('--list') ? 'list' : 'check';

const isTranslated = await loadArabic();
const files = walk(join(ROOT, 'src', 'components'));

const missing = new Map();
for (const file of files) {
  const source = readFileSync(file, 'utf8');
  const absent = [];
  for (const literal of literalsIn(source)) {
    if (!isTranslated(literal)) absent.push(literal);
  }
  if (absent.length) missing.set(relative(ROOT, file), absent.sort());
}

const total = [...missing.values()].reduce((sum, list) => sum + list.length, 0);

if (mode === 'list') {
  for (const [file, list] of [...missing].sort()) {
    console.log(`\n${file} (${list.length})`);
    for (const item of list) console.log(`  ${item}`);
  }
  console.log(`\n${total} untranslated strings in ${missing.size} files`);
  process.exit(0);
}

if (mode === 'update') {
  const baseline = Object.fromEntries([...missing].sort());
  writeFileSync(BASELINE_PATH, `${JSON.stringify(baseline, null, 2)}\n`);
  console.log(`Baseline written: ${total} strings in ${missing.size} files.`);
  process.exit(0);
}

let baseline = {};
try {
  baseline = JSON.parse(readFileSync(BASELINE_PATH, 'utf8'));
} catch {
  console.error(
    `No baseline at ${relative(ROOT, BASELINE_PATH)}. Run with --update once, then commit it.`
  );
  process.exit(1);
}

const problems = diffCoverage(Object.fromEntries(missing), baseline);

if (problems.length) {
  console.error(`Arabic coverage check failed (${problems.length}):`);
  for (const problem of problems.slice(0, 40)) console.error(`  ${problem}`);
  if (problems.length > 40) console.error(`  … and ${problems.length - 40} more`);
  console.error('\nTranslate the string, or run with --update to record it as outstanding.');
  process.exit(1);
}

console.log(`Arabic coverage check passed: ${total} strings still to translate, all recorded.`);
