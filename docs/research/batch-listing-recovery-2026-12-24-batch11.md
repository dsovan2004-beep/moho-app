# December 24 batch listing recovery — batch 11 acceptance

Six existing listings were corrected and restored in one guarded transaction. No application, schema, hosting, authentication or access changes were made.

Cumulative recovery: **56 existing-ID restorations and 16 canonical listing corrections**. The regional directory contains **551 approved, verified listings**; **547 records remain held**; there are **259 dated listing checks**. These are database visibility/check counts, not a claim of owner verification, quality or availability. Recovery remains open.

## Accepted listing sources

All sources were opened December 24, 2026 for identity, address, contact and stated services. The stored Google place identity was also opened and matched the operator's address. No Google ratings, reviews or photos were imported.

| Listing | Recorded areas | Primary source |
|---|---|---|
| [Ross Dress for Less Manteca](https://www.moholocal.com/business/72b7a6eb-0953-43a9-9978-55d0aec2cabc) | Manteca | [Operator locator](https://www.rossstores.com/store-locator/) |
| [Ross Dress for Less Tracy](https://www.moholocal.com/business/21d1302a-767b-4187-acdd-f4fdb356f6c5) | Tracy | [Operator locator](https://www.rossstores.com/store-locator/) |
| [Tracy Chiropractic](https://www.moholocal.com/business/52c27ecd-534d-466f-9073-26ef4c26cd9e) | Tracy | [Operator site](https://www.thetracychiro.com/) |
| [Manteca Veterinary Hospital](https://www.moholocal.com/business/35556398-132f-43f2-8063-7c5c03da8ec9) | Manteca | [Operator site](https://www.mantecavet.com/) |
| [Valley Chiropractic Center - Manteca](https://www.moholocal.com/business/3c4645e7-965e-4c1f-a9d0-b24782469f86) | Manteca, Lathrop | [Operator page](https://www.tracychiro.com/locations/manteca) |
| [Starbucks - Safeway Manteca](https://www.moholocal.com/business/ac160242-6a67-49eb-88fb-591ca7345759) | Manteca | [Operator locator](https://www.starbucks.com/store-locator?map=37.822785,-121.211905,10z&place=1187%20S%20Main%20St%2C%20Manteca%2C%20CA%2095337) |

## Accuracy and scope decisions

- Four names changed to match the operator: Tracy Chiropractic (was Tracy Chiropractic Center), Manteca Veterinary Hospital (was Manteca Veterinary Clinic), Valley Chiropractic Center - Manteca (was Manteca Chiropractic Center) and Starbucks - Safeway Manteca (was Starbucks Manteca Main).
- The Starbucks locator shows no branch phone. The old unsupported phone was removed and none is listed.
- Valley Chiropractic's Manteca page names Manteca and Lathrop. Its Tracy, Mountain House and Ripon offices are not covered by this listing.
- Tracy Chiropractic mentions surrounding cities without naming them, so only Tracy is recorded. No home visits are inferred for the veterinary hospital.
- Five held duplicates of the two chiropractic offices and the veterinary hospital remain held.

## Validation

Disposable PostgreSQL tests passed before production: a stale phone, a stale address on the last row, a live phone duplicate, a missing hold record and a rerun each abort without partial changes, and the valid path keeps review rows. The production transaction used short lock and statement timeouts and asserted identity fields, review rows, image rows and total counts.

A read-only database read-back after the transaction confirmed the six rows, their dated checks, the counts above, 4 reviews and 2,120 business records. All 6 production detail pages, fetched without credentials, return the expected heading and operator link; five return the expected phone link and Starbucks correctly has none. All 6 lead Newest and appear in Activity ahead of batch 10, and the directory shows 551. Checks use measurement=test and contacted no business. The separate anonymous REST read-back script was not run for this batch.

## Remaining work

- Habit Burger Tracy still has two public rows for one location; one needs to become the single public record without deleting either.
- PMZ Manteca, Keller Williams Manteca and Coldwell Banker Manteca have no accessible operator branch page. They stay held; this does not prove closure.
- Continue identity and primary-source checks on the remaining candidates. FB remains unpublished; photo tasks remain open; pet reporting remains live.
