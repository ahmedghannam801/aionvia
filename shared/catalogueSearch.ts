/**
 * Search and faceted filtering for the three public catalogues.
 *
 * The public catalogues — the career roles, the learning resources and the
 * opportunities — are server-rendered pages, and they are the part of Aionvia
 * a visitor can reach without an account. Before this module they were
 * alphabetical lists: somebody who wanted one specific skill had to scroll a
 * catalogue of five hundred rows to find it (audit ISS-04).
 *
 * Everything here is pure and dependency-free, so it runs unchanged in the
 * Cloudflare Worker, in the Node server and in the test suite. The public
 * pages run no JavaScript at all (they are served with `script-src 'none'`),
 * so the search is an ordinary GET form and the filters are ordinary links:
 * the state lives in the URL, a narrowed page can be shared or bookmarked,
 * and the whole thing works with a keyboard, a screen reader, or no
 * scripting.
 *
 * MATCHING, IN THE WORDS PEOPLE USE
 * A visitor types English, Arabic, a misspelling, or an abbreviation. Both
 * sides are normalised before they are compared:
 *
 *   - Arabic diacritics, tatweel and the spelling variants of alef, ya,
 *     ta-marbuta and hamza are folded, so "إدارة", "ادارة" and "اداره" are
 *     the same word;
 *   - Arabic-Indic digits become Latin digits;
 *   - Latin accents are folded, case is folded, "&" reads as "and";
 *   - an Arabic query is expanded through a small dictionary of the terms
 *     people actually type ("تصميم" → design, "موارد بشرية" → human
 *     resources), because the catalogue itself is written in English;
 *   - every query word must land somewhere in the record, and a word may
 *     land as an exact word, a prefix, a substring, a subsequence or a one-
 *     or two-character misspelling.
 *
 * A query that finds nothing through the strict rule is retried as a partial
 * match, so "data cairo" still returns the data opportunities rather than an
 * empty page.
 */

/* -------------------------------------------------------------------------- */
/* Text normalisation                                                         */
/* -------------------------------------------------------------------------- */

/** Arabic diacritics (tashkeel), the superscript alef and the Quranic marks. */
const ARABIC_MARKS = /[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED]/g;

/** Tatweel: the elongation character that is invisible in a comparison. */
const TATWEEL = /\u0640/g;

/** The alef family: أ إ آ ٱ all read as a bare alef. */
const ALEF_FAMILY = /[\u0622\u0623\u0625\u0671]/g;

/** Arabic-Indic and Extended Arabic-Indic digits. */
const ARABIC_INDIC = /[\u0660-\u0669]/g;
const EXTENDED_ARABIC_INDIC = /[\u06F0-\u06F9]/g;

/**
 * Normalises text for comparison.
 *
 * The result is what a person meant to type rather than what they typed: no
 * case, no accents, no Arabic diacritics, no spelling variants, one space
 * between words.
 */
