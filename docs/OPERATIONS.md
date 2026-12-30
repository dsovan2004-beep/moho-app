# MoHoLocal — Operations Guide

**Last updated:** December 24, 2026. The sections from here to "November 19" are current and win over anything later in this file. Later sections are dated guidance: their rules still apply unless a newer one replaces them.

## Who does what — December 24

Codex is out of usage, and the founder asked Claude to lead the project. Older lines that name Codex as owner or production writer describe the past. The responsibilities table below still applies; the work is split by thread:

| Thread | Owns |
|---|---|
| Site and launch | App code, launch checks, search, Activity reliability, releases |
| Listing data | Listing research and corrections, and every production database write |
| New businesses | Research on local businesses not listed yet; hands sourced batches to the listing data thread |
| Owners and submissions | Owner photos and logos, the admin submission queue |
| Project docs | This guide, backlog, roadmap, sprints, refresh log, playbook |

Only one thread writes production data at a time. Read live state again before every change, because earlier counts go stale.

## What Claude may do without asking

- Merge and release tested, reversible fixes to the MoHoLocal site, and docs-only changes.
- Research listings from public sources and record results.

The founder still decides on: spending, permanent deletion, outreach or email to anyone, new accounts, credentials, and anything that weakens security. The MoHo Local Facebook page is public since December 28; every new post or reply needs the founder's OK on its wording. Applied migrations and executed recovery batches are never rerun.

## Which document to trust

| Document | Use |
|---|---|
| [OPERATIONS.md](OPERATIONS.md) | How the project runs today |
| [BACKLOG.md](BACKLOG.md), [ROADMAP.md](ROADMAP.md), [SPRINTS.md](SPRINTS.md) | Current queue at the top, history below |
| [REFRESH_LOG.md](REFRESH_LOG.md) | What changed in the directory, by date |
| [PLAYBOOK.md](../PLAYBOOK.md) | Short daily routine at the top, March 2026 archive below |
| `CLAUDE.md`, `BIBLE.md`, [PRODUCT_BIBLE.md](PRODUCT_BIBLE.md) | March 2026. Only the founder edits these. Where they conflict with this guide, this guide wins |

Out of date in those three files: hosting is a Cloudflare Worker, not Pages; pages use `runtime = 'nodejs'`, not `edge`; the public scope is four cities, without Brentwood or South Bay; Google ratings, reviews and photos are not imported; bulk seeding is not allowed; the Mac push scripts are not used.

## Release steps

1. Branch from current `main`. Run `npm test`, `npm run typecheck` and `npm run cf:build` for app changes. The database tests need PostgreSQL 16 on 127.0.0.1:55439; without it they fail for that reason alone.
2. If there is a migration, test it on a disposable database, get the founder's OK, have the listing data thread apply it to production once, then merge.
3. Merge to `main`. Cloudflare builds and deploys `moho-web` by itself. Docs-only changes do not trigger a build.
4. Check that https://www.moholocal.com/build-info.json shows the merged commit, then check the changed pages. Add `measurement=test` to listing pages you open.

## Photos, logos and submissions

- Owners use `/my-businesses` after an approved claim. Admins use the photo panel on `/admin` when a business emailed its files and permission.
- Choose "Gallery photos" (up to six) or "Business logo" (one file). Record the permission evidence. Nothing is public until an admin approves it.
- A newer approved logo retires the earlier one. Withdrawing a logo brings back the category icon.
- Permission covers that listing only. Never commit owner files, permission emails or contact details to this public repository.
- Business submissions: compare the details with the business's own site, check for duplicates and confirm it serves one of the four cities. An approval can be unpublished later; the admin page cannot reopen a rejected submission.
- Listing decisions (approve, reject, restore, unpublish) open a form on the admin page. Each needs a note of at least 10 characters, and an approval also needs an evidence link. A rejected listing, unlike a submission, can be restored.

## Feedback and suggestions from locals

Answers to "Was this listing helpful?" and names sent through "Suggest a business" appear on `/admin` under "What locals told us". Treat each one as a reason to check an official source, never as proof: anyone can send them, and they never change, hide or publish a listing by themselves. After looking, clear them with "Mark as checked" or "Mark as handled". Correct or add a listing only through the normal evidence steps. Never seed answers or suggestions. Migration `20261225210000_local_feedback.sql` is applied; never rerun it.

