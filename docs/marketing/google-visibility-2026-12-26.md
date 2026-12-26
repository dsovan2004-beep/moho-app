# Google visibility check and fixes — December 26, 2026

Search Console shows Google displaying the site far less from December 23. The cause is not known. Detailed numbers stay out of this repository.

## Checked

- Every address in the live sitemap (1,347 business pages and 419 others) loads and is open to Google. No page was blocked by mistake, and no two of the 419 other pages share a title.
- Google reports no manual action, security issue or trouble reaching the site.
- No release went out December 19-22, and the large listing hide came late on December 23, so neither started the drop.

## Fixed

- 43 more hidden duplicates now redirect permanently to the same business's public listing (44 in total, `lib/moved-listings.ts`). Each was recorded as a duplicate in the December 24 review. Duplicates with more than one possible branch in the city were left out.
- `/ask` and `/new-resident` now name their preferred address, and typed `/ask` questions stay out of Google.

These fixes keep what those pages had earned and tidy small gaps. They are not proven to reverse the drop, and no ranking result is claimed.

## Fixed after the first release

- A listing, event or community page used to answer "not found" whenever its database read failed, even for a moment. Google can take that as the page being gone. These pages now retry a brief failure once; if it lasts they answer with a temporary error, and "not found" is kept for records that really are missing (`lib/read-one.ts`).
- How often this happened is not known, and it is not shown to be the cause of the drop.
