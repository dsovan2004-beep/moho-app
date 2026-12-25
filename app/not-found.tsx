import Link from 'next/link'

export const metadata = { title: 'Page not found | MoHoLocal', robots: { index: false, follow: true } }

export default function NotFound() {
  const link = 'inline-flex min-h-11 items-center justify-center rounded-xl px-5 py-3 font-semibold'
  return <div className="mx-auto max-w-xl px-4 py-16 text-center">
    <h1 className="text-3xl font-bold text-[#19352d]">We couldn’t find that page.</h1>
    <p className="mt-3 text-slate-600">The link may be old, or the listing may no longer be published.</p>
    <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
      <Link href="/directory" className={`${link} bg-[#19352d] text-white`}>Find local help</Link>
      <Link href="/" className={`${link} border border-slate-400 text-[#18324f]`}>Go to the homepage</Link>
    </div>
  </div>
}
