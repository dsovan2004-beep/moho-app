import type { Metadata } from 'next'
import Link from 'next/link'
import { OPERATOR_CONTACT } from '@/lib/site-policy'

export const metadata: Metadata = {
  title: 'For local businesses | MoHoLocal',
  description: 'List your business, request ownership review and enquire about local sponsorship in Mountain House, Tracy, Lathrop and Manteca.',
  alternates: { canonical: 'https://www.moholocal.com/for-business' },
}

const sponsorshipEmail = `mailto:${OPERATOR_CONTACT}?${new URLSearchParams({
  subject: 'MoHoLocal sponsorship enquiry',
  body: 'I am interested in discussing a MoHoLocal sponsorship.\n\nBusiness name and website:\nCity or cities actually served:\nServices offered:\nWhat would make a sponsorship useful to my business:\n\nPlease reply to this email about my enquiry. I understand this is an enquiry, not a purchase or placement reservation.',
}).toString()}`

export default function ForBusinessPage() {
  return <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
    <header className="rounded-3xl bg-[#f1eee5] p-6 sm:p-10">
      <p className="text-xs font-bold uppercase tracking-widest text-emerald-800">For local businesses</p>
      <h1 className="mt-3 max-w-3xl text-3xl font-extrabold tracking-tight text-[#18324f] sm:text-5xl">Help neighbors find what you do.</h1>
      <p className="mt-5 max-w-2xl leading-relaxed text-slate-700">Connect your business with residents looking for local help in Mountain House, Tracy, Lathrop and Manteca. Start with clear services, accurate contacts and the cities you actually serve.</p>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <Link href="/submit-business" className="inline-flex min-h-12 items-center justify-center rounded-xl bg-[#19352d] px-5 py-3 font-semibold text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">Submit a free listing</Link>
        <Link href="/directory" className="inline-flex min-h-12 items-center justify-center rounded-xl border border-slate-400 px-5 py-3 font-semibold text-[#18324f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">Find and claim your listing</Link>
      </div>
    </header>

    <section aria-labelledby="business-basics" className="mt-9">
      <h2 id="business-basics" className="text-2xl font-bold text-[#18324f]">Get the essentials right</h2>
      <div className="mt-5 grid gap-5 md:grid-cols-3">
        <article className="rounded-2xl border border-slate-200 bg-white p-6">
          <p className="text-sm font-semibold text-emerald-800">01 · Add</p>
          <h3 className="mt-2 text-xl font-bold text-[#18324f]">A useful, free listing</h3>
          <p className="mt-3 leading-relaxed text-slate-600">Describe your exact services, public contact details and service area. Submissions are reviewed before publication; submitting does not guarantee approval.</p>
        </article>
        <article className="rounded-2xl border border-slate-200 bg-white p-6">
          <p className="text-sm font-semibold text-emerald-800">02 · Claim</p>
          <h3 className="mt-2 text-xl font-bold text-[#18324f]">Request ownership review</h3>
          <p className="mt-3 leading-relaxed text-slate-600">Find your existing listing and choose Claim This Business. Ownership is assigned after review. After that, sign in to add photos and see your listing’s views and taps. An owner claim and a website information check have different meanings.</p>
        </article>
        <article className="rounded-2xl border border-slate-200 bg-white p-6">
          <p className="text-sm font-semibold text-emerald-800">03 · Keep current</p>
          <h3 className="mt-2 text-xl font-bold text-[#18324f]">Make changes easy to find</h3>
          <p className="mt-3 leading-relaxed text-slate-600">Use Report this listing on the business page for outdated contacts, services or locations. Corrections go through review. Track submissions, claims and corrections in your requests.</p>
          <Link href="/my-requests" className="mt-4 inline-flex min-h-11 items-center font-semibold text-[#19352d] underline underline-offset-4">View my requests →</Link>
        </article>
      </div>
    </section>

    <section aria-labelledby="business-badge" className="mt-9 rounded-2xl border border-slate-200 bg-white p-6">
      <h2 id="business-badge" className="text-2xl font-bold text-[#18324f]">Already listed? Show it on your website</h2>
      <p className="mt-3 max-w-3xl leading-relaxed text-slate-600">Add a free “Listed on MoHoLocal” badge that links to your page here. Open your listing and choose Get a badge for your website. No account is needed, and the badge does not track your visitors.</p>
      <Link href="/directory" className="mt-3 inline-flex min-h-11 items-center font-semibold text-[#19352d] underline underline-offset-4">Find your listing →</Link>
    </section>

    <section aria-labelledby="business-sponsorship" className="mt-9 rounded-3xl border border-emerald-200 bg-emerald-50 p-6 sm:p-8">
      <p className="text-xs font-bold uppercase tracking-widest text-emerald-800">Sponsorship enquiries</p>
      <h2 id="business-sponsorship" className="mt-3 text-2xl font-bold text-[#18324f]">Interested in supporting the local directory?</h2>
      <p className="mt-4 max-w-3xl leading-relaxed text-slate-700">We’re exploring clearly labeled business spotlights for a relevant city and service. Tell us what you offer, where you work and what would make sponsorship useful to you. Placement details and pricing are not available to purchase yet.</p>
      <p className="mt-3 max-w-3xl leading-relaxed text-slate-700">Basic listings stay free. Sponsorship will not purchase verification, reviews or a recommendation. We do not guarantee traffic, inquiries or bookings.</p>
      <a href={sponsorshipEmail} className="mt-5 inline-flex min-h-12 items-center justify-center rounded-xl bg-[#19352d] px-5 py-3 font-semibold text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">Email a sponsorship enquiry</a>
      <p className="mt-3 text-sm leading-relaxed text-slate-600">Opens an email draft. Send it from your email app if you want to enquire; nothing is sent or registered automatically. No purchase or placement reservation is made.</p>
      <p className="mt-2 break-words text-sm text-slate-600">No email app? Write to <a href={`mailto:${OPERATOR_CONTACT}`} className="font-semibold underline underline-offset-4">{OPERATOR_CONTACT}</a>. Do not include payment details, passwords or identity documents.</p>
    </section>
    <p className="mt-6 text-sm leading-relaxed text-slate-600">Read our <Link href="/privacy" className="underline">Privacy Policy</Link> and <Link href="/terms" className="underline">Terms</Link>. A listing check covers only the information and source stated on that listing; it is not a quality or availability guarantee.</p>
  </div>
}
