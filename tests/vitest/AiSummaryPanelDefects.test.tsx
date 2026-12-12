/**
 * The three defects reported together, pinned.
 *
 * 1. The AI summary panel on Profile showed English buttons and a sentence
 *    with empty brackets inside the Arabic interface.
 * 2. The AI processing modal stayed open after the job finished, blocking the
 *    page the result had just been written to.
 * 3. One of its sentences had no Arabic at all, so it rendered as English
 *    inside a right-to-left paragraph and the full stop jumped to the wrong
 *    end of the line.
 */

import { act, render } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import React from 'react';

import { aiButtonLabel } from '../../src/lib/aiTokenCosts';
import { translate } from '../../src/translations/sourceStrings';
import { AIProcessingModal } from '../../src/components/ai/AIProcessingModal';

const mocks = vi.hoisted(() => ({
  career: { t: (value: string) => (value === 'Generate New Draft' ? 'توليد مسودة جديدة' : value) },
}));

vi.mock('../../src/context/CareerContext', () => ({ useCareer: () => mocks.career }));
vi.mock('../../src/lib/overlay', () => ({
  useDismissOnEscape: () => undefined,
  useFocusTrap: () => undefined,
  useScrollLock: () => undefined,
}));

describe('a button that carries a cost', () => {
  it('translates its own label before appending the cost', () => {
    const label = aiButtonLabel('Generate New Draft', 'ai_assist_inline', mocks.career.t);
    expect(label).toBe('توليد مسودة جديدة');
  });
});

describe('the AI processing modal', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('gets out of the way once the result is ready', () => {
    const onClose = vi.fn();
    render(
      <AIProcessingModal
        open
        status="success"
        title="Analysing job requirements"
        stage="…"
        message="The requirements and match report are ready."
        onCancel={() => undefined}
        onClose={onClose}
      />
    );

    expect(onClose).not.toHaveBeenCalled();
    act(() => {
      vi.advanceTimersByTime(2000);
    });
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('stays put while the work is still running', () => {
    const onClose = vi.fn();
    render(
      <AIProcessingModal
        open
        status="processing"
        title="Analysing job requirements"
        stage="Reading the job description…"
        onCancel={() => undefined}
        onClose={onClose}
      />
    );
    act(() => {
      vi.advanceTimersByTime(5000);
    });
    expect(onClose).not.toHaveBeenCalled();
  });
});

describe('the sentences that were still English', () => {
  const arabic = (text: string) => translate(text, 'ar');

  it('the match report sentence is Arabic, so it reads right to left', () => {
    expect(arabic('The requirements and match report are ready.')).not.toBe(
      'The requirements and match report are ready.'
    );
  });

  it('the other results of a finished job are Arabic too', () => {
    for (const sentence of [
      'Your tailored CV draft is ready to review.',
      'Your cover letter draft is ready to edit.',
      'Analysing job requirements',
      'Creating a tailored CV',
      'Writing your cover letter',
    ]) {
      expect(arabic(sentence)).not.toBe(sentence);
    }
  });

  it('the summary paragraph is Arabic and names the role', () => {
    const template =
      'Gemini analyzes your career target ({role}), experience entries, and assessed skills to synthesize an authentic executive summary. You review and approve before saving.';
    const translated = arabic(template);
    expect(translated).not.toBe(template);
    expect(translated).toContain('{role}');
  });

  it('the summary panel buttons are Arabic', () => {
    for (const label of ['Generate New Draft', 'Approve & Save Summary', 'Generating...']) {
      expect(arabic(label)).not.toBe(label);
    }
  });
});
