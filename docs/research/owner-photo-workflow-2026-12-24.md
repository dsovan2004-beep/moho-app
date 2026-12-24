# Owner photo submissions — December 24, 2026

Founder requested claim/sign-in → manage listing → upload and confirm rights → admin review → publish with visible status. Code inspection found existing claims and approved ownership records, but no business-photo uploader. Anonymous production `/admin` redirects to the public site; no signed-in production uploader existed in the inspected source.

## LIVE application release; real-owner acceptance remains open

- `/my-businesses` lists the signed-in account's approved, published ownership records. `/my-businesses/[id]` accepts up to six JPG/PNG/WebP originals, each up to 10 MB. Browser preparation resizes to at most 1600px, re-encodes JPEG, removes original metadata and limits the output to 2 MB. No original filenames are stored.
- The existing claim review must assign ownership first. Listing submission, a claimed flag or an email alone does not grant access. No owner was assigned by this release.
- New `business-photo-submissions` bucket is private. Reservations are account/approved-owner bound; six unresolved photos per listing and twelve reservations per account per day. Database ownership, confirmation, publication and rights checks cannot be overridden through client fields. Files cannot be overwritten by browser roles after submission.
- Owner status: upload incomplete, pending/private, published, rejected/private or withdrawn, with a reference and saved review note. Retry reuses exact reservations; partial successes are retained. Clearing a selection does not discard saved history.
- Admin reviews a private preview, caption, credit and permission before approving. Approval appends one existing-gallery-compatible `owner_upload` row, retaining other images. Repeated approval is idempotent. An admin cannot approve their own submission through this workflow.
- Public image delivery requires approval, an approved/verified parent and an enabled gallery image. Withdrawal immediately disables gallery/public delivery while retaining private review evidence. No original JPEGs or private permission emails are committed.
- Navigation includes Manage my businesses, a My business requests shortcut and a listing-level manage link. Safe sign-in return allows only exact local manage paths. Gallery now contains the whole photograph rather than cropping portrait equipment; owner-provided credits are visible. Privacy text explains private submissions, publication and withdrawal/retention.

Migration `20261224190601_owner_business_photos.sql` is applied to the existing Supabase project; repository version matches hosted migration history. Production checks: bucket private, zero submissions, no anonymous metadata/review grants and no direct resident writes. Global business ID digest and complete review-row digest unchanged; Kyle's four photos retained. Advisor output has no new findings; existing interaction-counter warnings and intentionally closed private tables remain unchanged.

Validation: 260 tests including database rejection/authorization, private storage, idempotence, approval, rejection, withdrawal, parent holds, byte immutability, wrong type and capacity checks; TypeScript and OpenNext. At 390px a local-only mocked Supabase backend and synthetic test image exercised actual sign-in, file chooser, preparation, private upload receipt/preview, distinct-admin review, owner Published status, withdrawal and public-route HTTP404 after withdrawal. Owner/admin pages had no horizontal overflow. The fixture is not production and does not establish a real owner/device submission. Production signed-in owner/admin acceptance remains open until actually observed.

## Kyle / Liquid Solutions photos — partial LIVE result

Existing listing UUID `62c08daa-f23a-4b04-9b43-0042d9838837` is preserved. Four already-stored owner-supplied AVIFs (02,03,04,06) were independently opened, visually checked and decoded, then attached through a guarded rollback-tested transaction with private audit. Production gallery contains four images and all four navigation choices render correctly. Exact listing row, global business IDs and all review rows were preserved. This editorial update required no app deployment.

Photos 01 and 05 are not in storage. An explicitly scoped retry, with safety controls retained, was rejected again under `Undermining Oversight`; transfer remains stopped. Do not reroute that rejected transfer through the new feature or another provider. The new workflow is for client-driven authorized submissions. Kyle's email reply remains unsent: the previous draft inaccurately said all six were live. Original files and permission evidence remain private. No capture date or installation-location claims were made.

App release source and production acceptance will be recorded below when verified. Recovery continues in Claude's separate workstream; no blanket restoration or interruption. Facebook remains unpublished; city photo tasks remain open; pets remain live.

## Production release acceptance

Native Git deployment is live at `579b7232cdc840fb26038889efe1642f4f68e3fc`, independently confirmed through public build-info.json. `/my-businesses` HTTP200/noindex, listing-specific entry and exact safe sign-in link accepted. At 390px both entry and Kyle gallery have document width390/no horizontal overflow. All four gallery choices decode, portrait main photo uses contain, and owner permission/context credit is visible. Unknown media HTTP404; anonymous reservation/metadata checks denied. Existing business-ID digest `1ee79976f50efe6bee0151b07a3df675` and full-review digest `e45261997019ec878b660d541aa1eb82` unchanged after schema application. No signed-in production owner claim/upload, physical phone test or complete six-photo publication claimed.

## Signed-in production follow-up — December24 11:13–11:15 Pacific

Using the existing founder Chrome session, actual `/admin` photo queue and Refresh photos returned a clear empty pending queue. The Kyle-specific owner-management page denied upload because no approved business_owners row exists. Both views fit390px without overflow. No claim submitted, owner assigned, fake photo uploaded, review approved or account created. This verifies signed-in admin read and owner-gate behavior, not a genuine Kyle submission/approval or physical-phone test.

Claude confirmed no tool/native control in this cloud-backed Desktop thread can reopen the denied photo05 call for per-action human review. The supported explicit-context retry was already rejected again. No further transfer attempts were made. Prepare the existing Supabase business-images/UUID folder for a manual upload of local01-twin-stainless-softener.jpg and05-softener-and-filter.jpg. After a manual upload, verify exact contents/context/bytes, add only the two missing gallery rows through a guarded transaction, preserve the four accepted rows and IDs/reviews, and recheck the public gallery. Recovery continues independently; no new app build is needed for this handoff/documentation.

Manual handoff destination confirmed in the existing signed-in Chrome Supabase session: business-images bucket, exact Liquid Solutions UUID folder; four accepted AVIF files visible, Upload files control available. No files selected/uploaded by Codex. Owner manual step is limited to the two held original JPEGs; subsequent verification/linking remains pending.

## Manual upload read-back after founder reported completion

Founder said two JPEGs were uploaded. Independent storage query found only the four accepted AVIFs in the exact UUID folder; a project-wide exact-base-filename/recent-object lookup returned no new objects. Existing Chrome storage UI and native window show only four files and no pending picker, upload progress or error. No additional gallery rows were inserted, no accepted image row changed, and no recovery operation was interrupted. Do not assume success or guess new media URLs. Manual file-selector handoff remains pending; verify uploaded bytes/context before publication.
