import Link from 'next/link'
import type { SearchHelp as Help } from '@/lib/search-help'

// Points a search that is not about a business to the page that answers it.
export default function SearchHelp({ help }: { help: Help }) {
  return <aside data-search-help aria-label="Help for this search" className="mb-4 rounded-2xl border border-[#dce5d5] bg-[#f0f4ec] p-4 sm:p-5">
    <h2 className="text-lg font-bold text-[#19352d]">{help.title}</h2>
    <p className="mt-1 text-sm leading-6 text-slate-700">{help.text}</p>
    <Link href={help.href} className="mt-3 inline-flex min-h-11 items-center justify-center rounded-xl bg-[#19352d] px-4 py-3 text-sm font-semibold text-white focus-visible:ring-2 focus-visible:ring-[#19352d] focus-visible:ring-offset-2">{help.action} →</Link>
  </aside>
}
