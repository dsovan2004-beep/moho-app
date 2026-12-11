# Sponsorship sales and fulfillment kit — December 11, 2026

Status: operational draft plus inactive delivery implementation. **Not yet ready to accept money.** No payment processor integration or locally configured payment variables identified. No order/payment/advertiser or public price fabricated. Founder instruction authorizes readiness work; this does not establish willingness to pay or authorize a purchase/account/access expansion. Prior validation thresholds were proposed decision criteria, not measured demand.

## Single proposed offer

Local Business Spotlight: $29 USD once for30days, one city and one category, optionally restricted to one exact service shortlist. Text card and approved business-profile link. Visible Sponsored / Paid placement label. Organic results stay intact and are not reordered. No image inclusion promised in this first delivery; rights-cleared image support is separate. No automated renewal, exclusive recommendation, verification, leads, Google placement or Facebook post promised. Actual exact start/end dates must be agreed before invoicing. Price remains an internal proposal pending the founder commercial decision and genuine acceptance; current public enquiry page carries no price/purchase button.

## Reviewable order brief — empty template, not an order

- Approved business listing ID and public source:
- Authorized business representative and ownership evidence (private):
- One city actually served, category and optional service key:
- Proposed start/end instants and displayed Pacific dates (maximum30elapsed days):
- Exact text/profile link approved by business:
- Disclosure accepted: Sponsored · Paid placement; no endorsement/lead/booking promise:
- One-time price and exact commercial terms accepted:
- Owner-approved merchant invoice/payment reference (private; never card details):
- Settlement/payment evidence checked by authorized operator:
- Cancellation/refund decision and actual processor transaction reference (private):
- Activation commit, public read-back and actual delivery dates:

Keep genuine completed briefs with established private business correspondence/records, not in Git. Do not send this template or reply to prospects without authorization. Do not paste credentials, payment instruments or identity documents into this chat.

## Delivery implementation prepared

lib/sponsorships.ts has **empty** SPOTLIGHTS configuration. Only after real order/payment/editorial acceptance, add minimal public delivery config: opaque campaignID, approved listingID, exact city/category/service, start/end, editorial and payment confirmation flags. Receipt/customer/financial data never goes in config. Invalid IDs, nonlocal cities, wrong-category service keys, unpaid/unapproved campaigns, duration>30days and conflicting overlapping sold inventory fail closed. No undisclosed rotation.

/api/spotlight uses server time and no-store responses, reads only already-approved/public business fields and verifies listing_checks cover the exact paid city/service. Location alone cannot buy coverage. It returns only display ID/name/city/category and remaining lifetime; no customer/receipt details. Empty config returns null without database lookup. Rejected/removed businesses stop qualifying. Client uses monotonic delay and server remaining lifetime; clears the card before refresh/expiry so network failure cannot leave an expired ad visible. At most one labeled card above organic results, exact city/category/service only; no ads in AllCities/AllCategories or free-text searches. No tracking pixels, impressions, click analytics or automated emails added. Count a genuine payment only from actual settled processor evidence.

## Proposed fulfillment / cancellation terms for review

Confirm creative, coverage and available slot before requesting payment. No charge before an exact delivery window is accepted. Proposed full refund for cancellation before delivery; proportional refund of undelivered days after activation, with actual downtime handled from evidence. These are proposed commercial terms, not a contract already accepted by any buyer. Do not publish/accept payment until terms and merchant configuration are settled. Record actual refund/fee outcomes; gross receipts are not profit.

At expiry provide actual delivery dates, placements and any observed outages/corrections. No impression/contact/booking counts until independently instrumented and verified. Do not present site-wide Google clicks or impressions as sponsor impressions. Renew only through a new voluntary order.

## Precise remaining sales gates

