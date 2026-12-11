/**
 * The liveness endpoint answers a stranger with liveness, and nothing else.
 *
 * This is one of the few routes that answer without a session, so what it says
 * is read by anyone who asks. It used to say which AI providers were
 * configured, which model was active, and which environment variables the
 * server reads — a map of the platform's internals handed out for free and
 * without a trace. This file holds the answer to the only question the
 * endpoint exists to answer.
 */

import assert from 'node:assert/strict';
import { after, before, describe, test } from 'node:test';
import { findFreePort, startServer } from './server-harness.mjs';

/** The server this file starts, and stops again. */
let server: { baseUrl: string; stop: () => Promise<void> };

before(async () => {
  server = await startServer({ port: await findFreePort() });
});

after(async () => {
  await server?.stop();
});

describe('GET /api/health', () => {
  test('answers a stranger with the status and a timestamp', async () => {
    const response = await fetch(`${server.baseUrl}/api/health`);
    assert.equal(response.status, 200);

    const body = await response.json();
    assert.deepEqual(
      Object.keys(body).sort(),
      ['status', 'timestamp'],
      'the liveness endpoint must publish nothing but liveness'
    );
    assert.equal(body.status, 'ok');
    assert.ok(
      Number.isFinite(Date.parse(String(body.timestamp))),
      'the timestamp must be a date a client can read'
    );
  });

  test('does not name the providers, the model or the configuration', async () => {
    const response = await fetch(`${server.baseUrl}/api/health`);
    const text = JSON.stringify(await response.json()).toLowerCase();
    for (const leak of ['gemini', 'openrouter', 'apikey', 'flash', 'providers', 'model']) {
      assert.ok(!text.includes(leak), `the public body must not mention ${leak}`);
    }
  });
});
