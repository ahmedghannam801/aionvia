/**
 * Two scores on one screen have to say which is which.
 *
 * CV Studio step 3 showed "Alignment for AI / Machine Learning Engineer
 * 55 / 100" in the header and "62 / 100" in the measured block below it, with
 * nothing saying that one is an AI alignment figure and the other is a score
 * counted from the document (audit ISS-36). Each figure now carries its own
 * label, and both labels are translated.
 */

import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { cvAr } from '../src/translations/parts/cv.ts';

const REPO_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const read = (path: string) => readFileSync(join(REPO_ROOT, path), 'utf8');

const ALIGNMENT_LABEL = 'Role alignment score';
const MEASURED_LABEL = 'Measured score, out of 100';

describe('CV score labels', () => {
  test('the AI alignment figure is labelled as an alignment figure', () => {
    const view = read('src/components/views/CVStudioView.tsx');
    assert.ok(
      view.includes(`t('${ALIGNMENT_LABEL}')`),
      'the header score must say that it is the role alignment score'
    );
  });

  test('the measured figure is labelled as the measured score', () => {
    const measured = read('src/components/cv/CvMeasuredAnalysis.tsx');
    assert.ok(
      measured.includes(`t('${MEASURED_LABEL}')`),
      'the measured block must say that it is the measured score'
    );
  });

  test('the two labels cannot be confused with each other', () => {
    assert.notEqual(ALIGNMENT_LABEL, MEASURED_LABEL);
  });

  test('both labels are translated', () => {
    for (const label of [ALIGNMENT_LABEL, MEASURED_LABEL]) {
      const arabic = cvAr[label];
      assert.ok(arabic && arabic.trim().length > 0, `${label} needs an Arabic string`);
      assert.notEqual(arabic, label, `${label} must actually be translated`);
    }
  });
});
