/**
 * The first-run guide: what it is allowed to say, and what replaced what.
 *
 * The guide is the first screen a new account reads, so it has two ways to go
 * wrong that a browser would not catch: a card that was never translated into
 * the interface's Arabic, and a card that talks about credits or limits in a
 * product that has neither. Both are checked here, from the data, without a
 * browser.
 *
 * The rest is the removal: the chaptered product tour and the per-screen coach
 * marks are gone, and this test fails if one of them comes back or if the app
 * stops mounting the guide in their place.
 */

import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

import {
  FIRST_RUN_CARDS,
  FIRST_RUN_GUIDE_KEY,
  FIRST_RUN_GUIDE_LABEL,
  FIRST_RUN_GUIDE_NEXT,
  FIRST_RUN_GUIDE_SKIP,
  FIRST_RUN_GUIDE_START,
} from '../shared/firstRunGuide.ts';
import { MASCOT_POSES } from '../shared/mascot.ts';
import { firstRunGuideAr } from '../src/translations/parts/firstRunGuide.ts';
import { GUIDE_KEYS } from '../server/db/guides.ts';

const ROOT = join(import.meta.dirname, '..');

const read = (relativePath: string) => readFileSync(join(ROOT, relativePath), 'utf8');

describe('the first-run guide', () => {
  it('is five cards, not a manual', () => {
    assert.equal(FIRST_RUN_CARDS.length, 5, 'the guide is five cards');
  });

  it('gives every card a title, a line and a pose that exists', () => {
    const titles = new Set<string>();
    for (const card of FIRST_RUN_CARDS) {
      assert.ok(card.title.trim(), 'a card needs a title');
      assert.ok(card.line.trim(), `"${card.title}" needs a line`);
      assert.ok(
        Object.prototype.hasOwnProperty.call(MASCOT_POSES, card.pose),
        `"${card.title}" asks for the pose "${card.pose}", which was never published`
      );
      assert.notEqual(card.pose, 'sad', 'nothing in the first minute is a failure');
      assert.equal(titles.has(card.title), false, `"${card.title}" is used twice`);
      titles.add(card.title);
    }
  });

  it('gives the character a different pose on most of the cards', () => {
    const poses = new Set(FIRST_RUN_CARDS.map((card) => card.pose));
    assert.ok(poses.size >= 4, 'the character stands still through the whole guide');
  });

  it('says every line it shows in Arabic', () => {
    const strings = [
      FIRST_RUN_GUIDE_LABEL,
      FIRST_RUN_GUIDE_SKIP,
      FIRST_RUN_GUIDE_NEXT,
      FIRST_RUN_GUIDE_START,
      ...FIRST_RUN_CARDS.flatMap((card) => [card.title, card.line]),
    ];
    for (const source of strings) {
      const arabic = firstRunGuideAr[source];
      assert.ok(arabic, `no Arabic for: ${source}`);
      assert.match(arabic, /[\u0600-\u06FF]/, `the Arabic for "${source}" is not Arabic`);
    }
  });

  it('never mentions credits, counters or quotas', () => {
    const english = /credit|quota|limit|trial|subscribe|subscription|paid|price|upgrade/i;
    const arabic = /رصيد|حصة|حصص|اشتراك|حد أقصى|ترقية/;
    for (const card of FIRST_RUN_CARDS) {
      for (const text of [card.title, card.line, firstRunGuideAr[card.title] ?? '', firstRunGuideAr[card.line] ?? '']) {
        assert.doesNotMatch(text, english, `the guide talks about a limit: ${text}`);
        assert.doesNotMatch(text, arabic, `the guide talks about a limit: ${text}`);
      }
    }
  });

  it('is remembered on the server, under a key the server accepts', () => {
    assert.ok(
      (GUIDE_KEYS as readonly string[]).includes(FIRST_RUN_GUIDE_KEY),
      'the server would reject the guide key, so the guide would come back'
    );
    const component = read('src/components/onboarding/FirstRunGuide.tsx');
    assert.match(component, /dismissGuide\(FIRST_RUN_GUIDE_KEY\)/);
    assert.match(component, /fetchDismissedGuides\(\)/);
  });

  it('follows the interface direction with its own arrow', () => {
    const component = read('src/components/onboarding/FirstRunGuide.tsx');
    assert.match(component, /settings\.language === 'ar'/);
    assert.match(component, /ChevronLeft/);
    assert.match(component, /ChevronRight/);
  });
});

