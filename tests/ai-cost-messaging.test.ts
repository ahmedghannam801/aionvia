/**
 * What the assistant is told about cost.
 *
 * Copilot told the candidate "Everything on Aionvia is open to you right now,
 * and no payment or tokens are needed", while CV Studio on the same account
 * showed "AI edits today: 3/3 remaining". A student cannot tell whether the AI
 * is limited (audit ISS-29). The knowledge the assistant is given has to state
 * both halves of the truth: nothing is charged, and the AI writes in CV Studio
 * carry a daily allowance that resets.
 */

import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { PLATFORM_KNOWLEDGE } from '../server/ai/platformKnowledge.ts';
import { CV_AI_EDIT_LIMIT } from '../shared/cvAiQuota.ts';

function factsOf(id: string): string {
  const entry = PLATFORM_KNOWLEDGE.find((item) => item.id === id);
  assert.ok(entry, `the knowledge base must still carry the "${id}" entry`);
  return entry.facts.join('\n');
}

describe('the assistant and what AI actions cost', () => {
  test('it never claims that no action is limited', () => {
    const tokens = factsOf('tokens');
    assert.doesNotMatch(tokens, /nothing is charged, so no action costs a token/i);
    assert.doesNotMatch(tokens, /no payment or tokens are needed/i);
  });

  test('it states the CV Studio allowance and that it comes back', () => {
    const tokens = factsOf('tokens');
    assert.match(tokens, new RegExp(`${CV_AI_EDIT_LIMIT} AI writes`), 'the allowance must be named');
    assert.match(tokens, /twenty-four hour/i, 'the window must be named');
    assert.match(tokens, /comes back|resets/i, 'the reset must be stated');
  });

  test('it keeps the free half of the truth', () => {
    const tokens = factsOf('tokens');
    assert.match(tokens, /nothing is charged/i);
  });
});
