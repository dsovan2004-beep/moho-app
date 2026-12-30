# View and tap counts, December 30, 2026

## What was wrong

- Many listing views were saved from December 23 to 29, Pacific, but almost no contact taps. Exact totals stay in the private admin panel.
- Read-only checks of the saved totals and the database request log show the views were nearly all crawlers: spread thinly across about a thousand listings, and handled almost entirely by Cloudflare locations in Singapore and Portland. Only a small share came through Sacramento or San Jose, where local visitors normally arrive. Location is an indication, not an identity.
- Tap counting worked. On the live site with `measurement=test`, call and website taps on search cards, and call, website and directions taps on a listing page at phone size, were each accepted.

## What changed

- A listing view counts only after a trusted scroll wheel, touch, pointer, mouse or key input (`lib/person-signal.ts`). Loading, rendering or scripted scrolling does not count. Someone who taps from a card to a listing counts on arrival.
- Browsers that identify themselves as automated, including the Claude app browser used for site checks, add no views or taps. `measurement=test` still works in them and is never saved.
- Contact buttons on `/classes` were not measured; they are now.
- The admin panel and the owner numbers say that views before December 31 include automated visits.

## Limits

- Saved counts were not deleted or changed. The 7-day view is free of the old views from January 6, 2027, and the 30-day view from January 29.
- Someone who opens a listing and leaves without touching anything is no longer counted. Crawlers that imitate mouse movement still can be.
- "Official source" links are not counted as website taps.
- No database or schema change.
