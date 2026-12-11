/**
 * The public catalogue pages: the controls, the items and the empty state.
 *
 * WHY THIS EXISTS
 *
 * The audit found that the three public catalogues — careers, learning and
 * opportunities — were plain lists: everything was on the page and nothing
 * could be searched, filtered, sorted or counted. The remediation was applied
 * to the in-application role picker instead, which is a different surface.
 *
 * These pages are server-rendered and carry no framework. The controls are
 * therefore rendered here as real HTML (so a crawler and a no-JavaScript
 * reader still see a complete, honest page) and the behaviour is added by
 * `public/catalogue.js`, which the page loads from the same origin.
 *
 * The contract between the two halves is a set of `data-catalogue-*`
 * attributes, declared once here so the two cannot drift.
 */

import { escapeHtml } from './html.ts';

/** The attribute that marks the container that owns one catalogue. */
export const CATALOGUE_CONTAINER_ATTRIBUTE = 'data-catalogue';

/** The attribute that marks one item inside a catalogue. */
export const CATALOGUE_ITEM_ATTRIBUTE = 'data-catalogue-item';

/** The attribute that carries a facet value on an item. */
export const CATALOGUE_FACET_ATTRIBUTE = 'data-catalogue-facet';

/** One record of a catalogue, reduced to what a card shows and searches by. */
export interface CatalogueItemSpec {
  /** The visible title of the card. */
  title: string;
  /** The visible secondary line of the card. */
  meta?: string;
  /** The text the search box matches against, beyond the title. */
  description?: string;
  /** The address the card links to. */
  href: string;
  /** The extra words the search box matches against (skills, tools, provider). */
  keywords?: string[];
  /** The facet values of this item, keyed by facet name. */
  facets?: Record<string, string>;
  /** The date the record last changed, for the "recently updated" order. */
  updatedAt?: string | null;
}

/** One filter control. */
export interface CatalogueFilterSpec {
  /** The facet name. An item carries the same name in `facets`. */
  name: string;
  /** The visible label of the control. */
  label: string;
  /** The options, in the order they are shown. The first one is the "any" one. */
  options: Array<{ value: string; label: string }>;
}

/** One sorting option. */
export interface CatalogueSortSpec {
  /** The value of the control. */
  value: string;
  /** The visible label of the option. */
  label: string;
}

/** Everything one catalogue page needs. */
export interface CatalogueSpec {
  /** The id of the catalogue. It namespaces the control ids. */
  id: string;
  /** The visible label of the search box. */
  searchLabel: string;
  /** The placeholder inside the search box. */
  searchPlaceholder: string;
  /** The filter controls, in the order they are shown. */
  filters: CatalogueFilterSpec[];
  /** The sorting options, in the order they are shown. */
  sorts: CatalogueSortSpec[];
  /** The heading above the list. */
  heading: string;
  /** The message shown when nothing matches. */
  emptyMessage: string;
  /** The visible label of the result counter, with `{shown}` and `{total}`. */
  countTemplate: string;
  /** The label of the button that clears everything. */
  clearLabel: string;
  /** The label of the sorting control. */
  sortLabel: string;
}

/**
 * The id of one control of one catalogue.
 *
 * The id is namespaced by the catalogue so two catalogues can never share a
 * label's target, which is what would break the label/control association.
 */
function controlId(spec: CatalogueSpec, name: string): string {
  return `catalogue-${spec.id}-${name}`;
}

/**
 * Renders the controls of one catalogue.
 *
 * Every control is a real, labelled form control. The result counter is a
 * live region so that a screen reader hears the new count when it changes.
 */
