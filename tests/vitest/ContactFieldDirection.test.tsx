/**
 * A phone number is a number, not a sentence.
 *
 * On an Arabic page everything inherits the page's right-to-left direction.
 * A phone number written as groups of digits — +20 102 705 3876 — is then laid
 * out right to left, and its groups come out in reverse: 3876 705 102 20+.
 * The number is wrong on the page, and a wrong number on a CV is worse than
 * any layout defect.
 *
 * Both renderers now give a contact field its own direction: a field with
 * Arabic letters in it reads the way the page reads, and a field without them
 * is laid out left to right. The PDF draws each field on its own, so the same
 * rule reaches the file.
 *
 * One more thing is needed in the browser and not in the file: the browser
 * splits a number at the spaces between its groups and, in Arabic-Indic
 * digits, lays the groups out in reverse even inside a left-to-right element.
 * The groups are therefore joined with non-breaking spaces for display, which
 * keeps the number in the order it was written.
 */

import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import React from 'react';

import { hasArabicLetters, keepNumberTogether } from '../../shared/aiLanguages';
import { CvTemplateRenderer } from '../../src/components/cv/templates/CvTemplateRenderer';
import { cvTemplateSample } from '../../shared/cvTemplateSample';

const phone = '+20 102 705 3876';
const arabicIndicPhone = '+٢٠ ١٠٢ ٧٠٥ ٣٨٧٦';

describe('the direction a contact field is written in', () => {
  it('a number has none of the letters of the page', () => {
    expect(hasArabicLetters(phone)).toBe(false);
    expect(hasArabicLetters(arabicIndicPhone)).toBe(false);
    expect(hasArabicLetters('layla.hassan@example.com')).toBe(false);
  });

  it('an Arabic address does', () => {
    expect(hasArabicLetters('القاهرة، مصر')).toBe(true);
    expect(hasArabicLetters('القاهرة، مصر 2024')).toBe(true);
  });

  it('a number keeps its groups together, so they cannot be reordered', () => {
    expect(keepNumberTogether(phone)).toBe('+20\u00A0102\u00A0705\u00A03876');
    expect(keepNumberTogether(phone).replace(/\u00A0/g, ' ')).toBe(phone);
  });

  it('the CV paper lays the number out left to right on an Arabic page', () => {
    const sample = cvTemplateSample('ar');
    const cv = { ...sample, phone };
    const { container } = render(
      <div dir="rtl">
        <CvTemplateRenderer cv={cv} language="ar" templateId={cv.templateId} />
      </div>
    );

    const number = Array.from(container.querySelectorAll('span')).find(
      (node) => node.children.length === 0 && node.textContent === keepNumberTogether(phone)
    );
    expect(number).toBeTruthy();
    expect(number?.getAttribute('dir')).toBe('ltr');

    const address = Array.from(container.querySelectorAll('span')).find(
      (node) => node.children.length === 0 && node.textContent === sample.location
    );
    expect(address).toBeTruthy();
    expect(address?.getAttribute('dir')).toBe('auto');
  });

  it('the Arabic-Indic number is held together the same way', () => {
    const sample = cvTemplateSample('ar');
    const cv = { ...sample, phone: arabicIndicPhone };
    const { container } = render(
      <div dir="rtl">
        <CvTemplateRenderer cv={cv} language="ar" templateId={cv.templateId} />
      </div>
    );

    const number = Array.from(container.querySelectorAll('span')).find(
      (node) =>
        node.children.length === 0 && node.textContent === keepNumberTogether(arabicIndicPhone)
    );
    expect(number).toBeTruthy();
    expect(number?.getAttribute('dir')).toBe('ltr');
  });
});
