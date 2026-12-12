/**
 * The quick tour: two lines about the screen you are standing on.
 *
 * It is a ring around one element and a small card beside it. The card is
 * placed above or below the ring, never on top of it, and the ring is painted
 * with a single box-shadow that dims the page without taking a single click:
 * everything underneath stays usable, so a tour can never block the action it
 * is describing. One tap moves to the next line, the last tap ends it, and
 * "تخطي" ends the whole tour for that screen. It is remembered on the server,
 * so it does not come back on the next visit or on another device.
 *
 * It waits for the five-card intro. A new candidate meets one thing at a time:
 * the intro first, and a screen tour only once the intro has been dealt with.
 */

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useCareer } from '../../context/CareerContext';
import { dismissGuide, fetchDismissedGuides } from '../../lib/personalizationApi';
import { CARD_WIDTH, placeCard, SCREEN_TOURS } from '../../../shared/screenTours.ts';
import { FIRST_RUN_GUIDE_KEY, FIRST_RUN_GUIDE_STORAGE_KEY } from '../../../shared/firstRunGuide.ts';

interface Rect {
  top: number;
  left: number;
  width: number;
  height: number;
}

export const ScreenTour: React.FC<{
  steps: { target: string; title: string; line: string }[];
  onFinish: () => void;
}> = ({ steps, onFinish }) => {
  const { t, settings } = useCareer();
  const [index, setIndex] = useState(0);
  const [ring, setRing] = useState<Rect | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [cardHeight, setCardHeight] = useState(150);
  const step = steps[Math.min(index, steps.length - 1)];

  const measure = useCallback(() => {
    const element = document.querySelector(step.target);
    // The thing being explained is brought into view first: on a phone the
    // dashboard's next step sits well below the fold, and a ring around
    // something off-screen explains nothing.
    try {
      element?.scrollIntoView({ block: 'center', inline: 'nearest' });
    } catch {
      // A browser that refuses the scroll still gets the card.
    }
    const box = element?.getBoundingClientRect();
    if (!element || !box || box.width < 8 || box.height < 8) {
      // A step whose element is not on this screen is skipped rather than
      // shown in the wrong place: an empty account renders a shorter
      // dashboard, and a tour that points at nothing is worse than a shorter
      // tour. The last step missing means this screen has nothing to say, and
      // the tour stays quiet without being marked as seen.
      setRing(null);
      // Move on only to a step that is genuinely on this screen right now.
      // Advancing on the first miss was how the tour lost a dashboard that
      // was still drawing its skeletons: it skipped to a block that a brand
      // new account does not have, and then had nowhere left to go.
      const later = steps.findIndex(
        (entry, position) => position > index && document.querySelector(entry.target)
      );
      if (later > -1) setIndex(later);
      return;
    }
    setRing({ top: box.top, left: box.left, width: box.width, height: box.height });
  }, [step.target, index, steps.length]);

  // A screen that is still loading its data has no target yet. The tour waits
  // for it instead of giving up on the first look: the dashboard draws its
  // skeleton first and its cards a moment later, and a tour that ran at the
  // first frame would find nothing and stay silent for good.
  useEffect(() => {
    let attempts = 0;
    const tick = () => {
      attempts += 1;
      measure();
      if (attempts < 12) timer = window.setTimeout(tick, 400);
    };
    let timer = window.setTimeout(tick, 260);
    window.addEventListener('resize', measure);
    window.addEventListener('scroll', measure, true);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('resize', measure);
      window.removeEventListener('scroll', measure, true);
    };
  }, [measure, index]);

  useEffect(() => {
    if (cardRef.current) setCardHeight(cardRef.current.offsetHeight);
  }, [index, ring]);

  if (!ring) return null;

  const placement = placeCard(ring, cardHeight, {
    width: window.innerWidth,
    height: window.innerHeight,
  });
  const isLast = index >= steps.length - 1;

  return (
    <div className="pointer-events-none fixed inset-0 z-[124]" aria-live="polite">
      {/* The ring is the dimming: one shadow, no backdrop, nothing that eats
          a click. */}
      <div
        className="absolute rounded-xl ring-2 ring-[var(--color-primary)] transition-all duration-200"
        style={{
          top: ring.top - 6,
          left: ring.left - 6,
          width: ring.width + 12,
          height: ring.height + 12,
          boxShadow: '0 0 0 9999px rgba(8, 11, 18, 0.55)',
        }}
        aria-hidden="true"
      />
      <div
        ref={cardRef}
        role="status"
        className="pointer-events-auto absolute rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-main)] p-4 text-start shadow-2xl"
        style={{ top: placement.top, left: placement.left, width: CARD_WIDTH }}
        data-testid="screen-tour"
      >
        <div className="flex items-start justify-between gap-2">
          <p className="text-sm font-semibold text-[var(--text-primary)]">{t(step.title)}</p>
          <button
            type="button"
            onClick={onFinish}
            className="-mt-1 shrink-0 rounded-md px-1.5 py-0.5 text-[11px] font-medium text-[var(--text-muted)] hover:text-[var(--text-primary)]"
          >
            {t('Skip')}
          </button>
        </div>
        <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">{t(step.line)}</p>
        <div className="mt-3 flex items-center justify-between gap-2">
          <span className="flex items-center gap-1">
            {steps.map((entry, position) => (
              <span
                key={entry.title}
                className={`h-1.5 rounded-full transition-all ${
                  position === index
                    ? 'w-4 bg-[var(--color-primary)]'
                    : 'w-1.5 bg-[var(--color-border-strong)]'
                }`}
              />
            ))}
          </span>
          <button
            type="button"
            onClick={() => (isLast ? onFinish() : setIndex(index + 1))}
            className="rounded-lg bg-[var(--color-primary)] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[var(--color-primary-hover)]"
          >
            {isLast ? t('Got it') : t('Next')}
          </button>
        </div>
        {/* The language decides the reading direction of the numbers only;
            the card itself inherits the page. */}
        <span className="sr-only">{settings.language === 'ar' ? 'عرض' : 'Showing'}</span>
      </div>
    </div>
  );
};

/**
 * Decides whether this screen's tour should run.
 *
 * Two gates, in order: the five-card intro must have been dealt with, and this
 * screen's own tour must not have been dismissed. The intro check reads the
 * same two places the intro writes: the server's guide row and the local
 * mirror, so a candidate who skipped the intro on this browser is not shown a
 * screen tour behind it.
 */
export const ScreenTourHost: React.FC<{ currentView: string; suppressed?: boolean }> = ({
  currentView,
  suppressed = false,
}) => {
  const [dismissed, setDismissed] = useState<string[] | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetchDismissedGuides()
      .then((keys) => {
        if (!cancelled) setDismissed(keys);
      })
      .catch(() => {
        if (!cancelled) setDismissed([]);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const introDone = (() => {
    if (dismissed?.includes(FIRST_RUN_GUIDE_KEY)) return true;
    try {
      return window.localStorage.getItem(FIRST_RUN_GUIDE_STORAGE_KEY) === '1';
    } catch {
      return false;
    }
  })();

  const tour = SCREEN_TOURS.find((entry) => entry.view === currentView);
  if (suppressed || !dismissed || !introDone || !tour) return null;
  if (dismissed.includes(tour.key)) return null;

  return (
    <ScreenTour
      key={tour.key}
      steps={tour.steps}
      onFinish={() => {
        setDismissed((current) => [...(current ?? []), tour.key]);
        void dismissGuide(tour.key).catch(() => {});
      }}
    />
  );
};

export default ScreenTour;
