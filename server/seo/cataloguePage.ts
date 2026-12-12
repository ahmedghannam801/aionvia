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

/**
 * The chrome of the browser, in one language.
 *
 * The sentences are functions rather than templates because a language puts
 * the count, the noun and the query in a different order: an English label
 * cannot be assembled from Arabic parts, and the other way round.
 */
export interface CatalogueBrowserLabels {
  searchButton: string;
  filtersHeading: string;
  filtersAriaLabel: string;
  skipToResults: string;
  clearAll: string;
  removeFilter: string;
  selectedSuffix: string;
  /** "3 filters" — the count of filters that are on. */
  activeFilters: (count: number) => string;
  /** The heading of the whole catalogue, e.g. "All 81 career roles". */
  allSummary: (total: number, nounPlural: string) => string;
  /** "“python”" — the query on its own, quoted. Headings add their own word. */
  quoted: (query: string) => string;
  /** The heading of a narrowed list. */
  narrowedHeading: (matched: number, noun: string, nounPlural: string, quoted: string) => string;
  /** The heading of the empty state, e.g. "No roles match “zzz”". */
  noMatchHeading: (nounPlural: string, quoted: string) => string;
  showingMatches: (shown: number, matched: number, noun: string, nounPlural: string) => string;
  showingAll: (shown: number, total: number, nounPlural: string) => string;
  partialNote: (nounPlural: string) => string;
  limitedNote: string;
  emptyLine: string;
  tryInstead: string;
  orBrowse: string;
  clearSearch: string;
  updatingHeading: (nounPlural: string) => string;
  unavailableBody: string;
  homePage: string;
  mascotAlt: string;
}

/** The English chrome, which is what every page used before this was a parameter. */
export const ENGLISH_CATALOGUE_LABELS: CatalogueBrowserLabels = {
  searchButton: 'Search',
  filtersHeading: 'Filters',
  filtersAriaLabel: 'Filters',
  skipToResults: 'Skip to results',
  clearAll: 'Clear all',
  removeFilter: 'Remove this filter',
  selectedSuffix: '(selected, activate to remove)',
  activeFilters: (count) => `${count} filter${count === 1 ? '' : 's'}`,
  allSummary: (total, nounPlural) => `All ${total} ${nounPlural}`,
  quoted: (query) => ` \u201c${query}\u201d`,
  narrowedHeading: (matched, noun, nounPlural, quoted) =>
    matched === 0
      ? `No ${nounPlural} match${quoted}`
      : `${matched} ${matched === 1 ? noun : nounPlural} for${quoted}`,
  noMatchHeading: (nounPlural, quoted) => `No ${nounPlural} match${quoted}`,
  showingMatches: (shown, matched, noun, nounPlural) =>
    `Showing ${shown} of ${matched} ${matched === 1 ? noun : nounPlural} that match.`,
  showingAll: (shown, total, nounPlural) => `Showing ${shown} of ${total} ${nounPlural}.`,
  partialNote: (nounPlural) => `No ${nounPlural} matched every word, so these are the closest matches.`,
  limitedNote: 'Narrow the search or take a filter off to see the rest.',
  emptyLine: 'Nothing matched that. Try a shorter word, or the English name of the skill.',
  tryInstead: 'Try one of these instead:',
  orBrowse: 'Or browse what is in the catalogue:',
  clearSearch: 'Clear the search and filters',
  updatingHeading: (nounPlural) => `The ${nounPlural} are being updated`,
  unavailableBody: 'The catalogue is not available right now. It is usually back within a few minutes.',
  homePage: 'Go to the home page',
  mascotAlt: "Aionvia's cartoon character with a hand on his chin, thinking",
};

/** The forms an Arabic count needs, for the noun a catalogue counts. */
export interface ArabicCounts {
  /** "دور واحد" — one, spelled out. */
  one: string;
  /** "دوران" — two. */
  dual: string;
  /** "أدوار" — the plural, used for three to ten. */
  plural: string;
  /** "دورًا" — the accusative singular, used from eleven up. */
  accusative: string;
}

/**
 * A count with its noun, following the Arabic agreement rules.
 *
 * Arabic changes the noun's form with the number: one has its own word, two a
 * dual, three to ten the plural, and eleven and above the accusative singular.
 * "9 مصدرًا" reads wrong to an Arabic reader in a way "9 sources" does not in
 * English, so the number decides the form here rather than the caller.
 */
export function arabicCount(count: number, forms: ArabicCounts): string {
  if (count === 1) return forms.one;
  if (count === 2) return forms.dual;
  if (count >= 3 && count <= 10) return `${count} ${forms.plural}`;
  return `${count} ${forms.accusative}`;
}

