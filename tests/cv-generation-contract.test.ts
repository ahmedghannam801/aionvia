/**
 * The tailored CV has to survive the model's answer.
 *
 * "Write my CV for this job" answered 503 invalid_response on production and
 * charged the AI edit for it (audit Section 24.1). Two things in the read path
 * turned a usable answer into a total failure: the answer was parsed with a
 * bare JSON.parse, so a fenced or prose-wrapped object threw, and the payload
 * was rejected outright when one entry lacked the id the prompt asked for.
 */

import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { extractJsonObject, parseAtsCvPayload } from '../shared/jobDescription.ts';

const REPO_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const read = (path: string) => readFileSync(join(REPO_ROOT, path), 'utf8');

describe('reading the model answer', () => {
  test('a plain object is read as it is', () => {
    assert.deepEqual(extractJsonObject('{"headline":"Trainer"}'), { headline: 'Trainer' });
  });

  test('an object inside a code fence is read', () => {
    assert.deepEqual(extractJsonObject('```json\n{"headline":"Trainer"}\n```'), {
      headline: 'Trainer',
    });
  });

  test('an object after a sentence of prose is read', () => {
    assert.deepEqual(
      extractJsonObject('Here is the CV you asked for:\n{"headline":"Trainer"}'),
      { headline: 'Trainer' }
    );
  });

  test('an answer with no object is not read', () => {
    assert.equal(extractJsonObject('I could not do that.'), null);
    assert.equal(extractJsonObject(''), null);
  });
});

describe('reading the CV payload', () => {
  test('entries without the id the prompt asked for are dropped, not fatal', () => {
    const parsed = parseAtsCvPayload({
      headline: 'Customer Care Trainer',
      experiences: [
        { role: 'AI Intern', bullets: ['Built a retrieval pipeline.'] },
        { id: 'exp-1', bullets: ['Delivered training to five departments.'] },
      ],
    });
    assert.ok(parsed, 'the answer must still be usable');
    assert.deepEqual(parsed!.experiences, [
      { id: 'exp-1', bullets: ['Delivered training to five departments.'] },
    ]);
  });

  test('a bullet list written as one string is read as one bullet', () => {
    const parsed = parseAtsCvPayload({
      experiences: [{ id: 'exp-1', bullets: 'Delivered training to five departments.' }],
    });
    assert.deepEqual(parsed!.experiences[0].bullets, ['Delivered training to five departments.']);
  });

  test('a numeric id is read as its text', () => {
    const parsed = parseAtsCvPayload({ projects: [{ id: 7, bullets: ['Built a hub.'] }] });
    assert.equal(parsed!.projects[0].id, '7');
  });

  test('nothing to read is still a failure', () => {
    assert.equal(parseAtsCvPayload(null), null);
    assert.equal(parseAtsCvPayload('nope'), null);
    assert.equal(parseAtsCvPayload([]), null);
  });
});

describe('the generation gives itself room and a second chance', () => {
  const server = read('server/cv/jobDescription.ts');

  test('it asks for enough output tokens for a whole CV', () => {
    assert.match(server, /maxOutputTokens:\s*8192/);
  });

  test('it retries once when the answer is not JSON', () => {
    assert.match(server, /asking once more/);
    assert.match(server, /could not be read as JSON/);
  });
});

describe('a failed generation does not take an AI edit', () => {
  const app = read('app.ts');
  const route = app.slice(
    app.indexOf("app.post('/api/cv/job-description/generate'"),
    app.indexOf("app.post('/api/cv/job-description/generate'") + 6000
  );

  test('the allowance is taken only after the CV exists', () => {
    const generated = route.indexOf('generateAtsCvContent(');
    const claimed = route.indexOf('claimCvAiEdit(');
    assert.ok(generated > 0, 'the route must still generate the CV');
    assert.ok(claimed > generated, 'the edit must be taken after the CV is written');
  });

  test('the route no longer depends on a refund to be fair', () => {
    assert.doesNotMatch(route, /refundCvAiEdit\(/);
  });
});
