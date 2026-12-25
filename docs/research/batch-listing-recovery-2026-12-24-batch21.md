# December 24 batch listing recovery — batch 21 acceptance

Four held listings were corrected and restored in one guarded transaction. Nothing was hidden or deleted. No application, schema, hosting, authentication or access changes were made.

After the batch, **529 records remain held** in the recovery queue and there are **346 dated listing checks**. In total 642 hidden listings are pending: the 529 held rows plus 113 hidden earlier for other reasons. The public directory shows **560 listings**. These are database visibility and check counts, not a claim of owner verification, quality or availability.

## Accepted listing sources

Operator pages were read December 24, 2026 (Pacific). No ratings, reviews or photos were imported.

| Listing | Recorded area | Primary source |
|---|---|---|
| [Sutter Urgent Care](https://www.moholocal.com/business/54df58c5-40b8-4118-8b1c-a9139c45117c) | Lathrop | [Operator page](https://www.sutterhealth.org/find-location/facility/sutter-urgent-care-2064104230) |
| [San Joaquin Delta College - South Campus at Mountain House](https://www.moholocal.com/business/4c027c6e-ee53-43a4-8167-114f7c8d5dfc) | Mountain House | [Operator page](https://www.deltacollege.edu/about/campus-locations/mountain-house) |
| [River Islands Technology Academy](https://www.moholocal.com/business/3a9fe3d7-1cd0-4e0c-a6a3-8cf76f12dfa6) | Lathrop | [Operator page](https://www.riacademies.net/ritecha.aspx) |
| [ServiceMaster Restoration by Prasad](https://www.moholocal.com/business/b549c0d6-784b-4109-a8c5-bf06a2462dde) | Manteca, Tracy | [Operator page](https://servicemasterrestore.com/servicemaster-restoration-by-prasad) |

## Accuracy and scope decisions

- The Delta College row was listed in Tracy. The college page gives a Mountain House address and names no Tracy campus, so the city was corrected.
- ServiceMaster is based in Escalon. Manteca and Tracy are recorded as areas served.
- Phones, addresses and names were set to match each operator page.

## The remaining 642

Most look generated: their phone numbers run in regular steps that public listings almost never share. That is strong evidence about the group, not proof about any single row. A reversible way to move 616 unsupported rows out of the pending queue was prepared and tested on a disposable database. It has **not** been run and awaits the founder's decision.

## Validation

Disposable PostgreSQL tests passed before production: a stale phone, a stale address, a live phone duplicate, a missing quarantine record, a non-public retained listing and a rerun each abort without partial changes, and the valid path passes.

A read-only database read-back confirmed the held, check and pending counts and 4 reviews. All four public detail pages, fetched without credentials, return the expected heading, phone link and operator link. All four lead Newest and Activity. Checks use measurement=test and contacted no business.
