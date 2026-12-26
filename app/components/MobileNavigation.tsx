'use client'
import React, {useState} from 'react'
import Link from 'next/link'
import {phoneMoreLinks} from '@/lib/navigation'

const ITEM='relative shrink-0 min-h-11 min-w-10 flex items-center justify-center whitespace-nowrap rounded-md px-0.5 min-[372px]:px-1 min-[420px]:px-1.5 py-2 text-center text-[11px] min-[350px]:text-xs leading-4 font-semibold text-white hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-amber-300'

export function MobileNavigation({city,signedIn,messageBadge}:{city:string;signedIn:boolean;messageBadge?:React.ReactNode}) {
  const [moreOpen,setMoreOpen]=useState(false)
  const query=new URLSearchParams({city}).toString()
  const items=[
    {href:`/directory?${query}`,label:'Find help'},
    {href:`/discover?${query}`,label:'Explore'},
    {href:`/events?${query}`,label:'Events'},
    {href:`/lost-and-found?${query}`,label:'Pets'},
    {href:signedIn?'/messages':'/login',label:signedIn?'Inbox':'Sign in'},
  ]
  const close=()=>setMoreOpen(false)
  // Always one row: with very large text it slides sideways instead of wrapping over the page. "More" stays in view.
  return <nav className="xl:hidden border-t border-white/15" aria-label="Mobile navigation" onKeyDown={event=>{if(event.key==='Escape')close()}}>
    <div className="flex px-1 sm:px-6">
      <div className="flex min-w-0 flex-1 justify-between pr-1.5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {items.map(item=><Link key={item.label} href={item.href} onClick={close} className={ITEM}><span>{item.label}</span>{item.href==='/messages'&&<span className="absolute right-0 top-0 leading-none">{messageBadge}</span>}</Link>)}
      </div>
      <button type="button" aria-expanded={moreOpen} aria-controls="mobile-more" onClick={()=>setMoreOpen(open=>!open)} className={ITEM}>More</button>
    </div>
    {moreOpen&&<div id="mobile-more" className="grid grid-cols-2 gap-1 border-t border-white/15 px-2 py-2 sm:px-6">
      {phoneMoreLinks(city).map(item=><Link key={item.label} href={item.href} onClick={close} className="flex min-h-11 items-center gap-1.5 rounded-md px-1.5 text-[0.8125rem] leading-tight font-semibold sm:gap-2 sm:px-3 sm:text-sm text-white hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-amber-300"><span aria-hidden="true">{item.emoji}</span>{item.label}</Link>)}
    </div>}
  </nav>
}
