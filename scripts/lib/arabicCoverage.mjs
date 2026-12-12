/**
 * The rule that decides whether the Arabic catalogue is in step.
 *
 * Kept apart from the command that reads the files so the rule itself can be
 * tested: the command is plumbing, this is the judgement.
 *
 * The catalogue is completed area by area, so the strings that are still
 * missing are recorded in a baseline. A string that is missing and not in the
 * baseline is a regression (new English text shipped with no Arabic). A string
 * in the baseline that has since been translated is also a failure: the
 * baseline is a list of debt, and debt that is paid has to leave the list or it
 * hides the next regression behind it.
 */

/**
 * @param {Record<string, string[]>} missing  file -> strings with no Arabic
 * @param {Record<string, string[]>} baseline file -> strings allowed to be missing
 * @returns {string[]} the problems, empty when the catalogue is in step
 */
export function diffCoverage(missing, baseline) {
  const problems = [];
  for (const [file, list] of Object.entries(missing)) {
    const allowed = new Set(baseline[file] ?? []);
    for (const item of list) {
      if (!allowed.has(item)) problems.push(`${file}: "${item}" has no Arabic translation`);
    }
  }
  for (const [file, list] of Object.entries(baseline)) {
    const stillMissing = new Set(missing[file] ?? []);
    for (const item of list) {
      if (!stillMissing.has(item)) {
        problems.push(`${file}: "${item}" is translated now; remove it from the baseline`);
      }
    }
  }
  return problems;
}

/**
 * Turns a string literal as it is written in source into the value the
 * component actually holds at run time.
 *
 * The scan reads source text, so `t('Today\'s Next Step')` hands it
 * `Today\'s Next Step` with the backslash still in it. The catalogue is keyed
 * by the run-time value, `Today's Next Step`, so without this every string
 * with an apostrophe looked untranslated and sat in the baseline for ever.
 */
const ESCAPES = { n: '\n', r: '\r', t: '\t', b: '\b', f: '\f', v: '\v', 0: '\0' };

export function unescapeLiteral(text) {
  let out = '';
  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    if (ch !== '\\') {
      out += ch;
      continue;
    }
    const next = text[i + 1];
    if (next === undefined) {
      out += ch;
      break;
    }
    if (next === 'u') {
      const hex = text.slice(i + 2, i + 6);
      if (/^[0-9a-fA-F]{4}$/.test(hex)) {
        out += String.fromCharCode(parseInt(hex, 16));
        i += 5;
        continue;
      }
      out += next;
      i += 1;
      continue;
    }
    if (next === 'x') {
      const hex = text.slice(i + 2, i + 4);
      if (/^[0-9a-fA-F]{2}$/.test(hex)) {
        out += String.fromCharCode(parseInt(hex, 16));
        i += 3;
        continue;
      }
      out += next;
      i += 1;
      continue;
    }
    if (Object.prototype.hasOwnProperty.call(ESCAPES, next)) {
      out += ESCAPES[next];
      i += 1;
      continue;
    }
    // \' \" \\ \` and \$ stand for themselves.
    out += next;
    i += 1;
  }
  return out;
}

/**
 * Every string literal that is handed to `t()` in a source file.
 *
 * The first version of this matched `t('\u2026')` only when the literal was the
 * whole argument. That missed the common shape `t(condition ? 'a' : 'b')`, and
 * three sentences of the AI processing modal shipped with no Arabic because of
 * it. So the scan now finds each `t(` and reads to its matching bracket,
 * collecting every string literal inside, quoted or template, one line or
 * several.
 */
export function literalsIn(source) {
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
      found.add(unescapeLiteral(text));
    }
    // Template literals without a placeholder, which are looked up whole.
    const template = /`((?:[^`\\]|\\.)*)`/g;
    while ((match = template.exec(inside)) !== null) {
      const text = match[1];
      if (text && text.trim() && !text.includes('${')) found.add(unescapeLiteral(text));
    }
  }
  return found;
}
