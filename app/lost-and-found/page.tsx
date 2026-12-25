import { CHIP_ROW, CHOSEN_CHIP } from '@/lib/chip-row'
import {petBoardMetadata,type PetBoardSearch} from '@/lib/pet-board-metadata'
import {MatchComparisonGuide} from '@/app/components/PetMatches'
import {PetProgressSummary} from '@/app/components/PetProgress'
import { PUBLIC_PET_COLUMNS } from '@/lib/supabase'
export const runtime = 'nodejs'

import { getSupabaseClient, type LostAndFound } from '@/lib/supabase'
import Link from 'next/link'
import { boardIsEmpty } from '@/lib/empty-boards'
import { isItemReport } from '@/lib/lost-items'
import { RELAUNCH_CITY_NAMES } from '@/lib/cities'

// ── Pet emoji map (matches index.html exactly) ───────────────────────────────
function getPetEmoji(pet: LostAndFound): string {
  const breed = (pet.breed ?? pet.pet_type ?? '').toLowerCase()
  const petKind = (pet.type ?? pet.pet_type ?? '').toLowerCase()
  const desc = (pet.coat_description ?? '').toLowerCase()

  if (breed.includes('poodle')) return '🐩'
  if (breed.includes('shepherd') || breed.includes('gsd')) return '🐕‍🦺'
  if (breed.includes('chihuahua') || breed.includes('french bulldog')) return '🐶'
  if (petKind === 'cat' || breed.includes('siamese') || breed.includes('shorthair') || breed.includes('longhair') || breed.includes('tabby')) {
    if (desc.includes('all black') || desc.includes('black ·') || breed.includes('black')) return '🐈‍⬛'
    return '🐈'
  }
  // all dogs default
  return '🐕'
}

// ── Status config ─────────────────────────────────────────────────────────────
const STATUS_CFG = {
  active: { photoBg: 'linear-gradient(135deg,#e2e8f0,#cbd5e1)', badgeBg:'#64748b', label:'STATUS UNCONFIRMED', filterLabel:'Unconfirmed', cardBorder:'border-gray-200' },
  lost: {
    photoBg: 'linear-gradient(135deg,#fee2e2,#fecaca)',
    badgeBg: '#dc2626',
    label: '🚨 LOST',
    filterLabel: '🚨 Lost',
    cardBorder: 'border-gray-200',
  },
  found: {
    photoBg: 'linear-gradient(135deg,#fef3c7,#fde68a)',
    badgeBg: '#d97706',
    label: '🔍 FOUND',
    filterLabel: '🔍 Found',
    cardBorder: 'border-gray-200',
  },
  reunited: {
    photoBg: 'linear-gradient(135deg,#dcfce7,#bbf7d0)',
    badgeBg: '#16a34a',
    label: '🎉 REUNITED',
    filterLabel: '🎉 Reunited',
    cardBorder: 'border-green-500',
  },
} as const

// ── City chip styles ──────────────────────────────────────────────────────────
const CITY_CHIP: Record<string, string> = {
  'Mountain House': 'bg-blue-50 text-blue-700',
  Tracy: 'bg-green-50 text-green-700',
  Lathrop: 'bg-purple-50 text-purple-700',
  Manteca: 'bg-orange-50 text-orange-700',
  Brentwood: 'bg-teal-50 text-teal-700',
}

const CITY_EMOJI: Record<string, string> = {
  'Mountain House': '🏘️',
  Tracy: '🌿',
  Lathrop: '🔮',
  Manteca: '🍊',
  Brentwood: '🌊',
}

// ── Data fetching ─────────────────────────────────────────────────────────────
async function getPets(city?: string, status?: string, includeOlder=false) {
  const supabase = getSupabaseClient()
  let req = supabase
    .from('lost_and_found')
    .select(PUBLIC_PET_COLUMNS)
    .in('city',[...RELAUNCH_CITY_NAMES])
    .order('status_confirmed_at', { ascending: false, nullsFirst: false })
    .order('created_at', { ascending: false })

  if (!includeOlder) {const since=new Date(Date.now()-30*24*60*60*1000).toISOString();req=req.or(`created_at.gte.${since},status_confirmed_at.gte.${since}`)}
  if (city && city !== 'All Cities') req = req.eq('city', city)
  if (status && status !== 'All') req = req.eq('status', status)

  const { data, error } = await req
  if (error) console.error(error)
  return ((data ?? []) as LostAndFound[]).filter(report => !isItemReport(report))
}

