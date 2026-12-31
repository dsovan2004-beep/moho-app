# MoHoLocal Product Roadmap

## Current execution queue — December 24

**Who does what (from December 24, 4:28 PM Pacific):** Codex is out of usage, and the founder asked Claude to lead. Claude works in separate threads: site and launch, listing data and production database writes, owner photos/logos and submissions, and project docs. One writer at a time for production data. Entries below that name Codex as owner or writer describe the past. Rules: [OPERATIONS.md](OPERATIONS.md). Private operational detail stays outside Git.

This section is the current status. Dated entries below are retained history; older pending statements do not reopen accepted releases. Keep one primary outcome in progress. [Closeout evidence](research/backlog-closeout-2026-12-15.md).

| Priority / item | Status and next acceptance |
|---|---|
| MEASURE-01 trustworthy view and tap counts | December 30: views were nearly all crawlers, so a view now needs a sign of a person. Tap counting was already working. NEXT: read the first clean week on or after January 6, 2027. [Evidence](research/view-counts-2026-12-30.md) |
| OWNER-PHOTO-01 owner/admin photo submissions | CLOSED LIVE, source 4837668. Owners with an approved claim and admins can submit photos; files stay private until an admin approves them. First owner-supplied gallery (six photos) is live. OPEN QA, not a launch gate: a real owner submitting from their own account and phone. [Evidence](research/owner-photo-workflow-2026-12-24.md) |
| OWNER-LOGO-01 business logos | CLOSED LIVE December 24: PR 11 (source f8d92db, migration `20261224223000_business_logos.sql` applied once, never rerun) and the clearer admin form in PR 13 (source 9e2ba14). An approved logo replaces the category icon at the top of a listing and never enters the gallery. First owner-supplied logo is live on Liquid Solutions Inc. OPEN QA: a real owner submitting a logo from their own account |
| LAUNCH-01 public launch readiness | Browsing READY; accounts PARTLY PROVEN. Sign-up emails arrive and get confirmed. The December 24 check loaded all 637 sitemap pages and about 900 other links with none broken. Fixes LIVE in PR 14 (source 2f64065): password reset, Ask MoHo answers, Brentwood removed from sign-up, community and profile choices, page-not-found page. Sign-up and reset explain the email limit (PR 19). Every menu tab and the sign-up and login pages were reviewed December 25, with fixes LIVE in PR 98 (source 0789dc3); the founder reports Google sign-in works. The confirm, sign-in and submit steps were fixed December 29 in PR 172 (source d24c34f). The email limit item is CLOSED: account emails go through Cloudflare since December 29, up to 30 an hour instead of 2, with links to a moholocal.com page from PR 173 (source 13c58f2). OPEN: a real confirmation link and a real reset link used end to end; a fresh Facebook sign-in; one real person who still has to confirm their account (a new email was delivered December 30); proof that the sign-up alerts from PR 175 (source c09608e) reach the operator's inbox; and a claim and photo sent by a real owner. Quiet community and pet boards at launch are expected; never seed them |
| FACEBOOK-01 public page and sharing | LIVE. The MoHo Local page has been public since December 28 with one welcome post, approved by the founder. One group post is up in a Tracy, Lathrop and Manteca group; one in a Tracy group was still waiting for that group's admin on December 29. Every new post or reply needs the founder's OK on its wording. Friend invites, ads and more group posts are not approved. The first twice-weekly check on December 31 found no comments, messages or followers. NEXT: the founder's OK on the first events post |
| SEARCH-TYPO-01 misspelled and split words | CLOSED LIVE, PR 19 (source d7ac925): an empty directory search now suggests the likely word; "plumer" and "handy man" checked live. Everyday wording (PR 43), whole questions (PR 47, source 4b9cc1f) and search by meaning with nearby cities (PRs 78 and 79, source b6c5053) are also LIVE, and so are Spanish words, described problems and pointers to help pages (PRs 119 and 120, source 6db34e0). OPEN QA: the hint in the signed-in New Post form, and a real community question post |
| SUBMISSIONS-01 business submission and listing queue | Review queues CLEARED December 24 for submissions, claims, photos, pet reports and community items: of three waiting business submissions, one approved (Mortgage Seth, Tracy; website check only, licence numbers not checked) and two rejected as out of area. Ten never-reviewed pending listings were also rejected as spam or out of area; none deleted. The admin page then showed 1,465 approved, 646 pending and 10 rejected listings across all cities; later batches and the archive step changed these counts, see the P0 row. On December 29 the founder chose to approve Custom Dirt Bike Graphics; its Mountain House location is not confirmed, and the approval rules are unchanged. Pending listings stay hidden until official proof turns up |
| P0 listing accuracy and recovery | Batches 1-25, batch 27 and the archive step are executed; never rerun them. Batches 1-25 ended at 1,397 public records, 558 in the four-city directory and 410 dated checks; current counts are in the next row. The founder approved archiving 616 unsupported hidden records; nothing was deleted and a tested reversal exists. The 28 records still waiting were settled on December 29: 3 public again, 16 archived with nothing deleted, 9 held until a page of their own supports them. The recovery queue still holds 529 rows as history. The lookup of older public listings with no recorded source is FINISHED: 30 were confirmed or corrected from official pages and 30 that looked closed were hidden with the founder's approval, reversibly. Ten of those rest on one map directory's closed marker only; restore any whose operator shows it is open. The rest stay public, because a missing source alone is not a reason to hide one. [Evidence](research/batch-listing-recovery-2026-12-25-batches22-25.md) |
| NEW-BUSINESS-01 add real local businesses | IN PROGRESS. 1,210 added in thirty-six batches from December 24 to 31, each from the business's own page for that location, except ten that rest on their mall's, shopping center's or downtown association's page. The homepage counts 91 listings based in Mountain House, 677 in Tracy, 148 in Lathrop and 544 in Manteca. Thirty closed-looking older listings were hidden with the founder's approval, reversibly. Now 2,582 public records across all cities, 1,743 in the four-city directory and 1,658 dated checks. Mountain House and Lathrop remain the thinnest cities. Babysitters, the thinnest need, gained ten individual sitters and nannies, shown as not screened by us and never named in public documents. The listing data thread checks duplicates, tests and publishes. No ratings, reviews or photos imported, and no bulk seeding. These batches are executed; never rerun them. [Evidence](research/new-business-additions-2026-12-25.md) |
| Moving / labor / TV / furniture discovery | CLOSED LIVE; source00b6d527,242tests and mobile production accepted |
| Childcare discovery and first individual offers | CLOSED first increment; supply depth remains continuous, no caregiver screening claimed |
| Anonymous public read-back tooling | CLOSED; permitted columns/current enabled public configuration, earlier3caregivers and current3recordsHTTP200 |
| Mobile repair / MH roof exact evidence | CLOSED editorial batch;2newproviders/1EHSservicecorrection, exact coverage/privatehistory/publicreadback accepted |
| Mobile mechanic / roof / EV shortcuts and base label | CLOSED LIVE;243tests/TypeScript/OpenNext/local+production390px accepted; source49dc22901553ab8d8d85c0ab7b108f3ca2c3adaf, buildd6750f6e success |
| Activity reliability root cause | MONITORING, cause unknown; not closed as fixed. The recorded failure is from November 24, and logs are kept 7 days, so it can no longer be traced. December 18-24 logs show no failed or retried Activity reads, using a path filter proven with a control on /events, and 60 of 60 live loads passed December 24. PR 19 retries dropped connections and Cloudflare 520-524 responses once, and failure logs now name the city, stream and error. If it happens again, read those logs within 7 days |
| RELIABILITY-01 brief database failures | FIX LIVE, PR 161 (source 1f71214): page reads get up to three real tries, about 24 seconds at most plus short pauses. MONITORING: the cause of the gateway's 522 answers is unknown, and no real one has been seen handled on the live site yet. Look for "Database read retry" in the logs, which are kept 7 days |
| Legacy listing accuracy / provider depth | Latest batch CLOSED: CR Painting garage-floor coating and Care Cura nonmedical care, each explicitly all4cities.2checks/private audits/exact anonymous readback/production4cityNewest+Activity/details accepted. Continue underserved supply and legacy audits |
| Lathrop / Manteca FB needs | Selected follow-up CLOSED; pet-laundry4w replies and walking/check-in promotions, exact postdates unresolved. High-school-student offer held age/consent unresolved. Expand current dated request sample; no demand ranking |
| Directory UI hierarchy | CLOSED LIVE: compact mobile filters/cards;243tests/TypeScript/OpenNext/local+production accepted. Source969af022/native03ecf3f0 success; Lathropfirstcard600px. [Evidence](ux/compact-directory-release-2026-12-16.md); photo/physicalphone gaps remain separate |
| Events / openings freshness | ON REQUEST. The founder decided on December 24 not to restart the Tuesday/Friday schedule; checks are run by hand when the founder asks. The last scheduled period was November 27. A manual check on December 24 rechecked all 14 upcoming events and added 12, so 26 were listed through January 26; 12 more were added on December 25, so 38 were listed that morning. One Manteca event was added late on December 29, and 33 were then listed because past dates drop off. Local openings show seven places. Next due: recheck six of them by January 24, 2027, and ARCO by January 29, or they hide themselves; library events, whose website now asks AI tools to stay off, so use another allowed source; the Mountain House calendar once January events are posted; and the guide's Lammersville enrollment line after February 1, 2027. On `/school-kids`: the Tracy Youth Soccer discount after December 31, Manteca Unified after January 11, River Islands Academies after January 30 and Lammersville after February 1. [School list](research/school-kids-2026-12-25.md), [free help list](research/free-help-2026-12-25.md). [Details](REFRESH_LOG.md) |
| Resident outcomes / local SEO | City service pages and clearer Google titles LIVE, PR 29 (source 7e9713f); 89 service pages have the three checked providers needed to be offered to Google. No result claimed yet: compare Search Console around January 21, 2027. [Details](marketing/local-service-pages-2026-12-24.md). 72 more everyday-need pages and a live sitemap LIVE, PR 62 (source 89e3e21), and pages for 13 further needs in PR 86 (source d63befa). [Details](marketing/everyday-need-pages-2026-12-24.md). City event calendars, meal guides and merged duplicate pages LIVE in PR 103 (source cfe0e93). [Details](marketing/steady-visitors-2026-12-25.md). 50 more food and service pages, weekend hours and `/local-numbers` LIVE in PR 113 (source 77e1575). [Details](marketing/directory-search-2026-12-25.md). OPEN: Google has shown the site far less since December 23, cause unknown; redirects for hidden duplicates and a fix for false "not found" answers are LIVE in PRs 135 and 136, not proven to reverse it. [Checks, fixes and limits](marketing/google-visibility-2026-12-26.md). First measurement increment CLOSED LIVE: source4d65cd8/native300b4fea success;245tests/TypeScript/build/local+production390px and4test-record/exclusion controls accepted. Rolling7day logs only; persistent daily totals LIVE accepted, source f2c7714; honest baseline and real inquiry evidence remain OPEN |
| FEEDBACK-01 what locals tell us | LIVE, PR 105 (source 1a7c542): one-tap listing feedback and business suggestions without an account. Each is a reason to check an official source, never proof, and never changes a listing by itself. No real answer saved yet; next acceptance is the first genuine answer or suggestion, checked and cleared by an admin |
| OWNER-NUMBERS-01 owners see their listing's numbers | LIVE, PR 112 (source 0355aa5). No listing has an approved owner yet, so nobody can see numbers today. Next acceptance: the first real owner with an approved claim reads their own totals |
| LOST-ITEM-01 / 02 lost and found items | LOST-ITEM-01 LIVE, PR 111 (source 9c39cc2); no reports yet. LOST-ITEM-02 OPEN: the weekly cleanup must use each report's expiry date, not its creation date, so a renewed pet or item report is not archived early |
| GOOD-TO-KNOW-01 facts neighbors ask about | FIRST ROUND CLOSED LIVE December 28, PR 150 (source bbd55c1): facts such as free estimates or languages spoken, each from the business's own page. With the December 29 listings, 665 facts on 405 of 1,593 listings. Search for Spanish speakers LIVE in PR 154 (source 2b93983). Leave a fact out when the page does not say it. Batches 40-46 are executed; never rerun them. Later: add facts as new listings arrive |
| MONEY-01 how the site earns money (includes sponsorship activation) | LATER, waits for steady visitors. Founder agreed the direction on December 25; nothing is approved to build and no prices are decided. Joining and basic listings stay free; businesses pay, not residents. In order: (1) sponsored featured spots at the top of a service and city, clearly marked, the simplest start because an inactive Sponsored slot already exists; (2) upgraded listings with extras such as more photos, special offers and a report of views and calls; (3) job requests, where a neighbor posts a need and businesses pay to reply, which needs steady traffic first. Before charging: steady visitors and numbers to show, then a free featured month for a few local businesses. Rule: paying buys visibility, never a "checked" label. Taking money also still needs a merchant and refund path, final terms and a real buyer. [Sales kit](marketing/sponsorship-sales-kit-2026-12-11.md) |
| Photos / physical-device QA | OPEN; exact location/date/reuse evidence. City photos REPLACED at the founder's request on December 25 (PRs 89 and 94): all four cities show a real, credited, reusable photo with an honest caption. Three are from 2014 to 2023, and Mountain House shows the nearby hills. A real 2026 photo taken in each city would still be welcome but blocks nothing |

The MoHo Local Facebook page is PUBLIC since December 28; new posts need the founder's OK. No outreach or imports without permission. Pet reporting is LIVE; historical pilot gate superseded. No stack change or marketplace drift.

## Where the roadmap stands — December 24, 2026

| Stage | Items |
|---|---|
| Done | Four-city directory with dated listing checks, compact mobile search, saved interaction totals, listing recovery, owner photos and logos, password reset, menu and sign-in review, new-user fixes, account emails through Cloudflare, public Facebook page, feedback without an account, free help and school pages, lost items, food pages, search suggestions and whole-question search, city service pages, Google reviews link |
| Now | Watch the drop in Google showings since December 23, cause unknown; prove accounts end to end with a real confirmation link, reset link and Facebook sign-in (LAUNCH-01); keep adding real local businesses, Mountain House and Lathrop are thinnest (NEW-BUSINESS-01); watch Activity reliability and brief database failures (RELIABILITY-01) |
| Next | Fix the lost and found cleanup so renewed reports stay up (LOST-ITEM-02), recheck local openings by January 24 (ARCO by January 29), read the first clean week of view counts from January 6 (MEASURE-01), provider depth in thin services, more checked events and openings, real resident outcomes, and a Search Console comparison around January 21 |
| Later, after steady visitors | MONEY-01: sponsored featured spots, then upgraded listings, then paid replies to job requests. No build or prices approved |
| Waiting on outside evidence | Real 2026 city photos with reuse rights, physical-phone checks |
| Not planned | New cities, bulk seeding, Google rating/review/photo imports, stack change |

## Historical delivery entries

## December 31 — 116 more listings and sign-up alerts LIVE

116 listings were added, 1,210 new businesses in total: fast food, groceries, hotels, gas stations, phone stores, tax offices, self storage, and local shops, nonprofits and services. Each rests on the business's or chain's own page, except three on their shopping center's page and one on the downtown association's page. Opening hours were added to 11. One prepared row was held because another public listing gives the same unit. Now 2,582 public records across all cities, 1,743 in the four-city directory and 1,658 dated checks. The homepage, read live, counts 91 based in Mountain House, 677 in Tracy, 148 in Lathrop and 544 in Manteca, so Mountain House gained none. These data changes are executed; never rerun them. [Sources, scope and limits](research/new-business-additions-2026-12-25.md).

**Sign-up alerts.** PR 175 (c09608e, confirmed by build-info on December 31) emails the operator about five minutes after someone creates an account. It runs apart from sign-up, so it cannot slow or block anyone, and the Privacy page mentions it. No database change. Whether the first alert reached the inbox is not recorded yet.

**Accounts.** The new confirmation email sent December 30 to the one real unconfirmed person was accepted by their mail provider; whether they confirmed is not known.

**Checks.** The live directory was reported working on December 30 at phone and computer size: city lists, search, Load More and more than 130 business pages. The Facebook page had no comments, messages or followers at its first check on December 31. The library's website was reported as now asking AI tools to stay off, so library events need another allowed source or a person to recheck them.

## December 30, just after midnight — new-user fixes and faster account emails LIVE

**New users.** PR 172 (d24c34f): after confirming an email, people return to the form they came from, or see that the email is confirmed and are asked to sign in. The sign-up screen can send the link again or change the address. Inside the Facebook app, where Google blocks its sign-in, the page explains what to do. Forms offer an account to new people, and an event can be emailed instead. Submitted events keep the right Pacific day and ask for a start time, and web addresses work without https://. Checked with a pretend account, not a real one.

**Account emails.** Sign-up and password-reset emails now go out through Cloudflare from moholocal.com, up to 30 an hour for the whole site instead of 2, and one a minute to one address. PR 173 (13c58f2, confirmed by build-info) adds a moholocal.com page for the links, used only when the person presses its button. The first test landed in spam; with new wording and links, a later one was reported in the Gmail inbox with no warning. No emailed link has been used end to end yet. 26 of 28 accounts are confirmed; of the other two, one is a test address and one real person was sent a new confirmation email.

**Listing and event.** Custom Dirt Bike Graphics was approved by the founder's own decision. Its Mountain House location comes only from its submission form and is not confirmed; the listing says its details have not been rechecked. This is not a new approval rule. The Helping One Woman dinner on January 12 in Manteca and 33 upcoming events were read on the live site.

**Correction.** The line that Facebook is unpublished was out of date: the MoHo Local page has been public since December 28.

## December 29, night — 30 chain locations, waiting listings settled and honest view counts LIVE

30 chain locations were added, 1,094 new businesses in total: Starbucks, Dollar Tree, Panda Express and ARCO Mountain House, each from the chain's own page. The 28 older listings still waiting were each checked again: three are public again on their original records, 16 were archived with nothing deleted, and nine stay held because no page of their own could be opened. Two public Starbucks listings were corrected. Now 2,466 public records across all cities, 1,627 in the four-city directory and 1,542 dated checks. The homepage, read live, counts 91 based in Mountain House, 626 in Tracy, 132 in Lathrop and 497 in Manteca. ARCO is back in the openings section and is due for a recheck by January 29, 2027. These data changes are executed; never rerun them. [Sources, scope and limits](research/new-business-additions-2026-12-25.md).

PR 170 (ee0e180), confirmed by build-info, brings ARCO back. PR 169 (05f82e2) fixes view counting: saved listing views from December 23 to 29 were nearly all crawlers, so a view now needs a real scroll, tap, key or mouse movement. Tap counting was already working. Do not quote earlier views as visitors. The first clean week can be read on or after January 6, 2027. No schema change. [Evidence](research/view-counts-2026-12-30.md).

## December 29, night — one Manteca event added LIVE

One community event was published: Helping One Woman Manteca: January community dinner, January 12, 2027, 6 PM Pacific at Chez Shari, from the [organizer's event page](https://mysosevent.com/events/how-manteca-recipient-jan-2027). Meals must be reserved online by January 8. The events page, read live, then showed 33 current or upcoming events. No other event or listing changed and there was no app release. This was a single addition, not a freshness check.

## December 29 — 87 more listings, 1,064 in total LIVE

87 new listings bring the total to 1,064: home service companies whose own pages name Mountain House, home care and hospice, solar and septic companies, community clinics, classes and sports, salons, live scan offices, real estate agents, new rental townhomes, an animal rescue and stores at West Valley Mall. Six mall stores rest on the mall's own page for each store, and their check notes say so. Opening hours were added to 33 of the new listings, and Mountain House to the service areas of three earlier ones. Now 2,432 public records across all cities, 1,593 in the four-city directory and 1,508 dated checks. Counting service areas, that is 321 listings for Mountain House, 910 for Tracy, 421 for Lathrop and 772 for Manteca; one business can count in several cities. The homepage, read live, counts 87 based in Mountain House, 613 in Tracy, 128 in Lathrop and 484 in Manteca. "Good to know" facts are now on 405 listings, 665 facts in all. Nothing was hidden or removed. Data only; never rerun. [Sources, scope and limits](research/new-business-additions-2026-12-25.md).

## December 28, afternoon — first "Good to know" round finished, 372 listings LIVE

"Speaks Spanish" was added to two State Farm offices, in Tracy and Manteca, from their own pages; both public pages were reported checked. This finishes the first "Good to know" round: 620 facts on 372 of 1,506 listings. Sixteen restaurant pages were read and stated none of these facts, so nothing was added for them. No listings were added, hidden or removed. Correction batch 46 is executed; never rerun it. [Sources and scope](research/new-business-additions-2026-12-25.md). Data only, no app change.

## December 28, afternoon — "Good to know" facts on 29 professional, repair and event listings, 370 in total LIVE

49 "Good to know" facts were added to 29 insurance, law, tax, notary, repair, florist, furniture, sign and party rental listings, each read again on the business's own page. Batches 40 to 45 have now added 618 facts to 370 of the 1,506 listings. All 29 public pages were reported checked. No listings were added, hidden or removed. Correction batch 45 is executed; never rerun it. Data only, no app change.

## December 28, afternoon — pages now survive brief database failures LIVE

PR 161 (1f71214), confirmed by build-info. Business pages and the sitemap failed now and then because Supabase's gateway sometimes answered 522 after about 19 seconds: 6 of about 3,100 reads between 20:30 and 21:48 UTC on December 28. The retry added earlier (PR 136) did not help, because Next.js returned the first failed answer again for a repeated identical read. Reads made while the server builds a page now get up to three real tries, limited to 6, 6 and 12 seconds. Writes are never repeated, and retries are logged with the table name only. On a copy of the site, one 522 gave an error page before and a normal page now. 413 tests, typecheck and the OpenNext build reported passing; no database change. NOT PROVEN: why the gateway could not connect, and a real 522 on the live site since the fix. A longer outage still shows the error page.

## December 28, afternoon — "Good to know" facts on 16 class, child care, driving and real estate listings LIVE

20 "Good to know" facts were added to 16 class, child care, driving school and real estate listings, each read again on the business's own page. That makes 569 facts added in five batches. All 16 public pages were reported checked. No listings were added, hidden or removed; the directory stays at 1,506. Correction batch 44 is executed; never rerun it. PR 159 (06c8446), confirmed by build-info, lets listings also state a free trial class, child care subsidies and a sibling discount.

## December 28, afternoon — "Good to know" facts on 17 health listings LIVE

37 "Good to know" facts were added to 17 health listings (doctors, chiropractors, mental health, hearing and medical rides), each read again on the business's own page. That makes 549 facts added in four batches. All 17 public pages were reported checked. No listings were added, hidden or removed; the directory stays at 1,506. Correction batch 43 is executed; never rerun it. Data only, no app change.

## December 28, midday — "Good to know" facts on 42 beauty, dental and urgent care listings LIVE

76 "Good to know" facts were added to 42 beauty, dental and urgent care listings, each read again on the business's own page. That makes 512 facts added in three batches. All 42 public pages were reported checked, and the facts were read live on Tracy dentists. No listings were added, hidden or removed; the directory stays at 1,506. Correction batch 42 is executed; never rerun it. Data only, no app change.

## December 28, morning — "Good to know" facts on 56 more listings, and search for Spanish speakers LIVE

82 more "Good to know" facts, such as walk-ins welcome, free estimates and Spanish spoken, were added to 56 listings, nearly all car and pet businesses, each read on the business's own page. That makes 436 facts added in two batches. All 56 public pages were reported checked. No listings were added, hidden or removed; the directory stays at 1,506. Correction batch 41 is executed; never rerun it.

PRs 153 and 154 (2b93983), confirmed by build-info. Listings can now also state walk-ins welcome, accepting new patients and accepts Medi-Cal, and searches for Spanish speakers find businesses whose own page says they speak it. No schema change.

## December 28, morning — "Good to know" facts on 210 home service listings LIVE

354 "Good to know" facts, such as free estimates, same-day service and Spanish spoken, were added to 210 home service listings, each read on the business's own page; four prepared rows were dropped because the page did not say it. All 210 public pages were reported checked, and the facts were read live on Tracy plumbers. They are what a business says about itself, not something we verified. No listings were added, hidden or removed; the directory stays at 1,506. Other kinds of business come next. Correction batch 40 is executed; never rerun it.

PR 150 (bbd55c1), confirmed by build-info, shows these facts on listing cards and business pages. PR 149 narrows car wrap, golf simulator and Medicare searches. No schema change.

## December 28 — 94 more listings, 977 in total, and shorter city pages LIVE

94 new listings bring the total to 977. Most came from comparing the Manteca and Tracy chamber lists with the directory: storage, campgrounds, indoor play places, car washes, repair shops, clinics, imaging centers, care homes, banks, tax and insurance offices, apartments and restaurants. Listings with hours went from 562 to 600. The 4 reviews and all images are unchanged. Now 2,345 public records across all cities, 1,506 in the four-city directory and 1,421 dated checks. Counting service areas, that is 283 listings for Mountain House, 841 for Tracy, 405 for Lathrop and 754 for Manteca; one business can count in several cities. The homepage, read live, counts 85 based in Mountain House, 562 in Tracy, 128 in Lathrop and 482 in Manteca. Data only; never rerun. [Sources, scope and limits](research/new-business-additions-2026-12-25.md).

PR 143 (d8f0bc0, December 26) makes city pages shorter and shows the right city when someone opens a shared link. PRs 142 and 144 to 146 connect everyday searches such as jobs, books, camping, imaging, banks and party entertainers to the new listings, and keep magicians and face painters apart. Build-info confirms the latest (3805be3). No schema change.

## December 26 — 65 more listings, 883 in total, and Google visibility fixes LIVE

65 new listings bring the total to 883: doctors' offices and a surgery center, title offices, home inspectors and appraisers, hotels, phone and internet stores, financial advisors, staffing agencies, food, party buses, a trampoline park and a bookstore. Listings with hours went from 542 to 562. Nothing was hidden or deleted. Now 2,251 public records across all cities, 1,412 in the four-city directory and 1,327 dated checks. Counting service areas, that is 281 listings for Mountain House, 808 for Tracy, 399 for Lathrop and 693 for Manteca; one business can count in several cities. The homepage, read live, counts 85 based in Mountain House, 532 in Tracy, 125 in Lathrop and 425 in Manteca. Data only; never rerun. [Sources, scope and limits](research/new-business-additions-2026-12-25.md).

PRs 135 and 136: Google has shown the site far less since December 23, and the cause is not known. A check of every sitemap address found none blocked by mistake, and Google reports no manual action or security issue. Two gaps were fixed. 43 more hidden duplicate listings now redirect to the same business's public page, 44 in total. A listing, event or community page no longer answers "not found" when a database read fails for a moment. Neither is proven to reverse the drop, and no ranking result is claimed. [Checks, fixes and limits](marketing/google-visibility-2026-12-26.md).

PRs 134, 137 and 138 add search words for the new kinds of listing, put hospitals first for emergency room searches and keep unrelated trades out of home inspector, hotel and med spa searches. Build-info confirms all five releases (95ec9cd). No schema change.

## December 25, night — 53 more listings for health, hobbies and repair, 818 in total LIVE

53 new listings bring the total to 818. First came YourMechanic, a national booking service for mobile mechanics that covers all four cities and says so on its listing. Then 52 more filled thin needs: speech and autism therapy, psychiatry, dialysis, the Tracy hospital and two urgent care clinics, senior and adult day care, golf, horse riding, signs, pawn shops, movie theaters, welding, and boat and RV repair. One phone number was corrected, and listings with hours went from 515 to 542. Nothing was hidden or deleted. Now 2,186 public records across all cities, 1,347 in the four-city directory and 1,262 dated checks. Counting service areas, that is 269 listings for Mountain House, 773 for Tracy, 390 for Lathrop and 670 for Manteca; one business can count in several cities. The homepage, read live, counts 75 based in Mountain House, 508 in Tracy, 123 in Lathrop and 408 in Manteca. Data only; run December 26 UTC, never rerun. [Sources, scope and limits](research/new-business-additions-2026-12-25.md).

PRs 130 and 131 (bb7b944), confirmed by build-info, add everyday search words for upholstery, embroidery and the new kinds of listing, and keep carpet cleaners out of upholstery shop searches. No schema change.

## December 25, evening — both Tracy Supercuts salons listed, 765 in total LIVE

Both Tracy Supercuts salons are now listed: Red Maple Village is new, and an older record that named only the brand and city now carries the Tracy Gateway Plaza salon's street, phone and link, with its record ID kept. That brings the total to 765. Now 2,133 public records across all cities, 1,294 in the four-city directory and 1,209 dated checks. Counting service areas, Tracy rises to 737; the other cities are unchanged. The homepage, read live, counts 477 based in Tracy. Data only; run December 26 UTC, never rerun. [Sources, scope and limits](research/new-business-additions-2026-12-25.md).

PRs 125 and 126 (e467835), confirmed by build-info. Searches such as "bank" and "blood test" now reach the new credit unions and lab locations. Searching for a barber in a city that has none shows its haircut places first, before barbers in the next city. No schema change.

## December 25, evening — credit unions, hospice, rentals and lab tests added, 764 in total LIVE

11 new listings bring the total to 764 and fill needs that searches could not find before: four credit union branches, a hospice, a car rental branch, two U-Haul locations, a FedEx Office store and two Quest Diagnostics locations. Eight shipping stores now say they take passport photos, as their own pages do. Listings with hours went from 512 to 515. Now 2,132 public records across all cities, 1,293 in the four-city directory and 1,207 dated checks. Counting service areas, that is 267 listings for Mountain House, 736 for Tracy, 384 for Lathrop and 652 for Manteca; one business can count in several cities. The homepage, read live, counts 75 based in Mountain House, 476 in Tracy, 121 in Lathrop and 393 in Manteca. Data only; run December 26 UTC, never rerun. [Sources, scope and limits](research/new-business-additions-2026-12-25.md).

## December 25, evening — 30 more listings, 753 in total, and search in everyday English and Spanish LIVE

30 new listings bring the total to 753, including eleven youth sports groups and clubs, two dance schools, three window tint shops, two smog check stations, home services and party rentals. 26 earlier listings now show more of the four cities, each named on the operator's own page, and two dead website links were repaired. Listings with hours went from 503 to 512. Now 2,121 public records across all cities, 1,282 in the four-city directory and 1,196 dated checks. Counting service areas, that is 267 listings for Mountain House, 730 for Tracy, 384 for Lathrop and 646 for Manteca; one business can count in several cities. The homepage, read live, counts 75 based in Mountain House, 471 in Tracy, 121 in Lathrop and 388 in Manteca. Data only; run December 26 UTC, never rerun. [Sources, scope and limits](research/new-business-additions-2026-12-25.md).

PRs 119 and 120 (6db34e0), confirmed by build-info. Search now reads problems ("no hot water"), common Spanish words ("plomero") and misspellings, and short words no longer match the middle of other words. Searches that are not for a business, such as a water bill, a lost wallet or free food, point to the page that helps. The search thread reports trying 205 everyday searches in all four cities on the live site: 500 of 820 found nothing before and 36 after. The remaining ones are things the directory does not list, such as churches, banks, jobs and rooms for rent. No schema change.

## December 25, late afternoon — ten sitters and four trades added, 723 in total, and simpler pages LIVE

14 new listings bring the total to 723: ten individual sitters and nannies (three in Mountain House, two in Tracy, two in Lathrop, three in Manteca), two roofers, a garage door company and an electrician. The sitters show a first name and initial, with no price, rating or phone, and say "Not screened by us"; they are private people, so never name them in public documents. Nine earlier listings were corrected from their operators' own pages: six now show more of the four cities and three show more services. Listings with hours went from 501 to 503. Now 2,091 public records across all cities, 1,252 in the four-city directory and 1,166 dated checks. The homepage, read live, counts 72 listings based in Mountain House, 457 in Tracy, 119 in Lathrop and 381 in Manteca. Data only; run December 26 UTC, never rerun. [Sources, scope and limits](research/new-business-additions-2026-12-25.md).

PR 116 (ad17537), confirmed by build-info, simplifies pages after a walkthrough as a neighbor would use them: search comes first on phones, repeated boxes on business pages are merged, help that is not a business sits in one section on the home and city pages, long lists fold, and sign-up buttons come before the reasons to join. No schema change.

## December 25, afternoon — owners can see their listing's numbers LIVE

PR 112 (0355aa5), confirmed by build-info. An owner with an approved claim sees 7 and 30 day totals on `/my-businesses`: page views and taps to call, text, open the website or get directions. Owners see totals only, for their own listing only. A tap is not a completed call. Saved counts began December 23; directions taps began with this release. An owner's signed-in visits to their own listing are not counted. No pricing, upgrade prompts or emails. Privacy says what owners can see. Migration `20261225230000_owner_listing_numbers.sql` was applied to production once; never rerun it. 385 tests, typecheck and the OpenNext build passed. Production had no approved owners at release, so the view is tested with sample data only.

## December 25, afternoon — lost items, food pages, weekend hours and local numbers LIVE

PR 111 (9c39cc2) adds `/lost-items` for wallets, phones, keys, packages and other items, with a short form that refuses contact and ID details. People reach each other through the existing private messages, and an admin reviews each report first. It reuses the pet report intake, so there is no database change. The page was read live and has no reports yet; never seed them. OPEN, LOST-ITEM-02: the weekly cleanup job archives any lost or found report 30 days after it was first created, even one its reporter renewed. It affects pets too and needs a fix in the separately deployed ingestion Worker.

PR 113 (77e1575), confirmed by build-info. 50 more food and service pages, such as `/tracy/mexican-food`, which was read live with 15 places. Service and food pages show which listings give Saturday, Sunday or late hours, never "open now". `/local-numbers` counts weekend hours and providers by city from our own directory, with the method shown. Each city's free help and school view has its own address for search engines. Empty community, pet and lost-item boards stay out of Google until they have a post. App only, no listing data changed. No traffic result is claimed yet; compare around January 21, 2027. [Scope and limits](marketing/directory-search-2026-12-25.md).

## December 25, afternoon — feedback without an account, free help, school and kids, sharing and an owner badge LIVE

PR 105 (1a7c542), confirmed by build-info. Business pages ask "Was this listing helpful?" with one tap. A short "Suggest a business" form needs no sign-up, at `/suggest-business` and where a directory search finds nothing. After a call or website visit the site may ask once whether the business helped. The review form no longer starts at five stars. Admins see answers under "What locals told us". Answers are kept as private daily totals with no name, account, IP address or browser, and never change a listing by themselves; Privacy says so, read live. Migration `20261225210000_local_feedback.sql` was applied to production once; never rerun it. 371 tests, typecheck and the OpenNext build reported passing. Live checks saved nothing, so there is no real answer or suggestion yet.

PR 106 (c7573d2) adds `/free-help`: free food, clothes and school help for the four cities, each from the organization's own page. [Sources, rechecks and what was left out](research/free-help-2026-12-25.md). PR 107 (ee8e6f5) adds `/school-kids`: school sign-up, rides, child care and kids' sports. [Sources, rechecks and what was left out](research/school-kids-2026-12-25.md). Both pages were read live.

PR 108 (7894df8) adds a Share on Facebook link and proper pictures for shared links; how Facebook itself draws the preview is untested. This is for visitors to share; MoHoLocal still posts nothing itself. PR 109 (585847b) adds a free "Listed on MoHoLocal" badge owners can put on their own websites. It says only that the business is listed, tracks no visitors and does not affect listing order; Terms cover its use.

## December 25, midday — event calendars, meal guides and fewer duplicate pages LIVE

PR 103 (cfe0e93), confirmed by build-info. The four city event calendars are in the sitemap, and each city page shows its next five events, read live for Tracy. 35 of the 38 upcoming event pages were reported to carry event data for search engines; an event without a street address in its city carries none. Eleven old "best" food pages are now plain meal guides that no longer say "best", and fourteen other "best" addresses redirect to the matching city page. App only, no listing or event data changed. No traffic result is claimed yet; compare around January 21, 2027. [Scope and limits](marketing/steady-visitors-2026-12-25.md).

## December 25, late morning — clearer menus and sign-in, private photo locations, Tracy and Manteca city services LIVE

PR 98 (0789dc3), confirmed by build-info. The founder asked for a review of every menu tab and of sign-up and login. All menu links loaded, and every Directory and Explore link had listings in all four cities. Events, Ask MoHo and Community links now keep the chosen city, and the city picker always leads to a page for that city. "Browse by Category" is now "Services in" the chosen city. Phones have a "More" button with Ask MoHo, Activity Feed, New Residents, Classes and For Business. Messages are clearer for a wrong password, an unconfirmed email (with a button for a new link), an expired link and an email that already has an account; signed-in people skip the login and sign-up pages. The founder reports Google sign-in works. NOT PROVEN: a real confirmation or reset email end to end, the new-link button with a real account, and Facebook sign-in for the public. The community board and pet reports have no posts yet; never seed them. 340 tests, typecheck and the OpenNext build reported passing; no schema change.

PR 97 (5b85e73) removes saved location details from community post photos on the person's own device before upload, and sends nothing if that step fails. Privacy says so, read live. This covers new uploads; photos posted earlier were not changed by it.

PR 100 (62a3c7d) adds "City services and who to call" to the Tracy and Manteca guides, with 15 city links and six phone numbers each, and all three city sections now say to call 911 first for a gas smell or downed power line. Both sections were read live. Lathrop has none because its city site does not allow automated reading. [Sources and limits](research/tracy-manteca-city-help-2026-12-25.md).

## December 25, late morning — how the site will earn money, agreed as later work

The founder agreed the direction and asked for it in the backlog as MONEY-01, which replaces the separate sponsorship row. Residents and basic listings stay free. Later, in order: sponsored featured spots, upgraded listings, then paid replies to job requests. It waits for steady visitors, and a free featured month for a few local businesses comes before any charge. Paying buys visibility, never a "checked" label. Planning only: nothing is approved to build, no prices are decided and nothing on the site changed. The $29 figure in the December 11 plan stays an internal proposal.

## December 25, early morning — city photos, city services and updated policies LIVE

PR 94 (0fbe52d), confirmed by build-info. At the founder's request, Tracy, Lathrop and Manteca have new photos on the homepage and new resident guides: Tracy City Hall plaza at sunset (2014, CC BY-SA 4.0), the San Joaquin River near Mossdale (2017, public domain) and a Manteca farm stand (2023, CC BY 4.0). Manteca had none before. They are older than the earlier 2026-only rule asked for, so each caption shows its year and the credits page gives the source. [Photo source record](research/photo-sources/city-photos-20261225.json).

PR 91 (1020e6c) adds "City services and who to call" to the Mountain House guide: 14 links to city pages and six tap-to-call numbers for urgent problems after hours, each reported read on its live page on December 25. The section says MoHoLocal is not the city. Its own build was marked failed, but the newer release 0fbe52d includes it and the section was read live. Rechecks due: the Lammersville enrollment line after February 1, 2027, and the city calendar once January events are posted. [Sources](research/mountain-house-city-help-2026-12-25.md).

PR 93 (e84a184) brings Privacy and Terms up to date with what the site does, dated December 25, 2026; no lawyer has reviewed them. It also fixes a privacy problem: a new review or community reply from an account with no name showed the first part of its email and now shows "Neighbor". Existing rows were not changed. Location metadata in community post photos was a follow-up, since done in PR 97. OPEN follow-up: check whether any existing review or reply still shows part of an email.

Tests, typecheck and builds reported passing for all three; no database change.

## December 25, early morning — 12 events added, hours on 501 listings LIVE

One event was added: Prime Time Seniors Zumba Gold (ages 55 and up), Mountain House, December 28, 5 to 6 PM Pacific at the Town Hall lobby, from the [city calendar](https://www.mountainhouseca.gov/Calendar.aspx?EID=2480). The live events page then showed 27 upcoming events. Later the same morning 11 Tracy events dated December 26 to January 23 were added from the [City of Tracy calendar](https://www.cityoftracy.org/I-Want-To/View/City-Calendar); all 11 pages were reported checked live, and the events page then showed 38 upcoming events. These were extra additions, not a freshness check. Listings with opening hours went from 437 to 501; the directory stays at 1,238. Data only.

## December 25, early morning — new Mountain House photo and holiday greeting LIVE

PR 89 (b9edcf9), confirmed by build-info. At the founder's request, a real photo of sunrise over the Altamont hills just west of Mountain House replaced the satellite view on the homepage. The live caption says it shows the hills, not the city, and credits Zetong Li on Unsplash under the Unsplash License. Its page was published in June 2026 and does not state a capture date, so a real 2026 photo taken in the city is still open. The homepage also wishes the chosen city Happy Holidays; the greeting stops by itself when January 2, 2027 starts in Pacific time. 332 tests, typecheck and the Cloudflare build reported passing; no data change. [Photo source record](research/photo-sources/mountain-house-altamont-sunrise-20261225.json).

## December 25, just after midnight — 16 more businesses, 709 in total, and 13 more needs with city pages LIVE

16 new listings bring the total to 709. All 709 pages were reported opening with the right name and link, and the right phone for the 668 that publish one. Contact details were corrected on three other listings from their operators' own pages; record IDs were kept. Listings with hours went from 418 to 437. Now 2,077 public records across all cities, 1,238 in the four-city directory and 1,152 dated checks. Counting service areas, that is 245 listings for Mountain House, 695 for Tracy, 360 for Lathrop and 618 for Manteca; one business can count in several cities. [Sources, scope and limits](research/new-business-additions-2026-12-25.md).

PR 86 (d63befa), confirmed by build-info, adds city pages for 13 more needs, including lawyers, driving schools, therapists, eye doctors, insurance, tires, remodeling, gyms and florists. The three-checked-businesses rule is unchanged. Everyday searches such as "divorce lawyer" reach them, and page data no longer describes law, insurance, tax and funeral listings as stores. 331 tests, typecheck and the production build reported passing; no schema change. [Scope and limits](marketing/everyday-need-pages-2026-12-24.md).

## December 24 evening — 60 more businesses, 693 in total LIVE

60 new listings bring the total to 693: lawyers, funeral homes, clinics, eye care, counseling, driving schools, smog checks, home improvement and shops. All 693 pages were reported opening with the right name and link, and the right phone for the 651 that publish one. Big O Tires Manteca and Intero in Tracy, listed before, got links to their own branch pages and first dated checks. 41 listings gained service labels. Listings with hours went from 388 to 418. Now 2,061 public records across all cities, 1,222 in the four-city directory and 1,136 dated checks. Counting service areas, that is 245 listings for Mountain House, 682 for Tracy, 359 for Lathrop and 613 for Manteca; one business can count in several cities. Data only, no app or schema change. [Sources, scope and limits](research/new-business-additions-2026-12-25.md).

## December 24 evening — search by meaning, 633 new businesses in total LIVE

PRs 78 and 79 (b6c5053), confirmed by build-info. 107 everyday searches were tried on the live site in all four cities, and the problems found were fixed. A search for one need now uses the words and checked services that need covers, so "vet" no longer matches "Yvette" and "eye doctor" finds eye doctors. When a service search has few matches, checked providers for that service follow them. When a city has nothing, results from the other cities appear and say so. Service pages with fewer than three providers add nearby ones under a heading that says they do not list this city; the rule for what Google may index is unchanged. Names still match literally. 329 tests, typecheck and the Cloudflare build reported passing; no schema change.

7 new listings bring the total to 633. Splash Dental & Orthodontics in Mountain House, already on record but hidden, is public again after its own page showed the same name, phone and address; it is not counted as an addition. Opening hours batch 11 brings listings with hours from 343 to 388, and a fifth description batch is live. Now 2,001 public records across all cities, 1,162 in the four-city directory and 1,074 dated checks. Counting service areas, that is 237 listings for Mountain House, 642 for Tracy, 351 for Lathrop and 584 for Manteca; one business can count in several cities. Follow-up: recheck the Hattrick Sports Club link, because its server returns an error code although the pages display. [Sources, scope and limits](research/new-business-additions-2026-12-25.md).

## December 24 evening — 28 more businesses, 626 in total, and a dog sitter button LIVE

28 new listings: 15 restaurants, 6 real estate, 5 pet sitters, a cookie baker and a kids' technology program. All 28 pages were reported checked live. The Mountain House dentist formerly called Plume Dental now shows as Blue Petal Dental on the same record, because its own page says so. Now 1,993 public records across all cities, 1,154 in the four-city directory and 1,066 dated checks. 343 listings show hours. Counting service areas, that is 231 listings for Mountain House, 639 for Tracy, 348 for Lathrop and 582 for Manteca; one business can count in several cities. The rename and city counts were read back live. [Sources, scope and limits](research/new-business-additions-2026-12-25.md).

PR 74 (0bc0b2a), confirmed by build-info. The homepage has a "Dog & pet sitters" button and "See all services", which opens the chosen city's service list with the number of checked options for each, so nobody has to think of a search word. Typing "dog sitter", "cat sitter" or "dog sitting" finds checked pet sitters. 327 tests, typecheck and the Cloudflare build reported passing; no schema change.

## December 24 evening — everyday need pages and a live sitemap LIVE

PR 62 (89e3e21), confirmed by build-info. Cities gained 72 pages for more everyday needs, such as `/tracy/dentists`, `/manteca/barbers` and `/lathrop/locksmiths`. The rule is unchanged: a page is offered to Google, and linked, only with three or more dated-checked businesses for that city and need. The sitemap is now read live with a five-minute cache, so listings published between releases are no longer missing. Page data for search engines carries plainly stated hours, separate street, city and ZIP, and a precise business type when the checked services point to one. The live sitemap was reported at 1,413 addresses, 1,126 of them listings, with all 72 new pages and every listing loading. PR 60 before it tidied listing cards. 325 tests and the production build reported passing; no listing data or schema change. No search result is claimed: compare around January 21, 2027. [Scope and limits](marketing/everyday-need-pages-2026-12-24.md).

Correction LIVE, PR 70 (853c407), confirmed by build-info: page data for Google now leaves out a listing's hours when part of them gives times for a day the data can't carry, because a missing day reads as closed. Eight listings are affected. Hours shown to visitors and the database are unchanged. 326 tests, TypeScript and the OpenNext build reported passing, and six listing pages were reported checked live. PR 82 (99ec278) then added hours for places that close at or after midnight, so Milano Pizza, Desi Pizza Bite and Bistro 135 carry their full week and seven listings remain without page-data hours for this reason. 330 tests and the build reported passing, and those three pages were reported checked live. How soon Google picks it up is unproven.

## December 24 evening — local-first order and hours on listings LIVE

PR 57 (6fead33), confirmed by build-info. Directory, category and city service pages now open "Local first": businesses based in the chosen city, then ones with a phone or website, then ones with fuller, recently checked details; similar listings take turns daily. Ratings, sponsorship and payment are not inputs, and the page says so. A to Z, Newest and Top Rated remain choices. Search puts the closest matches first across every page of results. Cards and business pages show hours as written and never claim a place is open now. PR 56 before it keeps the phone menu on one row and lifts results onto the first screen. Typecheck, 318 tests and the Cloudflare build reported passing; no schema change.

Opening hours were added to 14 existing listings from each business's own page (urgent care, vets, towing, plumbers and a locksmith), and 6 of them got a clearer description. All 14 pages were reported checked live, earlier values are saved and an undo is tested. A second batch added hours to 33 more (hospitals, urgent care, vets, towing, a locksmith, plumbers and garage doors), and one plumber's dead website link was removed while the listing and phone stay; all those pages were also reported checked live. A third batch added hours to 47 dentists, clinics, eye doctors, chiropractors and daycares, 12 with a clearer description; all 47 pages were reported checked live. A fourth batch added hours to 42 restaurants, auto shops, florists and other shops, many with a clearer description, and rewrote 5 more descriptions from the businesses' own pages; all 47 pages were reported checked live. A fifth batch added hours to 25 salons, gyms, florists, body shops, storage and restaurant listings and rewrote 4 more descriptions the same way; all 29 pages were reported checked live. A sixth batch added hours to 31 mechanics, smog checks, body shops, groceries, pet care and salon listings, some with a clearer description; all 31 pages were reported checked live. A seventh batch added hours to 34 tutoring, storage, gym, flooring, glass and repair listings and rewrote 5 more descriptions from the businesses' own pages, one of them correcting a nursery line published earlier the same night; all 39 pages were reported checked live. An eighth batch added hours to 38 more listings, 9 with a clearer description; all 38 pages were reported checked live. A ninth batch added hours to 40 home service, insurance, car dealer, title and tax office listings, 7 with a shorter description; all 40 pages were reported checked live. A tenth batch added hours to 38 listings, mostly home services, repair, moving and RV, 15 with a shorter description; all 38 pages were reported checked live. 343 public listings now show hours. Directory totals are unchanged at 1,126.

902 public descriptions were shortened by removing the repeated address and generic "confirm directly" sentences. No facts were added, sentences stating a real limit were kept, the old text is saved, and a sample of 81 pages was reported checked live. A later batch shortened 104 more from the text already on each listing; the business pages were not re-read, so no check date moved, and all 104 pages were reported checked live.

## December 24 evening — clearer listing cards and phone header LIVE

PR 53 (55fff92), confirmed by build-info. The directory, category and city service pages share one listing card: name, place, two lines of description, then Call with the number and Website. The dated check stays visible in one line and opens for its scope, source, correction and claim links. On phones only the 64px top bar stays on screen. Business pages no longer repeat the description, and category pages show no empty gray box when a listing has no photo. No data, schema, search or sorting change. Typecheck, 311 tests, the Cloudflare build and sample pages at 320, 375 and 1280px reported passing.

## December 24 evening — older listing lookup finished, 598 new businesses in total LIVE

Executed December 25 UTC. 51 more new businesses bring the total to 598. All 598 pages were reported opening with the right name and link, and the right phone for the 564 that publish one. Batch 27 corrected 14 older public listings from their official pages, and all 14 were reported checked live. One closed clinic was hidden with the founder's approval, reversibly. Seventeen older listings that look closed were also hidden with the founder's approval: seven are closed or replaced on the evidence of a company page or the new occupant, and ten rest only on one map directory's closed marker, which is not proof. Any can be restored if the operator shows it is open; nothing was deleted. Now 1,965 public records across all cities, 1,126 in the four-city directory and 1,038 dated checks. Counting service areas, that is 223 listings for Mountain House, 624 for Tracy, 345 for Lathrop and 575 for Manteca; one business can count in several cities. The lookup of older listings without a recorded source is finished. Data only, no app or schema change. [New business sources and limits](research/new-business-additions-2026-12-25.md).

## December 24 evening — search understands whole questions LIVE

PR 47 (4b9cc1f), confirmed by build-info. When a directory search finds nothing, the site reads the one job and city in a full question, such as "anyone know a honest plumber", shows those listings and says so on the page. It never replaces a literal match and no question text is stored. Ten such requests were reported going from 0 results to between 1 and 26 on the live site. The community page has a "Need a recommendation?" box that needs no sign-in, question posts link to matching listings, Ask MoHo uses the same reading, and homepage tasks follow what neighbors asked for in about 40 local Facebook requests read that day. PR 43 before it lets a listing match when it has every word typed. 307 tests, typecheck and the Cloudflare build reported passing; no database change.

Not checked live: the hint inside the signed-in New Post form, and a real question post, because the community board is empty (the post page was checked with a sample). Thinnest need: babysitters, one or two per city. [What residents asked for](research/fb-resident-requests-2026-12-24.md).

## December 24 evening — 214 more local businesses, 547 in total, and 12 listings hidden LIVE

Eight more add-only batches followed the 333 below. With the founder's approval, twelve older public listings that looked closed were hidden in one reversible step; nothing was deleted, a tested undo exists, and their pages were reported returning "not found". TWO MEN AND A TRUCK and Southbay Moving were given the moving labor tag from their own labor-only pages, so moving labor and Lathrop daycare now reach three checked providers. Now 1,932 public records across all cities, 1,093 in the four-city directory and 973 dated checks. All 547 new pages were reported opening with the right name and link, and the right phone for the 515 that publish one. Data only, no app or schema change. [Sources, scope and limits](research/new-business-additions-2026-12-25.md).

## December 24 evening — Google reviews link on business pages LIVE

PR 38 (f83124d), confirmed by build-info. Every business page now has a "See reviews on Google" link under MoHoLocal's own reviews. It opens a Google Maps search for the business name and address, or name and city when no address is listed, and asks visitors to check the match. Read back live on the Liquid Solutions page. No Google ratings, review text, photos or API calls are used, and no database change was made. 295 tests, typecheck and the Cloudflare build reported passing.

## December 24 evening — 198 more local businesses, 333 in total LIVE

Five more add-only batches followed the 135 below: 44, 40, 43, 45, then 26. No earlier listing was hidden. Separately, 16 older public listings with no recorded source were confirmed on the operators' own pages and now carry a branch link and dated check; they are not counted as additions. Now 1,730 public records across all cities, 891 in the four-city directory and 759 dated checks. TV mounting now has at least three checked providers in all four cities; moving labor in every city and daycare in Lathrop are still below three. All 333 pages were reported opening with the right name and link, and the right phone for the 322 that publish one. Data only, no app or schema change. [Sources, scope and limits](research/new-business-additions-2026-12-25.md).

## December 24 evening — city service pages and clearer Google titles LIVE

PR 29 (7e9713f), confirmed by build-info. Each city and service now has its own page, such as `/tracy/plumbing`, which was read back live with 12 providers. A page is offered to Google and added to the sitemap only with three or more checked providers; 89 qualified at release. Old addresses such as `/tracy/plumbers` redirect, listing, category and event pages have clearer titles, and hidden listings show a helpful "not found" page. All 125 city pages in the live sitemap were reported loading without errors. 293 tests, TypeScript and the OpenNext build reported passing; no database change. No ranking or click result is claimed. Next: compare Search Console around January 21, 2027. [Scope and limits](marketing/local-service-pages-2026-12-24.md).

## December 24 evening — 135 new local businesses LIVE

Executed December 25 UTC in five add-only batches, plus one correction of three ZIP codes on the new listings. No earlier listing was changed or hidden. Each came from the business's own page and was compared with every existing record, including hidden and archived ones. Now 1,532 public records across all cities, 693 in the four-city directory and 545 dated checks. All 135 pages were reported opening with the right phone and link. Data only, no app or schema change. More are being researched, mostly Tracy. [Sources, scope and limits](research/new-business-additions-2026-12-25.md).

## December 24 evening — archive step and batches 22 to 25 accepted

Executed December 25 UTC. With the founder's approval, 616 already hidden records moved to an archived status; no public page changed and nothing was deleted. 64 public listings were corrected from operator pages, and 2 were hidden: one unsupported, one duplicate. Now 1,397 public records across all cities, 558 in the four-city directory and 410 dated checks. About 130 public listings still have no recorded source. Data only, no app or schema change. Next: add real businesses, Lathrop and Manteca first. [Sources, scope and limits](research/batch-listing-recovery-2026-12-25-batches22-25.md).

## December 24 — recovery batch 21 accepted

Four held listings corrected and restored from operator pages: Sutter Urgent Care and River Islands Technology Academy (Lathrop), San Joaquin Delta College South Campus (Mountain House, moved from Tracy) and ServiceMaster Restoration by Prasad (based in Escalon, serves Manteca and Tracy). Now 560 public, 529 held, 346 dated checks. Data only, no app or schema change. A step to archive 616 unsupported rows is prepared and waits for the founder; it has not been run. [Sources, scope and limits](research/batch-listing-recovery-2026-12-24-batch21.md).

## December 24 — search suggestions, account messages and local openings LIVE

PR 19 (d7ac925), confirmed by build-info. An empty directory search suggests the likely word. Sign-up and password reset explain the email limit in plain words; that message was not triggered live. The local openings section is back with six places checked on official pages December 24: Wingstop, Domino's, Sprouts, Sam's Club, Cold Stone and Jersey Mike's. ARCO stays hidden because its source could not be opened, and an unsupported opening date for Jersey Mike's was removed. Each place now hides 31 days after its own check, and Administration lists places a week before that; the admin notice was not viewed live. Activity reads get one more kind of retry and clearer failure logs, but the November 24 cause stays unknown. 281 tests, TypeScript and the OpenNext build reported passing; no database or sign-in setting change.

## December 24 — admin queue reviewed and on-page decision form LIVE

Two out-of-area business submissions and ten pending listings (spam or out of area) were rejected with a saved reason; none were deleted. No submissions, claims, photos, pet reports or community items are waiting. PR 16 (04721c1) replaces the browser pop-ups for listing decisions with a form on the admin and city audit pages. It uses the same database function and rules, keeps the typed note if a save fails, and changes no schema. 274 tests, TypeScript and the build reported passing; build-info shows 04721c1.

## December 24 — manual events and openings check LIVE

12 source-checked events added: Mountain House 4, Tracy 3, Manteca 3, Lathrop 2. All 14 already listed were rechecked on organizer pages, with no changes. The public events page lists 26 upcoming. The local openings section stays hidden and open. The founder chose checks on request over a Tuesday/Friday schedule. Data only, no app change. [Scope and limits](REFRESH_LOG.md).

## December 24 — business logos, launch fixes and docs reconciliation LIVE

**Logos.** PR 11 (f8d92db) added a "Business logo" choice to the owner and admin photo forms, with the same private staging, permission evidence and saved review as photos. PR 13 (9e2ba14) keeps the file button usable at all times, checks a pasted listing address automatically and says what is missing before saving. 270 tests reported passing for each. The Liquid Solutions Inc page was read back with its logo at the top and all six gallery photos.

**Launch check.** Browsing passed: 637 sitemap pages and about 900 other links, none broken, and 31 pages at phone width without errors. PR 14 (2f64065) then fixed the dead "Forgot password?" link, unrelated Ask MoHo answers, leftover Brentwood choices, a public author name that could show part of a member's email address, and the missing page-not-found page. It also added basic security headers. 274 tests, TypeScript and the OpenNext build reported passing; no database change. Read back live: build-info shows 2f64065, the reset form loads, the privacy page names Facebook sign-in, and "dentist in Tracy" returns two dental offices plus one animal hospital whose listing mentions dentistry.

**Accounts.** Sign-up emails arrive: most email sign-ups since July were confirmed from the emailed link. Not proven: a real reset email end to end, a fresh Facebook sign-in, and a claim or photo sent by a real owner. Account emails still use Supabase's default sender with a very low hourly limit for the whole site.

**Listing recovery** closed after batch 20: 72 public listings in the four cities have no phone or website, and 533 records stay held and hidden, not deleted. The 555 regional count was read at batch 19; one approved submission has been published since and the count was not re-read.

**Docs.** Current ownership, release steps and status corrected here and in OPERATIONS.md, README.md and PLAYBOOK.md; March 2026 architecture and playbook documents marked as history. FB unpublished; photo tasks open; pet reporting live.

## December24 — recovery follow-up LIVE accepted

8additional existing-ID restorations and9canonical corrections/checks;17datedchecks/privateaudits. Cumulative15restored/14corrected, regional510; originalreviewIDs retained. Exact-ID transaction guards passed disposablePG; anonymous17recordreadback and all17productiondetailphones/Newest/Activity accepted. Kaiser identity and both later auto-shop conflicts resolved; CaliberLathropcustomercoverage explicitshoponly.41additional image flagsheld, assetsretained. [Sources, identity decisions and acceptance](research/individual-listing-recovery-2026-12-24-followup.md). Data-only/noappbuild. Claude read-only research/Codex singlewriter; overallrecoveryOPEN, FBunpublished/photosOPEN.

## December 24 — first individual recovery increment LIVE accepted

7restored existingIDs,5canonical corrections/checks,2individually confirmed contactless duplicate placeholders held for review.12dated checks/14private before-after audits; original review IDs/relationships retained;45unqualified legacy image flags held without asset deletion. Exact-ID rollback guards passed disposablePG; anonymousHTTP20012business/12checks/contacts/scopes/tags and production7detail contacts/Newest/Activity accepted. Regional inventory502; no new business IDs, schema/app changes/build. [Evidence and primary sources](research/individual-listing-recovery-2026-12-24.md). Claude source research read-only; Codex sole writer. Overall recovery OPEN: further independent identity/contact checks and duplicate resolution, Kaiser exact facility held. FBUNPUBLISHED/photosOPEN.

## December 23 — directory coverage lookup limit fixed, LIVE accepted

Measured in production: the businesses request accepted 500 listing IDs and returned HTTP400 at 650, because every covered listing ID joins one request URL. The all-city directory, Activity and sitemap sent 185. Lookup now fetches only covered listings based outside the selected cities, since the city match already includes the rest: 185 to 85 all-city; Mountain House 109 to 100, Tracy 144 to 98, Lathrop 121 to 104, Manteca 128 to 100. Live before/after comparison returned identical ordered listing IDs for all five scopes (1100/162/459/338/458). 249 tests, TypeScript and OpenNext build PASS. No database or data change. Production accepted at source 819ecdb: directory 1100 all-city and 459 Tracy, sitemap 1100 business pages, all five Activity views loaded.

This did NOT cause the earlier intermittent Activity failure, whose cause stays OPEN; 20 of 20 production Activity loads passed December 23. Follow-up trigger: move the lookup into a database function before any single scope reaches 350 outside listings. Service and search filters add their own IDs to the same URL.

## December 23 — saved daily interaction totals LIVE accepted

Private daily totals keep directory views and call/website/text taps beyond the up-to-7-day log window. Stored fields: Pacific day, business ID, selected city context, event type, count. No visitor, account, IP, browser or search fields. Admin panel shows 7 and 30 days by city, event and listing. Tests, founder signed-in browsing and DNT/GPC visitors excluded. 248 tests, TypeScript and OpenNext build PASS; panel checked in a 390px local browser with synthetic data. No backfill of earlier logs.

Coordination: built and released by the Claude session of December 23. Codex: do not rebuild it or rerun the migration.

Release gate, in order: (1) DONE December 23, founder-directed: supabase/migrations/20261224060000_directory_interaction_daily_counts.sql applied to production through the SQL Editor; (2) commit and push to main; (3) production acceptance: a measurement=test event leaves totals unchanged, a non-test event adds one, anonymous summary read is denied, admin panel loads. All steps DONE December 23. Source f2c7714 confirmed by public build-info. Production: test event HTTP204 with zero saved rows; invalid event 400; one non-test QA view saved and shown in the admin panel; privacy text live; anonymous and signed-in table reads and anonymous summary execution denied by privilege check. That single QA view (Liquid Solutions) was removed December 23 at founder request; no QA interactions remain in the totals.

Known limit: the web Worker holds only the public key, so anonymous callers can execute the narrow increment function directly. They cannot read totals. Approved listings only, and a cap of 5000 per listing/city/event/day bounds inflation. Do not present totals to sponsors as verified leads.

## December 23 — interaction measurement and two providers LIVE accepted

Added detail views and directory/detail call, website and SMS click signals to existing private Worker logs; strict minimal payload, founder skip, DNT/GPC, test exclusion and privacy copy.245tests/TypeScript/OpenNext/local390px view+websiteclick test=true HTTP204 PASS. Native300b4fea success17:59:16PST; public source4d65cd8 exact, production390px accepted, four synthetic test=true eventsHTTP204/logged and non-test filter excludes all4. Cross-origin403/privatefields400/fakeinquiry400 accepted. Rolling logs are not a persistent dashboard, unique residents or inquiries. Zero optional outcome reports last30days does not establish zero actual inquiries. [Measurement evidence](research/directory-measurement-2026-12-23.md).

Published CR Painting garage coating and Care Cura nonmedical home care, each explicitly all4cities;2checks/private audits and exact anonymousHTTP200 readback. Production4cityDirectoryNewest/Activity and both detailcontacts accepted. [Sources and holds](research/providers-2026-12-23.md). Prior authorized Kyle reply SENT December23 17:47PST with optional rights-owned photo instructions; business interest, not resident inquiry. No further outreach. FB UNPUBLISHED; photos OPEN; pet reporting LIVE.

## December 23 — approved existing Liquid Solutions submission LIVE

Founder-approved existing pending submission resolved, one newHomeServiceslisting basedModesto and explicitly serving all4cities. Publiccontact/weekdayhours/services corroborated on operator pages; company-reported license distinguished from current independent credential verification. Originalpayload/privatehistory retained; noownershipaccessgrant orduplicate.1check/privateaudit;anonymousHTTP200 and production4cityNewest/Activity/detail accepted. [Evidence](research/liquid-solutions-approval-2026-12-23.md). Follow-up: founder-authorized reply SENT December23 17:47PST; optional owned-photo instructions, no photo approval implied. Data-only,noappbuild. FBUNPUBLISHED/photosOPEN.


## December 16 — compact mobile directory LIVE accepted

Native moho-web build03ecf3f0 completed success09:04:28UTC/01:04:28PST; public source969af02293bf353ea006c670660ce1cdfa7eeb31 exact. Production390px compact filters, four-city sampled results/nooverflow, Lathropfirstcard600px, MHNewesttitle706px, Mantecamoving contact/evidence/exactreturn and Tracyemptyrecovery/1280pxdesktop accepted.243tests/TypeScript/OpenNext/local checks PASS. [Release evidence](ux/compact-directory-release-2026-12-16.md). No provider/data/photo changes; no physicalphone or conversion claim. Stop this accepted UI batch; next verified provider depth/legacy accuracy/currentevents and attributableActivityfailure evidence. FBUNPUBLISHED/photosOPEN;petLIVE.


## December 16 — compact mobile directory IN RELEASE

Implemented expandable city/category/sort filters, earlier mobile results, category-icon fallback, compact evidence with full coverage/source scope and side-by-side directory contacts. Safe sharing moved after results; exact filters/return and default detail actions retained.243regressions/TypeScript/OpenNext/local browser PASS; Lathrop390px firstcard600px, MHNewesttitle706px,44px+contacts,nooverflow; Mantecamoving return/empty recovery and Tracysort/desktop accepted. Native deployment/production acceptance pending. [Evidence](ux/compact-directory-release-2026-12-16.md). No provider/data/imagery imports. FBUNPUBLISHED/photosOPEN;ActivityhistoricalcauseOPEN.


## December 15 — competitor directory UI audit completed

Live read-only review: AapliMarathi,DowntownTracy,LathropSMART,MantecaChamber,TracyChamber,Yelp plusMoHoLocal; selected search/filter/detail interactions and390×844browser viewport, not physicalphone. [Evidence and prioritized UI acceptance](ux/competitor-ui-audit-2026-12-15.md). Next bounded UI proposal: compact mobile filter header/earlier first result and scannable optional-image cards, preserve exactcoverage/checkscope/contact/return. Existing shortcuts/correction/share features not reopened. Noapp/data/deploymentchanges or superiority/conversion claim. FBUNPUBLISHED/photosOPEN.


## December 15 late — piano moving / tree-service additions LIVE

Published2individually checked businesses: AllStarMovers piano-moving coverage explicitly all4cities; Turf-N-Tree onlyTracy/Manteca per operator pages, not broader third-party coverage.2checks/private audits, freshprimaryHTTP200, exactanonymous2business/2check readback and production4cityNewest/Activity/detailcontacts accepted. No credential/availability/quality guarantee or photos copied. [Sources, scope and acceptance](research/late-services-2026-12-15.md).

Additional selected Lathrop/regional FB sitter searches and replies: pet-laundry acceptance/collection scope,4w replies(originaldateunestablished), provider promotions separated from demand. Linked high-school-student offer held age/consent unresolved; no personalcontacts/photos imported. Activity24h exact failure search noevents; field-specific negative not accepted because controlalsoempty, broad /activity search returns requests. Fourcityloads pass; historicalcauseOPEN. No appchange/build. FBUNPUBLISHED;photosOPEN;petLIVE. Not fullTuesday09:00refresh completion.


## December 15 night — Lathrop/Manteca needs and two scoped additions LIVE

Selected public Lathrop plumbing discussion/replies (displayed1day) and historical Manteca mosquito thread/replies(17weeks) reviewed; no demand ranking, contacts/photos imported, outreach or FB publication. Independently published Tracy-only1stClassPlumbing plus county mosquito district resource serving all4cities. Two records/checks/private audits; exact anonymousHTTP200 readback and production four-city Activity/Newest plus both contacts accepted. Routine residential adulticide spraying not promised. DynamicFlow held inaccessible; no inferred coverage. [Sources, limits and acceptance](research/lathrop-manteca-needs-2026-12-15.md).

Activity investigation now includes existing Cloudflare Worker logs:7network errors in displayed last1h; inspected /ask prefetch is not Activity. Exact Activity failure/retry phrase searches over displayed24h return noevents; current4cityfeeds pass. Historical rootcause remainsOPEN, no speculativeappchange/build. Next: attributable failed Activity invocation and underserved provider depth/legacy audits. FBUNPUBLISHED;photosOPEN/satellite retained;petLIVE. Not a fullTuesday09:00refresh completion.


## December 15 evening — legacy audit / home-care coverage LIVE and FB follow-up

Published2website-checkednonmedicalhomecareprovidersAEA/Legacy, each explicitlyall4cities. Corrected2legacycentercontacts(CodeNinjasTracy,SylvanManteca); put2unsupportedLathropbranchrecordsintoreversiblependingreview, no closureclaim.6privateaudits/4publicchecks; anonymousHTTP2004publicbusiness/4checks and2heldrecordsnotexposed. All4cityDirectoryNewest/Activitynewproviders and4detailcontactlinks accepted. Data-only,noappbuild. [Sources/scope/acceptance](research/evening-audit-2026-12-15.md).

Activitybounded24hlogreview finds401/406responsesbutnoattributableActivityfailure/rootcause; current4cityfeedspass. KeepOPEN, requirefailedrequeststage/status/Workertrace. FBactualread-onlyMH/Tracyselectedposts/replies: exactjobscope/customerexperience/contactfragmentation; openedreplies1y, historicalTracypostrevisitnotnewdemand. [Aggregatefindings](research/fb-resident-needs-2026-12-15-evening.md). Queuedate-boundedLathrop/Mantecaresearch andprimaryservicecapabilities; no privateimports/photos/outreach. FBUNPUBLISHED;photosOPEN;petLIVE. Nofullscheduled09:00refreshcompletionclaim.



## December 15 — moving and assembly discovery LIVE accepted

Native moho-web build2d1ba9f7-836c-4a7c-a139-45adc13e112e succeeded09:53:54UTC; public source00b6d5277fa50d61c68b97aa6ee2cc357844bb20 exact.4production mobile390px representative city/service shortlists show expected exact providers, correct titles and nooverflow. MantecaMovers0 honestempty/recovery accepted, laborproviderexcluded; Mantecalabor detail/contact/returnpreservesservice accepted.242tests/TypeScript/OpenNextPASS. No new editorialrecords/checkdates/availabilityclaims. [Acceptance](research/moving-assembly-discovery-2026-12-15.md). Next: exact primary-source mobilemechanic/roadside/MHroof coverage, legacyaccuracy and actualActivityfailureevidence; stop this accepted discovery batch. FBUNPUBLISHED/photosOPEN/petLIVE. Not fullTuesday09:00refresh.


## December 15 — moving and assembly discovery IN RELEASE

Implement4exact shortcuts: Movers(moving), Moving labor only(moving labor), TV mounting, Furniture assembly. Existing checked inventory only, no data changes or new listing counts. Generic assembly not relabeled furniture assembly. Added narrow aliases and transport/labor scope guidance.242regressions,TypeScript,OpenNext PASS; local representative4city mobile390px exact providers/title/canonical/nooverflow PASS. Production acceptance pending. No claim Manteca mover empty-state passed yet; local navigation observed but final empty result not captured. [Release evidence](research/moving-assembly-discovery-2026-12-15.md). FBUNPUBLISHED; photosOPEN. Keep accuracy/Activity priorities; no marketplace drift.


## December 15 — Craigslist four-city gap comparison

Reviewed current Stockton-region services searches for all4city keywords, not every ad/provider. [Evidence and checked inventory matrix](research/craigslist-comparison-2026-12-15.md). Moving,TV/furniture assembly andEV installation already have checked supply but no dedicated shortcuts. Exact-tag gaps: general mobile mechanic/errands/seniorcare all4; roofrepairMH. Zero tags do not prove total inventory absence. Ads are research leads, not verified providers/demand; repeated ads/$1/mixed-city results cannot establish unique supply or availability.

Next bounded discovery batch: moving/labor-only andTV/furniture routes backed by exact checked tags, then qualify mobile mechanic/roadside/MHroof providers. Keep current accuracy/Activity work primary; no marketplace/rebuild drift. No imports/photos/outreach/publication/app changes. FBUNPUBLISHED; photo tasksOPEN; pet reportingLIVE.


## December 15 — accuracy correction / restoration coverage LIVE; Activity investigation

Corrected KumonLathrop official phone/address/exactcenterURL, preserving original approval/creation with private before/after audit. Published2 distinct restoration providers, SERVPROofTracy and TDIUSA, each explicitly naming all4cities; checked contacts/services/coverage, no credential/availability/quality guarantees or imagery reuse.3checks/3privateaudits, database read-back and public details accepted. All4city Directory/Newest and Activity show the additions; LathropActivity shows Kumon as website check, not opening. Data-only, no app build.

Activity current4city feeds PASS; bounded Supabase endpoint log aggregates show no5xx in inspected08:00–09:42UTC window, but cannot attribute every request or historical cause. Wrangler tail returned no confirmed attachment/evidence and stopped. Root cause OPEN, no speculative code fix. Next: actual failed request stage/status/code correlation; remaining legacy contact audits and underserved direct-contact service supply. [Evidence](research/accuracy-activity-coverage-2026-12-15.md). Local anonymous read-back credential follow-up remains open; public browser read-back passed. FBUNPUBLISHED; photosOPEN/satellite retained; pet reportingLIVE. Not completion of Tuesday09:00 refresh.


## December 15 — individual babysitter/nanny offers LIVE

Founder approved individual providers; company registration is not a listing prerequisite. Published3 self-published offers: LorenaH babysitting explicitly Lathrop/Tracy/Manteca; JasminB babysitting+nanny MountainHouse/Tracy; FatimaR nanny Manteca. Exact source/coverage/service checks, no claimed screening/identity/availability verification. Contact through Sitter.com; account/fees may apply, message flow not tested. No photos, child data, home addresses, fabricated phone, outreach or FB publication.

Production city/service/Newest and all-city Activity show the additions; Lorena detail/source/return accepted.3 private audits and exact database read-back pass. Standalone local anonymous REST401 remains a credential-configuration follow-up, not a public browser failure. No app code/build. More direct-contact/corroborated care supply remains OPEN; hold conflicting LittleElm/Lathrop profile. Next focused UI fix: generic Office location label for city-only individual providers. [Evidence](research/individual-care-offers-2026-12-15.md). Photo tasksOPEN/satellite retained; pet reportingLIVE. Tuesday09:00 refresh not marked complete.


## December 15 — babysitting, nanny and daycare discovery

Added separate Babysitters / Nanny care / Daycare service shortcuts and exact search aliases, using existing Education storage/category. Public group Child & family care; city/service filters and SEO stay distinct. Contextual parent referral/facility links, honest website-check scope and same-city daycare alternative. No sitter/daycare/pet-care conflation or screening/availability promises. [Sources and acceptance](research/childcare-discovery-2026-12-15.md).

Published4facility-based daycare providers: HappyFeetMH, TracyKinderCare, JungleJunctionLathrop, KidsAcademyManteca. Each checked only for its own setting/city, not mobile travel.4scoped checks/private audits; anonymousHTTP2004businesses/4checks exact contacts/areas match. No personal/minor profiles, child photos or FB imports. Actual in-home babysitter/nanny supply remains OPEN; zero qualified such additions, personal ads/recruiting leads held rather than fabricated.

All241 regressions, TypeScript, OpenNext and local four-city daycare/empty-sitter separation/mobile390px44px action checks PASS; native production accepted: buildaa9141cc succeeded, public source25e9cc2d66a8d90798eb93aa486eb6838165c1e4 matches; live four-city daycare/separate empty babysitter+nanny/mobile recovery checks PASS. Next: primary-backed babysitter/nanny coverage and legacy childcare accuracy audit. Sitter/nanny supply remains OPEN despite the completed discovery release. FB unpublished; photosOPEN/satellite retained; pet reportingLIVE; payment gatesOPEN. No full scheduled refresh completion claim.


## December 15 early — Google local follow-up and event metadata

Current Search Console confirms all four city pages indexed and sitemap Success/lastreadDec13. Manteca selfcanonical smartphone crawlDec14 observed; MH/Tracy prior crawl dates and URL-level sitemap-discovery processing warnings tracked separately. Current indexing reportDec10 predates latest release. Detailed performance/query evidence private; no traffic geography, booking or ranking attribution inferred. [Evidence and implementation](marketing/google-local-update-2026-12-15.md).

Fixed generic event detail SEO: actual event/city titles, Pacific date/venue descriptions, canonical/OG URL, archived-event wording, nonlocal noindex boundary and shared approved-record read. All239 tests, TypeScript, OpenNext and four-city local normal-browser metadata/archive checks PASS; native production accepted: buildd3b375bf succeeded and public source29258a60c52d53efcb050756301d86a33990b8d5 verified; sampled four-city metadata/archive checks PASS.

Published2Tracyevents: EnglishConversationDec18 and Adult/TeenYogaDec19; exact primary occurrence/venue/times, guarded dedupe and anonymousHTTP2002records match. Grasso/ValleyPro deduplicated, inaccessibleAllState lead HELD; no new providers claimed. Four near-term city events source-rechecked:3unchanged,1Lathrop correction with dated full-place/waitlist notice, required registration and current source; private history/publicHTTP200/UI accepted. Next: representative submitted local nonindexed URL evidence and primary-source provider gaps. FB unpublished; photo tasks OPEN/satellite retained; pet reporting LIVE; merchant/terms/payment gates OPEN. Pre9AM increment does not mark scheduled Tuesday refresh complete.


## December 11 afternoon — checked service coverage markup, sponsorship preflight and 2 providers / 4 events

Published The Pool Table Pros (billiard-table services, not swimming pools) and Ultimate Pools by Fetter (construction/design, not routine cleaning), each explicitly covering all four cities. Four exact 2027 events: MH JuniorRangersJan6, TracyPomPomJan6, MantecaClassicMovieJan9, LathropAMC8Session2Jan26. Two checks/private audits, anonymous2business/2checks/4events HTTP200 and exact fields/coverage/dates match. [Sources and acceptance](research/local-afternoon-batch-2026-12-11.md). No new sitters/walkers, bulk seeds, ratings or image reuse.

SEO implementation adds exact checked four-city areaServed and omits fictitious empty addresses; office location never establishes travel. Sponsorship preflight rejects future conflicting windows, duplicate IDs and invalid configs in release:check. Empty config, no paid delivery or revenue. Merchant collection/refund path, final terms and genuine buyer/payment remain OPEN. All237 regressions, TypeScript, OpenNext and local normal-browser schema/empty-ad checks PASS; native production accepted: build5b9e5fc3 success and exact public source451ebdfd7809bcb919fcbc31a6f4987aa595b61b; production exact-area/address/canonical/enquiry/empty-ad checks pass. Google recrawl/ranking and Activity root cause remain OPEN; avoid repeated unchanged Search Console polling.

Next: continue primary-source underserved providers and nearer-term local events, especially Lathrop/Manteca sitting/walking. Facebook unpublished; photos OPEN with labeled satellite retained; pet reporting LIVE. No outreach, new accounts/access or payments. No full scheduled refresh completion claim.


## December 11 follow-through — local SEO release accepted; 2 more providers / 4 events LIVE

Native build c9763b76 succeeded; public source 4dfcc0845aacf1c6af33721e0f4eab3e5d401fbe confirmed. Eleven production SEO route cases, empty sponsorship API, four-city organic Newest/Activity and all six newly published detail pages accepted. Previous release: 233 regressions, TypeScript and OpenNext passed. Google recrawl/rankings OPEN; Activity root cause remains unknown despite successful current samples.

Published HandsOnPanda with explicit all-four-city service coverage and Yearn 2 Learn Academy as Lathrop-center only. Four exact 2027 occurrences: MH Family Story Time Jan5, Tracy Makerspace Jan5, Manteca Teen Craft Lab Jan6, Lathrop AMC8 Session1 Jan26. Two actual checks/private audits, anonymous2business/2checks/4events HTTP200 with exact fields/date/coverage match. [Full evidence and sources](research/local-third-batch-2026-12-11.md). iThinkPet/209Handyman deduplicated; no new sitter/walker count or source-photo reuse. Data-only additions, no new build required.

Sponsorship enquiry and inactive disclosure/eligibility/expiry controls deployed. Sales/fulfillment kit prepared; NOT ready to collect money until established merchant collection/refund path, final commercial terms and genuine buyer/payment evidence. No fake sponsor, public purchase link, revenue, outreach, new account or access. Next priorities: merchant-dependent sales completion when a secure established path is available; primary-source provider gaps, particularly Lathrop/Manteca sitters/walkers; source-confirmed nearer-term events and stale records. Stop repeated no-change SEO checks until recrawl evidence. FB unpublished; photo tasks OPEN with labeled satellite retained; pet reporting LIVE. No full scheduled refresh completion claim.


## December 11 — local Google SEO, sponsorship delivery preparation and 3 providers / 4 events

Current Search Console evidence confirms real Google clicks including local-intent queries; detailed metrics private. Sitemap Success/lastreadDec10; indexing snapshotDec6 includes historical URLs, not all exclusions are defects. [Local SEO evidence and changes](marketing/google-local-focus-2026-12-11.md): align business/city/category indexing with4cities or explicit checked local coverage, retain qualified outside-city providers, selfcanonicals on categories, retire2SanJosecampaigns. Google recrawl/ranking outcome OPEN.

[Sales/fulfillment kit](marketing/sponsorship-sales-kit-2026-12-11.md) and inactive text-only Sponsored slot/API prepared: approved public business, exact checked city/service, actual payment/editorial flags, server-clock expiry, no-store and failclosed conflicts. Empty config, no fake sponsors/revenue, organic results intact. Not yet ready to accept money: merchant setup/confirmed payment integration, final commercial terms and genuine buyer acceptance OPEN. No new account/access or outreach.

Published3providers: GarciaIrrigation and GShop home/business tint cover all4; ProfessionalAutoStereo Manteca is shop-only.4dated2027events: MH KidLibrarianJan4,TracyTeenHabitsJan4,LathropStorytimeJan5,MantecaToddlerJan7. Anonymous3business/3checks/4event readback plus four-city Newest/Activity and all7details accepted. Initial MHActivityerror recovered after one refresh; root cause unknown. [Sources and acceptance](research/local-second-batch-2026-12-11.md). Added bounded transient retry and safe stage/status/code logs; permissions/query/rate-limit/SQLerrors still fail visibly. Final233tests, TypeScript, OpenNext and localSEO/recovery/empty-ad checks pass; native production acceptance pending. FB unpublished; photo tasks OPEN, satellite retained; pet reporting LIVE. No full scheduled refresh completion claim.


## December 11 — 4 new providers + 4 events LIVE; revenue work elevated

Published PerFix appliance repair, On-Site Mobile RV Repair, Mountain House Tool Rental and MD Home Services after individual primary-source and duplicate checks. First three explicitly cover all four cities; MD only Mountain House/Tracy. Four events: Tracy Tech Teardown Dec15, Mountain House Stay & Play Dec17, Manteca Toddler Storytime Dec17, Lathrop LEGO Club Jan2,2027. No recurrence guessed. Four actual checks/private publication audits. AnonymousAPI 4businesses/4checks/4events HTTP200 and exact fields match; production four-city Newest/Activity plus all8detail/contact/source links accepted. Data-only, no build/deployment.

Sampa held for phone-link/location conflicts; Reynolds deduplicated; inaccessible/secondary-only sitters remain held. No new sitters/walkers claimed. Activity: all24 underlying anonymous query samples and four mixed production feeds passed, fresh entries visible; intermittent root cause still OPEN, no speculative fix. [Sources, exact coverage, held decisions and acceptance](research/coverage-revenue-2026-12-11.md).

Founder revenue direction now P1: [concrete internal first-offer/readiness plan](marketing/first-revenue-offer-2026-12-11.md). Proposed $29 one-time/30-day city-service sponsorship, explicitly labeled and separate from verification; not a public price or activated product. No checkout integration found; last30days optional outcome aggregate has no recorded rows, not evidence of zero visitors. Next implementation: honest opt-in business-interest flow, then placement/measurement and willingness-to-pay validation before billing. No promised leads, fabricated prospects or revenue. Continue coverage in batches; avoid returning to low-value refinement loops. FB unpublished; photo tasks OPEN, satellite retained; pet reporting LIVE. No outreach or access expansion. Full scheduled refresh not marked complete by this increment. Revenue implementation: /for-business enquiry page, header/footer/sitemap integration prepared; free listing/claim paths retained. No automatic sends, paid price or billing. All222 regressions, TypeScript, isolated OpenNext rerun and local390px/48px contact/navigation checks pass; native production accepted: build254b121d success, public source dc27bc441a4e6c1f0c9920750c6e5fa89b6acfe4, live /for-business header/footer/canonical,390px no overflow/48px enquiry action and full sitemap sampled entries confirmed. Enquiries use a user-sent email draft; no automatic send, received lead, payment or Google indexing claim.


## December 11 follow-up — West High contact corrected LIVE

West High School Tracy had an incorrect phone, street address and old website. Corrected against its [official contact page](https://westhigh.tracy.k12.ca.us/about-us/contact-us): (209) 830-3370, 1775 W. Lowell Avenue, Tracy. One guarded correction, one actual listing check and one private before/after audit; original creation and approval timestamps retained. Production browser confirmed phone/tel link, address, official URL and first position in Tracy listing-check Activity. This is a correction, not a new business or opening.

Activity investigation remains OPEN: direct non-browser probes returned HTTP403 for four city feeds and detail, whereas normal browser loaded corrected detail and Tracy feed with no captured warning/error. These are distinct observations, not a diagnosed root cause. Code review identifies all-or-nothing multiquery error handling; no speculative app change, build or deployment. Private probe evidence: .private-refresh/2026-12-11-west-activity-readback.json. Existing legacy photos were not rights-verified by this contact correction.

Next: individually verify East Union/Sierra contacts and ambiguous River Islands record; obtain actual failing Activity request/server evidence before changing loading behavior; continue source-qualified provider/event additions across all four cities, especially Lathrop/Manteca sitters/walkers. No new providers/events added in this follow-up. FB remains unpublished, photo tasks OPEN with labeled satellite retained, pet reporting LIVE. No messages, imports, permission requests or access expansion. This increment does not close the full scheduled refresh.


## December 11 morning — four legacy school contacts corrected LIVE

Corrected phones/addresses/websites and scoped descriptions for MantecaUnified,TracyUnified,LathropHigh,MossdaleElementary against current officialsources. Mossdale phone/fax conflict resolved using current schooldirectory and corroborating sources. Originalapproval/creation preserved;4actualwebsitechecks/privatebeforeafteraudits, no newlistings. AnonymousHTTP2004/4 and productiondetail/tellinks, LathropEducationdiscovery/applicableActivity accepted. Feedlabels corrections WEBSITE CHECKED, not newopenings.

Four explicit555placeholderrecords already pending/unpublished; zeroapprovedmatches, so no removal claimed. Otherpatternedrecords need individualaudit, not blanketdeletion. TodayManteca11AMcraft/Tracy7PMconcert sources unchanged; no newevent/checkfeedfabrication. All4cityActivityloads passedthissample; intermittentissue remains OPEN. [Evidence and precise scope](research/school-contact-audit-2026-12-11.md).

NextP1: broaderlegacycontactaudit with reversiblecorrections/holds; Activityfailurelogs/rootcause; then sourcequalifiedcoveragegaps. FBunpublished; phototasksOPEN(satelliteretained), existinglegacyphotorightsnotvalidated; petreportingLIVE. Dataonly, no appbuild/deployment. SeparatefullFriday9AMrefresh not markedcomplete by thisincrement.


## December 10 night — second large batch COMPLETE / LIVE

Added8providers: RachelAnn limited Manteca pet-care contact; MountainHouseSuzukiStrings; EnPointe; D2M; HollyRochelle; SONdance; AcademyofPerformingArts; TracyJanitorial. Studio offerings explicitly distinguished from travel; Janitorial covers commercial buildings all4cities. RachelAnn has no verified travel area and is excluded from city-verified walker shortlist. Added8events:3GrandTheatreperformances,2MHlibraryprograms,3Mantecalibraryprograms. Lathropholidayleads HELD for primary year/time gaps, not counted.

AnonymousHTTP2008businesses/8checks/8events; applicable4cityNewest/Activity, allproviderdetails,8eventdetails/source links and3cityEvents/Activity accepted. MHActivity firstloadfailed, one refresh recovered; reliabilityissue OPEN, notfixed. Dataonly, no build/deployment. [Full sources, scope, IDs, holds and acceptance](research/night-batch-2026-12-10.md).

NEXT P1: audit patterned legacy education contacts/explicit555placeholders discovered duringdeduplication, with reversible scoped corrections/quarantine; do not prioritize raw listingcount over integrity. P1Activityfailure followup; then primary Lathrop/Manteca sitter/walker travel evidence, culturaldiscovery and fullerrecentchecks route. FB unpublished; photo tasks OPEN, satellite retained; petreporting LIVE. Earlierbatches separate, notcountedagain.


## December 10 — large batch COMPLETE / LIVE: 8 providers + 8 events

Published8distinct website-checked providers: Westland, Scoopy Co, AKU/All Keyed Up, The Lock Doctors, Adams Pool Solutions, Schoolings Lock & Key, Kitty Key and Grasso. Applicable checked city coverage MH6/Tracy7/Lathrop8/Manteca8; overlapping providers, not29businesses. Services scoped to actual source evidence, no new sitter/walker claimed. Published8exact events: MH puppetshow/snowflakecraft/meditation; Tracy stringart/homeschoolmeetup/booksale; LathropDec29storytime; MantecaReindeerGames. Source discrepancies and unknowns retained.

Individual duplicate guards and private business history, anonymousHTTP2008businesses/8checks/8events and production applicable DirectoryNewest/Activity, all detail contacts/source links and Events accepted. Data only, no app build/deployment. Discover six-card preview is limited: queue clearer full recent-checks route; not all8asserted there. [Full evidence, IDs and holds](research/large-batch-2026-12-10.md).

Priority sitter/walker gap OPEN: WalkItOut mirror shows2021posts, primaryFacebook inaccessible; not published. Existing AmericanKeyTech/DelSol excluded as duplicates; unreadable Sampa/C&S/Memos held. Next: materially new petcoverage, broader category mix, non-library organizers and full-check discovery affordance. FB unpublished; photo tasks OPEN, satellite retained; petreporting LIVE. Earlier Dec10 batches separate, not counted again.


## December 10 evening — four-city pet-related service and events LIVE

Published one distinct website-checked provider, Loomis Pet Waste Management, explicitly serving all four cities for pet-waste cleanup; no sitting/walking claim. Published four exact events: MH Antarctica book club Dec21; Tracy Family Game Day Dec17; Lathrop Preschool Storytime Dec22; Manteca teen Magic the Gathering Dec22. Contacts/services/cities, exact occurrences and venue details individually checked; unknowns retained, duplicates guarded and private business history saved.

AnonymousHTTP200 confirms1business/1check/4events. All4city DirectoryNewest/Discover/listingActivity and Events/eventActivity, provider contact/scope and all event details/source links accepted in production. Data only, no application build/deployment. [Sources, holds, IDs and evidence](research/coverage-events-2026-12-10.md).

Lathrop/Manteca sitter/walker gap remains OPEN: secondary duplicates, marketplace/minor profiles and unverified coverage not published. Next: materially new primary coverage and broader service gaps, upcoming events/closures; avoid repeating unchanged held searches. FB unpublished; photo tasks OPEN, satellite retained; pet reporting LIVE. Breakfast correction separate, not counted again.


## December 10 — event accuracy correction LIVE

Corrected Mountain House breakfast venue to Town Hall and held the unsupported 10:30AM seating; official City page now lists one9–10AM seating December12. Not a cancellation claim. Private before snapshot, guarded transaction, anonymousHTTP200 and production detail/calendar/Activity checks accepted. No new provider/event counted, no app build/deployment. Unchanged approaching Manteca/Tracy/Lathrop sources checked without fabricated fresh feed activity. [Evidence and next priorities](research/freshness-2026-12-10.md).

Next: explicit provider coverage gaps and remaining December events/closures; renew expired opening features only after recheck. Durable event correction audit/Activity remains OPEN. No evidence of completed Dec1/4/8 scheduled periods; not backfilled as complete. FB unpublished; photo tasks OPEN with satellite retained; pet reporting LIVE.


## November 29 — afternoon pet contact and events COMPLETE / LIVE

Added Oodles of Doodles Pet Styling & Nutrition as a Manteca-based business contact. Its operator-authored public page advertises home-based grooming and occasional pet sitting; identity, published base, phone and service wording checked. Travel/in-home visits, dog walking, boarding and availability remain unconfirmed. service_areas is deliberately empty: no new city-verified sitter/walker coverage claimed. Manteca Directory Newest, Activity approval card and detail/contact accepted; excluded from city-specific sitting shortlist and coverage-based Discover checks as intended.

Published four exact events: Mountain House Adult Painting Dec17 (18+); Tracy Grand Grinch screening Dec12 (free,11AM, first-come limited seats); Lathrop Preschool Storytime Dec15; Manteca Young Scientists Dec16 (6–12, registration required; exact opening window unconfirmed). All4city Events/Activity, individual details/source links and anonymousHTTP200 read-back accepted. Source/check scope and private business publication history retained. Data only; no application build or deployment.

Doggy Duty Lathrop HELD: own contact page says not accepting bookings/planned Spring2024 launch; no operating status inferred from hours. Fairy Tail/Home Alone Pets secondary leads lack current first-party coverage. Mountain House Family Bingo candidate HELD after source redirect omitted occurrence date/time; no cancellation inferred. Independent Lathrop/Manteca sitter/walker supply gap remains OPEN; this contact does not close it. [Evidence](research/pet-contact-events-2026-11-29.md).

Next: materially new explicit pet coverage evidence, approaching registration/event checks and Dec1 scheduled freshness. FB unpublished; photo/location/date/reuse tasks OPEN with labeledsatellite retained; no messages/imports/photos/spending/accounts/access changes. Pet reporting LIVE. Earlier providers/events are not counted again.


## November 29 — provider and event coverage COMPLETE / LIVE

Published Rooter Pro Plumbing as one business with explicit Mountain House, Tracy, Lathrop and Manteca coverage; checked public phones and plumbing/drain/sewer/leak/water-heater services. Published4new exact library events: MountainHouse Ice Age movie Dec14, Tracy Furs/Scales/Tails Dec2, Lathrop Legos Dec5, Manteca AnimeYourWay Dec8 (free11+,50participants,registration opensDec1). Unknown cost/room/attendance/availability left unconfirmed where unstated. No duplicate branches or recurrence extrapolation.

AnonymousHTTP200 confirms1business/1check/4events. Provider appears all4city DirectoryNewest/Discover/Activity; detail tel/source/scope/date accepted. All4event citycalendars/Activity and individualdetails/sourcehrefs accepted. Private business publication history retained. Data-only publication, no app build or deployment. [Evidence](research/services-events-2026-11-29.md).

Knights contact follow-up CLOSED without mutation: exact MountainHouse servicepage normalbrowser confirms existing2092689300 and17612MurphyPkwy,Lathrop; Manteca embedded map/generalpage do not justify overwrite. No fake recheck activity generated. Pet-provider bounded discovery yielded existingiThink/marketplace/secondary leads, zero newly qualifiedsitters/walkers; held explicitcoverage gaps remain OPEN. Next: materially new petoperator evidence and Dec1 registration/freshness checks. Photos OPEN, labeledsatellite retained, FB unpublished, no outreach/imports/spending/accounts/access expansion; petreporting LIVE. December1 scheduled refresh not consumed.


## November 28 — pet-service coverage and four-city events COMPLETE / LIVE

Added advertised pet boarding to existing iThink Pet’s four-city service discovery, with care location, animal eligibility, transport, full quote and availability explicitly requiring provider confirmation. Original approval preserved; actual November28 source check and private before/after history retained. This is one service addition to an existing business, not a new sitter/walker. All4boarding shortlists and listing Activity, public detail/text contact and anonymous read-back accepted.

Published4new exact library occurrences: MountainHouse Lego Building Dec9, Tracy Family Bingo Dec3, Lathrop adult ribbon-tree craft Dec9 (registration opensDec1), Manteca robotics Dec10 (ages9–13,12participants, registration opensDec3). Exact dates/times/venues and stated limits individually checked; no capacity or unlisted admission promise. All4cityEvents/Activity and public details/sourcehrefs accepted; anonymousHTTP200 for4events. Data-only, no application build/deployment needed.

Priority Lathrop/Manteca sitter/walker research completed for this bounded pass: AllWagsCare/PetYogi/ComfortedCanine held for explicit city travel-coverage gaps; association nearby-city results, provider base addresses and testimonials do not establish travel. No new pet providers qualified. MantecaCritterSitters and GrowlsNMeows primary info agrees with existing scoped records, not republished as new. BarkingBuddies remains held. [Sources, holds and acceptance](research/pet-coverage-events-2026-11-28.md).

Next: pursue materially new primary sitter/walker coverage evidence, retain held leads without repeating unchanged searches; approaching registrations and December1 scheduled freshness. Photo tasks OPEN, satellite retained, FB unpublished, no outreach/imports/photos/credentials/accounts/spending; pet reporting LIVE. Earlier November28 providers/UI/events are separate and not counted again.


## November 28 — services, events and mobile date discovery COMPLETE / LIVE

Published 2 unique website-checked plumbing providers: Mr. Ed’s explicitly serves all four cities; Valley City Plumbing names Tracy, Lathrop and Manteca only. Published 4 exact library occurrences, one per city: Mountain House Superspy Day Dec7, Lathrop Toddler Time Dec4, Tracy Clay Ornaments Dec16, Manteca adult Ornaments/Wreaths Dec11. Contacts, services, city coverage, dates/times and branch addresses individually checked; unknown attendance/availability retained. No quality/credential/owner confirmation implied.

Anonymous HTTP200 confirms2businesses/2checks/4events. Directory Newest, Discover and Activity accepted across4cities with correct Valley City exclusion from Mountain House. All4event details/source links and city Events/Activity accepted; private publication history retained. No images copied or fabricated engagement.

Mobile Events now has a compact date/title jump list,44px minimum targets, city labels in regional view and keyboard-focusable cards. Screenshot review caught sticky navigation obscuring a heading; corrected scroll offset before final acceptance. 222tests, TypeScript and OpenNext build PASS. Nativeeaa8adbf-31f5-44a5-9ed9-f13f0281ea17 Ready4m24s, versiond715a1da. Productionmarker27bea07c90fc9a3b100697ff55bee425d650cfdf matches. All4live320px views: no overflow/brokenanchors, minimumtargets≥44px; keyboard jump exposes fullheading, seasonalDecember filtering and desktop accepted. Viewport restored; disposable test processes stopped. Superseded01b8e9dbuild failed beforedeploy and was not retried. [Evidence](research/services-events-mobile-2026-11-28.md).

Next: independent Lathrop/Manteca sitter/walker supply; check exact Knights office/contact against fresh primary page before any correction; December1 scheduled freshness and approaching-event details. Photo/location/date/reuse tasks OPEN, labeledsatellite retained; FB unpublished; pet reporting LIVE with ongoingQA. This increment does not consume the December1 scheduled refresh.


## November 27, 09:00 Pacific — scheduled freshness COMPLETE

LIVE: removed expired November26 Sam’s Club Lathrop closure notice, preserving original approval and private before/after history. Fresh primary identity/address/contact check and anonymous/public detail/Activity read-back accepted. No new provider or event qualified; selected upcoming library/City/organizer sources across all four cities agree with existing records. BarkingBuddies held because primary contact/coverage could not be verified.

Fixed an observed Directory name-search failure: smart apostrophes were stripped, hiding Sam’s Club. Bounded straight/smart typography variants now retain existing filter safety and city/service constraints. 222 tests, TypeScript and Cloudflare build PASS. Native build c2d00dc1-77a6-47c8-96d0-0b3c0e9ae3a2 Ready2m5s, version5dc1618b; production marker595f510fc8b4801e9147fda45f6f06054be5eec2 matches. Production Sam’s Club both spellings and Ron’s Pool both spellings across all4cities accepted at320px; detail/return context/contact links accepted, no horizontal overflow. Viewport restored and local test processes stopped. Evidence:docs/research/freshness-2026-11-27-0900.md.

Next: qualify independent Lathrop/Manteca sitter/walker supply, recheck approaching events and exact parade venue, continue dated/location/reuse-qualified photo sourcing. Photo tasks OPEN; labeled satellite retained; FB unpublished, no outreach/imports. Pet reporting LIVE with ongoing moderation/QA. Next scheduled period December1,09:00Pacific.


## November 25 — Activity event previews LIVE

Observed live Tracy Activity event cards emphasize publication age and clamp the description containing occurrence details. Add an explicit Pacific event date/time/venue calendar panel, label publication age as Added and provide clear card actions/keyboard focus. Keep actual check/approval dates, feed order and real-content-only rules. 219 regressions, TypeScript and Cloudflare build PASS; local desktop/four-city320px event streams, keyboard detail journey and listing check labels accepted. Native build e2624797-380c-4daa-b9c5-10be0fe81567 Ready, version66f2d45c; public source38e653bfa9dc35b08bf10ab7e313b1354c8a4ecf matches. All4production320px event feeds and keyboard event/detail journey accepted; listing check dates preserved. Batch COMPLETE. Evidence:docs/research/activity-ui-2026-11-25.md. Stop this batch after those pass. FB unpublished; photos open; pet reporting LIVE, no pilot gate.


## November 24, 09:00 Pacific — scheduled freshness COMPLETE

Published **1 checked Lathrop retail facility and2 exact remembrance events**: Sam’s Club#7684 with official November26 warehouse closure (other departments unconfirmed); Tree of Lights MantecaDecember1 and TracyDecember8, both5:30PM Pacific. Dates/venues deduplicated and primary-source checked; unknown end/admission retained, stale donation weekday and Tracy street spelling conflict resolved against year-specific schedule/City address. No copied photos, promotions, memorial names or donation transaction.

Anonymous Data API and public details/Events/seasonal/Activity accepted; Sam’s Lathrop DirectoryNewest/Discover/Activity/contact links accepted. Near-term four-city and selectedopening checks recorded; holds retained. Data-only publication, no app build. Prior overnight2providers/bin correction and acceptedUI not counted again. [Full scope, sources, holds, history and evidence](research/freshness-2026-11-24-0900.md).

P1 next: November27 recheck/remove Sam’s time-sensitive closure text, upcomingweekend details and service gaps; independentLathrop/Manteca sitters/walkers remain open. MountainHouseActivity passed this check, prior intermittent failure not claimed fixed. Photo rights/date/location tasks OPEN; labeled satellite retained. FB UNPUBLISHED; pet reporting LIVE with ordinaryQA, no pilot gate. CompletedTuesday09:00period; nextFridayNovember27,09:00Pacific.

## November 24 — pool/appliance providers and bin discovery LIVE

Published 2 distinct website-checked providers, Ron’s Pool and Spa Service and Smart Repair, each explicitly serving all four cities. Exact checked pool-cleaning and appliance-repair coverage0→1percity. Corrected Mountain Cleaners’ older trash-bin tag so Mountain House trash-can shortlist1→2; no new business/coverage or approval-date change for that record. Individual sources, contacts, services, duplicate guards and private correction history retained.

Anonymous API all3business/check records accepted. All4city Directory Newest/Discover/Activity show both additions; provider contact links, Mountain House bin shortlist and all8service/city searches accepted at measured320px without overflow. Data-only publication, no new app build. Existing four-city main holiday celebrations reviewed, no duplicate events, fabricated check dates or unconfirmed Thanksgiving hours published. No newly qualified sitter/walker; that supply gap stays open.

P1 observed Activity reliability follow-up: first Mountain House load failed, single refresh recovered; later other-city views passed. Root cause unestablished; investigate with reproducible/log evidence, do not claim fixed. This publication batch COMPLETE. [Sources, scope, coverage and live evidence](research/coverage-2026-11-24-overnight.md). FB UNPUBLISHED; photo tasks OPEN; pet reporting LIVE with normal moderation/QA. Separate9AMrefresh not completed by this overnight increment.

## November 23 — grouped service discovery LIVE

Resident problem: newly checked mobile detailing, trash-can cleaning, gutter cleaning and pressure washing lacked precise directory shortcuts. Added four exact service filters and resident search terms; separated Home & yard, Pet care and Car care into clear panels. Links retain city and category, with 44px minimum targets and mobile disclosure. No provider counts or availability claims added.

Acceptance: 217 regressions, TypeScript and OpenNext Cloudflare build passed. Local production browser accepted all 16 city/service combinations at 320px without horizontal overflow; mobile detailing shortcut retains Lathrop and returns 3 checked providers. Desktop grouped panels accepted. Native build 0bbc1c98-b158-48f2-811a-9ee817e3691a Ready, version 4dc74230; public source marker matches 470d0707078afa67212cd7ca108ea5b6f81394c8. All 16 live city/service views accepted at 320px without overflow; Lathrop shortcut/detail/contact/return context accepted. Batch COMPLETE. Evidence: docs/research/service-browser-ui-2026-11-23.md. Stop this UI batch after mobile/desktop discovery and live source acceptance; return to verified service/event coverage. FB UNPUBLISHED, photo tasks OPEN; pet reporting LIVE with normal moderation and ongoing QA.


## November 23 — pet reporting LIVE; pilot gate removed

Founder direction: no pilot requirement. **Pet reporting and report sharing are LIVE for all four cities.** The earlier genuine-reporter pilot gate is REMOVED by product decision, not marked as a successfully completed test. Any older pet-pilot OPEN statements below are historical and superseded by this entry. Future status updates must say live, with ordinary QA/monitoring where relevant.

Verified public /lost-and-found entry points and all four city filters, /share-pet-report form and /post-lost-found normal sign-in requirement. Source review found no pilot/allowlist feature switch to enable. Existing production is already public; this corrects the operating/backlog status rather than claiming a new app deployment. Login with confirmed email, report-specific publication permission, private photos before review and moderation remain unchanged. No fake reports, imports, uploads or messages submitted to manufacture acceptance. Real send/receipt/review/reunion behavior and physical-device checks remain ongoing QA where unobserved, not release gates.

Backlog/roadmap/sprint updated. Photo-location/date/reuse work remains OPEN. FB remains UNPUBLISHED. Keep core directory growth as the primary workstream; only evidenced pet defects justify interruption. [Live access evidence](research/pet-live-status-2026-11-23.jpg).

## November 23 evening — mobile detailing and library programs LIVE

Published **3 distinct website-checked Automotive providers**: Detail Guyz, Singh Detailing and JuJu Detail. Each explicitly names Mountain House, Tracy, Lathrop and Manteca. Exact mobile-auto-detailing checked coverage increased from 0 to **3 per city**; overlapping coverage, not twelve businesses. Added two exact library programs: Mountain House Elf/tote-bag program December 23 (4–6 PM), and Lathrop Clay Ornaments December 17 (4–5 PM), ages 8–13, required registration opening December 1.

Sources, contacts, services, city lists, event venue/age/booking rules checked individually. Flakito held for incomplete contact verification; promotions, ratings and availability claims omitted. Anonymous API all five records accepted; Directory Newest, all four city Directory/Discover/Activity/search views and provider contact links accepted; both event details and city Events/Activity accepted. Data-only publication, no app build. [Sources, scope, private history and live acceptance](research/mobile-detailing-expansion-2026-11-23.md).

This batch COMPLETE; broader coverage ongoing. Next grouped discovery batch should cover Automotive detailing and new bin/gutter/pressure specialties using exact service evidence. FB UNPUBLISHED; photo tasks and genuine-reporter pet pilot OPEN; no outreach/imports or fabricated engagement. Tuesday November 24 scheduled refresh remains separate.

## November21 evening — CORE-01/02 eight supported additions LIVE

Published **4 distinct providers and4 exact library events**, one event each in MountainHouse/Tracy/Lathrop/Manteca. Providers:209Handyman gutter cleaning(all4);GoldenState bin cleaning(all4);DeltaBinCleaner andFreddy’sSpotlessWash(Tracy/Lathrop/Manteca only). Exact checked trash-can coverage0/0/0/0 → **1/3/3/3**. Gutter7/6/6/5 →8/8/8/7;pressure3/3/3/3 →3/5/5/5 (MH/Tracy/Lathrop/Manteca). Overlapping service counts, not extra businesses or quality endorsements.

Events:MH AdultCraft Dec10;Tracy WinterReadingParty Dec1;Lathrop HolidayCards Dec10;Manteca WinterReadingCelebration Dec7. Primary sources/date/time/venue/audience checked individually. Existing provider deduplicated, unclear coverage/pricing held. Anonymous API all8, Directory Newest, applicable four-city Directory/Discover/Activity, provider detail/contact links, ordinary bin search and all event details/city feeds accepted. Data-only publication, no app build. [Sources, scope, history and live evidence](research/coverage-expansion-2026-11-21.md).

This batch COMPLETE; CORE-01/02 broader coverage ongoing. Next: service gaps beyond this exterior-cleaning batch, cultural/community events and grouped discovery improvements. FB UNPUBLISHED; photo tasks/pet pilot OPEN; no outreach/imports, fabricated engagement or appointment/credential claims. Existing Friday scheduled refresh completion unchanged.

## November21 — CORE-03 service discovery LIVE

Implemented junk-removal/dryer-vent shortcuts and exact job aliases; removed stale universal November6 seasonal-check claim in favor of individual event evidence. Local320px all4city checked filters accepted (junk4/4/3/3; dryer2/1/1/1), no overflow; Lathrop listing return preserves filters.216 regressions, TypeScript and Cloudflare build pass. Event RLS migration now covered by local legacy-policy fixture/regression. [Evidence and release status](research/service-discovery-2026-11-21.md).

Native Build33df0a81 succeeded; production marker d994f0a matched. Live320px all8 city/service filters, Manteca keyboard detail/contact-link/return journey and seasonal guidance accepted. Version553b2f9a-1942-4032-9ade-09ed291ae83c. CORE-03 this batch COMPLETE. No data freshness/availability endorsement or new providers claimed. FB UNPUBLISHED; photo tasks/pet pilot OPEN. After acceptance, CORE-01 supported coverage expansion and event freshness resume.

## November 20, 09:00 Pacific — scheduled freshness period COMPLETE

Published **1 supported Lathrop event**, Silver Harvest November24 9–11AM with explicit residency/over60/income eligibility. Held **1 Mountain House hackathon** for re-verification after its primary source404 and absence from current organizer Events index; not a cancellation claim. Private editorial history preserved. Overnight additions not duplicated. Reviewed selected upcoming/featured information across all four cities and held conflicting Lathrop breakfast pricing/eligibility. No blanket inventory-freshness or new provider coverage claim.

Fixed observed event RLS public-read gap: pending record was reachable through anonymous Data API despite website filtering. Applied migration20261120172250 (approved-only read predicate). Live API positive/negative checks, anon/auth SQL assertions, transaction-only fixture tests and post-policy browser accepted; held detail404, city Events/Activity clean. No app-code release/build. [Full source, security, public acceptance and photo-gap evidence](research/freshness-2026-11-20-0900.md).

CORE-03 next: batch directory discovery shortcuts and stale seasonal check-date banner with actual journey checks. Broader CORE-01 coverage ongoing. Photos/reuse tasks, genuine-reporter pilot OPEN; FB UNPUBLISHED; no outreach/imports or fabricated engagement. Period2026-11-20 Friday09:00 completed; next scheduled November24 Tuesday09:00Pacific.

## November 20 overnight — CORE-02 upcoming events LIVE

Added **2 individually source-checked events**: Quickly Donuts Car Show, Manteca November21 11AM–3PM; Better World Rescue’s Santa Paws pancake breakfast, Tracy December5 8–10AM. Exact venue/date/time sources and November20 check scope in descriptions; no copied imagery or availability/admission guarantees. Deduplication checked all event statuses. Anonymous public API, both details, both city Events/Activity streams accepted; Tracy seasonal view accepted. Existing Mountain House/Lathrop holiday events remain visible, source checks recorded without invented new activity. [Sources, holds, publication and public evidence](research/events-refresh-2026-11-20.md).

Separate Manteca Christmas at the Center held pending fuller organizer schedule; Lathrop parade route remains unconfirmed. CORE-02 this batch accepted; event coverage ongoing. CORE-03 next: batch missing junk/dryer service shortcuts and stale seasonal global check-date banner with actual directory journey acceptance. CORE-01 service coverage continues; avoid pet-form microtask loop. Data-only release; no app build. Photo tasks/pet pilot OPEN; FB UNPUBLISHED; no outreach/imports or fabricated engagement. Does not complete the later Friday9AM scheduled refresh.

## November 19 late — CORE-01 service expansion LIVE

Published **5 distinct website-checked providers**: Junk Geni, LUNKERS Hauling and One Strong Man (explicit all-four-city junk removal), Armstrong (Mountain House/Tracy dryer vents), Tri Valley HVAC/AireServ (Mountain House/Lathrop/Manteca dryer vents, ducts and HVAC). Exact checked junk-removal coverage MH/Tracy/Lathrop/Manteca changed 1/1/0/0 → **4/4/3/3**; dryer vents 0/0/0/0 → **2/1/1/1**. Overlapping coverage counts, not new businesses per city. Contacts/services/areas sourced individually; duplicate candidates excluded. Conflicting hours and AireServ Tracy/Tracey coverage remain unconfirmed; credentials, quality, availability and ratings not endorsed.

Production acceptance: anonymous API all5; Directory Newest all5; loaded junk-removal/dryer-vent searches all4 cities; city Discovery and Activity applicable5/4/4/4; five details and contact links read back. Four search-copy corrections retain dates and private history. Data-only publication through existing editorial records; no app build. [Sources, holds and acceptance](research/core-services-2026-11-19.md).

CORE-01 first batch complete, broader coverage ongoing. Next: CORE-02 events/Thanksgiving freshness, then CORE-03 evidenced directory journey gaps including missing junk/dryer shortcut options. Pet feature maintenance only; genuine-reporter pilot and photo tasks OPEN. FB UNPUBLISHED; no outreach/imports or fabricated engagement.

## November 19, 5:44 PM Pacific — priority reset and role accountability (OPS-PRIORITY-01)

OPERATING CHANGE COMPLETE: expanded Delivery / operations into **Delivery, Product Operations & Continuous Improvement Lead**. Existing product/research/provider/events/engineering/security/UX/SEO/growth/monetization roles remain; the missing responsibility was stopping low-priority repetition. Repeated pet-form refinement displaced directory coverage. The updated OPERATIONS.md defines evidence before work, one primary outcome, acceptance/stop rules, editorial batches, outcome reporting and sprint retrospectives. Broad autonomous continuation now follows this queue instead of the last-edited feature.

### Active execution queue

1. **CORE-01 — provider/service coverage first (NEXT).** Audit current published, checked coverage by city and service across Mountain House, Tracy, Lathrop and Manteca, including last-check scope and held candidates. Use the evidence to choose a useful gap-filling batch. Individually deduplicate and verify exact services, contacts and explicit coverage with primary sources. Publish justified records/corrections through the established workflow, retain private history and read back Directory/appropriate city discovery/detail/Activity. Unsupported candidates remain held. No quota or assumed service radius.
2. **CORE-02 — timely events and freshness (QUEUED).** Source-check upcoming events, local openings/closures and Thanksgiving notices. Confirm dates/venue/hours before publication; retire expired notices and correct stale information. Keep unknown availability labeled. Acceptance is source evidence plus affected public read-back, not a research count.
3. **CORE-03 — directory-wide mobile find/contact journey (QUEUED).** Inspect search, city/service filters, empty results, listing details and contact actions. Fix an observed blocking problem, batch related changes and verify the actual journey. Do not substitute cosmetic pet-form edits.
4. **CORE-04 — launch and growth readiness (QUEUED).** Close evidenced resident submission/claim/correction/discovery blockers, then prioritize useful local SEO and outcome measurement. Marketing drafts stay unpublished. Monetization validation remains owned but no paid activation, outreach or willingness-to-pay claims without evidence/authorization.

### Maintenance and acceptance gates

Pet sharing: maintain deployed behavior; no new form features by default. Genuine-reporter pilot remains OPEN until real authorized send/recovery/receipt/reference-copy/review/gallery/withdraw evidence passes. Only evidenced security, data-loss or blocking failures justify immediate pet work. Photo-location/date/reuse tasks, physical-phone/screen-reader/clipboard-denial acceptance and abandoned-upload retention remain OPEN; do not count technical fixtures as resident or city-photo evidence.

Cycle scorecard: supported published additions/corrections/retirements; dated city/service coverage actually checked; held decisions/reasons; resident find/contact blockers resolved; genuine resident outcomes only where observed; sources and public verification. Separate unchanged checks and traffic/clicks from successful connections. This pass updates operating/planning documents only; it adds no listings and claims no new market or engagement evidence. No application build required. FB UNPUBLISHED; no outreach/imports, access expansion or spending.


## November 19 evening — safe local photo replacement (PET-SHARE-13 / MOBILE-31)

LIVE: each selected pet photo has a native single-file **Replace photo** control. Valid replacement retains its cover/gallery slot, count and other File identities/order, including at3photos. Invalid size/type/empty/multiple files or stale target preserve earlier selections; cancellation is a no-op. Locked selections cannot replace. Success announces the changed slot and returns focus to the stable file input. Existing private-upload/metadata/permission/admin-review rules unchanged.

214 regressions, TypeScript, final OpenNext and whitespace checks pass. Local actual-picker test accepts keyboard cover and pointer gallery replacement at capacity, invalid replacement preservation, lock behavior, decoded previews,44px controls and no overflow at320px. Initial Chrome chooser timeouts coincided with active-window changes; not counted as accepted interactions or proven app defects. Native Workers Builds succeeded for `7f722fc3306f0444200d86ae43bd1647d00f6215`; production marker matched. Actual signed-in production keyboard replacement of local TEST cover accepted at320px, unchanged gallery/count, unchecked consent/disabled Send. Test previews removed; viewport restored. No upload or report save. [Evidence](research/pet-photo-replacement-2026-11-19.md).

FB UNPUBLISHED; no contact or imports. Photo-location/date/reuse tasks and genuine-reporter pilot remain OPEN, including real send/recovery/receipt/reference-copy/review/gallery/withdraw. Physical-phone/screen-reader/clipboard-denial acceptance and abandoned-upload retention remain OPEN. Next: genuine authorized pilot evidence and remaining mobile form friction. No scheduled refresh or listing activity manufactured.


## November 19 — accessible pet-share errors (PET-SHARE-12 / MOBILE-30)

DEPLOYED / LOCALLY TESTED: Request needs attention alerts receive keyboard focus after validation/account/preparation/upload/save/recovery failures, including an identical error on a later attempt. The focusable alert retains uncertainty-specific Check saved request guidance and has mobile header clearance. Submission, validation, permission, immutable retry and storage behavior remain unchanged.

213 regressions, TypeScript, OpenNext and whitespace checks pass. Local actual-component simulation accepts first/repeated errors, recovery guidance, retained draft, no overflow and visible alert below176px header at320×740 and320×400. No backend in that harness. Native Workers Builds succeeded for `81cd9b20a9b0cdf14bad747ec247e8519be865da`; production marker matched. Signed-in live320px navigation/focus/city preservation and unchecked consent/disabled Send remain accepted; city and emulation cleared. Conditional real error/recovery branch remains OPEN; no production failure was fabricated. [Evidence and limits](research/pet-share-error-focus-2026-11-19.md).

FB UNPUBLISHED; no contact, imports, uploads or submissions. Photo-location/date/reuse tasks and genuine-reporter pilot remain OPEN, including real send/recovery/receipt/reference-copy/review/gallery/withdraw. Physical-phone/screen-reader/clipboard-denial acceptance and abandoned-upload retention remain OPEN. Next: genuine authorized pilot evidence and remaining mobile form friction. No scheduled refresh or listing activity manufactured.


## November 18 afternoon — signed-in navigation accepted; mobile link entry (PET-SHARE-11 / MOBILE-29)

LIVE: closed the authenticated production navigation gate from PET-SHARE-10/MOBILE-28. At320px Check my requests, Back to report form and Fill out a report focus the correct destinations, preserve city selection and clear the173px header;44px task links and no overflow accepted. Actual account has no shared requests; this does not establish reporter workflow success.

Added concise Facebook-link accessible name, associated HTTPS/format-only help, mobile URL entry settings and inline error after blur for unsupported nonempty URLs. Clearing removes error/aria-invalid. No retrieval/import or valid-report claim. 213 regressions, TypeScript, OpenNext and whitespace checks pass. Native Workers Builds succeeded for `ca6b129d92f9be1401cfafa4f781e874ab03d945`; public marker matched. Signed-in production320px format feedback/error clearing and navigation round trip accepted. Nonsensitive example.invalid test entry and city cleared; viewport restored; no submission. [Evidence](research/pet-share-link-entry-2026-11-18.md).

FB UNPUBLISHED; no contact, imports, photo uploads or reports submitted. Photo-location/date/reuse tasks and genuine-reporter pet pilot remain OPEN, including real send/recovery/receipt/reference-copy/review/gallery/withdraw. Physical-phone/screen-reader/clipboard-denial acceptance and abandoned-upload retention remain OPEN. Next: genuine authorized pilot evidence and remaining form accessibility friction. No scheduled refresh or listing activity manufactured.


## November 18 — direct pet-sharing task navigation (PET-SHARE-10 / MOBILE-28)

DEPLOYED / LOCALLY TESTED: signed-in residents get **Fill out a report** and **Check my requests** shortcuts before the long form, plus **Back to report form** from their request section. Native fragment targets are focusable and offset below the mobile header. Navigation retains form state; the form shortcut is omitted after a saved receipt. No account/data/submission/permission behavior changed.

213 regressions, TypeScript, OpenNext and whitespace checks pass. Local actual-page harness with simulated account/empty reads and disabled writes accepts pointer/keyboard focus targets, preserved Tracy selection, 44px links and no overflow at320px. This is not a genuine reporter trial. Native Workers Builds succeeded for `64a4f2c4578a5da805aa7c414f4666f66bcbb10e`; public marker matched. Signed-out production IDs/form semantics, hidden account-only shortcuts, unchecked consent/disabled Send and320px CDP geometry accepted; emulation cleared. Authenticated production navigation remains OPEN: Chrome extension unavailable and isolated browser signed out. [Evidence and limits](research/pet-share-navigation-2026-11-18.md).

FB UNPUBLISHED; no contact, imports, uploads or reports submitted. Photo-location/date/reuse tasks, genuine-reporter pilot, physical-phone/screen-reader/clipboard-denial acceptance and abandoned-upload retention remain OPEN. Next: authenticated production shortcut round trip and genuine authorized send/recovery/receipt/review/gallery/withdraw evidence. No scheduled refresh repeated or listing activity fabricated.


## November 17 — copy pet request references (PET-SHARE-09 / MOBILE-27)

DEPLOYED / LOCALLY TESTED: saved receipts, recovery IDs and Your shared reports use a validated UUID copy control with a labeled selectable field, 44px buttons, polite success/failure feedback and manual Select reference fallback. Only the ID is copied. Recovery IDs explicitly remain unconfirmed receipts, and reference/variant changes clear old feedback. No publication, sharing menu or contact is triggered.

213 regressions, TypeScript, OpenNext and whitespace checks pass. Local actual-component 320px tests accept pointer/keyboard copy, exact confirmed-example clipboard read-back, fresh feedback and no overflow. A clearly labeled unavailable-clipboard simulation accepts failure wording and full-ID selection; a Permissions-Policy attempt did NOT establish real denial and is not counted. Native Workers Builds succeeded for `19b3cbe0a66cc145bc2788135891543d01cd36a9`; production marker matched. Live authenticated empty form remains healthy at320px with unchecked consent/disabled Send. Production conditional copy interaction is still OPEN pending a genuine reporter request. [Evidence and limits](research/pet-share-reference-copy-2026-11-17.md).

FB UNPUBLISHED; no contact, imports, files uploaded or reports submitted. Photo-location/date/reuse tasks, genuine-reporter pilot, physical-phone/clipboard-permission/screen-reader acceptance and abandoned-upload retention remain OPEN. Next: genuine authorized receipt/recovery/status/review/gallery/withdraw evidence and remaining mobile accessibility friction. Completed Tuesday freshness period not repeated.


## November 17 — review selected pet photos before sending (PET-SHARE-08 / MOBILE-26)

LIVE: **Review photo** opens a larger local preview in a named native modal, with cover/gallery label, filename and a reminder to remove private details. Close preview and Escape restore focus to the selected photo’s review button. The close control is 44px and stays accessible on short screens; locked or unreadable selections cannot open review. Selection/order and the existing permission/private-upload/admin-review flow remain unchanged. This does not detect or redact private information automatically.

213 regressions, TypeScript, OpenNext and whitespace checks pass. Actual-picker local browser checks accept keyboard/pointer close, exact focus return, unchanged selection, locked controls and 320×740/320×400 layout. Native Workers Builds succeeded for `86496d2e2dc566e1598e082559d7a0db83448cd0`; production marker matched. Live authenticated 320px dialog accepted local TEST preview, 288px modal/no overflow, unchecked consent, disabled Send and Escape focus return. Test selection cleared and sizing restored. No upload, real report or publication. [Acceptance evidence](research/pet-share-photo-review-2026-11-17.md).

FB UNPUBLISHED; no contact or imports. Photo-location/date/reuse tasks, genuine-reporter pet pilot, physical-phone/screen-reader acceptance and abandoned-upload retention remain OPEN. Next: genuine authorized send/recovery/review/gallery/withdraw evidence and remaining mobile accessibility friction. The completed Tuesday freshness period was not repeated.


## November 17 — choose a pet report cover before sending (PET-SHARE-07 / MOBILE-25)

LIVE: gallery previews offer **Use as cover photo** without removing/reselecting files. Promotion preserves each File and the remaining gallery order. Polite feedback announces cover/removal changes; focus returns to the stable input. Explicit disabled states and handler guards prevent changing locked selections. Existing permission, private pending photos, immutable request and review rules remain unchanged.

213 regressions, TypeScript and OpenNext pass. Local 320px actual-picker checks accept keyboard promotion, identity/order/count preservation, decoded previews, 44px buttons, locked controls and no overflow. Native Workers Builds succeeded for `0139a2ccc1942744d1b5aa5e9bb152c304557fe5`; public marker matched. Live authenticated form accepted pointer cover change, local TEST previews, unchecked consent, disabled Send and 320px/no overflow. Previews cleared and viewport restored. No photo upload, real request or publication. [Acceptance evidence](research/pet-share-cover-selection-2026-11-17.md).

FB UNPUBLISHED; no contact or imports. Photo-location/date/reuse tasks, genuine-reporter pet pilot, physical-phone/screen-reader acceptance and abandoned-upload retention remain OPEN. Next: genuine authorized send/recovery/review/gallery/withdraw evidence and remaining mobile friction. Today's completed scheduled freshness period was not repeated.


## Tuesday November 17, 9 AM Pacific — FRESH-01 completed

DATA LIVE: corrected MoHoHo market venue to Town Hall parking lot and scoped6–9PM market schedule; retained unknown overall end. Added December12City holiday breakfast as9–10AM and10:30–11:30AM seatings, UnityCenter, with explicit street-address/availability caveats. Duplicate/current-record guards, private excluded0600before/after history, anonymous read-back, live city/detail/Activity and exact UTC calendar endpoints accepted. Two seatings of one program; no copied imagery or new provider count. [Sources and acceptance](research/freshness-2026-11-17.md).

Four-city event/opening sample supports remaining rows unchanged; JerseyMike's403 and Lathrop parade venue remain unconfirmed. Tyler/iThink coverage/contact rechecks unchanged; no artificial check-date/Activity updates. Exact approved sitting/walking coverage: MH3/3, Tracy6/5, Lathrop3/3, Manteca4/4; supply gaps OPEN. Photo search did not qualify2026MH street/reuse evidence. No app/schema/security/deployment change or unnecessary build. FB UNPUBLISHED; photo tasks, genuine-reporter pet pilot, phone/screen-reader gates, event-audit persistence and abandoned-upload retention OPEN. No outreach/imports/permission requests or fabricated engagement. This scheduled period is complete; do not repeat it.


## November 17 — check saved pet requests before retry (PET-SHARE-06 / MOBILE-24)

LIVE: an uncertain send first performs an authenticated request-ID/account-scoped read before image preparation/upload. A saved match recovers the receipt; a confirmed missing row offers a separate retry choice and checks again before retrying the same ID. Failed/malformed/wrong-reference reads stop with Nothing was resent, not a missing/success claim. Prior persistence uncertainty survives later errors. Recovery shows an explicitly unconfirmed request ID and a link to Your shared reports; account changes cannot silently resend the original request. Polite checking feedback and explanatory mobile guidance added.

212regressions, TypeScript and OpenNext pass. Helper tests cover saved/null/error/thrown/undefined/mismatched responses and invalid references; checking-progress rendering stays covered. Isolated320px actual-helper/widget simulation accepts pointer/keyboard found/missing/failure examples with no overflow; no database client, uploads or reports. Source86dab9567015e5af75c545369ca99162cb182402; native Workers Builds success and exact86dab9567015e5af75c545369ca99162cb182402 public marker accepted. Live320px recovery guidance, unchecked consent, disabled48px submit, idle form and no overflow accepted. Screenshot inspected; viewport restored. No real send/retry was performed. [Evidence](research/pet-share-reference-recovery-2026-11-17.md).

FB UNPUBLISHED; no contact/imports, photo uploads, real report saves or publications. No schema/RLS/key/permission changes. Photo tasks and genuine-reporter pet pilot OPEN; real uncertain-send/readback/retry, physical-device and screen-reader acceptance still require genuine authorized evidence. Abandoned-upload retention remains OPEN.


## November 16 noon — pet-share send progress and sequential preparation (PET-SHARE-05 / MOBILE-23)

LIVE: mobile send action distinguishes preparing each photo, private upload of each photo and saving the request. Stable polite live region announces actual stages/counts, not estimated percentages or publication. Source images are prepared sequentially instead of concurrently; all preparation must finish before this attempt uploads anything. Failure stops remaining work with stage-specific retry wording. An immediate in-flight guard prevents overlapping submit handlers; receipt requires a UUID. Existing permission/review/private Storage/idempotency rules unchanged.

210regressions, TypeScript and OpenNext pass. Tests verify peak1concurrent preparation callback, complete prepare→lock→upload order, failure boundaries and no success/publication claims in progress. Isolated320px actual-component UI simulation accepts pointer/keyboard stages, polite status and no overflow; no files or backend requests. Memory use/performance on a physical phone is not benchmarked. Sourcea139783515626a8bb65038fd844713435b9f1177; native Workers Builds success and exacta139783515626a8bb65038fd844713435b9f1177 public marker accepted. Live320px form guidance, stable empty polite status region, idle aria-busy=false, unchecked consent, disabled48px submit and no overflow accepted. Screenshot inspected; viewport restored. No real upload/save was attempted. [Evidence](research/pet-share-send-progress-2026-11-16.md).

FB UNPUBLISHED; no contact, imports, photo uploads, report saves or public records during this task. Photo-location/reuse tasks, genuine-reporter pet pilot, real-phone/photo-format/accessibility acceptance and abandoned-upload retention OPEN. Real upload/save/recovery/review/gallery/withdraw acceptance requires a genuine authorized report, not a simulation.


## November 16 — local photo previews and selection recovery (PET-SHARE-04 / MOBILE-22)

LIVE: reporter photo picker previews1–3locally selected images before upload, labels cover/gallery, supports44px remove controls and returns keyboard focus to Add photos after removal. Additional selection appends; unsupported/empty/oversized/over-limit batches retain earlier photos with a clear error. Removing the cover promotes the remaining first photo. Object URLs are tied to File identity and released on selection change/unmount; locked requests do not claim photos remain unuploaded. Existing permission, private Storage, review, retry and withdrawal rules unchanged.

207regressions, TypeScript and OpenNext pass. Isolated320px browser test used labeled synthetic TEST images only:2decoded blob previews,44px removal/no overflow, keyboard cover removal, unsupported-file recovery and three-photo limit preserving the full set accepted. Local server logged onlyGETassets; no submission or storage upload. Sourcea216a86feba6367d0d0589e0ba4ca66e4188f71a; native Workers Builds success and exacta216a86feba6367d0d0589e0ba4ca66e4188f71a public marker accepted. Live320px form decoded a labeled local TEST fixture as a blob preview; Remove44px, no overflow, consent unchecked/submit disabled. Keyboard removal returned to0photos and focused Choose photos. No upload/submission; viewport reset. [Evidence](research/pet-photo-picker-2026-11-16.md).

FB UNPUBLISHED; no outreach/imports or real pet report changes. City photo tasks and genuine-reporter pilot OPEN; selecting local test images is not reporter permission or end-to-end publication acceptance. Physical-device photo selection/preparation/upload→review→gallery/withdraw and abandoned-upload retention remain OPEN.


## November 16 daytime — pet-share status recovery and safer withdrawal (PET-SHARE-03 / MOBILE-21)

LIVE: Your shared reports now has explicit loading, fresh empty, failure and refresh states; stale cards remain visible with a warning and withdrawal is disabled until status refresh succeeds. Withdrawal requires a separate Confirm withdrawal / Keep report step, with busy feedback, keyboard focus handling and44px minimum actions. Approved records link only to a validated stored pet UUID; approval is not a claim of present visibility or reunion. Receipt now says Request saved and links to current status instead of assuming a recovered request is still pending. Account changes remount the private request list; superseded reads cannot overwrite newer state.

205regressions, TypeScript and OpenNext pass. Application source133805c0b4ded27d608492d26a9329cfa0e14d83. Native Workers Builds success and exact133805c0b4ded27d608492d26a9329cfa0e14d83 public marker accepted. Live320px read-only refresh works by pointer/keyboard, shows loading then confirmed empty status, has44px refresh control and no horizontal overflow. Screenshot inspected; viewport restored. No schema, RLS, permissions or publication changes. [Evidence](research/pet-share-status-recovery-2026-11-16.md).

FB UNPUBLISHED; no outreach, imports, photo uploads or real-report changes. Photo tasks and genuine-reporter pet pilot OPEN. Real-reporter save/recovery→review→gallery→withdraw and physical-device acceptance remain OPEN; no fabricated public records. Abandoned-upload retention/moderation follow-up PET-SHARE-02 remains OPEN.


## November 16 — reporter-authorized pet sharing (PET-SHARE-01)

LIVE: /share-pet-report accepts a Facebook reference, original date, current recorded status, description,1–3photos, credit and explicit versioned publication permission. Confirmed-account/owner-path guards, private pending bucket and RLS queue; no Facebook fetching, outreach or posting. Admin-only approval/rejection with review acknowledgement; approved photo gallery/credit and reporter withdrawal.204regressions, TypeScript and OpenNext pass; database read-back confirms private/RLS/anonymous-denied queue with0production records. Native Workers Builds success and exact6df0c9c749d492642ce33dddd5f1b86bd01df4a8 production marker accepted. Live320px form has no overflow,44px text/select controls,48px upload/submit, unchecked keyboard-operable consent and disabled submission without permission. Admin queue and pet-board entry link accepted; viewport restored.

[Evidence](research/reporter-pet-sharing-2026-11-16.md). Source6df0c9c749d492642ce33dddd5f1b86bd01df4a8. Genuine authorized reporter upload→review→gallery→status/withdraw trial and physical-device acceptance remain OPEN; no fake report used. PET-SHARE-02 P1 OPEN: operational retention/cleanup of abandoned private uploads and moderation capacity follow-up. Photo-location/date/reuse tasks and pet pilot OPEN; FB UNPUBLISHED; no contact with anyone.


## November 16 — pet-board SEO and mobile filters (SEO-LOCAL-04 / MOBILE-20 / SUPPLY-21)

LIVE: default pet-board filter URLs canonicalize to the clean board; meaningful city/status/history views retain distinct metadata. Invalid/duplicate filters are noindex,follow. City/status controls and report CTA measure44px at320px, with no horizontal overflow. Keyboard Lathrop/found selection and separate Lathrop history canonical accepted; viewport restored.198tests, TypeScript and OpenNext pass. Native f7b7720e053566ba7b10af9bfcbdb7b2cd7e7a4b completed success and exact public build marker accepted. This fixes a sampled Search Console duplicate cohort; Google recrawl/resolution remains OPEN.

Additional PSI individual profiles reviewed: search-city inclusion does not establish operator travel coverage. All Wags Care lacks explicit target-city evidence; Camp Cardinale is Los Gatos facility boarding; other broad-region leads remain held. Zero new unique providers or data publications this pass. Exact-area Lathrop/Manteca independent sitters/walkers remains P1 OPEN.

Lathrop FB2026-filtered lost-cat sample:3visible result bodies; one full found-cat post and5visible top-level discussion entries reviewed, nested replies not expanded. Historical17w comments expose photo-comparison and claimed distinguishing-feature conflicts, not a confirmed match/custody. Separate missing/reunited posts must not be merged by pet name. Private evidence outside Git; no content imports or outreach. [Evidence](research/pet-board-seo-mobile-research-2026-11-16.md).

FB UNPUBLISHED; photo tasks, genuine-reporter pet pilot and physical-device acceptance OPEN. Next: explicit-area supply, genuine reporter matching/custody validation, and DATA-03 query-failure versus empty-state handling. No current incident-frequency or new Google-indexing claim.


## November16 — Search Console evidence and canonical fix (SEO-LOCAL-03 / MOBILE-19 / SUPPLY-20)

LIVE: business parameter variants now canonicalize to clean stored-ID URL; directory names have44px minimum tap targets/focus styling.195tests/TypeScript/OpenNext pass; nativec0f90c51c73bb54007a69424ca6f0f5fe427d78b success/exact marker. Production canonical/return context,320px44px target/no overflow and keyboard detail navigation accepted; viewport restored.

Search Console URL-prefix access confirmed. Dated duplicate sample exposes business parameter URLs; soft404 sample comprises free-text searches already noindex. Sitemap Success/lastreadNovember15. Detailed nonpublic metrics kept privately outside Git; no resolved-count/recrawl/ranking claim, validation or access changes. Remaining duplicate cohorts P1 OPEN. [Evidence](research/search-console-mobile-pet-followup-2026-11-16.md).

MantecaCritterSitters corrected with required consultation from fresh rates/FAQ checks; original approval date/coverage preserved. Private audit and anonymous/live read-back accepted. Zero new unique providers this pass; additional Lathrop/Manteca sitting/walking supply OPEN.

Regional FB2026-filtered sample:4visible result items, one expanded reunion narrative and one selected missing-dog dialog No comments yet; private originals/date limits retained. No incident-frequency or authenticated-custody inference and no imports. FB UNPUBLISHED; photo tasks, genuine-reporter pet pilot and real-device acceptance OPEN.


## November16 — Google directory metadata and one new sitter (SEO-LOCAL-02 / MOBILE-18 / SUPPLY-19)

LIVE: descriptive validated city/service metadata and matching mobile service H1; sort/tracking canonical consolidation, arbitrary free-text searches/invalid filters noindex,follow.195tests/TypeScript/OpenNext pass; native04db7e72fa206623dd17f05b318911bdf3a79600 success and exact marker. Manteca dog-walking title/H1/canonical and four records accepted at320px without overflow; Tracy search noindex accepted. Screenshot inspected, viewport restored. Search Console/indexing/ranking not claimed; structured-data/rendering and outcome follow-up OPEN.

NEW Silva Pet Care Services, Tracy-only pet sitting/dog walking, no overnight client-home care. Fresh public operator business-page identity/phone/limits checked; September2024operator activity not current availability. Duplicate guard/private audit/anonymous read-back, live details, Tracy Newest6 and Activity accepted. No other-city coverage/ratings/credentials inferred. Lathrop/Manteca independent supplier expansion remains OPEN. [Evidence](research/google-discovery-silva-pets-2026-11-16.md).

FB lost-dog search restricted by Date posted2026;3visible bodies/one3-comment thread reviewed, comments35/36weeks old. No current-November incident/frequency, custody or reunion inference; private refs outside Git. Source/cross-post continuity and reporter latest-status/location acceptance remain pilot work.

FB UNPUBLISHED; photo2026/location/reuse tasks, genuine-reporter pilot and real-device acceptance OPEN. Next P1: Google rendered/structured-data/Search Console follow-up, explicit-area Lathrop/Manteca sitters/walkers, dated FB research across remaining groups.


## November16 — explicit ownership, Google SEO and booking guidance (ROLE-01 / MOBILE-17)

Added explicit Trust & Community Moderation, Resident & Business Success, Directory Freshness & Coverage and Local SEO & Search Discovery Lead responsibilities in OPERATIONS. SEO primarily targets Google organic search; SEO-LOCAL-02 P1 OPEN covers rendered city/service metadata/canonical, crawlability, sitemap/structured-data accuracy and Search Console/outcome follow-up. No ranking or indexing guarantee; no claim Search Console checked today.

LIVE: native6881a51d3f39c309228b2c6909d0d39a1ef92cd5 success/exact marker; expandable sitting/walking booking checklist keyboard accepted at320px,64px summary/no overflow, viewport reset.192tests/TypeScript/OpenNext pass. New supplier leads HELD; zero data publications. [Evidence](research/roles-seo-pet-care-2026-11-16.md).

Fresh bounded MountainHouse FB keyword review confirms pet sightings/discussion; one opened4-entry historical thread displayed2y. No current-volume/all-city frequency claim, no content imports. Digital directory remains core; pet reports support it. Defined dated-window frequency audit OPEN. TRUST-OPS-01, SUCCESS-OPS-01, FRESH-COVER-01 own existing moderation/recovery/freshness workflows; acceptance outstanding.

FB UNPUBLISHED; new independent sitter/walker qualification, photo tasks, genuine-reporter pilot and physical-device acceptance OPEN.


## November 15 evening — readable mobile headers and walking supply (MOBILE-16 / SUPPLY-18)

LIVE: business hero icon stacks above text below400px. Production expanded description240px wide at320px and310px at390px, no horizontal overflow; keyboard expansion and city return accepted.192tests/TypeScript/OpenNext pass; native2b5d3ed96e031293e5ecd348e487e899b13793a2 success/exact production marker. Viewport restored.

Art Pet existing listing gained dog-walking discovery after BOTH official city service tabs opened: Lathrop3/Manteca4 checked walking options accepted anonymously and live. Three existing sitters/walkers rechecked from primary pages; original approval dates retained. Zero new unique businesses/independent sitters this pass. Three held legacy Lathrop records re-reviewed and remain held; no closure inference. Private audit records retained. [Evidence](research/pet-care-mobile-evening-2026-11-15.md).

P1 OPEN: additional independent sitters/walkers with explicit area/contact evidence; remaining legacy audits and real-device/resident acceptance. FB UNPUBLISHED; photo tasks and genuine-reporter pet pilot OPEN.


## November 15 — mobile return and pet-care quality (MOBILE-15 / SUPPLY-17)

LIVE: top business-detail Back to results preserves validated city/service/category/sort context.44px target and keyboard return accepted at320px without overflow; viewport restored.192tests/TypeScript/OpenNext pass; native c3b5ceffb8f572b0c009a2e9fce5f0d08c3391f5 success and exact production marker.

NEW Lathrop Animal Center municipal resource; existing Petco Manteca contact/location corrected and training discovery checked (five Manteca options). Three individually inspected unsupported Lathrop legacy records held reversibly, no closure claim; private histories/anonymous read-back accepted. No new commercial sitter qualified; ThePetYogi coverage remains held. Recheck approval date preserved. [Evidence](research/pet-care-quality-2026-11-15.md).

NEXT: individually reverify remaining legacy Lathrop pet records and expand explicit-area sitting/walking coverage; continue mobile journeys. FB UNPUBLISHED; photo tasks, genuine-reporter pilot and physical-device acceptance OPEN.


## November 14 afternoon — full mobile descriptions and pet-care supply (MOBILE-14 / SUPPLY-16)

LIVE/accepted: Read full description / Show less reveals previously clipped business scope before contact.44px control, linked aria-expanded/controls, keyboard Enter expand/collapse and retained focus/URL accepted at320px with no overflow. Pointer expansion/screenshot inspected; tested tab returned to normal1274px viewport.192regressions/TypeScript/OpenNext build pass; native cb1b61b2abc3b4ec65fa3411b1930650d2c928e5 success and exact public marker. [Evidence](research/afternoon-description-pet-care-2026-11-14.md).

Two NEW source-checked listings: Art Pet Mobile Grooming (Lathrop/Manteca) and Bone-a-Fide Dog Training (Manteca only). ExistingFreshPup expanded to explicit Lathrop coverage from dedicated primary page, approval date preserved. Duplicate guards, three private audits and anonymous read-back accepted. Actual Newest1036 (+2), Lathrop mobile-grooming6, Manteca training4, Activity and detail contact evidence accepted. No portfolios/reviews copied or credential/quality/availability claims inferred. ComfortedKitty HELD: primary coverage unestablished despite secondary-city appearance.

FB UNPUBLISHED; photo tasks, genuine-reporter pet pilot and physical-phone/screen-reader/notification gates OPEN. Next: continue exact-area pet-care supply and resident/device/outcome validation, keeping new additions distinct from rechecks.


## November 14 — dog-training discovery and two new providers (TRAIN-DISC-01 / SUPPLY-15)

LIVE/accepted: Dog training shortcut and exact dog trainer/dog trainers search mapping. Shared checked-service/city/category/share/return flows retained; broad training and company-name queries do not infer a service.192regressions/TypeScript/OpenNext build pass; native ea581bf9cd0916f629f9d7e75d8b4fbc83cb8b06 success and exact public marker accepted. Actual320px search→Martyn contact→return preserves query/category/city; MH empty view recovers to3regional records only after explicit action. Service-picker link44px; screenshot inspected, viewport reset called. [Evidence](research/dog-training-discovery-2026-11-14.md).

Two NEW source-checked providers: Breakthrough (Lathrop/Manteca) and Morada-based Martyn private lessons (Manteca/Tracy). Explicit service coverage, correct program phone, duplicate guards, private audits and anonymous read-back accepted. No credentials/quality/availability promises, boarding inference or copied photos/reviews. Regional count1034 (+2). Actual Lathrop training shortlist2; Manteca3. Activity uses actual website-check dates. Jackie primary renders no readable page: HELD.

FB UNPUBLISHED. Photo tasks, genuine-reporter pet pilot and physical-phone/screen-reader acceptance OPEN. Next: continue exact-area pet-care/grooming supply, held primary identities and genuine resident/device/outcome validation.


## November 14 — mobile listing actions and new pet-care supply (MOBILE-13 / SUPPLY-14)

DATA LIVE: Fresh Pup Pet Grooming (Manteca only) and K9 Courage Dog Training (Lathrop/Manteca/Tracy) added after primary-source identity/contact/exact-service/coverage and duplicate checks. Two private audits and anonymous read-back accepted. Actual city Newest, Manteca mobile-grooming filter5 and regional Activity/detail evidence accepted. No ordinary boarding/sitting tag for training stays; no extra FreshPup cities inferred. Aunty's held for unavailable primary/conflicting address; iLuvMyPack duplicate skipped. [Evidence](research/mobile-actions-pet-care-2026-11-14.md).

MOBILE-13 LIVE/accepted: consistent nonduplicated map destinations,44px directions/correction/return actions and titled map.191regressions/TypeScript/OpenNext build pass; source6ed6bf256b73e734d974a8c93932f359029f2a49 accepted with successful Workers Builds check and exact public marker. Actual320px detail fits; directions/correction/return targets44px, map query not duplicated and title present; keyboard Tab reaches visible-focus return link. Screenshot inspected, viewport reset called. Regional Newest1032 (+2). Northgate source-address conflict remains explicit; URL cleanup is not address validation.

FB UNPUBLISHED; photo tasks, genuine-reporter pet pilot and physical-phone/screen-reader gates OPEN. Next: checked dog-training discovery, exact-area supply and genuine device/resident feedback.


## November 13 — mobile navigation and boarding discovery (MOBILE-12)

LIVE/accepted: six mobile destinations, three columns/two rows on narrow phones, six columns from640px; Events added with city context, Messages/unread feedback and signed-out Sign in retained. New Pet boarding shortcut uses existing exact-tag evidence filter.189regressions/TypeScript/OpenNext build pass. LIVE accepted source f4efb9c35df61782b65cbe4cdb4ae70f9d471b87: Workers Builds success, exact public source marker and actual320px six readable links (48px high, two rows, no overflow);640px one row,1280px mobile hidden. Events destination retains Manteca. Lathrop and Manteca boarding shortlists each show2; actual Activity/detail contacts accepted. Final settled screenshot inspected, viewport reset called. [Evidence](research/mobile-navigation-boarding-2026-11-13.md).

DATA LIVE: existing Lathrop Veterinary Center and Northgate Veterinary Hospital corrected and newly website-checked for on-site boarding. Two private before/after audits and anonymous read-back accepted. Lathrop missing contact/facility details filled; Northgate current website restored, Drive/Avenue conflict visible. No new unique records or approval dates;1030catalog total retained. Do not infer travel areas, medical capability, quality or holiday availability.

FB UNPUBLISHED; photo tasks, genuine-reporter pet pilot and physical-phone/screen-reader gates OPEN. Legacy Lathrop Clinic identity remains unmerged pending evidence.


## November 13 — Lathrop/Manteca pet-care and multi-animal UX

SUPPLY-13 LIVE: two individually checked additions, Manteca Critter Sitters (Manteca drop-ins/dog walking) and Tyler’s Pet Boarding (Lathrop/Manteca/Tracy sitting/boarding/day care/cat care). Duplicate guards, primary HTTP200, scoped evidence, private audits2 and anonymous read-back accepted. Actual Lathrop sitting3, Manteca sitting4 and Manteca walking3 accepted; Tyler correctly absent from walking. No public phone invented for Tyler, website request route retained. [Evidence](research/pet-care-and-multi-animal-2026-11-13.md).

PET-MULTI-01 guidance implemented and locally checked: shared per-animal identity/custody reminder and whole-report reunion status explanation in comparison help/details. 187regressions/TypeScript/OpenNext build pass; LIVE source a2e5f087c8c6749d97493b6e72987cfc1f233157 accepted: GitHub Workers Builds success, exact public source marker and new notice on all four city pet views. Actual320px layout fits in measured Lathrop/Tracy/MH views; screenshot inspected, viewport reset called. Regional Newest1030 (+2). Structured individual-animal workflow/enforcement and genuine-reporter pilot remain OPEN. No production pet content, schema/RPC/RLS/security changes.

MOBILE-12 historical finding resolved by the November13 navigation release above; physical-phone/assistive-technology acceptance remains open.

FB UNPUBLISHED. Photo tasks, genuine-reporter comparison/custody/mutual-match/notification pilot and physical-phone/screen-reader acceptance OPEN. Continue exact service-area pet-care expansion; do not copy portfolios or claim availability/credentials.


## November 13 midday — first Yelp conversion live (YELP-01)

COMPLETE increment: Your Girl Friday Pet Sitting Services individually primary-checked and published for Tracy only. FAQ makes Mountain House conditional; no MH/Lathrop/Manteca coverage invented. Fresh homepage/FAQ/contact200, global name/domain/phone duplicate check, atomic editorial transaction/private audit1 and anonymous read-back accepted. Actual regional Newest1028 (+1), Tracy pet-sitting shortlist4, detail/source/contact and Activity top Nov13 website-check accepted. [Evidence](research/yelp-followup-2026-11-13.md). Data-only, no app build/deployment or UX code change.

Lathrop/Manteca pet-care supply remains P1: candidates held until primary identity/contact/exact coverage established. Mitra primary registration still does not resolve visitor access/end time; retain caveats. PET-MULTI-01 implementation OPEN. FB UNPUBLISHED; photo tasks, genuine-reporter pet pilot and physical-phone/screen-reader acceptance OPEN.


## Friday November 13, 9 AM Pacific — FRESH-01 completed, no publication changes

Bounded four-city event audit: fresh primary HTTP200 agrees for MH Friendsgiving today, Lathrop Nov17 storytime and Manteca Nov17 Dinovember. Tracy Nov14 Ornament Stroll still agrees with cached City notice; direct403 recorded as a freshness limit. Anonymous approved-event read-back and all four production event pages HTTP200. No justified correction; unchanged records were not retimestamped or presented as new Activity.

Opening sample: Wingstop/Sprouts/Sam's fresh source bodies agree; Manteca Jersey Mike's403 remains unconfirmed. Feature expiry Dec7 retained; no holiday hours or coupons inferred. Pet-care coverage remains MH3/Tracy3/Lathrop2/Manteca2 for checked sitting OR walking. Yelp leads held pending primary identity/coverage; no new listing count. Photo search rejected wrong-place/old-date results; no qualifying asset or rights established. [Sources and limitations](research/freshness-2026-11-13.md).

No application/published-data/security/deployment changes or unnecessary build. Next priority: Lathrop/Manteca pet-care lead checks, remaining exact near-term event occurrences, PET-MULTI-01. FB UNPUBLISHED; photo tasks, genuine-reporter pet pilot and physical-phone/screen-reader gates OPEN.


## November 12 night — actual listing expansion and Yelp leads (SUPPLY-12)

COMPLETE: four new individually website-checked listings live: Squeegee Dream (MH/Tracy), Exterior Prime and ASAP Electric (Tracy/Lathrop/Manteca), Manteca Animal Services (Manteca). Duplicate guards, private audits and anonymous public read-back accepted. Regional Newest1027 (+4); actual four-city Newest, A–Z search, relevant service shortcuts, details and Activity accepted. Activity labels actual website checks, not new openings. Data-only; no app build or code change. [Evidence](research/listing-expansion-and-yelp-2026-11-12.md).

YELP-01 ACTIVE: first organic Pet Sitting page reviewed for all four cities; lead inventory saved. No reviews/ratings/photos imported. All Wags primary service/contact checked but exact travel scope unestablished; HELD. Other leads require identity/contact/services/coverage and duplicate checks before publication. Near-city placement is not coverage.

FB selected four city-group posts reviewed with available comments; exact references private. P1 PET-MULTI-01 OPEN: multi-animal sightings require per-animal identity/custody before outcome claims. No imported resident posts or fabricated reports. Continue new pet-care supply checks and primary organizer checks. FB UNPUBLISHED; photo tasks, genuine-reporter pet pilot and physical-phone/screen-reader acceptance OPEN.


## November 12 late — identifying details and match refresh (PET-COMPARE-01)

Four new selected Facebook threads across four city-group views; additional Lathrop Neighborhood Watch/Downtown Manteca views reviewed. Full selected bodies: MH All comments8entries, Tracy5, Lathrop1; Manteca modal No comments yet. Tracy is a follow-up for an earlier missing case, not a new pet. Lathrop meeting windows already elapsed; no invented recap. Vendor cutoff separate from attendee event date; market lead HELD. Private references outside Git. [Evidence](research/pet-comparison-details-2026-11-12.md).

PET-COMPARE-01 code LIVE; genuine-reporter acceptance OPEN: report details now expose existing recorded markings/breed/age/sex/last-seen text/sighting area with explicit missing values and no custody/date inference. Alternate recorded area retained; differing area values both visible. Latest reporter status stays above original narrative. Match list has deliberate refresh and separately labeled successful-read time, not custody confirmation. Local actual-component harness has no network saves;320px fits, refresh44px; harness removed before build. 187tests, TypeScript and final OpenNext build pass. Existing public area projection accepted anonymously with0rows returned; no record details read. No schema/RPC/security or production content mutations.

LIVE accepted application sourcef02a9998984aad719943b917b9a29e2aca1d0633: exact public build marker and GitHub successful Workers Builds check. Updated Details to compare guidance present through actual Mountain House/Tracy/Lathrop/Manteca transitions, preserving city/status. Expanded guide at320px has document width320;390px screenshot research/nov12-late-comparison-guide-live.png inspected and emulation reset. Actual pet detail data and match refresh behavior remain local component/source acceptance because no genuine public report was manufactured; real-reporter production read/compare/custody/mutual-match/refresh, physical-phone and screen-reader acceptance OPEN. No schema/RPC/security or production content writes. Native dashboard version/duration not read.

FB UNPUBLISHED; photo tasks and genuine-reporter pet pilot OPEN, including signed-in comparison/custody/mutual-match/read-refresh, physical-phone and screen-reader acceptance. P1: real reporter and organizer-source checks; P2: generic lost-item source continuity/private handoff and official meeting recaps.


## November 12 evening — match recovery and custody handoffs (PET-RECOVERY-01)

Three newly detailed Facebook posts plus continued Tracy thread across four city-group views. MH library event, Lathrop seasonal offer and Manteca shared-animal post opened with explicit No comments yet; Tracy All comments13visible/14displayed, partial. Original embedded Manteca source comments and image context unverified. Offers/intended animal-services requests do not prove custody. Leads HELD, no resident content or reports imported. [Evidence](research/pet-match-recovery-2026-11-12.md).

PET-RECOVERY-01 code LIVE; genuine-reporter acceptance OPEN: failed match changes preserve loaded cards/candidate draft, pause mutation controls and offer read refresh before retry; loading failures distinct from empty results. Custody guidance separates intended collection from confirmed handoff. Reporter fields disabled while saving; Archive and Confirm reunion actions explicitly named. Local actual-results harness simulated conflict/recovery with no network saves;320px fits and refresh44px. Harness removed before build. 183tests, TypeScript and final OpenNext build pass; authenticated mutation/in-flight fieldset validation remains in genuine-reporter pilot.

LIVE accepted sourcef42a9cfb01bbf0ed547689542dd116824ea2edf4: exact public build marker and GitHub successful Workers Builds check. New handoff distinction verified on Mountain House, Tracy, Lathrop and Manteca public pet views through actual city transitions. Native comparison guide remains usable;320px viewport/document both320, summary48px.390px screenshot research/nov12-evening-handoff-guide-live.png inspected; emulation reset. No production pet/match content created. Mutation recovery is local component acceptance, not a genuine-reporter production save; authenticated save/refresh/conflict/pending-fieldset/notification and physical-device acceptance remain OPEN. Native dashboard version/duration not read.

FB UNPUBLISHED. Photo tasks, genuine-reporter pilot and physical-phone/screen-reader acceptance OPEN. No schema/RPC/security or production pet-data changes. P1: genuine reporter conflict/custody/notification acceptance and primary checks for held provider/event candidates.


## November 12 — pet custody time and match review (PET-GAP-01)

Five additional selected Facebook posts reviewed across four city-group views: MH travel referrals All comments7entries; Tracy reported-safe update15visible/16displayed and missing-cat follow-up9visible/12displayed, both partial; Lathrop service offer and Manteca event notice opened with explicit No comments yet. Full selected bodies read. Private source ledger outside Git; no resident content imported. Gaps: private referral continuity, prominent reported closure, explicit mobile service radius and separate ticket cutoff/doors/start. Provider/event candidates HELD for primary/duplicate checks. [Evidence](research/pet-custody-review-2026-11-12.md).

PET-GAP-01 code LIVE; genuine-reporter acceptance OPEN: changing animal progress clears old observation time; actual required input verified. Secured→lost cannot retain possession/time. Latest reporter custody/status now precedes original narrative; dates for confirmation, observation and contact distinct. Match links jump to latest status; comparison guide keeps ownership/pickup details private and avoids equating match/contact with reunion. Public expandable guide added. Temporary local-only QA route removed before build. 180tests and TypeScript pass; final OpenNext build passed. No schema, credential or production pet data changes.

LIVE accepted application source30a2bf6da0359c2d49842217962f430f0451d120: exact public build marker and GitHub successful Workers Builds check. Public comparison/custody guide present across Mountain House, Tracy, Lathrop and Manteca; actual city transitions preserve city/status. Native details expansion accepted.320px viewport/document both320, summary48px tall;390px proof research/nov12-pet-custody-guide-live.png inspected, temporary emulation cleared. No public pet records were fabricated to exercise signed-in management: observation reset and summary/match behavior remain local-only acceptance, with genuine-reporter pilot OPEN. Native dashboard version/duration not read. No schema/RPC/security or production pet-data mutation.

OPEN: genuine-reporter pilot and physical-phone/screen-reader acceptance; photo location/date/reuse tasks. FB UNPUBLISHED, no messages or fabricated engagement. Next P1: genuine reporter custody/match/conflict/notification acceptance and independently check held providers/events. PET-GAP-01 remains partially open until pilot criteria pass.


## November 12 — continued Facebook review and Activity streams (ACT-02)

Four additional selected posts reviewed across four cities; full bodies expanded. Manteca All comments nine entries read; Tracy All comments eleven visible entries versus12displayed, so partial. MH donation comments/fulfillment and Lathrop promotional comment completeness unresolved. No all-group coverage or demand claim. Private references outside Git; no resident identities or content imports. Findings: donation fulfillment/pickup lifecycle (DONATE-GAP-01, discovery), tentative pet matches/custody/last reporter update (PET-GAP-01), independently checked service areas (GEO-GAP-01), and genuine discussion discovery.

ACT-02 LIVE accepted:  working Activity stream filters query before latest40cap; city and stream persist together. Existing moderation/publication/date/status guards retained. All four local Discussions views genuinely empty; Manteca Events six records, Pet reports empty with relevant recovery.320px fits, five44px controls.176tests and TypeScript pass; final OpenNext build passed. [Evidence](research/facebook-activity-streams-2026-11-12.md).

LIVE accepted source9dc3596e50ea470054486741c6fb155464dd102d: exact public build marker and GitHub successful check. Production Discussions filters accepted for Mountain House, Tracy, Lathrop and Manteca; each shows a genuine empty state with city-preserving recovery. Manteca Events shows six eligible event records; Pet reports is empty with /lost-and-found?city=Manteca recovery. Listing stream shows40items with dated website-check labels and applicable coverage. At320px all five stream targets44px high; document scroll width305px within320px viewport (no overflow).390px screenshot research/nov12-activity-streams-live.png inspected; temporary viewport cleared. Native dashboard signed out, no native version or duration asserted. No production content/data writes.

Facebook UNPUBLISHED; no fabricated posts/comments/ratings/counts or production content writes. Photo tasks, genuine-reporter pet pilot and physical-phone/screen-reader acceptance OPEN. Next priorities: P1 provider candidate primary-source/duplicate checks and tentative match/custody acceptance; P2 DONATE-GAP-01 discovery before any marketplace build. Validate wanted/offered, reserved/collected/fulfilled/expired state needs and private pickup handling with genuine participants; no invented fulfillment, safety certification or public pickup address. Continue remaining thread coverage.


## November 12 — Directory Newest approval ordering (DIR-NEW-01) and Facebook gap review

DIR-NEW-01 LIVE accepted: Newest previously sorted created_at only, burying imported records approved later, and had no unique pagination tie-breaker. Newest approved now uses recorded verified_at DESC NULLS LAST, then created_at DESC NULLS LAST and id ASC. Legacy records without approval timestamps follow by creation date with explicit caveat; missing dates not invented. A–Z remains default. All query sorts gain final unique-id ordering. Newest cards display recorded approval or clearly labeled legacy creation date. Dual approved+verified gate and four-city/recorded-coverage scope preserved. Activity uses the same actual approval timestamp and latest approval/check deduplication so a later approval cannot hide behind an older website check. No production listing, approval, post or engagement written.

174tests/TypeScript pass. Isolated real moderation-function test proves an old pending record approved later sorts first, tied pages stable, unpublished row hidden. Public baseline compared against ten actual local views (A–Z/Newest × regional/four cities): first20IDs match exactly for each. Regional Newest load20→40 matches expected40IDs with40unique. Current scope counts regional1023/MH117/Tracy398/Lathrop286/Manteca393 include overlapping service areas, not unique summed customers. Final OpenNext production build passed. LIVE accepted source3e24821ba78a379cc8f950a986238c6e0645d1ce: exact public marker with explicit verify query and actual production behavior. All ten live first pages (A–Z/Newest × regional/four cities) matched baseline20IDs. Newest pagination in every one of the five scopes matched40expectedIDs with40unique each.320px viewport/document both320; recorded approval date displayed. Screenshot research/nov12-newest-approved-live.png inspected; emulation cleared. Activity still shows today’s four check records first; no approval cards present in current40, so the approval label behavior is established by isolated regression rather than invented production activity. [Evidence](research/directory-newest-2026-11-12.md).

GROWTH-GAP-01 review recorded in research/facebook-gap-review-2026-11-12.md. Founder’s100kgroup-membership estimate is unverified, overlapping and not active-user demand. Highest priorities: dependable freshness/contact outcomes; ACT-02 functional stream filters so genuine conversations can be found; opt-in follow/reply/notification journeys with physical-device acceptance; genuine resident pilot; clearer local imagery with reuse rights. Existing comments/DM features do not prove community liquidity. No fake posts, comments, ratings or counters. FB UNPUBLISHED; no outreach/permission requests. Photo tasks and genuine-reporter pet pilot OPEN.


## November 12 — Activity feed freshness gap (ACT-01)

Root cause confirmed in source: Activity queried businesses.created_at only, so later listing_checks never moved a listing into recent activity; it also retained Brentwood and unscoped regional queries. ACT-01 LIVE accepted: dynamic Activity reads actual public checked_at records joined to approved+verified businesses, distinguishes Website checked from Listing added, carries applicable service-city context and merges one latest item per listing. Latest40items, not historical edit log. Four-city scope includes outside-base businesses only through recorded coverage. Approved/current events, moderation-safe posts and active lost/found reports retain their actual record dates. No invented posts, comments, residents, testimonials or engagement counts; no data writes.

Local public-data read-back and actual all-city page show today’s Aappakadai, Dhaba, Magic Wand and Rasoi checks first. All four city filters retain applicable providers; Brentwood control absent.320px no document overflow.172tests (three new date-order/deduplication/label-context checks), TypeScript and final OpenNext build pass. LIVE accepted source9fa397756669a9be6b994caa156345c00a081a6d: GitHub successful check and exact public build marker. Production regional feed40items; today’s four rechecks first with Checked Nov12dates and zero Brentwood filter links. All four live city views accepted after waiting for the actual city subtitle; an early transition read was discarded.320px width fits. Screenshot research/nov12-activity-freshness-live.png inspected; emulation cleared. Native dashboard remained signed out, no native version/duration asserted. [Evidence](research/activity-freshness-2026-11-12.md).

Founder reminders applied to OPERATIONS: no guessing/unsupported completion claims, no fabricated engagement, and cross-surface acceptance before calling listing work complete. ACT-02 follow-up: feed stream filters and genuine discussion discovery; event corrections/replies/status revisions require explicit change timestamps/history before being presented as fresh activity. Do not infer updates from text or fabricate audit entries. FB UNPUBLISHED; photo tasks and genuine-reporter pet pilot OPEN.


## November 12 — accessible mobile categories and four-city freshness

MOBILE-11 LIVE and accepted: labeled native Category selector replaces sideways mobile category chips below lg. All ten existing choices are available, with16px text and44px target; unusual explicit legacy category remains displayed. Existing desktop sidebar unchanged. Actual320px Home Services/plumbing→Pet Services retains Manteca/queryMW/name sort and removes incompatible plumbing; All categories retains Manteca/text.320px viewport/document equal.169tests, TypeScript and final OpenNext build pass. LIVE accepted source7020428b4a384c9ca94f3f74aca059c61f7885b3 via matching public build marker and actual production category transitions.320px select44px high/16px text, ten options, no document overflow; Pet Services/All retain Manteca/queryMW/name sort and drop incompatible plumbing. Screenshot research/nov12-mobile-category-live.png inspected; emulation cleared. Native dashboard signed out, so native version/build duration not independently read; no login/agreement attempted.

FRESH-08 complete: Aappakadai MH, Dhaba Tracy, Rasoi Lathrop and Magic Wand Manteca rechecked from primary sources. Four scope/date updates with private before/after database audits and anonymous public read-back. Expanded live FAQs establish Dhaba advertised MH/Tracy/Lathrop coverage and Rasoi Lathrop/Manteca; recorded with exact-address delivery/catering caveats, not availability promises. No new business rows, tags, contact changes, owner or quality claims. Magic Wand promotion terms and walk-in address remain unconfirmed. [Evidence](research/mobile-category-freshness-2026-11-12.md).

Facebook UNPUBLISHED; photo exact-location/date/reuse tasks, genuine-reporter pet pilot and physical-phone/screen-reader acceptance OPEN. Continue Lathrop/Manteca pet-care supply gaps and upcoming organizer checks.


## November 11 — clear search without losing local context; pet-care rechecks

MOBILE-10 LIVE and accepted: explicit44px Clear search text action in mobile and desktop search forms. Clears only text via existing filter helper, cancels pending debounce and returns focus to the same input. City/category/exact service/sort retained. Native WebKit cancel decoration hidden in favor of the named control. Actual320px Manteca plumbing clear retained filters and input focus; rapid type/clear did not restore the discarded query. Desktop clear/focus accepted.169tests, TypeScript and final OpenNext build pass. LIVE accepted sourceb2c33681b03441a5aaa4845ab2d405e607291615; native version72f39c8c Ready1m32s; public build marker matches. Live44×44px clear action restores blank focused input and Manteca/Home Services/plumbing/name sort;320px document equals viewport. Hydrated390px screenshot research/nov11-clear-search-live.png inspected: one clear icon plus separate search action. Temporary emulation cleared.

FRESH-07 complete: three existing pet-care providers rechecked with fresh first-partyHTTP200 — iThink Pet (all four cities), Acti-Kare (MH/Tracy/Lathrop), Growls N Meows (MH/Tracy/Manteca). Check notes/dates updated with private original-row database audits and anonymous public read-back. iThink text-only contact and travel/holiday-fee caveat explicit; no fixed quotes or holiday availability claims. Unnamed cities remain excluded; no new providers counted, business rows/tags/coverage unchanged. [Evidence](research/clear-search-pet-care-2026-11-11.md).

Facebook UNPUBLISHED; photo exact-location/date/reuse tasks and genuine-reporter pet pilot OPEN. Physical-phone/screen-reader acceptance OPEN. Continue Lathrop/Manteca pet-care supply research without inflating existing records.


## Tuesday November 10, 9 AM Pacific — FRESH-01 scheduled refresh complete

Corrected Tracy Ornament Stroll to November14,2–5PMPacific, replacing the published noon–9PM window. The current City notice agrees in its header, body and When section. Fresh direct HTTP200, duplicate/record check, conditional single-row update, private excluded local before/after audit, anonymous public read-back and live calendar200 accepted: DTSTART20261114T220000Z / DTEND20261115T010000Z. No app change or rebuild required; source16109db remains deployed. [Sources, scope and acceptance](research/freshness-2026-11-10.md).

Reviewed near-term events across all four cities: MH teen nature domes Nov10,5–6PM; Manteca reptiles Nov10,3:30–4:30PM; Lathrop Veterans event Nov11,11AM with unknown end; Tracy stroll corrected. Other three rows unchanged; source-access freshness limits recorded. Reviewed one existing opening/store notice per city; no supported closure/date change found in that bounded sample. Feature review window remains Dec7; past events remain archived automatically. No whole-calendar or whole-catalog freshness claim.

Coverage priorities: pet sitting/dog walking each have2checked records in Lathrop/Manteca versus3in MH/Tracy; next supply research targets those gaps. These counts mean dated website evidence, not availability or independent credentials. New image search did not establish real2026MH/Manteca exact-location and reuse evidence; no asset replaced. Facebook UNPUBLISHED, photo tasks and genuine-reporter pet pilot OPEN. Next: verify Nov13–18 events before Friday cycle, expand Lathrop/Manteca pet care and retain exact coverage checks. Dedicated database event-audit storage remains a follow-up; this correction has local excluded before/after history, not a new database audit table.


## November 9 late evening — visible mobile city choices and four-city rechecks

MOBILE-09 LIVE and accepted: all four city links plus All four cities are visible without horizontal scrolling. Two-column narrow-screen layout, full-row regional action, 44px minimum targets, named navigation, selected checkmark/aria-current and visible keyboard focus. Existing category/service/sort URL behavior retained. Local320px document width320px; all five targets44px high, individual city widths140px. Actual Manteca→Tracy click retains Home Services/plumbing/name sort. Local390px screenshot inspected.169tests, TypeScript and OpenNext production build pass. LIVE accepted source16109db1b7811ef1558dd37ce479c411c5eb23ae; native versioneef44f9a Ready1m35s; public build marker matches. Live320px document/viewport both320, all five links44px high; actual Manteca→Lathrop click retains Home Services/plumbing/name sort. Live390px screenshot research/nov9-visible-city-options-live.png inspected; emulation cleared.

FRESH-06 complete: THub Cafe (Mountain House), Van’s Ace Hardware (Tracy), Vince Haro Hauling (Lathrop), Warren’s Heating & Air Conditioning (Manteca) rechecked November9Pacific. Four dated scope/field updates with original-row private audit and anonymous public read-back. Primary source URLs and limits in research/visible-mobile-cities-2026-11-09.md. Warren’s conflicting street addresses stay unpublished; Vince coverage remains Lathrop/Manteca/Tracy only. Business records, service areas and tags unchanged; no new providers counted. Holiday availability and photo reuse unconfirmed.

Facebook UNPUBLISHED. Real2026 photo location/rights tasks, genuine-reporter pet pilot, physical-phone and screen-reader acceptance OPEN.


## November 9 afternoon — enforce the four-city regional browsing boundary

MOBILE-08 LIVE and accepted. All Cities now means locations in Mountain House/Tracy/Lathrop/Manteca OR outside-city providers with listing-check coverage explicitly naming at least one launch city. Label changed to All four cities. Regional scope is retained through search, service filters and pagination; existing direct city URLs remain readable. No rows deleted/unpublished and no evidence/approval gates weakened.

SQL/local acceptance:1,023regional records including46covered outside bases;839unscoped legacy rows excluded. These are inventory counts, not fresh-check counts. Local unique San Jose legacy search returns0regionally and1via explicit San Jose URL; iThink remains discoverable through recorded coverage.169tests, TypeScript and final OpenNext pass. Accepted final sourcefdd3419013b93903a36160d46f8743b03b219731; native version83d6ab65 Ready1m47s; public marker matches. Production count1,023; pagination20→40 with40unique listing IDs. Legacy-name search0regional results; covered iThink provider1result. Live320px document width equals viewport. Regional proof research/nov9-regional-directory-live.png and contact proof research/nov9-mobile-contact-live.png inspected. Emulation reset. [Evidence](research/four-city-directory-scope-2026-11-09.md).

Same FRESH-05 four-record recheck below; no extra providers counted for this scope fix. Facebook UNPUBLISHED; photo exact-location/reuse-rights tasks, genuine-reporter pet pilot, physical-phone and screen-reader acceptance OPEN.


## November 9 afternoon — mobile contact actions and four-city rechecks

MOBILE-07 contact release LIVE and accepted. Shared contact actions use full-width narrow-screen buttons, business-specific accessible labels and validated HTTP(S)/telephone destinations. Malformed links omitted; missing details get a plain fallback. Detail sidebar phone/website links use the same helpers. Request-first and exact checked text-only channels preserved; no automatic message body. Scope is shared actions and detail sidebar, not a full application-link audit.

167tests, TypeScript and final OpenNext build pass. Local390px request action310px wide/44px high;320px no overflow. Handyman request-first order and iThink Pet sms destination accepted without activating either. New tests cover bad protocol/credentials/app-parameter rejection, ordinary phone/extension normalization, omitted malformed contacts and named accessible links. Accepted contact sourcee6c1ffed4612ea326fac284a2b4c7d821ff6ad6c; native versiona4c8e50a Ready2m15s and public marker match. Live JVS phone link tel:+12092295487 with named target310px wide/44px high at390px; screenshot research/nov9-mobile-contact-live.png. No call/text activation. Explicit international country codes are preserved; superseded fca4f6d native build canceled before deployment while this edge case was corrected and rebuilt.

FRESH-05 complete: Tabla Niketan (Mountain House), Harbor Freight #516 (Tracy), JVS Plumbing (Lathrop) and MW Plumbing (Manteca) checked against current primary sources. Four scoped check dates/notes/fields updated with private original-row audits, SQL and anonymous public read-back. Exact city limits retained; MW PO box remains mailing only, Tabla phone not invented, JVS Sunday wording is unresolved. Business records, tags and service areas unchanged; no new/duplicate rows or credential/availability claims. [Evidence and sources](research/mobile-contact-actions-2026-11-09.md).

Facebook UNPUBLISHED; real2026 exact-location/reuse-rights photo tasks and genuine-reporter pet pilot OPEN. Physical-phone and screen-reader voice acceptance OPEN. Continue resident usability and bounded oldest-source rechecks without full-catalog freshness claims.


## November 9 — local-first mobile search recovery; four more listing checks

MOBILE-06 LIVE and accepted. Compact named no-results region prioritizes removing text while retaining city/category/exact service, broadening to category services within that city, then browsing all city listings. Other cities is a separate explicit action; no unfiltered self-loop. Full-width mobile recovery links, missing-business suggestion and coverage caveat retained. Top-level Clear all remains an explicit global reset.

165tests pass (two new four-city recovery/self-loop regressions), TypeScript and OpenNext build pass. Local action routes retain Manteca correctly;320px width matches viewport and actions are44–66px tall. Accepted source4842dd1cfa2413943d99317b4b3a73b65966ca93; native version53d03f74 Ready in1m31s; public build marker matches. Live Manteca remove-text route retains Home Services/plumbing; all-city-listings recovery retains Manteca and resets category. Live empty region at320px has no document overflow and smallest link target44px. Screenshot research/nov9-local-empty-recovery-live.png inspected; temporary emulation reset.

FRESH-04 complete: Aappakadai (Mountain House), Home Depot #1020 (Tracy), Rasoi (Lathrop) and Watermill Express Main & Alameda (Manteca) rechecked against primary pages. Four check dates, scoped notes and compared fields updated, with private before/after audits and anonymous public read-back. Store locations do not establish delivery/contractor coverage; station water marker does not confirm ice; stock, dietary/quality, current operation and holiday hours remain unconfirmed. Business records/service areas/tags unchanged; no new/duplicate rows. [Evidence and sources](research/local-empty-recovery-2026-11-09.md).

Facebook UNPUBLISHED; real2026 exact-location/reuse-rights photo tasks and genuine-reporter pet pilot OPEN. Physical-phone/screen-reader acceptance OPEN. Continue oldest-source rechecks and resident workflow improvements without full-catalog freshness claims.


## November 9 — preserve mobile results on loading failure; four more rechecks

MOBILE-05 LIVE and accepted. A failed next-page request now preserves existing listing cards/contacts and the current offset, with Try loading more beneath them. Pending retry remains visible and disabled with Trying feedback; success clears the message. Initial-load errors keep their separate Try again flow. New filters clear prior failures; stale-response sequence checks retained.

Local browser fixture:20 loaded cards remain on offset20 failure; delayed retry keeps20 and disables its control; retry adds exactly one, total21, and removes recovery message. Initial failure correctly shows zero cards/initial retry. Fictional local-only fixture removed by reload; no production data or outcomes created. Final163tests, TypeScript and OpenNext build pass. Accepted source2d899cdd50a8c7b80c6a4632c3c82542d2f3521a; native versionf60647bb Ready in2m27s; public build marker matches. Live All Cities pagination expanded20→40, with40 unique listing IDs and status Showing40. Document width matches390px/320px viewports. Failure/retry proof remains explicitly local; no outage simulated on production. Emulation reset. [Local failure proof](research/nov9-pagination-failure-local.png).

FRESH-03 complete: Aapli Marathi Shala (Mountain House), Roto-Rooter Tracy, Knights Plumbing (Lathrop) and Raunak Bazar (Manteca) rechecked against current primary pages. Four dated checks and private before/after audits saved; anonymous public read-back accepted. Service areas/tags retained; Roto-Rooter does not claim a street office; Knights contact/map-location discrepancy disclosed. Class seats/schedule, holiday response, festival stock, credentials and photo rights remain unconfirmed. No duplicate/new business rows. [Evidence and sources](research/pagination-recovery-freshness-2026-11-09.md).

Facebook UNPUBLISHED; exact-location/reuse-rights photo tasks and genuine-reporter pet pilot OPEN. Physical-phone/screen-reader acceptance OPEN. Continue resident reliability fixes and bounded oldest-source rechecks; do not label the full catalog freshly verified.


## November 9 — resident-first mobile directory and four-city freshness

MOBILE-04 LIVE and accepted. Mobile search uses 16px text and a search keyboard hint; submit clears the pending debounce. Added the existing sort choices to mobile, preserving city/category/exact service. Searches explain relevance ordering. Owner claims now follow resident contact actions and corrections, with unique accessible business labels; listing titles gain full width.

Local 390px: Newest retained Mountain House/Home Services/handyman, then city switches Manteca/Lathrop/Tracy retained the same service/category/sort. Keyboard Matt search retained Tracy and service; relevance label visible. 320px has no document overflow. All 163 tests, TypeScript and OpenNext build pass. Accepted source 191edac1846af2a6e4bdeec117707e895e7a6e14; native version 27728d36 Ready in 1m46s; public build marker matches. Live 390px title width increased from 237.75px to 316px, search font from 14px to 16px. Sort changes and city switches across all four cities retained the exact category/service/newest order; Enter search retained city/service/query and showed relevance label. Live 320px document width equals viewport. Refreshed November 9 evidence and request-form-first contact visible; claim remains below contacts. Screenshot research/nov9-resident-mobile-card-live.png; emulation reset.

FRESH-02 bounded recheck complete: four existing records, one base in each city—Mountain House Handyman, American KeyTech (Tracy), Molly Maid (Lathrop), Cleaning Authority (Manteca). Compared primary contact/location/service information; refreshed check dates and scope notes with private before/after audit, then anonymous public read-back. Retained exact service-area limits, request-form-first contact and credential/availability disclaimers. No new businesses or invented expanded coverage; these four checks do not establish that every listing is current. [Evidence and sources](research/mobile-directory-freshness-2026-11-09.md).

Facebook UNPUBLISHED. Photo exact-location/reuse-rights tasks and genuine-reporter pet pilot OPEN. Physical-phone/screen-reader validation OPEN; continue bounded oldest-evidence refreshes and resident task improvements.


## November 9 — mobile sharing feedback and copy recovery

SHARE-03 mobile feedback increment LIVE: shared action feedback gives immediate Copying/opening state, locks repeated taps while pending, ignores stale results after the share target changes, and places persistent atomic status beside the action buttons. Full-width mobile actions and 16px fields; denied clipboard exposes Select link/text with full manual selection. Native cancellation never copies; native completion asks residents to confirm sending in their chosen app. Safe canonical payload boundaries retained.

Validation: 163 tests, TypeScript and OpenNext build pass. Local 390px delayed/denied/success clipboard fixtures verify exact safe payload, pending disable, full selection and honest feedback. Native cancellation/completion mocked locally; no message or post sent. Business safe field and fallback accepted at 320px without overflow. Fixtures and viewport overrides removed after QA. Physical-device, real OS clipboard/share-sheet and screen-reader acceptance remain OPEN.

Accepted app source a836ef8b8753fc1c5426688ca5cd193d07933e06; native deployment 26928c94 Ready in 2m40s (build e8a8b21f-bf58-4bf5-89c3-9e64f3f598e2); public build marker matches. Live shortlist link/text and business copy feedback accepted; both 320px layouts have no document overflow, mobile fields 16px, shortlist copy target 44px high. Automatic copy API feedback verified; physical OS clipboard acceptance remains separate. Screenshot research/nov9-mobile-share-feedback-live.png. Historical pre-guard source 3b57e30 was blocked by the persisted central command (missing release:check), with no deployment from that build. Next: physical-phone copy/share and screen-reader acceptance; retain resident freshness/correction priorities. Facebook UNPUBLISHED. Photo location/reuse-rights tasks and genuine-reporter pet pilot OPEN. No new provider checks claimed. [Evidence](research/mobile-share-feedback-2026-11-09.md).


## November 9 — safe business sharing and stale-release protection shipped

SHARE-02 COMPLETE: business share links use a validated public UUID and optional supported city only. Search, return destinations, tracking and fragments are excluded. Residents see explicit Copy business link, persistent status feedback, busy states and a selectable manual-copy fallback. Device-share cancellation never silently copies. No automatic posting.

Accepted source ee872dbe2131fbcae760af3ef7fa7135caee8352; guarded native deployment e7b2d059 Ready in 1m36s; public build marker matches. 163 tests and final OpenNext/TypeScript build pass. Expanded layout fits 320px/390px and desktop. Exact copy payload and rejection behavior are tested; manual clipboard fallback verified. Automatic OS clipboard integration and physical-device sharing remain acceptance items because automation clipboard readback was inconsistent.

DEPLOY-02 COMPLETE: observed an older revision redeployed and removed newer release features. Current source restored. Persisted Cloudflare build and deploy commands now run release:check before each operation; it fetches main and compares protected application paths, permits docs-only differences, and fails closed if verification is unavailable. scripts/** added to build watch paths. Current-source guarded retry passed; local Git fixtures cover stale source rejection, current source, docs-only changes and unavailable origin. Delivery timing/root cause remains unproven.

Next: physical-device copy/share acceptance and continued resident workflow improvements. Facebook UNPUBLISHED. Photo location/reuse-rights tasks and genuine-reporter pet pilot remain OPEN until their acceptance criteria pass. No provider records freshly rechecked this increment. [Evidence](research/safe-business-sharing-2026-11-09.md).


## November 9 — shareable city/service shortlists shipped

LIVING-03 COMPLETE: sourceadc6b86/native9265c5a4 Ready2m36s; live build marker matchesadc6b866e61f1149bb3cce6a8cd58736e2625ff2. Directory Share disclosure offers Copy link, Copy suggested text, selectable fallback fields and optional device share menu. Stable public /shortlists/{city}/{optional-service} routes render current shared DirectoryBrowser results, not frozen provider counts. City navigation derives from the route and preserves the exact service. Payload contains only supported city/service, excluding search text/sort/account context; no automatic posting or endorsement/availability guarantee.

Local+live acceptance:160tests and final OpenNext/TypeScript pass. Manteca/window-cleaning copied exactly to https://www.moholocal.com/shortlists/manteca/window-cleaning and opens2current options; simulated private-example q/newest state omitted. Suggested text copied with evidence limits. Live service-preserving switch to Tracy works; local top-nav switches also pass for Mountain House/Lathrop. City-only Manteca share URL/label/navigation accepted. Four public service routes and city-only route200; unknown service404; local retired city/extra path404.390px no document overflow. City/service OG title, URL, description, own-logo image and canonical emitted; local facebookexternalhit request confirms head metadata. Share utility views noindex/follow, not sitemap duplicates. Actual Facebook cache/native-device sending untested; no composer, debugger/rescrape, post, message or new permission used. [Evidence](research/shareable-shortlists-2026-11-09.md); screenshot research/nov9-share-shortlist-live.png. Emulation reset.

Next SHARE-02 P1: existing business ShareButton still copies window.location.href, which can include directory returnTo/search context. Apply canonical business-ID/city-only URL sanitization and explicit copy-failure feedback before broadening sharing elsewhere. Keep separate from approved shortlist payload, which is already allowlisted. Existing architecture, listing evidence, correction flows and moderation preserved. Facebook UNPUBLISHED; photo rights/location tasks, genuine-reporter pet pilot and physical-phone/genuine resident acceptance OPEN.


## November 9 — saved correction receipts and living-directory alignment

LIVING-02 SHIPPED: source1b4fbb5/native0be44461 Ready2m15s; live build marker matches1b4fbb59964e7814a93f888e9e7641538031375a. API already returned saved submission_id and needs_review=true; UI now consumes that exact contract. Receipt displays actual saved reference, pending review, Return to listing with affected city, and Suggest another change retaining listing/city. No claim of approval, publication or new status-tracking page. Missing/malformed receipt or interrupted after-send requests stay uncertain, retain form contents and block immediate duplicate sending. Before-send failures remain recoverable. No automatic retry or new API/schema/security permissions.

158tests pass including Worker→validator contract, invalid/missing references, safe listing return and rendered receipt. Final native build passes; latest local TypeScript passes.390px actual component fixture fits, clearly labeled example/no report sent. Live correction form still retains Manteca/read-only canonical listing URL. No synthetic report submitted; real resident saved-receipt/review acceptance remains OPEN. [Evidence](research/correction-receipts-2026-11-09.md); research/nov9-correction-receipt-fixture.png is a LOCAL FIXTURE, not an actual request. Emulation reset.

Founder alignment12:17AM: residents enjoy Facebook groups; MoHoLocal should earn repeat use through useful continuing records and actions, without requiring migration. OPERATIONS updated: find local services with explicit coverage/contact/check dates, current events/openings, persistent pet progress and moderated corrections; voluntary sharing supports discovery. Next build LIVING-03: resident-facing shareable city/service shortlists with clear evidence context, reusing existing directory filters and safe URLs; inspect existing sharing before adding duplicate infrastructure. Do not auto-post, carry private search text or publish campaigns. FB UNPUBLISHED. Photo rights/location tasks, genuine-reporter pet pilot, physical-phone and genuine resident/owner acceptance OPEN.


## November 9 — resident listing corrections shipped

LIVING-01 COMPLETE: source02055f6/native36f178cd Ready1m36s; live build marker matches02055f6d4ad3e112f9d19c1332e397768a85decf. Directory cards expose business-specific Suggest a correction links. Report route loads only approved/public business context, pre-fills name/reference and affected city; detail links also retain resident city. Focused correction form hides unrelated submission types, supplies source/date guidance, labels fields, includes a read-only listing URL and returns Back to the business. Existing confirmed-account gate and manually reviewed business_update endpoint retained; no direct listing edits, auth/schema/permission changes.

Acceptance: local+live Manteca card → Luminate form retains Manteca rather than Lathrop office, correct summary/business UUID/canonical listing URL. Live390px has no document overflow; readOnly=true. Local signed-out fields disabled, sign-in return includes business/city; helper regression checks prove existing safeReturnTo preserves context. Invalid/missing IDs404; repeated city ignored with valid office fallback. General event form still has ordinary submission-type choices.155tests and final OpenNext/TypeScript pass. No report or synthetic participation submitted. UI prefill/read-only is convenience, not proof that resident-supplied corrections are true. [Acceptance](research/listing-corrections-2026-11-09.md); screenshot research/nov9-listing-correction-live.png. Emulation reset.

Next build: LIVING-02 — improve correction confirmation with a returned request reference and a clear return to the original listing; audit existing API response/own-request visibility before promising tracking. Continue evidence-backed freshness through established twice-weekly workflow. Facebook UNPUBLISHED. Photo rights/location tasks, genuine-reporter pet pilot, physical-phone and genuine resident/owner acceptance OPEN.


## November 9 — mobile search redesign shipped

UX-06 COMPLETE: sourcea8b67b3/nativeec0ba5ab Ready2m6s; live build marker matches source. At390px with scrollY0, search starts318px down (previous1354px). Mobile search/city/category filters precede an expandable service chooser; keyboard Enter opens it, selecting Pest control retains Manteca, closes chooser and returns3. Local320px and390px have no document overflow; desktop service links remain visible with mobile toggle hidden. Optional outcome prompt moved beside its form below results.152tests and final OpenNext/TypeScript pass. [Acceptance](research/mobile-search-redesign-2026-11-09.md); screenshot research/nov9-mobile-search-live.png. Emulation reset.

All16operating roles are current in OPERATIONS, including Growth/Community Marketing/Monetization, editorial freshness, community/pet operations, data quality, security/privacy, analytics and release ownership. Build-first execution: ship a concrete resident improvement, verify it, then update plans. No repeated unchanged Search Console/provider-count passes this increment.

Next build: LIVING-01 P1 — expose the existing listing-correction route from directory cards and improve the specific business handoff, so residents can flag stale contact/service details without finding a buried detail-page action. Existing report-listing route redirects to moderated business_update submission; extend that flow, do not create duplicate reporting infrastructure. Audit actual handoff before implementation; no fake production submissions. Ongoing supporting curation/freshness continues through established workflow.

Facebook stays unpublished. Photo rights/location tasks, genuine-reporter pet pilot, physical-phone and genuine resident/owner acceptance OPEN. Existing Next.js/Cloudflare/Supabase architecture retained. No auth/schema/private-data or monetization activation changes.


## November 9 — build-first execution and mobile directory sprint

Founder direction: stop repetitive status loops and continue building the living directory. Updated all16MoHoLocal role responsibilities through the OPERATIONS execution mandate: this chat owns product, engineering/architecture, UX, research/curation, openings/events, licensed imagery, community/pets, growth/SEO/monetization, data quality, security/privacy, QA/release, planning and resident outcomes. Retain the existing stack and publication boundaries.

UX-06 P1 IN PROGRESS: phone search was1354px down on the window-cleaning shortlist at390px. Move search/city/category above services; replace always-expanded mobile services with an accessible Browse/Change/Hide chooser, retain visible desktop services, collapse on service selection, keep exact city/service links. Move optional outcome prompt beside its form below results. No data/auth/API changes.152tests pass; final build/local/native/live acceptance pending. Next build work should improve resident task completion and living-directory freshness, not repeat unchanged Search Console/provider-count checks. FB unpublished; photo tasks, genuine-reporter pet pilot and physical-phone acceptance OPEN.


## November 8 — landscape expansion and launch monitoring

DATA-22 COMPLETE: published P&N Landscaping & Hardscaping with explicit official four-city coverage, public phone, installation scope and no inferred office.94dated website checks total. Routine lawn maintenance is unconfirmed. Duplicate guards passed; Villanueva/Golden Valley Materials already existed and were not duplicated. Live landscaping shortlists include the new provider: Mountain House9/Tracy9/Lathrop6/Manteca6. Detail fits390px without document overflow; screenshot research/nov8-landscape-provider-live.png. [Evidence](research/landscape-followup-2026-11-08.json), matching SQL. No photos, street address, owner contact or credential/quality/availability claims adopted.

LAUNCH-01/DEPLOY-01 follow-up: live build-info.json still matches45ae8b13b8c12a992b3e5f85117ba755e573edb2/native0cc5b469 Ready1m50s; no unexpected deployment observed. Ten curl route checks returned200: homepage, four city pages, events, new-resident, privacy, terms, build marker. An initial Python urllib client received403; curl and normal browser succeeded. Do not describe that client-specific result as a resident outage or weaken protections. HTTP success is a bounded availability check, not complete user-journey acceptance. No app/security/schema/config changes or fresh build needed for this data/docs increment; prior152test/final-build acceptance remains historical current-source evidence.

SEO-03 after11:57PMrequest: canonical overview performance/indexing/experience/enhancement reports still processing. No redundant sitemap submission, new indexing count or growth claim. Facebook UNPUBLISHED. Mountain House2026photo rights/location, Manteca exact-photo-location, genuine-reporter pet pilot, genuine resident/owner and physical-phone/native-app acceptance OPEN. Next: more thin-category provider evidence, resident task checks and subsequent meaningful indexing/deployment changes.


## November 8 — deployment recovery and service shortcuts live-accepted

DEPLOY-01/UX-05 COMPLETE for this release: source45ae8b1 deployed native0cc5b469 Ready1m50s after the existing build trigger was saved disabled then re-enabled. Public build-info.json source_revision matches45ae8b13b8c12a992b3e5f85117ba755e573edb2. No credential/permission changes; local CLI still Pages-only. Earlier dispatch failure root cause is not established; monitor future app/lib pushes rather than claiming a proven permanent cure. Last retry of prior source canceled before deployment. New build provenance emits only app name and commit hash, no environment values.

Live390px acceptance: Pest control shortcut3published website-checked options per city; Window cleaning2per city, all four city switches preserve service/category and fit without horizontal overflow. Manteca window-cleaning typed search → Top to Bottom detail → Back preserves city/category/service/q/sort and returns2. Four-city directory intro is live in this source.152tests and final OpenNext/TypeScript pass; device emulation reset. [Acceptance](research/deployment-recovery-2026-11-08.md); screenshot research/nov8-service-shortcuts-live.png.

DATA-21 COMPLETE: Delk published with first-party all-four-city coverage, Stockton office city retained, no local branch or credential/safety/effectiveness/quality/availability endorsement.93dated website checks total. FB drafts UNPUBLISHED. Mountain House2026photo rights/location, Manteca photo location, genuine-reporter pet pilot, physical-phone/native-app and genuine resident/owner acceptance OPEN. Search Console baseline latest check still processing; no redundant submission.


## November 8 — native dispatch recovered; release acceptance pending

DEPLOY-01: confirmed local Wrangler OAuth has Pages write, not Worker scripts access; prior CLI denial did not deploy. Existing native trigger settings still main/correct repository and app/lib watch paths. Saved Disable builds on then off, returning to enabled without credential/permission changes. New source45ae8b1 successfully dispatched native build after refresh; cause of earlier missing events is not established. New npm precf:build hook writes public build-info.json containing only app name and Git source revision; generated file ignored by Git, no environment/secret serialization.152tests and final OpenNext/TypeScript pass. Wait for Ready and live marker/shortcut acceptance before closing.

DATA-21: published Delk Pest Control, actual Stockton office city and explicit official service-area evidence for all four cities.93dated website checks. Duplicate name/domain/phone guard and readback passed. Live Manteca text search has3pest providers. No credentials, safety/effectiveness, quality, availability, prices, street address or photos adopted; no contact sent. [Evidence](research/pest-followup-2026-11-08.json) and matching SQL. Existing photo tasks, genuine-reporter pet pilot and physical-phone/genuine resident acceptance OPEN; Facebook UNPUBLISHED.


## November 8 — provider acceptance; shortcut deployment held

DATA-20 COMPLETE: Moore Quality Pest Control and California Pest Control published with explicit four-city website evidence;92dated checks. Live Manteca pest-control text search shows both providers. Each city's checked inventory has2pest-control and2window-cleaning options. California Pest Control has no inferred visitor office from its mailing address. No contact, photos or credential/quality/safety/availability endorsement.

UX-05/DEPLOY-01 OPEN: service shortcuts sourcec1b04bd and four-city directory intro sourcea8926d1 pushed,152tests and final OpenNext/TypeScript pass. Local production UI accepts pest/window shortcuts and city switching;390px check has no document overflow. Native deployment activity did not dispatch either new commit during this pass despite app/** and lib/** include paths and builds enabled. CLI fallback failed No access to specified service and made no deployment. Native Retry build targeted prior814d5ce; canceled after6s before cloning/build/deploy. Do not mark new shortcuts/intro live. Last accepted live app remains814d5ce/nativeb15ed3d8. Next priority: restore native dispatch for currentmain and verify live before claiming acceptance; do not expand credentials or weaken access.

SEO-03: live XML1114uniqueURLs/all four city routes present; this differs from historical Google1102discovered and is not proof of crawl/indexing. Google overview baselines still processing. No sitemap resubmission/indexing request. FB drafts UNPUBLISHED. Photo rights/location tasks, genuine-reporter pet pilot and physical-phone/genuine resident acceptance OPEN. Public proof research/nov8-pest-providers-live.png; device emulation reset.


## November 8 — pest coverage and direct service discovery

DATA-20: published Moore Quality Pest Control (Tracy) and California Pest Control (service area only; Stockton mailing address is not a visitor office). Each official service-area page individually names all four launch cities.92dated website checks total; distinct Pest control and Window cleaning tags each have2published checked choices per city. Database name/domain/phone guards passed. No public street address or photos copied; no owner contact, credentials, insurance, treatment safety/effectiveness, quality, prices or availability independently confirmed. [Evidence](research/pest-coverage-2026-11-08.json) and matching SQL.

UX-05/LAUNCH-01: shared Pest control and Window cleaning shortcuts added for directory/city/Discover. Exact typed service names use the existing checked-tag search path. Window cleaning does not imply solar bird exclusion and pest control does not imply a specific treatment or safe chemical use. Existing category/city preservation tests expanded;152tests pass; final build/native/live acceptance pending.

SEO-03: canonical overview follow-up after11:41PMrequest still processing for performance/indexing/experience/enhancement baselines. No redundant submission or growth claim. Facebook drafts UNPUBLISHED; photo rights/location tasks, genuine-reporter pet pilot and physical-phone/genuine resident acceptance remain OPEN. Next: verify four-city mobile shortcut behavior and retain honest contact/evidence labels.


## November 8 — search-return release accepted

SEARCH-02 COMPLETE: source814d5ce/nativeb15ed3d8 Ready2m41s. Live390px Lathrop name search → detail → Back restores city/category/q/newest exactly; document width390/scroll390. Live Manteca electrical-services/electrician → Luminate → related Lainez → Back retains all filters and returns2results. Local production build also accepts All Cities without office-city narrowing.152tests, final OpenNext/TypeScript pass; device emulation reset. Category/breadcrumb browse semantics and authentication return controls unchanged. [Acceptance](research/search-return-acceptance-2026-11-08.md), screenshot research/nov8-search-return-live.png.

DATA-19 accepted: Top to Bottom Washers has explicit first-party all-four-city coverage; live name search returns1in each city.90dated website checks, not credential/quality/availability certification. No contact or photo reuse. Search Console sitemap remains Success/1,102discovered pages, no resubmission or indexing-growth claim. FB drafts unpublished; photo tasks, genuine pet pilot, genuine resident/owner acceptance and physical-phone/native-app checks OPEN.


## November 8 — search-return fix and exterior-provider follow-up

SEARCH-02: directory cards carry a validated directory-only return destination. Dedicated Back to results actions restore city (including All Cities), category, explicit service, search text and sort; related-provider visits retain the original return destination. Category/breadcrumb browse actions retain their existing semantics. Reject external URLs, other routes, unknown/duplicate parameters, invalid cities/categories, excessive/control-character query text; canonicalize compatible services and allowed sort. Authentication return policies unchanged.152 tests pass; final build/native/live acceptance pending.

DATA-19: published Top to Bottom Washers, actual office city Stockton, with explicit official FAQ coverage for Mountain House, Tracy, Lathrop and Manteca and advertised exterior/window/gutter/solar-panel cleaning.90dated website checks total. Name/domain/phone duplicate guard and database readback passed. No local branch, bird-exclusion specialization, credential/quality/availability endorsement, photo reuse or contact sent. [Evidence](research/exterior-followup-2026-11-08.json), matching publication SQL.

SEO-03: sitemap report follow-up remains Success, submitted/readNovember8,1,102discovered pages and0videos; this is not an indexed-page count and does not establish that the newest listings have been crawled. No resubmission. Overview baseline processing from preceding pass remains latest baseline evidence.

Facebook drafts UNPUBLISHED. Mountain House2026photo rights/location, Manteca exact-photo-location, genuine-reporter pet pilot and physical-phone/native contact-app acceptance OPEN. No synthetic residents, outcomes, claims, bookings or pet reports. Final acceptance evidence to follow.


## November 8 — late launch-readiness and exterior-cleaning acceptance

DATA-18: published Shamblin Softwash & Pressure Washing (Manteca based), with explicit official-site Mountain House, Tracy, Lathrop and Manteca coverage, public phone and advertised window/gutter/solar-panel cleaning and pressure washing. **89 dated website checks**; this is not credential, quality or appointment confirmation. No street address or image copied. Database name/domain/phone guard passed. Live name search shows one result in each city; detail preserves Lathrop context and actual Manteca office city. [Evidence](research/exterior-cleaning-2026-11-08.json), matching SQL and research/nov8-exterior-provider-live.png. Existing All Pro was identified and not duplicated; Quicky is held because direct page content/title did not substantiate the search snippet.

LAUNCH-01:150 regression tests pass. No app code, schema, RLS or deployment configuration changed this increment; current accepted app source remains6b28858/native9c8af722. Confirmed search-return gap: Lathrop q=Shamblin → detail → Back to Lathrop results omits q and adds Home Services. SEARCH-02 P2 remains OPEN: preserve safe search-return context without weakening authentication return-URL controls. Contact links inspected only; no calls, messages or synthetic participation.

SEO-03: canonical Search Console overview checked again after11:31PMrequest; performance/indexing/experience/enhancement baselines still processing. No redundant sitemap/indexing request or new indexing/traffic claim. Prior successful sitemap submission and city-index evidence remain valid historical evidence.

Facebook drafts remain UNPUBLISHED. Mountain House2026photo reuse/location task, Manteca exact-photo-location acceptance, genuine-reporter pet pilot, physical-phone notification/native contact-app tests and genuine resident/owner acceptance remain OPEN. Next priority: SEARCH-02 continuity, evidence-backed thin-category expansion and meaningful Search Console baseline changes.


## November 8 — electrical, city-context and typed-search acceptance

DATA-17:88dated website checks. Luminate Electric and Lainez Electric have explicit four-city electrical-service evidence; dated Electrical services shortlists show2in each city at390px with no document overflow. Source evidence/limits remain separate from license, insurance, quality and appointment confirmation. No calls, forms, bookings, messages or synthetic resident/pet outcomes created. [Provider evidence](research/electrical-coverage-2026-11-08.json).

UX-04 accepted:78a040f/nativee3c270a1 Ready1m59s, inherited by current source6b28858/native9c8af722 Ready2m16s. Provider theme follows validated resident browsing city; actual office city/neutral pin retained. Live Barton in Manteca changed from Mountain House blue to Manteca orange while office text stayed Modesto. New Luminate detail uses Manteca styling while labeled Lathrop. Local four-city gradient controls passed.

SEARCH-01 accepted: reproduced electrician on Manteca electrical shortlist0→2 after exact service-term lookup. All four electrical shortlists return2with typed electrician. Conflicting Manteca Pet Services or plumbing filters return0. Real city-page search form with electrician retains Manteca and returns3ordinary-search results including both checked providers; general search still permits ordinary text matches and does not claim every result checked.150tests and final OpenNext/TypeScript pass. [Acceptance](research/service-search-acceptance-2026-11-08.md), before/after screenshots research/nov8-electrician-search-before.png and research/nov8-electrician-search-live.png. Provider proof research/nov8-electrical-provider-live.png. Device emulation reset.

SEO-03 baseline remains processing; no redundant sitemap/indexing requests, new indexing count or growth claim. FB drafts unpublished, photo tasks and genuine-reporter pet pilot OPEN. Physical-phone delivery/native contact-app behavior and genuine resident/owner participation OPEN. Next UX acceptance includes typed-search→detail→return continuity; expand thin categories only with explicit source coverage.


## November 8 — typed-service search launch fix

SEARCH-01 P1: reproduced live Manteca Electrical services + electrician returning0despite2checked choices. Exact role/canonical terms now also match dated service tags via public checked IDs; existing city/category/explicit-service/publication constraints remain. No inference for ambiguous cleaning/solar/pet-care terms or company-name fragments; ordinary text results retain per-row evidence status. Anonymous public API composed-filter checks return2for all four electrical shortlists and0for conflicting Pet Services/plumbing cases. New regressions cover normalization, exactness and filter-like input. [Evidence](research/service-search-acceptance-2026-11-08.md). Final build/native/live acceptance pending.

Electrical/theme increment is already deployed:78a040f / nativee3c270a1 Ready1m59s. Live390px shortlists show2eachcity and active Electrical services shortcut; browsing Manteca now uses Manteca gradient while Modesto office label stays intact.88dated website checks remain. FB drafts unpublished, photo tasks and genuine-reporter pet pilot OPEN; physical-phone and genuine resident/owner acceptance OPEN. Search Console baseline still processing.


## November 8 — electrical coverage and provider-page city consistency

DATA-17: published Luminate Electric (Lathrop based) and Lainez Electric (Manteca based), each with explicit first-party service-area evidence for all four cities and public phone/name/domain duplicate checks.88dated checks; Electrical services has2choices in each city. No office/home street address, photographs, license/insurance/quality confirmation, price, appointment or emergency-response endorsement copied. [Evidence](research/electrical-coverage-2026-11-08.json) and matching SQL. Website information checks remain separate from required credential/availability checks.

LAUNCH-01/UX-04: shared Electrical services shortcut uses a distinct service tag, not generic handyman classification. Provider detail styling now follows validated browsing-city context while office text/emoji uses the business's actual city or neutral pin. Fixes unsupported office-city fallback to Mountain House styling. Local rendered checks on a Modesto provider confirm each four-city gradient with office label still Modesto.147tests and final OpenNext/TypeScript pass; native/live acceptance pending.

SEO-03 follow-up after7:53PMrequest: overview baseline reports still processing; no new traffic/indexing baseline or redundant submission. FB drafts unpublished. Photo acceptance tasks, genuine-reporter pet pilot, physical-phone delivery/native contact-app behavior and genuine resident/owner acceptance remain OPEN.


## November 8 — garage-door and landmark release accepted

DATA-16/LAUNCH-01: source8396829 deployed Ready2m21s, native3cbd34ed.86dated website checks total. Dedicated Garage door repair shortlist shows Barton Overhead Door and R&S Erection of Tri-County for each of Mountain House/Tracy/Lathrop/Manteca. Live390px city-link switching retains category/service, shows2of2choices in each city, selected shortcut remains active and no document overflow. Both office cities remain Modesto; no local walk-in office inferred. Detail and related-provider link preserve Manteca/garage-door context. No calls, bookings, messages or synthetic reports/outcomes created. [Evidence](research/garage-door-coverage-2026-11-08.json); screenshot research/nov8-garage-door-live.png.

A11Y-01 scoped acceptance: prior note naming city/directory nesting was too broad. Those pages already use div wrappers; My business requests was the confirmed duplicate-main case. Live request page changed from2main landmarks to1, shared focusable main-content retained, keyboard Tab reaches Skip to content and Enter focuses main-content. Local requests/directory/four-city pages each have one main.147tests and final OpenNext/TypeScript pass. This closes the scoped landmark fix, not a full accessibility audit or physical-device acceptance. Device emulation reset.

SEO-03 current baseline reports still processing; no redundant sitemap/indexing requests or growth claim. Pet-sitting/dog-walking depth remains OPEN where new leads lack current first-party coverage. FB drafts unpublished; photo acceptance tasks, genuine-reporter pet pilot, genuine resident/owner participation and physical-phone push/native contact-app acceptance remain OPEN. Next: expand supply with evidence and continue bounded resident task/mobile checks.


## November 8 — garage-door repair and scoped landmark fix

DATA-16: published Barton Overhead Door and R&S Erection of Tri-County with explicit first-party Mountain House/Tracy/Lathrop/Manteca coverage and Modesto office city.86dated checks; garage-door repair has two dated choices per city. Website/phone/name duplicate check passed. No local branch inferred, resident/home address or image reused, credential/quality/availability or emergency-response guarantee. Pet-sitting leads remain held without sufficient current first-party coverage. [Evidence](research/garage-door-coverage-2026-11-08.json) and matching SQL.

LAUNCH-01: added a distinct Garage door repair shortcut/tag through the shared service configuration for directory/city/Discover. Generic handyman listings are not classified as door repair. Local rendered shortcut checks pass for all four city pages and directory. A11Y-01 scope corrected: city/directory pages already use div; actual duplicate main was My business requests only. Changed that page wrapper to div, preserving shared main-content focus target. Local rendered requests/directory/four-city pages each have exactly one main and the focusable skip target.147tests and final OpenNext/TypeScript pass; native/live acceptance pending. No broad accessibility conformance claim.

SEO-03 follow-up after7:42PMrequest: overview performance/indexing/experience/enhancement reports still processing; no redundant sitemap submission/indexing request or growth claim. FB drafts unpublished. Photo tasks, genuine-reporter pet pilot, physical-phone delivery and genuine resident/owner acceptance remain OPEN.


## November 8 — grooming and city-sharing release accepted

DATA-15:84dated checks after two new providers and one existing-brand correction. California Pet Grooming Mobile names all four cities. Ana's Mobile Dog Grooming appears only in Lathrop/Manteca, with new-client exclusions and parking/apartment/weight restrictions retained. Bayberry ID50b70a38-4a16-44e4-8ba3-feaa10231ff1 now identifies iLuvMyPack/former Bayberry from official source evidence; former-brand search returns one result rather than duplicate operators. Live390px results: Mountain House3/Tracy4/Lathrop4/Manteca4, correct Ana inclusion/exclusion, no document overflow. No appointment, owner confirmation, quality/credential or photo-rights claim. [Evidence](research/grooming-followup-2026-11-08.json); screenshot research/nov8-mobile-grooming-live.png.

SEO-02/LAUNCH-01: sourcec6b6c94 deployed Ready2m12s, native2221be8a.147tests and final OpenNext/TypeScript pass. All four live city routes have matching city-specific canonical/og:url/title, own-logo og:image/alt and Twitter summary card. These are emitted metadata, not acceptance of Facebook/X cached previews; no platform rescrape or post performed. Root description names all four cities. All four city landing pages also fit320px without document overflow. Device emulation reset.

SEO-03: current baseline reports remain processing; no redundant sitemap/indexing requests or growth claim. A11Y-01 P2 queued: audit shared/page main-landmark ownership (SiteLayout wrapper plus page main elements) before accessibility conformance claims. Next supply work remains thin pet-sitting/dog-walking depth in Lathrop/Manteca, with genuine resident/owner acceptance and physical-phone delivery checks still OPEN. FB drafts unpublished; photo acceptance tasks and genuine-reporter pet pilot OPEN. No outreach/spend/monetization activated.


## November 8 — mobile-grooming depth, brand correction and city sharing

DATA-15: published California Pet Grooming Mobile with all four explicit service cities and Ana's Mobile Dog Grooming with Lathrop/Manteca only. Ana's FAQ excludes new clients in Mountain House/Tracy and lists parking/apartment/weight restrictions; no inferred coverage. Corrected existing Bayberry record to iLuvMyPack Mobile Grooming (formerly Bayberry Grooming), based on official former-brand statement, retaining its ID and not counting a duplicate operator.84dated checks; mobile-grooming choices now Mountain House3/Tracy4/Lathrop4/Manteca4. No public home/visitor address, photos, fixed prices or quality/credentials/availability endorsement. [Evidence](research/grooming-followup-2026-11-08.json) and matching SQL. Live city/eligibility acceptance pending.

SEO-02/LAUNCH-01: city routes now emit city-specific Open Graph and Twitter summary metadata using the existing MoHoLocal brand icon, explicitly labeled logo; no city photography generated/reused. Root description names all four cities. Local HTTP rendered checks pass for all four canonical/title/description/image/card combinations.147tests and final OpenNext/TypeScript pass. Native/live verification pending; actual Facebook/X cache rendering not tested and nothing posted.

SEO-03: current overview performance/indexing/experience/enhancement reports still processing; no redundant submission or growth/baseline claim. Keep successful prior sitemap/city-index evidence separate from later inventory additions. FB drafts unpublished. Photo tasks and genuine-reporter pet pilot OPEN; physical phone/push and genuine resident/owner acceptance remain OPEN.


## November 8 — carpet and utility-route release accepted

DATA-14:82dated checks. Reynolds Carpet Cleaning Service & Janitorial and Magic Wand Professional Cleaning Services are live with individually named coverage for all four cities. Phone-width390px search acceptance matches carpet-cleaning counts Mountain House3/Tracy4/Lathrop4/Manteca4, without horizontal overflow. No contact sent, photos reused, office address invented or quality/credentials/availability endorsement. [Evidence](research/carpet-expansion-2026-11-08.json); screenshot research/nov8-phone-carpet-options-live.png.

SEO-02/LAUNCH-01: source2ea7949 deployed Ready3m6s, native versionea0f0652.147tests and final OpenNext/TypeScript pass. Ten utility route groups have rendered noindex/nofollow locally. Live checks confirm login/register/requests/claim/business submission/community submission; public Manteca and business-detail negative controls have no noindex. Claim CTA now describes ownership review/tracking, with no instant-editing/two-minute claim. Live390px detail fits; screenshot research/nov8-phone-claim-review-live.png. Device emulation reset. No account/RLS/robots-account security changes; indexing metadata is not access control or guaranteed removal.

SEO-03: follow-up overview performance/indexing/experience/enhancement data still processing; no new baseline or growth claim and no redundant sitemap resubmission. Prior Google Success/1,102discovered and four indexed city pages remain accepted; that historical count does not imply all newly added catalog pages indexed. Next: thin Lathrop/Manteca pet-care/mobile-grooming depth, useful city/social previews and genuine resident/owner acceptance. Physical-phone push/native contact-app acceptance, photo tasks and genuine-reporter pet pilot remain OPEN. FB drafts remain unpublished; no outreach, spend or monetization activation.


## November 8 — carpet-cleaning coverage and utility-page launch polish

DATA-14 increment: published Reynolds Carpet Cleaning Service & Janitorial and Magic Wand Professional Cleaning Services, both with explicit first-party coverage for Mountain House/Tracy/Lathrop/Manteca, public phone checks and domain/name/phone deduplication.82dated checks total. Carpet-cleaning choices now3/4/4/4 respectively. No visitor-office address, photos, fixed offers, credential/quality or availability endorsement copied. Supreme identity/contact validation incomplete; Sampa footer/location conflict held. [Evidence](research/carpet-expansion-2026-11-08.json) and matching publication transaction. Live four-city UI acceptance pending.

SEO-02/LAUNCH-01: added noindex/nofollow metadata to ten utility route groups (login, register, profile, requests, admin, claim, report, business submission, community submission, auth callback), matching existing private message/pet report behavior. Local rendered output confirms all ten carry the rule while city/business detail pages remain indexable. No auth/RLS or crawler-account security settings changed; robots directives are not access control and blocked crawlers may not read metadata. Claim CTA now accurately describes ownership review/tracking and removes an unsupported two-minute/self-service promise.147tests and final OpenNext/TypeScript pass; native/live verification pending.

SEO-03 follow-up: performance/indexing/experience/enhancement overview still says Processing data; no fresh baseline or growth claim. Prior successful1,102-URL sitemap read and four indexed city landing pages remain the last accepted evidence; no redundant resubmission. FB drafts unpublished, photo tasks and genuine-reporter pet pilot OPEN.


## November 8 — launch follow-up accepted

SEO-03: canonical URL-prefix ownership verified using Google-provided public HTML file; retain it. Recovered property history had an old March13 sitemap read/107discovered pages. November8 resubmission now shows last read November8, Success and1,102discovered pages. All four city landing-page URL inspections report indexed. Mountain House live Google smartphone fetch succeeds with crawl/indexing allowed and expected canonical. Performance/index-coverage baselines are still processing; discovered pages are not all indexed pages. [Search Console evidence](marketing/search-console-2026-11-08.md). No new analytics tracking, DNS/OAuth grants or public posts.

LAUNCH-01: pet-board city handoff defect fixed and live-accepted at390px: Manteca board → /submit?submission_type=lost_pet&city=Manteca; Manteca aria-pressed=true, Mountain House=false, no horizontal overflow. Alias accepts only a single supported city; local HTTP checks exclude unknown/repeated cities. Source4620549/native68a769c3 Ready2m29s;147tests and final OpenNext/TypeScript pass. Device emulation reset after checks. No actual report/claim/submission or contact sent. Four-city phone-emulated pet-sitting results and no-result recovery passed earlier in this increment. Physical-device push/native contact-app behavior and genuine-user submission acceptance stay OPEN.

DATA-13 increment accepted:80dated checks; pet sitting/dog walking choices Mountain House3/Tracy3/Lathrop2/Manteca2, with explicit first-party city evidence and no blanket credentials/quality/availability endorsement. Next supply work: deepen Lathrop/Manteca pet-care choices and Mountain House carpet-cleaning options, preserving duplicates/service-area gates. Current FB drafts remain unpublished. Photo acceptance tasks and genuine-reporter pet pilot remain OPEN. No monetization activated.


## November 8 — phone-width launch checks, pet-care supply and Search Console

DATA-13: published Acti-Kare of Tracy pet-care offering (Mountain House/Tracy/Lathrop) and Growls N Meows (Mountain House/Tracy/Manteca), after domain/name/phone duplicate checks and dated first-party service-city checks.80dated checks total; pet-sitting and dog-walking coverage now3/3/2/2 across Mountain House/Tracy/Lathrop/Manteca. No inferred fourth-city coverage, public home addresses, reused photos, credentials, quality or current availability endorsement. [Evidence](research/pet-care-expansion-2026-11-08.json). Continue thin-category depth; this increment does not close ongoing supply work.

LAUNCH-01:390px browser-emulated four-city pet-sitting results fit without horizontal overflow; Manteca no-result recovery restores original city/service and two options. Provider detail preserves context and contact evidence. Physical-phone notification and genuine-user transaction acceptance remain OPEN. SEO-03: canonical Search Console URL-prefix setup and verification-file native build in progress; sitemap/index acceptance pending. No new analytics tracking or account access grants. FB drafts remain unpublished; photo tasks and genuine-reporter pet pilot remain OPEN. [Acceptance ledger](launch-readiness-2026-11-08.md).


## November 8 — monetization ownership and resident readiness

MON-01: role expanded to Growth, Community Marketing & Monetization Lead. Own pricing/offer research, willingness-to-pay validation, business retention, revenue/cost measurement and clearly disclosed sponsorship proposals. [Validation plan](marketing/monetization-validation-plan.md). Research/proposal only; no billing, charges, outreach, ad spend or commercial promises. Keep initial basic browsing/listings free; payment cannot buy verification or undisclosed recommendations.

LAUNCH-01: resident usability takes precedence over promotion. [Readiness ledger](launch-readiness-2026-11-08.md) distinguishes observed entry flows from genuine-user/device acceptance. Source344b9fb deployed via native Cloudflare build Ready1m47s, version0d2c120c. Live XML has1100 distinct URLs (1007business/41event/52static), no retired sitemap entries, and the explicit-coverage out-of-city provider is retained. /api/sitemap resolves to canonical /sitemap.xml. Live submission form offers exactly Mountain House, Tracy, Lathrop and Manteca.147 tests and final OpenNext/TypeScript build pass. Screenshot:research/nov8-four-city-submission-live.png. No production submission, claim, message, outcome or pet report created. Desktop browser checks only; attempted phone viewport override did not produce a phone-sized document and was reset. Search Console and genuine-user/device acceptance remain OPEN.

Four city Facebook drafts are complete and remain unsent/unpublished; no social scheduling. SEO-01 deployed and live-accepted (344b9fb / version0d2c120c); Search Console indexing and performance baseline remain OPEN. Continue DATA-13 verified pet-care expansion; photo tasks and genuine-reporter pet pilot remain OPEN.


## November 8 — growth role, local SEO and Facebook drafts

GROW-01: added Growth & Community Marketing Lead to OPERATIONS.md, covering local SEO, community content, honest measurement and business participation. Four founder-disclosed city-specific Facebook drafts are ready in [marketing/facebook-city-drafts-2026-11-08.md](marketing/facebook-city-drafts-2026-11-08.md). DRAFT ONLY: nothing posted, sent or scheduled; no outreach or paid spend.

SEO-01: corrected sitemap scope to our four cities, removed retired/regional sitemap entries, added Discover/Classes, paginated public catalog queries, fixed missing event/pet field queries and replaced silent query failures with retryable503. Alternate sitemap redirects to the canonical endpoint. Local XML and redirect checks pass:1100 URLs (52static/1007business/41event/0pet), including providers based outside our cities with explicit coverage.147 tests pass; final native build/deployment accepted. Removed static XML shadowing the live route. Business submission UI narrowed to four launch cities. Resident readiness now takes priority over promotion; [readiness ledger](launch-readiness-2026-11-08.md) records evidence and remaining gates. [Audit and next priorities](marketing/local-seo-audit-2026-11-08.md). SEO-02 content/social/utility-route audit and SEO-03 Search Console indexing/baseline remain OPEN. No ranking or growth lift claimed. DATA-13 pet-care expansion remains next data priority; photo acceptance tasks and genuine-reporter pet pilot remain OPEN.


## Current priorities — November 8 evening

Priority chosen from production coverage counts, rather than adding features by default. Heating/AC had1dated choice per city versus6–8plumbing choices. DATA-12: published IrishHeating&Air and Warren's, explicitly covering all four cities; heating/AC now3dated choices in MountainHouse,Tracy,Lathrop,Manteca. Native directory filters checked live in all four cities. Street addresses withheld where visitor-office evidence or conflicting addresses prevented certainty. These are website checks, not owner confirmations, credentials, availability or quality endorsements. [Evidence](research/heating-priority-2026-11-08.json), [publication SQL](research/publish-heating-priority-2026-11-08.sql), screenshot research/nov8-heating-priority-live.png. Data-only publication; existing application unchanged.

Next execution order:
1. DATA-13: strengthen pet sitting/dog walking, currently1dated option per city. Require explicit service cities; do not assume coverage from group membership or office location.
2. DATA-14: fill carpet-cleaning depth (MountainHouse1; other cities2 before this pass) and mobile-grooming depth (2percity exceptTracy3), with distinct operator/contact checks and no generalized house-cleaning tags.
3. PILOT-01/METRIC-01: genuine resident use and voluntary outcomes; no fake reports or conversion claims. Pet reporter pilot remains gated on a real eligible reporter, not a synthetic case.
4. Continue bounded UI/mobile checks tied to actual resident tasks and confirmed defects. Photo rights/location acceptance tasks stay OPEN; do not replace assets without meeting criteria. No outreach authorized.


## November 8 — private outcome overview and carpet-cleaning discovery

Added an admin-only30-Pacific-day outcome summary with all four city totals, refresh/error/loading states and explicit self-report/selection-bias limits. Database enforces confirmed non-anonymous non-banned admin access; public/ordinary users cannot retrieve the summary. Missing/error payloads do not become zero, and raw/private account/limit rows remain inaccessible. SQL transaction checks passed for no-auth/nonadmin rejection and admin city/date scope; no data written.144 tests and final OpenNext/TypeScript build pass. Source7646125 deployed Ready2m2s, version8f431669. Live owner admin summary and Refresh show October10–November8 with all four city rows and0actual updates. Lathrop carpet filter shows Ayres and selected shortcut.76 dated website checks;41 event records unchanged. Screenshot:research/nov8-carpet-discovery-live.png.

Published AyresCarpet&TileCleaning after official identity/contact/service-city check, explicitly Manteca/Lathrop/Tracy; no MountainHouse from and-more language. Added dedicated carpet/tile shortcut, not general house-cleaning classification. BasilBee held without first-party service evidence. No photo reuse, credentials/quality/safety or holiday availability endorsement. Photo tasks, genuine reporter pet pilot and real resident outcome participation remain OPEN. [Source evidence](research/carpet-summary-2026-11-08.json).


## November 8 — outcome sign-in continuity and holiday service evidence

Fixed an acceptance gap: /directory was absent from safeReturnTo, so the original optional outcome login could return home. Added plain directory and tightly validated city-only #resident-outcome targets; unknown cities, duplicate city parameters, foreign next parameters and alternate fragments fail closed. The form opens on its fragment, restores selected city after sign-in and clearly asks residents to choose a result again rather than silently submitting a draft. A top-of-directory shortcut makes the optional form discoverable without passive tracking.142 tests and final OpenNext/TypeScript build pass. Source3acab94 deployed Ready1m40s, version551c8860. Live Lathrop fragment auto-opens form with Lathrop selected; signed-out login and JoinFree link retain exact city/fragment target. Manteca top shortcut preserves current service filters and opens the form. Screenshot:research/nov8-outcome-return-live.png. No authenticated submission or outcome generated. Hosted total75 dated checks;41 event records unchanged.

Published LenziCleaning with dated first-party holiday-light service evidence for commercial coverage in Tracy/Lathrop/Manteca. Residential address coverage remains unconfirmed; MountainHouse excluded. Rudolph lead held for inconsistent footer/other-brand reference; no guessed phone. No photo reuse, outreach, holiday-hours or booking promises. Photo tasks, genuine reporter pet pilot and real resident outcome participation remain OPEN. [Evidence](research/holiday-return-2026-11-08.json).


## November 8 — optional resident outcomes and Lathrop/Manteca expansion

METRIC-01c first increment: optional directory form, explicit city/result, confirmed sign-in, one report/account/Pacific day. Private daily totals contain no resident/business/search/contact identifiers; separate private anti-repeat row holds latest day only. No passive tracking or verified-booking claim. Privacy disclosure updated. SQL rollback security/retry tests and141 tests pass; final OpenNext/TypeScript build passed. Sourced2cfe42 deployed Ready1m52s, versionc057c057. Live Manteca form defaults city correctly, stays optional, and signed-out submission shows sign-in without recording an outcome. Privacy disclosure verified; aggregate/limiter remain0 after test. Screenshot:research/nov8-outcome-form-live.png. [Release evidence](research/resident-outcome-release-2026-11-08.md). Passive search/contact instrumentation and genuine resident participation remain OPEN.

Published PerfectionCleaning for explicit Lathrop/Manteca coverage and VinceHaroHauling for explicit Lathrop/Manteca/Tracy coverage.74 dated website checks;41 approved event records unchanged. No MountainHouse inference, duplicates, image reuse or outreach. Photo acceptance tasks and genuine-reporter pet pilot stay OPEN.


## November 8 — Lathrop/Manteca supply and outcome audit

Published JVS Plumbing (explicit Lathrop service) and MW Plumbing (explicit Manteca service; POBox excluded from visitable address). Other-city coverage, emergency/holiday availability, credentials and quality not inferred. Sources/holds:research/lathrop-manteca-2026-11-08.json. No duplicated Salen record or referral-site operator, no images or outreach.

METRIC-01 audit found no application search/contact analytics; listing requests are not provider inquiries, and contact clicks would not prove successful connections. Live DOM confirms a Cloudflare Insights traffic beacon; delivery/dashboard totals remain unchecked, and this is not resident-outcome instrumentation. Prioritized privacy-preserving measurement and optional self-reported outcome stages are documented in [audit](research/resident-outcome-audit-2026-11-08.md); instrumentation is not shipped. REV-01 willingness-to-pay remains unproven.

UX: no-results can check other cities retaining service/category/query, or broaden local listings retaining city, with a coverage caution. 140 tests and final OpenNext/TypeScript build passed. Sourceca5357d deployed Ready1m42s, version5b2fd9fa. Live Manteca plumbing no-result → other cities retains query/category/service; Lathrop local recovery retains city and clears category/query. Evidence:research/nov8-no-results-recovery-live.png. Hosted total72 dated listing checks;41 approved event records unchanged. Keep MountainHouse/Manteca photo tasks and genuine-reporter pet pilot OPEN.


## November 8 — library programs, gym evidence and event duration

Published Iron Zone Gym in Mountain House after official contact/address/service checks; 24/7 is member access, not established staffed/visitor/holiday hours. Added MountainHouse November19 11:30AM–12:15PM AnimalServices storytime (no animals present) and November30 4–5PM winter reading kickoff (snow-themed activities; no real-snow promise). Winter kickoff appears in seasonal discovery. Hosted readback:70 dated listing checks,41 approved event records including past. SafeHaven source timed out and is held; existing TracyCyclery record was not duplicated or updated from an unverified domain. [Sources and holds](research/gym-library-2026-11-08.json).

UX across all four cities: event cards now show known end times and explicit PacificTime, with overnight end dates preserved and missing/invalid ends handled conservatively. Existing description previews already existed; no claim that they were newly added. 140 tests pass, including date rollover and invalid-end regressions. Final OpenNext/TypeScript build passed; source635258d deployed Ready2m11s, versione7591e4e. Live event-duration labels verified in all four city views; known ends show ranges, unknown ends retain start only. Screenshot:research/nov8-event-duration-live.png. User-confirmed project rules are recorded in PROJECT_ALIGNMENT.md. Photo tasks and genuine-reporter pet pilot remain OPEN. Next supply priority: independently checked Lathrop/Manteca providers; no unsupported service-area expansion.


## Cross-chat alignment — November 8

Reviewed recent decisions in Research online directory concept: its mobile-sawmill experiment and proposed Astro/D1 stack are separate from the existing four-city MoHoLocal app. Keep Next.js/Cloudflare/Supabase. Carry over source verification, service-area matching, confirmed holiday information and outcome measurement. Queue an audit of contact/inquiry measurement and dated holiday-hours evidence; no invented availability or revenue claims. [Decision record](PROJECT_ALIGNMENT.md).

## November 8 — HVAC discovery and newspaper home-service leads

Published Virginia Mechanical after first-party phone/address/service-area checks explicitly covering Mountain House, Tracy, Lathrop and Manteca. Published Image Tile & Stone with Tracy and Mountain House evidence only; office address and other cities not inferred. Added exact Lathrop November17 10:30–11AM preschool storytime from the official library occurrence. Hosted readback:69 dated listing checks and39 approved event records including past. Newspaper page30 pancake breakfast is retrospective and was not made an upcoming event. No credentials, quality, availability or image reuse endorsed.

UX: heating/air-conditioning service shortcut backed by dated provider coverage; archived event pages suppress calendar CTA and use Original event source, while current pages link Organizer details & attendance information. Tests139 and final OpenNext/TypeScript build pass. Source38810c6 deployed, native Ready1m49s, version2d8af0b0. Live MountainHouse HVAC shortcut shows VirginiaMechanical with selected service; archived Diwali event has0calendar CTA and Original event source. Cross-chat research did not change the app stack or city scope. Mountain House real2026 photo, Manteca exact-location verification and genuine-reporter pet pilot remain OPEN. No outreach or fabricated reports. [Evidence](research/matters-home-services-2026-11-08.json).


## November 8 afternoon — contact UX + newspaper continuation

Published The Pampered Pet Grooming & Spa after official contact/site verification (Tracy salon; wider mobile coverage held), plus TracyNov16 Fall Lanterns and MantecaDec4 DIY Winter Crafts from exact library occurrences. Totals67dated listing checks/38approved event records. Public API readbacks pass. Newspaper Hadestown article is retrospective; not added as upcoming. Paws on Puente/V6GarageDoor remain held without accessible first-party confirmation.

Contact UX: iThink Pet's verified host-and-phone pair now opens an empty SMS draft with a Text action across shared four-city discovery cards/detail actions; detail contact row also says Text. No automated outreach, body or recipient inferred.139tests and OpenNext/TypeScript pass; app641dab3 deployed: native build0ef5a790-bf3c-4745-8db0-2ab5b7488306 Ready (2m21s), version53eca25e. Live SMS links verified in all four city shortlists and the Manteca detail page; city/service filters retained. No message sent or physical-device SMS launch claimed. Photo tasks and genuine reporter pet pilot stay OPEN. [Evidence](research/nov8-contact-release.md).

## November 8 freshness + event discovery

Resumed source review: homepage still links October28 flagship. Newspaper pages26/29 leads independently checked; published Spencer Flooring & Paint and Golden Valley Nursery in Tracy. Added City-listed Nov18 4:30PM pickleball ribbon cutting, verified against official Form Center/courts page. Totals: 66 dated listing checks / 36 approved event occurrences (historical and future combined). Public API readbacks pass. No surrounding-city coverage inferred.

Events UX: upcoming count, collapsed accessible past-event archive, and no-upcoming recovery across all four cities. Corrected Sunday labeling so the next Saturday is not “This Weekend”; near-term group now “Next 7 Days.” 138 tests, TypeScript and final OpenNext build pass. Source d776c4b deployed: native ef1b07aa-56a3-4fa5-bd15-e300b4bff4f4 Ready (1m48s), version38181574. All four live city views, Lathrop archive keyboard open/close and390px overflow checks pass. Photo replacements and genuine-reporter pet pilot remain OPEN; fresh production has0reporter-linked reports. [Evidence](research/nov8-event-release.md).

## Newspaper verification + class coverage UX — November 6, 2026

Reviewed MH Matters current linked October28 issue civic/calendar/senior/business sections and the user's open official homepage. Published Zany Entertainment (Tracy), added a dated THub Cafe check retaining the cafe-linked 1158 address, and published two city November14 civic occurrences with official RSVP links. Totals: 64 dated listing checks / 35 approved events. Autobot/Falafel leads remain unverified; no guessed coverage or images copied.

Class discovery now shows topic-aware counts for all four cities, an explicit result summary, clear-topic action and counted nearby recovery. 137 tests, TypeScript and final OpenNext build pass. Source2a3e0ba is live (version5d6c0d5a); Manteca music0 → nearby1 recovery and 390px no-overflow checks pass. Native build808f6f70-7063-4b15-8b88-ce0c97fb1500 Ready (2m8s). Photo tasks and real-reporter pet pilot stay OPEN. [Evidence](research/matters-class-release-2026-11-06.md).

## Mountain House Matters source added — November 6, 2026

Confirmed local newspaper at https://www.mhmatters.net/ and linked October 28, 2026 flagship PDF. Add new issues to the twice-weekly source-review queue for provider, event, cultural-program and local-opening leads. Verify candidates with businesses/organizers before publishing. Photos remain rights-held; publication is not reuse permission. Review was targeted, not an exhaustive audit of all 32 pages. [Source note](research/mountain-house-matters-source-2026-11-06.md). Inventory unchanged at 62 checks / 33 events; photo tasks and pet pilot stay open.

## Pet-service discovery and four-city supply — November 6, 2026

Added grouped Home & yard / Pets & everyday care shortcuts and exact mobile-grooming, pet-sitting and dog-walking filters. Directory, Explore and city landing links use category-aware service routes, preserving resident city; incompatible filters rejected. 136 tests, TypeScript and OpenNext build pass; local Lathrop grooming results and 390px overflow checked. App f6aa6d0 deployed; native build 84262a5a-7444-48e2-b4fd-7320ed96160b Ready (2m21s), version a6919bd1. Live pet-sitting result/action and dog-walking route checked; production 390px has no horizontal overflow.

Published Wild Grace Mobile Pet Spa with explicit four-city coverage and four official event occurrences (MH Nov17 BINGO, Tracy Nov15 Chess, Lathrop Nov7 Legos, Manteca Nov18 Circus). Totals 62 dated listing checks / 33 approved events; hosted and anonymous API readbacks pass. No third-party photos copied. MH/Manteca photo tasks and genuine-reporter pet pilot remain OPEN. [Evidence](research/pet-discovery-release-2026-11-06.md).

## Four-city pet services and community programs — November 6, 2026

Published two additional website-checked pet providers, Bayberry Grooming and iThink Pet, each explicitly serving Mountain House, Tracy, Lathrop and Manteca. Added four official occurrences: MH meditation Nov 14; Tracy adult English conversation Nov 20; Lathrop tween keychains Nov 12; Manteca teen horror book club Nov 12. Totals: 61 dated listing checks / 29 approved event occurrences. Anonymous API readbacks passed; live provider/event detail checked. Bayberry waitlist and Lathrop registration/age limits are explicit. No code/schema/access changes or rebuild.

Photo replacements remain OPEN: second Manteca operator-linked gallery has generic/older imagery without a conclusive landmark match; no exact-kiosk claim made. New Mountain House real-estate/social leads have no established capture-and-reuse evidence. No photos copied, fake cases or outreach. Pet pilot remains OPEN; fresh production readback confirms 0 reporter-linked cases and 0 authenticated pet submissions. [Evidence](research/four-city-pet-supply-2026-11-06.md).

## Freshness continuation — November 6, late afternoon

Published one additional website-checked provider, Light Me Up USA serving Tracy, and three specific Mountain House library occurrences: Cards for Cubs (Nov 9), Family Story Time and Teen Nature Dome Displays (Nov 10). Totals: 59 dated listing checks and 25 approved event occurrences. Live provider/event pages and anonymous API readbacks verified; no code, schema or permission changes.

Photo tasks remain OPEN: Manteca candidate has verified April 2026 capture/license but no independently confirmed exact kiosk location. This pass inspected the 445 N Main gallery; its owner marketing close-up and older windmill images do not establish a match. Mountain House search found wrong-location/older Commons results and no qualifying replacement. No images reused or outreach sent. Genuine-reporter pet pilot stays OPEN pending an actual case; no synthetic production reports. [Evidence](research/freshness-evening-2026-11-06.md).

## Fresh content + genuine pet pilot readiness — November 6, afternoon

Published2website-checked providers (Bird Proof serving explicit MH/Lathrop areas; Watermill Main&Alameda inManteca) and3official library occurrences (TracyNov7DiamondPainting/Nov9BookBuddies; MantecaNov10ReptileExperience). Totals58dated listing checks/22approved occurrences. Anonymous API and live directory/event detail checks pass; no app/schema/permission change. Provider credential/quality/availability checks and photo rights remain separate. [Evidence](research/pilot-freshness-followup-2026-11-06.md).

Real-reporter pilot remains OPEN:0linked reporter records/0authenticated pet submissions. Actual signed-in account reaches My pet reports empty state and enabled, preselected pet intake; status selector tested without submitting. No genuine case available, fake record created or outreach sent. Manteca photo location remains HOLD after checking both official Watermill addresses and read-only older map imagery; no conclusive exact-kiosk match. Mountain House real2026photo remains OPEN.

## Pet matching/contact deployment accepted — November 6, 2026

PET-05 matching/contact increment deployed: application9996ab5, native buildeaae2ae5-73c6-4759-9ed2-fd31482f6cf6 Ready (2m17s), versionf169d1e7.135tests, TypeScript/OpenNext pass. Live board new explanations, four-city navigation and390px layout checked; missing report and removed local fixture return404. Anonymous RPC safe-read200/[] and mutation401 checks pass. Reporter permissions/revision/quota/visibility tests pass on disposable local Postgres. Current production:60legacy reports,0reporter-linked public cases; real-reporter saved-case pilot remains OPEN. No automatic identity match, reunion, message or notification is implied. [Release evidence](pet-matching-release-2026-11-06.md).

Photo continuation: Commons text search found a new April19,2026 Manteca Watermill Express photo by TaurusEmerald with explicit CC BY-SA4.0 and matching EXIF date. HOLD pending independent site corroboration/editorial suitability; no street address inferred. A generic2026 “Mountain house” image has no California location evidence and is excluded. Mountain House/Manteca replacements remain OPEN; no outreach. [Candidate checkpoint](research/photo-sources/pet-release-photo-checkpoint-20261106.json).

## Pet matching/contact release — November 6 afternoon, verification in progress

PET-05 manual possible-match linking and reporter contact milestones implemented.135tests pass; hosted anonymous read200/[] and mutation401 checks pass. Applied migration confirmed as20261106220449 and local filename aligned. Hosted data remains60legacy reports/0linked reporters/0eligible public cases; no fake production cases. Real-reporter pilot/disputes remain open.320/390px local fixture checks pass; QA route removed. Native deployment/live acceptance pending. [Release details](pet-matching-release-2026-11-06.md).

Mountain House/Manteca real2026 photo searches remain open. Current targeted search surfaced2024 DollarGeneral and2020 IHOP imagery reused on2026 pages; no qualifying new asset or replacement. Previous wider catalog/Flickr/Mapillary checkpoints retained. No outreach.

## Mountain House / Manteca photo continuation — November 6, late afternoon

Expanded Commons geographic metadata review:100 returned Mountain House-area files and87 Manteca-area files within10km searches; no2026 capture dates in returned metadata (bounded searches, not exhaustive). New Manteca charger-page lead rejected after original Mapillary capture proved July14,2018; Time travel comparison November23,2021 also fails. Manteca Flickr commercial-use/modification-permitted2026 query explicitly returned no matches. Evidence: [photo checkpoint](research/photo-sources/mh-manteca-photo-checkpoint-20261106-late.json).

Mountain House real2026 street photo and Manteca photo remain OPEN. No replacement, rights assumption or outreach. Lathrop c27b38a/version05c8fa94 remains latest accepted image release. Continue new existing-license sources with actual capture dates; do not repeat rejected sources as new candidates.

## Lathrop photo release accepted — November 6, 2026

Application c27b38a / native build2f624477-25fe-49da-b3fd-937b1da90d48 Ready, version05c8fa94. Licensed March23,2026 Lathrop Harlan Road-area photograph now replaces the guide/hub placeholder, with Anthrico/Panoramax credit and CC BY-SA4.0 source/license links. Live image-load and390px width checks pass;135 workspace tests, TypeScript and OpenNext pass. Separate credits navigation was blocked by browser security policy; no workaround attempted. Source/rights record and screenshot saved.

Mountain House real2026 street photo and Manteca photo remain OPEN; satellite/welcome panel retained. More recent search checkpoints include Panoramax all three cities, wider Manteca Mapillary coverage and KartaView (0), plus rejected older/all-rights-reserved/wrong-location results. No outreach. [Research evidence](research/city-photos-2026-afternoon-followup.md).

## 2026 photo follow-up — November 6 afternoon

Lathrop qualifying March23,2026 Anthrico/Panoramax street photo found: original publisher GPS/capture/CC BY-SA4.0 verified, landmark cross-checked with official IHG. Guide/hub welcome panel replaced locally; deployment pending. Mountain House street photo and Manteca photo remain open. Rejected2016 imagery, Colorado namesake and2026 Flickr photo with all-rights-reserved license. No messages sent. [Evidence](research/city-photos-2026-afternoon-followup.md).

## Resident guide release accepted — November 6, 2026

Application deac43c deployed through native Cloudflare build 43db9bfa-e9b4-4c24-9e7d-282fafbc7986 (Ready; version fad66bdf). Live hub and all four city guides checked; Mountain House checklist increments, switching to Tracy resets its page-local progress, 320/390px document widths match viewport. Brentwood guide displays 404. Exact committed release passes 123 tests; full workspace including pending pet work passes 135. TypeScript/OpenNext pass.

RES-01 guide accuracy corrections complete: official utilities/enrollment links replace unsupported scores, estimates and legacy provider selections. Catalog duplicate cleanup remains DATA-02. RES-02 core layout/checklist complete; photo completion remains open for Lathrop/Manteca and a real2026 Mountain House street view. Existing image credits preserved. No new providers/events imported by this release. Pet matching remains separate and unreleased. See [release evidence](new-resident-release-2026-11-06.md).

## New Resident Guide implementation — November 6 afternoon

RES-01 core accuracy corrections and RES-02 checklist/layout implemented; release verification in progress. Guide now uses official utility and enrollment resources for exactly four relaunch cities. Removed hardcoded school ratings, unsupported endorsements, travel estimates and legacy business selections; directory discovery uses city-preserving links instead, so the guide no longer has a silent database-failure empty state. Existing duplicate/legacy catalog audit remains open under DATA-02.

Interactive six-step checklist is page-local and explicitly not saved to an account. Tracy uses the existing rights-checked 2026 street photo; Mountain House uses the labeled 2026 satellite image. Lathrop/Manteca photos and Mountain House street photography remain open until location/capture/reuse evidence is available. Designed welcome panels fill unapproved photo slots. No substituted city imagery. TypeScript and 135 repository tests passed; native build/live acceptance pending. Pet matching work remains separate and unreleased.

## New Resident Guide follow-up — November 6

RES-01 (P1, queued): utility accuracy, unsupported school scores, listing evidence/duplicates and fetch-error handling. RES-02 (P2, queued): align four-city scope and redesign around practical move-in tasks, licensed photos, current events/classes and city context. [Audit and acceptance](research/new-resident-audit-2026-11-06.md). No redesign deployed by this audit.

## Relaunch backlog — updated November 6, 2026 (current priority)

Regional direction (November 5 follow-up): one shared discovery experience for Mountain House, Tracy, Lathrop and Manteca; verify city coverage separately. Initial editorial verification remains Mountain House/Tracy.

Founder direction: retain Next.js, Cloudflare and Supabase; relaunch Mountain House and Tracy with a revised UX/UI. This backlog supersedes historical sprint priorities below. No bulk seeding or automatic publication. Individually sourced and editorially checked additional providers are authorized by the November 5 follow-up. Security and workflow implementation is authorized; broader rollout follows the acceptance gates.

| ID | Priority / workstream | Deliverable and acceptance | Dependency / status |
|---|---|---|---|
| SEC-01 | P0 · Backend | Replace unrestricted business/image/city/staging policies; public reads expose publishable rows/fields; cross-user writes denied; RLS stays on | Implemented and deployed; see docs/security/release-2026-11-05.txt |
| SEC-02 | P0 · Worker | Fail-closed verified admin authorization; protect manual run/validation routes; mutating routes require POST; negative authorization tests | Implemented and deployed; see docs/security/release-2026-11-05.txt |
| SEC-03 | P0 · Intake/email | Bounded validated requests, durable rate controls, trusted identity, same-origin writes; retire public arbitrary email endpoints | Implemented and deployed; see docs/security/release-2026-11-05.txt |
| SEC-04 | P0 · Release | Capture schema/policy baseline; reproducible dependency/build checks; role-based regression tests; migration/rollback and deployment evidence | 90 automated regressions pass; current dependency audits show zero known vulnerabilities; live account acceptance passes; both native Git builds passed; temporary setup permission removed; SEC-07 complete |
| SEC-05 | P0 · Dependencies | Supported OpenNext Cloudflare build; patched pinned Next.js 15.5.29; existing adapter caps Next.js <=15.5.2; verify preview before Pages/domain cutover | Supported adapter deployed and clean build verified; legacy Pages auto-build disabled; both native Worker Git builds passed |
| AUTH-01 | P0 · Real-account acceptance | Single explicit PKCE code exchange; preserve safe return path; verify Google sign-in and receipt access on live domain | Deployed and real Google sign-in passed; pending receipt → admin rejection with notes → requester status verified on live domain |
| FLOW-01 | P1 · Submission | Save a pending request and receipt; explain sign-in if required; canonical cities; no self-publication; moderator can approve/reject with evidence | Implemented and deployed |
| FLOW-02 | P1 · Claims | Durable requester-bound claim; no early claimed flag; admin checks ownership evidence; atomic owner assignment; duplicate/racing claims handled | Implemented and deployed |
| FLOW-03 | P1 · Moderation | Unified pending/needs-review handling; approval distinct from information checks; affected-row confirmation; audit trail and accurate errors | Implemented and deployed |
| DATA-01 | P1 · Editorial | Audit 72 focus-city Home Services candidates (56 initially public); inspect seed provenance/duplicates; check public contacts, exact services, service areas and sources | 72 baseline candidates researched; twenty-eight individually sourced additions; 56 total dated website checks across categories and 27 unique original launch-category providers, plus specialized roof/bird/lighting and cultural supply. Mountain House: landscaping 8, handyman 5, cleaning 4, plumbing 6; Tracy: 8/5/5/8. Owner confirmations remain open. Latest sources/exclusions in docs/research/provider-legacy-pass-2026-11-06.json and earlier passes |
| DATA-02 | P1 · Trust | Hide unsupported stars; dated scoped checks; private contact/evidence separation; image source/rights review; correction and recheck cadence | 168 unsupported focus-city ratings cleared with audit trail; dated website-check scope and owner-claim labels deployed; image-rights and recheck operations remain open |
| DATA-03 | P1 · Accuracy | Correct aggregate counts, Supabase error handling, city-scoped modules and stale event/community presentation | Homepage counts use exact city queries; false trending removed; results show retry errors; pet board has recent/history views; city/category/discovery error and trust presentation corrected; Discover redesign implemented with four relaunch cities, exact-service routes, readable inventory counts and metadata; local mobile acceptance, native build and live route/metadata/city-card acceptance pass (`c605832`). Legacy Best Of replaced with city/category/service-preserving308 redirects; 110 tests, local/production308/404 and final native/live acceptance pass (`a2f71ad`). Pet board failure handling remains open: distinguish failed fetch from zero reports, suppress count/empty claims and offer retry; fault-injection acceptance required. City/category and broader SEO surfaces still need review |
| UX-01 | P2 · Product/design | Mobile prototypes: city/task homepage, results, business detail, submission and claims; test states, contrast, keyboard/touch access | Homepage/results/detail deployed; city pages redesigned with task search, checked service areas, contacts, pet links and honest wider-directory labels; 320px/390px production checks pass, keyboard skip/Escape work, 44px contact targets and full-width mobile evidence are live; resident testing remains open. Screenshot follow-up: footer community strip simplified to four launch cities with consistent high-contrast 44px links; deployed; tablet header overflow fixed and verified at 888px; 320px/1024px/1280px layout checks also pass |
| UX-02 | P2 · Engineering | Implement exact-service taxonomy and cities-served model, clear contact actions, dated trust labels, scoped search/empty states | Explicit service tags, source-backed service areas, dated trust details, direct contacts and honest empty shortlists deployed; two additional checked providers published. City/task-preserving detail links, checked-area/service related cards, request-first contact guidance and accessible actions deployed (`93d60a4`); native build and live 320px/390px/desktop acceptance passed. 101 tests; evidence in docs/discovery-provider-release-2026-11-06.md. Independent filter-removal, accessible search and city-card contact pass deployed (`5ce1ffc`); 106 tests, final TypeScript/OpenNext/native build and live empty-state/320px/390px acceptance pass. Evidence in docs/filter-openings-release-2026-11-06.md |
| UX-03 | P1 · Local visual identity | Exact-city street photography with confirmed2026 capture and reusable rights; visible source/creator/license/adaptation credits | Tracy July 8, 2026 Mapillary photograph verified, deployed and production accepted (native build 9c74bb7d-193c-47c8-8805-893024130a77). Mountain House replacement unresolved: open catalog checks yielded no qualifying candidate, City content rights reserved. Three joined FB groups reviewed; aerial and ground-level leads held, no external reuse permission established. Retain accurately labeled 2026 satellite image; private evidence outside Git. Existing-rights-only sourcing; user prohibits outreach, no messages sent. Commons geographic and Panoramax capture-date checks yielded no qualifying replacement; source evidence retained |
| OPEN-01 | P2 · Local editorial | Source-checked openings/closures, actual city and status, current links, no expired promotions or invented future events; monthly recheck and stale-feature expiry | New openings researcher/community editor responsibilities documented in OPERATIONS.md. Five source-linked updates for Mountain House/Tracy/Lathrop deployed on homepage and city pages; sixth Manteca Jersey Mike’s update source-checked, deployed and production accepted; evidence in docs/research/local-openings-2026-11-06.md. Native build and live city/mobile acceptance pass; next editorial review due December 6, unrefreshed updates expire after that date. Twice-weekly chat refresh active, Tuesday/Friday9AM Pacific |
| UX-05 | P1 · Explore freshness | Current city-aware Explore menu and Discover page, live source-check cards/events, cultural and exact-service shortcuts, accessible phone navigation | Deployed925f141/native52235ad5-f8a9-4236-9dd2-727f47af39c1 success;113tests, TypeScript/OpenNext and production four-city/search/390px acceptance pass |
| CULT-01 | P1 · Community relevance | Source-check Indian groceries, food, language/cultural classes and public celebrations while retaining inclusive city-wide discovery | Nine food/grocery/language/dance listings newly checked or repaired across four cities; Lathrop Diwali and Manteca observance published with honest participation/time limits; MH community education added. City/topic cultural-class guide deployed10964bc,114tests/native/live acceptance pass; Tabla lessons added. Continue wider offerings and source checks; no profiling or outreach |
| DATA-04 | P1 · Regional coverage | Expand useful service and event coverage to all four relaunch cities; keep city/service freshness and source evidence explicit | Founder scope expanded November6. Latest checked landscaping/handyman/cleaning/plumbing: Mountain House8/5/4/6, Tracy8/5/5/8, Lathrop5/3/5/7, Manteca5/3/5/6. Continue underserved categories; no blanket legacy-inventory verification claim |
| IMG-01 | P2 · Service/event imagery | Useful city-relevant service and actual-event photos with creator, source, capture context, existing reuse grant and visible credits | Open: sixteen initial city/service scopes and five event images recorded in research/service-event-image-backlog-2026-11-06.json; rights-reserved portfolio/flyer leads held. No images borrowed; UX-03 exact-city2026 requirement unchanged |
| CULT-02 | P1 · Class discovery | City/topic guide for checked language/culture, dance and music programs; contact/source/date and honest empty states | Deployed10964bc/native16815f0e-7f62-4666-9534-b6d6c526c3df;114tests and local320/live390px filters/city/recovery acceptance pass. Expand inventory and validate with residents |
| PET-05 | P1 · Pet progress clarity | Distinguish sightings from secured animals; reporter-owned timeline for scan/contact/reunion, private ownership evidence and moderated disputes | First increment deployed9e2c6b4/nativea39cde72-f4e2-4986-bb62-e6b11116e666;121tests/TypeScript/OpenNext/local and live mobile acceptance pass; real-reporter pilot open. Follow-ups: possible-match confirmation, chip/contact milestones and disputes. See pet-progress-release-2026-11-06.md. Qualitative FB thread evidence, no automatic import or unverified animal-care/legal advice. Existing status/DM features remain live |
| DATA-05 | P1 · Quote preparation | Cleaning scope checklist and fabricate/repair/install guidance; existing contacts, no prices or booking promises | Backlog, next after PET-05; detailed Lathrop threads; acceptance in research/resident-priorities-2026-11-06.md |
| SEASON-03 | P1 · Eligibility and venue | Readable actual occurrence date/year, venue, organizer audience and conflict handling for classes/events | Backlog; preserve live calendar/expiry; primary-source verification required |
| DATA-06 | P1 · Delivery clarity | Separately checked pickup base, delivery cities, preorder cutoff and retail/wholesale; explicit unknown fees/availability | Backlog; no geography inference from FB group |
| PET-06 | P1 · Official animal resources | City/species/jurisdiction-specific official sources and dated contact/eligibility checks | Tracy official city-jurisdiction and report/appointment source checked; other cities/species and form destinations remain queued. No resource UI or crowdsourced medical/legal claims |
| FAMILY-01 | P2 · Family-care evidence | Verify childcare identity, official license source/date and current scope before expansion | Candidate leads only; self-promotion is not resident demand |
| COMM-04 | P2 · Community offer lifecycle | Available/reserved/collected/expired and private pickup; moderation and ownership checks | Hold behind core usefulness/resident validation; no new marketplace published |
| FB-01 | P1 · Resident research | Detailed accessible-group post-by-post review across four cities; body/comments/outcome/source/date coverage ledger; anonymized product implications | Active, incomplete. Nine initial group batches /30 mixed-completeness records; new priorities in research/resident-priorities-2026-11-06.md. Initial30-day target; private ledger outsideGit, remaining groups/posts tracked. No messages, joins, bulk copying or representative-prevalence claim; research/facebook-needs-review-2026-11-06.md |
| FRESH-01 | P1 · Living-directory upkeep | Twice-weekly primary-source refresh, stale-event/offer handling, useful additions/corrections, planning/refresh ledger and production acceptance | ACTIVE heartbeat automation moholocal-twice-weekly-freshness-refresh, Tuesday/Friday9AM America/Los_Angeles; first future run November10. Attached to current chat, no outreach; meaningful-change notifications only |
| UX-04 | P2 · Visual cards | Photo-led opening/service/event headers, contained secondary logos, text beneath images and accessible detail/contact actions; provenance and exact-location rules retained | Founder image references reviewed November6. Tracy city-backdrop photo headers implemented with explicit city-versus-business/event context and creator/license credits; 111 tests, OpenNext/native build and live320px acceptance pass. Genuine storefront/service/event asset rights and Domino’s exact-location evidence unestablished, no reference image published. Follow IMG-01 procurement |
| OPS-01 | P2 · Operations | Maintainable admin queues, correction ownership, monthly link checks and proposed 90-day fact rechecks; availability expires | FLOW-03 · Backlog |
| SEO-01 | P2 · Release | Preserve IDs/URLs or redirect; canonical HTTPS host and bare-domain behavior; sitemap/structured data; no private/pending indexing | Bare-domain www redirect confirmed in browser; broader sitemap/structured-data/private indexing and legacy routes remain open |
| PILOT-01 | P3 · Validation | 30–40 unique checked providers; four launch categories; useful coverage in both cities; 20 residents and 10 providers in pilot | P0/P1 gates · Backlog |
| METRIC-01 | P3 · Analytics | Measure search success, no results, contacts, replies, corrections, freshness and maintenance cost with minimal personal data | First optional outcome-report increment implemented; passive search/contact instrumentation and genuine participation open |
| GROW-01 | P3 · Distribution | Shareable useful pages; local search; owner/resident research; administrator partnerships subject to group rules and explicit outreach authorization | Pilot outcomes · Backlog |
| SEC-06 | P1 · Follow-up | Authenticate/rate-limit legacy anonymous reactions; review pg_trgm schema and compromised-password checking availability; no-policy private tables intentionally deny browser access | Complete: confirmed-account reactions with durable 60/hour quota; old definer execution revoked; pg_trgm moved; compromised-password protection enabled |
| OPS-02 | P1 · Delivery | Connect moho-web Worker to GitHub Builds or provision scoped CI credentials; legacy Pages main auto-build must not be used for the OpenNext branch | Complete: both existing Workers connected to moho-app/main; clean push-triggered builds passed; temporary Builds Configuration Edit removed, registry access denied with 403; watch paths isolate app/worker changes; legacy Pages auto-build disabled |
| SEC-10 | P0 · Rendering | Escape listing-derived JSON-LD script data so submitted text cannot terminate the script tag | Deployed: central safe serializer used by 33 JSON-LD pages; script-termination regression passes |
| SEC-09 | P1 · Contributions | Scope public replies/reviews to published parent records; confirmed account identity and persistent daily budget for direct posts/replies/reviews | Database deployed: parent publication boundaries and confirmed account identity enforced; shared durable 60/day contribution quota; role regression tests pass |
| SEC-08 | P1 · Legacy intake | Retire anonymous suggestion/report inserts and direct pet publication; route existing URLs to saved, confirmed-account intake; retain lost/found/reunited status through moderation | Database and redirects deployed: suggestion/correction/pet legacy writes closed; existing URLs route to moderated intake; pet status preserved |
| SEC-07 | P0 · Credentials | Remove legacy embedded service credentials, scan tracked files, rotate exposed legacy credentials and verify ingestion/web after rotation | Complete: five scripts sanitized; modern keys deployed; legacy apikeys disabled and previous HS256 verifier revoked; old-key REST/Auth/Storage requests all return 401; modern server and signed-in requester checks pass |
| PRIV-01 | P1 · Release policy | Replace verified 404 privacy/terms routes with accurate data-handling and participation information based on actual operations; validate footer destinations | Deployed: accurate Privacy and Terms, message/report boundaries, retention limits and operator contact. Live pages/footer verified; both native builds pass |
| PET-02 | P1 · Resident discussion | Report-linked discussion threads with confirmed-account replies, durable limits, reporting and moderation; published-parent boundaries | Implemented/deployed November 5; published-parent comments, confirmed account, owner soft-hide, reporting, moderation and durable quotas; 55 local regressions pass; live anonymous gates, owner inbox and moderation queue verified; both native builds pass |
| MSG-01 | P1 · Private contact | Report-linked DMs with participant-only access, explicit recipient, blocking, reporting and spam controls; no public phone/location requirement | Deployed participant-only inbox, blocking and reported-message moderation; no admin conversation access. MSG-03 adds opt-in push and capped native Cloudflare email pilot after operator inbox delivery. No production test DMs sent |
| MSG-02 | P1 · Notifications | Durable private unread counts, participant-only read cursors, global badges and optional no-content browser alerts; blocked threads silent | Durable unread badges/read cursors deployed. Foreground popup controls replaced by optional durable push under MSG-03; inbox remains usable without notification permission |
| MSG-03 | P1 · Away notifications | Opt-in confirmed-address email and per-device encrypted push; generic content, unsubscribe, blocked/read cancellation, bounded retries and durable leases | Deployed queue, preferences, encryption, unsubscribes, resident push opt-in and self-test receipts. 90 tests pass. Cloudflare native email avoids exhausted Resend quota; actual operator Gmail Inbox delivery verified. Limited pilot deployed and live email opt-in verified; hard 500-attempt/31-day budget including retries. Actual closed-tab Chrome received/displayed receipts passed after hosted safeupdate and redirect fixes |
| PET-04 | P1 · Automatic freshness | Public report expires 30 days after confirmation/creation, immediate database visibility rule, scheduled status audit, reporter renewal and preserved moderation holds | Deployed migration 20261106043716, expiry RLS, five-minute scheduled audit and reporter renewal. 67 regressions, native builds and signed-in management acceptance pass. All 60 report rows preserved; no fake public pet test |
| MSG-04 | P1 · Email operational gate | Restore provider sending availability, confirm an actual delivered operator test, add authenticated delivery/failure events and bounce/suppression handling; HTTP acceptance alone must not be labeled delivered | Deployed and verified: exact domain/account/subscription queue filtering, private lifecycle events, duplicate/early-event reconciliation, bounded retry/dead letters, bounce/complaint address pauses and cancellation, current-address protection. Real operator delivery event matched its acceptance ID. 90 regressions pass; no resident opt-ins/test DMs. Monitor dead letters and shared allowance; in-app operator paging and automated dead-letter replay remain separate follow-ups |
| MSG-05 | P1 · Real device acceptance | Owned-device self-test through scheduled encrypted delivery, capability-bound received/displayed/opened receipts, no fake pets or DMs | Actual Chrome test passed: encrypted push received and browser display confirmed at 9:45 PM with test inbox tab closed, browser running. No fake pet/DM. Phone-specific installation/permission/device-label guidance deployed; iPhone/iPad/Android logic and iPhone setup simulation pass. Physical phone/control tools unavailable; native phone delivery, OS banner/click and fully quit browser testing remain pending device access |
| PET-03 | P1 · Report lifecycle | Linked reporter can confirm lost/found/reunited or archive/restore; revision guard, private audit, moderation holds preserved | Deployed: archive returns to private management for restore; owner/revision/hold/archive tests pass, account-scoped management page verified; no imported-owner guessing or production test status changes |
| PET-01 | P1 · Community utility | Reuse existing city filters and lost/found/reunited states; add recent-confirmation/expiry, owner updates, moderated reporting, consented public contact and privacy-safe location; audit imported records before presenting them as current | Recent/history presentation, moderated intake, source caution, reporter status/archive/restore and automatic 30-day expiry/renewal deployed. Eleven unsourced reunion stories held. Wider editing, privacy-safe photos and imported-source evidence remain open |
| SEASON-01 | P1 · Engagement pilot | Thanksgiving/Christmas 2026 source-checked events, city/month browsing, organizer links, calendar downloads, expiry and participation requirements | Nineteen approved event occurrences (11 seasonal and8 community) published across four cities, including organizer-checked Mountain House Diwali Mela; November craft, stroll, Veterans Day and library games added with checked times and participation details; Manteca park/parade and Lathrop parade added with truthful source/venue limitations; city/month filters, Pacific-time display/expiry and .ics downloads implemented. Native/live acceptance complete; 96 tests and production calendar download verified. Event discussions and seasonal notification consent remain open; no unverified imagery or attendance |
| SEASON-02 | Later · Community celebrations | Halloween 2027, cultural celebrations, owner-consented display submissions and clearly labeled expiring offers; separate season/city notification opt-in and real account-only saves/RSVPs | SEASON-01 pilot outcomes; no private Facebook photos/addresses, inferred beliefs or invented attendance |
| AI-01 | P2 · Useful discovery | Natural-language service/city search grounded in published listing evidence; dated sources, explicit unknowns, normal search fallback and existing contact actions; evaluate supported matches and contact outcomes | Planned after notification delivery and expiry; no AI integration deployed, no vendor selected |
| AI-02 | Later · Editorial assistance | Suggest duplicate/stale-record checks and draft categories from permitted public sources; human evidence review before any publication; exclude private discussions/DMs | AI-01 evaluation and editorial capacity · Planned |
| REV-01 | Later · Business | Free basic pilot; validate paid value; disclose sponsorship and separate payment from verification | Demonstrated useful inquiries · Deferred; current plan is MONEY-01 above |
| EXP-01 | Later · Categories | Validate auto repair, catering, childcare/preschools; expand geography only after maintenance economics work | Pilot outcomes · Deferred |
| ARCH-01 | Later · Architecture | Optional measured Astro prototype; no framework migration for current relaunch | Demonstrated benefit · Deferred |

Launch categories: handyman/small repairs (including painting), plumbing, house cleaning, landscaping/yard maintenance. Priority is qualitative, not a measured market-size ranking. Confirm approximately 4–5 useful choices per category serving each city; do not duplicate providers across cities.

Pilot decision gates (proposed internal experiment, not industry benchmarks): at least 15/20 residents find two plausible providers within two minutes; at least 8 contact one; at least 80% of contacted providers reply within two business days (report denominator). Every public trust claim needs dated evidence and every pilot listing needs a working contact. Contact clicks do not establish completed jobs.

Evidence baseline: read-only audit at 8bf92e2; 430 focus-city records pass existing public flags, only 17 business records have dated verification, 65 focus public records lack phone and website, and 123 have positive stars without positive review counts. These are candidate records, not independently checked businesses. Competitor/Facebook research supports task fit, service geography, contact clarity and documented freshness; it does not establish product-market fit. No outreach authorized by this backlog.

Execution order: P0 access controls → saved submission/claim/moderation flows → checked data and redesigned discovery → pilot → expansion/revenue. Product, security, engineering, editorial and validation responsibilities remain explicit in each work item.

---

> **Version:** March 2026
> **Source:** MoHoLocal Master Playbook and Product Bible

---

> **History from here to the end of this file.** Everything below was written in March and April 2026 and is kept as a record. Its "current", "active" and "next" labels, its five-city and South Bay scope, seeding steps and Google photo steps no longer apply. The current queue is at the top of this file.

## CURRENT SPRINT — March 2026

**Focus:** Directory UX and regional discovery improvements

1. ~~**Activity Feed Page**~~ ✅ — `/activity` page live (commit 56a8b95)

2. ~~**Business Detail Page UX Improvements**~~ ✅ — Share button, image gallery, map embed (commit 0fe9922)

3. ~~**Pending Queue Audit**~~ ✅ — Tracy, Lathrop, Manteca, Brentwood audited; ~10 businesses approved, fakes/chains removed (commit a3ef577)

4. ~~**Directory Pagination Safety**~~ ✅ — Verified already implemented (PAGE_SIZE=20, load-more pattern)

5. ~~**Regional Discovery Entry**~~ ✅ — `/discover` page live: 5-city × 9-category matrix with live counts, city-aware category nav on homepage (commit c1fd5c0)

6. ~~**Directory Search Improvements**~~ ✅ — Click-to-call, website on cards, claim badge, instant debounced search (commit c1fd5c0)

7. ~~**Mobile Responsiveness**~~ ✅ — Directory, homepage, and business detail pages fixed (commit afcb3dc)

8. ~~**Discovery Page UX**~~ ✅ — Search bar + guidance text added to `/discover` hero (commit 2d56db2)

---

## CLOSED SPRINT — Listing Density + FIFA Discovery ✅

**Focus:** Fill the directory, capture event-anchored traffic, and convert business owners.

**Window:** March 2026

### Sprint Outcome

| Task | Status |
|------|--------|
| Email notifications (claim + submission flows) | ✅ Complete |
| Overpass seeding via `seed_overpass.py` (+285 new candidates) | ✅ Complete |
| 527 listings promoted → 1,324 approved + verified total | ✅ Complete |
| `/restaurants-near-levis-stadium` | ✅ Live |
| `/coffee-near-levis-stadium` | ✅ Live |
| `/best-bars-watch-world-cup-san-jose` | ✅ Live |
| TypeScript undefined rating fix (commit `3140d36`) | ✅ Complete |
| Google Search Console submission (all 3 FIFA pages) | ✅ Complete |
| Mountain House restaurant integrity audit | ✅ Complete — 41 of 48 records flagged as `pending_review` (fabricated seed data from earlier scripts) |
| `seed_overpass.py` 3-rule ingestion safeguard (commit `27ba557`) | ✅ Complete |
| Data source roles policy added to `BULK_IMPORT_DATA_SOURCES.md` (commit `ae12e0a`) | ✅ Complete |

**Held:**
- `/late-night-food-santa-clara` — blocked on `hours` column data. Restore when Yelp Fusion or Google Places hours are available.

### Integrity Audit Note — Mountain House

During this sprint, a review of Mountain House restaurant listings revealed 41 of 48 records contained fabricated data (sequential phone numbers, sequential fake addresses) inserted by earlier seed scripts (`seed_businesses_5.py`, `seed_businesses_6.py`). These records were marked `pending_review` via SQL and removed from the public directory.

Root cause: earlier seed scripts did not enforce address, phone, or name validation before insertion.

Fix: `seed_overpass.py` now implements the 3-rule ingestion safeguard at insert time. All future seed scripts must follow the same pattern (see `PLAYBOOK_V1_PRODUCT.md → Seed Ingestion Safeguard`).

Open items from this sprint carrying into the next:
1. Verify and restore confirmed real chains (Starbucks, Chipotle, Arco, Safeway) in Mountain House with correct addresses and phones
2. Verify 5 Tier 5 records (Taqueria La Mexicana, Tandoori Pizza, THub Cafe, Sourdough & Co., Arya Grill) against Google Maps
3. Run the same integrity audit pattern on other cities for the same date-range seed batches

---

## ACTIVE SPRINT — Sprint 2: Data Trust + FIFA Traffic Capture 🏃

**Theme:** Data Trust + FIFA Traffic Capture
**Timebox:** 1 week — March 2026
**Scope constraints:** No new cities. No additional seeding scripts. No schema changes.

---

### ~~Task 1 — Mountain House Data Cleanup~~ ✅ COMPLETE — March 2026

**Outcome:** Mountain House restaurants restored from 2 → 10 approved + verified. All data integrity issues resolved.

| Metric | Before | After |
|--------|--------|-------|
| approved + verified restaurants | 2 | **10** |
| approved + unverified (⚠️ trust gap) | 1 (Arya Grill) | **0** |
| pending_review + verified=true (contradictory) | 12 | **0** |
| pending_review + verified=false (clean) | 27 | **40** |

**Verified and promoted (Yelp + Google Maps + official sites, March 2026):**
- Taqueria La Mexicana — 19697 Mountain House Pkwy — (209) 207-9219 ✅
- Tandoori Pizza — 1140 Traditions St — (209) 784-8100 ✅
- THub Cafe — 1158 Tradition St — (209) 989-8482 ✅
- Sourdough & Co. — 19673 Mountain House Pkwy — (209) 221-0003 ✅
- Starbucks — 19699 Mountain House Pkwy — (209) 322-1517 ✅
- Chipotle Mexican Grill — 18011 W Grant Line Rd — (209) 654-0725 ✅
- Safeway — 19555 S Mountain House Pkwy — (209) 362-1256 ✅
- Fremont Kabob Restaurant — 19693 Mountain House Pkwy — (209) 207-9798 ✅ (bonus insert)
- Spicy Bites — 1166 Tradition St — (209) 901-2982 ✅ (bonus insert, opened Jul 2025)

**Skipped (unverifiable):**
- Arya Grill — real location is in Tracy (21459 S Reeve Rd), not Mountain House — demoted to `pending_review`
- ARCO — no verified Mountain House 95391 address found; Safeway Express fuel (non-ARCO) exists separately

**SQL committed:** `sql/sprint2_mh_cleanup.sql` (commit `777d8e2`)
**Data fixes committed:** `7cfa438` (trustedListings helper), `8905d8c` (doc fixes)

**Integrity rule enforced:** `status='approved'` AND `verified=true` on all public queries — dual trust gate confirmed clean across all 10 restaurant records.

---

### Task 2 — Google Places Verification Pipeline

**Goal:** Implement a lightweight enrichment workflow using Google Places API to verify seeded listings.

**Workflow:**

```
OSM / Overpass → candidate seed → status='pending'
  → Google Places lookup → name match + address match + phone
  → if match: enrich phone/website/place_id, flag for approval
  → founder reviews → approved + verified = true
```

**Implementation rules:**
- Enrich only — never create new rows from Places data
- Match criteria: name similarity ≥ threshold AND address city match
- Enrich fields: `phone`, `website`, `hours`, `place_id`
- Do not auto-set `verified = true` — enrichment flags a record as ready for human review
- Extend `verify_business_places.py` (already exists) — do not create a new script
- No schema changes required

**Out of scope:**
- Bulk Places seeding
- Automated approval
- New database tables

---

### ~~Task 3 — FIFA Discovery Page: Watch Parties~~ ✅ COMPLETE — March 2026

**Goal:** Add one additional FIFA discovery page capturing watch party search intent.

**Page to build:**

| Route | Target Query | Source Listings |
|-------|-------------|----------------|
| `/best-places-watch-world-cup-san-jose` | "best places to watch World Cup near San Jose" | Tracy + Manteca + Lathrop restaurants/bars |

**Rules (same as existing FIFA pages):**
- Must pull from `approved + verified` listings only — no static or fabricated content
- Minimum 3 real listings required to publish
- Intro paragraph must be real local guide text — not generic filler
- Include `ItemList` schema + `BreadcrumbList` schema
- Edge runtime (`export const runtime = 'edge'`)
- No new tables, no new API routes, no new infrastructure

**Existing FIFA pages (reference — do not modify):**
- `/restaurants-near-levis-stadium` ✅ live
- `/coffee-near-levis-stadium` ✅ live
- `/best-bars-watch-world-cup-san-jose` ✅ live

**Held:**
- `/late-night-food-santa-clara` — still blocked on `hours` data. Do not build this sprint.

---

### Sprint 2 Success Criteria

- [x] Mountain House has ≥ 10 real, verified restaurant listings (up from 2) ✅ **10 confirmed**
- [x] All fabricated `pending_review` records resolved — contradictory states corrected ✅
- [x] Tier 5 records verified against Google Maps — 4 promoted, 1 (Arya Grill) correctly skipped ✅
- [x] `verify_business_places.py` enrichment pipeline updated and documented ✅ (commit `7b9db3c`)
- [x] `/best-places-watch-world-cup-san-jose` live with ≥ 3 real listings ✅ (commit `9a8cb3c`)
- [x] New FIFA page submitted to Google Search Console ✅ (March 2026 — indexing requested)

---

## SPRINT 3 — SEO Discovery Expansion ✅ COMPLETE — March 2026

**Focus:** Expand organic search surface area via city/category discovery pages + sitemap + internal linking.

**Commit:** `642b7eb`

### Sprint 3 Outcome

| Task | Status |
|------|--------|
| 5 new city/category discovery pages | ✅ Complete |
| Internal linking — Related Local Guides sections | ✅ Complete |
| Sitemap updated — 9 discovery pages added | ✅ Complete |

### Pages Built

| Route | City | Category | Filter |
|-------|------|----------|--------|
| `/best-restaurants-tracy` | Tracy | Restaurants | All (top by review_count) |
| `/best-coffee-tracy` | Tracy | Restaurants | Coffee/cafe keywords |
| `/best-brunch-manteca` | Manteca | Restaurants | Brunch/breakfast keywords |
| `/best-dentists-mountain-house` | Mountain House | Health & Wellness | Dental keywords |
| `/best-family-restaurants-tracy` | Tracy | Restaurants | Family/cuisine keywords |

### Internal Links Added

- `/best-restaurants-tracy` → coffee, family restaurants, bars (World Cup)
- `/best-coffee-tracy` → restaurants, brunch, Levi's Stadium
- `/best-brunch-manteca` → restaurants, family restaurants, watch parties
- `/best-dentists-mountain-house` → health/wellness, Tracy restaurants, family
- `/best-family-restaurants-tracy` → restaurants, coffee, brunch
- `/restaurants-near-levis-stadium` → updated with both FIFA + Local Guides sections (6 links)
- `/best-places-watch-world-cup-san-jose` → updated with Local Guides section (3 new links)

### Sitemap Changes

Added `DISCOVERY_PAGES` array to `/sitemap.xml/route.ts`:
- 4 existing FIFA pages now explicitly listed
- 5 new Sprint 3 pages added
- All at `changefreq: weekly`

---

## SPRINT 3.5 — South Bay Expansion ✅ COMPLETE — March 2026

**Theme:** Demand → Supply Injection
**Trigger:** FIFA World Cup 2026 at Levi's Stadium (June 2026) + high South Bay search intent
**Founder directive:** Scope officially expanded beyond 209 to Santa Clara County

### Goals

- Seed high-intent business data for South Bay cities
- Support cross-region discovery (209 corridor → Levi's Stadium)
- Capture FIFA-driven and metro search traffic before June 2026
- Validate that no pages return empty states for food/drink queries

### Target Cities

| City | County | Focus |
|------|--------|-------|
| San Jose | Santa Clara County | Bars, Restaurants, Cafes |
| Santa Clara | Santa Clara County | Bars, Restaurants, Cafes |
| Sunnyvale | Santa Clara County | Bars, Restaurants, Cafes |

### Scope Constraints

- Bars, Restaurants, Cafes ONLY — no full-category expansion yet
- No schema changes
- No new UI features
- South Bay cities accessible via direct URL; NOT added to nav city picker

### Sprint 3.5 Final Metrics

| City | Seeded | Enriched | Photos | Match Rate |
|------|--------|----------|--------|------------|
| San Jose | 324 | 215 | 1,075 | 66% |
| Santa Clara | 100 | 52 | 253 | 52% |
| Sunnyvale | 83 | 61 | 296 | 73% |
| **Total** | **507** | **328** | **1,624** | **65%** ✅ |

### Sprint 3.5 Tasks

| Task | Status |
|------|--------|
| `seed_southbay.py` written with Overpass + 3-rule safeguard | ✅ Complete |
| Cross-city dedup fix — OSM city validation + global address dedup | ✅ Complete |
| `[city]/page.tsx` — San Jose, Santa Clara, Sunnyvale added to CITY_MAP | ✅ Complete |
| `[city]/[category]/page.tsx` — South Bay cities added to CITY_MAP | ✅ Complete |
| `verify_business_places.py` — South Bay cities added to city guard list | ✅ Complete |
| BIBLE.md — Market Expansion Policy + Production-Ready Listing Standard added | ✅ Complete |
| PLAYBOOK.md — Expansion Play + image enrichment as mandatory step documented | ✅ Complete |
| Run `seed_southbay.py --force-approve` on founder machine | ✅ Complete — 507 records inserted |
| Spot-check dedup guard — re-run showed 0 new records (all 507 existing) | ✅ Complete |
| Image enrichment — San Jose (`verify_business_places.py --city "San Jose"`) | ✅ Complete — 215 enriched, 1,075 photos |
| Image enrichment — Santa Clara | ✅ Complete — 52 enriched, 253 photos |
| Image enrichment — Sunnyvale | ✅ Complete — 61 enriched, 296 photos |
| BIBLE.md — Expansion Standard v1 section added | ✅ Complete |
| PLAYBOOK.md — Success Criteria + Locked Execution Order added, version bumped to v8 | ✅ Complete |
| **`lib/cities.ts` — Canonical 8-city config created (single source of truth)** | ✅ Complete |
| **Hardcoded city arrays removed from homepage, discover, directory** | ✅ Complete |
| **South Bay cities visible in Browse by City, Choose Your City, Directory filters** | ✅ Complete |
| **City state sync fix — nav picker and banner now derive city from pathname** | ✅ Complete |
| **Zero-rating UI cleanup — `rating=0`/`null`/`review_count=0` hides rating UI globally** | ✅ Complete |
| **BIBLE.md — City System Architecture section added (locked rules)** | ✅ Complete |
| **PLAYBOOK.md — City Handling, UI Consistency, and Rating Display standards added** | ✅ Complete |
| Submit `/san-jose`, `/santa-clara`, `/sunnyvale` to Google Search Console | ⬜ Founder action required |

> **Platform note:** With shared city config, city state sync, and unified UI surfaces complete, the platform is now structurally ready for multi-city scaling. Adding any future city requires editing a single file: `lib/cities.ts`.

### Success Criteria

- [x] San Jose, Santa Clara, Sunnyvale city pages show restaurant/bar listings
- [x] 507 businesses seeded (324 / 100 / 83 per city)
- [x] Image enrichment complete — 65% overall match rate (≥60% threshold met)
- [x] 1,624 verified Google Places photos saved to Supabase Storage
- [x] Zero duplicate records (dedup guard confirmed idempotent)
- [x] Every enriched listing has at least 1 verified image (Google Places)
- [x] `lib/cities.ts` created — single source of truth for all 8 cities
- [x] Nav, Homepage, Discover, Directory unified — all derive from shared config
- [x] City state sync fixed — pathname always drives active city in nav
- [x] Zero-rating UI suppressed across all card surfaces
- [ ] Submit city pages to Google Search Console (founder action)

### Execution Instructions (Founder)

```bash
# Step 1 — Seed listings (all 3 cities in single command for cross-city dedup)
SUPABASE_SERVICE_ROLE_KEY=<key> python3 seed_southbay.py --force-approve

# Step 2 — Image enrichment (REQUIRED — run after seeding)
# Requires GOOGLE_PLACES_API_KEY in .env.local
python3.11 verify_business_places.py --city "San Jose" --dry-run
python3.11 verify_business_places.py --city "San Jose"

python3.11 verify_business_places.py --city "Santa Clara" --dry-run
python3.11 verify_business_places.py --city "Santa Clara"

python3.11 verify_business_places.py --city "Sunnyvale" --dry-run
python3.11 verify_business_places.py --city "Sunnyvale"

# Step 3 — UI validation
# Visit /san-jose, /santa-clara, /sunnyvale and spot-check business detail pages
# Confirm hero image and gallery render (no empty placeholders)
```

> ⚠️ South Bay rollout is NOT complete until image enrichment finishes.
> Do not submit pages to Google Search Console until galleries are live.

### Commits

| Commit | Description |
|--------|-------------|
| `8484e9a` | seed_southbay.py + city page South Bay support |
| `33170fb` | BIBLE.md, ROADMAP.md, PLAYBOOK.md doc alignment |
| `f0a9592` | Cross-city dedup fix (OSM city validation + global address dedup) |
| `adf1580` | seed_southbay.py — auto-load .env.local (_load_env_local() function) |
| *(sprint close)* | BIBLE.md Expansion Standard v1 + PLAYBOOK.md v8 + ROADMAP.md Sprint 3.5 COMPLETE + Sprint 5 |
| `e0b97ce` | City state sync fix — getCityFromPath(), pathname-driven nav, handleCitySelect routing |
| `347ce8e` | lib/cities.ts + unified city config across homepage/discover/directory + zero-rating UI fix |

---

## SPRINT 4 — SEO Surface Expansion ✅ COMPLETE — March 2026

**Focus:** Scale the discovery page layer — new city/category pages, cross-linking mesh, sitemap coverage.

**Commit:** `f48c987`

**Scope constraints:** No schema changes. No DB migrations. No cron changes. No ingestion changes. No UI redesign. SEO + linking only.

### Sprint 4 Outcome

| Task | Status |
|------|--------|
| Task 1 — Discovery links injected into all city/category pages | ✅ Complete |
| Task 2 — Existing discovery pages cross-linked (Related sections expanded) | ✅ Complete |
| Task 3 — 20 new discovery pages created (7 Tracy, 6 Mountain House, 7 Manteca) | ✅ Complete |
| Task 4 — Sitemap updated (DISCOVERY_PAGES 9 → 29 entries) | ✅ Complete |
| Task 5 — Trust model verified on all new pages | ✅ Complete |

### New Pages Built

**Tracy (7 pages)**

| Route | Category | Filter |
|-------|----------|--------|
| `/best-pizza-tracy` | Restaurants | PIZZA_KEYWORDS |
| `/best-breakfast-tracy` | Restaurants | BREAKFAST_KEYWORDS |
| `/best-lunch-tracy` | Restaurants | LUNCH_KEYWORDS |
| `/best-dinner-tracy` | Restaurants | DINNER_KEYWORDS |
| `/best-hair-salon-tracy` | Beauty & Spa | HAIR_KEYWORDS |
| `/best-nail-salon-tracy` | Beauty & Spa | NAIL_KEYWORDS |
| `/best-dentists-tracy` | Health & Wellness | DENTAL_KEYWORDS |

**Mountain House (6 pages)**

| Route | Category | Filter |
|-------|----------|--------|
| `/best-pizza-mountain-house` | Restaurants | PIZZA_KEYWORDS |
| `/best-breakfast-mountain-house` | Restaurants | BREAKFAST_KEYWORDS |
| `/best-lunch-mountain-house` | Restaurants | LUNCH_KEYWORDS |
| `/best-dinner-mountain-house` | Restaurants | DINNER_KEYWORDS |
| `/best-hair-salon-mountain-house` | Beauty & Spa | HAIR_KEYWORDS |
| `/best-nail-salon-mountain-house` | Beauty & Spa | NAIL_KEYWORDS |

**Manteca (7 pages)**

| Route | Category | Filter |
|-------|----------|--------|
| `/best-pizza-manteca` | Restaurants | PIZZA_KEYWORDS |
| `/best-breakfast-manteca` | Restaurants | BREAKFAST_KEYWORDS |
| `/best-lunch-manteca` | Restaurants | LUNCH_KEYWORDS |
| `/best-dinner-manteca` | Restaurants | DINNER_KEYWORDS |
| `/best-hair-salon-manteca` | Beauty & Spa | HAIR_KEYWORDS |
| `/best-nail-salon-manteca` | Beauty & Spa | NAIL_KEYWORDS |
| `/best-dentists-manteca` | Health & Wellness | DENTAL_KEYWORDS |

### Internal Linking Added

**Task 1 — `app/[city]/[category]/page.tsx`**

Added `DISCOVERY_LINKS` static map covering 9 city/category combinations. Injects a "Local Guides" pill row at the bottom of each matching category page — zero extra DB queries.

City/category combos with injected links: `tracy/restaurants` (5 links), `tracy/beauty-spa` (2), `tracy/health-wellness` (1), `mountain-house/restaurants` (3), `mountain-house/health-wellness` (1), `mountain-house/beauty-spa` (2), `manteca/restaurants` (4), `manteca/health-wellness` (1), `manteca/beauty-spa` (2), `lathrop/restaurants` (3). **Total: ~24 new outbound links across 10 category pages.**

**Task 2 — Existing discovery pages updated (9 files)**

Related sections expanded from 3-link flex-row to 5-link flex-wrap layout on:
- `/best-restaurants-tracy`, `/best-coffee-tracy`, `/best-family-restaurants-tracy`
- `/best-brunch-manteca`, `/best-dentists-mountain-house`
- `/restaurants-near-levis-stadium`, `/coffee-near-levis-stadium`
- `/best-bars-watch-world-cup-san-jose`, `/best-places-watch-world-cup-san-jose`

**Total new internal links added (Tasks 1 + 2):** ~69

### Sitemap Update

`DISCOVERY_PAGES` in `app/sitemap.xml/route.ts` expanded from 9 → 29 entries (+20 Sprint 4 pages). All new entries at `changefreq: weekly`. Static URL count increases from ~117 → ~137.

### Trust Model

All 20 new discovery pages enforce dual trust gate:
```ts
.eq('status', 'approved')
.eq('verified', true)
```
No page deviates. Keyword fallback (`featured.length < 3 → show all`) still enforces the same gate — broader pool, same trust requirements.

### GSC Indexing (Founder Action Required)

Submit all 20 new pages in Google Search Console → URL Inspection → "Request Indexing":

```
/best-pizza-tracy               /best-pizza-mountain-house         /best-pizza-manteca
/best-breakfast-tracy           /best-breakfast-mountain-house      /best-breakfast-manteca
/best-lunch-tracy               /best-lunch-mountain-house          /best-lunch-manteca
/best-dinner-tracy              /best-dinner-mountain-house         /best-dinner-manteca
/best-hair-salon-tracy          /best-hair-salon-mountain-house     /best-hair-salon-manteca
/best-nail-salon-tracy          /best-nail-salon-mountain-house     /best-nail-salon-manteca
/best-dentists-tracy                                                /best-dentists-manteca
```

### Blockers / Held

- Lathrop discovery pages: held pending verified listing density. Current Lathrop approved + verified counts are too low to pass the 3-listing minimum guard. Revisit after next data ingestion sprint.
- Brentwood: same — out of scope for Sprint 4.
- `/best-lunch-mountain-house` and `/best-dinner-mountain-house`: Mountain House restaurant inventory is lean (10 verified records); lunch/dinner keyword filters may trigger fallback to full category list at runtime. This is expected and handled gracefully by the fallback guard.

---

## SPRINT 4.5 — Data & UX Polish + Cron Hardening ✅ COMPLETE — March 2026

**Theme:** Stabilize before Sprint 5 (Growth Engine)
**Goal:** Fix all visual regressions, data gaps, empty UX states, and harden the ingestion worker

### Sprint 4.5 Tasks

| Task | Status | Notes |
|------|--------|-------|
| **Image fallback system** — replace city-colored gradient blocks with neutral gray placeholder | ✅ Complete | |
| **Community CTA upgrade** — replace "Coming Soon" with "Be the first to post in [City]" + amber button | ✅ Complete | |
| **Category matrix cleanup** — South Bay empty cells muted/non-clickable, "🍽️ dining" column label, mobile chips skip South Bay empties | ✅ Complete | |
| **South Bay data diagnostic** — SQL diagnostic script to find why Santa Clara/Sunnyvale show 2 listings | ✅ Complete | `sql/sprint45_southbay_diagnostic.sql` |
| **South Bay data fix** — run SQL fix on founder's machine to restore Santa Clara + Sunnyvale | ⬜ Founder action | Run diagnostic, then Fix A or B |
| **South Bay listing target** — Santa Clara ≥ 20 public listings, Sunnyvale ≥ 20 | ⬜ Pending founder DB action | |
| **Mobile QA pass** — validate city chips wrap, grids responsive, no overflow | ⬜ Founder action | Spot-check on iPhone |

### Cron System Hardening (completed March 2026)

| Task | Status | Commit |
|------|--------|--------|
| Fix wrangler.toml cron day-of-week numbers (CF uses 1=Sunday, not 1=Monday) | ✅ Complete | `6e5fa5e` |
| Fix `handleScheduled` — route by UTC hour instead of fragile cron string matching | ✅ Complete | `6e5fa5e` |
| Remove auto-approve violation in `events.ts` (Eventbrite/farmers-markets-static) | ✅ Complete | `6e5fa5e` |
| Add structured JSON logging — `MOHO_RUN` / `MOHO_WEEKLY` prefixes to `logger.ts` | ✅ Complete | `6e5fa5e` |
| Add per-adapter START/END/FAIL logging in `runAdapters()` | ✅ Complete | `6e5fa5e` |
| Add `/run/all` manual endpoint — runs all 3 jobs in sequence with per-job try/catch | ✅ Complete | `cf33d97` |
| **Permanently block `209times-rss` from lost-and-found pipeline** — violent content | ✅ Complete | `6a87079` |
| Deploy updated worker from Mac terminal (`npx wrangler deploy`) | ✅ Complete | Version `6faa6537` |
| Verify `/run/all` endpoint live and all 3 jobs execute | ✅ Complete | Manual curl verify |

### Cron Schedule (confirmed live)

| Job | Schedule | CF Cron | Status |
|-----|----------|---------|--------|
| Directory ingestion | Mon 03:00 UTC | `0 3 * * 2` | ✅ Live |
| Events ingestion (full) | Mon 04:00 UTC | `0 4 * * 2` | ✅ Live |
| Lost & Found ingestion | Mon 05:00 UTC | `0 5 * * 2` | ✅ Live |
| Events ingestion (mid-week) | Thu 04:00 UTC | `0 4 * * 5` | ✅ Live |

### Remaining Founder Actions (Sprint 4.5)

```sql
-- Run South Bay diagnostic to restore Santa Clara / Sunnyvale listing counts:
-- https://supabase.com/dashboard/project/ozjlfgipfzykzrjakwzb/editor
-- File: sql/sprint45_southbay_diagnostic.sql

-- After fix: verify /santa-clara and /sunnyvale show 20+ listings
```

- Enable Workers Logs in Cloudflare dashboard → Workers & Pages → moho-ingestion → Settings → Observability → Enable
- Revoke GitHub PAT in `push-cron-audit.sh` at github.com/settings/tokens
- Mobile QA pass: spot-check on iPhone at /discover and /[city]

---

## SPRINT 5 — Distribution & Traffic Activation 🔜 NEXT — March 2026

**Theme:** Turn the content we've built into inbound traffic
**Goal:** Get South Bay and 209 pages indexed, ranked, and sending organic visitors to moholocal.com

> This sprint is distinct from Sprint 4 (SEO Surface Expansion). Sprint 4 built the pages. Sprint 5 activates them.

### Why This Sprint

Sprint 3.5 seeded 507 businesses across 3 South Bay cities with 1,624 verified images. Sprint 4 added 20 new discovery pages across the 209. None of this traffic potential is activated until the pages are indexed and being found by real users. Sprint 5 closes that gap.

### Sprint 5 Goals

- Google Search Console indexing for all new city pages (South Bay + new 209 discovery pages)
- Organic impressions measurable within 30 days of submission
- First backlinks from local community channels (Facebook groups, Reddit, local newsletters)
- South Bay FIFA pages live and indexed before June 2026 deadline

### Sprint 5 Tasks

| Task | Owner | Status |
|------|-------|--------|
| Submit `/san-jose`, `/santa-clara`, `/sunnyvale` to Google Search Console | Founder | ⬜ |
| Submit new Sprint 4 discovery pages to GSC (20 pages) | Founder | ⬜ |
| Verify sitemap includes all South Bay pages + Sprint 4 pages | Claude | ⬜ |
| Post Best Of pages in Mountain House / Tracy / Lathrop / Manteca Facebook groups | Founder | ⬜ |
| Share `/restaurants-near-levis-stadium` and `/best-bars-watch-world-cup-san-jose` in South Bay community channels | Founder | ⬜ |
| Reddit distribution — r/SanJose, r/bayarea, r/209 | Founder | ⬜ |
| Monitor GSC for impressions on new pages (30-day check) | Founder | ⬜ |
| Increase 209 city directory density — run next batch seed for Tracy, Manteca | Claude | ⬜ |
| Review claim listing conversion rate — are businesses finding the "Claim this listing" CTA? | Claude | ⬜ |

### Success Criteria

- [ ] All South Bay pages indexed in GSC (URL inspection confirms indexed)
- [ ] GSC shows >0 impressions on `/san-jose`, `/santa-clara`, `/sunnyvale` within 30 days
- [ ] At least 1 South Bay page ranking on page 1 for a targeted local query
- [ ] 209 directory grows by ≥100 verified listings (next data push)
- [ ] FIFA discovery pages live and crawlable before May 2026

### FIFA World Cup 2026 Deadline

Levi's Stadium games begin June 2026. Pages must be **indexed and ranking** by May 2026 to capture FIFA search traffic at its peak. Sprint 5 must complete no later than **April 15, 2026**.

---

## DATA EXPANSION — City Coverage

**Purpose:** Increase verified business coverage across the regional corridor.

**Target:** 500–1,000 verified businesses per city.

| City | County | Coverage Goal |
|------|--------|---------------|
| Mountain House | San Joaquin | 500–1,000 verified |
| Tracy | San Joaquin | 500–1,000 verified |
| Lathrop | San Joaquin | 500–1,000 verified |
| Manteca | San Joaquin | 500–1,000 verified |
| Brentwood | Contra Costa | 500–1,000 verified |

**Focus categories (in priority order):**

1. Restaurants
2. Health Services
3. Beauty Services
4. Home Services
5. Fitness
6. Automotive

**Operating rules:**

- All new businesses must pass Google Maps verification before being set to `approved + verified`
- Seed scripts must default to `status='pending'` and `verified=false`
- Bulk seeding must use the trust policy guard (`validate_trust_policy()`) before any network calls
- This is an ongoing effort — not gated on sprint completion

---

## Overview

The MoHoLocal roadmap is organized into 6 sequential phases, progressing from platform stability through full regional expansion. Each phase builds on the previous one. Features are not added unless they pass the [Design Standard](#design-standard).

---

## Phase 1 — Platform Stability ✅

**Goal:** Core platform works reliably for real residents.

- Homepage search routing
- Default All Cities behavior
- Directory search and keyword filtering
- Category chip navigation
- Approved listing enforcement (`status = 'approved'` AND `verified = true` on all public queries)
- Edge runtime on all pages
- Mobile responsiveness baseline

---

## Phase 2 — UX Improvements ✅

**Goal:** The platform feels polished and trustworthy on mobile.

- City branding badges on directory cards
- Mobile filters on directory page
- Empty-state improvements with call-to-action prompts
- Improved business detail pages
- Featured businesses section on homepage

---

## Phase 3 — Contribution Features ✅

**Goal:** Residents can actively contribute to the platform.

- Suggest a Business (`/suggest-business`)
- Report Listing (`/report-listing/[id]`)
- Claim This Business (`/claim-listing/[id]`)
- Post to Community Board

---

## Phase 4 — Growth Engine

**Goal:** Drive repeat visits and social sharing.

- Neighborhood activity feed
- Weekly local digest (email or in-app)
- Automated AI summaries for businesses and events
- Improved shareability (Open Graph, social cards)

---

## Phase 5 — Revenue

**Goal:** Monetize without compromising trust.

- Featured listing monetization (homepage + directory)
- Sponsored category placements
- Premium verified business profiles
- Business owner tools (analytics, profile editing)

---

## Phase 6 — Expansion

**Goal:** Replicate the city model across new markets.

- ✅ Tracy (San Joaquin County) — seeded, audit in progress
- ✅ Lathrop (San Joaquin County) — seeded, audit in progress
- ✅ Manteca (San Joaquin County) — seeded, audit in progress
- ✅ Brentwood (Contra Costa County) — seeded, audit in progress
- Stockton (San Joaquin County) — future
- Repeatable city launch model

---

## Current Sprint Priorities

From CLAUDE.md §10 — active engineering focus:

1. ~~Data quality improvements~~ ✅
2. ~~Business detail page UX~~ ✅
3. ~~SEO category pages (`/[city]/[category]`)~~ ✅
4. ~~Mobile responsiveness~~ ✅ (commit afcb3dc)
5. ~~Directory search improvements~~ ✅
6. ~~**Email notifications**~~ ✅ (see closed Listing Density + FIFA Discovery sprint)
7. Community board improvements
8. Worker cron agents for event ingestion
9. Featured listings monetization
10. ~~Pending queue audit~~ ✅

**Active sprint:** Sprint 2 — Data Trust + FIFA Traffic Capture (see active sprint section above)
**Last closed sprint:** Sprint 1 — Listing Density + FIFA Discovery ✅

---

## SEO Strategy — Directory Discovery Model

*Added March 2026*

### Core Principle

Every page must target a real search query. MoHoLocal grows through organic search by matching the way real residents and visitors actually phrase their needs.

### Three-Layer Traffic Model

```
Google Search
  → Discovery Page (broad intent)
    → City + Category Page (focused intent)
      → Business Detail Page (transactional intent)
        → Claim Listing (acquisition)
```

### Layer 1 — Discovery Pages (broad)

Existing assets:
- `/discover` — regional hub with live city × category matrix
- `/[city]` — city landing pages (Mountain House, Tracy, Lathrop, Manteca, Brentwood)

Targets: `"local businesses mountain house ca"`, `"things to do in tracy ca"`, `"lathrop directory"`

### Layer 2 — City + Category Pages (focused)

Existing assets:
- `/[city]/[category]` — e.g. `/tracy/restaurants`, `/mountain-house/automotive`

These are the primary SEO workhorses. 5 cities × 9 categories = 45 indexed pages, each targeting a real local query. Must include:
- `<title>` with city + category + "CA | MoHoLocal"
- SEO intro paragraph with natural keyword use
- LocalBusiness schema on individual listings
- BreadcrumbList schema on the page

### Layer 3 — Business Detail Pages (transactional)

Existing assets:
- `/business/[id]` — individual business pages

Each page must include LocalBusiness schema with:
```json
{
  "@type": "LocalBusiness",
  "name": "...",
  "address": { "@type": "PostalAddress", ... },
  "telephone": "...",
  "url": "..."
}
```

### Discovery Pages — High Priority (FIFA Growth Sprint)

Add event- and landmark-anchored discovery pages targeting high-intent searches tied to major regional draws. These pages require no new backend — they pull from existing approved listings filtered by city.

Priority targets (FIFA World Cup 2026 at Levi's Stadium, June 2026):

| Page | Target Query |
|---|---|
| `/near-levis-stadium` | "restaurants near Levi's Stadium" |
| `/restaurants-near-levis-stadium` | "food near Levi's Stadium FIFA" |
| `/tracy/game-day` | "where to eat before San Jose FC match" |
| `/manteca/game-day` | "restaurants near Santa Clara stadium" |

Each discovery page must:
- Target one specific search query in title + H1
- Include 2–3 sentences of real local guide text (not generic)
- Pull verified listings from the database (no static content)
- Link to business detail pages
- Include LocalBusiness schema on each listed business

### Structured Data Rules

All city+category pages: `BreadcrumbList` schema
All business detail pages: `LocalBusiness` (or `Restaurant`, `AutoRepair`, etc.) schema
Discovery pages: `ItemList` schema linking to businesses

### What NOT to Do

- Do not create empty category pages with no listings
- Do not swap city names into identical template pages (Google doorway page penalty)
- Do not scrape or fabricate listings
- Each page must have at least 3 real verified listings to be worth indexing

### Success Metrics

- `/[city]/[category]` pages indexed in Google Search Console
- Organic impressions growing month over month
- Business detail pages appearing for brand-name queries
- "Claim Listing" actions increasing (indicates organic discovery by business owners)

---

## Design Standard

Before adding any feature to the roadmap, it must pass all six questions:

1. Does this improve local usefulness?
2. Does this improve repeat usage?
3. Does this improve trust?
4. Does this increase contribution?
5. Can this scale city to city?
6. Does this keep the platform simple?

**If the answer is no to any of these, do not build it yet.**

---

## Monetization Strategy by Phase

| Phase | Strategy |
|-------|----------|
| Phase 1–3 | No hard monetization — focus on utility and data quality |
| Phase 4–5 | Introduce featured listings, premium profiles, sponsored homepage sections |
| Phase 5–6 | Add newsletter sponsorships, local deals, category sponsorships, premium business claim tools |

### Revenue Model Examples

- Featured business listings (homepage + directory)
- Sponsored placement in category pages
- Premium verified business profiles
- Newsletter ads
- Local service advertising

---

## Success Metrics

### Product Health

- Approved listings count
- Percentage of listings with contact completeness
- Duplicate rate
- Featured listing usage

### Community Health

- Community posts per week
- Event submissions per week
- Lost pet posts and reunions
- Business suggestions submitted

### Behavior Signals

- Repeat users
- Direct type-in traffic
- Search usage rate
- Directory-to-business clickthrough

### Revenue Signals

- Claim requests from real business owners
- Featured placement demand
- Inbound sponsor interest

---

*Last updated: March 2026*

November 5 UX follow-up: mobile navigation now has visible 48px touch targets, Escape/focus handling and a skip link; city/category evidence and discovery count errors are corrected. TypeScript, clean native build and live interactions pass; the revised navigation and full-width mobile evidence/contact cards are deployed. Design acceptance criteria: `docs/ux/design-standard.md`. No competitor-superiority or resident-validation claim is made.

November 5, 9:45 PM validation complete: actual Chrome push test received at 2026-11-06T05:45:15.885771Z and browser display confirmed at 05:45:15.902575Z, with the test inbox tab closed and Chrome running. Native OS banner/click and phone/fully quit browser behavior were not observed. Two production-only issues fixed: explicit singleton WHERE for hosted safeupdate (migration 20261106053915) and Workers-supported manual redirects. Operator email reached Gmail Inbox at 9:32 PM through included native Cloudflare Email Service; limited opt-in pilot is live with a 500-attempt/31-day cap including retries. No plan upgrade, fake production pet/DM, resident email or provider outreach. 75 regressions and native builds pass; zero security WARN/ERROR, 13 intentional private RLS INFO findings. Two further source-checked providers bring checks to 28 (19 unique launch-category providers); city coverage MH 6/4/3/3 and Tracy 5/4/4/5. Full evidence: docs/push-device-validation-2026-11-05.md.

November 6 release complete: automatic domain-scoped email lifecycle events are deployed. Real operator probe 8785fc2b-8150-435d-aebf-bf081c601230 reached mail-server delivery at 08:10:15.837Z; the native queue consumed its matching event at 08:10:21.404970Z. Duplicate/early/wrong-recipient events, suppression, old-address handling and queue retry paths pass local tests. 90 regressions; both TypeScript projects and native builds pass. Hosted advisors zero WARN/ERROR, 15 intentional private RLS INFO findings. Actual physical phone access is unavailable (no mobile control surface/tools or iPhone Mirroring); setup scenarios and a clearly labeled iPhone browser simulation were tested, not phone delivery. Four-city desktop/mobile navigation and directory filter choices deployed; 320px picker overflow fixed and production viewport/client/content widths all equal 320. Three source-checked providers bring checks to 31 and unique launch-category providers to 20. Seasonal Thanksgiving/Christmas pilot planned next; Halloween 2027 follows. Official December 5 event candidates found in both cities, with Mountain House time conflict held for confirmation. Evidence: docs/email-events-release-2026-11-06.md and docs/research/seasonal-pilot-2026-11-06.md.


November 6 visual direction — exact-area photography (UX-03): user requires every city photograph to depict that actual area. Verify location, creator, reuse permission/license, source URL and caption before publication; keep a per-asset provenance record. Prioritize Mountain House civic/park scenes and downtown Tracy, then Lathrop and Manteca. Event imagery must show that event or be explicitly labeled artwork. Generated edits require a genuine location reference and must preserve recognizable geography and structures. Generic regional artwork is not an acceptable replacement for city photography. The first generated regional concept was rejected for geographic specificity and is retained only under docs/ux/concepts; it is not referenced by the app or deployed. Homepage photo redesign remains in progress; existing production UI is unchanged by this concept pass.


November 6 UX-03 / SEASON-01 implementation: homepage redesign now uses actual Mountain House USDA NAIP aerial imagery (May 2024) and a credited CC BY-SA downtown Tracy archival photograph, locally optimized with responsive sizes, honest captions and /photo-credits. The generic generated concept remains unused. Added two officially sourced December 5, 2026 events: Mountain House MoHoHo Holidays (5 PM parade; city pages now agree) and Tracy Holiday Light Parade (6–8:30 PM). Data publication verified; no event photo or attendance invented. Pacific timezone and local-day expiry regressions pass. Event browsing now requests approved rows and four launch-city filters. Native build and browser/deployment acceptance are in progress. Remaining seasonal scope: Thanksgiving sources, calendar saves, event discussions, explicit notification opt-in, more photos and resident validation.


PAUSED at user request, November 6, 2026, 12:39 AM Pacific. New requirement: homepage photos must be confirmed captured in 2026, in the exact city, with reuse rights. The May 2024 Mountain House aerial and archival Tracy photo are rejected for this release. Commit 7c530b8 contains the staged redesign; its native build 76273851-78a6-4c2e-b852-9b9e097efcf7 was cancelled before deployment. Do not redeploy that commit or carry its older photos into a later release; replace/remove them first. Two approved December 5 seasonal event rows were already published and verified through anonymous access. Local regression suite 93 passed and OpenNext build passed; production homepage acceptance remains incomplete. Resume by obtaining 2026 capture-date and rights evidence for both cities, then complete responsive/live QA. No additional work or scheduled wakeup requested.


November 6 morning release accepted: source 1fef2a8a17c702b3692a145f57ca0c24eb703ad7 passed native Cloudflare build e0ac6380-e133-4e24-9544-639043e7d087; live web version 0abbc795-3a6c-41f8-949e-2d2b9a77aab8 (deployed 2026-11-06T16:16:50Z). Production homepage shows only November 4, 2026 satellite city views and all three seasonal events. Both city photos have exact capture/geographic/license evidence; street-level 2026 photography remains open. Desktop1280 and phone320/390 checks pass; four 44px city buttons, three live event cards, November filtering and Friendsgiving time/cost/registration verified. All four live WebP assets match repository hashes; rejected older image URLs return404. Production Tracy calendar HTTP200 preserves exact UTC times; actual browser Friendsgiving .ics download contains correct noon–2 PM Pacific instants. Invalid calendar IDs return404. 96 tests, root TypeScript and OpenNext build pass. Temporary viewport overrides cleared, local preview stopped, live homepage left open. Evidence: docs/homepage-seasonal-release-2026-11-06.md, docs/ux/homepage-2026-live.png, docs/ux/homepage-2026-tracy-mobile.png and docs/ux/seasonal-event-2026-live.png. Event discussions, separate seasonal-notification consent, resident testing and street-level photo procurement remain open.


November 6 midday increment — DATA-04 / SEASON-01 / UX-04: founder identified pigeon roof cleanup, solar bird exclusion and Christmas-light installation/removal as useful local needs. Added exact solar-bird-exclusion and holiday-light-installation shortcuts (cleaning alone never qualifies as exclusion). Three individually website-checked providers published with scoped listing_checks and private correction history: Clear Gutter and Eagle Home Solutions list all four launch cities; K & T Lights lists Mountain House, Tracy and Manteca only. Lathrop seasonal-light installer coverage remains a gap. Total checked listings42; original four launch-category provider count remains27; these three specialties are additional. Four more November events published, one per city: MH Grinchmas craft, Tracy Ornament Stroll, Lathrop Veterans Day, Manteca Dinovember. Seasonal inventory9; no invented end time, ticket availability or credentials. MH Veterans luncheon held for conflicting official times. Evidence: research/roof-holiday-providers-2026-11-06.json and november-events-2026-11-06.json, with exact executed SQL alongside.

Photo-led card increment: Tracy place/event cards can use the already-cleared July8,2026 Ninth Street photo, explicitly labeled city backdrop rather than business/event/venue image, with license/creator/crop credits. Other cities fail closed rather than borrowing Tracy or satellite as a storefront. Genuine store/service/event photos and real2026MountainHouse street photo remain open; no new asset rights or outreach. Additional targeted Commons/Flickr queries surfaced City renderings, existing local-media imagery and MLS listings, none establishing both real2026 capture and reuse rights. Tests/build/native/live acceptance pending for this increment.


CULT-01 — culturally relevant local discovery (founder steering, November6): research first-party Indian groceries/restaurants, language/cultural classes and public Diwali/Holi/Navratri/regional celebrations, starting Mountain House/Tracy and extending verified service/event coverage to Lathrop/Manteca. Use specific published offerings/languages and organizer-defined audiences. Do not infer residents’ ethnicity, religion, preferred language or festival participation; do not invent demographic percentages or make a single tradition stand for the whole community. Preserve inclusive discovery and user-selected city/category preferences; no sensitive profiling or outreach. Current-season events require actual2026 date/venue/eligibility, not an annual-pattern guess. Additional category evidence and rights-cleared imagery remain open.


Midday research follow-up: CULT-01 initial primary review completed; Mountain House Diwali Mela organizer header confirms November7,2026,10AM–5PMPST; published with older body-year typo disclosed and corroborated current bulletin. Ten seasonal events now span MH4/Tracy2/Lathrop2/Manteca2. V5 Diwali Mahotsav venue/admission remains held (ticket form closed). No messages or images reused. See photo-specialty-release-2026-11-06.md and research/cultural-discovery-2026-11-06.md.


Midday acceptance complete: source a9b519373460130e697c3fe657b1e5336ae26337, native build3d4f05eb-eccc-484b-8f9c-cce9628010d0 success.111 regressions and final TypeScript/OpenNext pass. Production320px Tracy cards show loaded licensed photos, honest context, credit links, no nested links or overflow. Live holiday-light shortlist returns K&T Lights; homepage shows six task shortcuts, Sprouts city-backdrop card and upcoming Diwali Mela. Live Diwali/Lathrop calendar200 preserves exact UTC times and absent unknown end. All data readbacks pass; totals42 checked listings/ten seasonal events. CULT-01 scope and unresolved image/venue/provider gaps recorded. No messages, purchases or new access.


November6 CULT-01 / DATA-04 supply increment: ten individually website-checked records added or repaired (three existing restaurants repaired; seven additions). Cuisine/program supply: Aappakadai MH, Dhaba Tracy, Rasoi Lathrop, NewIndianSupermarket Tracy, RaunakBazar Manteca, AapliMarathiShala MH/Manteca. Specialists: GrimeGetterz, MAANPermLights, BrightProdigy and AllPro. Total52 dated listing checks; original four service-category provider count remains27. Three solar-exclusion choices per city; holiday-light choices MH3/Tracy4/Lathrop3/Manteca4. AllPro additionally advertises pigeon roof-waste cleanup, with solar-array work explicitly separate. Blank phone for form-first BrightProdigy/MarathiShala is intentional; no invented contacts. Primary evidence, exact executed SQL and holds in research/cultural-specialty-supply-2026-11-06.json, allpro-services-2026-11-06.json and cultural-specialty-holds-2026-11-06.md. Readbacks and live eight city/service routes pass.

Three community events published: LathropKiDiwali Nov14,6PM (endtimeconflict explicit; performer-registration scope retained), MantecaKarthika observance Nov9,8AM (unknownend/programduration/cost explicit), MHShala studenthackathon Nov21,9AM–3PM (ages13+,parentpermission,registrationfooterconflict explicit). Thirteen approved events total:11seasonal+2community education/cultural. Primary-source readbacks and all3 .ics exports200 preserve correct UTC starts/knownend; unknownends omitted. TracyREACH Diwali alreadyOct31; do not present as upcoming. V5venue/admission hold persists.

Founder screenshot steering: refresh Explore dropdown and Discover destination with selected-city continuity, cultural/food/service shortcuts, dynamic recent website checks and current approved events, plus city-specific local openings. Mobile gains Explore shortcut. UX-05 tracks this refresh; implementation and113regressions pass, TypeScript/OpenNext/native/live acceptance pending. Keep genuine city/store/event media rights open. Latest MountainHouse photo lead resolved to SantaClarita2014 at its originalCommons source and rejected. No outreach, photos reused, memberships or payments.

November6 Explore release accepted: source925f141, native52235ad5-f8a9-4236-9dd2-727f47af39c1 success.113regressions, TypeScript/OpenNext pass; live four-city content, city-preserving Lathrop search, desktop menu and390px phone Explore48px/no-overflow pass.52 dated listing checks/13 approved events (11seasonal,2community); photo rights/2026MHstreet replacement remain open. Evidence: explore-cultural-release-2026-11-06.md and ux/explore-cultural-live.png.

November6 cultural/market data release: three dance programs plus three dated Tracy markets published;55dated checks/16approved event occurrences confirmed. Live Explore and detail UI verified; all three calendar HTTP200 with correct16:00–21:00UTC. Broader cultural class discovery and event-detail city-context navigation remain next UX follow-ups. Source925f141 application unchanged; no build required for content-only publication. Exact executed SQL and primary sources: research/publish-dance-market-2026-11-06.sql and dance-market-2026-11-06.json.

November6 cultural-class guide accepted: application10964bc/native16815f0e-7f62-4666-9534-b6d6c526c3df successful (initial guide13bb657/native2aefacb6-72a5-4267-a226-4432e1f993d5).114regressions, TypeScript/OpenNext pass. /classes has city-preserving topic filters, dated public information checks, contact/source actions, honest empty states and Explore navigation. Live checked programs MH3/Tracy4/Lathrop2/Manteca3. Added TablaNiketan MH/Tracy, plus3official library occurrences: MHbabyNov12, Tracy preschoolNov12, MantecaCascadaNov13. Totals56dated checks/19approved occurrences;11seasonal+8community. All3newcalendar200times pass. FB-01 deep per-post review active; no exhaustive-review claim. Photo task remains open.

FB-01 checkpoint: initial batches in7accessible groups, including all3joinedMHgroups; full cleaning18comment, secured-dog15comment and regionalfood4comment threads read. Remaining posts/groups/date normalization/partial replies remain open. Clinic flyer-versus-caption eligibility conflict and stale/out-of-area sports/event posts held. No exhaustive/representative claim.


WhatsApp steering November12: founder reports group discussion among Indian-community MH residents. Include WhatsApp in the channel comparison as an unmeasured observation, not a demographic/generalized usage claim. SHARE-WA-01 queued for safe link previews and opted-in physical-device sharing acceptance; no sending, private group import or outreach. Existing canonical city/service links remain the useful bridge alongside Facebook/WhatsApp conversations. Evidence: research/facebook-gap-review-2026-11-12.md.


## November 12 — FB-01 fresh detailed group batch

Six selected full posts across four accessible group views reviewed; five threads contributed25displayed comment/reply entries, with unfiltered completeness recorded separately. New source-based gaps: QUOTE-GAP-01 minimum-job/scope checklist; EVT-GAP-01 attendee/vendor/indoor-outdoor fields; PET-GAP-01 latest reporter status versus stale narrative; GEO-GAP-01 actual job city versus group name. ACT-02 real discussion filters remains P1. These are product-priority judgments from bounded evidence, not population frequency. Regional event and provider leads held for first-party verification; no publication, fabricated posts, comments, memberships, messages or photos reused. Dedicated Manteca/full-group windows and partial comment/source checkpoints remain queued. [Anonymized evidence](research/facebook-needs-review-2026-11-12.md); exact sources retained privately. FB UNPUBLISHED; photo tasks and genuine-reporter pilot OPEN.