/**
 * The Arabic chrome, for a catalogue page served in Arabic.
 *
 * The counted sentences are built from the noun the page counts, because
 * Arabic changes the noun's form with the number and each catalogue counts a
 * different thing.
 */
export function arabicCatalogueLabels(counts: ArabicCounts): CatalogueBrowserLabels {
  return {
    ...ARABIC_CATALOGUE_LABELS,
    narrowedHeading: (matched, _noun, nounPlural, quoted) =>
      matched === 0
        ? `لا توجد ${nounPlural} تطابق${quoted}`
        : matched === 1
          ? `${counts.one} يطابق${quoted}`
          : `${arabicCount(matched, counts)} تطابق${quoted}`,
    showingAll: (shown, total) => `يعرض ${shown} من ${total} ${counts.accusative}.`,
    activeFilters: (count) => (count === 1 ? 'مرشّح واحد' : `${count} مرشّحات`),
  };
}

/** The Arabic chrome, for a catalogue page served in Arabic. */
export const ARABIC_CATALOGUE_LABELS: CatalogueBrowserLabels = {
  searchButton: 'ابحث',
  filtersHeading: 'المرشّحات',
  filtersAriaLabel: 'المرشّحات',
  skipToResults: 'تخطَّ إلى النتائج',
  clearAll: 'امسح الكل',
  removeFilter: 'أزل هذا المرشّح',
  selectedSuffix: '(محدّد، اضغط للإزالة)',
  activeFilters: (count) => (count === 1 ? 'مرشّح واحد' : `${count} مرشّحات`),
  allSummary: (total, nounPlural) => `كل ${nounPlural} (${total})`,
  quoted: (query) => ` \u00ab${query}\u00bb`,
  narrowedHeading: (matched, _noun, nounPlural, quoted) =>
    matched === 0
      ? `لا توجد ${nounPlural} تطابق${quoted}`
      : matched === 1
        ? `دور واحد يطابق${quoted}`
        : `${matched} دورًا تطابق${quoted}`,
  noMatchHeading: (nounPlural, quoted) => `لا توجد ${nounPlural} تطابق${quoted}`,
  showingMatches: (shown, matched) => `يعرض ${shown} من ${matched} نتيجة مطابقة.`,
  showingAll: (shown, total, nounPlural) => `يعرض ${shown} من ${total} ${nounPlural}.`,
  partialNote: (nounPlural) => `لا توجد ${nounPlural} تطابق كل الكلمات، فهذه أقرب النتائج.`,
  limitedNote: 'ضيّق البحث أو أزل مرشّحًا لترى البقية.',
  emptyLine: 'لا شيء يطابق ذلك. جرّب كلمة أقصر، أو الاسم الإنجليزي للمهارة.',
  tryInstead: 'جرّب واحدًا من هذه:',
  orBrowse: 'أو تصفّح ما في الكتالوج:',
  clearSearch: 'امسح البحث والمرشّحات',
  updatingHeading: (nounPlural) => `يجري تحديث ${nounPlural}`,
  unavailableBody: 'الكتالوج غير متاح الآن. يعود عادة خلال دقائق.',
  homePage: 'اذهب إلى الصفحة الرئيسية',
  mascotAlt: 'شخصية Aionvia الكرتونية واضعة يدها على ذقنها تفكّر',
};

/** The Arabic chrome with the career catalogue's noun. */
export const ARABIC_CAREER_LABELS: CatalogueBrowserLabels = arabicCatalogueLabels({
  one: 'دور واحد',
  dual: 'دوران',
  plural: 'أدوار',
  accusative: 'دورًا',
});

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
  /** The chrome in the page's language. English when not given. */
  labels?: CatalogueBrowserLabels;
}

/** The labels of a config, falling back to English. */
function labelsOf(config: CatalogueBrowserConfig): CatalogueBrowserLabels {
  return config.labels ?? ENGLISH_CATALOGUE_LABELS;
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

  const labels = labelsOf(config);
  const activeChips = view.active.length
    ? `      <div class="active-filters">
        <span class="active-label">${escapeHtml(labels.activeFilters(view.active.length))}</span>
${view.active
  .map(
    (filter) =>
      `        <a class="pill" href="${escapeHtml(filter.href)}">${escapeHtml(
        filter.facetLabel
      )}: ${escapeHtml(filter.label)} <span aria-hidden="true">&times;</span><span class="sr-only">${escapeHtml(labels.removeFilter)}</span></a>`
  )
  .join('\n')}
        <a class="clear-link" href="${escapeHtml(view.clearHref)}">${escapeHtml(labels.clearAll)}</a>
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
          <button class="button" type="submit">${escapeHtml(labels.searchButton)}</button>
        </div>
        <p class="hint" id="catalogue-search-hint">${escapeHtml(config.hint)}</p>
${hidden}
${activeChips}
      </form>`;
}

