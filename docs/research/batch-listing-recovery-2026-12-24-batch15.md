# December 24 batch listing recovery — batch 15 acceptance

Twelve public listings were corrected and one duplicate public row was held in one guarded transaction. Nothing was restored or deleted. No application, schema, hosting, authentication or access changes were made.

Cumulative recovery: **62 existing-ID restorations and 56 canonical listing corrections**. The regional directory contains **554 approved, verified listings**; **541 records remain held** in the recovery queue; there are **305 dated listing checks**. The duplicate Kia row is held for review separately and is not part of the 541. These are database visibility/check counts, not a claim of owner verification, quality or availability. Recovery remains open.

## Accepted listing sources

Operator or manufacturer dealer pages were read December 24, 2026 for identity, address, contact and stated services. No ratings, reviews or photos were imported.

| Listing | Recorded area | Primary source |
|---|---|---|
| [Ken Harvey's Tracy Honda](https://www.moholocal.com/business/95d303c7-b084-42d4-8ab1-a519445d23dc) | Tracy | [Operator page](https://tracyhonda.com/contact) |
| [Tracy Nissan](https://www.moholocal.com/business/03b9038a-ea88-4c1b-a8ca-bb13afd7658e) | Tracy | [Operator page](https://www.nissanusa.com/parts-service/en/dealer/tracy-nissan--5949) |
| [Tracy Mazda](https://www.moholocal.com/business/385a04a1-d1e0-43d1-af7c-82c1dfd384ec) | Tracy | [Operator page](https://www.tracymazda.com/get-directions?addressid=0) |
| [Kia Country of Manteca](https://www.moholocal.com/business/78dd1587-dae6-4de1-85f5-0a2e57b56dff) | Manteca | [Operator page](https://www.kiacountry.com/about-us/) |
| [Eagle's Nest Harley-Davidson](https://www.moholocal.com/business/1153925c-5e41-498c-abdf-56d7729ee483) | Lathrop | [Operator page](https://www.harley-davidson.com/us/en/tools/find-a-dealer/eagles-nest-harley-davidson/3508) |
| [Manteca Auto Body](https://www.moholocal.com/business/d46c066b-8852-4964-8793-9fe03353fae5) | Manteca | [Operator page](https://mantecaautobody.com/) |
| [Naglee Dental Group](https://www.moholocal.com/business/6274b306-73d4-4485-943d-a1163e1d9784) | Tracy | [Operator page](https://www.nagleedentalgroup.com/about-us/contact-us/) |
| [South Tracy Dental Care](https://www.moholocal.com/business/3c506d4c-fa16-4009-a81b-b9e2e015d822) | Tracy | [Operator page](https://www.southtracydentalcare.com/contact/) |
| [Spark Family Dental](https://www.moholocal.com/business/964c8b75-8870-4466-95ff-d610386f8b1b) | Tracy | [Operator page](https://sparkfamilydental.com/contact-us/) |
| [Just 1 Real Estate](https://www.moholocal.com/business/6c40195e-4a7b-4c86-8973-9294dd605e14) | Tracy | [Operator page](https://just1realestate.com/just-1-real-estate) |
| [Matsu Sushi](https://www.moholocal.com/business/fcf9a671-e240-4526-aee5-541901c3cfed) | Manteca | [Operator page](https://www.matsusushihouse.com/contact) |
| [Tato's Mexican Grill & Cantina](https://www.moholocal.com/business/5fc30cfd-aa9c-47bd-a80b-9fc6574a0136) | Manteca | [Operator page](https://tatosrestaurantbargrill.com/) |

## Accuracy and scope decisions

- Eleven rows had no phone or website. Kia Country of Manteca had both, but its phone did not match the dealer's page and was replaced with the sales line.
- "Kia Dealership" (Manteca) had no address or contact details and duplicated Kia Country of Manteca. It is hidden, not deleted, and the change is reversible.
- Tracy Honda and the Lathrop Harley-Davidson row now carry the dealers' own names.
- Tracy Nissan's phone and address come from Nissan's service page for that dealer.
- Manteca Auto Body's website gives no ZIP code, so none is listed.
- Tato's website still has some placeholder text on its home page. Its menu page is real, and the shopping center directory shows the same phone and address. Matsu Sushi also matches that directory.
- Just 1 Real Estate's ZIP code was corrected to 95376.

Left unchanged:

- Marysol B. Realon, D.D.S. (Lathrop): the practice website did not load over HTTPS, and dated checks require an HTTPS source.
- Chubby's Diner (Manteca): the domain that carries its name is a website-activation page, not the diner's site.
- Amici Sushi (Lathrop, listed as "Amci Sushi"): the site found was not established as the restaurant's own.
- Premier Hyundai and Premier Chrysler Dodge Jeep RAM (Tracy): current dealers use different names. The link between old and new was not established.
- Pete's Restaurant & Brewhouse and Fit Republic (Manteca): the shopping center directory now shows other businesses at those addresses. That is a closure lead, not proof.
- Round Table Pizza and InShape (Tracy): each operator lists two Tracy locations and the row does not say which.
- Big League Dreams: the row says Lathrop, but the park's page gives a Manteca address.

## Validation

Disposable PostgreSQL tests passed before production: a stale phone, a stale address, a live phone duplicate, a stale duplicate row, a duplicate with relationships and a rerun each abort without partial changes, and the valid path keeps review rows. The production transaction used short lock and statement timeouts and asserted identity fields, review rows, image rows, total counts and that the retained Kia listing stays public.

A read-only database read-back confirmed the 13 rows, the check, correction and held counts, 4 reviews and 2,120 business records. The 554 figure is the public directory's own count. All 12 production detail pages, fetched without credentials, return the expected heading, phone link and operator link. All 12 lead Activity, ahead of batch 14. The held Kia page returns 404. Checks use measurement=test and contacted no business. The separate anonymous REST read-back script was not run for this batch.

## Remaining work

- 107 public listings in the four cities still have no phone or website. Many are small businesses with no website of their own found so far.
- Check official branch pages for the remaining website-only held candidates.
- FB remains unpublished; photo tasks remain open; pet reporting remains live.
