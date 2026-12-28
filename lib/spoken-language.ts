import { cleanWords, wholeText } from './local-request'

// "plumber se habla español" asks for two things: the job, and someone who says they speak Spanish.
const ASKED = [
  /(que |donde )?(se )?(habla|hablan|hable|hablen|hablando) (el )?(espanol|spanish)/,
  /(who |that |which )?(can )?(speak|speaks|speaking) (espanol|spanish)/,
  /(espanol|spanish) (speaking|speaker|speakers|spoken)/,
  /(en|in) (espanol|spanish)/,
]
const BILINGUAL = /bilingual|bilingue|bilingues/
// Learning a language, or a school that teaches in two, is a different search.
const LEARNING = /\b(learn|learning|class|classes|lesson|lessons|tutor|tutoring|teacher|school|schools|preschool|immersion|aprender|clase|clases|escuela|maestra|maestro)\b/

export type SpokenRequest = { language: string; tag: string; terms: readonly string[]; rest: string }

/** The language a search asks for and the search without it, or null when it asks for none. */
export function spokenRequest(query: string): SpokenRequest | null {
  const text = cleanWords(query)
  if (LEARNING.test(text)) return null
  const found = ASKED.find(pattern => new RegExp(` (?:${pattern.source}) `).test(text))
  const bilingual = !found && new RegExp(` (?:${BILINGUAL.source}) `).test(text)
  if (!found && !bilingual) return null
  const rest = text.replace(new RegExp(` (?:${(found ?? BILINGUAL).source}) `), ' ').replace(/\s+/g, ' ').trim()
  return {
    language: 'Spanish',
    // The exact label in lib/good-to-know.ts.
    tag: 'speaks Spanish',
    // "Bilingual" alone does not say which language, so it answers only the same word.
    terms: ['speaks spanish', 'spanish spoken', 'spanish-speaking', 'in spanish', 'english and spanish', 'habla esp', ...(bilingual ? ['bilingual'] : [])],
    rest,
  }
}

/** True when nothing but the language, a city or filler was typed. */
export const languageOnly = (request: SpokenRequest) => !wholeText(request.rest)[1]
