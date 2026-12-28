// What a business says about itself on its own website, stored beside the checked services as exact
// labels. Only add a label here when a page can state it outright; never infer one.
// Order is the order residents see: price, then getting in, then timing, then the rest.
const FACTS: Record<string, string> = {
  'free estimates': 'Free estimates',
  'free trial class': 'Free trial class',
  'walk-ins welcome': 'Walk-ins welcome',
  'accepting new patients': 'Accepting new patients',
  'accepts medi-cal': 'Accepts Medi-Cal',
  'accepts child care subsidies': 'Accepts child care subsidies',
  'small jobs': 'Takes small jobs',
  'same-day service': 'Same-day service',
  '24-hour emergency service': '24-hour emergency service',
  'emergency service': 'Emergency service',
  'weekend appointments': 'Weekend appointments',
  'insurance claims help': 'Helps with insurance claims',
  'financing': 'Financing offered',
  'senior discount': 'Senior discount',
  'military discount': 'Military discount',
  'sibling discount': 'Sibling discount',
}
const LANGUAGE = /^speaks ([A-Z][A-Za-z]+)$/

export function isGoodToKnow(tag: string) {
  return Object.hasOwn(FACTS, tag) || LANGUAGE.test(tag)
}

/** The checked services alone, without facts about how the business works. */
export function servicesOnly(tags: readonly string[]) {
  return tags.filter(tag => !isGoodToKnow(tag))
}

/** Lines to show, or nothing when the business's pages did not say. */
export function goodToKnow(tags: readonly string[] = []): string[] {
  const facts = Object.keys(FACTS).filter(tag => tags.includes(tag) && !(tag === 'emergency service' && tags.includes('24-hour emergency service')))
  const languages = [...new Set(tags.flatMap(tag => tag.match(LANGUAGE)?.[1] ?? []))].sort()
  return [...facts.map(tag => FACTS[tag]), ...(languages.length ? [`Speaks ${languages.join(', ')}`] : [])]
}
