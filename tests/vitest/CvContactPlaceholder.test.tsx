/**
 * A CV never prints a phone number that reaches nobody.
 *
 * A profile can still carry a seeded value from an older version of the app:
 * "0000 000 0000" in the phone field. The paper printed it, and so did the
 * PDF and the Word file, because all three are drawn from the same document.
 * A CV with no phone line looks deliberate; a CV with a number nobody answers
 * looks careless, and it is the candidate who looks it.
 *
 * The rule is narrow on purpose: a value made only of zeros and phone
 * punctuation, or one of the few stand-ins people type for "nothing here", is
 * dropped. Anything with a real digit in it is printed, because hiding a way
 * to reach someone is the worse mistake.
 */

import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import React from 'react';

import { buildCvTemplateDocument, contactValues, isPlaceholderContact } from '../../shared/cvTemplateDocument';
import { cvTemplateSample } from '../../shared/cvTemplateSample';
import { CvTemplateRenderer } from '../../src/components/cv/templates/CvTemplateRenderer';

describe('a placeholder contact value', () => {
  it('is recognised in the shapes a seed leaves behind', () => {
    for (const value of ['0000 000 0000', '000-000-0000', '+0 000 000 0000', '00000000000', 'N/A', 'n/a', 'TBD', '—', '', '   ']) {
      expect(isPlaceholderContact(value)).toBe(true);
    }
  });

  it('is not recognised in a number someone can actually answer', () => {
    for (const value of ['+20 102 705 3876', '0102 705 3876', '+1 (555) 010-0199', 'layla@example.com', 'Cairo, Egypt']) {
      expect(isPlaceholderContact(value)).toBe(false);
    }
  });

  it('is dropped from the contact values, and the real ones stay', () => {
    expect(
      contactValues({
        email: 'ahmedghannam801@gmail.com',
        phone: '0000 000 0000',
        location: 'Cairo, Egypt',
      })
    ).toEqual(['ahmedghannam801@gmail.com', 'Cairo, Egypt']);
  });
});

describe('the CV paper', () => {
  it('prints the address and the email, and no placeholder phone', () => {
    const sample = cvTemplateSample('en');
    const cv = { ...sample, phone: '0000 000 0000' };
    const document = buildCvTemplateDocument(cv, 'en');

    expect(document.headerContact).not.toContain('0000 000 0000');
    expect(document.headerContact).toContain('layla.hassan@example.com');

    const { container } = render(
      <div>
        <CvTemplateRenderer cv={cv} language="en" templateId={cv.templateId} />
      </div>
    );
    expect(container.textContent).not.toContain('0000 000 0000');
    expect(container.textContent).toContain('layla.hassan@example.com');
  });

  it('still prints a real name and a number that reaches someone', () => {
    const sample = cvTemplateSample('en');
    const cv = { ...sample, fullName: 'Ahmed Ebrahim', phone: '+20 102 705 3876' };
    const document = buildCvTemplateDocument(cv, 'en');
    expect(document.headerContact).toContain('+20 102 705 3876');
    expect(document.fullName).toBe('Ahmed Ebrahim');

    const { container } = render(
      <div>
        <CvTemplateRenderer cv={cv} language="en" templateId={cv.templateId} />
      </div>
    );
    expect(container.textContent).toContain('Ahmed Ebrahim');
    // The paper holds a number's groups together with non-breaking spaces so
    // the browser cannot reorder them; the assertion reads the text the way a
    // person does, with ordinary spaces.
    expect(container.textContent?.replace(/\u00A0/g, ' ')).toContain('+20 102 705 3876');
  });
});
