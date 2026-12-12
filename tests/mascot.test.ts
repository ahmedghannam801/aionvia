/**
 * The mascot: the artwork, and where it is allowed to appear.
 *
 * The character is a set of drawings that the interface points at by name, so
 * two things can silently break it: a pose that is referenced but was never
 * published, and a pose that drifts into a screen it does not belong on. This
 * test holds both.
 *
 * It reads the files rather than importing the components, so it needs no
 * browser and no database, and it runs with the rest of the pure suite.
 */

import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { readFileSync, existsSync, statSync } from 'node:fs';
import { join } from 'node:path';

import { largestFreeRect } from '../src/lib/emptySpace.ts';
import {
  AUTH_POSES,
  MASCOT_POSES,
  MASCOT_WIDTHS,
  SCREEN_POSES,
  STEP_POSES,
  mascotSrc,
  mascotSrcSet,
  publicPagePose,
  spaceMascotMetrics,
} from '../shared/mascot.ts';

const ROOT = join(import.meta.dirname, '..');
const MASCOT_DIR = join(ROOT, 'public', 'mascot');

/** The bytes of a PNG that say it is a PNG, and where its header starts. */
const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

/**
 * A PNG carries transparency in one of two ways: colour type 6 keeps an alpha
 * channel per pixel, and colour type 3 (a palette) carries a `tRNS` chunk that
 * names the transparent entries. The artwork uses the palette form to keep the
 * files small, so both count.
 */
const PNG_COLOUR_TYPE_RGBA = 6;
const PNG_COLOUR_TYPE_PALETTE = 3;

/** No single pose should be a heavy download for a page that draws it. */
const MAX_BYTES = 24 * 1024;

/** The chunk that makes a palette PNG transparent. */
const TRANSPARENCY_CHUNK = Buffer.from('tRNS', 'ascii');

interface PngHeader {
  width: number;
  height: number;
  bitDepth: number;
  colourType: number;
}

function readPngHeader(path: string): PngHeader {
  const bytes = readFileSync(path);
  assert.ok(bytes.subarray(0, 8).equals(PNG_SIGNATURE), `${path} is not a PNG`);
  assert.equal(bytes.subarray(12, 16).toString('ascii'), 'IHDR', `${path} has no IHDR`);
  return {
    width: bytes.readUInt32BE(16),
    height: bytes.readUInt32BE(20),
    bitDepth: bytes.readUInt8(24),
    colourType: bytes.readUInt8(25),
  };
}

const poses = Object.keys(MASCOT_POSES) as (keyof typeof MASCOT_POSES)[];

