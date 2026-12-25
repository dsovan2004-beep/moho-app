export const LOCAL_OPENINGS = [
  { id:'mh-wingstop', city:'Mountain House', name:'Wingstop', status:'Open', description:'The Mountain House location is listed at 18047 Grant Line Road, Unit A. Check the official store page for current carryout and delivery hours.', source:'https://locations.wingstop.com/ca/mountain-house/wingstop-3218-mountain-house-ca-95391', sourceLabel:'Official store details', checkedAt:'2026-12-24' },
  { id:'mh-dominos', city:'Mountain House', name:'Domino’s Pizza', status:'Open', description:'The Mountain House store is listed at 18095 W Grant Line Road. See the official location page for ordering, hours and delivery-area details.', source:'https://pizza.dominos.com/california/mountain-house/18095-w-grant-line-rd', sourceLabel:'Official store details', checkedAt:'2026-12-24' },
  // ARCO stays hidden: its source could not be reopened on 2026-12-24, so checkedAt is unchanged.
  { id:'mh-arco', city:'Mountain House', name:'ARCO Gas & Convenience Store', status:'2026 opening', description:'The City’s February development update reports that the Mustang Square gas and convenience store opened in late January 2026. See the City report for the development update.', source:'https://pub-mountainhouse.escribemeetings.com/FileStream.ashx?DocumentId=1293', sourceLabel:'City development report', checkedAt:'2026-11-06' },
  { id:'tracy-sprouts', city:'Tracy', name:'Sprouts Farmers Market', status:'Open', description:'Sprouts announced its September 4, 2026 opening at 2106 Ellis Town Drive. Visit the store page for current hours and shopping details.', source:'https://www.sprouts.com/store/ca/tracy-ellis/ellis-town-dr/', sourceLabel:'Official store page', checkedAt:'2026-12-24', details:'https://www.sprouts.com/press-release/sprouts-farmers-market-opens-new-store-in-tracy-california/', detailsLabel:'Official opening announcement' },
  { id:'lathrop-sams', city:'Lathrop', name:'Sam’s Club', status:'Open', description:'The membership warehouse is open at 16150 Golden Valley Parkway. The City announced a September 24, 2026 opening. Check the club’s current hours and membership details before visiting.', source:'https://www.samsclub.com/club/7684-lathrop-ca', sourceLabel:'Official club details', checkedAt:'2026-12-24', details:'https://nextdoor.com/agency-post/ca/lathrop/city-of-lathrop/big-news-lathrop-509894369/', detailsLabel:'City opening announcement' },
  { id:'manteca-jersey-mikes', city:'Manteca', name:'Jersey Mike’s Subs', status:'Open', description:'The Airport Way location lists pickup and current hours at 1445 S Airport Way, Suite 105. Check the store page for holiday hours.', source:'https://www.jerseymikes.com/20449/manteca-ca', sourceLabel:'Official store details', checkedAt:'2026-12-24' },
  { id:'lathrop-cold-stone', city:'Lathrop', name:'Cold Stone Creamery', status:'Open', description:'The official Lathrop store page lists dine-in, pickup and ordering at 16722 Golden Valley Parkway, Pad C. Check current store hours before visiting.', source:'https://www.coldstonecreamery.com/stores/ice-cream-near-lathrop/23929', sourceLabel:'Official store details', checkedAt:'2026-12-24' },
] as const

// These are dated editorial updates, not live opening-hours or future-event claims.
// Each place leaves the feature on its own once its monthly review window ends, so one
// unchecked place never hides the rest. Update checkedAt only after a real source recheck.
const DAY = 86_400_000
const REVIEW_DAYS = 31
const WARNING_DAYS = 7

function reviewDue(checkedAt: string) {
  return Date.parse(`${checkedAt}T08:00:00Z`) + REVIEW_DAYS * DAY // Pacific midnight, standard time
}

export function localOpeningsFor(city: string, now = Date.now()) {
  if (!Number.isFinite(now)) return []
  return LOCAL_OPENINGS.filter(item => item.city === city && now < reviewDue(item.checkedAt))
}

// Places for the Administration notice: already hidden, or hiding within a week.
export function openingsNeedingReview(now = Date.now()) {
  return LOCAL_OPENINGS.filter(item => now >= reviewDue(item.checkedAt) - WARNING_DAYS * DAY)
    .map(item => ({ id: item.id, name: item.name, city: item.city, source: item.source, due: new Date(reviewDue(item.checkedAt)).toISOString(), hidden: now >= reviewDue(item.checkedAt) }))
}
