# December24 — recovery follow-up LIVE accepted

Founder-authorized existing-ID recovery continued with Claude read-only research and Codex as sole production writer. This follow-up restores8records and corrects9canonical live records;17dated source checks/private before-after audits. No new business IDs, blanket undo, schema or application changes. Earlier accepted work remains intact; cumulative15restorations/14canonical corrections, with2previously established duplicate-placeholder holds.

| Business | City | Action | Primary source |
|---|---|---|---|
| BJ's Restaurant & Brewhouse Tracy | Tracy | Restored existing ID | [Operator branch](https://www.bjsrestaurants.com/locations/ca/tracy) |
| Planet Fitness Manteca | Manteca | Restored existing ID | [Operator branch](https://www.planetfitness.com/gyms/manteca-ca) |
| Kaiser Permanente Manteca Medical Center | Manteca | Restored existing ID | [Operator branch](https://healthy.kaiserpermanente.org/northern-california/facilities/manteca-medical-center-100356) |
| PetSmart | Tracy | Corrected canonical existing ID | [Operator branch](https://www.petsmart.com/stores/us/ca/tracy-store1164.html) |
| PetSmart | Manteca | Corrected canonical existing ID | [Operator branch](https://www.petsmart.com/stores/us/ca/manteca-store1601.html) |
| The Home Depot | Manteca | Corrected canonical existing ID | [Operator branch](https://www.homedepot.com/l/Manteca/CA/Manteca/95336/1006) |
| Applebee's | Manteca | Corrected canonical existing ID | [Operator branch](https://restaurants.applebees.com/en-us/ca/manteca/1272-e.-yosemite-ave.-96062) |
| Applebee's | Tracy | Corrected canonical existing ID | [Operator branch](https://restaurants.applebees.com/en-us/ca/tracy/3060-n.-naglee-road-95014) |
| Chili's | Tracy | Corrected canonical existing ID | [Operator branch](https://www.chilis.com/locations/us/california/tracy) |
| Olive Garden | Tracy | Corrected canonical existing ID | [Operator branch](https://www.olivegarden.com/locations/ca/tracy/tracy/1582) |
| Planet Fitness | Tracy | Corrected canonical existing ID | [Operator branch](https://www.planetfitness.com/gyms/tracy-ca) |
| AutoZone Manteca | Manteca | Restored existing ID | [Operator branch](https://www.autozone.com/locations/ca/manteca/147-s-main-st) |
| Caliber Collision Manteca | Manteca | Restored existing ID | [Operator branch](https://www.caliber.com/find-a-location/manteca) |
| Enterprise Rent-A-Car Manteca | Manteca | Restored existing ID | [Operator branch](https://www.enterprise.com/en/car-rental-locations/us/ca/manteca-3032.html) |
| Jiffy Lube | Manteca | Corrected canonical existing ID | [Operator branch](https://www.jiffylube.com/locations/ca/manteca/598) |
| Firestone Tire and Brake Pros (Manteca) | Manteca | Restored existing ID | [Operator branch](https://www.tireandbrakepros.com/contact) |
| Midas Manteca | Manteca | Restored existing ID | [Operator branch](https://www.midas.com/store/ca/manteca/1412-west-yosemite-avenue-95336/?shopnum=1215&locale=en-US) |

## Identity and scope decisions

- Kaiser stored GoogleID and official facility page agree on Manteca Medical Center hospital at1777W Yosemite/2098253700. Existing UUID retained, name made explicit. Separate Medical Offices at1721and urgentcare not combined with the hospital. Phone is hospital information/operator, not a universal appointments line. No clinical/patient data, provider quality or appointment availability validated.
- PlanetFitnessManteca official branch and current stored-Google-ID result both show1305WYosemite/95336/2097072600. Earlier conflicting secondaryZIP not adopted. Tracy gym missing phone filled; unsupported24-hour-access statement removed. No membership price, discount or holiday hours imported.
- PetSmartTracy/Manteca operator pages advertise grooming and dog training at their shops. No boarding, daycare, dogwalking or home-sitting coverage inferred. Existing live records corrected; duplicate candidates not republished.
- CaliberManteca operator page expressly names Lathrop drivers as customers of its Manteca shop. Coverage names Manteca/Lathrop, with explicit shop-based scope and no mobile repairs inferred. Lathropsearch accepted1matchingrecord.
- TireandBrakePros storedGoogleID resolves to1173NMain/2092399762, matching operator source. Generic Firestone name and unrelated CompleteAutoCare website corrected; existing UUID preserved. No new affiliation certification claimed.
- Midas branch1215 and storedGoogleID agree1412WYosemite/95336/2094565330. Older secondary dealer phone not adopted. Current operator source used.
- Shop/facility locations establish only recorded location/customer scope. No owner confirmation, license/insurance, workmanship, inventory, appointment or current holiday-hours guarantee. No reviews, promotions or portfolio images imported.

## Validation

Each transaction tested on disposable localPostgres before production: stale-contact guard aborts without partial restoration, record counts/checks/history match, media flags held and review relationships preserved. Facility rename and explicitCalibercoverage separately asserted. A localSQL_ASCII fixture could not parse an escaped emdash in a proposed label; label changed to parentheses and the test then passed before any production execution of that batch.

AnonymousHTTP200: all17business/check records match exact existing IDs, public contacts, corrected addresses, source URLs, tags and recorded coverage; unqualified gallery images excluded. Production browser: all17detail headings/phone links accepted; Newest shows8restorations; Activity shows actual check records; totalregional510. Kaiser390×844:width390/nooverflow,3phone actions44px. Tests use measurement=test, no real provider calls/messages/forms, inquiries or bookings generated.

Original3review rows/IDs retained across recovery; no reviewed record remains in the current hold queue. Displayed aggregates derive from existing rows only, not imported Google ratings; preserving a submission is not independently authenticating its author or a resident outcome.31additional legacy image verification flags held in batches3/4 and10inbatch5; files/metadata retained, no photo deleted. Cumulative86media flags held across all recovery increments. Photo context/reuse tasks remain OPEN.

Data-only release. Existing application source9678473 retained; no unnecessary appbuild/deployment. Exact before/after business/check/media/hold snapshots private. Source and public read-back/browser evidence support this editorial acceptance, not a claim of full directory re-verification.

## Next priorities

Overall recovery remains OPEN. Continue current-identity checks for remaining GoogleID-backed records, branch/contact fixes and duplicate decisions before any restoration. Original documented seed-contact holds unchanged. Previous source-lookup pharmacy/school/tire corrections still need full source-check/audit completion. Facebook remains unpublished; no outbound business outreach, purchases, account creation, paid API or access expansion. Maintain existing Next.js/Cloudflare/Supabase stack and live pet workflows.