1. Founder-approved merchant processor/account or hosted invoice path capable of collecting the one-time charge and issuing receipts/refunds. No processor code/keys currently identified in this app/local settings; no new account/access created. Owner must complete any merchant onboarding or financial credentials in the provider's secure UI. Do not create a guessed payment link or request secrets in chat.
2. Genuine business acceptance of exact offer/price/dates and reviewed ownership/coverage. Existing enquiries are email drafts; no received enquiry or buyer is assumed.
3. Decide and record final commercial terms. Build/test the selected payment confirmation integration or documented manual invoice reconciliation against real merchant evidence before adding the first paid config. No buyer-side URL or frontend payment flag can self-activate a placement.
4. First real paid delivery read-back, cancellation/expiry and actual report. Current fixtures are isolated tests only, never seed sponsors.

No further access is needed for current unpaid enquiry page or localSEO/coverage improvements. Billing, sponsor sales dashboard and genuine paid lifecycle acceptance remain OPEN. FB unpublished, no outreach/purchases/account expansion.

## Pre-release acceptance

Final233 regression tests, TypeScript and OpenNext build pass. Local finalActivityMountainHouse loads new provider/event with no visibleerror; /api/spotlight returns spotlight:null for empty config and newestMantecaHomeServices retains organicGarcia with0sponsoredcards. Earlier11SEOmetadata/redirectcases accepted. First attempted localGarcia lookup used A–Zfirst20 and timedout because record was beyond page1; actual organic results loaded, Newest lookup accepted, not a data-loss claim. No fixture paid ad/customer seeded in production. Native production acceptance remains pending.

## Production release acceptance

Native Cloudflare build c9763b76-e5f6-4090-802f-260aba306814 succeeded December 11 at 18:07:59 UTC (10:07:59 AM Pacific). Public build-info.json matches source 4dfcc0845aacf1c6af33721e0f4eab3e5d401fbe. Production checks accepted: four city landings remain indexable/self-canonical; Brentwood city, San Jose category and an outside-only Brentwood business are noindex/follow; checked Stockton provider PerFix remains indexable; Manteca Home Services self-canonical; both retired San Jose campaigns reach the Restaurants directory. Empty sponsorship API returns null; four-city Newest samples have no fabricated paid cards. Mountain House and all four Activity feeds loaded successfully in this sample. No claim that the intermittent Activity root cause is diagnosed, Google has recrawled, rankings improved or a sponsor paid.

## Sales handoff state after production acceptance

Deliverable is the deployed opt-in enquiry page, prepared order brief and inactive delivery controls. Prospect-facing copy must remain an enquiry until actual collection/refund terms and merchant readiness exist. Proposed price is not founder acceptance. No cold outreach, Facebook post or invented buyer may fill this gap.

For the first genuine inbound enquiry, the authorized operator can record the exact listing, requested city/category/service and dates privately; verify ownership and current explicit coverage; check SPOTLIGHTS for overlapping inventory; confirm the final terms before any invoice. No invoice may point to a guessed processor or payment address. Set paymentConfirmed only after actual authorized merchant evidence, then verify the labeled public placement, unchanged organic results and exact expiration. If any gate fails, leave configuration empty and do not promise a reservation. Gross receipts, refunds, fees and net receipts must be reconciled separately from site traffic. This is a fulfillment checklist, not evidence of a sale.

## December 11 afternoon — preflight before selling a window

Run `npm run sponsorship:check` before reserving or releasing a configuration; native `release:check` now includes it. It rejects invalid campaigns, duplicate IDs and overlapping future dates for the same exact city/category/service slot. End-exclusive adjacent periods are allowed. This is delivery inventory validation only: it cannot establish ownership, consent, final terms or payment. Empty current config returns zero, not sold or reserved inventory. All campaigns still require the established private order/payment/editorial evidence. No merchant integration or pricing activation added. Local tests and build pass; native production acceptance pending in this increment.

Afternoon final acceptance: native build5b9e5fc3 succeeded and exact public source451ebdfd7809bcb919fcbc31a6f4987aa595b61b verified. Enquiry remains live, purchase unavailable, zero actual campaigns; native release check includes inventory validation. Payment/merchant/terms gates remain OPEN.
