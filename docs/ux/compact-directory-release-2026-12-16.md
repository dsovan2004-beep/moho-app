# Compact mobile directory release — December 16, 2026

Resident problem: the competitor audit found the mobile directory spent its first screen on repeated city/category/sort controls before listings. Deliver one focused hierarchy/card batch; preserve exact discovery filters, evidence and safe contact/return routes.

## Changes

Mobile search remains immediately available. City/category/sort now live in one native expandable Filters row with current city/category/Newest shown. Desktop sidebar unchanged. Removed duplicate city-only chip row on mobile; active service/category/query removal still available. Existing BrowseServices remains. City shortlist sharing moved after results, retaining the existing safe sharing/copy flow without duplicate IDs. Suggest remains in desktop header; mobile AddListing and empty-state missing-business suggestion remain. This batch does not add imagery, reviews, inferred coverage or provider records.

Directory cards retain two-line descriptions, gain a category-icon tile on mobile, use compact dated evidence with full checked coverage always visible, and place service tags inside the existing evidence disclosure. Full source/scope remains expandable. Directory-only compact contact layout puts Call/Website side by side; accessible call labels retain actual phone and business name, existing SMS/form-first preferences and safe URL handling remain. Default contact/evidence layouts on detail pages unchanged. Existing desktop image handling unchanged; no new mobile portfolio/photo reuse introduced. Photo rights tasks remain OPEN.

## Local acceptance

243 regression tests PASS, TypeScript PASS, final OpenNext build PASS. Disposable PostgreSQL55439 used for existing security/database suite; local Wrangler8788 normal-browser preview.

390×844 viewport: Lathrop base directory first card top600px/title619px; no horizontal overflow. Contact rectangles46px high, source action44px. Full service tags/scope/source disclosure opened successfully. MHNewest first title706px/nooverflow. Native filters changed Newest and then city with settled state preserving sort. Manteca moving/Newest listing detail return preserved exact city/category/service/sort; no-match search showed honest same-city recovery and warning before other-city discovery. Tracy1280px desktop showed one visible search/nooverflow and current records. Browser viewport is not a physical-phone test. No claim of measured conversion or all routes/devices tested.

Earlier read immediately after navigation can show prior state; acceptance uses settled rendered state. No historical Activity incident fix claimed; no data/security/query changes made.

## Release

LIVE ACCEPTED: app source **969af02293bf353ea006c670660ce1cdfa7eeb31**, native moho-web build **03ecf3f0-3d74-4ed8-9948-5c99ec506397** completed success **December16 09:04:28UTC /01:04:28PST**. Public build-info.json matches exact source. Build and deployment source guards retained. Local precommit build-info was not used as release proof.

Production normal-browser acceptance:390×844 Lathrop firstcard600/title619px; MHNewest firsttitle706px; all four city result routes checked, no sampled horizontal overflow. Manteca moving card call targettel:+12094071201 and expanded moving/piano evidence accepted; detail Back to Manteca results returns exact city/category/service/newest. Settled Newest selection survives city change. Tracy no-match RemoveSearchTerm stays inTracy;1280px desktop has one visible search/nooverflow. Viewport initially applied to the older dashboard tab, so the first production screenshot was desktop; resized the actual production tab and verified390×844 dimensions before mobile acceptance. Physical-phone QA remains separate and unclaimed. All temporary preview/database processes stopped; viewport reset.

No directory records, approval/check dates or photos changed by this release. Shared card/contact components keep full default detail behavior; compact rendering is directory-only.

FB UNPUBLISHED; photos OPEN; pet reporting LIVE. Next.js/Cloudflare/Supabase retained. Continuous provider accuracy/coverage, current events and attributable Activity failure evidence remain next operational priorities after this bounded release.
