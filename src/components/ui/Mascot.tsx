import React from 'react';

import {
  AUTH_POSES,
  MASCOT_POSES,
  MASCOT_WIDTHS,
  SCREEN_POSES,
  STEP_POSES,
  mascotSrc,
  mascotSrcSet,
  publicPagePose,
  type MascotPose,
} from '../../../shared/mascot.ts';

/**
 * The Aionvia mascot.
 *
 * The character is Ahmed's own cartoon, drawn as a set of poses. It appears
 * once on every screen: on the first-run welcome and the genuinely empty
 * areas at its most conversational, and on every working screen as a small
 * accent in the top bar, beside the name of the page. It never sits behind
 * text, never stands next to a form, never comes between a button and what
 * pressing it produces, and never appears twice on one screen, because a
 * character used everywhere without a rule stops being a character and
 * becomes wallpaper.
 *
 * The pose data lives in `shared/mascot.ts`, because the server-rendered
 * public pages describe the same poses and must not drift from the
 * application. This file is the browser's half: the components that draw it.
 *
 * The artwork is served from `public/mascot`, not imported, so a page that
 * does not draw the mascot does not fetch it: the files are static assets the
 * browser only requests when an `<img>` actually points at one. Each pose is
 * shipped at two widths (128 and 192) and the browser picks the one its
 * display needs.
 *
 * Every pose carries its own alt text. The pose is the information — "arms
 * crossed" and "thumbs up" say different things — so a screen reader is told
 * which one is on the page rather than being read a decorative silence.
 */

export { MASCOT_POSES, MASCOT_WIDTHS, SCREEN_POSES, STEP_POSES, AUTH_POSES, mascotSrc, mascotSrcSet };
export type { MascotPose };

interface MascotProps {
  pose: MascotPose;
  /** The width the character is drawn at, in CSS pixels. */
  size?: number;
  /** Load with the page rather than lazily. For the first screen a person sees. */
  eager?: boolean;
  className?: string;
}

/**
 * One pose, drawn at a fixed size.
 *
 * The width and height are attributes as well as styles, so the layout does
 * not shift when the file arrives.
 */
export const Mascot: React.FC<MascotProps> = ({
  pose,
  size = 112,
  eager = false,
  className = '',
}) => (
  <img
    src={mascotSrc(pose, 128)}
    srcSet={mascotSrcSet(pose)}
    sizes={`${size}px`}
    width={size}
    height={size}
    alt={MASCOT_POSES[pose].alt}
    loading={eager ? 'eager' : 'lazy'}
    decoding="async"
    className={`select-none ${className}`}
    draggable={false}
  />
);

interface MascotNoteProps extends MascotProps {
  /** The one line the character says in this moment. */
  line: string;
  /** Centre the character and its line, or leave them ranged to the start. */
  align?: 'start' | 'center';
}

/**
 * The character with the one line it says.
 *
 * The line sits in a soft accent bubble so it reads as the character talking
 * rather than as a second paragraph of interface copy. It is a single short
 * sentence by design: the surrounding screen already explains itself, and a
 * mascot that repeats the explanation is noise.
 */
export const MascotNote: React.FC<MascotNoteProps> = ({
  line,
  align = 'start',
  size = 112,
  className = '',
  ...mascot
}) => (
  <div
    className={`flex items-end gap-3 ${
      align === 'center' ? 'justify-center' : ''
    } ${className}`}
  >
    <Mascot {...mascot} size={size} className="shrink-0" />
    <p className="max-w-[16rem] rounded-2xl bg-[var(--color-accent-surface)] px-3.5 py-2 text-xs leading-relaxed text-[var(--text-primary)]">
      {line}
    </p>
  </div>
);

interface ScreenMascotProps {
  /** The view the shell is showing. The pose comes from `SCREEN_POSES`. */
  view: string;
  /** The width of the drawing, in CSS pixels. */
  size?: number;
  className?: string;
}

/**
 * The one appearance on a working screen.
 *
 * It lives in the top bar, beside the name of the page, at 26px: present on
 * every screen and never in the way of one. The container is a small accent
 * square rather than the character alone, so the drawing reads as a deliberate
 * mark in the bar instead of a stray image, and it holds no control, no field
 * and no link — the character is never something to click and never something
 * that sits between a control and its result.
 *
 * A view the map does not know still gets the character, in its neutral
 * greeting pose: the test covers every view in the router, so this fallback is
 * for a view added in the same commit that forgot the map, and a generic pose
 * is better than a screen without one.
 */
export const ScreenMascot: React.FC<ScreenMascotProps> = ({
  view,
  size = 26,
  className = '',
}) => {
  const pose = SCREEN_POSES[view] ?? 'cheer';
  return (
    <span
      data-mascot="screen"
      data-mascot-view={view}
      data-mascot-pose={pose}
      className={`inline-flex shrink-0 items-center justify-center rounded-lg bg-[var(--color-accent-surface)] p-0.5 ${className}`}
    >
      <Mascot pose={pose} size={size} />
    </span>
  );
};

export { publicPagePose };

export default Mascot;
