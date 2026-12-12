/**
 * A visitor's language choice has to survive the reload.
 *
 * The settings were only ever cached by an effect that waits for an account to
 * hydrate. A visitor browsing the public pages has no account, so the effect
 * never ran: the page switched to Arabic, wrote nothing, and came back in
 * English on the next load. The choice is written when it is made.
 */

import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import { SETTINGS_STORAGE_KEY, cacheSettings } from '../src/lib/settingsCache.ts';

const REPO_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const read = (path: string) => readFileSync(join(REPO_ROOT, path), 'utf8');

function recordingStorage() {
  const written: Record<string, string> = {};
  return {
    written,
    setItem: (key: string, value: string) => {
      written[key] = value;
    },
  };
}

describe('the settings cache', () => {
  test('it writes the settings under the key the app reads back', () => {
    const storage = recordingStorage();
    const ok = cacheSettings({ language: 'ar', theme: 'light' }, storage);
    assert.equal(ok, true);
    assert.equal(storage.written[SETTINGS_STORAGE_KEY], '{"language":"ar","theme":"light"}');
  });

  test('a browser that refuses the write does not break the page', () => {
    const ok = cacheSettings({ language: 'ar' }, {
      setItem: () => {
        throw new Error('QuotaExceededError');
      },
    });
    assert.equal(ok, false);
  });

  test('no storage at all is not an error', () => {
    assert.equal(cacheSettings({ language: 'ar' }, null), false);
  });
});

describe('a visitor keeps the language they chose', () => {
  const context = read('src/context/CareerContext.tsx');

  test('the choice is cached when there is no account to persist it to', () => {
    assert.match(context, /if \(!currentUser\) cacheSettings\(next\);/);
  });

  test('the cached value is the one just chosen, not the previous one', () => {
    const block = context.slice(
      context.indexOf('const updateSettings = (updates: Partial<UserSettings>) => {'),
      context.indexOf('const updateSettings = (updates: Partial<UserSettings>) => {') + 900
    );
    assert.match(block, /const next = \{ \.\.\.prev, \.\.\.updates \};/);
    assert.match(block, /cacheSettings\(next\)/);
  });
});
