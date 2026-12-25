import {UUID} from './directory-requests'
import {RELAUNCH_CITY_NAMES} from './cities'
import {understandRequest} from './local-request'

export const PROBLEMS=[
  ['wrong_phone','Phone number is wrong'],
  ['wrong_details','Hours, address or website is wrong'],
  ['closed','It has closed for good'],
  ['not_my_area','They don’t serve my area'],
  ['not_helpful','Something else'],
] as const
export type FeedbackAnswer='helpful'|typeof PROBLEMS[number][0]
export const FEEDBACK_ANSWERS:readonly string[]=['helpful',...PROBLEMS.map(([key])=>key)]

const plain=(body:unknown,keys:string[])=>{
  if(!body||typeof body!=='object'||Array.isArray(body))return null
  const b=body as Record<string,unknown>
  return Object.keys(b).some(key=>!keys.includes(key))||typeof b.test!=='boolean'?null:b
}
export function listingFeedback(body:unknown) {
  const b=plain(body,['businessId','answer','test'])
  if(!b||typeof b.businessId!=='string'||!UUID.test(b.businessId)||typeof b.answer!=='string'||!FEEDBACK_ANSWERS.includes(b.answer))return null
  return {businessId:b.businessId.toLowerCase(),answer:b.answer as FeedbackAnswer,test:b.test as boolean}
}

// Kept in step with suggest_missing_business in the database, which has the final say.
const CONTACT=/:\/\/|www\.|\S@\S+\.|(\d[\s().-]*){7}/i
const tidy=(value:unknown)=>typeof value==='string'?value.replace(/\s+/g,' ').trim():''
export function suggestionProblem(name:string,city:string,service:string):string|null {
  if(tidy(name).length<2||tidy(name).length>120)return 'Enter the business name.'
  if(!RELAUNCH_CITY_NAMES.some(c=>c===city))return 'Choose a city.'
  if(tidy(service).length>160)return 'Keep what they do to a few words.'
  if(CONTACT.test(`${name} ${service}`))return 'Just the name and what they do, please. Leave out links, emails and phone numbers.'
  return null
}
// A search that found nothing names either a kind of help or a business; put it in the matching box.
// The visitor sees it there and can change it before anything is sent.
export function missingFromSearch(query:string|null|undefined,serviceLabel?:string) {
  const text=tidy(query)
  if(!text||CONTACT.test(text))return {name:'',service:serviceLabel??''}
  const need=understandRequest(text)
  return need||text.split(' ').length>6?{name:'',service:(serviceLabel??need?.label??text).slice(0,160)}:{name:text.slice(0,120),service:serviceLabel??''}
}
export function quickSuggestion(body:unknown) {
  const b=plain(body,['name','city','service','test'])
  if(!b||typeof b.name!=='string'||typeof b.city!=='string'||typeof b.service!=='string')return null
  if(suggestionProblem(b.name,b.city,b.service))return null
  return {name:tidy(b.name),city:b.city,service:tidy(b.service),test:b.test as boolean}
}

export type FeedbackListing={id:string;name:string;city:string;waiting:number;last_day:string}&Record<typeof PROBLEMS[number][0],number>
export type WaitingSuggestion={id:string;name:string;city:string;service:string|null;times:number;last_day:string}
export type LocalFeedbackReport={start_day:string;end_day:string;totals:{helpful:number;problems:number};listings:FeedbackListing[];suggestions:WaitingSuggestion[]}
const count=(n:unknown)=>Number.isSafeInteger(n)&&(n as number)>=0
// Malformed or missing data must surface as unavailable, never as "nothing reported".
export function parseLocalFeedback(value:unknown):LocalFeedbackReport|null {
  if(!value||typeof value!=='object')return null
  const v=value as LocalFeedbackReport
  if(typeof v.start_day!=='string'||typeof v.end_day!=='string'||!v.totals||!count(v.totals.helpful)||!count(v.totals.problems))return null
  if(!Array.isArray(v.listings)||!Array.isArray(v.suggestions))return null
  if(v.listings.some(r=>!r||typeof r.id!=='string'||typeof r.name!=='string'||!count(r.waiting)||PROBLEMS.some(([key])=>!count(r[key]))))return null
  if(v.suggestions.some(r=>!r||typeof r.id!=='string'||typeof r.name!=='string'||typeof r.city!=='string'||!count(r.times)))return null
  return v
}
