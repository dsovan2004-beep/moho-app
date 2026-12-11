# First revenue offer — internal draft, December 11, 2026

Status: concrete proposal and readiness audit; no public price promise, paid placement, billing, charge or outreach activated. Founder wants MoHoLocal to begin earning. Keep the existing stack and free basic directory. This supersedes passive “monetization later” as a priority, not the evidence or publication rules.

## Recommended first offer

**Local Business Spotlight: proposed $29 once for 30 days, one city and one service category.** This is a test price hypothesis, not validated willingness to pay or a live product. Start with at most four businesses to keep fulfillment reviewable; there are no current customers, reservations or scarcity claims. Businesses must actually serve the selected city. Limit to one independent sponsored card per matching page view; rotate equally if multiple eligible sponsors later exist. Preserve organic results and search relevance. Do not sell top-rated positions.

Deliverable: a clearly labeled Sponsored card linking to the business's approved profile, one owner-supplied rights-cleared image or logo (optional), factual service/contact copy, visible start/end dates, and a delivery report at expiry. Website checks, claims and corrections stay independent and free. No guaranteed traffic, calls, leads, bookings, Google ranking or Facebook exposure. No automatic renewal. Copy/image changes remain moderated.

Draft resident label: “Sponsored · Paid placement. Confirm service area, availability and suitability directly.”

Draft business copy (unpublished): “Help nearby residents discover your services. A MoHoLocal Business Spotlight gives your business a clearly labeled placement for 30 days in one city and service category. Basic listings stay free. Sponsorship does not purchase verification or guarantee inquiries. Tell us your city and service to register interest.”

## Current evidence and price context

