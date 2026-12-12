import React, { useState, useEffect, useMemo } from 'react';
import {
  CheckCircle2,
  XCircle,
  Award,
  Clock,
  RotateCcw,
  BookOpen,
  ShieldCheck,
  ChevronRight,
  Database,
  Code2,
  FileSpreadsheet,
  Globe,
  MessageSquare,
  History,
  BarChart3,
  Layers,
  Server,
  Brain,
  Briefcase,
  Palette,
  Megaphone,
  ClipboardList,
} from 'lucide-react';
import { useCareer } from '../../context/CareerContext';
import { useToast } from '../toast/ToastProvider';
import { CareerImage } from '../ui/CareerImage';
import {
  MorphBox,
  MorphingButton,
  MorphingMilestone,
  type MorphButtonState,
} from '../motion/Morph';
import { Stagger, StaggerItem } from '../motion/Motion';
import { getSpecificIndustryVisual } from '../../lib/imageAssets';
import { hasPracticalEvidence } from '../../../shared/skillEvidence';
import {
  ASSESSMENT_MAPPING_RULE,
  ASSESSMENT_RUBRIC,
  ASSESSMENT_RUBRIC_HEADLINE,
  ASSESSMENT_RUBRIC_RULE,
  assessmentLevelExplanationValues,
  assessmentScopeSentence,
  explainAssessmentLevel,
  levelForAssessmentScore,
  levelNameFor,
  passedAssessment,
} from '../../../shared/assessment';
import { assessmentsForRole } from '../../../shared/roleAssessmentMatching';
import { canonicalSkillId } from '../../../shared/canonicalSkills';
import { roleReadinessFromSkills } from '../../../shared/careerMetrics';
import { cvReadinessFromVersions } from '../../../shared/careerMetrics';
import {
  ASSESSMENT_DIFFICULTY_RULE,
  QUESTION_DIFFICULTY_DESCRIPTIONS,
  QUESTION_DIFFICULTY_LABELS,
  difficultyBreakdown,
  difficultyPercentage,
  weakestDifficulty,
} from '../../lib/assessmentDifficulty';
import { formatDate } from '../../lib/dateFormat';

import {
  ASSESSMENT_CATEGORIES,
  type AssessmentCategory,
  type AssessmentIconName,
} from '../../data/assessmentBank';

/**
 * One attempt as the browser remembers it.
 *
 * The authoritative record of a level lives in the skill profile; this is the
 * local history the screen lists, so a candidate can see their own recent
 * attempts without a request.
 */
interface PastAttempt {
  id: string;
  categoryId: string;
  categoryTitle: string;
  score: number;
  total: number;
  percentage: number;
  proficiencyLevel: number;
  date: string;
}

/**
 * The glyph each card wears.
 *
 * The bank names its glyph and this screen owns the picture, so the question
 * data stays plain data. A name with no entry falls back to the shield rather
 * than leaving the card blank.
 */
const ASSESSMENT_ICONS: Record<AssessmentIconName, React.ElementType> = {
  'bar-chart3': BarChart3,
  brain: Brain,
  briefcase: Briefcase,
  'clipboard-list': ClipboardList,
  code2: Code2,
  database: Database,
  'file-spreadsheet': FileSpreadsheet,
  globe: Globe,
  layers: Layers,
  megaphone: Megaphone,
  'message-square': MessageSquare,
  palette: Palette,
  server: Server,
  'shield-check': ShieldCheck,
};

interface SkillAssessmentViewProps {
  onNavigate?: (view: string) => void;
}