The "Listed on MoHoLocal" badge says only that a business is listed. Never add "best", "verified" or a rating to it.

## Local openings

Places live in `lib/local-openings.ts`. Each one hides 31 days after its own `checkedAt` date, and Administration lists it a week before. Change that date only after a real recheck of the source. Six of the seven public places were checked December 24, so they are due by January 24, 2027. ARCO Mountain House was checked December 29 and is due by January 29.

## City service pages

Pages such as `/tracy/plumbing` list approved providers whose dated check names both the city and the service. They are readable with any number, but offered to Google only with three or more. Lists are A-Z, not rankings. When a listing is hidden as a duplicate, `lib/moved-listings.ts` can redirect it to the public one, but only after the listing data thread confirms the match.

## Accounts and launch

The site is ready for browsing. Password reset is live at `/forgot-password` and `/reset-password`. Sign-up emails arrive and get confirmed. Not yet proven with a real person: a confirmation or reset link used end to end, a fresh Facebook sign-in, and a claim or photo from a real owner. Do not describe these as tested until someone completes them.

Since December 29, account emails go out through Cloudflare from moholocal.com: up to 30 an hour for the whole site and one a minute to one address. Their links open `/auth/confirm`, which uses a link only when the person presses the button. Keep the links on moholocal.com: with the default wording and links, a test email went to spam.

## November 19 — priority reset and continuous improvement

Founder correction: repeated pet-sharing/mobile refinements displaced the core living-directory mission. This is a prioritization failure, not a missing engineering role. The existing Delivery / operations role is expanded to **Delivery, Product Operations & Continuous Improvement Lead**. All other existing responsibilities remain active; no separate agents or additional access are implied.

A broad “continue autonomously” resumes the highest-priority directory queue, not whichever feature was edited most recently. Current order: verified provider/service coverage gaps across Mountain House, Tracy, Lathrop and Manteca; source-confirmed upcoming events/openings and stale-information fixes; observed directory-wide mobile search/filter/contact blockers; launch/growth readiness tied to actual evidence.

Pet reporting and sharing are LIVE for Mountain House, Tracy, Lathrop and Manteca. Founder instruction November 23 removes the genuine-reporter pilot as a launch gate; do not describe the feature as pilot pending/open. Maintain the deployed feature and fix evidenced security, data-loss or blocking failures. Genuine resident end-to-end observations and physical-device checks remain ongoing QA, not prerequisites to public availability and not completed tests unless actually observed. Stop adding pet-form features as the default work. Photo-location/date/reuse tasks also stay open without invented substitutes or repeated no-change searches. Neither open gate justifies unrelated feature expansion.

Before work, record the resident problem, evidence, expected outcome and acceptance/stop condition. Keep one primary outcome in progress. Batch related editorial records or related fixes; do not create a new build/release for every cosmetic adjustment. Once acceptance passes, move to the next ranked directory need. Revisit accepted behavior only for a new defect, material change or genuine user evidence.

After work, record actual additions/corrections/retirements, explicit city/service coverage checked, contact/discovery obstacles resolved, sources and public read-back or release evidence. Distinguish unchanged checks, held candidates and remaining uncertainty. Measure successful resident connections only when actually observed; clicks and traffic are separate indicators. Never manufacture counts, fresh dates, posts, reviews or engagement to satisfy a target. A source-backed held decision is valid evidence; it is not a published addition.

At each sprint boundary, review whether the work advanced directory usefulness, what displaced higher priorities and what will change next. If the same workstream repeats without a new resident outcome, stop expanding it and reprioritize. Current next actions and acceptance are in the active queue at the top of BACKLOG.md, ROADMAP.md and SPRINTS.md. Facebook remains unpublished; no contact/imports without permission, no new access or spending.


## Regional directory boundary — November 9 acceptance

DirectoryBrowser All Cities must apply the four relaunch city locations OR listing-check coverage naming at least one relaunch city, on initial and subsequent pages. Use the shared regionalDirectoryFilter predicate and the RLS-scoped coverage lookup. Retain checked outside-city providers; office location alone must not be used to remove them. Do not restore the unrestricted legacy inventory query. Existing explicit legacy city URLs remain readable; this is a browsing-scope change, not record deletion or blanket freshness verification. Mobile/desktop label is All four cities; internal All Cities URL value remains compatible. Evidence: docs/research/four-city-directory-scope-2026-11-09.md.


