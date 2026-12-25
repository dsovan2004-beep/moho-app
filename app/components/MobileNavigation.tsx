import React from 'react'
import Link from 'next/link'

export function MobileNavigation({city,signedIn,messageBadge}:{city:string;signedIn:boolean;messageBadge?:React.ReactNode}) {
  const query=new URLSearchParams({city}).toString()
  const items=[
    {href:`/directory?${query}`,label:'Find help'},
    {href:`/discover?${query}`,label:'Explore'},
    {href:`/events?${query}`,label:'Events'},
    {href:`/lost-and-found?${query}`,label:'Pets'},
    {href:`/community?${query}`,label:'Community'},
    {href:signedIn?'/messages':'/login',label:signedIn?'Messages':'Sign in'},
  ]
  // Always one row: with very large text it slides sideways instead of wrapping over the page.
  return <div className="xl:hidden flex justify-between overflow-x-auto border-t border-white/15 px-1 sm:px-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" aria-label="Mobile navigation">
    {items.map(item=><Link key={item.label} href={item.href} className="relative shrink-0 min-h-11 min-w-10 flex items-center justify-center whitespace-nowrap rounded-md px-0.5 min-[350px]:px-1 min-[375px]:px-1.5 py-2 text-center text-[11px] min-[350px]:text-xs leading-4 font-semibold text-white hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-amber-300"><span>{item.label}</span>{item.href==='/messages'&&<span className="absolute right-0 top-0 leading-none">{messageBadge}</span>}</Link>)}
  </div>
}
