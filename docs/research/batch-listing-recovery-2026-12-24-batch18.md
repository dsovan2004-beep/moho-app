# December 24 batch listing recovery — batch 18 acceptance

Four public listings that had no phone or website were corrected from operator pages, and two permanently closed businesses were hidden, in one guarded transaction. Nothing was deleted. No application, schema, hosting, authentication or access changes were made.

Cumulative recovery: **70 existing-ID restorations and 72 canonical listing corrections**. The regional directory contains **557 approved, verified listings**; **533 records remain held** in the recovery queue; there are **329 dated listing checks**. These are database visibility/check counts, not a claim of owner verification, quality or availability.

## Accepted listing sources

Operator pages were read December 24, 2026 for identity, address, phone and stated services. No ratings, reviews or photos were imported.

| Listing | City | Previous name | Primary source |
|---|---|---|---|
| [Charleys Cheesesteaks](https://www.moholocal.com/business/a81bcf0c-f44e-4af5-9710-c0e414f65237) | Tracy | Charleys Philly Steaks | [Operator page](https://www.charleys.com/locations/west-valley-mall/) |
| [World Coffee House Co.](https://www.moholocal.com/business/aea9fd50-6283-4f3a-b308-10bbdde82314) | Tracy | World Coffee House | [Operator page](https://www.worldcoffeehouse.us/contact-us) |
| [Dribbles Car Wash](https://www.moholocal.com/business/b07102bb-81d8-4b5e-a8f6-5e8aceb36905) | Manteca | Dribbles | [Operator page](https://dribblescarwash.com/) |
| [Lucky Strike Manteca](https://www.moholocal.com/business/a0790db7-ccd0-4a4a-8824-30ac718fad19) | Manteca | Strike Zone Bowling Alley | [Operator page](https://www.luckystrikeent.com/location/lucky-strike-manteca) |

Lucky Strike: the operator page says Bowlero Manteca is now Lucky Strike. Its link to the older Strike Zone name rests on a [Manteca Bulletin article](https://mantecabulletin.com/news/around-town/bowling-alley) placing a 48-lane center at Yosemite and Cottage avenues; the operator page also lists 48 lanes on East Yosemite.

## Closed businesses hidden

These holds are reversible, and neither row had reviews, images or owner records.

- Kelly-Moore Paints, Manteca: the [company announcement of January 17, 2024](https://www.pcimag.com/articles/112076-kelly-moore-paints-to-cease-operations) says its retail stores were permanently closed.
- 24 Hour Fitness, Manteca: [CBS Sacramento](https://www.cbsnews.com/sacramento/news/24-hour-fitness-carmichael-stockton-manteca-bankrupt) reported in June 2020 that the company website listed the North Main Street club for permanent closure, and the [Manteca Bulletin](https://mantecabulletin.com/news/local-news/pandemic-rules-kill-manteca-24-hour-fitness) reported that it closed for good. The company's current club list was not checked.

## Left public and unchanged

- Supercuts Tracy: the operator lists two Tracy salons and the row does not say which.
- Sears Auto Center Tracy: the West Valley Mall Sears was announced for closure by February 2020, but the report does not mention the auto center.
- Pete's Restaurant & Brewhouse Manteca: other sites show a different restaurant name at the same address; not confirmed.
- Prime Shine Manteca: a local report says the chain's Manteca site became Mister Car Wash; no operator page for that branch was found.
- Garden Bowl Lathrop: the likely operator site has an invalid security certificate, which was not bypassed.
- Lathrop Food Truck Plaza, Taqueria Yvette, True Touch Nails and Peace Love Shave Ice: possible operator sites were down or could not be opened.
- La Costa, Chubby's Diner and The Blessed Kitchen: only third-party menu or ordering pages were found.
- Tracy Swimming Pools: the city's pool page is official, but the row is too general to match to one pool.

For most of the other rows, a search found no operator page, and a few were not searched individually in this batch. That is not proof that a business does not exist.

## Validation

Disposable PostgreSQL tests passed before production: a stale phone, a stale address, a live phone duplicate, a stale hold row, a hold row with a relationship, a non-public retained listing and a rerun each abort without partial changes, and the valid path keeps review rows. The production transaction used short lock and statement timeouts and asserted identity fields, review rows, image rows and total counts.

A read-only database read-back confirmed the 6 rows, the check, correction and held counts, 4 reviews and 2,120 business records. The 557 figure is the public directory's own count. The 4 corrected detail pages, fetched without credentials, return the expected phone and operator link and lead Activity; the 2 hidden pages return not found. Corrected listings keep their original dates, so Newest is unchanged. Checks use measurement=test and contacted no business. The separate anonymous REST read-back script was not run for this batch.

## Remaining work

- 87 public listings in the four cities still have no phone or website. They stay public while official contact details are looked for.
- The 533 held rows stay hidden, not deleted, for the reasons in the [batch 17 notes](batch-listing-recovery-2026-12-24-batch17.md).
