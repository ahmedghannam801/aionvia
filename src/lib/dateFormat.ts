/**
 * How a date is written for a candidate.
 *
 * The platform writes dates the way the interface language writes them, not
 * the way the browser happens to be configured. `toLocaleDateString()` with no
 * locale takes the browser's own locale, which in a server-side or locked-down
 * browser is American English: a candidate reading an English interface was
 * shown "12/10/2026" and had to work out which number was the month.
 *
 * The interface language is already applied to the document by the context
 * that owns settings, so it is read from there rather than passed down through
 * every component that shows a date.
 */

/** The locale a date is written in, decided by the interface language. */
export function dateLocale(language?: string | null): string {
  const code =
    (language ?? (typeof document !== 'undefined' ? document.documentElement.lang : '') ?? '')
      .trim()
      .toLowerCase();
  return code.startsWith('ar') ? 'ar-EG' : 'en-GB';
}

/**
 * A date in the interface's own format.
 *
 * Returns an empty string for a value that is not a date, so a missing record
 * shows nothing rather than "Invalid Date".
 */
export function formatDate(
  value: string | number | Date,
  language?: string | null,
  options?: Intl.DateTimeFormatOptions
): string {
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString(dateLocale(language), options);
}
