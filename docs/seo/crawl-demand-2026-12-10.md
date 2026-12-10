# Why Google has crawled 7 of our 718 pages

Measured on 10 December 2026 against the Search Console property for
`https://aionvia.site/` (URL-prefix property, verified that day).

## The finding

The limit is crawl demand on a new domain, not anything about the site.

- The domain was registered on 2026-12-05. Google crawls a new host at a low
  rate for a while regardless of what the host contains.
- `robots.txt` allows everything except `/api/` and `/admin`, and sets no
  crawl delay. A Googlebot user-agent fetch of `/careers` returns the full
  prerendered page, identical to a normal fetch. Host status in the console:
  no problems in 90 days. 99% of crawl requests returned 200.
- 24 sampled URLs across every section: all 200, all self-canonical, all
  `index, follow, max-image-preview:large`, each with its own title and its
  own prerendered HTML, median time to first byte 60 ms.
- Internal linking is complete. `/careers` links all 81 career pages,
  `/opportunities` all 89 opportunity pages, and `/learning` links all 26
  category hubs, which between them link all 505 courses. Every sitemap URL
  is reachable in at most three hops. There are no orphans.
- Console readings on the day: sitemap read in full, 718 URLs discovered;
  crawl stats (last updated 12/8) 541 requests, 70% discovery, 91% HTML;
  coverage report (last updated 12/7) knows 7 URLs, 5 indexed and 2 crawled
  and not indexed.

A first pass of this investigation concluded that the learning catalogue
linked only 50 of 531 course URLs. That was wrong: it counted direct course
links and missed the category layer. Corrected above.

## The test the next reading is judged against

Read the console again after about a week. Then:

- If Googlebot has crawled career pages, which are fully linked and were the
  most crawlable set available, and those pages sit in
  "Crawled - currently not indexed" for weeks, the limit is the pages, not
  crawl demand. Move to page quality and content.
- If instead crawling spreads thinly across all sections and the indexed
  count climbs slowly, it is crawl budget on a young domain. Keep waiting.

A rise in indexed pages from 5 toward the low tens inside a week means the
budget explanation holds. A flat crawl rate with a growing
"crawled, not indexed" bucket means it does not.

## What we decided not to do

No page edits, no sitemap churn, no build-time `lastmod` on all 718 URLs.
A uniform build-time date tells Google every page changed every day, which
teaches it to ignore the field. The honest per-page version is not worth the
build work while age is the constraint.
