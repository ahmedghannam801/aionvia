/**
 * The first-run guide.
 *
 * A person who has just finished the setup flow lands on a working product
 * with twenty screens in it. The product used to answer that with a
 * forty-seven-step tour of chapters and spotlight rings: a manual, shown as a
 * modal, on the first minute of a first visit. It read like documentation
 * because it was documentation, and nobody reads documentation in their first
 * minute.
 *
 * So this is the replacement: five cards, one line each, and the character
 * doing the talking. It answers the only question a new account actually has,
 * which is "where do I start", and then it gets out of the way. It appears
 * once per account, it can be replayed from Settings, and the dismissal is
 * stored on the server so it does not come back on another device.
 *
 * The character is not decoration here: each card is something it says, in
 * the first person, in the same voice as the rest of its lines. That is why
 * the line sits in the bubble and the title above it is the plain summary: the
 * bubble is the character, the title is the product.
 *
 * The rules this follows:
 *   - five cards, never more: a sixth would be a chapter list again;
 *   - one short line per card, no second paragraph;
 *   - the card never asks a question it cannot answer or links to a screen it
 *     cannot open, so nothing here can fail;
 *   - the product is free and there is no counter, credit or quota wording
 *     anywhere in it.
 */

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Mascot } from '../ui/Mascot';
import {
  FIRST_RUN_CARDS,
  FIRST_RUN_GUIDE_KEY,
  FIRST_RUN_GUIDE_LABEL,
  FIRST_RUN_GUIDE_NEXT,
  FIRST_RUN_GUIDE_SKIP,
  FIRST_RUN_GUIDE_START,
  FIRST_RUN_GUIDE_STORAGE_KEY,
} from '../../../shared/firstRunGuide.ts';
import { useCareer } from '../../context/CareerContext';
import { dismissGuide, fetchDismissedGuides } from '../../lib/personalizationApi';

interface FirstRunGuideProps {
  open: boolean;
  /** Called when the guide is finished, skipped or dismissed. */
  onClose: () => void;
}

export const FirstRunGuide: React.FC<FirstRunGuideProps> = ({ open, onClose }) => {
  const { t, settings } = useCareer();
  const [index, setIndex] = useState(0);
  const primaryRef = useRef<HTMLButtonElement | null>(null);
  const cardCount = FIRST_RUN_CARDS.length;
  const card = FIRST_RUN_CARDS[Math.min(index, cardCount - 1)];
  const isLast = index >= cardCount - 1;
  const rtl = settings.language === 'ar';

  // Every opening starts at the first card: the guide is short, and resuming
  // in the middle of five cards would hide the one that says what the product
  // is for.
  useEffect(() => {
    if (open) setIndex(0);
  }, [open]);

  // The primary button takes focus, so the guide can be walked through with
  // Enter alone and a keyboard user is never left behind the dialog.
  useEffect(() => {
    if (!open) return;
    const timer = window.setTimeout(() => primaryRef.current?.focus(), 60);
    return () => window.clearTimeout(timer);
  }, [open, index]);

  const next = useCallback(() => {
    setIndex((current) => {
      if (current >= cardCount - 1) {
        onClose();
        return current;
      }
      return current + 1;
    });
  }, [cardCount, onClose]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[125] flex items-center justify-center bg-black/45 px-4 py-6 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="first-run-guide-title"
      aria-describedby="first-run-guide-line"
      data-testid="first-run-guide"
    >
      <div className="relative w-full max-w-[26rem] overflow-hidden rounded-[28px] border border-[var(--border-subtle)] bg-[var(--surface-main)] p-6 text-start shadow-2xl sm:p-7">
        {/* The way out, always in the same corner, never competing with the
            one action the card is asking for. */}
        <button
          type="button"
          onClick={onClose}
          className="absolute end-4 top-4 rounded-full px-2 py-1 text-xs font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)]"
        >
          {t(FIRST_RUN_GUIDE_SKIP)}
        </button>

        <div className="flex flex-col items-center text-center">
          <span
            className="mb-4 inline-flex h-[132px] w-[132px] items-center justify-center rounded-full bg-[var(--color-accent-surface)]"
            data-mascot="first-run"
            data-mascot-pose={card.pose}
          >
            <Mascot pose={card.pose} size={112} eager />
          </span>

          <p className="text-[11px] font-semibold tracking-wide text-[var(--color-primary-text)]">
            {t(FIRST_RUN_GUIDE_LABEL)}
          </p>
          <h2
            id="first-run-guide-title"
            className="mt-1 text-xl font-bold tracking-tight text-[var(--text-primary)]"
          >
            {t(card.title)}
          </h2>
          <p
            id="first-run-guide-line"
            className="mt-2 max-w-[20rem] text-sm leading-relaxed text-[var(--text-secondary)]"
          >
            {t(card.line)}
          </p>
        </div>

        {/* Where you are in five cards, in a row short enough to read at a
            glance. The count is in the accessible label rather than the
            screen: five dots already say it. */}
        <div
          className="mt-6 flex items-center justify-center gap-1.5"
          role="progressbar"
          aria-valuemin={1}
          aria-valuemax={cardCount}
          aria-valuenow={index + 1}
          aria-label={t(FIRST_RUN_GUIDE_LABEL)}
        >
          {FIRST_RUN_CARDS.map((entry, position) => (
            <span
              key={entry.title}
              className={`h-1.5 rounded-full transition-all ${
                position === index
                  ? 'w-6 bg-[var(--color-primary)]'
                  : 'w-1.5 bg-[var(--color-border-strong)]'
              }`}
            />
          ))}
        </div>

        <button
          ref={primaryRef}
          type="button"
          onClick={next}
          className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--color-primary)] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-primary-hover)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary-text)] focus-visible:ring-offset-2"
        >
          <span>{isLast ? t(FIRST_RUN_GUIDE_START) : t(FIRST_RUN_GUIDE_NEXT)}</span>
          {rtl ? (
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          ) : (
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      </div>
    </div>
  );
};

