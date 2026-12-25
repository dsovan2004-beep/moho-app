# December 24 batch listing recovery — batch 20 and closeout

The eight leads left open by [batch 19](batch-listing-recovery-2026-12-24-batch19.md) were retried on December 24, 2026, Pacific time. One could be supported. Nothing was hidden, restored or deleted, and there were no application, schema, hosting, authentication or access changes in this batch.

## Accepted

| Listing | City | Change | Source |
|---|---|---|---|
| [Marysol B. Realon D.D.S.](https://www.moholocal.com/business/23e9e7ff-f89e-429c-964d-32a6e85ad370) | Lathrop | Office website added | [Office contact page](http://www.realondental.com/contact-us/) |

The office's contact page shows the same address and phone already published from the provider's federal registry record. The site opens over http; the https address did not finish loading. The registry record stays the listing's dated https source, and the check note now records both. Neither source confirms licensing. The check note is dated December 25 because the database clock is UTC.

## Retried and not supported

| Listing | City | Result |
|---|---|---|
| Ron's Truck & RV Wash | Lathrop | The possible official site did not load |
| Joel's Travel Plaza (lead: Joe's Travel Plaza) | Lathrop | The possible official site did not load |
| M&M Automotive | Tracy | The possible official site did not load |
| Quicki Kleen Car Wash | Manteca | The site listed by the Better Business Bureau did not load |
| True Touch Nails and Spa | Lathrop | The possible official site did not load, and a marketing company's page for it does not allow automated reading |
| Lathrop Food Truck Plaza (lead: Lathrop Food Plaza) | Lathrop | The official site says it is down for maintenance |
| Quiznos | Lathrop, Manteca | The operator's location site returned a hosting error |

Directories and Better Business Bureau pages give a phone or address for some of these, but they are third-party pages, so nothing was published from them. These rows stay public and unchanged. An unreadable site is not proof that a business has closed.

## State at closeout

- Cumulative recovery stays at **70 existing-ID restorations and 85 canonical listing corrections**; this batch updated a listing already counted in batch 19.
- **533 records remain held**, with **342 dated listing checks**, 4 reviews, 2,120 business records and 3,061 image rows, all unchanged. No listing changed visibility, so the regional directory stays at the **555** counted for batch 19.
- 72 public listings in the four cities still have no phone or website.
- Later corrections or restorations need official proof for the individual listing. The held rows stay hidden, not deleted, for the reasons in the [batch 17 notes](batch-listing-recovery-2026-12-24-batch17.md).

## Validation

The disposable PostgreSQL schema was rebuilt from current main, including the business logo migration. A stale phone, address, website or status, the same website on another row, a changed check and a rerun each abort without partial changes, and the valid path passes. The production transaction used short timeouts and asserted that only the website, the check note and its date changed.

A read-only database read-back confirmed one listing with this website, one changed check and one new history record. The public detail page, fetched without credentials, links the website and phone, and Activity includes the listing. Its original date is kept, so Newest does not show it. Checks used measurement=test and contacted no business. The separate anonymous REST read-back script was not run.
