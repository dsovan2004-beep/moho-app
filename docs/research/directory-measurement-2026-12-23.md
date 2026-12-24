# Directory measurement — December 23, 2026

## Problem and bounded acceptance

Existing Cloudflare traffic analytics and optional signed-in resident outcome reports do not establish listing views or contact-link interactions. Add best-effort detail views and directory/detail contact signals using existing private Worker observability, without public database writes, new identifiers, access or schema changes. Keep actual inquiries and hires separate. Stop this engineering increment after native release and production acceptance; persistent reporting/dashboard is a follow-up, not silently included.

## Implemented and locally accepted

- `listing_view`: hydrated, visible business detail page; server renders/prefetches do not themselves emit it.
- `call_click`, `website_click`, `sms_click`: directory card and detail contact actions, detail contact information links and related-business action buttons. Directions, email, event links and other site surfaces are not included in this increment.
- Payload: public business UUID, allowlisted selected city context or null, event, explicit boolean test marker. City context is not proven residence. No search text, submitted name, message, account, phone, destination or IP in application event fields. Cloudflare may retain standard request metadata separately.
- Founder signed-in browsing is skipped. DNT/GPC and local opt-out honored. QA URLs use `measurement=test`; reports must exclude test events. Anonymous operator browsing without that marker cannot be reliably distinguished from residents.
- Strict field/event/UUID/city validation, same-origin JSON request checks and 16KB streamed input cap. Public approved/verified listing must exist. No event can self-declare an inquiry or booking. Response204/no-store; failures do not block contacts. No new database function, migration, access or dependency.
- 245 regression tests PASS, TypeScript PASS, OpenNext build PASS. Local390×844 browser detail width390/nooverflow; visible view and actual website-button click each emitted structured test=true record and HTTP204. No real provider call, text or inquiry made. View and click are separate; repeated page visits are not unique people.

## Reporting and limits

Use existing `moho-web` Worker observability: filter structured application logs to kind=`directory_interaction`, version1, test=false, group by event and optionally public businessId/city. Verify actual platform field paths with a positive-control test record before saving a query; do not invent query syntax or accept empty results when controls also fail. Cloudflare logs have bounded retention up to7days and may have ingestion gaps, sampling or quota limits. This is a rolling diagnostic signal, not a persistent all-time funnel or unique-resident dashboard. Public requests are spoofable and bots/repeats can inflate counts. Do not use these totals as confirmed leads, people, revenue or sponsorship conversion evidence. No historical backfill.

Audit found zero optional resident outcome reports in the previous30days; this does not prove zero actual contacts or inquiries. Real inquiries remain evidence-based: voluntary resident reports and actual attributable records, with private correspondence kept private. Kyle's listing request/follow-up is business participation interest, not a resident-to-provider inquiry or paid conversion. No invented inquiries.

## Release

LIVE accepted. Native build `300b4fea-e4ef-4c1b-9562-d2421899d555` succeeded December24at01:59:16UTC / December23at17:59:16PST. Public build-info exactly `4d65cd8a3df932a159355d5af551cdfbfb31d424`. Earlier923c941 build79f39968 stopped on the unchanged release-source guard after the privacy wording correction advanced main; its older application was not deployed. No guard bypass.

Production endpoint control requests: all four event types test=true returned204; bad origin403, extra private field400, fake inquiry400. These were explicit synthetic QA signals, not real calls or inquiries. Cloudflare Observability then displayed4matching structured records. Inspected sms_click record has root fields kind/event/businessId/city/version/test=true and standard platform metadata. Query `kind = "directory_interaction" AND test = true` returns4; `kind = "directory_interaction" AND test = false` returns0 in the checked15minute window. Positive control proves field paths and test exclusion; zero is only this initial bounded window, not a traffic/inquiry conclusion. Dashboard notes up to2minutes ingestion delay.

Production390×844 Care Cura detail width390/nooverflow, phone links44px, correct phone/site/coverage. Founder signed-in browser correctly skipped measurement; this is UI/exclusion QA, not a new anonymous-resident event. Local browser hydrated view/website click and production endpoint/log controls are distinct acceptance observations. Final privacy wording TypeScript/OpenNext PASS. No physical-phone, completed-call, attribution-to-resident or conversion claim.

## Next acceptance

Production field-path and test-exclusion controls accepted. Establish an honest rolling baseline excluding tests/operator events; use exact validated query above plus event filters. Longer-term persistent aggregate reporting and a dashboard remain open. Preserve optional outcome reporting; require real evidence before claiming successful connections.
