'use client'

import Link from 'next/link'

export default function PageError({ reset }: { error: Error; reset: () => void }) {
  return <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
    <h1 className="text-3xl font-bold text-[#19352d]">This page didn’t load</h1>
    <p className="mt-3 leading-relaxed text-slate-700">Something went wrong on our side. Please try again in a moment.</p>
    <div className="mt-6 flex flex-wrap gap-3">
      <button onClick={reset} className="min-h-11 rounded-xl bg-[#19352d] px-6 py-3 font-semibold text-white hover:bg-[#294b40]">Try again</button>
      <Link href="/directory" className="inline-flex min-h-11 items-center rounded-xl border border-[#19352d] px-6 py-3 font-semibold text-[#19352d]">Browse the directory</Link>
    </div>
  </div>
}
