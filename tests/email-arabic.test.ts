/**
 * The Arabic emails, read as a reader reads them.
 *
 * The audit found that the layout was Arabic while the sentence inside it was
 * English: the event functions wrote English payloads and the queue rendered
 * them for whatever language the reader had chosen. These tests render the
 * emails the way the platform sends them and check the things a reader would
 * notice: English sentences of ours, the Arabic counted forms, dates in the
 * product's own digits, and values that are allowed to stay Latin.
 */

import { describe, test } from 'node:test';
import assert from 'node:assert/strict';

import { renderEmail } from '../server/email/templates.ts';

const ARABIC = /[\u0600-\u06FF]/;

/** The visible text of an email, one line per element. */
function textOf(html: string): string[] {
  return html
    .replace(/<style[\s\S]*?<\/style>/g, ' ')
    .replace(/<[^>]+>/g, '\n')
    .replace(/&amp;/g, '&')
    .replace(/&nbsp;/g, ' ')
    .replace(/&#39;/g, "'")
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);
}

/** Runs of three or more Latin words: a sentence rather than a name. */
function latinSentences(html: string): string[] {
  const runs = textOf(html).flatMap(
    (line) => line.match(/[A-Za-z][A-Za-z'’-]*(?:\s+[A-Za-z][A-Za-z'’-]*){2,}/g) ?? []
  );
  return [...new Set(runs)];
}

const LINE_CASES: Array<[string, Record<string, unknown>, string]> = [
  ['security_alert', { line: { key: 'security.password_changed' } }, 'تم تغيير كلمة المرور'],
  ['security_alert', { line: { key: 'security.email_changed' } }, 'تم تغيير بريد الدخول'],
  ['assessment_result', { line: { key: 'assessment.recorded', vars: { skill: 'SQL', score: 78 } } }, 'تم تسجيل تقييمك في SQL'],
  [
    'application_update',
    { line: { key: 'application.stage_changed', vars: { role: 'Data Analyst', company: 'Acme', stage: 'interview' } } },
    'انتقل طلبك إلى مرحلة مقابلة',
  ],
  ['learning_update', { line: { key: 'learning.completed' } }, 'أُضيف الإتمام إلى تقدّمك في التعلّم'],
  ['interview_update', { line: { key: 'interview.feedback', vars: { role: 'Data Analyst' } } }, 'ملاحظات مقابلتك التدريبية جاهزة للقراءة'],
  ['roadmap_update', { line: { key: 'roadmap.task_completed' } }, 'أُنجزت مهمة واحدة'],
  ['payment_confirmed', { line: { key: 'billing.payment_confirmed' } }, 'تم استلام دفعتك'],
  ['subscription_activated', { line: { key: 'billing.subscription_activated', vars: { planName: 'Pro' } } }, 'خطة Pro مُفعَّلة الآن'],
];

describe('an Arabic email says its sentence in Arabic', () => {
  for (const [template, payload, expected] of LINE_CASES) {
    test(`${template}: ${expected.slice(0, 34)}`, () => {
      const rendered = renderEmail({
        template,
        payload,
        locale: 'ar',
        preferencesUrl: 'https://aionvia.site/preferences',
      });
      assert.ok(rendered.html.includes(expected), `${template} did not render "${expected}"`);
      assert.deepEqual(latinSentences(rendered.html), [], `${template} left English in the Arabic body`);
      assert.deepEqual(latinSentences(rendered.text), [], `${template} left English in the text body`);
    });
  }

  test('the same payload renders English for an English reader', () => {
    const rendered = renderEmail({
      template: 'security_alert',
      payload: { line: { key: 'security.password_changed' } },
      locale: 'en',
      preferencesUrl: 'https://aionvia.site/preferences',
    });
    assert.ok(rendered.html.includes('Your password was changed'));
    assert.ok(!ARABIC.test(textOf(rendered.html).join(' ')));
  });
});

describe('dates, counts and values', () => {
  test('a date is written in the product\'s digits, not Arabic-Indic ones', () => {
    const rendered = renderEmail({
      template: 'opportunity_alert',
      payload: { title: 'AIESEC volunteering', deadline: '20 December 2026' },
      locale: 'ar',
      preferencesUrl: 'https://aionvia.site/preferences',
    });
    assert.ok(rendered.html.includes('20 ديسمبر 2026'));
    assert.ok(!/[\u0660-\u0669]/.test(rendered.html), 'Arabic-Indic digits in an Arabic email');
  });

  test('the time an event happened is a date a person reads', () => {
    const rendered = renderEmail({
      template: 'security_alert',
      payload: { line: { key: 'security.password_changed' }, occurredAt: '2026-12-12T09:40:00.000Z' },
      locale: 'ar',
      preferencesUrl: 'https://aionvia.site/preferences',
    });
    assert.ok(rendered.html.includes('12 ديسمبر 2026'));
    assert.ok(rendered.html.includes('UTC'));
    assert.ok(!rendered.html.includes('2026-12-12T09:40:00.000Z'));
  });

  test('the application stage is named in Arabic, the company and role stay names', () => {
    const rendered = renderEmail({
      template: 'application_update',
      payload: {
        line: { key: 'application.stage_changed', vars: { role: 'Data Analyst', company: 'Acme', stage: 'interview' } },
        stage: 'interview',
        company: 'Acme',
        role: 'Data Analyst',
      },
      locale: 'ar',
      preferencesUrl: 'https://aionvia.site/preferences',
    });
    assert.ok(rendered.html.includes('مقابلة'));
    assert.ok(!rendered.html.includes('>Interview<'));
    assert.ok(rendered.html.includes('Acme'));
  });

  test('a place the catalogue knows is named in Arabic', () => {
    const rendered = renderEmail({
      template: 'opportunity_alert',
      payload: { title: 'AIESEC volunteering', location: 'Cairo, Egypt' },
      locale: 'ar',
      preferencesUrl: 'https://aionvia.site/preferences',
    });
    assert.ok(rendered.html.includes('القاهرة، مصر'));
  });

  test('the score is printed once, not as a badge and a row', () => {
    const rendered = renderEmail({
      template: 'assessment_result',
      payload: { line: { key: 'assessment.recorded', vars: { skill: 'SQL', score: 78 } }, score: '78' },
      locale: 'ar',
      preferencesUrl: 'https://aionvia.site/preferences',
    });
    const lines = textOf(rendered.html);
    assert.equal(lines.filter((line) => line === 'الدرجة').length, 1);
  });
});
