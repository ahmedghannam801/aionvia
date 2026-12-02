/**
 * Observability Tests
 *
 * The measurements are the thing an operator reads when the platform is not
 * behaving, so they have to be right about two things: they have to be
 * complete, and they must not carry anything that identifies a person or a
 * secret.
 *
 * The tests below cover the measurement itself, the request middleware that
 * produces it, and the cache policy of the routes — because a cached response
 * is a measurement that was taken and thrown away, and a cache that holds
 * somebody's data is a leak that no amount of good instrumentation excuses.
 */

import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { metrics, metricsSnapshot, resetMetrics, logEvent } from '../server/observability/telemetry.ts';
import { requestTelemetry } from '../server/observability/request.ts';

const REPO_ROOT = join(import.meta.dirname, '..');
const appSource = readFileSync(join(REPO_ROOT, 'app.ts'), 'utf-8');
const headersSource = readFileSync(join(REPO_ROOT, 'public', '_headers'), 'utf-8');

/** A response that behaves enough like Express's for the middleware. */
function fakeResponse() {
  const listeners: Array<() => void> = [];
  const headers: Record<string, string> = {};
  return {
    statusCode: 200,
    headers,
    on(event: string, listener: () => void) {
      if (event === 'finish') listeners.push(listener);
      return this;
    },
    setHeader(name: string, value: string) {
      headers[name] = value;
    },
    finish() {
      for (const listener of listeners) listener();
    },
  };
}

/** A request that behaves enough like Express's for the middleware. */
function fakeRequest(method: string, path: string, route?: string) {
  const request: Record<string, unknown> = {
    method,
    path,
    originalUrl: path,
    baseUrl: '',
    headers: {},
    ip: '10.0.0.1',
  };
  if (route) request.route = { path: route };
  return request;
}

describe('the measurements', () => {
  test('a counter counts, and forgets when it is reset', () => {
    resetMetrics();
    metrics.httpRequests.inc({ method: 'GET', route: '/api/health' });
    metrics.httpRequests.inc({ method: 'GET', route: '/api/health' });
    metrics.httpRequests.inc({ method: 'POST', route: '/api/cvs' });

    assert.equal(metrics.httpRequests.get({ method: 'GET', route: '/api/health' }), 2);
    assert.equal(metrics.httpRequests.get({ method: 'POST', route: '/api/cvs' }), 1);
    assert.equal(metrics.httpRequests.get({ method: 'GET', route: '/api/other' }), 0);

    resetMetrics();
    assert.equal(metrics.httpRequests.get({ method: 'GET', route: '/api/health' }), 0);
  });

  test('the labels of a measurement do not depend on their order', () => {
    resetMetrics();
    metrics.httpRequests.inc({ method: 'GET', route: '/api/health' });
    metrics.httpRequests.inc({ route: '/api/health', method: 'GET' });
    assert.equal(metrics.httpRequests.get({ method: 'GET', route: '/api/health' }), 2);
  });

  test('a timer keeps the shape of the durations it saw', () => {
    resetMetrics();
    metrics.httpDuration.observe(100, { route: '/api/health' });
    metrics.httpDuration.observe(300, { route: '/api/health' });

    const snapshot = metrics.httpDuration.snapshot();
    const state = snapshot['route=/api/health'];
    assert.ok(state);
    assert.equal(state.count, 2);
    assert.equal(state.totalMs, 400);
    assert.equal(state.minMs, 100);
    assert.equal(state.maxMs, 300);
    assert.equal(state.avgMs, 200);
  });

  test('the snapshot carries every family of measurement', () => {
    resetMetrics();
    const snapshot = metricsSnapshot();
    for (const family of ['http', 'ai', 'database', 'rateLimit', 'jobs']) {
      assert.ok(snapshot[family], `${family} must be in the snapshot`);
    }
  });

  test('an event is written as one line of JSON', () => {
    const written: string[] = [];
    const original = console.log;
    console.log = (line: unknown) => {
      written.push(String(line));
    };
    try {
      logEvent('a_test_event', { aNumber: 1, aWord: 'two' });
    } finally {
      console.log = original;
    }

    assert.equal(written.length, 1);
    assert.ok(!written[0].includes('\n'), 'the event must be one line');
    const parsed = JSON.parse(written[0]);
    assert.equal(parsed.event, 'a_test_event');
    assert.equal(parsed.aNumber, 1);
    assert.ok(parsed.at, 'the event must say when it happened');
  });
});

