/**
 * The role catalogue in Arabic, and what happens to a role that has none yet.
 *
 * Only the first approved batch is translated. Every other role must render
 * its English, not a blank and not a key: the screens call `t()` on the role
 * fields, and `translate()` returns the source when the catalogue has no
 * entry, which is the fallback this test pins.
 */

import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import { roleTitleWithEnglish, translate } from '../src/translations/sourceStrings.ts';
import { CAREER_ROLES } from '../shared/careerRoles.ts';

const REPO_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const read = (path: string) => readFileSync(join(REPO_ROOT, path), 'utf8');

describe('the approved role batch is in the catalogue', () => {
  test('the role title, its salary band and its experience line are Arabic', () => {
    assert.equal(translate('Data Analyst', 'ar'), 'محلّل بيانات');
    assert.equal(translate('$70,000 - $110,000 / year', 'ar'), '70,000 – 110,000 دولار سنوياً');
    assert.match(
      translate(
        '1-3 years in quantitative analysis, data reporting, or degree in STEM / Economics',
        'ar'
      ),
      /تحليل البيانات الكمية/
    );
  });

  test('the summary and the responsibilities are Arabic', () => {
    const summary = translate(
      'Transforms complex raw datasets into actionable commercial insights, executive dashboards, and statistical models that guide key business decisions.',
      'ar'
    );
    assert.match(summary, /رؤى تجارية/);
    assert.equal(
      translate('Present analytical findings to senior stakeholders and business leaders', 'ar'),
      'يعرض نتائج التحليل على الإدارة وأصحاب القرار'
    );
  });
});

describe('a role with no Arabic yet falls back to English', () => {
  test('the source string comes back unchanged', () => {
    // A role nobody has written an Arabic entry for yet.
    const untranslated = 'Backend Engineer';
    assert.equal(translate(untranslated, 'ar'), untranslated);
  });

  test('no role renders an empty string or a key', () => {
    const broken: string[] = [];
    for (const role of CAREER_ROLES) {
      for (const value of [role.title, role.salaryRange, role.experienceExpectation]) {
        const arabic = translate(value, 'ar');
        if (!arabic || !arabic.trim()) broken.push(`${role.id}: empty for "${value}"`);
        if (arabic === value && !value.trim()) broken.push(`${role.id}: blank field`);
      }
    }
    assert.deepEqual(broken, []);
  });

  test('English mode is untouched by the catalogue', () => {
    assert.equal(translate('Data Analyst', 'en'), 'Data Analyst');
  });
});

describe('the screens read the role fields through t()', () => {
  // The fields used to be printed raw, so an Arabic catalogue entry would
  // never have reached the page. These are the call sites that showed them.
  const cases: Array<[string, RegExp]> = [
    ['src/components/views/CareerSetupView.tsx', /t\(selectedRole\.salaryRange\)/],
    ['src/components/views/CareerSetupView.tsx', /t\(selectedRole\.experienceExpectation\)/],
    ['src/components/views/CareerSetupView.tsx', /t\(compareRole\.salaryRange\)/],
    ['src/components/views/CareerAnalysisView.tsx', /t\(targetRole\.salaryRange\)/],
    ['src/components/views/LandingView.tsx', /t\(role\.title\)/],
    ['src/components/views/LandingView.tsx', /t\(role\.salaryRange\)/],
    ['src/components/landing/ProductShowcase.tsx', /t\(role\.title\)/],
    ['src/components/views/LearningCenterView.tsx', /t\(role\.title\)/],
  ];

  for (const [path, pattern] of cases) {
    test(`${path} translates ${pattern.source}`, () => {
      assert.match(read(path), pattern);
    });
  }
});

describe('a role page carries the English title in brackets', () => {
  test('Arabic first, English after it', () => {
    assert.equal(
      roleTitleWithEnglish('Frontend Engineer', 'ar'),
      'مهندس واجهات أمامية (Frontend Engineer)'
    );
  });

  test('English mode is just the title', () => {
    assert.equal(roleTitleWithEnglish('Frontend Engineer', 'en'), 'Frontend Engineer');
  });

  test('a role with no Arabic yet is not wrapped in brackets', () => {
    assert.equal(roleTitleWithEnglish('Backend Engineer', 'ar'), 'Backend Engineer');
  });

  test('a title that has no Arabic keeps its Latin name inside the Arabic text', () => {
    // Staff Engineer and SDET stay Latin, by decision: a description in their
    // place would be a title the reader cannot search for.
    assert.equal(translate('SDET', 'ar'), 'SDET');
    assert.equal(translate('Staff Engineer', 'ar'), 'Staff Engineer');
  });
});

describe('every role card is Arabic where a card shows text', () => {
  const bands = CAREER_ROLES.map((role) => ({ role, arabic: translate(role.salaryRange, 'ar') }));
  const lines = CAREER_ROLES.map((role) => ({
    role,
    arabic: translate(role.experienceExpectation, 'ar'),
  }));

  test('titles, salary bands and experience lines are all translated', () => {
    const missing = [
      ...CAREER_ROLES.filter((role) => translate(role.title, 'ar') === role.title).map(
        (role) => `${role.id}: title`
      ),
      ...bands.filter((entry) => entry.arabic === entry.role.salaryRange).map(
        (entry) => `${entry.role.id}: salary band`
      ),
      ...lines
        .filter((entry) => entry.arabic === entry.role.experienceExpectation)
        .map((entry) => `${entry.role.id}: experience line`),
    ];
    assert.deepEqual(missing, []);
  });

  test('a translated band keeps the source figures and the currency', () => {
    // The band is a US figure in dollars. Translating it must not move a
    // number, and it must not turn into a local currency.
    const wrong: string[] = [];
    for (const { role, arabic } of bands) {
      const englishFigures = role.salaryRange.match(/\d[\d,]*/g) ?? [];
      const arabicFigures = arabic.match(/\d[\d,]*/g) ?? [];
      if (englishFigures.join(',') !== arabicFigures.join(',')) {
        wrong.push(`${role.id}: ${englishFigures.join(',')} became ${arabicFigures.join(',')}`);
      }
      if (/جنيه|ريال|درهم|EGP/.test(arabic)) wrong.push(`${role.id}: local currency introduced`);
    }
    assert.deepEqual(wrong, []);
  });

  test('the experience lines keep one shape', () => {
    // They sit next to each other in a list, so a range reads the same way
    // every time rather than drifting into digits on some cards.
    const odd = lines.filter(({ arabic }) => /\d\s*-\s*\d/.test(arabic)).map(({ role }) => role.id);
    assert.deepEqual(odd, [], 'a range written with digits instead of words');
  });
});
