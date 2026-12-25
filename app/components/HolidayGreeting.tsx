import { CITY_PHOTOS } from '@/lib/city-photos'

export default function HolidayGreeting({ city }: { city: string }) {
  // The hills photo belongs to Mountain House only; other cities get a plain background.
  const photo = city === 'Mountain House' ? CITY_PHOTOS['Mountain House'] : null
  return <aside aria-label="Holiday greeting" className="relative isolate overflow-hidden rounded-2xl bg-[#183f3b] text-white mb-5 sm:mb-10">
    {photo && <div className="sm:hidden" aria-hidden="true">
      <img src={`/images/cities/${photo.file}-800.webp`} width={800} height={661} alt="" className="absolute inset-0 -z-10 h-full w-full object-cover object-[30%_88%]" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
    </div>}
    <div className={`px-5 py-4 sm:px-7 sm:py-5 sm:flex sm:items-baseline sm:gap-4 ${photo ? 'pt-28 sm:pt-5' : ''}`}>
      <p className="text-xl sm:text-2xl font-extrabold"><span aria-hidden="true">✨ </span>Happy Holidays, {city}!</p>
      <p className="mt-1 sm:mt-0 text-sm sm:text-base text-white/90">Wishing you and your neighbors a warm season and a happy new year.</p>
    </div>
  </aside>
}
