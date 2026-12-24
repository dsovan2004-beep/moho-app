# December 24 batch listing recovery — batch 17 acceptance

Six held listings were corrected and restored and one public listing was corrected in one guarded transaction. Nothing was hidden or deleted. No application, schema, hosting, authentication or access changes were made.

Cumulative recovery: **70 existing-ID restorations and 68 canonical listing corrections**. The regional directory contains **559 approved, verified listings**; **533 records remain held** in the recovery queue; there are **325 dated listing checks**. These are database visibility/check counts, not a claim of owner verification, quality or availability. Recovery remains open.

## Accepted listing sources

Operator pages were read December 24, 2026 for identity, contact, location or areas served, and stated services. No ratings, reviews or photos were imported.

| Listing | Recorded area | Change | Primary source |
|---|---|---|---|
| [Valvoline Instant Oil Change](https://www.moholocal.com/business/7cd8d1ae-1d1f-43f0-9dba-fc42841f3c57) | Tracy | Restored | [Operator page](https://store.vioc.com/ca/tracy/2480-n-tracy-blvd-unit-2) |
| [KB Home - Altamira at College Park](https://www.moholocal.com/business/a6005a81-e9c3-43db-8230-64c27c5ce8c1) | Mountain House | Restored | [Operator page](https://www.kbhome.com/new-homes-central-valley/altamira-at-college-park) |
| [Becker Dental](https://www.moholocal.com/business/d684fc49-07fc-47df-a482-f1d61f703bab) | Manteca | Restored | [Operator page](https://mantecafamilydental.com/contact/) |
| [Roto-Rooter Manteca](https://www.moholocal.com/business/9383f663-d800-4115-8f0a-669db8c65e0a) | Manteca | Restored | [Operator page](https://www.rotorooter.com/mantecaca/) |
| [Roto-Rooter Lathrop](https://www.moholocal.com/business/d0085fbb-4247-4ae4-bbe9-5312b2692ec4) | Lathrop | Restored | [Operator page](https://www.rotorooter.com/lathropca/) |
| [Stanley Steemer of Stockton](https://www.moholocal.com/business/fa04d9f6-a01b-4f82-bf2e-57699ae21be3) | Tracy, Manteca | Restored | [Operator page](https://www.stanleysteemer.com/locations/CA/Stockton/2000070) |
| [Big League Dreams Manteca](https://www.moholocal.com/business/de852729-4d5e-4e15-957f-49727be4b92f) | Manteca | Corrected | [Operator page](https://manteca.bigleaguedreams.com/contact/) |

## Accuracy and scope decisions

- All six restored rows had a different phone from the operator page, and none of their old street addresses matched it. Both were replaced or removed.
- Becker Dental: the held row was named "Manteca Family Dental" and already pointed to mantecafamilydental.com. That site belongs to Becker Dental, so the row now carries that name.
- KB Home now points to one specific community, Altamira at College Park, and its sales office.
- Roto-Rooter's Manteca and Lathrop pages publish a local phone but no storefront address, so none is listed.
- Stanley Steemer's branch is in Stockton. The city was corrected to Stockton, with only Tracy and Manteca recorded as areas served because its page names them.
- Big League Dreams was listed in Lathrop. Its page gives a Manteca address, so the city was corrected.

Left held or unchanged:

- Dollar Tree Manteca: the operator lists two Manteca stores and the row does not say which.
- Keller Williams Manteca: the operator's location page returned an error.
- ServiceMaster Manteca: the operator page shows only a national phone number, and its areas-served list mixes in Florida cities.
- For the other held chain rows searched in this batch, no operator branch page was found for the city listed. That is not proof that a branch does not exist.

## What the remaining held queue looks like

- 310 of the 533 held rows have neither a website nor a Google place ID.
- All 533 phones fall in six prefixes: 209-858, 209-239, 209-823, 209-832, 209-835 and 209-456.
- 320 of them sit in runs of five or more consecutive numbers across the original 557-row queue. For example, unrelated Manteca businesses run from 823-9001 through 823-9050 without a gap.

Real businesses do not normally have phone numbers in sequence, so this pattern points to generated data. It is a warning sign, not proof about any single row. These rows stay held unless a primary source supports one individually.

## Validation

Disposable PostgreSQL tests passed before production: a stale phone, a stale address, a live phone duplicate, a missing quarantine record, a non-public retained listing and a rerun each abort without partial changes, and the valid path keeps review rows and applies both city corrections. The production transaction used short lock and statement timeouts and asserted identity fields, review rows, image rows and total counts.

A read-only database read-back confirmed the 7 rows, the check, correction and held counts, 4 reviews and 2,120 business records. The 559 figure is the public directory's own count. All 7 production detail pages, fetched without credentials, return the expected phone and operator link. All 7 lead Activity, and five of the six restored listings lead Newest. Checks use measurement=test and contacted no business. The separate anonymous REST read-back script was not run for this batch.

## Remaining work

- 93 public listings in the four cities still have no phone or website. For most of the small businesses searched so far, no website of their own was found.
- FB remains unpublished; photo tasks remain open; pet reporting remains live.
