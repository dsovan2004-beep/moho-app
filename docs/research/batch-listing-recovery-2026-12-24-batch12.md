# December 24 batch listing recovery — batch 12 acceptance

Two existing listings were corrected and restored, one public listing was corrected, and two duplicate public rows were held, in one guarded transaction. Nothing was deleted. No application, schema, hosting, authentication or access changes were made.

Cumulative recovery: **58 existing-ID restorations and 17 canonical listing corrections**. The regional directory contains **551 approved, verified listings** (two added, two duplicates removed); **545 records remain held** in the recovery queue; there are **262 dated listing checks**. These are database visibility/check counts, not a claim of owner verification, quality or availability. Recovery remains open.

## Accepted listing sources

All sources were opened December 24, 2026 for identity, address, phone and stated services. For the two restorations, the stored Google place identity was also opened and matched. No Google ratings, reviews or photos were imported.

| Listing | Action | Recorded areas | Primary source |
|---|---|---|---|
| [Central Valley Veterinary Hospital](https://www.moholocal.com/business/5f6a961f-ec87-4372-a120-935ae4cea322) | Restored | Manteca, Lathrop, Tracy | [Operator site](https://www.mantecapets.com/) |
| [Manteca Roofing Inc](https://www.moholocal.com/business/0ede5422-eb0e-466b-b1ae-750dd55d193f) | Restored | Manteca, Lathrop, Tracy | [Operator site](https://mantecaroofinginc.com/) |
| [Habit Burger & Grill, Tracy](https://www.moholocal.com/business/d3623306-5769-4767-bf1d-bdf9c5478943) | Corrected | Tracy | [Operator page](https://www.habitburger.com/locations/tracy/) |

## Accuracy and scope decisions

- Habit Burger Tracy had two public rows with the same phone. The fuller one was corrected; the other, with no street address, is held.
- A public Lathrop row named "Central Valley Veternary Hospital" had no phone, website or street address. It is held as a duplicate of the Manteca hospital, whose site publishes one address and names Lathrop as an area served.
- Neither held duplicate had reviews, images, checks, owners, requests or reports. Their old public pages now return 404.
- Manteca Roofing's published office is in Stockton. Its site names Manteca, Lathrop and Tracy among areas served. The displayed contractor license was not verified.
- Lathrop Chiropractic and Golden Bowl Lathrop match their stored Google identities, but their sites fail the browser's certificate check. The check was not bypassed and both stay held.
- Lathrop Veterinary Clinic duplicates the public Lathrop Veterinary Center and stays held. Serenity Spa Lathrop's stored identity is an unrelated cannabis dispensary and stays held.

## Validation

Disposable PostgreSQL tests passed before production: a stale phone, a stale address on the last row, a live phone duplicate, a missing hold record, a stale duplicate row, a duplicate with a relationship and a rerun each abort without partial changes, and the valid path keeps review rows. The production transaction used short lock and statement timeouts and asserted identity fields, review rows, image rows and total counts.

A read-only database read-back confirmed the five rows, the counts above, 4 reviews and 2,120 business records. All 3 production detail pages, fetched without credentials, return the expected heading, phone link and operator link. The 2 restorations lead Newest, all 3 appear in Activity ahead of batch 11, and the directory shows 551. Checks use measurement=test and contacted no business. The separate anonymous REST read-back script was not run for this batch.

## Remaining work

- Most of the other stored Google identities checked today belong to a differently named or closed business. Those records stay held and were not converted.
- The public "Garden Bowl" row at 249 East Louise Avenue, Lathrop appears to be Golden Bowl; it needs an accessible operator source before correction.
- Continue primary-source checks on the remaining candidates. FB remains unpublished; photo tasks remain open; pet reporting remains live.
