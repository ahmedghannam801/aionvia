/**
 * The quick tours: two steps on the screens a new candidate actually lands on.
 *
 * The first-run guide says what the product is for. These say what the one
 * thing in front of them is for, on the four screens where a new account can
 * genuinely get stuck: the dashboard, the roadmap, learning and the CV studio.
 *
 * They are deliberately small. Two steps, one sentence each, and the whole
 * tour is over. The rules, which `tests/screen-tours.test.ts` holds:
 *
 *   - two steps per screen, never more;
 *   - one line per step, no second paragraph, no "Practical Tip";
 *   - the card never covers the thing it points at, and the page stays
 *     clickable underneath it, so a tour can never block the action it is
 *     explaining;
 *   - one tap moves on, one "تخطي" ends it for that screen, and it does not
 *     come back;
 *   - a screen tour only starts after the five-card intro has been dealt
 *     with, so a new candidate is never shown both at once.
 *
 * The data lives here, away from React, so the test can read it.
 */

/** The screens that carry a tour, and the guide key that remembers each. */
export const SCREEN_TOURS: {
  view: string;
  key: string;
  steps: { target: string; title: string; line: string }[];
}[] = [
  {
    view: 'dashboard',
    key: 'tour_dashboard',
    steps: [
      {
        target: '[data-guide="next-action"]',
        title: 'Start here today',
        line: 'The one step worth doing today; the rest can wait.',
      },
      {
        target: '[data-guide="skill-gaps"]',
        title: 'What you are missing',
        line: 'Every skill your role needs, sorted by how much it is holding you back.',
      },
    ],
  },
  {
    view: 'roadmap',
    key: 'tour_roadmap',
    steps: [
      {
        target: '[data-guide="roadmap-command-center"]',
        title: 'Your plan, in order',
        line: 'The phases come from the role you picked, and the steps from the skills you are missing.',
      },
      {
        target: '[data-guide="roadmap-task"]',
        title: 'One task at a time',
        line: 'Each task says which skill it closes, how long it takes, and what to do.',
      },
    ],
  },
  {
    view: 'learning',
    key: 'tour_learning',
    steps: [
      {
        target: '[data-guide="learning-reason"]',
        title: 'Why this course',
        line: 'Every course here closes a gap in your own profile, and says which one.',
      },
      {
        target: '[data-guide="learning-reason"]',
        title: 'Take it, then rate yourself',
        line: 'Finish it, rate the skill, and your readiness moves.',
      },
    ],
  },
  {
    view: 'cv-studio',
    key: 'tour_cv',
    steps: [
      {
        target: '[data-guide="cv-build"]',
        title: 'Your CV, from your data',
        line: 'Assembled from what you entered: experience, skills, projects, courses.',
      },
      {
        target: '[data-guide="cv-build"]',
        title: 'One CV per job',
        line: 'Tailor a copy for a role without ever overwriting the original.',
      },
    ],
  },
];

/** The keys the server must accept, one per screen. */
export const SCREEN_TOUR_KEYS = SCREEN_TOURS.map((tour) => tour.key);

/** The width of the card, in CSS pixels. */
export const CARD_WIDTH = 320;

interface Rect {
  top: number;
  left: number;
  width: number;
  height: number;
}

/**
 * Where the card goes, given the ring it describes and the room on screen.
 *
 * Below the ring when there is room, above it when there is not, and always
 * clamped inside the viewport with an edge of air. It never sits on the ring:
 * the one thing the tour is talking about stays fully visible, which is the
 * whole point of pointing at it.
 */
export function placeCard(
  ring: Rect,
  cardHeight: number,
  viewport: { width: number; height: number }
): { top: number; left: number; side: 'below' | 'above' } {
  const gap = 12;
  const edge = 12;
  const below = ring.top + ring.height + gap;
  const above = ring.top - gap - cardHeight;
  const fitsBelow = below + cardHeight <= viewport.height - edge;
  const top = fitsBelow || above < edge ? below : above;
  const centred = ring.left + ring.width / 2 - CARD_WIDTH / 2;
  const left = Math.min(Math.max(centred, edge), Math.max(edge, viewport.width - CARD_WIDTH - edge));
  // On a phone the ring can be anywhere on a long page, so the card is also
  // held inside the screen: a tour nobody can see is not a tour.
  const clampedTop = Math.min(
    Math.max(edge, top),
    Math.max(edge, viewport.height - cardHeight - edge)
  );
  return { top: clampedTop, left, side: fitsBelow || above < edge ? 'below' : 'above' };
}
