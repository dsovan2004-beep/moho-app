// Remembers, in this tab only, which business a visitor just contacted, so the site can
// ask how it went when they come back. Nothing here is sent anywhere.
const CONTACT='moho-contact'
const ASKED='moho-contact-asked'
const MIN_AWAY=8_000
const MAX_AWAY=2*60*60*1000
export type Contact={id:string;name:string;at:number;left?:boolean}
type Store=Pick<Storage,'getItem'|'setItem'|'removeItem'>

const read=(store:Store):Contact|null=>{
  try {
    const c=JSON.parse(store.getItem(CONTACT)??'null')
    return c&&typeof c.id==='string'&&typeof c.name==='string'&&typeof c.at==='number'?c:null
  } catch {return null}
}
const asked=(store:Store):string[]=>{
  try {const ids=JSON.parse(store.getItem(ASKED)??'[]');return Array.isArray(ids)?ids:[]} catch {return []}
}
export function noteContact(store:Store,id:string,name:string,now=Date.now()) {
  if(!asked(store).includes(id))store.setItem(CONTACT,JSON.stringify({id,name,at:now}))
}
export function noteLeft(store:Store) {
  const contact=read(store)
  if(contact&&!contact.left)store.setItem(CONTACT,JSON.stringify({...contact,left:true}))
}
// The business to ask about, once per tab, only after a real trip away from the page.
export function dueFollowUp(store:Store,now=Date.now()):Contact|null {
  const contact=read(store)
  if(!contact)return null
  const away=now-contact.at
  if(away>MAX_AWAY||asked(store).includes(contact.id)) {store.removeItem(CONTACT);return null}
  if(!contact.left||away<MIN_AWAY)return null
  return contact
}
export function closeFollowUp(store:Store,id:string) {
  store.removeItem(CONTACT)
  if(!asked(store).includes(id))store.setItem(ASKED,JSON.stringify([...asked(store),id].slice(-50)))
}