/**
 * Decides whether this account has seen the guide, and shows it if not.
 *
 * The decision is the server's, so the guide is shown once per account rather
 * than once per browser. The local flag is only a mirror: it stops the guide
 * from reappearing in the same browser when the server cannot be reached,
 * which is the one case where the server's answer is missing rather than
 * "not seen".
 */
export const FirstRunGuideHost: React.FC<{ onOpenChange?: (open: boolean) => void }> = ({
  onOpenChange,
}) => {
  const [open, setOpen] = useState(false);

  // The screen tours wait for this: one thing on screen at a time.
  useEffect(() => {
    onOpenChange?.(open);
  }, [open, onOpenChange]);

  useEffect(() => {
    let cancelled = false;

    const seenHere = () => {
      try {
        return window.localStorage.getItem(FIRST_RUN_GUIDE_STORAGE_KEY) === '1';
      } catch {
        return false;
      }
    };

    fetchDismissedGuides()
      .then((keys) => {
        if (cancelled) return;
        if (keys.includes(FIRST_RUN_GUIDE_KEY) || seenHere()) return;
        setOpen(true);
      })
      .catch(() => {
        // A failure here is not a reason to interrupt anyone: the guide is
        // offered again on the next visit, which is the same behaviour the
        // tour had.
      });

    // Settings and the account menu replay the guide through the same event
    // the old tour used, so neither of them needed a new mechanism.
    const replay = () => setOpen(true);
    window.addEventListener('careerdev4ai:open-guide', replay);
    return () => {
      cancelled = true;
      window.removeEventListener('careerdev4ai:open-guide', replay);
    };
  }, []);

  const close = useCallback(() => {
    setOpen(false);
    try {
      window.localStorage.setItem(FIRST_RUN_GUIDE_STORAGE_KEY, '1');
    } catch {
      // Storage can be refused; the server dismissal is the real record.
    }
    void dismissGuide(FIRST_RUN_GUIDE_KEY).catch(() => {
      // The guide has been closed either way. A failed write only means it is
      // offered once more.
    });
  }, []);

  return <FirstRunGuide open={open} onClose={close} />;
};

export default FirstRunGuide;