## Release source guard — accepted November 9

Cloudflare moho-web native Builds must retain build command `npm run release:check && npm run typecheck && npm run cf:build` and deploy command `npm run release:check && npx wrangler deploy`. Include `scripts/**` alongside existing application watch paths. Both commands were persisted and reloaded; guarded current-source retry e7b2d059 completed Ready.

`scripts/check-release-source.mjs` fetches origin main and compares protected app/config/package/script paths to HEAD. Docs-only differences are permitted; stale application trees or unavailable verification fail closed. Do not remove the checks or blindly retry old revisions. Verify the public build-info.json source marker after release. This follows an observed older-source redeployment; its delivery timing cause remains unproven. Local Wrangler OAuth remains Pages-only; use the existing authorized native Git deployment setup without expanding credentials.


Updated November 9, 2026. This guide replaces the March 2026 operating model. The founder has authorized autonomous relaunch engineering, source-checked listing curation, release work and planning upkeep in the current session. User instructions take precedence over historical documentation.

## Product direction: a living local directory

November12 explicit founder constraint: never fabricate posts, comments, testimonials, residents, discussion replies or engagement counts. Website-check activity is editorial evidence only and must never impersonate a resident or suggest an owner confirmed availability. All public activity derives from actual approved/public records.

November9founder alignment: residents already use and enjoy Facebook groups. Make MoHoLocal the useful continuing reference for local help: explicit service areas, direct contact actions, source/check dates, current events and openings, persistent pet progress, and moderated corrections. Make useful records easy to share voluntarily. Success is finding help and keeping information current, not requiring residents to abandon existing groups or maximizing post counts. Facebook drafts remain unpublished; no outreach or automated posting is authorized.

Founder direction, November 6: MoHoLocal is a living directory for locals. Maintain useful services, places/openings, events, discussions and pet updates as connected local information, with clear dates and correction paths. More records should produce better city/service coverage and useful actions, rather than unsupported quality claims. Expansion now includes services and events across all four relaunch cities, with rights-checked service/event imagery. Prioritize gaps and freshness; measure successful contacts, useful replies, event-detail/calendar actions, corrections and resolved reports. Unattended research is now explicitly authorized through FRESH-01; messaging remains prohibited.

## Execution mandate — November 9

Claude is the MoHoLocal implementation owner (since December 24; previously the Codex chat) for Mountain House, Tracy, Lathrop and Manteca. The roles below remain active as one accountable team; see "Who does what" above for the threads. Keep the Next.js/Cloudflare/Supabase stack. Lead product decisions and finish reviewable increments autonomously.

Prioritize a concrete resident directory outcome over repeated status passes or automatic feature additions. Verified provider/service coverage, current events/openings, stale-information corrections and directory-wide find/contact usability are first-class deliverables. Choose the highest-impact evidenced gap, finish a useful batch or blocking fix, verify the affected public surfaces, and update plans once. Application builds are needed only for application changes, not editorial data updates or operating documentation. Do not turn unchanged Search Console processing, a healthy deployment or unchanged photo gaps or pet QA items into repeated work. Check those at meaningful intervals or when new evidence requires it.

Engineering, UX, editorial freshness, security/privacy, community/pet operations, growth/SEO, monetization strategy, analytics and release delivery all remain owned here. Basic listings remain free for initial validation; no paid activation or willingness-to-pay claims without validation. Facebook drafts stay unpublished; no outreach or photo-permission requests. Keep photo-location/rights work and unverified physical-phone QA items accurately tracked. The pet feature is live; the pilot launch gate was removed by the founder on November 23. Preserve authentication, report-specific publication permission, private pending photos and admin moderation.

## Responsibilities

