/**
 * The browser's copy of the candidate's settings.
 * ---------------------------------------------------------------------------
 * The settings are cached so a reload comes back the way it was left: the
 * theme, the interface language and the resume language. For an account the
 * cache is a mirror of the database. For a visitor who has not signed up yet
 * the cache is the only place the choice can live, and it is the difference
 * between a language switch that holds and one that forgets itself the moment
 * the page reloads.
 *
 * Writing is deliberately quiet: a browser in private mode can refuse the
 * write, and a refused cache must never break the page it is only decorating.
 */

/** The key the settings are cached under. */
export const SETTINGS_STORAGE_KEY = 'careerpilot_settings';

/** Anything that can hold one key. `localStorage` in the browser. */
export interface SettingsStorage {
  setItem: (key: string, value: string) => void;
}

/**
 * Writes the settings to the browser's cache.
 *
 * A storage that is missing (a server render, a test) and a storage that
 * throws (private mode, a full quota) both leave the caller working.
 */
export function cacheSettings(
  settings: unknown,
  storage: SettingsStorage | null | undefined = typeof localStorage === 'undefined'
    ? null
    : localStorage
): boolean {
  if (!storage) return false;
  try {
    storage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings));
    return true;
  } catch {
    return false;
  }
}
