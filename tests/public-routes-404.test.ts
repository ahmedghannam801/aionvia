/**
 * An address that names nothing must say so.
 *
 * The platform answered every unknown top-level path — /nonexistent-xyz,
 * /dashboard, /app, /admin — with HTTP 200 and the landing page, while an
 * unknown catalogue id under a known prefix answered a correct 404. Two
 * behaviours for the same mistake, and the generous one puts every mistyped
 * URL into a search index (audit ISS-06).
 *
 * The application is hash-routed, so a path with no file extension names no
 * page of its own. Paths that used to address a view are sent to that view;
 * everything else reaches the application's own 404 document.
 */

import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { APP_ROUTES, isSpaShellAnswer, legacyPathRedirect } from '../src/lib/routing.ts';

const REPO_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const read = (path: string) => readFileSync(join(REPO_ROOT, path), 'utf8');

describe('path-style links to application views', () => {
  test('every view address is sent to the view it names', () => {
    for (const route of APP_ROUTES) {
      assert.equal(legacyPathRedirect(`/${route}`), `/#/${route}`, `/${route} must reach its view`);
    }
  });

  test('a trailing slash does not change the answer', () => {
    assert.equal(legacyPathRedirect('/cv-studio/'), '/#/cv-studio');
  });

  test('/app is the application, which opens on the dashboard', () => {
    assert.equal(legacyPathRedirect('/app'), '/#/dashboard');
  });

  test('the home page and the public pages are not redirected', () => {
    assert.equal(legacyPathRedirect('/'), null);
    assert.equal(legacyPathRedirect('/careers'), null);
    assert.equal(legacyPathRedirect('/careers/data-analyst'), null);
    assert.equal(legacyPathRedirect('/contact'), null);
  });

  test('a path that names nothing is left to the 404', () => {
    assert.equal(legacyPathRedirect('/nonexistent-xyz'), null);
    assert.equal(legacyPathRedirect('/dashboard/extra'), null);
  });
});

describe('telling the application shell from a real page', () => {
  const base = { pathname: '/nonexistent-xyz', isNavigation: true, status: 200, isHtml: true };

  test('the shell answered for an unknown path is not a page', () => {
    assert.equal(isSpaShellAnswer(base), true);
  });

  test('the home page is the shell on purpose', () => {
    assert.equal(isSpaShellAnswer({ ...base, pathname: '/' }), false);
  });

  test('a real 404 is still a 404', () => {
    assert.equal(isSpaShellAnswer({ ...base, status: 404, isHtml: true }), true);
  });

  test('a file, or a non-navigation request, is left alone', () => {
    assert.equal(isSpaShellAnswer({ ...base, isNavigation: false }), false);
    assert.equal(isSpaShellAnswer({ ...base, isHtml: false, status: 200 }), false);
  });
});

describe('the deployed worker and the application agree on the 404', () => {
  const worker = read('worker/index.ts');
  const app = read('app.ts');

  test('the worker does not answer an unknown path with the shell and a 200', () => {
    assert.doesNotMatch(
      worker,
      /Serve the SPA shell for unknown client-side routes/,
      'the shell fallback is the soft 404 the audit measured'
    );
    assert.match(worker, /legacyPathRedirect/, 'the worker must send old view addresses to their view');
    assert.match(worker, /isSpaShellAnswer/, 'and it must not pass the shell off as a page');
  });

  test('the application owns the 404 document', () => {
    assert.match(app, /app\.get\('\/404'/, 'the application must answer /404 itself');
    assert.match(app, /renderNotFoundPage\(\)/, 'and it must be the shared not-found document');
  });
});
