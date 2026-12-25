import { Suspense } from 'react'
import Link from 'next/link'
import LostItemForm from '@/app/components/LostItemForm'
export const runtime = 'nodejs'
export const metadata = { title: 'Report a Lost or Found Item | MoHoLocal', robots: { index: false, follow: true } }
export default function PostLostItem() {
  return <div className="mx-auto max-w-2xl px-4 py-8">
    <Link href="/lost-items" className="inline-flex min-h-11 items-center text-sm underline">← Lost and found items</Link>
    <h1 className="mb-6 mt-2 text-3xl font-extrabold text-[#18324f]">Report a lost or found item</h1>
    <Suspense><LostItemForm /></Suspense>
    <p className="mt-6 text-slate-700">Is it a pet? <Link href="/post-lost-found" className="font-semibold underline">Use the pet form</Link>.</p>
  </div>
}