| Role | Ownership |
| --- | --- |
| Product lead | Living-directory vision, resident needs, priorities and useful local actions |
| CTO / architect | Maintain Next.js, Cloudflare and Supabase; sound architecture, reliability and proportionate complexity |
| Full-stack engineer | Application code, database integrations and implementation |
| UX/UI lead | Visual design, mobile usability, accessibility, clear navigation and contact flows |
| Market researcher | Local problems, competitor gaps and Facebook-group research with source limitations |
| Provider researcher | Check business identity, public contacts, exact services, service areas and primary sources |
| Local openings researcher | Track openings, closures and significant business changes; distinguish planned from operating |
| Events editor | Check organizer, dates, venues, eligibility, changing details and expiry |
| Photo / visual editor | Relevant imagery, exact-location/capture context where required, existing reuse rights and credits |
| Community experience lead | Useful discussions, private messaging, pet updates, notifications and moderation workflows |
| Growth, Community Marketing & Monetization Lead | Local SEO, city-specific content, Facebook draft campaigns, community-rule checks, business participation proposals, willingness-to-pay research, revenue experiments, pricing proposals and honest outcome measurement. Research and drafts authorized; do not post, send, contact admins, schedule social posts or spend without explicit authorization. |
| Data quality editor | Duplicates, stale records, corrections, provenance and city/category coverage gaps |
| Security / privacy lead | Access controls, private-data boundaries and safe submission/claim/community workflows |
| QA / release lead | Meaningful tests, builds, deployment verification and real live checks |
| Delivery, Product Operations & Continuous Improvement Lead | Backlog/roadmap/sprint ownership, priority decisions, work-in-progress limit, acceptance and stop rules, short evidence-based retrospectives, directory outcome scorecard, recurring freshness workflow and release evidence. Own preventing repeated low-priority refinements from displacing core directory coverage. |
| Analytics / business strategy lead | Useful contacts, replies, event/calendar actions, corrections, resolved reports and sustainable growth |
| Trust & Community Moderation Lead | Spam/scam reports, disputed listings and discussion reports; pet-contact privacy, evidence-based decisions and private moderation history. No fabricated engagement or unsupported accusations. |
| Resident & Business Success Lead | Submission, claim and correction journeys; clear confirmations, recovery and successful resident/business connections. No outreach unless separately authorized. |
| Directory Freshness & Coverage Lead | Twice-weekly source checks, expired events, held records and explicit city/service gaps; preserve approval dates on rechecks and record scoped source evidence. |
| Local SEO & Search Discovery Lead | Useful four-city/service landing pages, crawl/index health, canonical URLs, accurate structured data, internal links and Search Console follow-up. Measure search-led useful contacts/inquiries; no ranking guarantees, fake reviews, doorway pages or unsupported coverage. |


The new local openings and community editor responsibilities were explicitly requested November 6. A November 6 request separately authorized FRESH-01, the active Tuesday/Friday 9 AM Pacific refresh in this chat. Messaging people remains prohibited.

## Search Console property — November16

Use the existing authorized URL-prefix property `https://www.moholocal.com/`. The domain-property variant was not authorized; do not treat that as loss of prefix access or expand ownership/permissions. Keep nonpublic performance/query metrics in private research outside Git. Report indexing and crawl dates as displayed, and do not claim recrawl/ranking success from deployment alone.

## Editorial rules

- Prefer current business/operator pages, City records and official organizer announcements. Keep source URLs and the check date.
- A proposed tenant or hiring ad is not an operating store. Do not guess a grand-opening date. Past openings must not appear as future events.
- Remove expired opening-weekend discounts and giveaways. Link to current hours instead of promising live availability.
- Publish local updates under their actual city. A regional provider’s service area does not establish its office location.
- A website information check does not verify credentials, insurance, workmanship, reviews, prices or availability. Keep that scope visible.
- Review featured local-opening updates monthly; hide them after their review window if they have not been refreshed. Do not call every business permanently “new.”
- No outreach or permission requests: the user has prohibited messages. Public social visibility alone is not permission to reuse photographs.
- City photos: at the founder's request, all four cities got new homepage photos on December 25, 2026. Mountain House shows the Altamont hills just west of the city ([source record](research/photo-sources/mountain-house-altamont-sunrise-20261225.json)); Tracy (2014), Lathrop (2017) and Manteca (2023) are older than 2026 ([source record](research/photo-sources/city-photos-20261225.json)). The earlier 2026-only rule does not apply to these. Keep each caption, year and credit. Any replacement must still be a real photo with proven place and reuse rights and an honest date; do not use AI-made city pictures.

## Engineering and release

Use the existing Next.js / OpenNext Cloudflare Worker / Supabase stack. Current application runtime is `nodejs`; the old Pages edge-only rule is obsolete. Public business queries require both approved status and the existing public verification gate. Use the shared client inside functions; preserve private data boundaries and RLS.

