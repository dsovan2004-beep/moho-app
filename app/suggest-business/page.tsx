import type { Metadata } from 'next'
import Link from 'next/link'
import SuggestBusinessForm from '@/app/components/SuggestBusinessForm'
export const runtime = 'nodejs'
export const metadata: Metadata = {
  title: 'Suggest a Local Business | MoHoLocal',
  description: 'Know a good local business we are missing? Tell us its name and city. No sign-up needed.',
  alternates: { canonical: 'https://www.moholocal.com/suggest-business' },
}
export default async function SuggestBusiness({ searchParams }: { searchParams: Promise<{ city?: string | string[] }> }) {
  const { city } = await searchParams
  return <div className="mx-auto max-w-2xl px-4 py-6 sm:py-12">
    <h1 className="text-2xl font-bold text-[#19352d] sm:text-3xl">Who are we missing?</h1>
    <p className="mt-2 text-slate-700">Tell us about a local business your neighbors should be able to find. We check each one before adding it.</p>
    <div className="mt-5 rounded-2xl border border-slate-200 bg-white p-5"><SuggestBusinessForm city={typeof city === 'string' ? city : undefined} /></div>
    <Link href="/directory" className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-[#19352d] underline underline-offset-4">Back to the directory</Link>
  </div>
}
