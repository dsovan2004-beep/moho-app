# Local Google SEO and event discovery — December 15, 2026

## Current Google evidence

Read the existing authorized URL-prefix Search Console property. Current Web performance covers November15–December12; actual local-intent clicked queries present alongside legacy out-of-region searches. Detailed metrics and query examples remain private in .private-refresh/2026-12-15-google-seo.json, not Git. Clicks are not unique residents, geographic visitor proof, inquiries or bookings; rolling windows overlap and do not prove release attribution.

Sitemap status Success, last read December13. Indexing report last updated December10, before the latest December11 app release, so it cannot prove that release was recrawled. Exclusions include intentional noindex, canonical alternatives and redirects; do not bulk validate/remove them. Mountain House, Tracy, Lathrop and Manteca city URLs each showed indexed. MountainHouse lastcrawlDec6/selfcanonical; TracyDec8/selfcanonical; MantecaDec14/selfcanonical, successful smartphone crawl and indexing allowed. Lathrop indexed state observed with correct URL; crawl details not recorded. Initial automation loop captured a stale result during navigation; discarded the Tracy capture and re-inspected independently. No indexing requests, removals, property changes, access expansion or resubmission.

MountainHouse/Manteca URL reports show Temporary processing error under sitemap discovery while the main sitemap report is successful. Track this distinction, not a diagnosed sitewide sitemap outage. Core Web Vitals overview still No data, not a pass/fail claim. Next meaningful inspection: substantive submitted/local URLs among nonindexed examples and later crawl changes; no repetitive same-day processing polls.

## Implemented SEO correction

app/events/[id] inherited the generic site title/description with no event-specific canonical. Added approved-record metadata with actual title/city, Pacific calendar date, venue and stable detail canonical/OG URL; expired events say Past event in the description. Out-of-four-city events noindex/follow, direct pages remain readable. No invented prices, attendance, organizer credentials, ratings, event schema eligibility or photo rights. Missing/unapproved records return not-found metadata/noindex. Request-scoped React cache shares the approved event read between metadata and page rendering. No schema/auth/RLS changes.

All239 regressions, TypeScript and OpenNext build pass. Local normal-browser checks: upcoming Tracy, Lathrop and Manteca event titles/date/venue/canonical/OG exact; archived MountainHouse December14 event says Past event with the real Pacific date. Native production acceptance PENDING. A deployment does not guarantee Google recrawl, chosen snippets, rankings or Facebook distribution.

## Published dated events

- **English Conversation Club for Adults — December 18** — `24ea6b17-0abe-4f47-a34f-6503df8ef134`, 2026-12-18T16:00:00-08:00–2026-12-18T17:00:00-08:00; Tracy Branch Library, Wadsworth Room, 20 E. Eaton Avenue, Tracy. [Organizer](https://www.ssjcpl.org/events-services/events-calendar/tracy/reoccurring-weekly-monthly-events/english-conversation-club-for-adults?id=1797638400-211630). Adults practice English conversation in a group setting. Exact occurrence, audience, venue and Pacific times checked December 15, 2026 on the official library page. Confirm registration, capacity, fees and schedule changes directly; no additional recurrence inferred.

- **Adult/Teen Yoga — December 19** — `dcf672bd-b7c1-4a3c-95ae-7d638a00c344`, 2026-12-19T11:00:00-08:00–2026-12-19T12:30:00-08:00; Tracy Branch Library, Wadsworth Room, 20 E. Eaton Avenue, Tracy. [Organizer](https://www.ssjcpl.org/events-services/events-calendar/tracy/december-2026/adult-teen-yoga?id=1797706800-246938). Library yoga session advertised for adults and teens. Exact occurrence, venue and Pacific times checked December 15, 2026 on the official library page. Confirm exact ages, registration, equipment, capacity, suitability and any fees directly. No instructor credentials or medical benefits independently verified; no recurrence inferred.

Guarded exact city/start/source/title duplicates checked; 2approved events inserted. Anonymous API HTTP200 with2records and exact title/city/venue/source/start/end match. Private manifest/readback outside Git. No images imported. Production details and Activity acceptance pending below. This is a Tracy-only event addition, not four new cities or provider additions.

Provider leads Grasso and ValleyPro already exist, deduplicated; no fake new listings or artificial recheck dates. AllStateAirDuct primary page inaccessible to research tool, held; no phone, coverage, availability or quality guessed. Independent Lathrop/Manteca sitter/walker gap remains open.

Facebook unpublished; photo tasks OPEN, labeled satellite retained. Pet reporting LIVE. Sponsorship enquiry and inactive placement controls retained; merchant payment/refund path, final terms and genuine buyer/payment remain open. No messages, payments, new accounts/access or outreach. This pre-9AM scoped increment does not complete the Tuesday9AM freshness period.
