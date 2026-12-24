# December 24 batch listing recovery — batch 16 acceptance

Two held listings were corrected and restored, eleven public listings were corrected, and three public rows were held in one guarded transaction. Nothing was deleted. No application, schema, hosting, authentication or access changes were made.

Cumulative recovery: **64 existing-ID restorations and 67 canonical listing corrections**. The regional directory contains **553 approved, verified listings**; **539 records remain held** in the recovery queue; there are **318 dated listing checks**. The three newly held rows are set aside for review separately and are not part of the 539. These are database visibility/check counts, not a claim of owner verification, quality or availability. Recovery remains open.

## Accepted listing sources

Operator pages were read December 24, 2026 for identity, address, contact and stated services. No ratings, reviews or photos were imported.

| Listing | Recorded area | Change | Primary source |
|---|---|---|---|
| [Chili's Grill & Bar](https://www.moholocal.com/business/9e875eea-c5d3-4c69-8990-1406481e28a8) | Manteca | Restored | [Operator page](https://www.chilis.com/locations/us/california/manteca/manteca) |
| [Budget Blinds of Manteca](https://www.moholocal.com/business/283d1be4-36f3-45d2-87db-ec8524877059) | Manteca, Lathrop | Restored | [Operator page](https://www.budgetblinds.com/manteca-ca/) |
| [Red Robin Gourmet Burgers](https://www.moholocal.com/business/51f0b45a-936e-4729-b30a-1966a0e12fa0) | Manteca | Corrected | [Operator page](https://www.redrobin.com/locations/ca/manteca/manteca-675) |
| [Menchie's Frozen Yogurt](https://www.moholocal.com/business/aae6bf41-990a-466f-a906-136eba14fe48) | Tracy | Corrected | [Operator page](https://www.menchies.com/location/tracy-gateway-plaza/) |
| [Tandoori Pizza](https://www.moholocal.com/business/d339a25e-2b1d-4e2e-a8ef-a139c335752b) | Tracy | Corrected | [Operator page](https://tandooripizza.com/tracy/) |
| [Buffalo Wild Wings](https://www.moholocal.com/business/a72fb492-77dc-4258-aafb-e96f7ccbc625) | Tracy | Corrected | [Operator page](https://www.buffalowildwings.com/locations/us/ca/tracy/2796-naglee-road/sports-bar-892/) |
| [Los Amigos Tire Pros](https://www.moholocal.com/business/eb73971c-cebf-44f1-be40-f0a408f94e5c) | Manteca | Corrected | [Operator page](https://www.losamigostirewheel.com/Find-Us/Mode/2/123-S-Main-St-Manteca-CA-95336/details) |
| [Clear Drop Car Wash](https://www.moholocal.com/business/102bf9ef-3ecc-48a8-a855-29536e419e63) | Manteca | Corrected | [Operator page](https://cleardropcarwashmanteca.com/about/) |
| [Milan's Pizza](https://www.moholocal.com/business/4e1f6ffa-ed57-4801-8801-cc969ad8e25e) | Lathrop | Corrected | [Operator page](https://www.milanspizzamenu.com/) |
| [Hair Illusions Salon](https://www.moholocal.com/business/729da361-89fd-464a-b6b4-f2e92b2410ec) | Tracy | Corrected | [Operator page](https://hairillusionssalonintracy.com/contact-us-tracy-hair-salon/) |
| [Jack's Pizza & Bar](https://www.moholocal.com/business/3007586b-cb60-4fdd-94c4-f56872a0af82) | Manteca | Corrected | [Operator page](https://www.jackspizzamanteca.com/about) |
| [Happy Pizza](https://www.moholocal.com/business/e43c8dd5-3c34-41c1-a6bf-b953c2fec839) | Manteca | Corrected | [Operator page](https://happypizzaca.com/) |
| [Vallarta Mexican Food](https://www.moholocal.com/business/aa620c42-f148-460a-b198-6c18c9fb3e06) | Lathrop | Corrected | [Operator page](https://vallartamexicanfood.com/) |

## Public rows held

| Row | Reason | Source |
|---|---|---|
| Lathrop Urgent Care (685d9801) | Duplicate of the [listing that stays public](https://www.moholocal.com/business/d351cbb7-cefa-4477-b1c1-aa355da2c027): same name, building and phone | [Clinic website](https://www.lathropurgentcare.com/) |
| Moo Moo's Burger Barn, Tracy (8fafeff4) | The operator lists the West Valley Mall location as permanently closed | [Operator locations](https://moo-moos.com/locations/) |
| Plátano Bar & Grill, Lathrop (604ec9e8) | The operator says its Lathrop restaurant closed on November 29, 2023 | [Operator notice](https://cafeplatanobg.com/) |

All three are hidden, not deleted, and the change is reversible.

## Accuracy and scope decisions

- Chili's in Manteca: the held row had the wrong street address and phone. Both now match the restaurant's own page, 2262 Daniels St.
- Budget Blinds of Manteca works by appointment and publishes no storefront address, so the old street address was removed. Of the four cities, its page lists only Manteca and Lathrop as areas served.
- Red Robin's branch page confirms the Manteca restaurant but did not show an address or phone when read. Those come from the [shopping center directory](https://www.thepromenadeshopsatorchardvalley.com/directory/).
- Buffalo Wild Wings: the phone comes from the structured data in the branch page. No ZIP code was confirmed, so none is listed.
- Milan's Pizza: the source is the restaurant's ordering site, which is hosted by Slice.
- Jack's Pizza & Bar and Vallarta Mexican Food now carry the names their own sites use.
- Hair Illusions says it draws clients from nearby cities. That is not recorded as travel coverage.

Left unchanged:

- Taqueria La Estrella (Manteca): the operator lists four Manteca locations and the row does not say which.
- De Vega Brothers (Manteca): the operator's site now lists only Stockton. That is a closure lead, not proof.
- China Wok (Lathrop): the site found is for "China Wok Express" and no street address was found on it.
- Chit Chat Cafe (Manteca): its website certificate has expired, so the site was not opened.
- Johnny's (Manteca): only a third-party ordering profile was found.
- Kelly-Moore Paints and Quiznos: their store pages did not load.
- Sutter Health Lathrop: Sutter has an urgent care at a different Lathrop address. It was not established as the same place.
- Molly Maid Manteca and Two Men and a Truck Manteca: the franchises serving Manteca are already public under other rows, so these stay held.

## Validation

Disposable PostgreSQL tests passed before production: a stale phone, a stale address, a live phone duplicate, a stale row to hold, a row to hold with relationships, a missing quarantine record, a non-public retained listing and a rerun each abort without partial changes, and the valid path keeps review rows. The production transaction used short lock and statement timeouts and asserted identity fields, review rows, image rows, total counts and that the retained Lathrop Urgent Care listing stays public.

A read-only database read-back confirmed the 16 changed rows, the check, correction and held counts, 4 reviews and 2,120 business records. The 553 figure is the public directory's own count. All 13 production detail pages, fetched without credentials, return the expected phone and operator link. All 13 lead Activity, ahead of batch 15, and the two restored listings lead Newest. The three held pages return 404. Checks use measurement=test and contacted no business. The separate anonymous REST read-back script was not run for this batch.

## Remaining work

- 94 public listings in the four cities still have no phone or website. For most of the small businesses searched so far, no website of their own was found.
- Check official branch pages for the remaining website-only held candidates.
- FB remains unpublished; photo tasks remain open; pet reporting remains live.
