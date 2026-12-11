/**
 * The markup of a public catalogue's search and filters.
 *
 * The public pages run no JavaScript — they are served with
 * `script-src 'none'` — so everything here is HTML that works on its own: a
 * GET form for the query, links for the facets, and a results list the server
 * has already narrowed. The state lives in the URL, which is what makes a
 * narrowed catalogue shareable and what lets a keyboard or a screen reader
 * move through it without any scripting.
 *
 * The pieces are rendered here rather than inline in `publicPages.ts` so the
 * three catalogues cannot drift apart: the same form, the same filter panel
 * and the same empty state, driven by each catalogue's own facet definitions.
 */

import type {
  CatalogueEntry,
  CatalogueView,
  FacetGroup,
  FacetGroupView,
} from '../../shared/catalogueSearch.ts';
import { escapeHtml } from './html.ts';

/** Everything the browser needs that the view cannot derive. */
export interface CatalogueBrowserConfig {
  /** The catalogue's own path, e.g. `/learning`. */
  basePath: string;
  /** The heading above the field, e.g. "Search 505 learning resources". */
  searchHeading: string;
  /** The label attached to the field itself. */
  inputLabel: string;
  placeholder: string;
  /** The line under the field: what is searched, in which languages. */
  hint: string;
  /** Singular and plural nouns, for the counts. */
  noun: string;
  nounPlural: string;
  groups: FacetGroup[];
  /** Related searches offered when nothing matches. */
  relatedSearches: { label: string; href: string }[];
  /** Catalogue-level links offered when nothing matches. */
  browseLinks: { label: string; href: string }[];
  /** The heading used when no query and no filter are on. */
  allHeading: string;
  /**
   * True when the results grid is the page's catalogue list, so it renders
   * even when nothing is filtered. False when the page has its own full list
   * and the grid only appears for a narrowed view.
   */
  resultsAlwaysVisible: boolean;
}

/** Renders one card of a catalogue. */
function renderCard(entry: CatalogueEntry): string {
  const chip = entry.chip ? `<span class="chip">${escapeHtml(entry.chip)}</span>` : '';
  const meta = entry.meta ? `<p class="meta">${escapeHtml(entry.meta)}</p>` : '';
  return `            <div class="card result-card">${chip}<h3><a href="${escapeHtml(
    entry.href
  )}">${escapeHtml(entry.title)}</a></h3><p class="meta">${escapeHtml(
    entry.subtitle
  )}</p>${meta}</div>`;
}

/** Renders the search field and the filters that are on. */
function renderSearchForm(config: CatalogueBrowserConfig, view: CatalogueView): string {
  const hidden = view.active
    .map(
      (filter) =>
        `        <input type="hidden" name="${escapeHtml(filter.facetId)}" value="${escapeHtml(
          filter.value
        )}" />`
    )
    .join('\n');

  const activeChips = view.active.length
    ? `      <div class="active-filters">
        <span class="active-label">${view.active.length} filter${
          view.active.length === 1 ? '' : 's'
        }</span>
${view.active
  .map(
    (filter) =>
      `        <a class="pill" href="${escapeHtml(filter.href)}">${escapeHtml(
        filter.facetLabel
      )}: ${escapeHtml(filter.label)} <span aria-hidden="true">&times;</span><span class="sr-only">Remove this filter</span></a>`
  )
  .join('\n')}
        <a class="clear-link" href="${escapeHtml(view.clearHref)}">Clear all</a>
      </div>`
    : '';

  return `      <form class="browse-search" method="get" action="${escapeHtml(
    config.basePath
  )}" role="search" aria-labelledby="catalogue-search-heading">
        <h2 id="catalogue-search-heading" class="search-heading">${escapeHtml(
          config.searchHeading
        )}</h2>
        <div class="search-field">
          <label class="search-label" for="catalogue-q">${escapeHtml(config.inputLabel)}</label>
          <input id="catalogue-q" name="q" type="search" value="${escapeHtml(
            view.query
          )}" placeholder="${escapeHtml(config.placeholder)}" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="search" aria-describedby="catalogue-search-hint" />
          <button class="button" type="submit">Search</button>
        </div>
        <p class="hint" id="catalogue-search-hint">${escapeHtml(config.hint)}</p>
${hidden}
${activeChips}
      </form>`;
}

/** Renders one group of facets as a list of toggle links. */
function renderFacetGroup(group: FacetGroupView): string {
  if (group.options.length === 0) return '';
  const options = group.options
    .map((option) => {
      const count = `<span class="facet-count">${option.count}</span>`;
      const label = option.selected
        ? `${escapeHtml(option.label)} <span class="facet-remove" aria-hidden="true">&times;</span><span class="sr-only">(selected, activate to remove)</span>`
        : escapeHtml(option.label);
      return `          <li><a class="facet${option.selected ? ' is-selected' : ''}" href="${escapeHtml(
        option.href
      )}"${option.selected ? ' aria-current="true"' : ''}>${label} ${count}</a></li>`;
    })
    .join('\n');
  const hint = group.hint ? `<p class="facet-hint">${escapeHtml(group.hint)}</p>` : '';
  return `        <div class="facet-group">
          <h3 id="facet-${escapeHtml(group.id)}">${escapeHtml(group.label)}</h3>
${hint}
          <ul aria-labelledby="facet-${escapeHtml(group.id)}">
${options}
          </ul>
        </div>`;
}