Read current files before edits. Run relevant regression tests, TypeScript and the OpenNext build for application changes. Push reviewed work to the configured Git remote, let native Cloudflare Builds deploy, then verify production behavior. Documentation-only changes are excluded from the native build watch paths. Never treat a push or queued build as successful deployment.

Keep secrets out of files, logs and URLs. Use configured credential helpers and scoped connectors; never embed a token in a Git remote. Do not bulk-publish imported seed records. Individually curated additions require duplicate checks, primary-source evidence, scoped listing checks and private correction history, followed by read-back. Schema/security changes need their applicable migration and verification workflow.

The founder retains business pricing/spend decisions and approvals that specifically require owner action. Autonomous work does not authorize financial commitments, new access grants or unsolicited communications.

## Planning and acceptance

November12 acceptance improvement: before declaring a listing/data increment complete, verify the affected resident surfaces, not only the edited page or database. For listing checks, verify detail evidence, applicable city discovery and the Activity feed ordering/label/date. Website checks must use checked_at rather than creation date; distinguish listing-added from opening and editorial checks from residents. Capture actual source/release/public-read-back evidence. Maintain explicit limitations for historical revisions and event corrections until implemented. No fabricated engagement.

[BACKLOG.md](BACKLOG.md) is the next-work queue; [ROADMAP.md](ROADMAP.md) holds acceptance/status; [SPRINTS.md](SPRINTS.md) records outcomes. Update all three when scope or acceptance changes. Separate implemented, tested, deployed and live-accepted states.

Continue deeper Mountain House/Tracy verification and extend service/category and event coverage to Lathrop/Manteca, as requested November 6. Resident usability validation, owner confirmations, physical phone push testing, legacy discovery/SEO review and the Mountain House street-photo gap remain explicit until evidence closes them.


## Twice-weekly freshness cycle

**Status December 24: not running.** The founder chose checks on request instead of a Tuesday/Friday schedule, so do not create one. Run a check by hand when the founder asks, and log it as a manual check. The last scheduled period was November 27. The original setup below is history, but its rules on sources and evidence still apply to manual checks.

FRESH-01 is active as `moholocal-twice-weekly-freshness-refresh`, Tuesdays and Fridays at 9 AM America/Los_Angeles, attached to this chat. Next scheduled run after setup is November 10, 2026. Each run reads current planning, researches current primary sources, checks stale event/opening details and useful service gaps, continues rights-cleared imagery sourcing, and publishes justified changes through existing evidence/release gates. Record the completed period in [REFRESH_LOG.md](REFRESH_LOG.md) to avoid duplicates. Stay quiet on unchanged non-actionable state; report meaningful updates, failures or precise owner-only blockers. No outreach, purchases or new access grants. This explicit instruction supersedes historical no-recurring-job notes.

## Facebook resident-needs research — November6 scope addition

FB-01 remains active. During manual and twice-weekly refresh work, continue the private group/post coverage ledger before starting duplicate research. Review accessible local groups across all4cities, starting latest30days; read each selected post fully, inspect relevant image text and all available comments/nested replies, checking outcome rather than counting engagement as demand. Mark partial comments or inaccessible groups explicitly; never label all groups/posts reviewed without completion evidence. Separate requests, offers/promotions, updates and out-of-area content. Deduplicate crossposts and normalize dates. Keep exact per-post references and resident details outsideGit/publicdata. Publish only anonymized observations and independently website-checked listing/event facts. No joins, messages, reactions, new permissions or photo reuse without existing rights. Prioritize unfinished threads and unreviewed groups from private ledger; scope is ongoing, not a one-screen survey.

## Growth, Community Marketing & Monetization Lead — added November 8, 2026

The user explicitly added this role and authorized local SEO work plus Facebook drafts for Mountain House, Tracy, Lathrop and Manteca. All social posts, outreach, permission requests and paid promotion remain unsent/unpublished. Do not invent group memberships, admin approval or endorsements. Check each group's current promotional/link rules before any future authorized distribution. Clearly disclose the founder/project relationship; avoid fake resident testimonials, guaranteed rankings, blanket verified-business claims and unconfirmed holiday availability. Existing photo rights rules apply to all marketing assets.

