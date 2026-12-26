import React from 'react'
import Link from 'next/link'
import { cityHelpLink, communityLinks } from '@/lib/navigation'

const NOTES: Record<string, string> = {
  'City Services': 'Water bill, trash days, report a problem',
  'School & Kids': 'Sign-up, rides, child care and sports',
  'Free Help': 'Food, clothes and school supplies',
  'Lost & Found Pets': 'See reports or post one for free',
  'Lost & Found Items': 'Wallets, keys and stray packages',
  'New Resident Guide': 'Utilities, schools and first steps',
}

// The one way into everything that is not a business. Names match the menu.
export default function EverydayLinks({ city }: { city: string }) {
  const links = [cityHelpLink(city), ...communityLinks(city)].filter(link => link && NOTES[link.label])
    .sort((a, b) => Object.keys(NOTES).indexOf(a!.label) - Object.keys(NOTES).indexOf(b!.label))
  return <section aria-labelledby="everyday-heading">
    <h2 id="everyday-heading" className="text-2xl font-bold text-[#18324f] sm:text-3xl">More help in {city}</h2>
    <div className="mt-4 grid gap-2 sm:grid-cols-2 sm:gap-3 lg:grid-cols-3">{links.map(link => <Link key={link!.label} href={link!.href}
      className="flex min-w-0 items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 transition hover:border-[#1e3a5f] hover:shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-700">
      <span aria-hidden="true" className="text-2xl">{link!.emoji}</span>
      <span className="min-w-0"><span className="block font-bold text-[#18324f]">{link!.label}</span><span className="block text-sm leading-snug text-slate-600">{NOTES[link!.label]}</span></span>
    </Link>)}</div>
  </section>
}
