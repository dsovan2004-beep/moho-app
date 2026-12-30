// Emails the operator when someone creates a MoHoLocal account.
//
// Runs on the existing five-minute cron, after the fact, so it can never slow
// or block a sign-up. It keeps no state: each run covers one fixed five-minute
// window, so runs neither overlap nor leave gaps. If every attempt in a run
// fails, that window's alert is lost and logged; the account is unaffected.
import type {Env} from './types'
import {OPERATOR_CONTACT} from '../../lib/site-policy'

const MINUTE=60_000,WINDOW=5*MINUTE
// Wait a minute so an account still being saved at the boundary is not missed.
const LAG=MINUTE
const PAGE_SIZE=1000,MAX_PAGES=20,MAX_LISTED=50
// One launch check: this run looks back seven days, to prove the alert arrives.
export const LAUNCH_CHECK_AT='2026-12-30T18:05:00Z'

export type NewAccount={created_at:string;email?:string|null;email_confirmed_at?:string|null;app_metadata?:{provider?:string}|null}

export function alertWindow(scheduledTime:number):{from:number;to:number;launchCheck:boolean}{
 const slot=Math.floor(scheduledTime/WINDOW)*WINDOW,to=slot-LAG
 const launchCheck=slot===Date.parse(LAUNCH_CHECK_AT)
 return {from:launchCheck?to-7*24*60*MINUTE:to-WINDOW,to,launchCheck}
}

export function accountsInWindow(users:NewAccount[],from:number,to:number):NewAccount[]{
 return users.filter(u=>{const t=Date.parse(u.created_at);return t>=from&&t<to}).sort((a,b)=>Date.parse(a.created_at)-Date.parse(b.created_at))
}

const METHODS:Record<string,string>={email:'email and password',google:'Google',facebook:'Facebook'}
const pacific=new Intl.DateTimeFormat('en-US',{timeZone:'America/Los_Angeles',month:'short',day:'numeric',hour:'numeric',minute:'2-digit'})

export function alertMessage(accounts:NewAccount[],launchCheck=false):{subject:string;text:string}{
 const count=accounts.length
 const lines=accounts.slice(0,MAX_LISTED).map(a=>{
  const provider=a.app_metadata?.provider??''
  return `${(a.email||'No email given').replace(/\s+/g,' ').slice(0,320)}\nSigned up ${pacific.format(new Date(a.created_at))} Pacific with ${METHODS[provider]??'another method'}. ${a.email_confirmed_at?'Email confirmed.':'Email not confirmed yet.'}`
 })
 if(count>MAX_LISTED)lines.push(`And ${count-MAX_LISTED} more.`)
 const people=`${count} new MoHoLocal sign-up${count===1?'':'s'}`
 const subject=launchCheck?'MoHoLocal sign-up alerts are on':count===1?'New MoHoLocal sign-up':people
 const intro=launchCheck?`Sign-up alerts are now on. ${people} in the past 7 days${count?':':'.'}`:count===1?'Someone just created a MoHoLocal account:':`${count} people just created MoHoLocal accounts:`
 return {subject,text:[intro,...lines,'You get this email because you run MoHoLocal.'].join('\n\n')}
}

const pause=(ms:number)=>new Promise<void>(resolve=>setTimeout(resolve,ms))
async function withRetry<T>(work:()=>Promise<T>,waits:number[]):Promise<T>{
 for(let attempt=0;;attempt++){
  try{return await work()}catch(error){if(attempt>=waits.length)throw error;await pause(waits[attempt])}
 }
}

async function listAccounts(env:Env):Promise<NewAccount[]>{
 const key=env.SUPABASE_SERVICE_ROLE_KEY,all:NewAccount[]=[]
 for(let page=1;page<=MAX_PAGES;page++){
  const response=await fetch(`${env.SUPABASE_URL}/auth/v1/admin/users?page=${page}&per_page=${PAGE_SIZE}`,{headers:{apikey:key,Authorization:`Bearer ${key}`},signal:AbortSignal.timeout(15000)})
  if(!response.ok)throw new Error(`accounts_${response.status}`)
  const {users}=await response.json() as {users?:NewAccount[]}
  if(!Array.isArray(users))throw new Error('accounts_unexpected_response')
  all.push(...users)
  if(users.length<PAGE_SIZE)return all
 }
 console.warn('[signup-alerts] account list is longer than the page limit')
 return all
}

/** Never throws: a failed alert must not affect other scheduled work. */
export async function runSignupAlerts(env:Env,scheduledTime:number,waits=[5_000,20_000]):Promise<void>{
 try{
  if(!env.EMAIL||env.EMAIL_SENDER_ENABLED!=='true')return
  const mail=env.EMAIL,{from,to,launchCheck}=alertWindow(scheduledTime)
  const accounts=accountsInWindow(await withRetry(()=>listAccounts(env),waits),from,to)
  if(!accounts.length&&!launchCheck)return
  const message=alertMessage(accounts,launchCheck)
  await withRetry(()=>mail.send({from:{email:'hello@moholocal.com',name:'MoHoLocal'},to:OPERATOR_CONTACT,...message}),waits)
  console.info('[signup-alerts] sent',{accounts:accounts.length})
 }catch(error){
  // Log a code only, never an address.
  const e=error as {code?:string;message?:string}
  console.error('[signup-alerts] alert not sent',{code:/^E_[A-Z_]+$/.test(e.code??'')?e.code:/^accounts_[a-z0-9_]+$/.test(e.message??'')?e.message:'network_or_provider_error'})
 }
}
