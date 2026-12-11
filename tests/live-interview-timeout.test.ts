/**
 * A start that stalls has to say so.
 *
 * The microphone request is answered by the browser, and a browser that cannot
 * ask — no device, a refused permission, an embedded view — leaves the request
 * pending instead of failing it. The panel then said "Connected" while showing
 * "Connecting to the interviewer…" and nothing ever happened: no error, no
 * transcript, no way to tell whether it was still trying. Both waits are capped
 * now and the reason is stated.
 */

import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import { withTimeout } from '../src/lib/liveInterviewClient.ts';

const REPO_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const read = (path: string) => readFileSync(join(REPO_ROOT, path), 'utf8');

describe('a wait that is capped', () => {
  test('the work is returned when it answers in time', async () => {
    const value = await withTimeout(Promise.resolve('grant'), 1000, 'too slow');
    assert.equal(value, 'grant');
  });

  test('the work keeps its own error', async () => {
    await assert.rejects(
      withTimeout(Promise.reject(new Error('NotAllowedError')), 1000, 'too slow'),
      /NotAllowedError/
    );
  });

  test('a wait that never answers is rejected with the stated reason', async () => {
    await assert.rejects(withTimeout(new Promise(() => {}), 10, 'The microphone did not answer.'), {
      message: 'The microphone did not answer.',
    });
  });

  test('the reason is marked as a timeout, so it is not reworded on the way out', async () => {
    await assert.rejects(withTimeout(new Promise(() => {}), 10, 'too slow'), {
      name: 'TimeoutError',
    });
  });
});

describe('the live interview cannot hang', () => {
  const client = read('src/lib/liveInterviewClient.ts');

  test('the microphone request is capped', () => {
    assert.match(client, /withTimeout\(\s*navigator\.mediaDevices\.getUserMedia/);
    assert.match(client, /MICROPHONE_TIMEOUT_MS/);
  });

  test('the session opening is capped', () => {
    assert.match(client, /withTimeout\(\s*this\.ai\.live\.connect/);
    assert.match(client, /SESSION_TIMEOUT_MS/);
  });

  test('a late session does not reopen a start that already failed', () => {
    assert.match(client, /onopen: \(\) => \{\s*if \(this\.stopped\) return;/);
  });
});

describe('the panel tells the truth about the connection', () => {
  const panel = read('src/components/interviews/LiveInterviewPanel.tsx');

  test('a session that is still opening is not called connected', () => {
    assert.match(panel, /const connecting = state === 'connecting';/);
    assert.match(panel, /\{connecting\s*\?\s*t\('Connecting'\)/);
    assert.doesNotMatch(panel, /\{live \? t\('Connected'\)/);
  });
});
