/**
 * The quick screen tours: two lines, and out of the way.
 *
 * The rules that matter are the ones a screenshot would not catch: a tour that
 * grew a third paragraph, a card that landed on top of the thing it was
 * pointing at, or a tour that started before the five-card intro was done.
 */

import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

import { CARD_WIDTH, placeCard, SCREEN_TOURS, SCREEN_TOUR_KEYS } from '../shared/screenTours.ts';
import { firstRunGuideAr } from '../src/translations/parts/firstRunGuide.ts';
import { GUIDE_KEYS } from '../server/db/guides.ts';

const ROOT = join(import.meta.dirname, '..');
const read = (relativePath: string) => readFileSync(join(ROOT, relativePath), 'utf8');

function allSource(dir: string, out: string[] = []): string[] {
  for (const entry of readdirSync(dir)) {
    const path = join(dir, entry);
    if (statSync(path).isDirectory()) allSource(path, out);
    else if (/\.(tsx|ts)$/.test(entry)) out.push(readFileSync(path, 'utf8'));
  }
  return out;
}

describe('the quick screen tours', () => {
  it('covers at most the four screens a new candidate lands on', () => {
    assert.ok(SCREEN_TOURS.length <= 4);
    const views = SCREEN_TOURS.map((tour) => tour.view);
    for (const view of views) {
      assert.ok(['dashboard', 'roadmap', 'learning', 'cv-studio'].includes(view), `${view} is not a first-run screen`);
    }
  });

  it('is two or three steps per screen, one line each', () => {
    for (const tour of SCREEN_TOURS) {
      assert.ok(tour.steps.length >= 1 && tour.steps.length <= 3, `${tour.view} has ${tour.steps.length} steps`);
      for (const step of tour.steps) {
        assert.ok(step.title.trim() && step.line.trim(), `${tour.view} has an empty step`);
        assert.equal(step.line.split('. ').length, 1, `${tour.view} has a step with more than one sentence`);
        assert.ok(step.line.length < 130, `${tour.view} has a line that is a paragraph`);
      }
    }
  });

  it('points at elements the screens actually render', () => {
    const source = allSource(join(ROOT, 'src'));
    for (const tour of SCREEN_TOURS) {
      for (const step of tour.steps) {
        // The value, not the whole attribute: one screen sets it from a
        // ternary, so the literal appears without the attribute around it.
        const value = step.target.match(/="([^"]+)"/)?.[1] ?? '';
        assert.ok(
          source.some((file) => file.includes(`"${value}"`) || file.includes(`'${value}'`)),
          `${tour.view} points at ${step.target}, which no screen renders`
        );
      }
    }
  });

  it('says every line in Arabic', () => {
    for (const tour of SCREEN_TOURS) {
      for (const step of tour.steps) {
        assert.ok(firstRunGuideAr[step.title], `no Arabic for "${step.title}"`);
        assert.ok(firstRunGuideAr[step.line], `no Arabic for "${step.line}"`);
      }
    }
    assert.ok(firstRunGuideAr['Got it']);
  });

  it('is remembered per screen, under keys the server accepts', () => {
    for (const key of SCREEN_TOUR_KEYS) {
      assert.ok((GUIDE_KEYS as readonly string[]).includes(key), `the server would reject "${key}"`);
    }
  });

  it('waits for the five-card intro', () => {
    const component = read('src/components/onboarding/ScreenTour.tsx');
    assert.match(component, /FIRST_RUN_GUIDE_KEY/);
    assert.match(component, /FIRST_RUN_GUIDE_STORAGE_KEY/);
    const app = read('src/App.tsx');
    assert.match(app, /<ScreenTourHost currentView=\{currentView\} suppressed=\{introOpen\} \/>/);
  });

  it('never takes a click away from the page it is explaining', () => {
    const component = read('src/components/onboarding/ScreenTour.tsx');
    assert.match(component, /pointer-events-none fixed inset-0/, 'the overlay must not catch clicks');
    assert.doesNotMatch(component, /bg-black\/|backdrop-blur/, 'the dimming is the ring, not a scrim');
  });
});

describe('placing the tour card', () => {
  const viewport = { width: 1440, height: 900 };

  it('sits below the ring when there is room, and never on it', () => {
    const ring = { top: 200, left: 400, width: 300, height: 120 };
    const placement = placeCard(ring, 150, viewport);
    assert.equal(placement.side, 'below');
    assert.ok(placement.top >= ring.top + ring.height, 'the card covered the ring');
  });

  it('flips above when the ring is near the bottom', () => {
    const ring = { top: 780, left: 400, width: 300, height: 100 };
    const placement = placeCard(ring, 150, viewport);
    assert.equal(placement.side, 'above');
    assert.ok(placement.top + 150 <= ring.top, 'the card covered the ring');
  });

  it('stays inside the screen on a phone', () => {
    const phone = { width: 390, height: 844 };
    const ring = { top: 300, left: 10, width: 370, height: 120 };
    const placement = placeCard(ring, 160, phone);
    assert.ok(placement.left >= 12);
    assert.ok(placement.left + CARD_WIDTH <= phone.width - 12);
  });
});