// ── Card component ────────────────────────────────────────────────────────────
function PetCard({ pet }: { pet: LostAndFound }) {
  const cfg = STATUS_CFG[pet.status as keyof typeof STATUS_CFG] ?? STATUS_CFG.active
  const emoji = getPetEmoji(pet)
  const chipClass = CITY_CHIP[pet.city] ?? 'bg-gray-100 text-gray-600'
  const isReunited = pet.status === 'reunited'

  return (
    <div
      className={`rounded-2xl overflow-hidden border-2 ${cfg.cardBorder} transition-all hover:-translate-y-0.5 hover:shadow-xl`}
      style={isReunited ? { background: 'linear-gradient(135deg,#f0fdf4,white)' } : { background: 'white' }}
    >
      {/* Photo area */}
      <div
        className="h-36 flex items-center justify-center relative overflow-hidden"
        style={{ background: cfg.photoBg }}
      >
        {pet.image_url ? (
          <img
            src={pet.image_url}
            alt={pet.pet_name || pet.title}
            className="w-full h-full object-cover"
          />
        ) : (
          <span className="text-5xl">{emoji}</span>
        )}
        <span
          className="absolute top-2.5 right-2.5 text-white text-[11px] font-bold px-2.5 py-1 rounded-full"
          style={{ backgroundColor: cfg.badgeBg }}
        >
          {cfg.label}
        </span>
      </div>

      <Link href={`/lost-and-found/${pet.id}`} className="block px-4 pt-4 font-semibold text-[#19352d] underline">View report & discussion →</Link>
      {/* Body */}
      <div className="p-4">
        {pet.pet_name && (
          <div className="text-lg font-extrabold text-gray-900 mb-0.5">{pet.pet_name}</div>
        )}
        {(pet.breed || pet.age || pet.gender) && (
          <div className="text-xs text-gray-500 mb-3">
            {[pet.breed, pet.gender, pet.age].filter(Boolean).join(' · ')}
          </div>
        )}
        {!pet.pet_name && (
          <div className="text-sm font-bold text-gray-900 mb-3">{pet.title}</div>
        )}

        {pet.location_detail && (
          <div className="flex items-center gap-1.5 text-xs text-gray-600 mb-1.5">
            <span>📍</span><span>{pet.location_detail}, {pet.city}</span>
          </div>
        )}
        <PetProgressSummary progress={pet.progress} status={pet.status} observedAt={pet.progress_observed_at} contactStage={pet.contact_stage} contactAt={pet.contact_updated_at} confirmedAt={pet.status_confirmed_at}/>
        <p className="text-xs text-slate-500 mb-2 mt-3">Reported: {pet.created_at && Number.isFinite(Date.parse(pet.created_at)) ? new Date(pet.created_at).toLocaleDateString('en-US',{year:'numeric',month:'short',day:'numeric',timeZone:'America/Los_Angeles'}) : 'date unavailable'}. {pet.status_confirmed_at ? `Reporter confirmed status ${new Date(pet.status_confirmed_at).toLocaleDateString('en-US',{dateStyle:'medium',timeZone:'America/Los_Angeles'})}; not independently checked.` : 'Current status needs confirmation.'}</p>
        {pet.source_url && /^https?:\/\//i.test(pet.source_url) && <a href={pet.source_url} target="_blank" rel="noopener noreferrer" className="block text-xs font-semibold text-blue-700 underline mb-2">Original report / contact link ↗</a>}
        {pet.last_seen && (
          <div className="flex items-center gap-1.5 text-xs text-gray-600 mb-1.5">
            <span>🕐</span><span>{pet.last_seen}</span>
          </div>
        )}
        {pet.coat_description && (
          <div className="flex items-center gap-1.5 text-xs text-gray-600 mb-1.5">
            <span>🎨</span><span>{pet.coat_description}</span>
          </div>
        )}
        {/* Reunited testimonial */}
        {isReunited && pet.description && (
          <div className="flex items-start gap-1.5 text-xs text-green-700 font-semibold mb-1.5">
            <span>💬</span><span>"{pet.description.replace(/🎉/g, '').trim()}"</span>
          </div>
        )}

        {/* City chip */}
        <span className={`inline-block text-[10px] font-semibold px-2 py-0.5 rounded-full mt-2 ${chipClass}`}>
          {CITY_EMOJI[pet.city]} {pet.city}
        </span>

        {/* Reunited banner */}
        {isReunited && (
          <div className="mt-3 rounded-xl bg-green-600 text-white text-center text-xs font-bold py-2.5">
            🎉 Home safe! Reunited
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="px-4 pb-4 flex items-center justify-between">
        {pet.reward ? (
          <span className="text-xs font-bold bg-amber-50 text-amber-700 px-2.5 py-1 rounded-full">
            💰 {pet.reward} Reward
          </span>
        ) : isReunited ? (
          <span className="text-xs font-semibold text-green-700">✓ Case closed — Happy ending!</span>
        ) : (
          <span className="text-xs text-gray-400">No reward listed</span>
        )}
        {pet.contact_phone && (
          <span className="text-xs font-semibold text-blue-600">📞 {pet.contact_phone}</span>
        )}
      </div>
    </div>
  )
}

export async function generateMetadata({searchParams}:{searchParams:Promise<PetBoardSearch>}) {
  const empty = await boardIsEmpty(getSupabaseClient(), 'pets')
  return { ...petBoardMetadata(await searchParams), ...(empty ? { robots: { index: false, follow: true } } : {}) }
}

// ── Page ─────────────────────────────────────────────────────────────────────
interface PageProps {
  searchParams: Promise<{ city?: string; status?: string; history?: string }>
}

const CITIES = ['All Cities', ...RELAUNCH_CITY_NAMES]
const STATUSES = [
  { key: 'All', label: 'All' },
  { key: 'lost', label: '🚨 Lost' },
  { key: 'found', label: '🔍 Found' },
  { key: 'reunited', label: '🎉 Reunited' },
]

export default async function LostAndFoundPage({ searchParams }: PageProps) {
  const params = await searchParams
  const city = (RELAUNCH_CITY_NAMES as readonly string[]).includes(params.city ?? '') ? params.city! : 'All Cities'
  const includeOlder=params.history==='1'
  const status = params.status ?? 'All'

  let allPets: LostAndFound[] = []
  let filteredPets: LostAndFound[] = []
  let failed = false
  try {
    ;[allPets, filteredPets] = await Promise.all([
      getPets(city,undefined,includeOlder),
      getPets(city, status,includeOlder),
    ])
  } catch (err) {
    console.error('LostAndFoundPage fetch failed:', err)
    failed = true
  }

  const lostCount = allPets.filter((p) => p.status === 'lost').length
  const foundCount = allPets.filter((p) => p.status === 'found').length
  const reunitedCount = allPets.filter((p) => p.status === 'reunited').length

  return (
    <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-8">

      {/* ── Header ── */}
      <div className="flex items-start justify-between gap-3 flex-wrap mb-1">
        <div>
          <h1 className="text-2xl font-extrabold text-gray-900">🐾 Lost &amp; Found Pets</h1>
          <p className="text-gray-500 text-sm mt-1">
            {includeOlder ? 'Report history; older reports may be out of date' : 'Reports added or reporter-confirmed in the last 30 days'} · Confirm the date and current status before sharing.
          </p>
        </div>
        <Link
          href={`/post-lost-found${city === 'All Cities' ? '' : `?${new URLSearchParams({city})}`}`}
          className="inline-flex min-h-11 items-center justify-center shrink-0 text-sm font-bold px-4 py-2 rounded-lg transition hover:opacity-90"
          style={{ backgroundColor: '#f59e0b', color: '#1e3a5f' }}
        >
          + Post Lost or Found Pet
        </Link>
      </div>
      <div className="mb-2 flex flex-wrap gap-x-5 text-sm font-semibold">
        <Link href="/my-pet-reports" className="inline-flex min-h-11 items-center underline underline-offset-4">Manage my reports</Link>
        <Link href="/share-pet-report" className="inline-flex min-h-11 items-center underline underline-offset-4">Share an existing report</Link>
        <Link href={`/lost-items${city === 'All Cities' ? '' : `?${new URLSearchParams({city})}`}`} className="inline-flex min-h-11 items-center underline underline-offset-4">Lost a wallet, phone or keys?</Link>
      </div>

      {/* ── Stats bar ── */}
      <div className="grid grid-cols-3 gap-2 sm:gap-4 mb-4 sm:mb-6">
        <div className="bg-white rounded-xl border border-gray-200 p-2 sm:p-4 text-center">
          <div className="text-xl sm:text-3xl font-extrabold text-red-600">{lostCount}</div>
          <div className="text-xs text-gray-600 sm:mt-1">Lost reports</div>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-2 sm:p-4 text-center">
          <div className="text-xl sm:text-3xl font-extrabold text-amber-600">{foundCount}</div>
          <div className="text-xs text-gray-600 sm:mt-1">Found reports</div>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-2 sm:p-4 text-center">
          <div className="text-xl sm:text-3xl font-extrabold text-green-600">{reunitedCount}</div>
          <div className="text-xs text-gray-600 sm:mt-1">Reunited reports</div>
        </div>
      </div>

      {/* ── Filters ── */}
      <div className={`${CHIP_ROW} items-center mb-2`}>
        {/* City label */}
        <span className="order-first sm:order-none text-xs font-bold text-gray-600 mr-1">City:</span>

        {CITIES.map((c) => {
          const isActive = city === c
          return (
            <Link
              key={c}
              href={`/lost-and-found?city=${encodeURIComponent(c)}&status=${encodeURIComponent(status)}${includeOlder ? '&history=1' : ''}`}
              className={`inline-flex min-h-11 items-center justify-center text-xs font-semibold px-3 py-1.5 rounded-full border transition-all ${
                isActive
                  ? CHOSEN_CHIP + ' bg-[#1e3a5f] text-white border-[#1e3a5f]'
                  : 'bg-white text-gray-600 border-gray-200 hover:border-blue-300 hover:text-blue-700'
              }`}
            >
              {c === 'All Cities' ? c : `${CITY_EMOJI[c]} ${c}`}
            </Link>
          )
        })}

      </div>
      <div className={`${CHIP_ROW} items-center mb-4 sm:mb-6`}>
        <span className="order-first sm:order-none text-xs font-bold text-gray-600 mr-1">Status:</span>

        {STATUSES.map(({ key, label }) => {
          const isActive = status === key
          const activeStyle =
            key === 'lost' ? 'bg-red-600 text-white border-red-600'
            : key === 'found' ? 'bg-amber-500 text-white border-amber-500'
            : key === 'reunited' ? 'bg-green-600 text-white border-green-600'
            : 'bg-gray-800 text-white border-gray-800'

          return (
            <Link
              key={key}
              href={`/lost-and-found?city=${encodeURIComponent(city)}&status=${encodeURIComponent(key)}${includeOlder ? '&history=1' : ''}`}
              className={`inline-flex min-h-11 items-center justify-center text-xs font-semibold px-3 py-1.5 rounded-full border transition-all ${
                isActive
                  ? `${CHOSEN_CHIP} ${activeStyle}`
                  : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300 hover:text-gray-800'
              }`}
            >
              {label}
            </Link>
          )
        })}
      </div>

      {/* ── Grid ── */}
      {filteredPets.length === 0 ? (
        <div className="text-center py-24 text-gray-400">
          <p className="text-5xl mb-4">🐾</p>
          <p className="font-semibold text-lg text-gray-600">{failed ? 'Pet reports couldn’t load' : allPets.length > 0 ? 'No reports match these filters' : `No current pet reports${city === 'All Cities' ? '' : ` in ${city}`}`}</p>
          <p className="text-sm mt-1">{failed ? 'Please refresh the page to try again.' : allPets.length > 0 ? 'Try a different status filter.' : 'Lost or found a pet? Post a free report with the button above.'}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filteredPets.map((pet) => (
            <PetCard key={pet.id} pet={pet} />
          ))}
        </div>
      )}
      {/* Reading help sits under the reports so the reports come first */}
      <div className="mt-6">
      <div className="bg-blue-50 border border-blue-100 p-4 rounded-xl mb-5 text-sm text-slate-700">Reports expire from public results after 30 days without confirmation. Expiry does not mean a pet was found. Reporters can renew from My pet reports. A report date does not confirm a pet is still missing. <Link className="font-semibold underline" href={`/lost-and-found?${new URLSearchParams({city,...(includeOlder ? {} : {history:'1'})})}`}>{includeOlder ? 'Show recent reports' : 'View older report history'}</Link></div>
      <details className="mb-6 rounded-xl border border-teal-200 bg-teal-50 px-4 py-1 open:pb-4"><summary className="min-h-11 cursor-pointer py-2.5 font-semibold text-teal-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">How to compare reports and check custody</summary><p className="mt-2 text-sm text-slate-700"><strong>Sighted</strong> means seen but not secured. <strong>Secured</strong> means the reporter says the animal is in someone’s care. Owner contact and an arranged return do not confirm a completed reunion. Check the observation time and latest reporter confirmation separately.</p><MatchComparisonGuide/></details>
      </div>
    </div>
  )
}
