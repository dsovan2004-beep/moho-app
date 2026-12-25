# Food pages, more services and local numbers: December 25, 2026

Follow-up to [events and meal guides](steady-visitors-2026-12-25.md). App changes only; no listing data changed.

**More pages for what people look for.** Same rule as before: a page joins Google, the sitemap and other pages' links only with three or more listings, and does so by itself once more are added.

- Food pages under each city, such as `/tracy/mexican-food` and `/manteca/burgers` (`lib/meal-guides.ts`). A place is listed when its name, description or checked tags contain one of the food's words.
- Seventeen more needs in `lib/service-pages.ts`, such as massage, pharmacies, real estate agents and car dealers. A need filed under two categories uses `alsoIn`.
- City pages link to the food pages, and restaurant listings link to the ones they belong to.

**Weekend hours.** Service and food pages say who lists Saturday, Sunday or late hours, from the hours on the listing only (`lib/open-days.ts`). They never say "open now".

**Local numbers.** `/local-numbers` counts weekend and late openings and providers per city from our own directory, with the method on the page. Groups under ten listings show no percentage.

**Newer pages checked.**

- Free help and school pages: each city view has its own places, so each now has its own title and address in Google.
- City guides are titled for the city services they contain.
- Community board, pet reports and lost items stay out of Google and the sitemap while empty, and return with the first post.
- Badge pages were already kept out; links to them now say so too.

No result is claimed yet. Compare around January 21, 2027.
