'use client'

import { useState } from 'react'
import Link from 'next/link'
import { SERVICE_CHOICES } from '@/lib/services'
import { SERVICE_PAGES, inServiceFilter, serviceDirectoryHref, servicePagePath } from '@/lib/service-pages'

// Shown on wide screens while the full list is folded, so results stay near the top.
const POPULAR = ['house-cleaning', 'handyman', 'landscaping', 'plumbing', 'heating-air-conditioning', 'babysitting', 'pet-sitting', 'moving']

export default function DirectoryServices({city, selected}: {city: string; selected?: string}) {
  const [expanded, setExpanded] = useState(false)
  // Phones open one group at a time, so every group is in reach without a long scroll.
  const [openGroup, setOpenGroup] = useState<string | null>(null)
  const active = SERVICE_CHOICES.find(item => item.key === selected)
  const serviceLink = (item: typeof SERVICE_CHOICES[number]) => <Link key={item.key} aria-current={selected === item.key ? 'page' : undefined} onClick={() => setExpanded(false)} className={`inline-flex min-h-11 items-center px-3 py-2 rounded-xl text-sm border focus-visible:ring-2 focus-visible:ring-[#19352d] ${selected === item.key ? 'bg-[#19352d] text-white border-[#19352d]' : 'border-slate-200 bg-white text-slate-700 hover:border-[#19352d]'}`} href={`/directory?${new URLSearchParams({city,category:item.category,service:item.key})}`}>{item.label}</Link>
  // Everyday needs outside the checked filter open their own city page, or a search across all four cities.
  const everydayLink = (item: typeof SERVICE_PAGES[number]) => <Link key={item.key} href={servicePagePath(city, item.key) ?? serviceDirectoryHref(item, city)} className="inline-flex min-h-11 items-center px-3 py-2 rounded-xl text-sm border border-slate-200 bg-white text-slate-700 hover:border-[#19352d] focus-visible:ring-2 focus-visible:ring-[#19352d]">{item.label}</Link>
  return <section className={`min-w-0 lg:rounded-2xl lg:border lg:border-slate-200 lg:bg-white lg:p-5 ${expanded ? 'col-span-2 rounded-2xl border border-slate-200 bg-white p-4' : ''}`} aria-labelledby="service-shortcuts-heading">
    <div className="flex flex-wrap items-center justify-between gap-2">
      <h2 id="service-shortcuts-heading" className={`text-lg font-bold text-[#19352d] ${expanded ? '' : 'sr-only lg:not-sr-only'}`}>Find a service</h2>
      <button type="button" aria-expanded={expanded} aria-controls="directory-service-options" onClick={() => setExpanded(value => !value)} className={`inline-flex min-h-11 items-center justify-between gap-2 whitespace-nowrap rounded-xl border px-3 bg-white lg:w-auto lg:border-[#19352d] ${expanded ? 'border-[#19352d]' : 'w-full border-slate-200'} py-2 text-sm font-semibold text-[#19352d] focus-visible:ring-2 focus-visible:ring-[#19352d]`}>
        {expanded ? 'Hide services' : active ? 'Change service' : 'All services'} <span aria-hidden="true">{expanded ? '−' : '+'}</span>
      </button>
    </div>
    {!expanded && <div className="mt-3 hidden flex-wrap gap-2 lg:flex">{SERVICE_CHOICES.filter(item => POPULAR.includes(item.key) || item.key === selected).map(serviceLink)}</div>}
    <p className={`${expanded ? 'block' : 'hidden'} mt-1 text-sm text-slate-600`}>Choose a service to see who to contact for your city.</p>
    <div id="directory-service-options" className={`${expanded ? 'grid' : 'hidden'} lg:grid-cols-2 gap-3 mt-4`}>
      {([['Home Services','Home & yard','Cleaning, repairs & outdoor help'],['Pet Services','Pet care','Sitting, vets, grooming & training'],['Automotive','Car care','Repairs, smog checks, towing & rides'],['Education','Children & learning','Babysitters, daycare, tutors & driving schools'],['Health & Wellness','Health & care','Dentists, eye doctors, counseling & senior care'],['Beauty & Spa','Hair & beauty','Haircuts, barbers, nails & facials'],['Restaurants','Food for events','Caterers and bakeries'],['Retail','Professionals & parties','Lawyers, insurance, taxes & party rentals']] as const).map(([group, label, description]) => <div key={group} className={`min-w-0 rounded-xl border border-slate-200 bg-[#f7f8f5] p-3 sm:p-4 ${group === 'Home Services' ? 'lg:row-span-2' : ''}`}>
        <button type="button" aria-expanded={openGroup === group} onClick={() => setOpenGroup(value => value === group ? null : group)} className="flex min-h-11 w-full items-center justify-between gap-3 rounded-md text-left focus-visible:ring-2 focus-visible:ring-[#19352d] lg:hidden">
          <span className="min-w-0"><span className="block font-bold text-[#19352d]">{label}</span><span className="block text-xs text-slate-600">{description}</span></span>
          <span aria-hidden="true" className="font-semibold text-[#19352d]">{openGroup === group ? '−' : '+'}</span>
        </button>
        <h3 className="hidden font-bold text-[#19352d] lg:block">{label}</h3>
        <p className="mt-1 hidden text-xs text-slate-600 lg:block">{description}</p>
        <div className={`mt-3 flex-wrap gap-2 lg:flex ${openGroup === group ? 'flex' : 'hidden'}`}>{SERVICE_CHOICES.filter(item => item.category === group).map(serviceLink)}{SERVICE_PAGES.filter(item => item.category === group && !inServiceFilter(item)).map(everydayLink)}</div>
      </div>)}
    </div>
  </section>
}
