/**
 * A failed generation has to say why.
 *
 * Every failure used to answer with the same word, so a refused model, an
 * outage and an unreadable answer were indistinguishable from outside and the
 * fix became guesswork. The reason now travels with the failure, and the text
 * that reaches the browser never carries the prompt or the candidate's record.
 */

import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describeAiFailure } from '../server/cv/jobDescription.ts';

const REPO_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const read = (path: string) => readFileSync(join(REPO_ROOT, path), 'utf8');

describe('the reason a generation failed', () => {
  test('it names the provider status and the message', () => {
    const error = Object.assign(new Error('model gemini-9 does not exist'), { status: 404 });
    const detail = describeAiFailure(error);
    assert.match(detail, /status 404/);
    assert.match(detail, /does not exist/);
  });

  test('it is short enough to send to a browser', () => {
    const error = new Error('x'.repeat(5000));
    assert.ok(describeAiFailure(error).length <= 200);
  });

  test('it survives something that is not an Error', () => {
    assert.match(describeAiFailure('boom'), /boom/);
  });
});

describe('the route reports the reason', () => {
  const app = read('app.ts');
  const route = app.slice(
    app.indexOf("app.post('/api/cv/job-description/generate'"),
    app.indexOf("app.post('/api/cv/job-description/generate'") + 6000
  );

  test('the failure carries a reason instead of one word for everything', () => {
    assert.match(route, /reason: outcome\.reason/);
    assert.doesNotMatch(route, /code: 'invalid_response'/);
  });
});