export const SkillAssessmentView: React.FC<SkillAssessmentViewProps> = ({ onNavigate }) => {
  const {
    t,
    skills,
    skillEvidence,
    targetRole,
    updateSkillLevel,
    addCustomSkill,
    recordSkillAssessment,
    cvVersions,
  } = useCareer();
  const { showToast } = useToast();
  const [selectedCategory, setSelectedCategory] = useState<AssessmentCategory | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [isFinished, setIsFinished] = useState(false);
  const [timeLeft, setTimeLeft] = useState(0);
  const [isTimerActive, setIsTimerActive] = useState(false);
  const [pastAttempts, setPastAttempts] = useState<PastAttempt[]>([]);
  const [readinessBefore, setReadinessBefore] = useState<number | null>(null);
  /**
   * The state of the automatic save.
   *
   * The result is stored the moment the check is finished. This flag only
   * reports whether that write succeeded, so the interface can say plainly
   * whether the profile was updated or whether the candidate has to press the
   * re-sync button.
   */
  const [syncState, setSyncState] = useState<'idle' | 'saving' | 'saved' | 'failed'>('idle');
  const visibleCategories = useMemo(() => {
    if (!targetRole) return ASSESSMENT_CATEGORIES;
    const roleSkillNames = [
      targetRole.title,
      targetRole.category,
      ...(Array.isArray(targetRole.requiredSkills) ? targetRole.requiredSkills : []),
      ...(Array.isArray(targetRole.preferredSkills) ? targetRole.preferredSkills : []),
    ].map((skill) =>
      typeof skill === 'string' ? skill : typeof skill?.name === 'string' ? skill.name : ''
    ).filter((name) => name.length > 0);
    return roleSkillNames.length > 0
      ? assessmentsForRole(ASSESSMENT_CATEGORIES, roleSkillNames)
      : [];
  }, [targetRole]);

  useEffect(() => {
    if (selectedCategory && !visibleCategories.some((category) => category.id === selectedCategory.id)) {
      setSelectedCategory(null);
      setCurrentQuestionIndex(0);
      setSelectedAnswers({});
      setIsFinished(false);
      setIsTimerActive(false);
      setTimeLeft(0);
      setSyncState('idle');
    }
  }, [selectedCategory, visibleCategories]);

  // Load past attempts from localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem('careerdev_assessments');
      if (stored) {
        setPastAttempts(JSON.parse(stored));
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  // Timer logic
  useEffect(() => {
    if (!isTimerActive || timeLeft <= 0 || isFinished) return;
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setIsFinished(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [isTimerActive, timeLeft, isFinished]);

  const startAssessment = (category: AssessmentCategory) => {
    setSelectedCategory(category);
    setCurrentQuestionIndex(0);
    setSelectedAnswers({});
    setIsFinished(false);
    setSyncState('idle');
    setReadinessBefore(currentReadiness());
    setTimeLeft(category.timeMinutes * 60);
    setIsTimerActive(true);
  };

  /**
   * Turns a score into a level (1-5).
   *
   * The rule itself lives in `shared/assessment.ts`, so the browser, the
   * server and the tests cannot disagree about what a score means.
   */
  /**
   * The skill names a finished check writes its level to.
   *
   * A check measures a subject; the role asks for skills. "SQL" and "SQL &
   * Database Design" are the same measurement, and recording it under the
   * role's own name is what makes the result move the candidate's gap list,
   * their readiness and the opportunities they are matched with. When the
   * role asks for nothing this check covers, the level is recorded under the
   * check's own skill name, exactly as before.
   */
  /**
   * The role readiness figure, computed the way the dashboard computes it.
   *
   * One engine, one answer: the card on the result screen and the card on the
   * dashboard are the same number because they are the same function over the
   * same skills.
   */
  const currentReadiness = (): number =>
    roleReadinessFromSkills(skills, cvReadinessFromVersions(cvVersions, targetRole?.title));

  const coveredSkillsForRole = (category: AssessmentCategory): string[] => {
    const askedFor = new Set(
      [
        ...(targetRole?.requiredSkills ?? []).map((skill) => skill.name),
        ...(targetRole?.preferredSkills ?? []).map((skill) => skill.name),
      ]
        .map((name) => canonicalSkillId(name))
        .filter((id): id is string => Boolean(id))
    );
    if (askedFor.size === 0) return [];
    return (category.covers ?? [])
      .filter((name) => {
        const id = canonicalSkillId(name);
        return Boolean(id && askedFor.has(id));
      })
      .slice(0, 3);
  };

  const recordedSkillNames = (category: AssessmentCategory): string[] => {
    const covered = coveredSkillsForRole(category);
    return covered.length > 0 ? covered : [category.skillName];
  };

  const isSkillPracticallyBacked = (skillName: string): boolean => {
    const rec = skillEvidence[skillName.toLowerCase()];
    if (!rec) return false;
    return hasPracticalEvidence(rec);
  };

  const levelForScore = (percentage: number, practicalBacked = false): number =>
    levelForAssessmentScore(percentage, practicalBacked);

  /**
   * Stores the result the moment the check is finished.
   *
   * Before this, the result lived in the browser until the candidate pressed
   * "Sync to My Skill Profile", so the profile, the readiness figure and the
   * roadmap could all disagree with a score the candidate had already earned.
   * Now the write happens automatically, the skill record gains its
   * "Diagnostic Assessment" badge, and the roadmap and the blockers are
   * recalculated by the server as part of the same request.
   */
  const persistResult = async (level: number, score: number): Promise<boolean> => {
    if (!selectedCategory) return false;
    setSyncState('saving');
    const names = recordedSkillNames(selectedCategory);
    let saved = true;
    for (const name of names) {
      const wrote = await recordSkillAssessment({
        name,
        level,
        score,
        category: 'technical',
      });
      // Every name is the same measurement, so one failed write is reported
      // as a failed save rather than hidden behind the ones that landed.
      saved = saved && wrote;
    }
    setSyncState(saved ? 'saved' : 'failed');
    if (saved) {
      showToast({
        title: t('Assessment saved to your skill profile'),
        description: t(
          '{skill} is now measured at level {level}/5. Your role readiness, career blockers and roadmap were recalculated.',
        )
          .replace('{skill}', names.join(' · '))
          .replace('{level}', String(level)),
        variant: 'success',
      });
    } else {
      showToast({
        title: t('The assessment could not be saved'),
        description: t('Your score is safe. Use "Re-sync skill profile" to try again.'),
        variant: 'error',
      });
    }
    return saved;
  };

  const handleSelectOption = (optionIndex: number) => {
    if (isFinished) return;
    setSelectedAnswers((prev) => ({
      ...prev,
      [currentQuestionIndex]: optionIndex,
    }));
  };

  const handleNext = () => {
    if (!selectedCategory) return;
    if (currentQuestionIndex < selectedCategory.questions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
    } else {
      finishAssessment();
    }
  };

  const finishAssessment = () => {
    if (!selectedCategory) return;
    setIsFinished(true);
    setIsTimerActive(false);

    // Compute score
    let correct = 0;
    selectedCategory.questions.forEach((q, idx) => {
      if (selectedAnswers[idx] === q.correctIndex) {
        correct++;
      }
    });

    const total = selectedCategory.questions.length;
    const percentage = Math.round((correct / total) * 100);
    const practicalBacked = recordedSkillNames(selectedCategory).some(isSkillPracticallyBacked);
    const proficiencyLevel = levelForScore(percentage, practicalBacked);

    const newAttempt: PastAttempt = {
      id: `${selectedCategory.id}-${Date.now()}`,
      categoryId: selectedCategory.id,
      categoryTitle: selectedCategory.title,
      score: correct,
      total,
      percentage,
      proficiencyLevel,
      date: new Date().toISOString(),
    };

    const updated = [newAttempt, ...pastAttempts].slice(0, 20);
    setPastAttempts(updated);
    try {
      localStorage.setItem('careerdev_assessments', JSON.stringify(updated));
    } catch {
      // Storage full or unavailable
    }

    // The result is stored immediately. Nothing has to be pressed for the
    // profile, the readiness figure and the roadmap to reflect it.
    void persistResult(proficiencyLevel, percentage);
  };

  /**
   * The secondary, explicit control.
   *
   * The save already happened automatically; this re-runs it for a candidate
   * whose write failed, or who simply wants to be certain the profile
   * matches the score they just earned.
   */
  const handleApplyToSkillProfile = async () => {
    if (!selectedCategory || !isFinished) return;

    let correct = 0;
    selectedCategory.questions.forEach((q, idx) => {
      if (selectedAnswers[idx] === q.correctIndex) correct++;
    });
    const percentage = Math.round((correct / selectedCategory.questions.length) * 100);
    const practicalBacked = recordedSkillNames(selectedCategory).some(isSkillPracticallyBacked);
    const level = levelForScore(percentage, practicalBacked);

    const saved = await persistResult(level, percentage);
    if (!saved) {
      // The automatic write failed. Fall back to the self-report so the
      // candidate's own rating is never lost.
      const existingSkill = skills.find(
        (s) => s.name.toLowerCase() === selectedCategory.skillName.toLowerCase()
      );
      if (existingSkill) {
        await updateSkillLevel(existingSkill.id, level);
      } else {
        await addCustomSkill({
          name: selectedCategory.skillName,
          category: 'technical',
          currentLevel: level,
          targetLevel: Math.min(5, level + 1),
          source: 'assessment',
          evidenceIds: [],
        });
      }
      showToast({
        title: t('Skill profile updated'),
        description: t('{skill} was saved as a self-reported level of {level}/5.')
          .replace('{skill}', selectedCategory.skillName)
          .replace('{level}', String(level)),
        variant: 'success',
      });
    }
  };

  const formatTimer = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  // If in assessment mode
  if (selectedCategory) {
    const currentQ = selectedCategory.questions[currentQuestionIndex];
    const totalQ = selectedCategory.questions.length;
    const answeredCount = Object.keys(selectedAnswers).length;

    let score = 0;
    selectedCategory.questions.forEach((q, idx) => {
      if (selectedAnswers[idx] === q.correctIndex) score++;
    });
    const scorePct = Math.round((score / totalQ) * 100);

    /**
     * The state of the primary action, read from the product.
     *
     * The question is open, the result is being written, the write really
     * landed, or the write really failed. There is no timer anywhere near
     * this: a control that shows "saved" shows it because the skill profile
     * holds the result, and one that shows the danger colour shows it
     * because the write did not happen.
     */
    const primaryActionState: MorphButtonState = !isFinished
      ? 'idle'
      : syncState === 'saving'
        ? 'loading'
        : syncState === 'saved'
          ? 'success'
          : syncState === 'failed'
            ? 'error'
            : 'idle';

    /**
     * The state of one question in the progress row.
     *
     * A question the candidate has answered is done. The question in front of
     * them is under way. Every other question is still open. This is read
     * from the answers that were actually given.
     */
    const milestoneStateFor = (index: number): 'completed' | 'in_progress' | 'available' => {
      if (selectedAnswers[index] !== undefined) return 'completed';
      if (index === currentQuestionIndex) return 'in_progress';
      return 'available';
    };

    return (
      <div className="mx-auto max-w-4xl space-y-6 pb-12">
        {/* Top navigation & banner */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--color-border)] pb-4">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSelectedCategory(null)}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--color-primary-text)] hover:underline"
            >
              <span className="rtl:inline-block rtl:rotate-180" aria-hidden="true">←</span> {t('All Assessments')}
            </button>
            <span className="text-[var(--color-border)]">|</span>
            <span className="text-sm font-bold text-[var(--text-primary)]">
              {selectedCategory.title}
            </span>
          </div>

          <div className="flex items-center gap-3 text-xs">
            {!isFinished && (
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-1 font-mono font-bold text-[var(--text-primary)]">
                <Clock className="h-3.5 w-3.5 text-[var(--color-primary-text)]" />
                {formatTimer(timeLeft)}
              </span>
            )}
            <span className="rounded-lg bg-[var(--color-surface-secondary)] px-3 py-1 font-semibold text-[var(--text-secondary)]">
              {t('Question')}{' '}
              <span dir="ltr">
                {currentQuestionIndex + 1} / {totalQ}
              </span>
            </span>
          </div>
        </div>

        {/* The rubric, before the first question.
            The candidate is told what the check is, what the numbers mean,
            and which skill it actually tests — before they spend the time,
            not after. */}
        <div className="space-y-3 rounded-xl border border-[var(--color-ai-border)]/40 bg-[var(--color-ai-surface)]/20 p-4 text-xs text-[var(--text-secondary)]">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="h-4 w-4 shrink-0 text-[var(--color-ai-text)]" />
            <span className="font-semibold text-[var(--text-primary)]">
              {t(ASSESSMENT_RUBRIC_HEADLINE)}
            </span>
          </div>

          <p>{t(ASSESSMENT_RUBRIC_RULE)}</p>

          {/* What this check tests, and how it maps onto the skill. */}
          <p className="rounded-lg bg-[var(--color-surface)]/70 p-2.5 leading-relaxed">
            {t(assessmentScopeSentence(selectedCategory.skillName)).replace(
              '{skill}',
              selectedCategory.skillName
            )}
          </p>

          {/* The bands, in full. Three columns do not fit a phone: the table
              needs about 300px and a 320px screen has under 260px for it, so
              the last column used to be clipped away with no way to reach it.
              Below `sm` every band is therefore a labelled block, and the
              table itself returns from `sm:` up. The bands are unchanged. */}
          <div className="overflow-x-auto rounded-lg border border-[var(--color-border)]">
            {/* The narrow layout: one labelled block per band. */}
            <ul className="divide-y divide-[var(--color-border)] sm:hidden">
              {ASSESSMENT_RUBRIC.map((band) => (
                <li key={band.level} className="px-2.5 py-2 text-[11px]">
                  <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-2 gap-y-0.5">
                    <dt className="text-[var(--text-muted)]">{t('Score')}</dt>
                    <dd className="font-mono">{band.from}%+</dd>
                    <dt className="text-[var(--text-muted)]">{t('Level')}</dt>
                    <dd className="font-semibold text-[var(--text-primary)]">
                      {band.level}/5 {t(band.label)}
                    </dd>
                    <dt className="text-[var(--text-muted)]">{t('Meaning')}</dt>
                    <dd className="leading-relaxed">{t(band.description)}</dd>
                  </dl>
                </li>
              ))}
            </ul>

            {/* The table, from `sm:` up. */}
            <table className="hidden w-full text-start text-[11px] sm:table">
              <thead>
                <tr className="bg-[var(--color-surface-secondary)]">
                  <th className="px-2.5 py-1.5 font-semibold text-[var(--text-primary)]">
                    {t('Score')}
                  </th>
                  <th className="px-2.5 py-1.5 font-semibold text-[var(--text-primary)]">
                    {t('Level')}
                  </th>
                  <th className="px-2.5 py-1.5 font-semibold text-[var(--text-primary)]">
                    {t('Meaning')}
                  </th>
                </tr>
              </thead>
              <tbody>
                {ASSESSMENT_RUBRIC.map((band) => (
                  <tr key={band.level} className="border-t border-[var(--color-border)]">
                    <td className="whitespace-nowrap px-2.5 py-1.5 font-mono">
                      {band.from}%+
                    </td>
                    <td className="whitespace-nowrap px-2.5 py-1.5 font-semibold text-[var(--text-primary)]">
                      {band.level}/5 {t(band.label)}
                    </td>
                    <td className="px-2.5 py-1.5 leading-relaxed">{t(band.description)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="leading-relaxed text-[var(--text-muted)]">
            {t(ASSESSMENT_MAPPING_RULE)}
          </p>
        </div>

        {!isFinished ? (
          /* Question card */
          <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-sm sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
              <span className="flex flex-wrap items-center gap-2">
                <span>
                  {selectedCategory.title} · {selectedCategory.level}
                </span>
                {/* The difficulty of the question in front of the candidate.
                    They are told what they are being asked before they
                    answer, not after, and the word matches the band the
                    result is later broken down by. */}
                <span
                  data-assessment-question-difficulty={currentQ.difficulty}
                  className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide ${
                    currentQ.difficulty === 'Advanced'
                      ? 'border-[var(--color-warning-strong)]/40 bg-[var(--color-warning-surface)] text-[var(--color-warning-strong)]'
                      : currentQ.difficulty === 'Intermediate'
                        ? 'border-[var(--color-primary)]/40 bg-[var(--color-accent-surface)] text-[var(--color-primary-text)]'
                        : 'border-[var(--color-border)] bg-[var(--color-surface-secondary)] text-[var(--text-secondary)]'
                  }`}
                >
                  {t(QUESTION_DIFFICULTY_LABELS[currentQ.difficulty])}
                </span>
              </span>
              {/* The progress of the check, drawn as shapes.
                  One node per question: a closed disc where the candidate has
                  answered, a disc that breathes on the question in front of
                  them, an open ring for every question still to come. The
                  number beside them is the real one — the answers given over
                  the questions asked — so the row and the count can never
                  disagree. */}
              <div className="flex items-center gap-2">
                <span className="flex items-center gap-1" aria-hidden="true">
                  {selectedCategory.questions.map((q, idx) => (
                    <MorphingMilestone key={q.id} size={14} state={milestoneStateFor(idx)}>
                      <span className="text-[9px] font-bold leading-none">{idx + 1}</span>
                    </MorphingMilestone>
                  ))}
                </span>
                <span>
                  {answeredCount} of {totalQ} {t('answered')}
                </span>
              </div>
            </div>

            <h3 className="mt-4 text-base font-bold text-[var(--text-primary)] sm:text-lg">
              {currentQ.prompt}
            </h3>

            <p className="mt-1.5 text-[11px] leading-relaxed text-[var(--text-muted)]">
              {t(QUESTION_DIFFICULTY_DESCRIPTIONS[currentQ.difficulty])}
            </p>

            {/* Options */}
            <div className="mt-6 space-y-3">
              {currentQ.options.map((opt, oIdx) => {
                const isSelected = selectedAnswers[currentQuestionIndex] === oIdx;
                return (
                  <button
                    key={oIdx}
                    type="button"
                    onClick={() => handleSelectOption(oIdx)}
                    className={`flex w-full items-start gap-3 rounded-xl border p-4 text-start text-xs leading-relaxed transition-all sm:text-sm ${
                      isSelected
                        ? 'border-[var(--color-primary)] bg-[var(--color-accent-surface)] text-[var(--text-primary)] font-semibold shadow-xs'
                        : 'border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--text-secondary)] hover:border-[var(--color-border-strong)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {/* The mark that says which option is chosen.
                        It is an open rounded square while the option is
                        open, and a filled circle once it is chosen, so the
                        choice is carried by the shape of the mark and not
                        only by the colour of a border. It says nothing
                        about whether the answer is right: that is only
                        known once the check is finished. */}
                    <MorphBox
                      hidden={false}
                      shape={{
                        width: 20,
                        height: 20,
                        borderRadius: isSelected ? 10 : 7,
                        backgroundColor: isSelected ? 'var(--color-primary)' : 'transparent',
                        borderColor: isSelected ? 'var(--color-primary)' : 'var(--color-border)',
                        borderWidth: 1,
                      }}
                    >
                      <span
                        className={`text-[11px] font-bold leading-none transition-colors ${
                          isSelected
                            ? 'text-[var(--color-on-primary)]'
                            : 'text-[var(--text-muted)]'
                        }`}
                      >
                        {String.fromCharCode(65 + oIdx)}
                      </span>
                    </MorphBox>
                    <span className="flex-1">{opt}</span>
                  </button>
                );
              })}
            </div>

            {/* Bottom action controls */}
            <div className="mt-8 flex items-center justify-between border-t border-[var(--color-border)] pt-4">
              <button
                type="button"
                disabled={currentQuestionIndex === 0}
                onClick={() => setCurrentQuestionIndex((prev) => prev - 1)}
                className="rounded-lg border border-[var(--color-border)] px-4 py-2 text-xs font-semibold text-[var(--text-secondary)] transition-colors hover:border-[var(--color-border-strong)] disabled:opacity-40"
              >
                {t('Previous')}
              </button>

              {/* The primary action.
                  Its state is the state of the assessment itself: the
                  question is open, and the control is simply waiting. It
                  never says "saved" or "failed" on its own — those belong
                  to the write, and the write reports them where it
                  happens. */}
              <MorphingButton
                state={primaryActionState}
                label={currentQuestionIndex === totalQ - 1 ? t('Finish & Score') : t('Next Question')}
                onClick={handleNext}
              />
            </div>
          </div>
        ) : (
          /* Assessment Results
             The result arrives as two blocks that settle into place one
             after the other. The score itself is not animated: it is the
             number the check computed, and a number that counted up to
             itself would be telling the candidate something the interface
             does not know yet. */
          <Stagger className="space-y-6" gap={0.08}>
            <StaggerItem className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-sm sm:p-8">
              <div className="flex flex-col items-center text-center">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--color-accent-surface)] text-[var(--color-primary-text)]">
                  <Award className="h-7 w-7" />
                </span>
                <h3 className="mt-4 text-xl font-bold text-[var(--text-primary)]">
                  {t('Assessment Complete')}
                </h3>
                {(() => {
                  const practicalBacked = recordedSkillNames(selectedCategory).some(
                    isSkillPracticallyBacked
                  );
                  const computedLevel = levelForScore(scorePct, practicalBacked);
                  const levelValues = assessmentLevelExplanationValues(scorePct, practicalBacked);
                  /**
                   * Readiness, from the one engine that decides what the word
                   * means.
                   *
                   * This card used to compare the gap analysis' own percentage
                   * against the recalculated one, which are two different
                   * measurements: a check that raised three skills was shown as
                   * "45% → 28%" while the dashboard said 39%. The candidate
                   * cannot tell which number to believe, so the card now reads
                   * the same figure the dashboard reads, from the same skills,
                   * and only ever reports a rise.
                   */
                  const afterPct = currentReadiness();
                  const beforePct = readinessBefore ?? afterPct;
                  const deltaPct = Math.max(0, afterPct - beforePct);
                  /**
                   * Whether the skill this check measured is one the target
                   * role actually asks for. It decides whether the result
                   * reaches the matcher, and the screen says which of the two
                   * happened instead of implying both.
                   */
                  const isRoleSkill = coveredSkillsForRole(selectedCategory).length > 0;
                  return (
                    <>
                      <p className="mt-1 text-xs text-[var(--text-secondary)]">
                        {selectedCategory.title} · {formatDate(new Date())}
                      </p>

                      {/* Why this level and not another one. */}
                      <p className="mx-auto mt-2 max-w-xl text-xs leading-relaxed text-[var(--text-secondary)]">
                        {t(explainAssessmentLevel(scorePct, practicalBacked))
                          .replace('{level}', levelValues.level)
                          .replace('{label}', t(levelValues.label))
                          .replace('{ceiling}', levelValues.ceiling)
                          .replace('{mastery}', levelValues.mastery)}
                      </p>

                      <div className="my-6 flex items-baseline gap-2">
                        <span className="font-mono text-4xl font-extrabold text-[var(--color-primary-text)]">
                          {scorePct}%
                        </span>
                        <span className="text-sm font-semibold text-[var(--text-muted)]">
                          (<span dir="ltr">{score} / {totalQ}</span> {t('correct')})
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center justify-center gap-3">
                        <span className="rounded-full border border-[var(--color-border)] bg-[var(--color-surface-secondary)] px-3 py-1 text-xs font-bold text-[var(--text-primary)]">
                          {t('Assessed Level')}:{' '}
                          <span dir="ltr">{computedLevel} / 5</span> ·{' '}
                          {t(levelNameFor(computedLevel))}
                        </span>
                        {/* The badge, and only when there is something to
                            badge. A score below 60% is a real result and a
                            useful starting point, but it is not a level the
                            candidate passed, so it earns no badge and the
                            screen says so plainly. */}
                        {passedAssessment(scorePct) ? (
                          <span
                            data-skill-check-badge={levelNameFor(computedLevel)}
                            className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-success-surface)] px-3 py-1 text-xs font-bold text-[var(--color-success-strong)]"
                          >
                            <ShieldCheck className="h-3.5 w-3.5" />
                            {t('Verified {level}').replace(
                              '{level}',
                              t(levelNameFor(computedLevel))
                            )}
                          </span>
                        ) : (
                          <span className="rounded-full bg-[var(--color-warning-surface)] px-3 py-1 text-xs font-bold text-[var(--color-warning-strong)]">
                            {t('Not badged yet — 60% earns the badge')}
                          </span>
                        )}
                        {/* Where this level came from, so the same number
                            cannot read as a different thing on another
                            screen. */}
                        <span className="rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-1 text-xs font-semibold text-[var(--text-secondary)]">
                          {t('Direct Assessment')}
                        </span>
                        {/* The status of the automatic save. */}
                        {syncState === 'saving' && (
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-surface-secondary)] px-3 py-1 text-xs font-semibold text-[var(--text-secondary)]">
                            {t('Saving to your skill profile…')}
                          </span>
                        )}
                        {syncState === 'saved' && (
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-success-surface)] px-3 py-1 text-xs font-semibold text-[var(--color-success-strong)]">
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            {t('Saved to your skill profile')}
                          </span>
                        )}
                        {syncState === 'failed' && (
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-warning-surface)] px-3 py-1 text-xs font-semibold text-[var(--color-warning-strong)]">
                            <XCircle className="h-3.5 w-3.5" />
                            {t('Not saved yet — use Re-sync below')}
                          </span>
                        )}
                      </div>

                      {!practicalBacked && scorePct >= 80 && (
                        <p className="mt-3 max-w-lg text-[11px] leading-relaxed text-[var(--text-muted)]">
                          {t('Diagnostic knowledge checks cap at Level 4/5. Complete a practical project or add verified work in Evidence to earn 5/5 Verified Proficient.')}
                        </p>
                      )}

                      {/* Impact Summary Card */}
                      <div className="mt-5 w-full max-w-xl rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-secondary)]/50 p-4 text-start space-y-2.5">
                        <div className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                          {t('Assessment Impact Summary')}
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
                          <div className="rounded-lg bg-[var(--surface-main)] border border-[var(--border-subtle)] p-2.5">
                            <div className="text-[10px] text-[var(--text-muted)]">{t('Skill Recorded')}</div>
                            <div className="font-bold text-[var(--text-primary)] mt-0.5">
                              {recordedSkillNames(selectedCategory).join(' · ')} ({computedLevel}/5)
                            </div>
                          </div>
                          <div className="rounded-lg bg-[var(--surface-main)] border border-[var(--border-subtle)] p-2.5">
                            <div className="text-[10px] text-[var(--text-muted)]">{t('Role Readiness')}</div>
                            <div className="font-bold font-mono text-[var(--text-primary)] mt-0.5">
                              {targetRole
                                ? `${afterPct}%${deltaPct > 0 ? ` (+${deltaPct}%)` : ''}`
                                : t('No target role')}
                            </div>
                          </div>
                          <div className="rounded-lg bg-[var(--surface-main)] border border-[var(--border-subtle)] p-2.5">
                            <div className="text-[10px] text-[var(--text-muted)]">{t('Portfolio Evidence')}</div>
                            <div className="font-bold text-[var(--color-success-strong)] mt-0.5">
                              {syncState === 'saved' ? t('Assessment Evidence Added') : t('Pending Save')}
                            </div>
                          </div>
                        </div>

                        {/* What the level does to the opportunities the
                            candidate is shown. The gap list is what the
                            matcher reads, so the honest sentence is about
                            the gap list — not a promise that new
                            opportunities appear. */}
                        <p
                          data-skill-check-matching={isRoleSkill ? 'role-skill' : 'other-skill'}
                          className="rounded-lg bg-[var(--surface-main)] border border-[var(--border-subtle)] p-2.5 text-[11px] leading-relaxed text-[var(--text-secondary)]"
                        >
                          {isRoleSkill
                            ? t('This level counts towards your {role} match: your skill gaps, and with them the opportunities matched to you, were recalculated from it.')
                                .replace('{role}', targetRole?.title ?? '')
                            : t('This skill is not one of your target role requirements, so your opportunity matches are unchanged.')}
                        </p>
                      </div>
                    </>
                  );
                })()}

                {/* Actions */}
                <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                  {/* The save, as a shape.
                      The save already happened on its own; this control
                      re-runs it when the first write failed or when the
                      candidate wants to be certain. It reports the state of
                      that write: a ring turning while it runs, a disc with a
                      tick once the profile really holds the result, and the
                      same disc in the danger colour when the write failed.
                      Nothing here is on a timer — every state is the one the
                      product is actually in. */}
                  <MorphingButton
                    state={primaryActionState}
                    variant="secondary"
                    label={t('Re-sync skill profile')}
                    loadingLabel={t('Saving to your skill profile…')}
                    successLabel={t('Saved to your skill profile')}
                    errorLabel={t('The assessment could not be saved')}
                    onClick={handleApplyToSkillProfile}
                  />

                  <button
                    type="button"
                    onClick={() => startAssessment(selectedCategory)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-2.5 text-xs font-semibold text-[var(--text-secondary)] transition-colors hover:border-[var(--color-border-strong)] hover:text-[var(--text-primary)]"
                  >
                    <RotateCcw className="h-4 w-4" />
                    <span>{t('Retake Assessment')}</span>
                  </button>

                  {onNavigate && (
                    <button
                      type="button"
                      onClick={() => onNavigate('learning')}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-2.5 text-xs font-semibold text-[var(--text-secondary)] transition-colors hover:border-[var(--color-border-strong)] hover:text-[var(--text-primary)]"
                    >
                      <BookOpen className="h-4 w-4" />
                      <span>{t('Browse Matched Courses')}</span>
                    </button>
                  )}
                </div>

                {/* What the save changed, so the candidate knows the check was
                    not just a score. */}
                {syncState === 'saved' && (
                  <p className="mt-4 text-xs text-[var(--text-muted)]">
                    {t(
                      'Your role readiness, the career blockers and your roadmap were recalculated from this result.',
                    )}
                  </p>
                )}
              </div>
            </StaggerItem>

            {/* The score, broken down by difficulty.
                The overall percentage is still the headline — but a candidate
                who scored 80% overall and 40% on the advanced band is told
                exactly that, instead of being congratulated for a number
                that hid the weak part. */}
            <StaggerItem
              className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6"
              data-assessment-difficulty-breakdown
            >
              <h4 className="text-sm font-bold text-[var(--text-primary)]">
                {t('Score by difficulty')}
              </h4>
              <p className="mt-1.5 text-[11px] leading-relaxed text-[var(--text-secondary)]">
                {t(ASSESSMENT_DIFFICULTY_RULE)}
              </p>

              {(() => {
                const rows = difficultyBreakdown(selectedCategory.questions, selectedAnswers);
                const weakest = weakestDifficulty(rows);
                return (
                  <div className="mt-4 space-y-3">
                    {rows.map((row) => {
                      const pct = difficultyPercentage(row);
                      return (
                        <div key={row.difficulty}>
                          <div className="flex items-center justify-between gap-3 text-xs">
                            <span className="font-semibold text-[var(--text-primary)]">
                              {t(QUESTION_DIFFICULTY_LABELS[row.difficulty])}
                            </span>
                            <span className="font-mono text-[var(--text-secondary)]">
                              {row.correct}/{row.total} · {pct}%
                            </span>
                          </div>
                          <div
                            className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-[var(--color-surface-secondary)]"
                            role="img"
                            aria-label={`${t(QUESTION_DIFFICULTY_LABELS[row.difficulty])}: ${row.correct} of ${row.total} correct, ${pct}%`}
                          >
                            <div
                              className="h-full rounded-full bg-[var(--color-primary)]"
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}

                    {weakest && weakest.total > 0 && difficultyPercentage(weakest) < 60 && (
                      <p className="rounded-lg bg-[var(--color-warning-surface)] p-2.5 text-[11px] leading-relaxed text-[var(--color-warning-strong)]">
                        {t(
                          'Your weakest band is {difficulty} ({percentage}%). It is the band to work on next.',
                        )
                          .replace('{difficulty}', t(QUESTION_DIFFICULTY_LABELS[weakest.difficulty]))
                          .replace('{percentage}', String(difficultyPercentage(weakest)))}
                      </p>
                    )}
                  </div>
                );
              })()}
            </StaggerItem>

            {/* Answer breakdown */}
            <StaggerItem className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6">
              <h4 className="text-sm font-bold text-[var(--text-primary)]">
                {t('Detailed Question Breakdown & Explanations')}
              </h4>
              <div className="mt-4 space-y-4">
                {selectedCategory.questions.map((q, idx) => {
                  const userAnswer = selectedAnswers[idx];
                  const isCorrect = userAnswer === q.correctIndex;
                  return (
                    <div
                      key={q.id}
                      className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-secondary)]/30 p-4 text-xs"
                    >
                      <div className="flex items-start gap-2.5">
                        {isCorrect ? (
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-success-strong)]" />
                        ) : (
                          <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-500" />
                        )}
                        <div className="space-y-1.5">
                          <p className="font-bold text-[var(--text-primary)]">
                            {idx + 1}. {q.prompt}
                          </p>
                          <span className="inline-flex items-center rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-[var(--text-muted)]">
                            {t(QUESTION_DIFFICULTY_LABELS[q.difficulty])}
                          </span>
                          <p className="text-[var(--text-secondary)]">
                            <span className="font-semibold">{t('Your answer')}:</span>{' '}
                            {userAnswer !== undefined ? q.options[userAnswer] : t('Not answered')}
                          </p>
                          {!isCorrect && (
                            <p className="text-[var(--color-success-strong)]">
                              <span className="font-semibold">{t('Correct answer')}:</span>{' '}
                              {q.options[q.correctIndex]}
                            </p>
                          )}
                          <div className="mt-2 rounded-lg bg-[var(--color-surface)] p-2.5 text-[11px] leading-relaxed text-[var(--text-secondary)] border border-[var(--color-border)]">
                            <span className="font-bold text-[var(--text-primary)]">
                              {t('Explanation')}:
                            </span>{' '}
                            {q.explanation}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </StaggerItem>
          </Stagger>
        )}
      </div>
    );
  }

  // Categories Selection view
  return (
    <div className="mx-auto max-w-7xl space-y-8 pb-12">
      {/* Header */}
      <div>
        <div className="text-xs font-bold uppercase tracking-wider text-[var(--color-primary-text)]">
          {t('Skill Validation')}
        </div>
        <h2 className="mt-2 text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
          {t('Diagnostic Knowledge Checks')}
        </h2>
        <p className="mt-2 max-w-2xl text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
          {t(
            'Calibrate your actual proficiency through practical, scenario-based questions. Your result is saved to your skill profile the moment you finish, and your readiness, blockers and roadmap are recalculated automatically.'
          )}
        </p>
      </div>

      {/* Honest Diagnostic Notice */}
      <div data-tour="assessment-results-summary" className="flex items-center gap-3 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 shadow-xs">
        <ShieldCheck className="h-5 w-5 shrink-0 text-[var(--color-primary-text)]" />
        <div className="text-xs leading-relaxed text-[var(--text-secondary)]">
          <strong className="text-[var(--text-primary)]">{t('Self-Assessment Standard')}:</strong>{' '}
          {t(
            'These are short diagnostic knowledge checks — five to eight questions, three to four minutes — not professional certifications. They place you on the 1-5 scale so your roadmap and readiness figures are measured against real evidence.'
          )}
        </div>
      </div>

      {/* Categories Grid */}
      {visibleCategories.length === 0 ? (
        <div data-tour="assessment-catalog" className="rounded-2xl border border-dashed border-[var(--color-border)] bg-[var(--color-surface)] p-6 text-sm text-[var(--text-secondary)]">
          {targetRole
            ? t('No role-specific checks are available for this target role yet.')
            : t('Choose a target role to see matching assessments.')}
        </div>
      ) : (
      <div data-tour="assessment-catalog" className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visibleCategories.map((cat) => {
          const Icon = ASSESSMENT_ICONS[cat.icon] ?? ShieldCheck;
          const attempt = pastAttempts.find((a) => a.categoryId === cat.id);
          // What the skill profile already holds for this skill. The badge on
          // the card is the same fact the Skills Center shows, read from the
          // same record, so a check cannot look passed on one screen and
          // unverified on another.
          const evidenceForSkill =
            recordedSkillNames(cat)
              .map((name) => skillEvidence[name.toLowerCase()])
              .find((record) => record != null) ?? skillEvidence[cat.skillName.toLowerCase()];
          const assessedLevel = evidenceForSkill?.assessedLevel ?? null;
          const assessedPassed =
            assessedLevel !== null && passedAssessment(evidenceForSkill?.assessmentScore ?? 0);
          // The visual that genuinely belongs to this check. A check that
          // names no visual of its own renders its own badge, so it never
          // wears a picture that belongs to another subject.
          const specificVisual = getSpecificIndustryVisual(
            'visual' in cat ? cat.visual : cat.skillName
          );

          return (
            <div
              key={cat.id}
              className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] shadow-xs transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:border-[var(--color-border-strong)] hover:shadow-md"
            >
              <div className="relative h-28 w-full overflow-hidden border-b border-[var(--color-border)]">
                {/* The card shows a picture of ITS OWN subject, or no picture
                    at all. The four cards used to wear the same generic
                    software-engineering photograph, which told the candidate
                    that Excel, Communication, English and SQL were the same
                    subject. */}
                {specificVisual ? (
                  <CareerImage
                    src={specificVisual.srcSm ?? specificVisual.src}
                    alt={specificVisual.altEn}
                    size="sm"
                    aspectRatio="16/9"
                    rounded="rounded-none"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  >
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
                    <div className="absolute top-2.5 end-2.5">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold shadow-xs ${
                          cat.level === 'Advanced'
                            ? 'bg-purple-600 text-white'
                            : cat.level === 'Intermediate'
                            ? 'bg-blue-600 text-white'
                            : 'bg-emerald-600 text-white'
                        }`}
                      >
                        {cat.level}
                      </span>
                    </div>
                    <div className="absolute bottom-2.5 start-3 flex items-center gap-2 text-white">
                      <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-black/60 text-[var(--color-primary-text)] backdrop-blur-xs">
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className="text-xs font-bold drop-shadow-sm">{cat.skillName}</span>
                    </div>
                  </CareerImage>
                ) : (
                  <div className="flex h-full w-full items-center justify-center gap-3 bg-gradient-to-br from-[var(--accent-primary)]/20 via-[var(--color-surface-secondary)] to-[var(--accent-secondary)]/15">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--surface-main)] text-[var(--color-primary-text)] shadow-xs">
                      <Icon className="h-6 w-6" />
                    </span>
                    <div className="text-start">
                      <div className="text-sm font-bold text-[var(--text-primary)]">
                        {cat.skillName}
                      </div>
                      <div className="text-[10px] font-semibold uppercase tracking-wide text-[var(--text-muted)]">
                        {cat.level}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <h3 className="text-base font-bold text-[var(--text-primary)]">
                    {cat.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {cat.description}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[var(--text-muted)]">
                    <span className="flex items-center gap-1 font-mono">
                      <Clock className="h-3.5 w-3.5" />
                      {cat.timeMinutes} {t('mins')}
                    </span>
                    <span>
                      {cat.questions.length} {t('questions')}
                    </span>
                    {assessedLevel !== null && (
                      <span
                        data-skill-check-card-badge={assessedPassed ? 'verified' : 'checked'}
                        className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold ${
                          assessedPassed
                            ? 'bg-[var(--color-success-surface)] text-[var(--color-success-strong)]'
                            : 'bg-[var(--color-surface-secondary)] text-[var(--text-secondary)]'
                        }`}
                      >
                        <ShieldCheck className="h-3 w-3" />
                        {assessedPassed
                          ? t('Verified {level}').replace('{level}', t(levelNameFor(assessedLevel)))
                          : t('Checked — {level}').replace('{level}', t(levelNameFor(assessedLevel)))}
                      </span>
                    )}
                  </div>

                  {attempt && (
                    <div className="mt-3 flex items-center justify-between rounded-lg bg-[var(--color-surface-secondary)] px-3 py-1.5 text-xs">
                      <span className="text-[var(--text-secondary)]">{t('Last Score')}:</span>
                      <span className="font-mono font-bold text-[var(--color-primary-text)]">
                        {attempt.percentage}% (Lvl {attempt.proficiencyLevel})
                      </span>
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => startAssessment(cat)}
                  className="mt-5 flex w-full items-center justify-center gap-1.5 rounded-xl bg-[var(--color-primary)] py-2.5 text-xs font-semibold text-[var(--color-on-primary)] shadow-xs transition-colors hover:bg-[var(--color-primary-hover)]"
                >
                  <span>{attempt ? t('Retake Test') : t('Start Assessment')}</span>
                  <ChevronRight className="h-3.5 w-3.5 rtl:rotate-180" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
      )}

      {/* Past attempts history */}
      {pastAttempts.length > 0 && (
        <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6">
          <div className="flex items-center gap-2 border-b border-[var(--color-border)] pb-3">
            <History className="h-4 w-4 text-[var(--color-primary-text)]" />
            <h3 className="text-sm font-bold text-[var(--text-primary)]">
              {t('Recent Assessment Attempts')}
            </h3>
          </div>

          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-start text-xs">
              <thead>
                <tr className="border-b border-[var(--color-border)] text-start text-[var(--text-muted)]">
                  <th className="pb-2 font-semibold">{t('Category')}</th>
                  <th className="pb-2 font-semibold">{t('Date')}</th>
                  <th className="pb-2 font-semibold">{t('Score')}</th>
                  <th className="pb-2 font-semibold">{t('Level')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--color-border)]">
                {pastAttempts.map((att) => (
                  <tr key={att.id} className="text-[var(--text-secondary)]">
                    <td className="py-2.5 font-bold text-[var(--text-primary)]">
                      {att.categoryTitle}
                    </td>
                    <td className="py-2.5">
                      {formatDate(att.date)}
                    </td>
                    <td className="py-2.5 font-mono font-semibold text-[var(--color-primary-text)]">
                      <span dir="ltr">
                        {att.score} / {att.total} ({att.percentage}%)
                      </span>
                    </td>
                    <td className="py-2.5">
                      <span className="rounded bg-[var(--color-surface-secondary)] px-2 py-0.5 text-[10px] font-bold text-[var(--text-primary)]">
                        Lvl {att.proficiencyLevel}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default SkillAssessmentView;
