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
 *   - one appearance per screen, in the same place on every screen;
 *   - small enough to be an accent rather than an illustration;
 *   - never over content, never beside a form field, never between a button
 *     and the result of pressing it, never on a loading state;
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
