/**
 * The candidate's timezone.
 *
 * The platform used to write "UTC" wherever a profile had no timezone, which
 * told every candidate in Egypt that their own clock was somewhere else. A
 * profile that names no timezone now follows the browser, and the browser is
 * asked in the candidate's own language rather than defaulted to a server.
 */

/** Where the platform is based: the last fallback when even the browser says nothing. */
export const PLATFORM_TIMEZONE = 'Africa/Cairo';

/** The browser's own timezone, or the platform's when the browser will not say. */
export function detectBrowserTimezone(): string {
  try {
    const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (zone && zone.trim()) return zone.trim();
  } catch {
    // A browser without Intl falls through to the platform's own zone.
  }
  return PLATFORM_TIMEZONE;
}

/** The timezone to show for a profile: what it says, else the browser's. */
export function resolveTimezone(stored?: string | null): string {
  const value = (stored ?? '').trim();
  if (value && value.toUpperCase() !== 'UTC') return value;
  return detectBrowserTimezone();
}
