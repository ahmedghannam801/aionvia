/**
 * Tap targets on the public pages.
 *
 * The audit counted 96 targets under 24 pixels on /careers, 51 on /learning
 * and 49 on /opportunities: catalogue rows of 15px text at a 1.5 line height
 * give a link about 22 pixels tall, and a row of them is a column of near
 * misses on a phone. WCAG 2.2 asks for 24 by 24 CSS pixels.
 *
 * The rule is checked here in the stylesheet the pages are rendered with, and
 * the rendered box is measured in the browser against production.
 */

import { describe, test } from 'node:test';
import assert from 'node:assert/strict';

import { PAGE_STYLES } from '../server/seo/html.ts';

/**
 * Every declaration block whose selector list mentions `selector`.
 *
 * A selector can appear more than once — `.site-nav a` is given a colour in
 * one place and a size in another — so the check looks at all of them rather
 * than at whichever came first.
 */
function rulesFor(selector: string): string {
  const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const pattern = new RegExp(`([^{}]*${escaped}[^{}]*)\\{([^}]*)\\}`, 'g');
  const bodies: string[] = [];
  let match: RegExpExecArray | null;
  while ((match = pattern.exec(PAGE_STYLES)) !== null) bodies.push(match[2]);
  return bodies.join('\n');
}

describe('the catalogue stylesheet gives a link a target a finger can hit', () => {
  const cases: Array<[string, string]> = [
    ['a link inside a catalogue list row', 'ul.clean li a'],
    ['the title link of a catalogue card', '.grid .card h3 a'],
    ['a link inside a card paragraph', '.card p a'],
    ['a link in the page metadata', '.meta a'],
    ['a link in the site navigation', '.site-nav a'],
  ];

  for (const [label, selector] of cases) {
    test(label, () => {
      const body = rulesFor(selector);
      assert.ok(body, `expected a rule for ${selector}`);
      const minHeight = body.match(/min-height:\s*([\d.]+)px/);
      assert.ok(minHeight, `${selector} must set a minimum height`);
      assert.ok(
        Number(minHeight[1]) >= 24,
        `${selector} is ${minHeight[1]}px tall; WCAG 2.2 wants 24px`
      );
      assert.match(body, /display:\s*inline-block/, `${selector} must be a box, not inline text`);
    });
  }

  test('the row itself does not shrink the target back', () => {
    const row = PAGE_STYLES.match(/ul\.clean li \{([^}]*)\}/)?.[1] ?? '';
    assert.doesNotMatch(row, /height:\s*\d+px/, 'a fixed row height would clip the link');
  });
});
