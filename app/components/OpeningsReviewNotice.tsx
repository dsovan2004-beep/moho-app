import { openingsNeedingReview } from '@/lib/local-openings'
import { checkDate } from '@/lib/listing-evidence'

export default function OpeningsReviewNotice() {
  const places = openingsNeedingReview()
  if (!places.length) return null
  return <section aria-labelledby="openings-review-heading" className="mb-6 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-950">
    <h2 id="openings-review-heading" className="font-bold">Local places & openings: {places.length} {places.length === 1 ? 'place needs' : 'places need'} a source recheck</h2>
    <p className="mt-1">A place is hidden from the site a month after its last check, until it is checked again.</p>
    <ul className="mt-2 space-y-1">{places.map(place => <li key={place.id}>
      <a href={place.source} target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-4">{place.name}, {place.city}</a>{' '}
      {place.hidden ? `hidden since ${checkDate(place.due)}` : `will be hidden on ${checkDate(place.due)}`}
    </li>)}</ul>
  </section>
}
