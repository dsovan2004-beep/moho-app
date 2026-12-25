export const SERVICE_CHOICES = [
  { key: 'moving', label: 'Movers', category: 'Home Services', tag: 'moving' },
  { key: 'moving-labor', label: 'Moving labor only', category: 'Home Services', tag: 'moving labor' },
  { key: 'tv-mounting', label: 'TV mounting', category: 'Home Services', tag: 'TV mounting' },
  { key: 'furniture-assembly', label: 'Furniture assembly', category: 'Home Services', tag: 'furniture assembly' },
  { key: 'handyman', label: 'Handyman & small repairs', category: 'Home Services', tag: 'handyman' },
  { key: 'roof-repair', label: 'Roof repair', category: 'Home Services', tag: 'roof repair' },
  { key: 'ev-charger-installation', label: 'EV charger installation', category: 'Home Services', tag: 'EV charger installation' },
  { key: 'garage-door-repair', label: 'Garage door repair', category: 'Home Services', tag: 'garage door repair' },
  { key: 'heating-air-conditioning', label: 'Heating & air conditioning', category: 'Home Services', tag: 'heating and air conditioning' },
  { key: 'electrical-services', label: 'Electrical services', category: 'Home Services', tag: 'electrical services' },
  { key: 'plumbing', label: 'Plumbing', category: 'Home Services', tag: 'plumbing' },
  { key: 'carpet-tile-cleaning', label: 'Carpet & tile cleaning', category: 'Home Services', tag: 'carpet cleaning' },
  { key: 'trash-can-cleaning', label: 'Trash can cleaning', category: 'Home Services', tag: 'trash can cleaning' },
  { key: 'gutter-cleaning', label: 'Gutter cleaning', category: 'Home Services', tag: 'gutter cleaning' },
  { key: 'pressure-washing', label: 'Pressure washing', category: 'Home Services', tag: 'pressure washing' },
  { key: 'window-cleaning', label: 'Window cleaning', category: 'Home Services', tag: 'window cleaning' },
  { key: 'dryer-vent-cleaning', label: 'Dryer vent cleaning', category: 'Home Services', tag: 'dryer vent cleaning' },
  { key: 'junk-removal', label: 'Junk removal & cleanouts', category: 'Home Services', tag: 'junk removal' },
  { key: 'pest-control', label: 'Pest control', category: 'Home Services', tag: 'pest control' },
  { key: 'house-cleaning', label: 'House cleaning', category: 'Home Services', tag: 'house cleaning' },
  { key: 'landscaping', label: 'Landscaping & yard care', category: 'Home Services', tag: 'landscaping' },
  { key: 'solar-bird-exclusion', label: 'Solar bird exclusion', category: 'Home Services', tag: 'solar bird exclusion' },
  { key: 'holiday-light-installation', label: 'Holiday light installation', category: 'Home Services', tag: 'holiday light installation' },
  { key: 'mobile-mechanic', label: 'Mobile car mechanic', category: 'Automotive', tag: 'mobile mechanic' },
  { key: 'mobile-auto-detailing', label: 'Mobile auto detailing', category: 'Automotive', tag: 'mobile auto detailing' },
  { key: 'mobile-dog-grooming', label: 'Mobile dog grooming', category: 'Pet Services', tag: 'mobile dog grooming' },
  { key: 'pet-sitting', label: 'Pet sitting', category: 'Pet Services', tag: 'pet sitting' },
  { key: 'pet-boarding', label: 'Pet boarding', category: 'Pet Services', tag: 'pet boarding' },
  { key: 'dog-training', label: 'Dog training', category: 'Pet Services', tag: 'dog training' },
  { key: 'dog-walking', label: 'Dog walking', category: 'Pet Services', tag: 'dog walking' },
  { key: 'babysitting', label: 'Babysitters', category: 'Education', tag: 'babysitting' },
  { key: 'nanny-care', label: 'Nanny care', category: 'Education', tag: 'nanny care' },
  { key: 'daycare', label: 'Daycare', category: 'Education', tag: 'daycare' },
] as const

export function serviceForCategory(key: string | null | undefined, category: string) {
  return SERVICE_CHOICES.find(item => item.key === key && (category === 'All' || item.category === category))
}

// Exact resident job terms only; ambiguous words and company names stay text searches.
const SERVICE_SEARCH_ALIASES:Record<string,readonly string[]> = {
  'house-cleaning':['house cleaner','house cleaners','home cleaning','house cleaning services','maid service','maids'],
  'mobile-auto-detailing':['mobile car detailing'],
  'mobile-mechanic':['mobile auto repair','mobile car repair'],
  'roof-repair':['roof leak repair'],
  'ev-charger-installation':['ev charger install'],
  'trash-can-cleaning':['trash bin cleaning','bin cleaning','garbage can cleaning'],
  'gutter-cleaning':['gutter cleaners'],
  'pressure-washing':['pressure wash'],
  'electrical-services':['electrician','electricians','electrical'],
  plumbing:['plumber','plumbers'],
  'garage-door-repair':['garage door repairs'],
  'dryer-vent-cleaning':['dryer vent','dryer vents'],
  'junk-removal':['junk hauling'],
  'heating-air-conditioning':['hvac','heating and cooling','air conditioning','air conditioning repair','ac repair','ac technician'],
  'pet-sitting':['pet sitter','pet sitters','dog sitter','dog sitters','dog sitting','cat sitter','cat sitters','cat sitting'],
  'dog-walking':['dog walker','dog walkers'],
  'dog-training':['dog trainer','dog trainers'],
  landscaping:['landscaper','landscapers','gardener','gardeners','lawn service','lawn care'],
  handyman:['handymen'],
  moving:['mover','movers','moving company'],
  'moving-labor':['loading and unloading','moving help only'],
  'tv-mounting':['tv installation','mount tv'],
  'furniture-assembly':['furniture assembler','flat pack assembly'],
  babysitting:['babysitter','baby sitter','baby sitters','baby sitting'],
  'nanny-care':['nanny','nannies','nanny services'],
  daycare:['day care'],
}
export const SERVICE_SEARCH_TERMS:readonly string[] = SERVICE_CHOICES.flatMap(item=>[item.tag,...(SERVICE_SEARCH_ALIASES[item.key]??[])])
export function serviceTerms(key:string):readonly string[] {
  const item=SERVICE_CHOICES.find(choice=>choice.key===key)
  return item ? [item.tag,...(SERVICE_SEARCH_ALIASES[key]??[])] : []
}
export function serviceSearchTag(query:string):string|undefined {
  const normalize=(value:string)=>value.toLowerCase().replace(/[^\p{L}\p{N}\s'-]/gu,' ').replace(/\s+/g,' ').trim()
  const normalized=normalize(query)
  return SERVICE_CHOICES.find(item=>[item.label,item.tag,...(SERVICE_SEARCH_ALIASES[item.key]??[])]
    .some(term=>normalize(term)===normalized))?.tag
}

// Child care services reuse the existing Education category while retaining
// exact service types; a daycare must never satisfy an in-home sitter search.
export function isChildcareService(key:string|undefined) {
 return key==='babysitting'||key==='nanny-care'||key==='daycare'
}
