/**
 * The preview and the PDF decide a paragraph's direction the same way.
 *
 * The screen lets each piece of user text decide its own direction with
 * `dir="auto"`: the first strong character wins, and text with no strong
 * character falls back to the page. The PDF used to use a different rule —
 * "right to left unless there is no Arabic in it at all" — which agrees with
 * the screen on a pure English bullet and on a pure Arabic one, and disagrees
 * on a bullet that starts in English and continues in Arabic. A candidate who
 * saw the same bullet laid out two ways in the preview and in the downloaded
 * file would have found a bug.
 *
 * These tests pin the rule the PDF now shares with the screen.
 */

import { describe, expect, it } from 'vitest';

import { firstStrongDirection, paragraphDirectionFor } from '../../src/lib/pdf/bidi';

describe('the direction a paragraph reads in', () => {
  it('takes the first strong character, the way dir="auto" does', () => {
    expect(firstStrongDirection('Completed 120-hour AI for Business program.')).toBe('ltr');
    expect(firstStrongDirection('قادت فريقًا من أربعة مهندسين.')).toBe('rtl');
    expect(firstStrongDirection('2024 — Completed the program.')).toBe('ltr');
    expect(firstStrongDirection('١٢ مارس — بدأت العمل.')).toBe('rtl');
  });

  it('has no opinion when the text has no strong character', () => {
    expect(firstStrongDirection('2024 — 2025')).toBeNull();
    expect(firstStrongDirection('87.5%')).toBeNull();
    expect(firstStrongDirection('')).toBeNull();
  });

  it('a bullet that starts in English stays left to right on an Arabic page', () => {
    expect(paragraphDirectionFor('Completed 120-hour program — شهادة معتمدة.', true)).toBe(false);
  });

  it('a bullet that starts in Arabic stays right to left on an Arabic page', () => {
    expect(paragraphDirectionFor('قادت فريقًا من أربعة مهندسين — 28% تحسّن.', true)).toBe(true);
  });

  it('text with no strong character follows the page', () => {
    expect(paragraphDirectionFor('2024 — 2025', true)).toBe(true);
    expect(paragraphDirectionFor('2024 — 2025', false)).toBe(false);
  });

  it('a paragraph with no Arabic in it is still left to right on an Arabic page', () => {
    expect(paragraphDirectionFor('Studied ML, Deep Learning and RAG systems.', true)).toBe(false);
  });
});
