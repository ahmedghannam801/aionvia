/**
 * Text the candidate wrote carries its own direction.
 *
 * The interface reads right to left in Arabic. An English sentence inside one
 * of those paragraphs is laid out left to right, correctly, but the full stop
 * at its end has no direction of its own, so it takes the paragraph's and
 * lands at the far left of the line: ".Completed 120-hour AI for Business
 * program" on the profile, and the same dot in the same place on the CV.
 *
 * The fix is to let each piece of user text decide its own direction and
 * isolate it from the page: `dir="auto"`. These tests pin it where the text is
 * drawn, including the CV paper that the PDF and the Word file are built from.
 */

import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import React from 'react';

import { UserText } from '../../src/components/ui/UserText';
import { CvTemplateRenderer } from '../../src/components/cv/templates/CvTemplateRenderer';
import { cvTemplateSample } from '../../shared/cvTemplateSample';

const englishBullet = 'Completed 120-hour AI for Business program (Score: 87.5%).';

describe('user text on a page that reads right to left', () => {
  it('decides its own direction, whatever the page around it says', () => {
    const { container } = render(
      <div dir="rtl">
        <UserText>{englishBullet}</UserText>
      </div>
    );
    const node = container.querySelector('[dir="auto"]');
    expect(node).not.toBeNull();
    expect(node?.textContent).toBe(englishBullet);
  });

  it('can be drawn as the element the layout needs', () => {
    const { container } = render(
      <ul>
        <UserText as="li">{englishBullet}</UserText>
      </ul>
    );
    expect(container.querySelector('li')?.getAttribute('dir')).toBe('auto');
  });

  it('the CV paper isolates an English bullet inside an Arabic document', () => {
    // An Arabic CV whose first entry carries a bullet the candidate typed in
    // English, which is the case that produced the stray dot on the page.
    const sample = cvTemplateSample('ar');
    const cv = {
      ...sample,
      experiences: sample.experiences.map((entry, index) =>
        index === 0 ? { ...entry, bullets: [englishBullet, ...entry.bullets] } : entry
      ),
    };
    const { container } = render(
      <div dir="rtl">
        <CvTemplateRenderer cv={cv} language="ar" templateId={cv.templateId} />
      </div>
    );

    const bullet = Array.from(container.querySelectorAll('*')).find(
      (node) => node.children.length === 0 && node.textContent === englishBullet
    );
    expect(bullet).toBeTruthy();
    expect(bullet?.getAttribute('dir')).toBe('auto');
  });
});