describe('the request measurement', () => {
  test('a request is counted, timed and described by its route template', () => {
    resetMetrics();
    const req = fakeRequest('GET', '/api/cvs/8f2c-1234', '/api/cvs/:id');
    const res = fakeResponse();

    requestTelemetry(req as never, res as never, () => {});
    res.finish();

    assert.equal(metrics.httpRequests.get({ method: 'GET', route: '/api/cvs/:id', status: '2xx' }), 1);
    assert.equal(metrics.httpErrors.get({ method: 'GET', route: '/api/cvs/:id', status: '2xx' }), 0);
  });

  test('a failed request is counted as an error', () => {
    resetMetrics();
    const req = fakeRequest('GET', '/api/cvs', '/api/cvs');
    const res = fakeResponse();
    res.statusCode = 500;

    requestTelemetry(req as never, res as never, () => {});
    res.finish();

    assert.equal(metrics.httpErrors.get({ method: 'GET', route: '/api/cvs', status: '5xx' }), 1);
  });

  test('a refused request is counted as refused, not as a failure', () => {
    resetMetrics();
    const req = fakeRequest('GET', '/api/account/change-password', '/api/account/change-password');
    const res = fakeResponse();
    res.statusCode = 429;

    requestTelemetry(req as never, res as never, () => {});
    res.finish();

    assert.equal(metrics.httpRateLimited.get({ route: '/api/account/change-password' }), 1);
    assert.equal(metrics.httpErrors.get({ method: 'GET', route: '/api/account/change-password', status: '4xx' }), 0);
  });

  test('the measurement never carries the query string', () => {
    resetMetrics();
    // Express keeps the path and the query apart: `req.path` is the path
    // alone, and the query string only ever appears in `originalUrl`.
    const req = fakeRequest('GET', '/api/learning/search');
    (req as Record<string, unknown>).originalUrl = '/api/learning/search?q=my-secret-cv';
    const res = fakeResponse();

    requestTelemetry(req as never, res as never, () => {});
    res.finish();

    const snapshot = metricsSnapshot();
    const routes = Object.keys((snapshot.http as { requests: Record<string, number> }).requests);
    for (const route of routes) {
      assert.ok(!route.includes('secret'), 'a query string must never become a label');
      assert.ok(!route.includes('?'), 'a query string must never become a label');
    }
  });
});

describe('the cache policy', () => {
  test('the private answers are never stored by a cache', () => {
    // The authenticated routes set `no-store` in the middleware that runs
    // before every one of them.
    assert.match(
      readFileSync(join(REPO_ROOT, 'server', 'auth', 'require-auth.ts'), 'utf-8'),
      /setHeader\('Cache-Control', 'no-store'\)/
    );
  });

  test('the public pages are worth keeping at the edge', () => {
    // Without `s-maxage` a shared cache has no permission to keep the page,
    // and every crawler hit re-renders it.
    assert.match(appSource, /s-maxage=300/);
    assert.match(appSource, /stale-while-revalidate=600/);
  });

  test('the answers that must never be cached say so', () => {
    // The health check, the username oracle and the public profile.
    const health = appSource.indexOf("app.get('/api/health'");
    const username = appSource.indexOf("app.get('/api/profile/check-username'");
    const profile = appSource.indexOf("app.get('/api/profile/public/:username'");

    assert.ok(health > -1 && username > -1 && profile > -1);

    for (const [name, index] of [
      ['the health check', health],
      ['the username oracle', username],
      ['the public profile', profile],
    ] as const) {
      const window = appSource.slice(index, index + 600);
      assert.match(
        window,
        /Cache-Control', 'no-store'/,
        `${name} must never be stored by a cache`
      );
    }
  });

  test('the catalogue is cached for the browser and for the edge', () => {
    assert.match(appSource, /'public, max-age=300, s-maxage=300'/);
    assert.match(appSource, /'public, max-age=60, s-maxage=60'/);
  });

  test('the hashed build assets are the only ones that are immutable', () => {
    // The brand assets, the fonts and the images keep the same file name
    // across builds, so marking them immutable would keep a replaced file
    // alive for a year.
    const immutableRules = headersSource
      .split('\n\n')
      .map((section) => section.split('\n'))
      .filter((lines) =>
        lines.some((line) => /^\s*Cache-Control:.*immutable/.test(line))
      );

    assert.equal(immutableRules.length, 1);
    assert.ok(
      immutableRules[0].some((line) => line.trim() === '/assets/*'),
      'the hashed build assets are the ones that may be immutable'
    );
  });

  test('the assets that are not hashed are revalidated instead', () => {
    for (const folder of ['/brand/*', '/fonts/*', '/images/*']) {
      assert.ok(
        headersSource.includes(folder),
        `${folder} must have a cache rule of its own`
      );
    }
    assert.ok(!headersSource.includes('/brand/*\n  Cache-Control: public, max-age=31536000, immutable'));
  });
});