/** Renders one group of facets as a list of toggle links. */
function renderFacetGroup(group: FacetGroupView, labels: CatalogueBrowserLabels): string {
  if (group.options.length === 0) return '';
  const options = group.options
    .map((option) => {
      const count = `<span class="facet-count">${option.count}</span>`;
      const label = option.selected
        ? `${escapeHtml(option.label)} <span class="facet-remove" aria-hidden="true">&times;</span><span class="sr-only">${escapeHtml(
            labels.selectedSuffix
          )}</span>`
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
  const labels = labelsOf(config);
  const groups = view.facets
    .map((group) => renderFacetGroup(group, labels))
    .filter(Boolean)
    .join('\n');
  if (!groups) return '';
  return `      <nav class="facets" aria-label="${escapeHtml(labels.filtersAriaLabel)}">
        <h2 class="facets-heading">${escapeHtml(labels.filtersHeading)}</h2>
${groups}
      </nav>`;
}

/** The sentence that says what the list is showing. */
function resultsSummary(config: CatalogueBrowserConfig, view: CatalogueView): string {
  const labels = labelsOf(config);
  if (!view.isFiltered) {
    return labels.allSummary(view.total, config.nounPlural);
  }
  const quoted = view.query ? labels.quoted(escapeHtml(view.query)) : '';
  return labels.narrowedHeading(view.matched, config.noun, config.nounPlural, quoted);
}

/** The state a visitor lands on when nothing matches. */
function renderEmptyState(config: CatalogueBrowserConfig, view: CatalogueView): string {
  const labels = labelsOf(config);
  const quoted = view.query ? labels.quoted(escapeHtml(view.query)) : '';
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
          <img class="mascot" src="/mascot/thinking-192.png" width="124" height="124" alt="${escapeHtml(labels.mascotAlt)}" />
          <p class="mascot-line">${escapeHtml(labels.emptyLine)}</p>
        </div>
        <h2 id="results-heading">${escapeHtml(
          labels.noMatchHeading(config.nounPlural, quoted)
        )}</h2>
${
  related
    ? `        <p class="meta">${escapeHtml(labels.tryInstead)}</p>
        <div class="pills">
${related}
        </div>`
    : ''
}
${
  browse
    ? `        <p class="meta">${escapeHtml(labels.orBrowse)}</p>
        <ul class="browse-links">
${browse}
        </ul>`
    : ''
}
        <div class="cta">
          <a class="button secondary" href="${escapeHtml(view.clearHref)}">${escapeHtml(labels.clearSearch)}</a>
        </div>
      </section>`;
}

/** The results list, its count and the note when the list is cut short. */
function renderResults(config: CatalogueBrowserConfig, view: CatalogueView): string {
  if (view.matched === 0 && view.isFiltered) return renderEmptyState(config, view);
  const labels = labelsOf(config);
  if (view.total === 0) {
    // The catalogue could not be read, or is being reseeded. Say that plainly
    // rather than showing an empty grid under a heading that promises a list.
    return `      <section class="results empty" id="results" aria-labelledby="results-heading" tabindex="-1">
        <h2 id="results-heading">${escapeHtml(labels.updatingHeading(config.nounPlural))}</h2>
        <p>${escapeHtml(labels.unavailableBody)}</p>
        <div class="cta"><a class="button secondary" href="/">${escapeHtml(labels.homePage)}</a></div>
      </section>`;
  }

  const heading = view.isFiltered ? resultsSummary(config, view) : config.allHeading;
  const status = view.isFiltered
    ? `<p class="result-count" role="status">${escapeHtml(
        labels.showingMatches(view.shown, view.matched, config.noun, config.nounPlural)
      )}</p>`
    : `<p class="result-count" role="status">${escapeHtml(
        labels.showingAll(view.shown, view.total, config.nounPlural)
      )}</p>`;
  const partial = view.partial
    ? `<p class="result-note">${escapeHtml(labels.partialNote(config.nounPlural))}</p>`
    : '';
  const limited = view.limited
    ? `<p class="result-note">${escapeHtml(labels.limitedNote)}</p>`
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
    ? `        <p class="skip"><a href="#results">${escapeHtml(
        labelsOf(config).skipToResults
      )}</a></p>\n`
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
