/**
 * The Google tag has to be able to start.
 *
 * The deployed Content-Security-Policy (public/_headers) allows scripts only
 * from this origin, `blob:` and `https://www.googletagmanager.com`, with no
 * `'unsafe-inline'` and no nonce. The bootstrap that used to sit inline in
 * `index.html` was therefore blocked before it ran, `window.gtag` never
 * existed, and the platform measured nothing at all.
 *
 * These tests hold the two halves of the fix: the document carries no inline
 * bootstrap, and the analytics module creates the queue itself, which is a
 * file the policy already allows.
 */

import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const REPO_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const read = (path: string) => readFileSync(join(REPO_ROOT, path), 'utf8');

describe('Google tag bootstrap', () => {
  const indexHtml = read('index.html');
  const analytics = read('src/lib/analytics.ts');
  const headers = read('public/_headers');

  test('the document does not bootstrap the queue from an inline script', () => {
    const inlineBootstrap =
      /<script(?![^>]*\bsrc=)(?![^>]*application\/ld\+json)[^>]*>(?:(?!<\/script>)[\s\S])*dataLayer(?:(?!<\/script>)[\s\S])*<\/script>/i;
    assert.doesNotMatch(
      indexHtml,
      inlineBootstrap,
      'an inline dataLayer bootstrap is blocked by the deployed script-src and can never run'
    );
  });

  test('the analytics module creates the queue the tag reads', () => {
    assert.match(
      analytics,
      /window\.dataLayer\s*=\s*window\.dataLayer\s*\|\|\s*\[\]/,
      'the module must create the data layer when the document did not'
    );
    assert.match(
      analytics,
      /window\.gtag\s*=\s*gtag/,
      'the module must publish the tag function the rest of the code calls'
    );
  });

  test('the policy still forbids inline script, which is why the queue moved', () => {
    const scriptSrc =
      headers
        .match(/Content-Security-Policy:[^\n]*/)?.[0]
        ?.split(';')
        .map((part) => part.trim())
        .find((part) => part.startsWith('script-src')) ?? '';
    assert.match(scriptSrc, /'self'/, 'the origin must be allowed to serve the module');
    assert.doesNotMatch(scriptSrc, /unsafe-inline/, 'inline script must stay blocked');
  });

  test('the loader and the application name the same measurement property', () => {
    const inDocument = indexHtml.match(/G-[A-Z0-9]{6,}/)?.[0];
    const inModule = analytics.match(/G-[A-Z0-9]{6,}/)?.[0];
    assert.ok(inDocument, 'index.html must still request the tag for a property');
    assert.equal(inDocument, inModule, 'the document and the module must not drift apart');
  });
});
