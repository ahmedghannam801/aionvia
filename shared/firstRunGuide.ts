/**
 * The first-run guide: what it says, and the key that remembers it was seen.
 *
 * The cards live here rather than inside the component for the same reason the
 * poses do: the test that holds the guide to its rules reads the data, and a
 * test that had to render React to see the cards would either need a browser
 * or would have to read the component's source as text. Data in one place,
 * the component in another, and the test reading the data.
 *
 * Each card is one sentence of the character's, in the character's voice, and
 * one plain title in the product's voice. Five cards is the whole guide: a new
 * account is being told where to start, not walked through the product, and
 * anything longer than five is a manual again.
 *
 * The product is free, with no credits, counters or quotas, so nothing here
 * may mention one. `tests/first-run-guide.test.ts` holds that too.
 */

import type { MascotPose } from './mascot.ts';

/**
 * The guide key the server knows.
 *
 * It is listed in `GUIDE_KEYS` on the server, which rejects an unknown key
 * rather than writing it, and the same key is what Settings clears when the
 * guide is replayed.
 */
export const FIRST_RUN_GUIDE_KEY = 'first_run';

/** Where the browser remembers that it has been through the guide. */
export const FIRST_RUN_GUIDE_STORAGE_KEY = 'aionvia_first_run_guide_seen';

export interface FirstRunCard {
  /** The pose the character holds while it says this. */
  pose: MascotPose;
  /** The plain summary of the card, in the product's voice. */
  title: string;
  /** The one line the character says, in the character's voice. */
  line: string;
}

/**
 * The five cards, in order: arrive, say where you are, see the gap, get the
 * plan, leave with a CV and a job to apply to.
 *
 * The poses follow the same logic as everywhere else: `jump` for the arrival,
 * `thinking` while the person is deciding, `reading` for what the gaps say,
 * `running` for the roadmap, `laptop` for the CV. No `sad`: nothing on this
 * screen is a failure.
 */
export const FIRST_RUN_CARDS: FirstRunCard[] = [
  {
    pose: 'jump',
    title: 'Welcome to Aionvia',
    line:
      "I'm with you from the first step to the offer. Give me half a minute and I'll show you where everything is. Everything here is free.",
  },
  {
    pose: 'thinking',
    title: 'Start from where you are',
    line:
      'Student, graduate, or changing fields: pick your goal and the role you want. Everything after this is built on that one choice.',
  },
  {
    pose: 'reading',
    title: "See what you're missing",
    line:
      'We compare what you can already do with what the role asks for, and list what is missing in the order worth closing.',
  },
  {
    pose: 'running',
    title: 'One step at a time',
    line:
      'Your roadmap turns the gaps into steps: the course, the project, the hours. Tick each one off as you go.',
  },
  {
    pose: 'laptop',
    title: 'Your CV, then the job',
    line:
      'Your CV is built from what you actually did, and you apply to real jobs and track every application from here.',
  },
];

/** The words the guide's own controls show, so the test can check them too. */
export const FIRST_RUN_GUIDE_LABEL = 'Getting started guide';
export const FIRST_RUN_GUIDE_SKIP = 'Skip';
export const FIRST_RUN_GUIDE_NEXT = 'Next';
export const FIRST_RUN_GUIDE_START = "Let's start";