/** Renders the filter panel. */
function renderFacets(config: CatalogueBrowserConfig, view: CatalogueView): string {
  const groups = view.facets.map(renderFacetGroup).filter(Boolean).join('\n');
  if (!groups) return '';
  return `      <nav class="facets" aria-label="Filters">
        <h2 class="facets-heading">Filters</h2>
${groups}
      </nav>`;
}

/** The sentence that says what the list is showing. */
function resultsSummary(config: CatalogueBrowserConfig, view: CatalogueView): string {
  if (!view.isFiltered) {
    return `All ${view.total} ${config.nounPlural}`;
  }
  const quoted = view.query ? ` for \u201c${escapeHtml(view.query)}\u201d` : '';
  if (view.matched === 0) return `No ${config.nounPlural}${quoted}`;
  return `${view.matched} ${view.matched === 1 ? config.noun : config.nounPlural}${quoted}`;
}

/** The state a visitor lands on when nothing matches. */
function renderEmptyState(config: CatalogueBrowserConfig, view: CatalogueView): string {
  const quoted = view.query ? ` \u201c${escapeHtml(view.query)}\u201d` : '';
  const related = config.relatedSearches
    .map(
      (search) =>
        `<a class="pill" href="${escapeHtml(search.href)}">${escapeHtml(search.label)}</a>`
    )
    .join('\n');
  const browse = config.browseLinks
    .map(
      (link) =>
        `<li><a href="${escapeHtml(link.href)}">${escapeHtml(link.label)}</a></li>`
    )
    .join('\n');

  return `      <section class="results empty" id="results" aria-labelledby="results-heading" tabindex="-1">
        <div class="mascot-row">
          <img class="mascot" src="/mascot/thinking-192.png" width="124" height="124" alt="Aionvia's cartoon character with a hand on his chin, thinking" />
          <p class="mascot-line">Nothing matched that. Try a shorter word, or the English name of the skill.</p>
        </div>
        <h2 id="results-heading">No ${escapeHtml(config.nounPlural)} match${quoted}</h2>
${
  related
    ? `        <p class="meta">Try one of these instead:</p>
        <div class="pills">
${related}
        </div>`
    : ''
}
${
  browse
    ? `        <p class="meta">Or browse what is in the catalogue:</p>
        <ul class="browse-links">
${browse}
        </ul>`
    : ''
}
        <div class="cta">
          <a class="button secondary" href="${escapeHtml(view.clearHref)}">Clear the search and filters</a>
        </div>
      </section>`;
}

/** The results list, its count and the note when the list is cut short. */
function renderResults(config: CatalogueBrowserConfig, view: CatalogueView): string {
  if (view.matched === 0 && view.isFiltered) return renderEmptyState(config, view);
  if (view.total === 0) {
    // The catalogue could not be read, or is being reseeded. Say that plainly
    // rather than showing an empty grid under a heading that promises a list.
    return `      <section class="results empty" id="results" aria-labelledby="results-heading" tabindex="-1">
        <h2 id="results-heading">The ${escapeHtml(config.nounPlural)} are being updated</h2>
        <p>The catalogue is not available right now. It is usually back within a few minutes.</p>
        <div class="cta"><a class="button secondary" href="/">Go to the home page</a></div>
      </section>`;
  }

  const heading = view.isFiltered ? resultsSummary(config, view) : config.allHeading;
  const status = view.isFiltered
    ? `<p class="result-count" role="status">Showing ${view.shown} of ${view.matched} ${
        view.matched === 1 ? config.noun : config.nounPlural
      } that match.</p>`
    : `<p class="result-count" role="status">Showing ${view.shown} of ${view.total} ${escapeHtml(
        config.nounPlural
      )}.</p>`;
  const partial = view.partial
    ? `<p class="result-note">No ${escapeHtml(
        config.nounPlural
      )} matched every word, so these are the closest matches.</p>`
    : '';
  const limited = view.limited
    ? `<p class="result-note">Narrow the search or take a filter off to see the rest.</p>`
    : '';

  return `      <section class="results" id="results" aria-labelledby="results-heading" tabindex="-1">
        <h2 id="results-heading">${escapeHtml(heading)}</h2>
${status}
${partial}
${limited}
        <div class="grid">
${view.entries.map(renderCard).join('\n')}
        </div>
      </section>`;
}

/**
 * Renders the whole browser: the search field, the filter panel and the
 * results.
 *
 * `hasResults` tells the caller whether a `#results` element was rendered, so
 * the "skip to results" link is never a dead link.
 */
export function renderCatalogueBrowser(
  config: CatalogueBrowserConfig,
  view: CatalogueView
): { html: string; hasResults: boolean } {
  const showResults = config.resultsAlwaysVisible || view.isFiltered;
  const skip = showResults
    ? `        <p class="skip"><a href="#results">Skip to results</a></p>\n`
    : '';

  const parts = [
    `      <div class="browse">`,
    renderSearchForm(config, view),
    skip ? skip.trimEnd() : '',
    renderFacets(config, view),
    showResults ? renderResults(config, view) : '',
    `      </div>`,
  ].filter(Boolean);

  return { html: parts.join('\n'), hasResults: showResults };
}
