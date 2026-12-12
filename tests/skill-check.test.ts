/**
 * The optional skill check, held to the shape it was agreed in.
 *
 * The check is five to eight questions in three to four minutes, it returns a
 * level rather than a pass or fail, a pass earns a verified badge on the skill,
 * and the result has to move the role the candidate is aiming at. Each of those
 * is a promise a person cannot check by reading the screen, so they are checked
 * here:
 *
 *   - the bank satisfies the shape, for every check, not just the new ones;
 *   - a check is offered for a role only when its result would count for that
 *     role, which is what makes "the result tunes your matches" true rather
 *     than decorative;
 *   - the offer appears after setup, once, and never blocks anything.
 */

import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { ASSESSMENT_CATEGORIES } from '../src/data/assessmentBank.ts';
import { CAREER_ROLES } from '../shared/careerRoles.ts';
import { canonicalSkillId } from '../shared/canonicalSkills.ts';
import {
  ASSESSMENT_PASS_PERCENTAGE,
  VERIFIED_BADGE_LABEL,
  levelForAssessmentScore,
  levelNameFor,
  passedAssessment,
  shouldOfferSkillCheck,
  verifiedBadgeLabel,
} from '../shared/assessment.ts';
import { assessmentsForRole } from '../shared/roleAssessmentMatching.ts';

/** Every skill name any role asks for, by its canonical id. */
const catalogueSkills = (() => {
  const names = new Map<string, string>();
  for (const role of CAREER_ROLES) {
    for (const skill of [...(role.requiredSkills ?? []), ...(role.preferredSkills ?? [])]) {
      const id = canonicalSkillId(skill.name);
      if (id) names.set(id, skill.name);
    }
  }
  return names;
})();

/** The role skill names a role asks for, as the screens pass them in. */
function roleSkillNames(role: (typeof CAREER_ROLES)[number]): string[] {
  return [
    role.title,
    role.category,
    ...(role.requiredSkills ?? []).map((skill) => skill.name),
    ...(role.preferredSkills ?? []).map((skill) => skill.name),
  ].filter((name): name is string => typeof name === 'string' && name.trim().length > 0);
}

describe('the skill check bank', () => {
  it('is five to eight questions in three to four minutes', () => {
    for (const check of ASSESSMENT_CATEGORIES) {
      assert.ok(
        check.questions.length >= 5 && check.questions.length <= 8,
        `${check.id} has ${check.questions.length} questions`
      );
      assert.ok(
        check.timeMinutes >= 3 && check.timeMinutes <= 4,
        `${check.id} claims ${check.timeMinutes} minutes`
      );
    }
  });

  it('never uses the same question twice', () => {
    const seen = new Set<string>();
    for (const check of ASSESSMENT_CATEGORIES) {
      for (const question of check.questions) {
        assert.ok(!seen.has(question.id), `duplicate question id ${question.id}`);
        seen.add(question.id);
      }
    }
  });

  it('gives every question one answer in range and an explanation of why', () => {
    for (const check of ASSESSMENT_CATEGORIES) {
      for (const question of check.questions) {
        assert.ok(question.prompt.trim().length > 20, `${question.id} has no real prompt`);
        assert.ok(question.options.length >= 3, `${question.id} has too few options`);
        assert.ok(
          question.correctIndex >= 0 && question.correctIndex < question.options.length,
          `${question.id} points at an option that does not exist`
        );
        assert.ok(
          question.explanation.trim().length > 40,
          `${question.id} does not explain the answer`
        );
        assert.ok(
          ['Beginner', 'Intermediate', 'Advanced'].includes(question.difficulty),
          `${question.id} has no difficulty band`
        );
      }
    }
  });

  it('declares the catalogue skills it measures, using names the catalogue really has', () => {
    for (const check of ASSESSMENT_CATEGORIES) {
      // The English check is the one exception: the catalogue asks roles for
      // "Business Communication" and for writing skills, never for "English",
      // so there is no catalogue twin to declare. It records under its own
      // name and its result says plainly that the matches are unchanged.
      if (check.id === 'english') {
        assert.equal(check.covers, undefined);
        continue;
      }
      assert.ok(
        (check.covers ?? []).length > 0,
        `${check.id} does not say which catalogue skills it measures`
      );
      for (const name of check.covers ?? []) {
        const id = canonicalSkillId(name);
        assert.ok(id, `${check.id} names an empty skill`);
        assert.ok(
          catalogueSkills.has(id),
          `${check.id} names "${name}", which no role in the catalogue asks for`
        );
      }
    }
  });
});

