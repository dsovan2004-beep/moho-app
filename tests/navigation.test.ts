import {test} from 'node:test'
import assert from 'node:assert/strict'
import {CITY_HELP} from '../lib/city-help'
import {CITY_HELP_SLUGS,cityDestination,cityHelpLink,communityLinks,navSection,phoneMoreLinks} from '../lib/navigation'

test('each page highlights its own menu item, and account pages highlight none',()=>{
  const id='52ae5f42-2b20-4e58-897a-a2a3861fa3bb'
  for(const [path,section] of [['/directory','directory'],['/tracy','directory'],['/tracy/plumbing','directory'],[`/business/${id}`,'directory'],
    ['/ask','ask'],['/classes','explore'],['/best-coffee-tracy','explore'],[`/events/${id}`,'events'],['/new-resident/tracy','community'],['/free-help','community'],['/school-kids','community'],
    [`/lost-and-found/${id}`,'community'],['/submit-business','business'],['/',null],['/login',null],['/forgot-password',null],['/privacy',null],['/submit',null]] as const) assert.equal(navSection(path),section,path)
})
test('the city picker always leads somewhere that shows the chosen city',()=>{
  assert.equal(cityDestination('Tracy','/events','season=2026&city=Manteca'),'/events?season=2026&city=Tracy')
  assert.equal(cityDestination('Tracy','/new-resident/manteca'),'/new-resident/tracy')
  assert.equal(cityDestination('Mountain House','/tracy/plumbing'),'/mountain-house')
  for(const path of ['/privacy','/for-business','/events/abc'])assert.equal(cityDestination('Lathrop',path),'/lathrop')
  assert.equal(cityDestination('Lathrop','/free-help','city=Tracy'),'/free-help?city=Lathrop')
  assert.equal(cityDestination('Lathrop','/school-kids','city=Tracy'),'/school-kids?city=Lathrop')
  assert.equal(cityDestination('Lathrop','/submit-business'),'/submit-business?city=Lathrop')
})
test('Community and More links keep the chosen city',()=>{
  assert.deepEqual(communityLinks('Mountain House').map(link=>link.href),['/community?city=Mountain+House','/activity?city=Mountain+House','/lost-and-found?city=Mountain+House','/new-resident/mountain-house','/free-help?city=Mountain+House','/school-kids?city=Mountain+House','/lost-items?city=Mountain+House'])
  assert.deepEqual(phoneMoreLinks('Tracy').map(link=>link.label),['Ask MoHo','City Services','Free Help','School & Kids','Lost & Found Items','New Resident Guide','Community Board','Activity Feed','Classes','For Business'])
  assert.deepEqual([...CITY_HELP_SLUGS].sort(),Object.keys(CITY_HELP).sort())
  assert.equal(cityHelpLink('Lathrop'),null)
})
