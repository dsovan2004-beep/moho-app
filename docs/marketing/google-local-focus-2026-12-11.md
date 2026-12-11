# Google local-search follow-up — December 11, 2026

## Confirmed Search Console evidence

Opened existing authorized https://www.moholocal.com/ URL-prefix property in signed-in Chrome. Performance data is available; historical November8 “processing” status is no longer the current state. Inspected28-day Web report, chart explicitly November12–December9, last-update label4hours ago. Real Google clicks include queries naming Mountain House, Manteca and Lathrop; total site-wide traffic also includes legacy out-of-region intent. Do not represent all clicks as local residents, unique people, inquiries or bookings, and do not use site-wide impressions as sponsor reach. Detailed numbers/query examples are private in .private-refresh/2026-12-11-google-seo.json (0600), not committed here.

Page-indexing report last-update December6; categories include noindex, canonical duplicates, redirects, robots blocks, soft404s, crawled/discovered-not-indexed and404s. These are not all errors: intended utility/privacy exclusions and proper-canonical alternates may be correct. Counts cover all known historical pages, not just the current four-city catalog. Remaining duplicate/soft404 cohorts need individual URL inspection and recrawl evidence; no bulk deletion or Validate fix requested.

Sitemaps report shows Success, last read December10, original submitted dateNovember8. Discovery is not indexing; newest December11 additions and /for-business are not claimed indexed. No redundant sitemap/indexing request, removal or access expansion. Core Web Vitals overview has no data; not a pass or failure. Existing admin page source contains moderation, business request and city audit controls plus optional resident outcome totals. Google reports remain external in Search Console; no integrated live Google analytics, sponsor-sales or revenue dashboard claimed.

## Four-city indexing correction

Observed source mismatch: sitemap/discovery already use the four relaunch cities or checked local service coverage, while legacy city/category and outside-city business detail pages still permitted indexing. New local-discovery helper aligns metadata: Mountain House, Tracy, Lathrop and Manteca remain indexable; an outside-city business remains indexable when stored listing-check service_areas explicitly name a relaunch city. Outside-city listings without that evidence and retired city/category pages receive noindex,follow. Direct URLs remain readable; no records deleted and no unrelated canonical/redirect to pretend an outside branch is local. Local category pages now have self canonicals and neutral social titles, removing unsupported “Best” metadata.

Two old SanJose WorldCup promotional routes retired to the current four-city restaurant directory using the existing permanent-redirect pattern. Unverified match-viewing/travel promotional copy is no longer served at those routes. This is a current local-focus decision, not proof of a Google penalty or root cause of every outside query.

[Google noindex guidance](https://developers.google.com/search/docs/crawling-indexing/block-indexing) requires crawlers to access the page to see the tag; existing robots rules unchanged. [Google canonical guidance](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls) supports consistent self canonicals. Google recrawl can take time; no instant removal or ranking uplift claim.

Local preview accepted: all4city metadata indexable with expected canonicals; MantecaHomeServices self canonical/indexable; Brentwood city/SanJoseRestaurants noindex; sampled TraderJoesBrentwood001a047b noindex; Stockton-based PerFix6152d504 retained indexable through checked local coverage; both old campaign routes land on /directory?category=Restaurants. New SEO regression checks protect local/external coverage including malformed/nearby/ZIP-only values. Native production acceptance pending.

## Activity recovery, tied to an actual recurrence

During new-data acceptance, MountainHouse mixed Activity navigation timed out and the rendered page explicitly showed Unable to load activity right now; browser error logs empty. One refresh loaded actual new provider/event entries. Other3city feeds passed. Root cause still unknown; no failing server query identified.

Added query-stage/status/code diagnostics without raw query/error-message/post content, and one fresh retry only for clearly transient status0/408/502/503/504 or recognized fetch transport errors. Permission/query/rate-limit/SQL500 errors are not retried; second transient failure retains visible error. No private data filters, permissions, all-or-nothing visibility semantics or approved gates weakened. Regression tests cover recovery, bounded failures, nonretryable errors and safe logs. This improves recovery/diagnosability, not an established permanent root-cause fix. Local/native final checks pending.

Facebook visibility is separate: Google SEO does not publish into groups. Shared city/service links and previews support voluntary sharing; FB remains unpublished.

## Pre-release acceptance

Final233 regression tests, TypeScript and OpenNext build pass. Local finalActivityMountainHouse loads new provider/event with no visibleerror; /api/spotlight returns spotlight:null for empty config and newestMantecaHomeServices retains organicGarcia with0sponsoredcards. Earlier11SEOmetadata/redirectcases accepted. First attempted localGarcia lookup used A–Zfirst20 and timedout because record was beyond page1; actual organic results loaded, Newest lookup accepted, not a data-loss claim. No fixture paid ad/customer seeded in production. Native production acceptance remains pending.

## Production release acceptance

Native Cloudflare build c9763b76-e5f6-4090-802f-260aba306814 succeeded December 11 at 18:07:59 UTC (10:07:59 AM Pacific). Public build-info.json matches source 4dfcc0845aacf1c6af33721e0f4eab3e5d401fbe. Production checks accepted: four city landings remain indexable/self-canonical; Brentwood city, San Jose category and an outside-only Brentwood business are noindex/follow; checked Stockton provider PerFix remains indexable; Manteca Home Services self-canonical; both retired San Jose campaigns reach the Restaurants directory. Empty sponsorship API returns null; four-city Newest samples have no fabricated paid cards. Mountain House and all four Activity feeds loaded successfully in this sample. No claim that the intermittent Activity root cause is diagnosed, Google has recrawled, rankings improved or a sponsor paid.