describe('the guidance that was removed', () => {
  const removed = [
    'src/components/onboarding/InteractiveTourModal.tsx',
    'src/components/onboarding/tourData.ts',
    'src/components/onboarding/GuidedTour.tsx',
    'src/components/onboarding/useSpotlight.ts',
    'src/translations/parts/tour.ts',
    'tests/product-tour.test.ts',
  ];

  it('leaves no file behind', () => {
    for (const path of removed) {
      assert.equal(existsSync(join(ROOT, path)), false, `${path} was removed from the app but not from the repo`);
    }
  });

  it('leaves no guide key the server would still accept', () => {
    const stale = ['product_tour', 'dashboard', 'roadmap', 'learning', 'projects', 'volunteer', 'cv', 'skills'];
    for (const key of stale) {
      assert.equal(
        (GUIDE_KEYS as readonly string[]).includes(key),
        false,
        `"${key}" is still a guide key, so something can still write a coach-mark dismissal`
      );
    }
  });

  it('mounts the guide in the app, in place of the tour', () => {
    const app = read('src/App.tsx');
    assert.match(app, /<FirstRunGuideHost onOpenChange=\{setIntroOpen\} \/>/);
    assert.doesNotMatch(app, /InteractiveTourModal|GuidedTourHost/);
    assert.doesNotMatch(app, /product_tour/);
  });

  it('keeps one way to replay it, from Settings', () => {
    const settings = read('src/components/views/SettingsView.tsx');
    assert.match(settings, /Show me around again/);
    assert.match(settings, /careerdev4ai:open-guide/);
    const shell = read('src/components/layout/AppShell.tsx');
    assert.match(shell, /careerdev4ai:open-guide/);
    assert.doesNotMatch(shell, /Interactive Product Tour/);
  });
});

describe('the first-run path speaks the language the visitor chose', () => {
  it('carries the interface language into a brand new account', () => {
    const context = read('src/context/CareerContext.tsx');
    assert.match(
      context,
      /carryInterfaceLanguageIntoNewAccount/,
      'signup must carry the visitor’s language into the account'
    );
    // Both success paths of register — a session straight away, and a session
    // after the confirmation — have to carry it, or half the signups land in
    // English.
    const calls = context.match(/await carryInterfaceLanguageIntoNewAccount\(\);/g) ?? [];
    assert.equal(calls.length, 2, 'both register success paths must carry the language');
    assert.match(context, /patchPreferences\(\{ language: 'ar' \}\)/);
    // The write alone is not enough: the account's settings arrive a moment
    // later and would overwrite it, so a flag has to survive that read.
    assert.match(context, /LANGUAGE_CARRY_KEY = 'aionvia_language_carry'/);
    assert.match(context, /if \(carry !== 'ar'\) return;/);
    assert.match(context, /updateSettings\(\{ language: 'ar' \}\)/);
  });
});

describe('the hero speaks Arabic on the Arabic page', () => {
  it('translates the plan it shows, and never blanks it', () => {
    const copy = read('shared/heroCopy.ts');
    assert.match(copy, /'Data Analyst': 'محلل بيانات'/);
    assert.match(copy, /return HERO_AR\[text\] \?\? text;/, 'an unknown string must fall back to itself');
    const hero = read('src/components/landing/HeroEcosystem.tsx');
    for (const field of ['role.title', 'domainLabel', 'plan.phases[0].title', 'plan.phases[0].goal', 'firstTask.title', 'gap.name']) {
      assert.ok(hero.includes(`heroLine(${field}, lang)`), `${field} is still printed in English`);
    }
  });
});