export function renderCatalogueControls(spec: CatalogueSpec, total: number): string {
  const searchId = controlId(spec, 'search');
  const sortId = controlId(spec, 'sort');

  const filters = spec.filters
    .map((filter) => {
      const id = controlId(spec, filter.name);
      const options = filter.options
        .map(
          (option) =>
            `            <option value="${escapeHtml(option.value)}">${escapeHtml(option.label)}</option>`,
        )
        .join('\n');
      return `        <div class="catalogue-control">
          <label for="${escapeHtml(id)}">${escapeHtml(filter.label)}</label>
          <select id="${escapeHtml(id)}" ${CATALOGUE_FACET_ATTRIBUTE}="${escapeHtml(filter.name)}">
${options}
          </select>
        </div>`;
    })
    .join('\n');

  const sorts = spec.sorts
    .map(
      (option) =>
        `            <option value="${escapeHtml(option.value)}">${escapeHtml(option.label)}</option>`,
    )
    .join('\n');

  return `      <div class="catalogue-controls" ${CATALOGUE_CONTAINER_ATTRIBUTE}="${escapeHtml(spec.id)}">
        <div class="catalogue-control catalogue-control-search">
          <label for="${escapeHtml(searchId)}">${escapeHtml(spec.searchLabel)}</label>
          <input id="${escapeHtml(searchId)}" type="search" data-catalogue-search autocomplete="off" spellcheck="false" placeholder="${escapeHtml(spec.searchPlaceholder)}" />
        </div>
${filters}
        <div class="catalogue-control">
          <label for="${escapeHtml(sortId)}">${escapeHtml(spec.sortLabel)}</label>
          <select id="${escapeHtml(sortId)}" data-catalogue-sort>
${sorts}
          </select>
        </div>
        <button type="button" class="catalogue-clear" data-catalogue-clear>${escapeHtml(spec.clearLabel)}</button>
        <p class="catalogue-count" data-catalogue-count role="status" aria-live="polite" data-count-template="${escapeHtml(spec.countTemplate)}" data-total="${total}">${escapeHtml(spec.countTemplate.replace('{shown}', String(total)).replace('{total}', String(total)))}</p>
      </div>`;
}

/**
 * Renders one card of a catalogue.
 *
 * The facet values and the searchable words travel with the card as data
 * attributes, so the script filters exactly what the reader can see. A card
 * that is not on the page cannot be found by the search, and a card that is on
 * the page is always findable.
 */
export function renderCatalogueItem(spec: CatalogueSpec, item: CatalogueItemSpec): string {
  const facets = Object.entries(item.facets ?? {})
    .filter(([, value]) => Boolean(value))
    .map(([name, value]) => ` ${CATALOGUE_FACET_ATTRIBUTE}-${escapeHtml(name)}="${escapeHtml(value)}"`)
    .join('');

  const keywords = [item.title, item.description ?? '', item.meta ?? '', ...(item.keywords ?? [])]
    .filter(Boolean)
    .join(' · ');

  const meta = item.meta ? `\n          <p class="meta">${escapeHtml(item.meta)}</p>` : '';
  const description = item.description
    ? `\n          <p class="catalogue-item-description">${escapeHtml(item.description)}</p>`
    : '';

  return `          <article class="card" ${CATALOGUE_ITEM_ATTRIBUTE} data-title="${escapeHtml(item.title)}" data-keywords="${escapeHtml(keywords)}"${facets}${item.updatedAt ? ` data-updated="${escapeHtml(item.updatedAt)}"` : ''}>
            <h3><a href="${escapeHtml(item.href)}">${escapeHtml(item.title)}</a></h3>${description}${meta}
          </article>`;
}

/**
 * Renders the empty state.
 *
 * It is hidden by default and shown by the script when nothing matches, so a
 * reader who never runs the script never sees an empty box on a page that is
 * full of results.
 */
export function renderCatalogueEmptyState(spec: CatalogueSpec): string {
  return `      <p class="catalogue-empty" data-catalogue-empty hidden>${escapeHtml(spec.emptyMessage)}</p>`;
}

/**
 * The options of one facet, taken from the items themselves.
 *
 * A facet that every record shares is not a useful filter, so it is dropped
 * rather than shown as a control with one meaningful choice.
 */
export function facetOptions(
  items: Array<Pick<CatalogueItemSpec, 'facets'>>,
  facetName: string,
  label: (value: string) => string,
): Array<{ value: string; label: string }> {
  const seen = new Map<string, string>();
  for (const item of items) {
    const value = item.facets?.[facetName];
    if (!value || seen.has(value)) continue;
    seen.set(value, label(value));
  }
  return [
    { value: '', label: 'All' },
    ...Array.from(seen.entries())
      .sort((a, b) => a[0].localeCompare(b[0]))
      .map(([value, text]) => ({ value, label: text })),
  ];
}