describe('a check is only offered where its result counts', () => {
  it('shows a role only checks that move one of its own requirements', () => {
    for (const role of CAREER_ROLES) {
      const asked = new Set(
        [...(role.requiredSkills ?? []), ...(role.preferredSkills ?? [])]
          .map((skill) => canonicalSkillId(skill.name))
          .filter((id): id is string => Boolean(id))
      );
      for (const check of assessmentsForRole(ASSESSMENT_CATEGORIES, roleSkillNames(role))) {
        const moves = (check.covers ?? []).some((name) => {
          const id = canonicalSkillId(name);
          return Boolean(id && asked.has(id));
        });
        assert.ok(
          moves,
          `${role.title} is offered ${check.id}, whose result would not count for that role`
        );
      }
    }
  });

  it('narrows a role to a handful of checks rather than the whole catalogue', () => {
    const role = CAREER_ROLES.find((entry) => entry.title === 'Frontend Engineer');
    assert.ok(role, 'the catalogue has a Frontend Engineer');
    const offered = assessmentsForRole(ASSESSMENT_CATEGORIES, roleSkillNames(role));
    assert.ok(offered.length > 0, 'a Frontend Engineer is offered something');
    assert.ok(
      offered.length < ASSESSMENT_CATEGORIES.length,
      'a role is never offered the whole catalogue'
    );
    assert.ok(offered.some((check) => check.id === 'react'));
  });

  it('keeps the general catalogue when no role is chosen yet', () => {
    assert.equal(assessmentsForRole(ASSESSMENT_CATEGORIES, []).length, ASSESSMENT_CATEGORIES.length);
  });
});

describe('what a finished check reports', () => {
  it('names the level in plain words', () => {
    assert.equal(levelNameFor(1), 'Beginner');
    assert.equal(levelNameFor(2), 'Beginner');
    assert.equal(levelNameFor(3), 'Intermediate');
    assert.equal(levelNameFor(4), 'Advanced');
    assert.equal(levelNameFor(5), 'Advanced');
  });

  it('keeps the rubric behind those words', () => {
    assert.equal(levelForAssessmentScore(30), 1);
    assert.equal(levelForAssessmentScore(45), 2);
    assert.equal(levelForAssessmentScore(65), 3);
    assert.equal(levelForAssessmentScore(85), 4);
    // A knowledge check alone never reaches 5/5: practical proof does that.
    assert.equal(levelForAssessmentScore(100), 4);
    assert.equal(levelForAssessmentScore(100, true), 5);
  });

  it('badges a pass and refuses to badge a low score', () => {
    assert.equal(ASSESSMENT_PASS_PERCENTAGE, 60);
    assert.equal(passedAssessment(59), false);
    assert.equal(passedAssessment(60), true);
    assert.equal(passedAssessment(Number.NaN), false);
    assert.equal(verifiedBadgeLabel(3), 'Verified Intermediate');
    assert.equal(VERIFIED_BADGE_LABEL, 'Verified {level}');
  });
});

describe('when the optional check is offered', () => {
  const ready = {
    onboardingCompleted: true,
    dismissed: false,
    hasTargetRole: true,
    hasAssessment: false,
    availableChecks: 2,
  };

  it('offers it once setup is done and a matching check exists', () => {
    assert.equal(shouldOfferSkillCheck(ready), true);
  });

  it('never offers it before setup is finished', () => {
    assert.equal(shouldOfferSkillCheck({ ...ready, onboardingCompleted: false }), false);
  });

  it('stays closed once the candidate said "not now"', () => {
    assert.equal(shouldOfferSkillCheck({ ...ready, dismissed: true }), false);
  });

  it('says nothing without a role, a check, or after a check was taken', () => {
    assert.equal(shouldOfferSkillCheck({ ...ready, hasTargetRole: false }), false);
    assert.equal(shouldOfferSkillCheck({ ...ready, availableChecks: 0 }), false);
    assert.equal(shouldOfferSkillCheck({ ...ready, hasAssessment: true }), false);
  });
});
