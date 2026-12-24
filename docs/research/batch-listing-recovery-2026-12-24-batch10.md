# December 24 batch listing recovery — batch 10 acceptance

Four existing listings were corrected and restored, and two listings that were already public were corrected, in one guarded transaction. No application, schema, hosting, authentication or access changes were made.

Cumulative recovery: **50 existing-ID restorations and 16 canonical listing corrections**. The regional directory contains **545 approved, verified listings**; **553 records remain held**; there are **253 dated listing checks**. These are database visibility/check counts, not a claim of owner verification, quality or availability. Recovery remains open.

## Accepted listing sources

All sources were opened December 24, 2026 for exact identity, address, phone and stated services. For the four restorations, the stored Google place identity was also opened and matched the operator's address and phone. No Google ratings, reviews or photos were imported.

| Listing | Action | Recorded areas | Primary source |
|---|---|---|---|
| [Keller Williams Tracy](https://www.moholocal.com/business/3f9ed84e-8c66-45e8-beed-70c09ac05190) | Restored | Tracy | [Operator page](https://locations.kw.com/location/523-5876) |
| [RE/MAX Executive](https://www.moholocal.com/business/6ba76518-b00a-4921-a177-0b67614240ce) | Restored | Manteca, Tracy, Lathrop | [Operator page](https://www.remax.com/usa/en/residential/office/manteca/remax-executive-100422589) |
| [Coldwell Banker Valley Central](https://www.moholocal.com/business/9c512248-4153-452e-8d36-40c3d46439cf) | Restored | Tracy, Lathrop, Manteca | [Operator page](https://www.coldwellbanker.com/ca/tracy/offices/coldwell-banker-valley-central/oid-P00400000FDdqTVphp2qmWaSt5m7I4JLouMqmtjs) |
| [VCA Old River Animal Hospital](https://www.moholocal.com/business/6c23a3ab-4b25-450d-878b-cabd9932b49f) | Restored | Tracy, Mountain House, Lathrop | [Operator page](https://vcahospitals.com/old-river/hospital) |
| [Habit Burger & Grill, Manteca](https://www.moholocal.com/business/5cf45f22-7624-459c-af8b-80008e828ab0) | Corrected | Manteca | [Operator page](https://www.habitburger.com/locations/manteca-dt/) |
| [Tracy Ford](https://www.moholocal.com/business/09ba401c-3b6f-4883-9a68-01f57093b440) | Corrected | Tracy | [Operator page](https://www.tracyford.com/contact-us/) |

## Accuracy and scope decisions

- Three restored names now use the exact operator name: RE/MAX Executive (was RE/MAX Manteca), Coldwell Banker Valley Central (was Coldwell Banker Tracy) and VCA Old River Animal Hospital (was VCA Tracy Animal Hospital).
- RE/MAX Executive's page names Lathrop and Tracy as service areas; Manteca is its office. Mountain House is not named and not recorded.
- Coldwell Banker Valley Central's page names Tracy, Lathrop and Manteca. It also shows an unexplained "Mh", which was not treated as Mountain House coverage.
- VCA Old River names Mountain House and Lathrop as communities served. Care and boarding are at the Tracy hospital; no home visits or Manteca coverage are inferred.
- Keller Williams Tracy's operator page is aimed at recruiting agents. It supports identity, address and phone only, with no service areas.
- Tracy Ford's page lists toll-free department lines. The main line is recorded; no Lincoln franchise is stated.
- Held duplicates for Habit Burger Manteca, Habit Burger Tracy and Tracy Ford remain held.

## Validation

Disposable PostgreSQL tests passed before production: a stale phone, a stale address on the last row, a live phone duplicate, a missing hold record and a rerun each abort without partial changes, and the valid path keeps review rows. The production transaction used short lock and statement timeouts and asserted identity fields, review rows, image rows and total counts.

Anonymous public REST read-back passed for all 6 listings and 6 dated checks, with no unqualified public images. That read-back and a before/after comparison of business IDs, creation dates and reviews were run independently by Codex, which reported them unchanged. All 6 production detail pages return the expected heading, phone link and operator link. All 6 lead Activity, the 4 restorations lead Newest, and the directory shows 545. Checks use measurement=test and contacted no business.

## Remaining work

- Habit Burger Tracy has two public rows for one location. Neither was changed; one needs to become the single public record without deleting either.
- Ross (Manteca, Tracy) and the stored Starbucks Manteca identity match their Google place, but still need an operator branch page.
- Keller Williams Manteca's operator page returns 404, and no operator page was found for the stored Coldwell Banker Manteca office. Both stay held; neither finding proves closure.
- Continue identity and primary-source checks on the remaining unmatched candidates. FB remains unpublished; photo tasks remain open; pet reporting remains live.
