/**
 * The metadata of the site itself, in one place.
 *
 * WHY THIS FILE EXISTS
 *
 * The home page's title and description were written three times: once in the
 * static document (`index.html`), once in the client's route metadata
 * (`src/lib/seo.ts`), and once in the structured data the document carries.
 * The three copies disagreed. A crawler read one description, a browser that
 * ran the application replaced it with another, and a search result and a
 * shared link could show different sentences for the same page.
 *
 * A description that changes identity when JavaScript runs is a metadata
 * inconsistency, not a copy-writing detail: the page a crawler indexes is not
 * the page it re-reads later. So there is now exactly one sentence, and every
 * surface that describes the site reads it from here:
 *
 *   - `index.html`, through `tests/site-meta.test.ts`, which fails when the
 *     static document and this file disagree;
 *   - the client, through `src/lib/seo.ts`;
 *   - the server-rendered public pages, which describe the site the same way.
 *
 * The values are plain strings on purpose: the test that compares them to the
 * document, and the build check that reads the built artifact, both run
 * outside the bundler.
 */

/** The name the product is published under. */
export const SITE_NAME = 'Aionvia';

/** The published origin, without a trailing slash. */
export const SITE_ORIGIN = 'https://aionvia.site';

/** The title of the home page — and the title a shared link shows. */
export const SITE_TITLE = 'Aionvia — Turn Your Ambition Into a Career Plan';

/**
 * The one description of the site.
 *
 * It is used for `<meta name="description">`, `og:description`,
 * `twitter:description` and the home page's structured data, so a search
 * result, a social card and the page itself say the same thing. It stays
 * within the 155–160 characters a search engine displays.
 */
export const SITE_DESCRIPTION =
  'Aionvia is an AI-powered career operating system for students and young professionals: goals, skills, roadmaps, CVs, job applications and interview practice in one bilingual workspace.';

/** The social card of the home page. */
export const SITE_OG_IMAGE = `${SITE_ORIGIN}/brand/og-image-1200x630.png`;

/** The alt text of the social card. */
export const SITE_OG_IMAGE_ALT =
  'The Aionvia logo: a rounded-square orange monogram with a white forward-sweeping ribbon.';
