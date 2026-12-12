import React, { useCallback, useEffect, useState } from 'react';

import {
  MASCOT_POSES,
  SCREEN_POSES,
  SPACE_MASCOT_CELL,
  mascotSrc,
  mascotSrcSet,
  spaceMascotMetrics,
} from '../../../shared/mascot.ts';
import { largestFreeRect } from '../../lib/emptySpace';

/**
 * The character's second appearance: the one that stands in empty space.
 *
 * A screen already carries the small accent beside the name of the page. This
 * is the other half of the same idea: on a page that is mostly empty, the
 * character can stand in the empty part at a size that reads as a presence.
 * It is not decoration added by hand to each view, because a hand-placed
 * character goes wrong the moment the content around it grows. It is measured
 * on the page that actually rendered:
 *
 *   1. sample the visible part of the page on a grid of cells;
 *   2. mark a cell taken when it holds anything readable, pressable,
 *      illustrative or layered (text, a control, an image, a shadow, a
 *      background image);
 *   3. take the largest rectangle of free cells;
 *   4. refuse it unless it can hold the drawing with air on every side;
 *   5. stand the character at the trailing bottom corner of that rectangle.
 *
 * Consequences worth keeping:
 *
 *   - the character is absolutely positioned, so it never pushes the layout;
 *   - it is inert (`pointer-events-none`), so it can never take a click or sit
 *     between a control and its result;
 *   - it is not drawn on a page that is still arriving, or with a dialog over
 *     it, because a skeleton and an empty page look the same to a sampler;
 *   - a page that fills up simply stops qualifying, so no screen can end up
 *     with the character sitting on content.
 */

/** The elements that are content rather than surface. */
const CONTENT_TAGS = new Set([
  'a',
  'button',
  'input',
  'select',
  'textarea',
  'label',
  'img',
  'svg',
  'canvas',
  'video',
  'iframe',
  'h1',
  'h2',
  'h3',
  'h4',
  'h5',
  'h6',
  'p',
  'li',
  'table',
  'ul',
  'ol',
  'blockquote',
  'code',
  'pre',
]);

/**
 * Whether the point under a sample belongs to something the person can read,
 * press or see. The walk stops at the page itself: the page's own surface is
 * exactly the space the character is allowed to stand on.
 */
function holdsContent(start: Element | null, page: Element): boolean {
  let node: Element | null = start;
  while (node && node !== page && node !== document.body && node !== document.documentElement) {
    if (CONTENT_TAGS.has(node.tagName.toLowerCase())) return true;
    if (node.getAttribute('role') === 'button') return true;
    if (
      node.hasAttribute('onclick') ||
      node.hasAttribute('tabindex') ||
      node.hasAttribute('contenteditable')
    ) {
      return true;
    }
    // The character itself is not content: it is what is being measured for.
    if (node.getAttribute('data-mascot-space') === '1') {
      node = node.parentElement;
      continue;
    }
    for (const child of Array.from(node.childNodes)) {
      if (child.nodeType === Node.TEXT_NODE && (child.textContent ?? '').trim().length > 0) {
        return true;
      }
    }
    const style = window.getComputedStyle(node);
    if (style.backgroundImage !== 'none') return true;
    if (style.boxShadow !== 'none') return true;
    node = node.parentElement;
  }
  return false;
}

/** How far from the drawing a control has to stay, in CSS pixels. */
const CONTROL_CLEARANCE = 16;

/** Whether the element under a point is something a person can press. */
function isControl(element: Element | null): boolean {
  if (!element) return false;
  return Boolean(
    element.closest(
      'a, button, input, select, textarea, label, summary, [role="button"], [role="link"], [role="tab"], [role="menuitem"], [onclick]'
    )
  );
}

/**
 * Whether a control sits within reach of where the drawing would stand.
 *
 * The empty region is the largest one, so something always borders it: the
 * question is only how close. A character a few pixels from a button reads as
 * part of the button, so the ring around the drawing is checked before it is
 * drawn, and a region that cannot keep its distance is refused.
 */
function controlWithinReach(
  box: { left: number; top: number; right: number; bottom: number },
  clearance: number
): boolean {
  const step = 12;
  const points: [number, number][] = [];
  for (let x = box.left - clearance; x <= box.right + clearance; x += step) {
    points.push([x, box.top - clearance], [x, box.bottom + clearance]);
  }
  for (let y = box.top - clearance; y <= box.bottom + clearance; y += step) {
    points.push([box.left - clearance, y], [box.right + clearance, y]);
  }
  return points.some(([x, y]) => {
    if (x < 0 || y < 0 || x >= window.innerWidth || y >= window.innerHeight) return false;
    return isControl(document.elementFromPoint(x, y));
  });
}

interface Placement {
  /** Distance from the top of the page to the top of the drawing. */
  top: number;
  /** Distance from the page's left edge, when the drawing stands there. */
  left: number | null;
  /** Distance from the page's right edge, when the drawing stands there. */
  right: number | null;
  /** The width the drawing is given on this screen. */
  size: number;
}

interface SpaceMascotProps {
  /** The view the shell is showing. The pose comes from `SCREEN_POSES`. */
  view: string;
}

/**
 * The character in the empty part of the page, or nothing at all.
 *
 * Nothing is the common answer: most screens are full, and a screen that is
 * full keeps its single accent in the top bar.
 */
