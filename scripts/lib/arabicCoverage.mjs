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