describe('mascot artwork', () => {
  it('publishes every pose at every width', () => {
    for (const pose of poses) {
      for (const width of MASCOT_WIDTHS) {
        const path = join(MASCOT_DIR, `${MASCOT_POSES[pose].file}-${width}.png`);
        assert.ok(existsSync(path), `missing artwork for "${pose}": ${path}`);
      }
    }
  });

  it('ships each pose as a transparent PNG at the width its name promises', () => {
    for (const pose of poses) {
      for (const width of MASCOT_WIDTHS) {
        const path = join(MASCOT_DIR, `${MASCOT_POSES[pose].file}-${width}.png`);
        const header = readPngHeader(path);
        assert.equal(header.width, width, `${pose}-${width}.png is ${header.width}px wide`);
        assert.equal(header.height, width, `${pose}-${width}.png is not square`);
        const bytes = readFileSync(path);
        const carriesTransparency =
          header.colourType === PNG_COLOUR_TYPE_RGBA ||
          (header.colourType === PNG_COLOUR_TYPE_PALETTE && bytes.includes(TRANSPARENCY_CHUNK));
        assert.ok(
          carriesTransparency,
          `${pose}-${width}.png has no transparent pixels, so it cannot sit on a page`
        );
        assert.ok(header.bitDepth === 8, `${pose}-${width}.png is not 8-bit`);
      }
    }
  });

  it('keeps every pose small enough to draw on a page', () => {
    for (const pose of poses) {
      for (const width of MASCOT_WIDTHS) {
        const path = join(MASCOT_DIR, `${MASCOT_POSES[pose].file}-${width}.png`);
        const bytes = statSync(path).size;
        assert.ok(bytes <= MAX_BYTES, `${pose}-${width}.png is ${Math.round(bytes / 1024)} KB`);
      }
    }
  });

  it('gives every pose its own file and its own description', () => {
    const files = new Set<string>();
    const alts = new Set<string>();
    for (const pose of poses) {
      const art = MASCOT_POSES[pose];
      assert.ok(art.alt.trim().length > 0, `${pose} has no alt text`);
      assert.ok(
        !/^(image|picture|illustration|mascot)$/i.test(art.alt),
        `${pose}'s alt text does not describe the pose`
      );
      assert.ok(!files.has(art.file), `two poses share the file ${art.file}`);
      assert.ok(!alts.has(art.alt), `two poses share the alt text ${art.alt}`);
      files.add(art.file);
      alts.add(art.alt);
    }
  });

  it('addresses the artwork that exists', () => {
    for (const pose of poses) {
      for (const width of MASCOT_WIDTHS) {
        const address = mascotSrc(pose, width);
        const path = join(ROOT, 'public', address.replace(/^\//, ''));
        assert.ok(existsSync(path), `${address} does not exist`);
      }
      const srcSet = mascotSrcSet(pose);
      for (const width of MASCOT_WIDTHS) {
        assert.ok(srcSet.includes(`/mascot/${MASCOT_POSES[pose].file}-${width}.png ${width}w`));
      }
    }
  });
});

/** Reads a source file as text, for the placement rules below. */
function read(relativePath: string): string {
  return readFileSync(join(ROOT, relativePath), 'utf8');
}

/** How many times a file draws the character. */
function mascotAppearances(text: string): number {
  return (text.match(/<(?:Screen)?Mascot(?:Note)?[\s>]|mascot=\{\{?/g) ?? []).length;
}

/** The signed-in views the router can show, taken from the router itself. */
function routedViews(): string[] {
  const app = read('src/App.tsx');
  const switchStart = app.indexOf('const renderView = () => {');
  assert.ok(switchStart > 0, 'App.tsx no longer has a renderView switch');
  const switchBody = app.slice(switchStart, app.indexOf('default:', switchStart));
  return [...switchBody.matchAll(/case '([a-z-]+)':/g)].map((match) => match[1]);
}

/** The steps of the guided setup, in the order the view runs them. */
function onboardingSteps(): number {
  const view = read('src/components/views/OnboardingView.tsx');
  const list = view.slice(view.indexOf('const STEPS = ['), view.indexOf('] as const;'));
  return (list.match(/\{ id: '/g) ?? []).length;
}

describe('where the mascot appears', () => {
  it('gives every screen the router can show its own pose', () => {
    const views = routedViews();
    assert.ok(views.length >= 20, `the router only lists ${views.length} views`);
    for (const view of views) {
      assert.ok(
        Object.prototype.hasOwnProperty.call(SCREEN_POSES, view),
        `the "${view}" screen has no pose, so it would fall back to a generic one`
      );
    }
    for (const view of Object.keys(SCREEN_POSES)) {
      assert.ok(views.includes(view), `SCREEN_POSES names "${view}", which is not a screen`);
    }
  });

  it('draws it once on every screen, from the top bar of the shell', () => {
    const shell = read('src/components/layout/AppShell.tsx');
    assert.equal(
      mascotAppearances(shell),
      1,
      'the shell must draw the character exactly once, or a screen gets two'
    );
    const header = shell.slice(shell.indexOf('<header'), shell.indexOf('</header>'));
    assert.match(header, /<ScreenMascot view=\{currentView\}/, 'the accent must sit in the top bar');
    const main = shell.slice(shell.indexOf('<main'), shell.indexOf('</main>'));
    assert.doesNotMatch(main, /<ScreenMascot|<Mascot\b/, 'the character must never sit over the page');
  });

  it('allows the second appearance only from the measured page, never from the chrome', () => {
    const shell = read('src/components/layout/AppShell.tsx');
    assert.equal(
      (shell.match(/<SpaceMascot\b/g) ?? []).length,
      1,
      'the shell must mount exactly one measured character, or a screen gets three'
    );
    const main = shell.slice(shell.indexOf('<main'), shell.indexOf('</main>'));
    assert.match(
      main,
      /<SpaceMascot view=\{currentView\}/,
      'the second appearance belongs to the page, inside the page element'
    );
    const header = shell.slice(shell.indexOf('<header'), shell.indexOf('</header>'));
    assert.doesNotMatch(header, /<SpaceMascot/, 'the chrome carries one mark, never two');
  });

  it('measures the rendered page before it draws the second appearance', () => {
    const component = read('src/components/ui/SpaceMascot.tsx');
    assert.match(
      component,
      /document\.elementFromPoint/,
      'the empty region must be sampled from the page as it rendered, not guessed'
    );
    assert.match(
      component,
      /largestFreeRect/,
      'the region must be the largest free rectangle, not a hand-picked spot'
    );
    assert.match(
      component,
      /spaceMascotMetrics/,
      'the size, the air and the floor must come from the shared rule, per screen size'
    );
    assert.match(
      component,
      /minRegion/,
      'a region too small to hold the drawing with air around it must be refused'
    );
    assert.match(
      component,
      /SPACE_MASCOT_CELL/,
      'the measurement grid comes from the shared rule, not a number in the component'
    );
    assert.match(
      component,
      /setPlacement\(null\)/,
      'the character must go when the page stops qualifying'
    );
  });

  it('never lets the second appearance push the layout, take a click, or stand on a page in flight', () => {
    const component = read('src/components/ui/SpaceMascot.tsx');
    assert.match(component, /absolute/, 'the character must be positioned, not laid out in the page');
    assert.match(component, /pointer-events-none/, 'the character must never take a click');
    assert.match(component, /aria-busy/, 'a page still arriving must not be measured as empty');
    assert.match(component, /role="status"/, 'a loading surface is not empty space');
    assert.match(component, /role="dialog"/, 'a page with a dialog over it is not empty space');
    assert.match(component, /animate-pulse/, 'a skeleton is not empty space');
    for (const forbidden of ['<button', '<input', '<form', '<label', '<a ', 'onClick', 'href=']) {
      assert.ok(
        !component.includes(forbidden),
        `the second appearance contains ${forbidden}, so it is something to press or fill`
      );
    }
  });

  it('keeps the second appearance out of reach of a control', () => {
    const component = read('src/components/ui/SpaceMascot.tsx');
    assert.match(
      component,
      /controlWithinReach/,
      'the space around the drawing must be checked for controls before it is drawn'
    );
    assert.match(
      component,
      /CONTROL_CLEARANCE/,
      'the clearance must be a stated distance, not a guess'
    );
    assert.match(component, /isControl/, 'what counts as a control must be named');
  });

  it('shrinks the drawing and its floor on a phone, never the rule', () => {
    const desktop = spaceMascotMetrics(1440);
    const phone = spaceMascotMetrics(390);
    assert.equal(desktop.size, 112);
    assert.equal(desktop.inset, 12);
    assert.equal(desktop.minRegion, 136);
    assert.equal(phone.size, 72);
    assert.equal(phone.inset, 10);
    assert.equal(phone.minRegion, 92);
    // The drawing has to read as a presence, not as the 26px accent again.
    assert.ok(desktop.size >= 96 && desktop.size <= 120, 'the desktop drawing is a presence');
    assert.ok(phone.size < desktop.size, 'a phone gets the smaller drawing');
    assert.ok(phone.minRegion < desktop.minRegion, 'a phone keeps the smaller floor');
  });

  it('finds the largest free rectangle, not a box around two empty corners', () => {
    assert.equal(largestFreeRect([]), null);
    assert.equal(largestFreeRect([[false, false]]), null);
    assert.deepEqual(largestFreeRect([[true, true], [true, true]]), {
      col: 0,
      row: 0,
      cols: 2,
      rows: 2,
    });
    // Free above and below with a taken row between: one band, never the box
    // that would cover the taken row.
    assert.deepEqual(
      largestFreeRect([
        [true, true, true, true],
        [false, false, false, false],
        [true, true, true, true],
      ]),
      { col: 0, row: 0, cols: 4, rows: 1 }
    );
    // A tall narrow column beats a wide short band when it holds more area.
    assert.deepEqual(
      largestFreeRect([
        [false, true, false],
        [false, true, false],
        [false, true, false],
      ]),
      { col: 1, row: 0, cols: 1, rows: 3 }
    );
  });

  it('leaves the views themselves drawing nothing', () => {
    for (const view of routedViews()) {
      const file = `src/components/views/${viewPascal(view)}.tsx`;
      assert.ok(existsSync(join(ROOT, file)), `${file} does not exist`);
      assert.equal(mascotAppearances(read(file)), 0, `${file} draws the character as well as the bar`);
    }
  });

  it('never draws the character inside a control, a field or a form', () => {
    const component = read('src/components/ui/Mascot.tsx');
    const accent = component.slice(component.indexOf('export const ScreenMascot'));
    for (const forbidden of ['<button', '<input', '<form', '<label', '<a ', 'onClick', 'href=']) {
      assert.ok(
        !accent.includes(forbidden),
        `the screen accent contains ${forbidden}, so the character is something to press or fill`
      );
    }
    // The onboarding accent is the same rule: it is a mark in the progress
    // row, not a control.
    const onboarding = read('src/components/views/OnboardingView.tsx');
    const accentBlock = onboarding.slice(
      onboarding.indexOf('data-mascot="step"') - 400,
      onboarding.indexOf('data-mascot="step"') + 400
    );
    for (const forbidden of ['<button', '<input', '<label', 'onClick']) {
      assert.ok(!accentBlock.includes(forbidden), `the onboarding accent contains ${forbidden}`);
    }
  });

  it('meets a first-time candidate on the welcome step, then keeps to one per step', () => {
    const onboarding = read('src/components/views/OnboardingView.tsx');
    assert.match(onboarding, /<MascotNote\s+pose="cheer"/);
    assert.match(onboarding, /\{step > 0 && \(/, 'the accent must not double the welcome greeting');
    assert.equal(
      STEP_POSES.length,
      onboardingSteps(),
      'every step of the guided setup needs its own pose'
    );
    assert.equal(
      mascotAppearances(onboarding),
      2,
      'the flow draws the greeting and the step accent, never a third'
    );
  });

  it('puts one character on each auth screen, away from the fields', () => {
    for (const file of [
      'src/components/auth/AuthModal.tsx',
      'src/components/auth/ConsentGate.tsx',
      'src/components/auth/PasswordRecoveryModal.tsx',
    ]) {
      const text = read(file);
      assert.equal(mascotAppearances(text), 1, `${file} draws the character more than once`);
      const character = text.indexOf('<Mascot');
      const form = text.indexOf('<form');
      assert.ok(form === -1 || character < form, `${file} draws the character inside the form`);
    }
    const modal = read('src/components/auth/AuthModal.tsx');
    assert.match(modal, /data-mascot-pose=\{AUTH_POSES\[mode\]\}/, 'the auth pose must follow the mode');
    assert.deepEqual(Object.keys(AUTH_POSES).sort(), ['forgot', 'login', 'register']);
  });

  it('keeps the character off the loading surface', () => {
    // The wait is shown with the assistant's own mark, not with this
    // character: a character that sits on a loading screen reads as a page
    // that is stuck.
    const loader = read('src/components/processing/MascotLoader.tsx');
    assert.doesNotMatch(loader, /\/mascot\//, 'the loading surface must not draw the character');
    assert.doesNotMatch(read('src/components/processing/ProcessingOverlay.tsx'), /\/mascot\//);
  });

  it('stands in the empty areas it was made for', () => {
    const documents = read('src/components/views/DocumentsView.tsx');
    const applications = read('src/components/views/ApplicationsView.tsx');
    // The screens carry the accent in the bar now, so their empty states keep
    // the words and drop the second drawing.
    assert.doesNotMatch(documents, /mascot=\{\{?/, 'the CV empty state draws a second character');
    assert.doesNotMatch(applications, /mascot=\{\{?/, 'the applications empty state draws a second character');
  });

  it('is on the not-found page, with the line it says and a described pose', () => {
    const pages = read('server/seo/publicPages.ts');
    const notFound = pages.slice(pages.indexOf('export function renderNotFoundPage'));
    assert.match(notFound, /\/mascot\/facepalm-192\.png/);
    assert.match(notFound, /alt="Aionvia's cartoon character with a hand over his face"/);
    assert.match(notFound, /<p class="mascot-line">This page isn't here\. Let's get you back\.<\/p>/);
    assert.match(read('server/seo/html.ts'), /\.mascot-row \{/);
  });

  it('answers a search that matched nothing, on the public catalogues', () => {
    const catalogue = read('server/seo/cataloguePage.ts');
    const empty = catalogue.slice(catalogue.indexOf('function renderEmptyState'));
    assert.match(empty, /\/mascot\/thinking-192\.png/);
    // The alt text and the line are labels, because a catalogue page can be
    // served in Arabic; English keeps the sentences it has always had.
    assert.match(empty, /alt="\$\{escapeHtml\(labels\.mascotAlt\)\}"/);
    assert.match(empty, /<p class="mascot-line">\$\{escapeHtml\(labels\.emptyLine\)\}<\/p>/);
    const english = catalogue.slice(catalogue.indexOf('export const ENGLISH_CATALOGUE_LABELS'));
    assert.match(
      english,
      /mascotAlt: "Aionvia's cartoon character with a hand on his chin, thinking"/
    );
    assert.match(
      english,
      /emptyLine: 'Nothing matched that\. Try a shorter word, or the English name of the skill\.'/
    );
  });

  it('carries one character on every public page, and never two', () => {
    const html = read('server/seo/html.ts');
    assert.match(html, /class="mascot-mark"/, 'the public shell must draw the character once');
    assert.match(
      html,
      /page\.body\.includes\('class="mascot"'\)/,
      'a page whose body already draws the character must not get a second one'
    );
    // The pose follows the section of the site.
    assert.equal(publicPagePose('/careers/software-engineer'), 'reading');
    assert.equal(publicPagePose('/learning/course/abc'), 'reading');
    assert.equal(publicPagePose('/opportunities/xyz'), 'thumbs-up');
    assert.equal(publicPagePose('/answers'), 'thinking');
    assert.equal(publicPagePose('/terms'), 'sitting');
  });

  it('keeps the downcast pose for a genuine failure only', () => {
    for (const pose of [...Object.values(SCREEN_POSES), ...STEP_POSES, ...Object.values(AUTH_POSES)]) {
      assert.notEqual(pose, 'sad', 'a working screen is not a failure');
      assert.notEqual(pose, 'facepalm', 'a working screen is not a mistake');
    }
  });
});

/** The component file a view id is rendered by. */
function viewPascal(view: string): string {
  const explicit: Record<string, string> = {
    dashboard: 'DashboardView',
    'my-career': 'MyCareerView',
    roles: 'CareerSetupView',
    analysis: 'CareerAnalysisView',
    plan: 'CareerPlanView',
    roadmap: 'RoadmapView',
    skills: 'SkillsCenterView',
    assessment: 'SkillAssessmentView',
    learning: 'LearningCenterView',
    experiences: 'ExperienceHubView',
    projects: 'ProjectsView',
    volunteer: 'VolunteerView',
    evidence: 'EvidenceView',
    'cv-studio': 'CVStudioView',
    documents: 'DocumentsView',
    jobs: 'JobsView',
    'job-discovery': 'JobDiscoveryView',
    applications: 'ApplicationsView',
    interviews: 'InterviewsView',
    profile: 'ProfileView',
    activity: 'ActivityView',
    progress: 'ProgressView',
    referrals: 'ReferralsView',
    settings: 'SettingsView',
    admin: 'AdminCenterView',
  };
  const name = explicit[view];
  assert.ok(name, `no component is mapped for the "${view}" screen`);
  return name;
}
