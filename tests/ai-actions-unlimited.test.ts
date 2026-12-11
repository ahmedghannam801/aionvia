/**
 * No AI action can be refused for want of a credit.
 *
 * Credits were removed from the product: no counters, no daily limits, no
 * lockouts. The routes that gated on them, the endpoint that reported the
 * balance, and the badge that showed the countdown are gone, and this holds
 * them out so a later change cannot quietly put a counter back in front of a
 * candidate.
 */

import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const REPO_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const read = (path: string) => readFileSync(join(REPO_ROOT, path), 'utf8');

describe('AI routes are not gated', () => {
  const app = read('app.ts');

  test('no route asks for a credit before it runs', () => {
    for (const marker of ['requireCredits', 'consumeAiBudget', 'tryConsumeAiBudget', 'markAiCreditCompleted']) {
      assert.equal(app.includes(marker), false, `${marker} must be gone from the routes`);
    }
  });

  test('no route can answer with a quota error', () => {
    for (const marker of ['cvAiEditLimitResponse', 'CvAiQuotaUnavailableError', 'ai_daily_budget', 'INSUFFICIENT_CREDITS']) {
      assert.equal(app.includes(marker), false, `${marker} must be gone from the routes`);
    }
  });

  test('the allowance endpoint and the balance endpoints are gone', () => {
    assert.equal(app.includes('/api/cv/ai-quota'), false);
    const subscriptions = read('server/subscriptions/routes.ts');
    for (const route of ['/api/credits/balance', '/api/credits/history', '/api/credits/daily/claim']) {
      assert.equal(subscriptions.includes(route), false, `${route} must be gone`);
    }
  });

  test('the studio no longer shows a count of AI edits', () => {
    assert.equal(existsSync(join(REPO_ROOT, 'src/components/cv/CvStudioAiQuotaBadge.tsx')), false);
    assert.equal(read('src/components/views/CVStudioView.tsx').includes('CvStudioAiQuotaBadge'), false);
    for (const file of ['src/components/cv/JobDescriptionPanel.tsx', 'src/components/cv/AiAssist.tsx', 'src/components/cv/HeadlineSuggestions.tsx']) {
      const source = read(file);
      assert.equal(source.includes('isCvAiEditLocked'), false, `${file} must not lock on an allowance`);
      assert.equal(source.includes('AI edits for today'), false, `${file} must not carry the allowance copy`);
    }
  });

  test('the client keeps no credit store or quota client', () => {
    for (const file of ['src/lib/creditsStore.ts', 'src/lib/creditsApi.ts', 'src/lib/cvQuotaApi.ts', 'src/lib/creditActivity.ts']) {
      assert.equal(existsSync(join(REPO_ROOT, file)), false, `${file} must be gone`);
    }
  });
});
