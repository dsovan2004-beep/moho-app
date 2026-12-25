# Everyday need pages and page data: December 24, 2026

Follow-up to [city service pages](local-service-pages-2026-12-24.md). App changes only; no listing data changed.

**Checked on the live site before the change.** Every approved listing in scope and all 121 city service pages were in the sitemap and loaded. All service pages were linked. One listing (category "Entertainment", which has no city category page) was in the sitemap but not linked from the pages checked.

**Added.** Pages for more everyday needs, such as `/tracy/dentists`, `/manteca/barbers` and `/lathrop/locksmiths`. The list is `MORE_SERVICES` in `lib/service-pages.ts`. Same rule as before: a page joins Google only with three or more listings whose dated check names the city and the service, and other pages link to it only from then on. A need with fewer listings appears by itself once more are checked.

These needs are deliberately not in the directory's service filter. That filter shows only listings with a dated check, so it would hide older dentists and salons. "Open this list in the directory" runs a search instead.

**Page data for search engines** (`lib/business-json-ld.ts`):

- Opening hours are included when the listing states plain days and times. Appointment-only days, office hours and "Says it is open 24 hours" stay on the page but out of the data (`lib/opening-hours.ts`).
- Street, city and ZIP are separate fields. Before, the street line repeated the city and state.
- The business type is precise (for example Plumber) only when the checked services point to exactly one type.

**Sitemap.** It was stored once per release, so listings published between releases were missing until the next one. It is now read live, with a five-minute cache.

**Also fixed.** Discover no longer links to city services with no listings.

**Second set, December 25.** After more businesses were added: lawyers, driving schools, therapists, eye doctors, skin doctors, taxes and accounting, insurance, tires, remodeling, collision repair, gyms, facials and waxing, and florists. Everyday searches for these reach the same listings. Funeral homes and tattoo shops wait: no city has three yet. Law, insurance, tax and funeral listings are no longer described to search engines as stores.

No search result is proven yet. Compare in January 2027.