Measure search visibility, useful clicks and optional resident outcomes separately. Search Console canonical URL-prefix ownership and sitemap acceptance are verified as of November8: Google read1,102URLs successfully and all four city landing pages report indexed. Performance and index-coverage baselines remain processing; no ranking or traffic uplift claims without evidence. Retain the Google verification HTML asset; details in marketing/search-console-2026-11-08.md. Do not create a Google Business Profile pretending the directory is a local storefront. Use substantive city pages and actual inventory, avoiding doorway pages or mass near-duplicate content. Current campaign drafts and SEO audit live in docs/marketing/.


## Monetization ownership — added November 8, 2026

Own the revenue strategy and economics as well as acquisition: evaluate paid enhancements, explicitly labeled sponsorships and advertising, business retention, operating costs and resident value. Basic resident browsing and basic listings should remain free for the initial validation. Payment must never purchase verification, an undisclosed recommendation or a misleading ranking. Research and draft proposals are authorized; no outreach, billing activation, charges, ad purchases, commercial commitments or public price promises without explicit authorization. Validate willingness to pay before building paid features. No revenue forecast is established by current traffic or the number of listings. MON-01 in the backlog defines acceptance.

Deployment provenance: npm run cf:build emits public/build-info.json from Git HEAD before bundling. Verify its source_revision against the intended application commit during release acceptance. This endpoint contains only the public app name and commit hash; never add environment or account data. Native trigger dispatch recovery (Nov8): existing Disable builds setting saved on then off restored dispatch for45ae8b1; no credential/permission expansion. CLI currently has Pages-only OAuth and cannot deploy moho-web.

## Reporter-authorized pet shares — November 16

Use `/share-pet-report` for voluntary existing-Facebook-report submissions; do not fetch/import source content or contact anyone. Reporter supplies photos, public credit and explicit versioned permission. Private `pet-share-pending` Storage and RLS `pet_report_shares` queue hold uploads until admin review. Existing `/admin` contains the separate reporter-authorized queue: inspect all photos, source/date/current status, permission, privacy and duplicates before approving; hold unresolved claims. Public photos require an approved visible/unexpired pet record, with credit/original date. Reporter can withdraw from Your shared reports on the share page. No automatic emails or social posts added. Genuine reporter acceptance and abandoned-upload retention operations remain open; details in `docs/research/reporter-pet-sharing-2026-11-16.md`.

## December 11 — local search focus and sales readiness

Founder explicitly confirms GoogleSEO should focus on MountainHouse,Tracy,Lathrop,Manteca. Keep indexable city/category pages and business details aligned with those cities or explicit stored checked service coverage. Outside-city office location does not disqualify a genuinely local-serving provider; nearby wording/ZIP/query context does not qualify one. Retired expansion routes can remain readable with noindex or an appropriate current-directory redirect. Do not mass-delete records or claim Google recrawl/removal/ranking success from deployment alone. Search Console metrics remain private and dated; Google local-intent clicks do not establish resident location, sponsor impressions or bookings. Facebook groups require voluntary sharing separately; do not post.

Founder requests sponsorship readiness. Prepare honest offer, private order brief and inactive labeled delivery/expiry controls; do not invent buyers or payments. Current configuration stays empty until actual commercial/payment/editorial evidence. Owner-controlled merchant onboarding/credentials, final commercial terms and actual payment confirmation remain explicit gates. Do not create financial accounts, expose private order records or expand permissions to bypass them. See December11saleskit for concrete acceptance; readiness is not permission to charge or send outreach.

## Childcare discovery — December15

Babysitting, nanny care and daycare are exact distinct services under existing Education storage. Public Child & family care group is a discovery label, not a new permission or booking workflow. A provider-operated daycare setting does not establish in-home babysitting, mobile nanny coverage or school pickups. Tag only the actual source-checked mode/city. Website checks do not establish licensing, background screening, CPR/first aid, quality or availability. Use primary provider public contacts and state/referral resources; hold unsupported personal profiles, parent requests, hiring ads and unverified city coverage. Do not import child/family identities, schedules, private home-access details, photos or minor caregiver profiles. No blanket licensing requirement is asserted for all forms of care. Keep the independent sitter/nanny coverage gap open until qualified.

## December 23 — saved daily interaction totals LIVE accepted

Private daily totals keep directory views and call/website/text taps beyond the up-to-7-day log window. Stored fields: Pacific day, business ID, selected city context, event type, count. No visitor, account, IP, browser or search fields. Admin panel shows 7 and 30 days by city, event and listing. Tests, founder signed-in browsing and DNT/GPC visitors excluded. 248 tests, TypeScript and OpenNext build PASS; panel checked in a 390px local browser with synthetic data. No backfill of earlier logs.

