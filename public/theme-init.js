// Apply the persisted theme AND language before first paint, so the app never
// flashes the opposite mode or the wrong direction. This reads the same
// preference the app already uses.
//
// It lives in its own file (instead of an inline <script>) so the production
// Content-Security-Policy can keep `script-src 'self'` without an inline hash.
//
// The language is applied here rather than only after the application has
// mounted: a visitor who chooses Arabic and reloads the page must get an
// Arabic document from the first paint, not an English one that flips a
// moment later. The `lang` and `dir` attributes are what a screen reader and
// the browser's own bidi handling read, so they have to be right before the
// first character is painted.
try {
  var savedSettings = localStorage.getItem('careerpilot_settings');
  if (savedSettings) {
    var parsed = JSON.parse(savedSettings);
    if (parsed && parsed.theme === 'dark') {
      document.documentElement.classList.add('dark');
    }
    if (parsed && parsed.language === 'ar') {
      document.documentElement.setAttribute('lang', 'ar');
      document.documentElement.setAttribute('dir', 'rtl');
    }
  }
} catch (error) {
  /* Ignore malformed or unavailable storage. */
}
