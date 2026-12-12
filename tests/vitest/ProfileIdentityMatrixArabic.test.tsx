/**
 * The profile screen prints values that come from the shared career label
 * maps: the candidate's status, their goal, the kind of opening they want,
 * their education state and their experience level. Those maps are English by
 * design, because the same values are stored and compared against the
 * database. Every screen that displays one has to translate it, and the
 * identity matrix on Profile did not, so an Arabic interface showed
 * "Student", "Get promoted" and "Not set yet" in the middle of Arabic cards.
 *
 * The values are translated where they are displayed, so a missing entry
 * never shows up as a build error, only as English on a screen. This test
 * walks every value of every map and fails when one has no Arabic.
 */

import { describe, expect, it } from 'vitest';

import { translate } from '../../src/translations/sourceStrings';
import {
  CAREER_GOAL_LABELS,
  CAREER_STATUS_LABELS,
  EDUCATION_STATUS_LABELS,
  TARGET_OPPORTUNITY_TYPE_LABELS,
} from '../../shared/careerIdentity';
import { EXPERIENCE_LEVEL_LABELS } from '../../shared/experienceLevel';

const labels = (map: Record<string, unknown>) =>
  Object.values(map).map((value) =>
    typeof value === 'string' ? value : String((value as { en?: string }).en ?? '')
  );

const allLabels: Array<[string, string]> = [
  ...labels(CAREER_STATUS_LABELS).map((value) => ['status', value] as [string, string]),
  ...labels(CAREER_GOAL_LABELS).map((value) => ['goal', value] as [string, string]),
  ...labels(EDUCATION_STATUS_LABELS).map((value) => ['education', value] as [string, string]),
  ...labels(TARGET_OPPORTUNITY_TYPE_LABELS).map((value) => ['opening', value] as [string, string]),
  ...labels(EXPERIENCE_LEVEL_LABELS).map((value) => ['level', value] as [string, string]),
];

describe('the values the profile matrix shows', () => {
  it('has at least one value from each map, so the walk cannot pass empty', () => {
    const families = new Set(allLabels.map(([family]) => family));
    expect(families.size).toBe(5);
  });

  it.each(allLabels)('the %s label "%s" is Arabic', (_family, label) => {
    expect(label).not.toBe('');
    expect(translate(label, 'ar')).not.toBe(label);
  });

  it('the sentences the matrix falls back to are Arabic', () => {
    for (const sentence of ['Not set yet', 'No applications yet']) {
      expect(translate(sentence, 'ar')).not.toBe(sentence);
    }
  });

  it('the matrix headings are Arabic', () => {
    for (const heading of [
      "What You're Building",
      "What You're Missing",
      "Where You're Applying",
      "Where You're Going",
    ]) {
      expect(translate(heading, 'ar')).not.toBe(heading);
    }
  });
});

describe('the empty summary card', () => {
  it('asks for a summary in Arabic, and names the button the way the UI names it', () => {
    const sentence =
      'No professional summary provided yet. Click "Suggest with AI" to generate a calibrated summary.';
    const translated = translate(sentence, 'ar');
    expect(translated).not.toBe(sentence);
    expect(translated).toContain('اقترح بمساعدة الذكاء الاصطناعي');
  });
});
