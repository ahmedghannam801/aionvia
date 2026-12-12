/**
 * The paper has to stay inside its frame, in either interface language.
 *
 * The sheet is drawn at its real A4 width (794px) and scaled down to the room
 * the screen has. In a right-to-left interface the sheet was laid out from the
 * right edge of the frame, and scaling it from the top-left corner moved it a
 * whole sheet's width to the left: the document was drawn, the frame was
 * empty, and a candidate on a phone saw a blank white preview after choosing a
 * template.
 *
 * jsdom does not lay anything out, so what is pinned here is the rule that
 * makes the geometry independent of the interface language: the frame is a
 * left-to-right box, and the sheet scales from its top-left corner. The
 * document inside carries its own direction.
 */

import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import React from 'react';

import { CvPreview } from '../../src/components/cv/CvPreview';
import { cvTemplateSample } from '../../shared/cvTemplateSample';

function frameOf(container: HTMLElement): HTMLElement {
  const frame = container.querySelector('[data-cv-paper-frame]');
  if (!frame) throw new Error('no paper frame rendered');
  return frame as HTMLElement;
}

describe('the CV preview frame', () => {
  it('is a left-to-right box even when the interface is Arabic', () => {
    const { container } = render(<CvPreview cv={cvTemplateSample('ar')} language="ar" />);
    expect(frameOf(container).style.direction).toBe('ltr');
  });

  it('scales the sheet from its top-left corner', () => {
    const { container } = render(<CvPreview cv={cvTemplateSample('en')} language="en" />);
    const sheet = container.querySelector('[data-cv-paper-scale]') as HTMLElement;
    expect(sheet).toBeTruthy();
    expect(sheet.style.transformOrigin).toBe('left top');
  });

  it('keeps the document direction inside the box', () => {
    const { container } = render(<CvPreview cv={cvTemplateSample('ar')} language="ar" />);
    const document_ = container.querySelector('[data-cv-print]') as HTMLElement;
    expect(document_).toBeTruthy();
    expect(document_.getAttribute('dir')).toBe('rtl');
  });
});
