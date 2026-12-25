import Link from 'next/link'
import { OPERATOR_CONTACT, POLICY_UPDATED } from '@/lib/site-policy'
export const runtime = 'nodejs'
export const metadata = { title: 'Terms & Community Rules | MoHoLocal', alternates: { canonical: 'https://www.moholocal.com/terms' } }
export default function TermsPage() {
  return <article className="max-w-3xl mx-auto px-4 py-10 text-slate-700 leading-relaxed">
    <p className="text-sm mb-3"><Link href="/" className="underline">Home</Link> / Terms</p>
    <h1 className="text-3xl font-bold text-[#19352d]">Terms & community rules</h1>
    <p className="mt-3 text-sm">Effective and last updated: {POLICY_UPDATED}</p>
    <p className="mt-6">These terms describe use of MoHoLocal’s directory and community features for Mountain House, Tracy, Lathrop and Manteca. Browsing and basic business listings are free. Please review them before creating an account or submitting content. Our <Link href="/privacy" className="underline">Privacy Policy</Link> explains information handling.</p>
    <h2 className="text-xl font-bold mt-8 mb-3">Directory information and business relationships</h2>
    <p>MoHoLocal helps residents discover and contact businesses. Listings, owner claims and website information checks have different meanings. A check confirms only the fields and source described on that listing; it is not an endorsement or a guarantee of quality, licensing, insurance, pricing, availability or safety. Confirm your exact job, address, credentials and terms directly with the business. Any purchase, hiring decision or service agreement is between you and that provider. MoHoLocal does not take bookings or payments for businesses.</p>
    <p className="mt-3">Many listings are prepared from public sources, such as a business’s own website, rather than sent in by the owner. Opening hours, services and cities served can change after we check them. A listing does not mean the business is a partner of MoHoLocal. Owners and residents can use Report this listing to ask for a correction.</p>
    <p className="mt-3">Links to other sites, including maps, directions and See reviews on Google, lead to services we do not control. Check that the name and address match the business you want. Paid placement is not currently sold. If that changes, it will be labeled as sponsored, and it will not buy a check, a review or a recommendation.</p>
    <p className="mt-3">A business with a public listing may show our “Listed on MoHoLocal” badge on its own website. The badge means only that the business is listed. Do not change its wording or use it to suggest an award, a rating or a recommendation, and take it down if the listing is removed.</p>
    <h2 className="text-xl font-bold mt-8 mb-3">Accounts, listings and ownership claims</h2>
    <p>Account and posting features are intended for adults. Use accurate account information, keep sign-in credentials private and do not impersonate another person or business. Submit business information and ownership evidence only when you have authority to do so. Requests remain subject to review; submission does not guarantee publication or ownership. Claims do not transfer business ownership or establish professional credentials.</p>
    <h2 className="text-xl font-bold mt-8 mb-3">Reviews</h2>
    <p>Reviews appear publicly with the name on your account as soon as you post them, and they count toward the rating shown on that listing.</p>
    <ul className="list-disc pl-6 space-y-2 mt-3">
      <li>Review only businesses you have actually dealt with, and describe your own experience honestly.</li>
      <li>Do not review your own business, your employer or a competitor, and do not post reviews in exchange for payment, discounts or gifts.</li>
      <li>Leave out private details about staff or other customers.</li>
    </ul>
    <p className="mt-3">Reviews are the opinions of the people who wrote them. We may remove reviews that break these rules. A critical review is not removed just because a business dislikes it.</p>
    <h2 className="text-xl font-bold mt-8 mb-3">Community posts and neighbor sales</h2>
    <p>Community posts are checked before they appear; replies appear right away. For-sale, free-item, job and garage-sale posts are arrangements between neighbors. MoHoLocal does not inspect items, screen people or handle payment, so use care when you meet or pay someone. Post only lawful items and offers.</p>
    <h2 className="text-xl font-bold mt-8 mb-3">Pet discussions and private messages</h2>
    <p>Use pet discussions for relevant sightings, questions and updates. A report’s date and recorded status may be out of date; confirm with its reporter before acting or resharing. Public pet reports expire after 30 days without confirmation. Expiry means the report needs updating; it does not mean a pet was found. Linked reporters can renew a report unless moderation has paused it. Private messages are for useful, relevant contact with another participant. They are visible to the conversation participants; reported message content can be reviewed by moderators. Do not assume a recipient’s display name or message proves their identity or authority.</p>
    <ul className="list-disc pl-6 space-y-2 mt-3">
      <li>No harassment, threats, scams, spam, impersonation or attempts to bypass another person’s block.</li>
      <li>Do not publish someone else’s private phone number, address, account details or sensitive information without permission.</li>
      <li>Post only content and images you have the right to share. Do not copy private group posts or member information without authorization.</li>
      <li>Do not send passwords, payment credentials or identity documents. Be cautious about unsolicited payments or demands relating to a missing pet or lost item.</li>
      <li>Do not treat this service as an emergency channel. Contact the appropriate local emergency or animal services directly when immediate help is needed.</li>
    </ul>
    <h2 className="text-xl font-bold mt-8 mb-3">Lost and found items</h2>
    <p>Report only items you lost or found yourself, and claim only what is yours. MoHoLocal does not hold items, check who owns them or arrange returns. Finders should ask for proof privately before handing anything over, and follow any law about turning in found property. Item reports leave the site after 30 days unless the person who posted them renews them.</p>
    <h2 className="text-xl font-bold mt-8 mb-3">Your content and moderation</h2>
    <p>You retain your rights in content you submit. You give MoHoLocal permission to store, display and process that content as needed to operate the feature you chose and moderate abuse. Public submissions may be edited for formatting, corrected, held for review or removed. Private messages are not republished as public content by that permission.</p>
    <p className="mt-3">Send photos and logos only if you own them or have permission from whoever does, and from people who can be recognized in them. By sending a photo for a listing or pet report, you allow MoHoLocal to show it there with its caption and credit. You can withdraw a business photo from its listing’s manage page, or a shared pet report from your shared reports. That stops us showing it, but does not recall copies others have saved.</p>
    <p className="mt-3">We may limit activity, hide content or restrict accounts that violate these rules or threaten service integrity. Reporting and blocking controls in pet discussions and private messages help manage unwanted contact. Reporting does not guarantee a particular outcome or immediate response. To close your account, remove something you posted, or raise a correction or moderation concern, write to <a className="underline break-all" href={`mailto:${OPERATOR_CONTACT}?subject=MoHoLocal%20support`}>{OPERATOR_CONTACT}</a>.</p>
    <h2 className="text-xl font-bold mt-8 mb-3">Availability, changes and questions</h2>
    <p>Information may be incomplete, inaccurate or unavailable, and features may change. We do not guarantee continuous availability, a provider response, a pet’s or item’s recovery or the accuracy of another user’s content. These statements do not remove rights that applicable law gives you. Updates to these terms will appear here with a revised effective date.</p>
    <p className="mt-8 border-t pt-5">Contact the MoHoLocal team at <a className="underline break-all" href={`mailto:${OPERATOR_CONTACT}?subject=MoHoLocal%20terms`}>{OPERATOR_CONTACT}</a>, or return to the <Link className="underline" href="/directory">directory</Link>.</p>
  </article>
}
