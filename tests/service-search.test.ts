import {test} from 'node:test'
import assert from 'node:assert/strict'
import {serviceSearchTag,serviceForCategory} from '../lib/services'

test('exact resident role terms match the checked service, despite name/description wording',()=>{
  for(const query of ['electrician',' Electricians ','ELECTRICAL']) assert.equal(serviceSearchTag(query),'electrical services')
  assert.equal(serviceSearchTag('plumber'),'plumbing')
  assert.equal(serviceSearchTag('dog walker'),'dog walking')
})
test('canonical service names retain precise specialties and whitespace tolerance',()=>{
  assert.equal(serviceSearchTag('garage   door repair'),'garage door repair')
  assert.equal(serviceSearchTag('Carpet & tile cleaning'),'carpet cleaning')
  assert.equal(serviceSearchTag('Carpet   tile cleaning'),'carpet cleaning')
  assert.equal(serviceSearchTag('solar bird exclusion'),'solar bird exclusion')
})
test('ambiguous jobs, company names and filter-like text do not infer a service',()=>{
  for(const query of ['cleaning','solar','pet care','Electrician Brothers','electrician,city.eq.Tracy','']) assert.equal(serviceSearchTag(query),undefined)
})

test('asking for a dog or cat sitter finds checked pet sitters',()=>{
 for(const q of ['dog sitter','Dog sitters','dog sitting','cat sitter'])assert.equal(serviceSearchTag(q),'pet sitting')
 for(const q of ['sitter','dog','pet sitter agency'])assert.equal(serviceSearchTag(q),undefined)
})

test('dog training discovery accepts exact resident terms without broadening general training or businesses',()=>{
 for(const q of ['dog training',' Dog Trainer ','DOG TRAINERS'])assert.equal(serviceSearchTag(q),'dog training')
 for(const q of ['training','trainer','K9 Courage Dog Training','dog boarding','aggressive dog'])assert.equal(serviceSearchTag(q),undefined)
})

test('cleanout and dryer vent discovery preserves exact specialties and category boundaries',()=>{
 for(const q of ['junk removal','Junk hauling','Junk removal & cleanouts'])assert.equal(serviceSearchTag(q),'junk removal')
 for(const q of ['dryer vent cleaning',' Dryer vents '])assert.equal(serviceSearchTag(q),'dryer vent cleaning')
 for(const q of ['hauling','cleanouts','dryer repair','vent cleaning','Junk Geni'])assert.equal(serviceSearchTag(q),undefined)
 assert.equal(serviceForCategory('junk-removal','Home Services')?.tag,'junk removal')
 assert.equal(serviceForCategory('dryer-vent-cleaning','Pet Services'),undefined)
})

 test('new cleaning and mobile detailing discovery retains exact job and category boundaries',()=>{
 for(const q of ['mobile auto detailing','Mobile car detailing'])assert.equal(serviceSearchTag(q),'mobile auto detailing')
 for(const q of ['trash bin cleaning','garbage can cleaning'])assert.equal(serviceSearchTag(q),'trash can cleaning')
 assert.equal(serviceSearchTag('gutter cleaners'),'gutter cleaning')
 assert.equal(serviceSearchTag('pressure wash'),'pressure washing')
 for(const q of ['car wash','auto repair','detailing','cleaning','gutter repair','Detail Guyz'])assert.equal(serviceSearchTag(q),undefined)
 assert.equal(serviceForCategory('mobile-auto-detailing','Automotive')?.tag,'mobile auto detailing')
 assert.equal(serviceForCategory('mobile-auto-detailing','Home Services'),undefined)
 assert.equal(serviceForCategory('trash-can-cleaning','Automotive'),undefined)
 })

test('babysitting, nanny care and daycare stay distinct and use exact resident terms',()=>{
 for(const q of ['babysitter','Babysitters','baby sitters','baby sitting'])assert.equal(serviceSearchTag(q),'babysitting')
 for(const q of ['nanny','nannies','Nanny care'])assert.equal(serviceSearchTag(q),'nanny care')
 for(const q of ['daycare','day care'])assert.equal(serviceSearchTag(q),'daycare')
 for(const q of ['sitter','child care','pet sitter agency','school pickup'])assert.equal(serviceSearchTag(q),undefined)
 assert.equal(serviceForCategory('babysitting','Education')?.tag,'babysitting')
 assert.equal(serviceForCategory('babysitting','Pet Services'),undefined)
 assert.equal(serviceForCategory('daycare','Education')?.tag,'daycare')
})


test('moving transport, labor and installation retain exact service boundaries',()=>{
 assert.equal(serviceSearchTag('movers'),'moving')
 assert.equal(serviceSearchTag('moving help only'),'moving labor')
 assert.equal(serviceSearchTag('loading and unloading'),'moving labor')
 assert.equal(serviceSearchTag('TV mounting'),'TV mounting')
 assert.equal(serviceSearchTag('flat pack assembly'),'furniture assembly')
 for(const query of ['moving help','assembly','installation','truck rental','Panda Moving'])assert.equal(serviceSearchTag(query),undefined)
 assert.equal(serviceForCategory('moving-labor','Home Services')?.tag,'moving labor')
 assert.equal(serviceForCategory('moving','Automotive'),undefined)
})


test('repair shortcuts separate passenger cars, roofing and EV installation from related trades',()=>{
 for(const query of ['mobile mechanic','mobile car mechanic','mobile auto repair'])assert.equal(serviceSearchTag(query),'mobile mechanic')
 assert.equal(serviceSearchTag('roof leak repair'),'roof repair')
 assert.equal(serviceSearchTag('EV charger install'),'EV charger installation')
 for(const query of ['mechanic','mobile diesel repair','RV repair','roadside assistance','roof cleaning','EV repair'])assert.equal(serviceSearchTag(query),undefined)
 assert.equal(serviceForCategory('mobile-mechanic','Automotive')?.tag,'mobile mechanic')
 assert.equal(serviceForCategory('mobile-mechanic','Home Services'),undefined)
})

test('words residents use in local groups reach the matching checked service',()=>{
 for(const q of ['house cleaner','House cleaners','maid service'])assert.equal(serviceSearchTag(q),'house cleaning')
 for(const q of ['gardener','lawn service'])assert.equal(serviceSearchTag(q),'landscaping')
 for(const q of ['AC repair','ac technician'])assert.equal(serviceSearchTag(q),'heating and air conditioning')
 for(const q of ['cleaner','window cleaner repair','garden center'])assert.equal(serviceSearchTag(q),undefined)
})
