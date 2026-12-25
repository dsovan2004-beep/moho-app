# City service pages and clearer Google results — December 24, 2026

Search Console figures stay out of this public repo. In short: more people see MoHoLocal in Google, but few click, and most hidden listings that used to bring clicks now return "not found".

## What changed

- **A page per city and service**, such as `/tracy/plumbing`. It uses the same rules as the directory's service filter: approved listings whose dated check names both the city and the service. The page is readable with any number of providers. It is offered to Google and added to the sitemap only with three or more (`MIN_INDEXED_PROVIDERS` in `lib/service-pages.ts`).
- **One address per page.** Old spellings such as `/tracy/plumbers` redirect. Filtered directory views name the service page as the main address. Listing links no longer expose a visitor's filters in the link itself; a normal click still carries them.
- **Titles and descriptions.** Listings name only details they have (address, phone, hours, website). City category pages show a real count. City event pages have their own title, and season and month views point to the city's calendar.
- **Category pages** also include providers based elsewhere whose dated check names the city. An empty category stays out of Google.
- **Hidden listings** still answer "not found", with a search box and city links. A confirmed duplicate can redirect to its public listing through `lib/moved-listings.ts`; add one only after the listing data work confirms it.

## Limits

Lists are A–Z, not rankings. No ratings, credentials or availability are claimed. Google decides when to recrawl and which title to show, so no ranking or click result is claimed yet. Compare Search Console clicks after about four weeks.
