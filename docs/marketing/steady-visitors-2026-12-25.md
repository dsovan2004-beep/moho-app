# Events, meal guides and duplicate pages: December 25, 2026

Follow-up to [everyday need pages](everyday-need-pages-2026-12-24.md). App changes only; no listing or event data changed.

**Checked on the live site before the change.** All 1,570 sitemap addresses loaded and none asked to be left out of Google.

**Events, the main reason to come back.**

- The four city calendars (`/events?city=Tracy` and so on) are in the sitemap and name the city in their heading.
- City pages show the next five events in that city.
- An upcoming event's page carries event data for search engines (`lib/event-json-ld.ts`): name, Pacific time, place and street address, only as shown on the page. Events without a street address in their city, and past events, carry none.

**Meal guides** (`lib/meal-guides.ts`, `app/components/MealGuide.tsx`). Eleven old `/best-...` food addresses stay because Google already knows them, but the pages no longer say "best". They share one page with the normal listing cards, hours and a count. A place is listed when its name, description or checked tags contain one of the meal's words. Under three places, a guide stays out of Google and the sitemap.

**One address per list.**

- Fourteen old `/best-...` addresses (dentists, hair, nails, Tracy restaurants, Mountain House meals) redirect to the matching city page.
- `/best/[category]/[city]` goes to the city page when there is one.
- `/directory?city=...&category=...` names the city category page as its main address.

No result is claimed yet. Compare around January 21, 2027.
