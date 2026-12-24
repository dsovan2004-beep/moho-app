# December 24 batch listing recovery — batch 13 acceptance

Four existing listings were corrected and restored, and three public listings with missing details were corrected, in one guarded transaction. No application, schema, hosting, authentication or access changes were made.

Cumulative recovery: **62 existing-ID restorations and 20 canonical listing corrections**. The regional directory contains **555 approved, verified listings**; **541 records remain held** in the recovery queue; there are **269 dated listing checks**. These are database visibility/check counts, not a claim of owner verification, quality or availability. Recovery remains open.

## Accepted listing sources

All branch pages were opened December 24, 2026 for identity, address, contact and stated services. These records have no stored Google place identity, so each restoration also required the operator to list a single matching branch in that city. No ratings, reviews or photos were imported.

| Listing | Action | Recorded area | Primary source |
|---|---|---|---|
| [Best Buy Tracy](https://www.moholocal.com/business/e11de789-905c-4f88-ad6d-34ee2ed23f08) | Restored | Tracy | [Operator page](https://stores.bestbuy.com/ca/tracy/2550-naglee-rd-391.html) |
| [Michaels Tracy](https://www.moholocal.com/business/523cfd46-d48a-43bf-900f-2c5ff69e8f60) | Restored | Tracy | [Operator page](https://locations.michaels.com/ca/tracy/1542) |
| [Firestone Complete Auto Care Tracy](https://www.moholocal.com/business/8f6f536a-737e-4336-8d63-3d9553e3c3e0) | Restored | Tracy | [Operator page](https://www.firestonecompleteautocare.com/california/tracy/940-n-central-ave/) |
| [Chipotle Mexican Grill Lathrop](https://www.moholocal.com/business/0c888d76-9f28-476a-9cde-0748083dfbfd) | Restored | Lathrop | [Operator page](https://locations.chipotle.com/ca/lathrop/16542-golden-valley-pkwy) |
| [IHOP Manteca](https://www.moholocal.com/business/f680a6dc-dafb-44d9-bc74-cd96e1779195) | Corrected | Manteca | [Operator page](https://restaurants.ihop.com/en-us/ca/manteca/breakfast-1150-e-yosemite-ave-1731) |
| [IHOP Tracy](https://www.moholocal.com/business/1982b723-1e45-46a6-98b0-f4af55736a30) | Corrected | Tracy | [Operator page](https://restaurants.ihop.com/en-us/ca/tracy/breakfast-3120-naglee-rd-1708) |
| [Great Clips Tracy](https://www.moholocal.com/business/43aa53cf-184c-46d6-a618-477ba8bbd89c) | Corrected | Tracy | [Operator page](https://salons.greatclips.com/us/ca/tracy/815-s-tracy-blvd) |

## Accuracy and scope decisions

- The four restored records had unsupported seeded phones and street addresses. Both were replaced from the operator's branch page.
- Best Buy also lists a Tracy warehouse on Hopkins Rd. It is a separate site and is not covered by this listing.
- The two IHOP rows had no phone, website or street address. The held IHOP Manteca duplicate stays held.
- Great Clips' Tracy Blvd salon page shows no phone, so none is listed. Its separate Grantline Rd salon is not covered.
- Dutch Bros, The UPS Store, Kumon, O'Reilly and Panda Express each list two Manteca branches. The held Manteca records do not establish which one they mean, so they stay held.
- Red Robin Manteca's page showed no readable street address or phone. That public row was left unchanged.
- Zen Spa Tracy matches its stored Google identity, but its website domain is parked. It stays held.

## Validation

Disposable PostgreSQL tests passed before production: a stale phone, a stale address on the last row, a live phone duplicate, a missing hold record and a rerun each abort without partial changes, and the valid path keeps review rows. The production transaction used short lock and statement timeouts and asserted identity fields, review rows, image rows and total counts.

A read-only database read-back confirmed the seven rows, the counts above, 4 reviews and 2,120 business records. All 7 production detail pages, fetched without credentials, return the expected heading and operator link; six return the expected phone link and Great Clips correctly has none. The 4 restorations lead Newest, all 7 appear in Activity ahead of batch 12, and the directory shows 555. Checks use measurement=test and contacted no business. The separate anonymous REST read-back script was not run for this batch.

## Remaining work

- Check official branch pages for the remaining website-only candidates, and for public rows that still lack contact details.
- Hold records for branches an operator does not list; an absent page does not by itself prove closure.
- FB remains unpublished; photo tasks remain open; pet reporting remains live.
