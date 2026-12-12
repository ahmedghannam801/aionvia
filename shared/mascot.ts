/**
 * The character: the artwork, and where it appears.
 *
 * The platform has one character, Ahmed's own cartoon, drawn as a set of
 * poses. It is served from `public/mascot` at two widths, and both the
 * browser application and the server-rendered public pages point at the same
 * files. This module is the single source of truth for that list, for the
 * description of each pose and for which pose each screen carries, so a pose
 * can never be published on one side and missing from the other, and a screen
 * can never quietly lose its character.
 *
 * Why it lives in `shared/`: `server/seo` renders the public pages without a
 * browser, and it must describe a pose exactly the way the application does.
 * Importing the React component from there would drag React into the server's
 * HTML rendering, so the data sits here instead and both sides import it.
 *
 * The rules the placement follows, which `tests/mascot.test.ts` holds:
 *
 *   - one accent per screen, in the same place on every screen;
 *   - a second, larger appearance only where the rendered page was measured
 *     to have a genuinely empty region: never over content, never within
 *     reach of a control, never pushing the layout, and never two characters
 *     of the same size competing on one screen;
 *   - never on a page that is still loading, and never behind a dialog;
 *   - the pose follows the screen, and `sad` is only for a genuine failure.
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

/**
 * The second appearance, in space the page was measured to have free.
 *
 * The accent in the top bar is 26px: a mark. This one is the character
 * standing in the empty part of a page, so it is drawn at a size that reads as
 * a presence rather than an icon, and only where the measurement found a
 * region large enough to hold it with air around it.
 *
 * A phone has less room than a desktop, so the drawing and the air around it
 * shrink with the screen: the rule is the same, the numbers are not. A region
 * that cannot hold even the phone drawing keeps the single accent.
 *
 * The numbers are shared with the tests so a change to one is a change to the
 * rule, not a quiet drift in the other.
 */
export const SPACE_MASCOT_SIZE = 112;

/** The drawing on a phone, where the same presence has to fit in less room. */
export const SPACE_MASCOT_SIZE_PHONE = 72;

/** The gap kept between the character and the edge of the region it stands in. */
export const SPACE_MASCOT_INSET = 12;

/** The gap kept on a phone. */
export const SPACE_MASCOT_INSET_PHONE = 10;

/** The grid the empty space is measured on, in CSS pixels. */
export const SPACE_MASCOT_CELL = 24;

/** The width below which the phone drawing is used. */
export const SPACE_MASCOT_PHONE_WIDTH = 768;

/**
 * The smallest empty region that may carry the second appearance, in CSS
 * pixels: the drawing plus the inset on both sides. A region smaller than this
 * is a gap in a layout, not a place the character can stand.
 */
export const SPACE_MASCOT_MIN_REGION = SPACE_MASCOT_SIZE + SPACE_MASCOT_INSET * 2;

/** The same floor on a phone. */
export const SPACE_MASCOT_MIN_REGION_PHONE =
  SPACE_MASCOT_SIZE_PHONE + SPACE_MASCOT_INSET_PHONE * 2;

/**
 * The drawing, its air and the region it needs at a given viewport width.
 *
 * One function, so the component and the test read the same rule and a phone
 * cannot quietly be held to the desktop floor.
 */
export function spaceMascotMetrics(viewportWidth: number): {
  size: number;
  inset: number;
  minRegion: number;
} {
  const phone = viewportWidth < SPACE_MASCOT_PHONE_WIDTH;
  const size = phone ? SPACE_MASCOT_SIZE_PHONE : SPACE_MASCOT_SIZE;
  const inset = phone ? SPACE_MASCOT_INSET_PHONE : SPACE_MASCOT_INSET;
  return { size, inset, minRegion: size + inset * 2 };
}

/** The address of one pose at one width. */
export function mascotSrc(pose: MascotPose, width: number): string {
  return `/mascot/${MASCOT_POSES[pose].file}-${width}.png`;
}

/** The `srcset` that lets the browser choose a width for the display. */
export function mascotSrcSet(pose: MascotPose): string {
  return MASCOT_WIDTHS.map((width) => `${mascotSrc(pose, width)} ${width}w`).join(', ');
}

/**
 * The pose each signed-in screen carries.
 *
 * The key is the view id the shell is showing, so a screen that exists in the
 * router without an entry here fails the test rather than silently falling
 * back to a generic pose. The choice is what the person is doing on that
 * screen: deciding (thinking), studying (reading), working (laptop), moving
 * (running), and celebrating only where something has actually gone well.
 *
 * `sad` is deliberately absent. A working screen is not a failure, and a
 * character that looks downcast at a page someone opened on purpose reads as
 * a judgement about them rather than a description of the page.
 */
export const SCREEN_POSES: Record<string, MascotPose> = {
  dashboard: 'cheer',
  'my-career': 'thinking',
  roles: 'thinking',
  analysis: 'reading',
  plan: 'thinking',
  roadmap: 'running',
  skills: 'reading',
  assessment: 'thinking',
  learning: 'reading',
  experiences: 'laptop',
  projects: 'laptop',
  volunteer: 'thumbs-up',
  evidence: 'reading',
  'cv-studio': 'laptop',
  documents: 'reading',
  jobs: 'running',
  'job-discovery': 'running',
  applications: 'laptop',
  interviews: 'thinking',
  profile: 'thumbs-up',
  activity: 'reading',
  progress: 'celebrate',
  referrals: 'clap',
  settings: 'sitting',
  admin: 'laptop',
};

/**
 * The pose on each step of the guided setup, in step order.
 *
 * The first step is the greeting, which draws the character beside its line,
 * so it is the one step whose pose is chosen by the greeting itself; the rest
 * carry the small accent in the progress row like every other screen. The
 * array is index-aligned with the step list in `OnboardingView`, and the test
 * holds the two to the same length.
 */
export const STEP_POSES: readonly MascotPose[] = [
  'cheer', // welcome
  'thinking', // your direction
  'thinking', // your goal
  'thinking', // your target role
  'thinking', // skill assessment
  'reading', // your skill gap
  'running', // your roadmap
  'reading', // learning
  'laptop', // projects & volunteering
  'laptop', // your CV
  'running', // find jobs
  'laptop', // applications and cover letters
  'thumbs-up', // AI assistant
  'celebrate', // progress and next actions
  'sitting', // notifications, settings and help
];

/** The pose on each auth screen: met, not pushed through a form. */
export const AUTH_POSES: Record<'login' | 'register' | 'forgot', MascotPose> = {
  login: 'cheer',
  register: 'jump',
  forgot: 'thinking',
};

/**
 * The pose a public page carries.
 *
 * Public pages are rendered on the server from their path, so the pose is
 * derived from the path rather than passed in at every call site: the same
 * section of the site looks the same wherever it is reached from.
 */
export function publicPagePose(path: string): MascotPose {
  if (path.startsWith('/careers') || path.startsWith('/learning')) return 'reading';
  if (path.startsWith('/opportunities')) return 'thumbs-up';
  if (path.startsWith('/answers') || path.startsWith('/faq')) return 'thinking';
  if (path.startsWith('/contact') || path.startsWith('/about')) return 'cheer';
  if (
    path.startsWith('/terms') ||
    path.startsWith('/privacy') ||
    path.startsWith('/refund-policy') ||
    path.startsWith('/business-information')
  ) {
    return 'sitting';
  }
  return 'cheer';
}
