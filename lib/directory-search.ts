// Search grammar stays allowlisted; normalize typography without changing names in storage.
export function normalizeSearchApostrophes(value: string) {
  return value.replace(/[‘’ʼ＇]/gu, "'")
}

export function directoryTextSearch(query: string) {
  const term = normalizeSearchApostrophes(query)
    .replace(/[^\p{L}\p{N}\s'-]/gu, ' ')
    .replace(/\s+/g, ' ').trim().slice(0, 100)
  const variants = term.includes("'") ? [term, term.replace(/'/g, '’')] : [term]
  const fields = ['name', 'description', 'category', 'city', 'address']
  return {
    term,
    filter: term ? variants.flatMap(value => fields.map(field => `${field}.ilike.%${value}%`)).join(',') : '',
  }
}

// Words that say nothing about the job itself.
const SEARCH_FILLER = new Set('a an and any area at by for good in local me my near nearby need of on or person place service services someone that the to who with best cheap affordable honest reliable trusted recommend anyone know'.split(' '))

const singular = (word: string) => word.length > 4 && /[^s]s$/.test(word) ? word.slice(0, -1) : word

// Residents rarely type a listing's exact phrase ("kids haircut" for "haircuts and kids cuts").
// Returns the meaningful words, or none when a word is too short to match safely ("car" also hits "care").
export function searchWords(query: string): string[] {
  const words = directoryTextSearch(query).term.toLowerCase().replace(/\bmountain house\b/g, 'mountain').split(' ')
    .filter(word => word && !SEARCH_FILLER.has(word)).map(singular)
  // "indian food" means Indian places, but "dog food" and "fast food" are their own thing.
  if (words.length > 1 && words.includes('food') && !words.some(word => ['fast', 'dog', 'pet', 'cat'].includes(word))) words.splice(words.indexOf('food'), 1)
  if (words.length > 6 || words.some(word => word.length < 4 && word !== 'dog')) return []
  return [...new Set(words)]
}

// The exact phrase still matches as before; a listing that has every word also matches.
// Street addresses are left out of the word match so "airport" is not a road name.
export function directorySearchFilter(query: string): string {
  const { term, filter } = directoryTextSearch(query)
  const words = searchWords(query)
  if (!filter || !words.length || (words.length === 1 && words[0] === term.toLowerCase())) return filter
  const groups = words.map(word => `or(${['name', 'description', 'category']
    .map(field => `${field}.ilike.%${word}%`).join(',')},city.ilike.${word}%)`)
  return `${filter},and(${groups.join(',')})`
}

// Any of these words in a listing's name or description.
export function anyTermFilter(terms: readonly string[]): string {
  return terms.map(term => directoryTextSearch(term).term).filter(Boolean)
    .flatMap(term => ['name', 'description'].map(field => `${field}.ilike.%${term}%`)).join(',')
}

// Checked service tags are short lowercase phrases, so a search can match one with or without its plural.
export function searchTagCandidates(query: string): string[] {
  const term = directoryTextSearch(query).term.toLowerCase()
  if (!term) return []
  return [...new Set([term, singular(term), `${singular(term)}s`])]
}

type WordRow = { name: string; category?: string; city?: string; description?: string | null; address?: string | null }

// The database matches letters anywhere, so "ramen" finds "Sacramento" and "bank" finds "Willbanks".
// A short word has to start a word here; three letters or fewer have to be the whole word.
function hasWord(text: string, term: string, whole: boolean) {
  const lower = text.toLowerCase(), word = term.toLowerCase()
  for (let i = lower.indexOf(word); i >= 0; i = lower.indexOf(word, i + 1)) {
    const starts = i === 0 || !/[\p{L}\p{N}]/u.test(text[i - 1]) || (/\p{Ll}/u.test(text[i - 1]) && /\p{Lu}/u.test(text[i]))
    if (starts && (!whole || /^(e?s)?($|[^\p{L}\p{N}])/u.test(lower.slice(i + word.length)))) return true
  }
  return false
}
const SHORT_WORD = 5, WHOLE_WORD = 3
// "Coldwell Banker" is not a bank.
const NEVER_PARTIAL = new Set(['bank', 'banks'])
// We list staffing agencies, not jobs, so a handyman's "odd jobs" is not an answer.
const NOT_LISTED = new Set(['job', 'jobs'])
const isShort = (term: string) => term.length <= SHORT_WORD && !term.includes(' ')
const rowText = (row: WordRow) => [row.name, row.description, row.category, row.city, row.address].filter(Boolean).join(' | ')

/** Drops rows where the search only appears in the middle of another word. */
export function withoutStrayLetters<T extends WordRow & { id: string }>(rows: T[], query: string, checked: ReadonlySet<string>): T[] {
  const { term } = directoryTextSearch(query)
  const words = searchWords(query)
  if (words.length > 1) {
    // "ants in my kitchen" is not a kitchen in "restaurants".
    const short = words.filter(isShort), phrase = term.toLowerCase()
    return short.length ? rows.filter(row => {
      const text = rowText(row)
      return checked.has(row.id) || normalizeSearchApostrophes(text).toLowerCase().includes(phrase) || short.every(word => hasWord(text, word, false))
    }) : rows
  }
  const word = words[0] ?? term
  if (!word || !isShort(word)) return rows
  const kept = (whole: boolean) => rows.filter(row => checked.has(row.id) || hasWord(rowText(row), word, whole))
  if (NOT_LISTED.has(word.toLowerCase())) return []
  if (NEVER_PARTIAL.has(word.toLowerCase())) return kept(true)
  const exact = word.length <= WHOLE_WORD ? kept(true) : []
  // Someone still typing "piz" keeps seeing pizza.
  return exact.length ? exact : kept(false)
}

/** The same rule for the words listings use for a need. */
export function matchesNeed(row: WordRow & { id: string }, terms: readonly string[], checked: ReadonlySet<string>) {
  if (checked.has(row.id)) return true
  const text = `${row.name} | ${row.description ?? ''}`, lower = normalizeSearchApostrophes(text).toLowerCase()
  return terms.some(term => isShort(term) ? hasWord(text, term, term.length <= WHOLE_WORD) : lower.includes(term.toLowerCase()))
}
