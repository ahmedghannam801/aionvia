import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, ShieldCheck, X } from 'lucide-react';
import { useCareer } from '../../context/CareerContext';
import { ASSESSMENT_CATEGORIES } from '../../data/assessmentBank';
import { assessmentsForRole } from '../../../shared/roleAssessmentMatching';
import { shouldOfferSkillCheck } from '../../../shared/assessment';

/**
 * The storage key that remembers the candidate closed the offer.
 *
 * It is a nudge, not a step: the only thing this key protects is the
 * candidate's attention on later visits.
 */
const DISMISSED_KEY = 'aionvia_skill_check_invite_dismissed';

interface SkillCheckInviteProps {
  /** Open the Assessments screen. */
  onStart: () => void;
  className?: string;
}

/**
 * The optional first skill check, offered after setup is done.
 *
 * WHY IT IS SHAPED THIS WAY
 * The check has to be skippable and it has to arrive late. A test in front of
 * the product is a toll gate: a candidate who has not yet seen the roadmap has
 * no reason to trust a score, and the first screen after signup belongs to the
 * plan they just built. So this card appears only once setup is finished, only
 * once per browser, only when a check matches the role they picked, and it
 * disappears for good on "not now" without changing anything else.
 *
 * It names the check, the number of questions and the minutes, because an
 * optional offer that hides its cost is not really optional.
 */
export const SkillCheckInvite: React.FC<SkillCheckInviteProps> = ({ onStart, className = '' }) => {
  const { profile, skills, targetRole, t } = useCareer();
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    try {
      setDismissed(localStorage.getItem(DISMISSED_KEY) === '1');
    } catch {
      // Storage unavailable: the offer simply stays, which is the harmless
      // direction to fail in.
    }
  }, []);

  // The checks that belong to the role the candidate chose, resolved by the
  // same matcher the Assessments screen uses. Nothing here defines its own
  // list, so the offer can never point at a check the screen would not show.
  const checks = useMemo(() => {
    if (!targetRole) return [];
    const roleSkillNames = [
      targetRole.title,
      targetRole.category,
      ...(targetRole.requiredSkills ?? []).map((skill) => skill.name),
      ...(targetRole.preferredSkills ?? []).map((skill) => skill.name),
    ].filter((name): name is string => typeof name === 'string' && name.trim().length > 0);
    return assessmentsForRole(ASSESSMENT_CATEGORIES, roleSkillNames);
  }, [targetRole]);

  const offered = shouldOfferSkillCheck({
    onboardingCompleted: Boolean(profile?.onboardingCompleted),
    dismissed,
    hasTargetRole: Boolean(targetRole?.title),
    hasAssessment: skills.some((skill) => skill.assessedLevel != null),
    availableChecks: checks.length,
  });

  if (!offered) return null;

  const check = checks[0];

  const dismiss = () => {
    setDismissed(true);
    try {
      localStorage.setItem(DISMISSED_KEY, '1');
    } catch {
      // The offer comes back next visit; nothing else depends on the key.
    }
  };

  return (
    <section
      data-skill-check-invite="shown"
      aria-labelledby="skill-check-invite-title"
      className={`flex flex-col gap-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-main)] p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5 ${className}`}
    >
      <div className="flex items-start gap-3">
        <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--color-accent-surface)] text-[var(--color-primary-text)]">
          <ShieldCheck className="h-5 w-5" />
        </span>
        <div>
          <h2 id="skill-check-invite-title" className="text-sm font-semibold text-[var(--text-primary)]">
            {t('A short, optional skill check')}
          </h2>
          <p className="mt-1 max-w-xl text-xs leading-relaxed text-[var(--text-secondary)]">
            {t(
              '{count} questions on {skill}, about {minutes} minutes. It measures your level instead of asking you to guess, and a pass puts a verified badge on that skill in your profile.'
            )
              .replace('{count}', String(check.questions.length))
              .replace('{skill}', check.skillName)
              .replace('{minutes}', String(check.timeMinutes))}
          </p>
          <p className="mt-1 text-[11px] text-[var(--text-muted)]">
            {t('Optional. Nothing is locked if you skip it.')}
          </p>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2">
        <button
          type="button"
          onClick={dismiss}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] px-3 py-2 text-xs font-semibold text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
        >
          <X className="h-3.5 w-3.5" />
          {t('Not now')}
        </button>
        <button
          type="button"
          onClick={onStart}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent-primary)] px-3.5 py-2 text-xs font-semibold text-[var(--color-on-primary)] shadow-xs transition-colors hover:bg-[var(--accent-secondary)]"
        >
          {t('Start the check')}
          <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
        </button>
      </div>
    </section>
  );
};

export default SkillCheckInvite;
