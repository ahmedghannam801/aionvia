/**
 * What the assistant is told about cost.
 *
 * The product is free and the AI actions are unlimited: there is no token, no
 * credit, no balance and no daily allowance. The assistant used to be told
 * about an allowance, and it answered "no payment or tokens are needed" on one
 * screen while the studio showed a countdown on another. One story now.
 */

import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { PLATFORM_KNOWLEDGE } from '../server/ai/platformKnowledge.ts';

function knowledgeText(): string {
  return PLATFORM_KNOWLEDGE.map((entry) => `${entry.title}\n${entry.facts.join('\n')}`).join('\n');
}

describe('the assistant and what AI actions cost', () => {
  test('it is told that nothing is charged and nothing is limited', () => {
    const text = knowledgeText();
    assert.match(text, /nothing is charged/i);
    assert.match(text, /never refused for want of a balance|free and unlimited/i);
  });

  test('it is told to quote no limit, balance or allowance', () => {
    const text = knowledgeText();
    assert.match(text, /must never quote a price, a plan, a balance or a limit/i);
  });

  test('no entry still describes a daily allowance or a countdown', () => {
    const text = knowledgeText();
    assert.doesNotMatch(text, /three AI writes/i);
    assert.doesNotMatch(text, /twenty-four hour window/i);
    assert.doesNotMatch(text, /comes back on its own/i);
  });
});
