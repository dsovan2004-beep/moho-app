import Link from 'next/link'
import { CITY_PHOTOS, type PhotoCity } from '@/lib/city-photos'

export default function HolidayGreeting({ city }: { city: string }) {
  const photo = CITY_PHOTOS[city as PhotoCity]
  return <aside aria-label="Holiday greeting" className="relative isolate overflow-hidden rounded-2xl bg-[#183f3b] text-white order-last mt-6 sm:order-none sm:mt-0 sm:mb-10">
    {photo && <div className="sm:hidden" aria-hidden="true">
      <img src={`/images/cities/${photo.file}-800.webp`} alt="" style={{ objectPosition: photo.focus }} className="absolute inset-0 -z-10 h-full w-full object-cover" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
    </div>}
    <div className={`px-5 py-4 sm:px-7 sm:py-5 sm:flex sm:items-baseline sm:gap-4 ${photo ? 'pt-24 sm:pt-5' : ''}`}>
      <p className="text-xl sm:text-2xl font-extrabold"><span aria-hidden="true">✨ </span>Happy Holidays, {city}!</p>
      <p className="mt-1 sm:mt-0 text-sm sm:text-base text-white/90">Wishing you and your neighbors a warm season and a happy new year.</p>
      {photo && <Link href="/photo-credits" className="sm:hidden mt-1 -mb-2 inline-flex min-h-11 items-center text-[11px] text-white/90 underline underline-offset-2">Photo: {photo.author} · {photo.license}</Link>}
    </div>
  </aside>
}