Coordination: built and released by the Claude session of December 23. Codex: do not rebuild it or rerun the migration.

Release gate, in order: (1) DONE December 23, founder-directed: supabase/migrations/20261224060000_directory_interaction_daily_counts.sql applied to production through the SQL Editor; (2) commit and push to main; (3) production acceptance: a measurement=test event leaves totals unchanged, a non-test event adds one, anonymous summary read is denied, admin panel loads. All steps DONE December 23. Source f2c7714 confirmed by public build-info. Production: test event HTTP204 with zero saved rows; invalid event 400; one non-test QA view saved and shown in the admin panel; privacy text live; anonymous and signed-in table reads and anonymous summary execution denied by privilege check. That single QA view (Liquid Solutions) was removed December 23 at founder request; no QA interactions remain in the totals.

Known limit: the web Worker holds only the public key, so anonymous callers can execute the narrow increment function directly. They cannot read totals. Approved listings only, and a cap of 5000 per listing/city/event/day bounds inflation. Do not present totals to sponsors as verified leads.

## Directory interaction measurement — December 23

**From December 30:** a listing view counts only after a real scroll, tap, key or mouse movement, and browsers that identify themselves as automated are left out. Saved views before December 31 were nearly all crawlers; do not compare them with later ones or quote them as visitors. [Evidence](research/view-counts-2026-12-30.md).

Use minimal private Worker events only as best-effort interactions, not unique residents, inquiries, bookings or revenue. Validated Cloudflare query: `kind = "directory_interaction" AND test = false`; event/version/businessId/city are root fields. Test=true positive control returned4 and test=false excluded all4 on December23. Recheck controls if logging format changes. All QA detail URLs must include measurement=test; founder signed-in sessions skip. DNT/GPC honored. Logs have bounded retention up to7days and possible ingestion/sampling gaps; no historical backfill or persistent dashboard claim. Keep actual voluntary outcomes and attributable inquiries separately evidenced; no fabricated conversions. [Implementation and acceptance](research/directory-measurement-2026-12-23.md).

During existing twice-weekly refreshes, review the available non-test interaction window and optional resident outcome totals separately; record the exact time window, ingestion/quota limits and any actual counts in the private measurement ledger. Never turn an empty or unvalidated query into a zero-resident conclusion. Persistent daily totals have been live since December 23 (see above); this does not create a new automation or outreach permission.

## Individual listing recovery — December24

Use current primary-source identity/contact checks and dedupe before restoring existing UUIDs. Preserve review/image relationships; a GoogleID is a research lead, not a new verification claim. Snapshot the complete business, check/media metadata and hold state privately before mutation. Archive resolved hold evidence in private correction history; never delete business/review/image assets for recovery. Keep image verification held unless context/reuse evidence qualifies it. No broad status rollback. Exact-ID/current-value guards and anonymous/public acceptance are required. Rechecks retain creation/approval chronology; newly restored approvals/check dates are not opening dates. Public source scopes must state missing contacts, cached/challenged source limits, location-only coverage and unconfirmed availability. [First increment acceptance](research/individual-listing-recovery-2026-12-24.md).

## Photo intake — December24 method correction

Prefer MoHoLocal owner/admin intake for routine photo submissions. Keep explicit rights, exact listing target, private staging, preview, saved review and receipt. For authorized browser file transfer, use the supported file chooser rather than injected chunk/base64 scripts or extracting credentials. A script-specific automatic refusal is not evidence that every supported method is prohibited: inspect the exact refusal and use a safer permitted workflow while retaining controls. Never disable controls, disguise the same rejected script or repeatedly retry variants. Do not keep returning work to the founder when a supported authorized upload control can perform it. Verify storage objects/content and public rendering before claiming uploaded/live; preserve existing media IDs and private audit.

Kyle incident: six installation photos are live and all six render, original four rows/listing/reviews retained. Founder-authorized completion reply SENT Dec24 11:25AM, Gmail confirmed. Claude notified and recovery restarted independently. The earlier blanket upload block and repeated handoffs were an execution mistake; supported file chooser completed the two JPEGs. Permanent admin-on-behalf intake records explicit owner evidence without granting business ownership. No invented independent-review claim for admin curation.