- [Mountain House Matters public rate card](https://www.mhmatters.net/rates.html), read December11: print directory listing $15 per zoned edition / $20 flagship; package listing in four editions advertises $52/month. These are published print offers, not confirmed quotes or comparable digital reach. Page schedule includes older May–July dates; do not imply this is a refreshed December rate card or copy its audience claims into MoHoLocal.
- [Manteca Chamber](https://manteca.org/become-member/), read December11: displayed membership tiers include $199 individual/home-based and $249 for2–5 employees with website/member-directory listing among many networking benefits. Bundled membership is not an isolated directory-ad price; billing term not inferred from this display.
- MoHoLocal has no verified conversion or sponsor reach baseline. Private resident_outcome_daily query over the last30days returned no rows, which means no optional self-reported outcome updates in that window. It does not measure all visitors, answered calls, bookings or revenue. App code has no contact-intent instrumentation; optional resident outcome reporting is present. Traffic/dashboard totals not audited in this pass.

The $29 hypothesis is a small, limited-duration validation offer, not a market-derived fair-value claim. Do not advertise “cheaper than competitors.” Do not launch multiple subscriptions/lead fees before one offer is tested.

## Purchase readiness audit

| Requirement | Evidence/status | Acceptance before payment |
|---|---|---|
| Core free listing/claim workflow | Existing submit-business and business-requests flow | Retain free access and moderation |
| Sponsorship interest intake | No dedicated route found; For Business links to free submission | Build mobile form explicitly separate from listing requests; name/business URL, business contact, city/service, consent to reply; interest only, no charge/reservation |
| Owner identity and area | Existing claims and dated coverage checks | Match claimant/business; no payment-based verification |
| Placement delivery | No paid placement implementation found | Scoped, labeled component; dates, automatic expiry, organic results intact, rights evidence |
| Measurement | Optional aggregate outcomes only; no sponsor impressions/contact intent | First establish privacy-limited event definitions; distinguish rendered placement/click from inquiry and booking; no private DM contents or free-text searches |
| Checkout/billing | No Stripe/checkout integration found in app/lib/package search | Select established processor only after validation; signed webhooks, idempotency, server-side amount/status, receipts and secret handling; no credentials in client |
| Terms/refunds | No sponsorship-specific terms or cancellation workflow | Concrete dates, fulfillment and cancellation policy, full refund before delivery and proportional refund for undelivered days proposed; founder commercial decision before activation |
| Accounting/costs | Actual cost/margin not calculated here | Record processor/hosting/support costs and actual receipts/refunds; no gross=profit claims |

## Validation decision and sequence

1. Implement a reversible **interest-only** on-site flow; no emails automatically sent and no paid checkout. Count genuine voluntary business interest separately from free submissions and existing listings. Do not enter fake prospects to fill a pipeline.
2. When authorized to reply, ask permission to discuss the exact offer and price. Suggested questions: preferred city/service, what outcome would make a spotlight useful, whether they would pay $29 for the described delivery without guaranteed leads, acceptable reporting/cancellation. Do not contact anyone now.
3. Decision threshold chosen in advance: seek five genuine opt-in business responses and at least three explicit acceptances of the proposed terms before billing work. Stated willingness remains weaker evidence than a completed paid transaction; a small convenience sample does not establish market demand. If fewer than three accept after five substantive responses, revise once using reasons, then stop/hold if unsupported.
4. Only after commercial acceptance and tested delivery, activate a small paid test. Do not claim paid uptake until settled payment and real delivery. At expiry review actual receipts, refunds, direct costs, voluntary business feedback and observed resident actions; ask whether renewal is wanted, never auto-renew.

First engineering priority is the interest-only business path, then sponsorship delivery/measurement. Billing follows evidence. Coverage/freshness continues in batches; endless pet/mobile polish must not displace this revenue path. Facebook stays unpublished and no cold outreach, purchases or permissions expansion are authorized.

## Enquiry page implementation — December 11

Implemented /for-business with free submission, claim discovery, correction/request guidance and a sponsorship enquiry mailto action. Desktop For Business and footer route here; free listing links remain direct. Canonical metadata and sitemap entry added. Email draft goes to the established operator contact and asks only business website, actual coverage, service and desired value. No email is sent automatically, no web form is stored, no purchase/reservation confirmation, paid price or placement is published. Inbound messages must be counted only after genuinely received, not from mailto clicks. Existing free submission sign-in/review gate retained.

Local acceptance: all222 regression tests pass after starting the established isolated local PostgreSQL fixture cluster; initial run failed because that fixture server was stopped. TypeScript pass. First production build collided with a briefly started development server; development server stopped and standalone OpenNext rerun passed. No production database tests were run. Wrangler local preview on8788 confirms page, free listing navigation/sign-in gate, email draft href/fallback contact and390px no horizontal overflow (scrollWidth390), enquiry CTA48px high. Native deployment/production acceptance pending at commit time. Do not describe billing as live.

## Production acceptance — December 11

Native Workers Builds check 254b121d-4ae4-4a08-a86e-ed7dd66eb6a3 completed success December11 17:37:26UTC. Public /build-info.json read in normal browser returned exact application revision dc27bc441a4e6c1f0c9920750c6e5fa89b6acfe4. Production /for-business loaded with expected free listing, claim, request and email enquiry links. Header For Business points to /for-business; footer exposes Business & Sponsorship Enquiries. Canonical correct. At390px production viewport, document scrollWidth390 and enquiry CTA48px high; temporary viewport reset. Live full XML DOM includes /for-business, sampled PerFix business6152d504-4277-45cf-99f6-104431bb7097 and Lathrop eventc0146c94-b11a-480c-93d7-92a529787a7b (initial accessibility snapshot truncated before event; full XML DOM resolves it). This proves sitemap inclusion, not Google indexing. No mailto click/send, received enquiry, payment or paid placement fabricated. Local free submission navigation preserved confirmed-email/review gate. Existing Cloudflare dashboard session was signed out; no sign-in/access expansion needed because existing GitHub deployment check and public source marker provided release evidence.

Enquiry entry point is LIVE; paid billing/placement remain unimplemented. The mailto opens a user-controlled draft, not a submitted/stored lead. Next revenue acceptance: genuine voluntary enquiries, specific willingness-to-pay evidence, delivery/measurement and commercial terms before payment activation. Data additions and their city/detail/Activity read-back remain accepted. FB unpublished; photo tasks OPEN; pet reporting LIVE; intermittent Activity root cause OPEN.

## December 11 readiness follow-through

See [sales/fulfillment kit](sponsorship-sales-kit-2026-12-11.md). Inactive labeled text-only delivery, exact local targeting, server-clock expiry and eligibility checks implemented; no real sponsor/payment configured. This first implementation replaces proposed rotation with conflict rejection; image support is deferred and not included in the proposed initial deliverable. Payment integration, final commercial terms and genuine buyer acceptance remain open. Prior five-response/three-acceptance threshold is a proposed validation rule, not founder-imposed permission or actual demand. No payment or public price activated.
