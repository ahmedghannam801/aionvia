import React from 'react';

/**
 * The Aionvia mascot.
 *
 * The character is Ahmed's own cartoon, drawn as a set of poses. It appears in
 * the moments where a person has nothing to look at yet — the first-run
 * welcome, an area that is genuinely empty, a search that matched nothing and
 * the not-found page — and nowhere else. It never sits behind text, never
 * stands next to a form and never appears twice on one screen, because a
 * character used everywhere stops being a character and becomes wallpaper.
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

export type MascotPose =
  | 'cheer'
  | 'laugh'
  | 'thinking'
  | 'reading'
  | 'running'
  | 'celebrate'
  | 'thumbs-up'
  | 'laptop'
  | 'arms-crossed'
  | 'sad'
  | 'yawn'
  | 'clap'
  | 'sitting'
  | 'drink'
  | 'facepalm'
  | 'jump';

interface PoseArt {
  /** The file name stem in `public/mascot`, without the width or extension. */
  file: string;
  /** What the pose shows, for a screen reader. */
  alt: string;
}

/** Every pose, with the alt text that describes it. */
export const MASCOT_POSES: Record<MascotPose, PoseArt> = {
  cheer: {
    file: 'cheer',
    alt: "Aionvia's cartoon character with one arm raised in a cheer",
  },
  laugh: {
    file: 'laugh',
    alt: "Aionvia's cartoon character laughing with his arms folded",
  },
  thinking: {
    file: 'thinking',
    alt: "Aionvia's cartoon character with a hand on his chin, thinking",
  },
  reading: {
    file: 'reading',
    alt: "Aionvia's cartoon character holding an open document",
  },
  running: {
    file: 'running',
    alt: "Aionvia's cartoon character running",
  },
  celebrate: {
    file: 'celebrate',
    alt: "Aionvia's cartoon character celebrating with both arms up",
  },
  'thumbs-up': {
    file: 'thumbs-up',
    alt: "Aionvia's cartoon character giving a thumbs up",
  },
  laptop: {
    file: 'laptop',
    alt: "Aionvia's cartoon character sitting with a laptop",
  },
  'arms-crossed': {
    file: 'arms-crossed',
    alt: "Aionvia's cartoon character standing with his arms crossed",
  },
  sad: {
    file: 'sad',
    alt: "Aionvia's cartoon character looking downcast",
  },
  yawn: {
    file: 'yawn',
    alt: "Aionvia's cartoon character yawning behind his hand",
  },
  clap: {
    file: 'clap',
    alt: "Aionvia's cartoon character clapping",
  },
  sitting: {
    file: 'sitting',
    alt: "Aionvia's cartoon character sitting on the floor",
  },
  drink: {
    file: 'drink',
    alt: "Aionvia's cartoon character drinking from a cup",
  },
  facepalm: {
    file: 'facepalm',
    alt: "Aionvia's cartoon character with a hand over his face",
  },
  jump: {
    file: 'jump',
    alt: "Aionvia's cartoon character jumping with one fist up",
  },
};

/** The widths the artwork is published at. */
export const MASCOT_WIDTHS = [128, 192] as const;

/** The address of one pose at one width. */
export function mascotSrc(pose: MascotPose, width: number): string {
  return `/mascot/${MASCOT_POSES[pose].file}-${width}.png`;
}

/** The `srcset` that lets the browser choose a width for the display. */
export function mascotSrcSet(pose: MascotPose): string {
  return MASCOT_WIDTHS.map((width) => `${mascotSrc(pose, width)} ${width}w`).join(', ');
}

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

export default Mascot;
