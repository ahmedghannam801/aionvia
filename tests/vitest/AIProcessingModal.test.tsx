import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { AIProcessingModal } from '../../src/components/ai/AIProcessingModal';

/**
 * A finished analysis has to leave the candidate a way forward. On CV Studio
 * step 4 the modal kept the workspace blocked after it had finished: the only
 * control was a small X, so "Write my CV for this job" did nothing when it was
 * clicked (audit ISS-34).
 */
vi.mock('../../src/context/CareerContext', () => ({
  useCareer: () => ({ t: (value: string) => value }),
}));
vi.mock('../../src/lib/overlay', () => ({
  useDismissOnEscape: vi.fn(),
  useFocusTrap: vi.fn(),
  useScrollLock: vi.fn(),
}));

const baseProps = {
  open: true,
  title: 'Analysing job requirements',
  stage: 'Reading the job description…',
  onCancel: vi.fn(),
  onClose: vi.fn(),
};

describe('AI processing modal', () => {
  it('offers an explicit way to continue once the work has finished', () => {
    const onClose = vi.fn();
    render(
      <AIProcessingModal
        {...baseProps}
        status="success"
        message="The requirements and match report are ready."
        onClose={onClose}
      />
    );

    const done = screen.getByRole('button', { name: 'Done' });
    fireEvent.click(done);
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('does not offer it while the work is still running', () => {
    render(<AIProcessingModal {...baseProps} status="processing" />);
    expect(screen.queryByRole('button', { name: 'Done' })).toBeNull();
  });
});