export function normalizeCatalogueText(value: string): string {
  return value
    .toString()
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(ARABIC_MARKS, '')
    .replace(TATWEEL, '')
    .replace(ALEF_FAMILY, '\u0627')
    .replace(/\u0649/g, '\u064A')
    .replace(/\u0629/g, '\u0647')
    .replace(/\u0624/g, '\u0648')
    .replace(/\u0626/g, '\u064A')
    .replace(ARABIC_INDIC, (digit) => String(digit.charCodeAt(0) - 0x0660))
    .replace(EXTENDED_ARABIC_INDIC, (digit) => String(digit.charCodeAt(0) - 0x06f0))
    .replace(/&/g, ' and ')
    .replace(/[^\p{L}\p{N}+#/\s.-]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/** The words of a normalised string. */
export function catalogueWords(value: string): string[] {
  return normalizeCatalogueText(value).split(' ').filter(Boolean);
}

/** A comparison form with every separator removed. */
function compact(value: string): string {
  return normalizeCatalogueText(value).replace(/[^\p{L}\p{N}+#]/gu, '');
}

/** Levenshtein distance, abandoned as soon as it exceeds `max`. */
function editDistance(a: string, b: string, max: number): number {
  if (a === b) return 0;
  if (Math.abs(a.length - b.length) > max) return max + 1;
  if (!a.length) return b.length;
  if (!b.length) return a.length;

  let previous = new Array<number>(b.length + 1);
  let current = new Array<number>(b.length + 1);
  for (let j = 0; j <= b.length; j += 1) previous[j] = j;

  for (let i = 1; i <= a.length; i += 1) {
    current[0] = i;
    let rowMin = current[0];
    for (let j = 1; j <= b.length; j += 1) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      current[j] = Math.min(previous[j] + 1, current[j - 1] + 1, previous[j - 1] + cost);
      if (current[j] < rowMin) rowMin = current[j];
    }
    if (rowMin > max) return max + 1;
    const swap = previous;
    previous = current;
    current = swap;
  }
  return previous[b.length];
}

/** True when the letters of `needle` appear in `haystack` in order. */
function isSubsequence(needle: string, haystack: string): boolean {
  if (!needle) return true;
  let index = 0;
  for (const character of haystack) {
    if (character === needle[index]) index += 1;
    if (index === needle.length) return true;
  }
  return false;
}

/* -------------------------------------------------------------------------- */
/* Arabic to English                                                          */
/* -------------------------------------------------------------------------- */

/**
 * The terms people type in Arabic, and what they are called in the
 * catalogue.
 *
 * This is deliberately a dictionary of meanings, not a transliteration: the
 * catalogue is written in English, so "تصميم" has to reach "Design". Every
 * key is normalised at module load, so a key may be written with the spelling
 * a person would use on a keyboard and still match "إدارة" or "ادارة".
 */
const ARABIC_TERMS_RAW: Record<string, string[]> = {
  // Domains and fields.
  'تصميم': ['design'],
  'تصميم جرافيك': ['graphic design'],
  'جرافيك': ['graphic design'],
  'واجهات': ['ui'],
  'تجربة المستخدم': ['user experience', 'ux'],
  'برمجة': ['programming'],
  'مبرمج': ['developer'],
  'تطوير': ['development'],
  'تطوير ويب': ['web development'],
  'ويب': ['web'],
  'مواقع': ['web'],
  'بيانات': ['data'],
  'تحليل': ['analysis'],
  'محلل': ['analyst'],
  'احصاء': ['statistics'],
  'ذكاء اصطناعي': ['artificial intelligence', 'ai'],
  'تعلم الاله': ['machine learning'],
  'تعلم الآلة': ['machine learning'],
  'تسويق': ['marketing'],
  'اعلان': ['advertising'],
  'محتوى': ['content'],
  'سيو': ['seo'],
  'محاسبة': ['accounting'],
  'مالية': ['finance'],
  'تمويل': ['finance'],
  'استثمار': ['investment'],
  'تدقيق': ['audit'],
  'مبيعات': ['sales'],
  'خدمة عملاء': ['customer service'],
  'موارد بشرية': ['human resources', 'hr'],
  'توظيف': ['recruiting', 'talent'],
  'ادارة': ['management'],
  'ادارة مشاريع': ['project management'],
  'مشاريع': ['projects'],
  'عمليات': ['operations'],
  'سلسلة امداد': ['supply chain'],
  'لوجستيات': ['logistics'],
  'مشتريات': ['procurement'],
  'صحة': ['healthcare', 'health'],
  'طب': ['medical'],
  'تمريض': ['nursing'],
  'صيدلة': ['pharmacy'],
  'تعليم': ['education'],
  'تدريس': ['teaching'],
  'مدرس': ['teacher'],
  'قانون': ['legal', 'law'],
  'امتثال': ['compliance'],
  'امن': ['security'],
  'امن سيبراني': ['cybersecurity'],
  'سيبراني': ['cybersecurity'],
  'شبكات': ['networking'],
  'هندسة': ['engineering'],
  'ميكانيكا': ['mechanical'],
  'كهرباء': ['electrical'],
  'مدني': ['civil'],
  'سحابة': ['cloud'],
  'سحابي': ['cloud'],
  'فريلانس': ['freelance'],
  'صحافة': ['journalism'],
  'تصوير': ['photography'],
  'فيديو': ['video'],
  'مونتاج': ['editing'],
  'موسيقى': ['music'],
  'سياحة': ['tourism'],
  'ضيافة': ['hospitality'],
  'زراعة': ['agriculture'],
  'طاقة': ['energy'],
  'بيئة': ['environment'],
  'تعليم لغات': ['language'],
  'انجليزي': ['english'],
  'عربي': ['arabic'],
  // Levels, cost, place, format.
  'بايثون': ['python'],
  'جافا': ['java'],
  'جافاسكريبت': ['javascript'],
  'سيكوال': ['sql'],
  'اكسل': ['excel'],
  'كانفا': ['canva'],
  'فوتوشوب': ['photoshop'],
  'فيجما': ['figma'],
  'لينكس': ['linux'],
  'مايكروسوفت': ['microsoft'],
  'جوجل': ['google'],
  'مبتدئ': ['beginner'],
  'متوسط': ['intermediate'],
  'متقدم': ['advanced'],
  'مجاني': ['free'],
  'مدفوع': ['paid'],
  'شهادة': ['certificate'],
  'دورة': ['course'],
  'كورس': ['course'],
  'دورات': ['course'],
  'كتاب': ['book'],
  'مشروع': ['project'],
  'عن بعد': ['remote'],
  'حضوري': ['onsite'],
  // Opportunities and work.
  'تطوع': ['volunteer', 'volunteering'],
  'تطوعي': ['volunteer'],
  'فرصة': ['opportunity'],
  'فرص': ['opportunity'],
  'منحة': ['scholarship', 'fellowship'],
  'زمالة': ['fellowship'],
  'تدريب': ['internship', 'training'],
  'وظيفة': ['job'],
  'وظائف': ['job'],
  'عمل': ['job', 'work'],
  'مسابقة': ['competition'],
  'برنامج': ['program'],
  'مصر': ['egypt'],
  'القاهرة': ['cairo'],
  'الاسكندرية': ['alexandria'],
  'الجيزة': ['giza'],
  'اونلاين': ['online'],
  'عن بعد ': ['remote'],
};

/** The dictionary above, keyed by normalised term. */
export const ARABIC_TERMS: Record<string, string[]> = (() => {
  const table: Record<string, string[]> = {};
  for (const [term, english] of Object.entries(ARABIC_TERMS_RAW)) {
    const key = normalizeCatalogueText(term);
    if (!key) continue;
    table[key] = Array.from(new Set([...(table[key] ?? []), ...english.map(normalizeCatalogueText)]));
  }
  return table;
})();

/** True when the text holds at least one Arabic letter. */
export function containsArabic(value: string): boolean {
  return /[\u0600-\u06FF]/.test(value);
}

/**
 * Rewrites an Arabic query in the catalogue's own words.
 *
 * The longest dictionary phrase wins, so "موارد بشرية" is read as human
 * resources rather than as two unrelated words. Anything the dictionary does
 * not know is left exactly as typed, so a record that is itself written in
 * Arabic still matches.
 */
export function expandArabicQuery(query: string): string {
  const words = normalizeCatalogueText(query).split(' ').filter(Boolean);
  if (!words.length) return '';
  const out: string[] = [];
  let index = 0;
  while (index < words.length) {
    let consumed = 0;
    for (let span = Math.min(3, words.length - index); span >= 1; span -= 1) {
      const phrase = words.slice(index, index + span).join(' ');
      const english = ARABIC_TERMS[phrase];
      if (english && english.length) {
        out.push(english[0]);
        consumed = span;
        break;
      }
    }
    if (consumed === 0) {
      out.push(words[index]);
      consumed = 1;
    }
    index += consumed;
  }
  return out.join(' ');
}

/* -------------------------------------------------------------------------- */
/* Scoring                                                                    */
/* -------------------------------------------------------------------------- */

/** One searchable field of a record, and how much a hit in it is worth. */
export interface CatalogueField {
  value: string;
  /** 1 = description, 2 = a secondary field, 3 = the title. */
  weight: number;
}

/** One record as the search and the facets see it. */
export interface CatalogueEntry {
  /** Stable identity, used by the tests and the rendering. */
  id: string;
  /** Where the record's own page lives. */
  href: string;
  title: string;
  /** The line under the title, already composed for display. */
  subtitle: string;
  /** An optional third line, e.g. a duration. */
  meta?: string;
  /** An optional short label shown at the top of the card. */
  chip?: string;
  /** The text the search reads, weighted. */
  fields: CatalogueField[];
  /** The facet values this record carries, keyed by facet id. */
  facets: Record<string, string[]>;
}

/** A facet value as the catalogue defines it. */
export interface FacetOption {
  value: string;
  label: string;
}

/** One group of facets, e.g. Level or Provider. */
export interface FacetGroup {
  /** The URL parameter, e.g. `level`. */
  id: string;
  label: string;
  /** A short note under the heading, e.g. a unit. */
  hint?: string;
  options: FacetOption[];
}

/** The selected values, keyed by facet id. */
export type SelectedFacets = Record<string, string[]>;

/** A scored record, kept with its score so a stable order is possible. */
interface ScoredEntry {
  entry: CatalogueEntry;
  score: number;
}

/** The words of a query, with the Arabic ones rewritten in English. */
function queryVariants(rawQuery: string): string[] {
  const normalised = normalizeCatalogueText(rawQuery);
  if (!normalised) return [];
  const variants = [normalised];
  if (containsArabic(normalised)) {
    const expanded = expandArabicQuery(normalised);
    if (expanded && expanded !== normalised) variants.push(expanded);
  }
  return Array.from(new Set(variants));
}

/** How well one word lands in one field: 0 when it does not land at all. */
function scoreToken(token: string, field: { text: string; words: string[]; weight: number }): number {
  if (field.words.includes(token)) return 60 * field.weight;
  if (field.text.includes(token)) return 45 * field.weight;
  if (token.length >= 4) {
    const tolerance = token.length <= 5 ? 1 : token.length <= 9 ? 2 : 3;
    for (const word of field.words) {
      if (word.length < 4) continue;
      if (Math.abs(word.length - token.length) > tolerance) continue;
      if (editDistance(token, word, tolerance) <= tolerance) return 30 * field.weight;
    }
    // A misspelling of a longer field (a provider, a description) still counts
    // when the query is one word: "courseraa" should reach Coursera.
    if (token.length >= 6 && field.text.length >= 6) {
      const compactField = compact(field.text);
      if (Math.abs(compactField.length - compact(token).length) <= tolerance) {
        if (editDistance(compact(token), compactField, tolerance) <= tolerance) {
          return 24 * field.weight;
        }
      }
    }
  }
  return 0;
}

/**
 * Scores one record against one normalised query.
 *
 * Returns 0 when the record does not match, which is what removes it from the
 * results. Every query word has to land somewhere: that is what makes
 * "python data" a narrowing query rather than a wider one.
 */
function scoreEntry(entry: CatalogueEntry, query: string): number {
  const tokens = query.split(' ').filter(Boolean);
  if (!tokens.length) return 0;

  const title = normalizeCatalogueText(entry.title);
  const titleWords = title.split(' ').filter(Boolean);
  const titleCompact = compact(entry.title);
  const queryCompact = tokens.join('');

  if (title === query) return 1200;
  if (titleCompact === queryCompact) return 1100;
  if (title.startsWith(query)) return 900;
  if (title.includes(query)) return 820;

  const fields = entry.fields.map((field) => ({
    text: normalizeCatalogueText(field.value),
    words: normalizeCatalogueText(field.value).split(' ').filter(Boolean),
    weight: field.weight,
  }));

  let total = 0;
  let titleHits = 0;
  for (const token of tokens) {
    let best = 0;
    if (titleWords.includes(token)) {
      best = 200;
      titleHits += 1;
    } else if (title.includes(token)) {
      best = 160;
      titleHits += 1;
    }
    for (const field of fields) {
      const score = scoreToken(token, field);
      if (score > best) best = score;
    }
    if (best === 0) return 0;
    total += best;
  }

  // A whole-query subsequence is what makes "financ anal" and "dsata" work.
  const compactQuery = tokens.join('');
  if (compactQuery.length >= 4 && isSubsequence(compactQuery, titleCompact)) {
    total += 90;
  }

  return 300 + total + titleHits * 40;
}

/**
 * Counts how many of the query's words land in a record, for the partial
 * pass that runs only when the strict pass found nothing.
 */
function countTokenHits(entry: CatalogueEntry, query: string): number {
  const tokens = query.split(' ').filter(Boolean);
  const fields = entry.fields.map((field) => ({
    text: normalizeCatalogueText(field.value),
    words: normalizeCatalogueText(field.value).split(' ').filter(Boolean),
    weight: field.weight,
  }));
  const title = normalizeCatalogueText(entry.title);
  let hits = 0;
  for (const token of tokens) {
    if (title.includes(token)) {
      hits += 1;
      continue;
    }
    if (fields.some((field) => scoreToken(token, field) > 0)) hits += 1;
  }
  return hits;
}

/** The result of a text search: the records, in order, and how they matched. */
export interface CatalogueSearchResult {
  entries: CatalogueEntry[];
  /** True when the strict pass found nothing and partial matches are shown. */
  partial: boolean;
}

/**
 * Searches a catalogue.
 *
 * An empty query returns the catalogue in its own order, which is what the
 * unfiltered page shows.
 */
export function searchCatalogue(entries: CatalogueEntry[], rawQuery: string): CatalogueSearchResult {
  const variants = queryVariants(rawQuery);
  if (!variants.length) return { entries: [...entries], partial: false };

  const scored: ScoredEntry[] = [];
  for (const entry of entries) {
    let best = 0;
    for (const variant of variants) {
      const score = scoreEntry(entry, variant);
      if (score > best) best = score;
    }
    if (best > 0) scored.push({ entry, score: best });
  }

  if (scored.length === 0) {
    // Nothing matched every word. Show the records that matched most of them
    // rather than an empty page: a visitor who types "data cairo" is asking a
    // question, not making a mistake.
    const tokens = variants[0].split(' ').filter(Boolean);
    if (tokens.length > 1) {
      const needed = Math.max(1, Math.ceil(tokens.length / 2));
      const partial: ScoredEntry[] = [];
      for (const entry of entries) {
        const hits = Math.max(...variants.map((variant) => countTokenHits(entry, variant)));
        if (hits >= needed) partial.push({ entry, score: hits * 100 });
      }
      if (partial.length) {
        partial.sort((a, b) => b.score - a.score || a.entry.title.localeCompare(b.entry.title));
        return { entries: partial.map((item) => item.entry), partial: true };
      }
    }
    return { entries: [], partial: false };
  }

  scored.sort((a, b) => b.score - a.score || a.entry.title.localeCompare(b.entry.title));
  return { entries: scored.map((item) => item.entry), partial: false };
}

/* -------------------------------------------------------------------------- */
/* The URL                                                                    */
/* -------------------------------------------------------------------------- */

/** Reads a query string, tolerating a missing one. */
export function readSearchParams(search: string | URLSearchParams | undefined): URLSearchParams {
  if (search instanceof URLSearchParams) return new URLSearchParams(search.toString());
  if (!search) return new URLSearchParams();
  const withoutPrefix = search.startsWith('?') ? search.slice(1) : search;
  return new URLSearchParams(withoutPrefix);
}

/** The query text a URL asks for, trimmed. */
export function readCatalogueQuery(params: URLSearchParams): string {
  return (params.get('q') ?? '').trim();
}

/**
 * The selected facet values a URL asks for.
 *
 * A value the catalogue does not offer is dropped: a stale or hand-edited link
 * must not silently empty the page, and it must not be echoed back as a
 * filter the visitor cannot remove.
 */
export function readSelectedFacets(params: URLSearchParams, groups: FacetGroup[]): SelectedFacets {
  const selected: SelectedFacets = {};
  for (const group of groups) {
    const known = new Set(group.options.map((option) => option.value));
    const values = params.getAll(group.id).filter((value) => known.has(value));
    if (values.length) selected[group.id] = Array.from(new Set(values));
  }
  return selected;
}

/** Writes a query and a set of facets back into a canonical URL. */
export function catalogueHref(
  basePath: string,
  query: string,
  selected: SelectedFacets,
  groups: FacetGroup[]
): string {
  const params = new URLSearchParams();
  const trimmed = query.trim();
  if (trimmed) params.set('q', trimmed);
  for (const group of groups) {
    const values = (selected[group.id] ?? []).slice().sort();
    for (const value of values) params.append(group.id, value);
  }
  const queryString = params.toString();
  return queryString ? `${basePath}?${queryString}` : basePath;
}

/* -------------------------------------------------------------------------- */
/* The view                                                                   */
/* -------------------------------------------------------------------------- */

export interface FacetOptionView extends FacetOption {
  count: number;
  selected: boolean;
  /** The URL that adds this value, or removes it when it is already on. */
  href: string;
}

export interface FacetGroupView {
  id: string;
  label: string;
  hint?: string;
  options: FacetOptionView[];
  /** How many options are offered in total, for the "and N more" note. */
  totalOptions: number;
}

/** A filter that is currently on, and the link that takes it off. */
export interface ActiveFilterView {
  facetId: string;
  facetLabel: string;
  value: string;
  label: string;
  href: string;
}

export interface CatalogueView {
  basePath: string;
  query: string;
  /** How many records the catalogue holds. */
  total: number;
  /** How many matched the query and the filters. */
  matched: number;
  /** How many of those are rendered. */
  shown: number;
  /** True when more matched than were rendered. */
  limited: boolean;
  /** True when the query or a filter is on. */
  isFiltered: boolean;
  /** True when the results are partial matches. */
  partial: boolean;
  entries: CatalogueEntry[];
  facets: FacetGroupView[];
  active: ActiveFilterView[];
  /** The URL that removes everything. */
  clearHref: string;
}

/** How many records one page of results renders at most. */
export const CATALOGUE_PAGE_SIZE = 60;

/**
 * Builds everything a catalogue page needs to render: the records to show,
 * the facet groups with their counts and their toggle links, the filters that
 * are on, and the links that take them off.
 *
 * The counts are computed over the records that match the query and every
 * OTHER facet, which is the rule that keeps a facet usable: a visitor looking
 * at the level filter still sees how many Beginner records the query has, not
 * how many survive the level they have already chosen.
 */
export function buildCatalogueView(options: {
  basePath: string;
  entries: CatalogueEntry[];
  groups: FacetGroup[];
  params: URLSearchParams;
  pageSize?: number;
}): CatalogueView {
  const { basePath, entries, groups } = options;
  const pageSize = options.pageSize ?? CATALOGUE_PAGE_SIZE;
  const query = readCatalogueQuery(options.params);
  const selected = readSelectedFacets(options.params, groups);

  const searched = searchCatalogue(entries, query);

  const matchesExcept = (entry: CatalogueEntry, exceptFacetId: string | null): boolean => {
    for (const group of groups) {
      if (group.id === exceptFacetId) continue;
      const values = selected[group.id] ?? [];
      if (!values.length) continue;
      const held = entry.facets[group.id] ?? [];
      if (!values.some((value) => held.includes(value))) return false;
    }
    return true;
  };

  const matchedEntries = searched.entries.filter((entry) => matchesExcept(entry, null));

  const facetViews: FacetGroupView[] = groups.map((group) => {
    const counts = new Map<string, number>();
    for (const entry of searched.entries) {
      if (!matchesExcept(entry, group.id)) continue;
      const held = new Set(entry.facets[group.id] ?? []);
      for (const value of held) counts.set(value, (counts.get(value) ?? 0) + 1);
    }
    const active = new Set(selected[group.id] ?? []);
    const options: FacetOptionView[] = group.options
      .map((option) => ({
        value: option.value,
        label: option.label,
        count: counts.get(option.value) ?? 0,
        selected: active.has(option.value),
        href: catalogueHref(
          basePath,
          query,
          {
            ...selected,
            [group.id]: active.has(option.value)
              ? (selected[group.id] ?? []).filter((value) => value !== option.value)
              : [...(selected[group.id] ?? []), option.value],
          },
          groups
        ),
      }))
      // A value no record carries is not offered: a filter that can only
      // empty the page is not a filter.
      .filter((option) => option.count > 0 || option.selected)
      .sort((a, b) => b.count - a.count || a.label.localeCompare(b.label));
    return {
      id: group.id,
      label: group.label,
      hint: group.hint,
      options,
      totalOptions: group.options.length,
    };
  });

  const active: ActiveFilterView[] = [];
  for (const group of groups) {
    for (const value of selected[group.id] ?? []) {
      const option = group.options.find((candidate) => candidate.value === value);
      active.push({
        facetId: group.id,
        facetLabel: group.label,
        value,
        label: option?.label ?? value,
        href: catalogueHref(
          basePath,
          query,
          {
            ...selected,
            [group.id]: (selected[group.id] ?? []).filter((entry) => entry !== value),
          },
          groups
        ),
      });
    }
  }

  return {
    basePath,
    query,
    total: entries.length,
    matched: matchedEntries.length,
    shown: Math.min(matchedEntries.length, pageSize),
    limited: matchedEntries.length > pageSize,
    isFiltered: Boolean(query) || active.length > 0,
    partial: searched.partial,
    entries: matchedEntries.slice(0, pageSize),
    facets: facetViews,
    active,
    clearHref: basePath,
  };
}
