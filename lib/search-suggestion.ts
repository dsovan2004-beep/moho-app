import { KNOWN_SEARCHES, splitCity, understandRequest, wholeText } from './local-request'
import { SERVICE_SEARCH_TERMS } from './services'

// Everyday searches beyond the checked services. A suggestion is offered only
// after a search finds nothing, and the resident chooses whether to use it.
const COMMON_SEARCHES = ['restaurant', 'pizza', 'coffee', 'breakfast', 'tacos', 'sushi', 'bakery', 'dentist', 'doctor',
  'pharmacy', 'chiropractor', 'optometry', 'veterinary', 'hair salon', 'nail salon', 'barber', 'massage', 'fitness', 'mechanic',
  'oil change', 'car wash', 'locksmith', 'preschool', 'tutoring', 'realtor', 'painting', 'flooring', 'roofing', 'cleaning',
  'grocery', 'water softener']
const VOCABULARY = [...new Set([...SERVICE_SEARCH_TERMS, ...COMMON_SEARCHES].map(term => term.toLowerCase()))]

const squash = (value: string) => value.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '')

// Optimal string alignment distance: insert, delete, replace or swap neighbors.
function distance(a: string, b: string) {
  const rows = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array<number>(b.length).fill(0)])
  for (let j = 1; j <= b.length; j++) rows[0][j] = j
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) {
    rows[i][j] = Math.min(rows[i - 1][j] + 1, rows[i][j - 1] + 1, rows[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1))
    if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) rows[i][j] = Math.min(rows[i][j], rows[i - 2][j - 2] + 1)
  }
  return rows[a.length][b.length]
}

export function searchSuggestion(query: string): string | null {
  const typed = squash(query)
  if (typed.length < 4 || typed.length > 40) return null
  const allowed = typed.length >= 8 ? 2 : 1
  let best: { term: string; score: number } | null = null
  for (const term of VOCABULARY) {
    if (term === query.trim().toLowerCase()) return null
    const target = squash(term)
    if (Math.abs(target.length - typed.length) > allowed) continue
    const score = distance(typed, target)
    if (score <= allowed && (!best || score < best.score)) best = { term, score }
  }
  return best?.term ?? null
}

const KNOWN = [...new Set([...VOCABULARY, ...KNOWN_SEARCHES])].filter(term => term.length >= 4)
const KNOWN_SET = new Set(KNOWN)

// Real words one letter away from a search we know.
const NOT_TYPOS = new Set(['wigs', 'bros'])

// Stricter than a suggestion, because nobody confirms it: the first letter has to match, and a
// short word may only be missing one letter ("piza", "baber").
function closest(typed: string): string | null {
  const word = squash(typed)
  if (word.length < 4 || word.length > 40 || NOT_TYPOS.has(word)) return null
  let best: { term: string; score: number } | null = null
  for (const term of KNOWN) {
    const target = squash(term)
    if (target[0] !== word[0] || (word.length <= 5 && target.length !== word.length + 1)) continue
    const allowed = word.length >= 7 ? 2 : 1
    if (Math.abs(target.length - word.length) > allowed) continue
    const score = distance(word, target)
    if (score <= allowed && (!best || score < best.score)) best = { term, score }
  }
  return best?.term ?? null
}

/** The search someone most likely meant to type, for when their own words find nothing anywhere. */
export function correctedSearch(query: string): string | null {
  const { city } = splitCity(query)
  const texts = [...new Set(wholeText(query))].filter(Boolean)
  if (texts.some(text => KNOWN_SET.has(text))) return null
  const inCity = (text: string) => city ? `${text} ${city}` : text
  for (const text of texts) {
    const term = closest(text)
    if (term) return inCity(term)
  }
  // "plumer for a leaky sink": one wrong word inside a request.
  const words = (texts[0] ?? '').split(' ')
  if (words.length < 2) return null
  const fixed = words.map(word => word.length >= 5 && !KNOWN_SET.has(word) ? closest(word) ?? word : word).join(' ')
  return fixed !== texts[0] && understandRequest(fixed) ? inCity(fixed) : null
}
