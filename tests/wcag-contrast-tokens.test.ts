/**
 * The colours the product paints text on.
 *
 * The primary call to action measured 3.27:1 — white on #E46B18 at 12px — and
 * the eyebrow and journey numerals measured 3.92:1, both under the 4.5:1 WCAG
 * AA needs for text that size (audit ISS-07). This holds the tokens to the
 * standard rather than to a screenshot, so a later palette change cannot
 * quietly put the CTA back under it.
 */

import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const REPO_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const css = readFileSync(join(REPO_ROOT, 'src', 'index.css'), 'utf8');

function block(selector: string): string {
  const start = css.indexOf(selector);
  assert.ok(start >= 0, `src/index.css must declare ${selector}`);
  const end = css.indexOf('\n  }', start);
  assert.ok(end > start, `the ${selector} block must be closed`);
  return css.slice(start, end);
}

function token(scope: string, name: string): string {
  const found = scope.match(new RegExp(`--${name}:\\s*(#[0-9A-Fa-f]{6})\\b`));
  assert.ok(found, `--${name} must be a hex colour in this block`);
  return found![1];
}

function channel(value: number): number {
  const v = value / 255;
  return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
}

function luminance(hex: string): number {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

function ratio(a: string, b: string): number {
  const [high, low] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (high + 0.05) / (low + 0.05);
}

const AA_TEXT = 4.5;

describe('text colours meet WCAG AA', () => {
  const light = block(':root {');
  const dark = block('\n  .dark {');

  test('the primary call to action carries its label', () => {
    const background = token(light, 'color-primary');
    const label = token(light, 'color-on-primary');
    assert.ok(
      ratio(label, background) >= AA_TEXT,
      `white on ${background} is ${ratio(label, background).toFixed(2)}:1, under ${AA_TEXT}:1`
    );
  });

  test('and so does the hover state', () => {
    const background = token(light, 'color-primary-hover');
    const label = token(light, 'color-on-primary');
    assert.ok(
      ratio(label, background) >= AA_TEXT,
      `white on the hover fill ${background} is ${ratio(label, background).toFixed(2)}:1`
    );
  });

  test('the accent text is readable on both surfaces', () => {
    const text = token(light, 'color-primary-text');
    for (const surface of ['color-background', 'color-surface']) {
      const background = token(light, surface);
      assert.ok(
        ratio(text, background) >= AA_TEXT,
        `${text} on ${background} is ${ratio(text, background).toFixed(2)}:1`
      );
    }
  });

  test('the dark theme meets it too', () => {
    const background = token(dark, 'color-primary');
    const label = token(dark, 'color-on-primary');
    assert.ok(ratio(label, background) >= AA_TEXT, `dark CTA is ${ratio(label, background).toFixed(2)}:1`);
    const text = token(dark, 'color-primary-text');
    const surface = token(dark, 'color-background');
    assert.ok(ratio(text, surface) >= AA_TEXT, `dark accent text is ${ratio(text, surface).toFixed(2)}:1`);
  });
});