export const SpaceMascot: React.FC<SpaceMascotProps> = ({ view }) => {
  const [placement, setPlacement] = useState<Placement | null>(null);
  const pose = SCREEN_POSES[view] ?? 'cheer';

  const measure = useCallback(() => {
    const page = document.getElementById('main-content');
    if (!page) {
      setPlacement(null);
      return;
    }

    // A page that is still arriving, or one with a dialog over it, is not
    // empty space: it is a page in the middle of something.
    const busy = page.querySelector('[aria-busy="true"], [role="status"], .animate-pulse');
    const dialog = document.querySelector('[role="dialog"], [aria-modal="true"]');
    if (busy || dialog) {
      setPlacement(null);
      return;
    }

    const bounds = page.getBoundingClientRect();
    const left = Math.max(0, bounds.left);
    const right = Math.min(window.innerWidth, bounds.right);
    const top = Math.max(0, bounds.top);
    const bottom = Math.min(window.innerHeight, bounds.bottom);
    const cols = Math.floor((right - left) / SPACE_MASCOT_CELL);
    const rows = Math.floor((bottom - top) / SPACE_MASCOT_CELL);
    if (cols < 2 || rows < 2) {
      setPlacement(null);
      return;
    }

    const free: boolean[][] = [];
    for (let row = 0; row < rows; row += 1) {
      const line: boolean[] = [];
      for (let col = 0; col < cols; col += 1) {
        const x = left + col * SPACE_MASCOT_CELL + SPACE_MASCOT_CELL / 2;
        const y = top + row * SPACE_MASCOT_CELL + SPACE_MASCOT_CELL / 2;
        const element = document.elementFromPoint(x, y);
        line.push(Boolean(element) && !holdsContent(element, page));
      }
      free.push(line);
    }

    const { size, inset, minRegion: minimum } = spaceMascotMetrics(window.innerWidth);
    const region = largestFreeRect(free);
    if (
      !region ||
      region.cols * SPACE_MASCOT_CELL < minimum ||
      region.rows * SPACE_MASCOT_CELL < minimum
    ) {
      setPlacement(null);
      return;
    }

    const regionLeft = left + region.col * SPACE_MASCOT_CELL;
    const regionRight = left + (region.col + region.cols) * SPACE_MASCOT_CELL;
    const regionTop = top + region.row * SPACE_MASCOT_CELL;
    const regionBottom = top + (region.row + region.rows) * SPACE_MASCOT_CELL;

    // The character stands in a corner of the region, and the corner it tries
    // first is the trailing bottom one, where a reader's eye already rests.
    // A control within reach of that corner moves it to another corner of the
    // same measured space rather than losing the appearance entirely.
    const rtl = window.getComputedStyle(page).direction === 'rtl';
    const corners: { boxTop: number; atStart: boolean }[] = [
      { boxTop: regionBottom - inset - size, atStart: false },
      { boxTop: regionTop + inset, atStart: false },
      { boxTop: regionBottom - inset - size, atStart: true },
      { boxTop: regionTop + inset, atStart: true },
    ];
    for (const corner of corners) {
      // "Start" and "end" follow the page's direction: in Arabic the start is
      // the right edge, so the trailing corner is the left one.
      const fromLeft = corner.atStart !== rtl;
      const boxLeft = fromLeft ? regionLeft + inset : regionRight - inset - size;
      const box = {
        left: boxLeft,
        right: boxLeft + size,
        top: corner.boxTop,
        bottom: corner.boxTop + size,
      };
      if (controlWithinReach(box, CONTROL_CLEARANCE)) continue;
      setPlacement({
        top: Math.round(corner.boxTop - bounds.top),
        left: fromLeft ? Math.round(boxLeft - bounds.left) : null,
        right: fromLeft ? null : Math.round(bounds.right - box.right),
        size,
      });
      return;
    }
    setPlacement(null);
  }, []);

  useEffect(() => {
    setPlacement(null);

    // The page settles in stages: the first paint, the data, the images. The
    // measurement follows it for a few seconds and then stops, so a page with
    // a clock on it is not measured on every tick.
    let settleTimer = 0;
    const settle = [320, 1400, 2800].map((delay) => window.setTimeout(measure, delay));

    let observer: MutationObserver | null = null;
    const page = document.getElementById('main-content');
    if (page && typeof MutationObserver !== 'undefined') {
      let scheduled = 0;
      observer = new MutationObserver(() => {
        window.clearTimeout(scheduled);
        scheduled = window.setTimeout(measure, 400);
      });
      observer.observe(page, { childList: true, subtree: true });
      settleTimer = window.setTimeout(() => {
        observer?.disconnect();
        observer = null;
      }, 6000);
    }

    let resizeTimer = 0;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(measure, 200);
    };
    window.addEventListener('resize', onResize);

    return () => {
      settle.forEach((timer) => window.clearTimeout(timer));
      window.clearTimeout(settleTimer);
      window.clearTimeout(resizeTimer);
      observer?.disconnect();
      window.removeEventListener('resize', onResize);
    };
  }, [measure, view]);

  if (!placement) return null;

  return (
    <div
      aria-hidden="true"
      data-mascot="space"
      data-mascot-space="1"
      data-mascot-view={view}
      data-mascot-pose={pose}
      className="pointer-events-none absolute z-0 select-none opacity-90"
      style={{
        top: `${placement.top}px`,
        left: placement.left === null ? undefined : `${placement.left}px`,
        right: placement.right === null ? undefined : `${placement.right}px`,
        width: `${placement.size}px`,
        height: `${placement.size}px`,
      }}
    >
      <img
        src={mascotSrc(pose, 192)}
        srcSet={mascotSrcSet(pose)}
        sizes={`${placement.size}px`}
        width={placement.size}
        height={placement.size}
        alt={MASCOT_POSES[pose].alt}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-contain"
        draggable={false}
      />
    </div>
  );
};

export default SpaceMascot;
