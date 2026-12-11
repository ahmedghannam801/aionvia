/**
 * The behaviour of the public catalogue pages.
 *
 * The page is server-rendered and complete without this file: every record is
 * in the HTML and a reader who never runs this script still sees the whole
 * catalogue. This script adds the search, the filters, the sorting and the
 * result count on top of that.
 *
 * It is loaded from the same origin as the page, so the strict Content
 * Security Policy (`script-src 'self'`) needs no inline script and no hash.
 */
(function () {
  'use strict';

  /**
   * Normalises a string so that two spellings of the same word match.
   *
   * Arabic is written with optional marks (the diacritics) and with several
   * interchangeable letters, so a person who types without the marks must
   * still find the record whose title is written with them. The marks are
   * removed and the interchangeable letters are folded onto one another.
   */
  function normalize(value) {
    return String(value == null ? '' : value)
      .toLowerCase()
      // Arabic diacritics, tatweel and the Quranic annotation marks.
      .replace(/[ً-ْٰـۖ-ۭ]/g, '')
      // Alef forms, ya forms and the ta-marbuta.
      .replace(/[آأإٱ]/g, 'ا')
      .replace(/[ىي]/g, 'ي')
      .replace(/ة/g, 'ه')
      .replace(/\s+/g, ' ')
      .trim();
  }

  /** Every whitespace-separated word of a normalised string. */
  function words(value) {
    var text = normalize(value);
    return text.length ? text.split(' ') : [];
  }

  /** Whether every search word appears in the haystack. */
  function matches(haystack, queryWords) {
    if (!queryWords.length) return true;
    for (var i = 0; i < queryWords.length; i += 1) {
      if (haystack.indexOf(queryWords[i]) === -1) return false;
    }
    return true;
  }

  /** The text of an attribute, or an empty string. */
  function attr(element, name) {
    return element.getAttribute(name) || '';
  }

  /**
   * Wires one catalogue.
   *
   * The container owns the controls and the list. Every item carries its own
   * searchable words and facet values, so the filter works on exactly what the
   * page shows.
   */
  function wireCatalogue(container) {
    var id = container.getAttribute('data-catalogue');
    var search = container.querySelector('[data-catalogue-search]');
    var sorts = container.querySelector('[data-catalogue-sort]');
    var clear = container.querySelector('[data-catalogue-clear]');
    var counter = container.querySelector('[data-catalogue-count]');
    var empty = container.querySelector('[data-catalogue-empty]');

    var facetSelects = Array.prototype.slice.call(
      container.querySelectorAll('select[data-catalogue-facet]'),
    );

    // The items may live in one list or in several sections (the careers
    // catalogue is grouped by domain). Every item of the page belongs to this
    // catalogue, so the whole document is searched for them.
    var items = Array.prototype.slice.call(
      document.querySelectorAll('[data-catalogue-item][data-title]'),
    ).filter(function (element) {
      return !id || element.closest('[data-catalogue="' + id + '"]') === container ||
        element.closest('[data-catalogue-section="' + id + '"]') !== null;
    });

    if (!items.length) return;

    var sections = Array.prototype.slice.call(
      document.querySelectorAll('[data-catalogue-section="' + id + '"]'),
    );

    var template = counter ? attr(counter, 'data-count-template') : '{shown} of {total}';
    var total = items.length;

    /** The value of a facet of an item. */
    function facetValue(item, name) {
      return attr(item, 'data-catalogue-facet-' + name);
    }

    /** The normalised haystack of an item. */
    function haystackOf(item) {
      var raw = attr(item, 'data-keywords') || attr(item, 'data-title');
      return normalize(raw);
    }

    /** Applies the current controls and repaints the list. */
    function apply() {
      var queryWords = words(search ? search.value : '');
      var active = {};

      facetSelects.forEach(function (select) {
        var name = attr(select, 'data-catalogue-facet');
        active[name] = select.value || '';
      });

      var shown = 0;

      items.forEach(function (item) {
        var haystack = haystackOf(item);
        var keep = matches(haystack, queryWords);

        if (keep) {
          Object.keys(active).forEach(function (name) {
            var wanted = active[name];
            if (!wanted) return;
            if (facetValue(item, name) !== wanted) keep = false;
          });
        }

        item.hidden = !keep;
        if (keep) shown += 1;
      });

      // A section that lost every card is not shown empty.
      sections.forEach(function (section) {
        var visible = section.querySelectorAll('[data-catalogue-item]:not([hidden])').length;
        section.hidden = visible === 0;
      });

      var order = sorts ? sorts.value : 'relevance';
      if (order && order !== 'relevance') {
        var sorted = items.slice().sort(function (a, b) {
          if (order === 'alphabetical') {
            return attr(a, 'data-title').localeCompare(attr(b, 'data-title'));
          }
          if (order === 'updated') {
            return attr(b, 'data-updated').localeCompare(attr(a, 'data-updated'));
          }
          return 0;
        });
        sorted.forEach(function (item) {
          var parent = item.parentNode;
          if (parent) parent.appendChild(item);
        });
      }

      if (counter) {
        counter.textContent = template
          .replace('{shown}', String(shown))
          .replace('{total}', String(total));
      }

      if (empty) empty.hidden = shown !== 0;

      if (clear) {
        var dirty = queryWords.length > 0;
        facetSelects.forEach(function (select) {
          if (select.value) dirty = true;
        });
        clear.hidden = !dirty;
      }
    }

    if (search) {
      var timer = null;
      search.addEventListener('input', function () {
        if (timer) window.clearTimeout(timer);
        timer = window.setTimeout(apply, 120);
      });
      search.addEventListener('search', apply);
    }

    facetSelects.forEach(function (select) {
      select.addEventListener('change', apply);
    });

    if (sorts) sorts.addEventListener('change', apply);

    if (clear) {
      clear.addEventListener('click', function () {
        if (search) search.value = '';
        facetSelects.forEach(function (select) {
          select.value = '';
        });
        if (sorts) sorts.value = 'relevance';
        apply();
        if (search) search.focus();
      });
    }

    apply();
  }

  function start() {
    Array.prototype.slice
      .call(document.querySelectorAll('[data-catalogue]'))
      .forEach(wireCatalogue);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();
