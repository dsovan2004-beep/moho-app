import {test} from 'node:test'
import assert from 'node:assert/strict'
import {isLocalDiscoveryCity,isLocalDiscoveryBusiness} from '../lib/local-discovery'

test('Google discovery retains all four local cities and rejects legacy expansion locations',()=>{
  for(const city of ['Mountain House','Tracy','Lathrop','Manteca']) {
    assert.equal(isLocalDiscoveryCity(city),true)
    assert.equal(isLocalDiscoveryBusiness(city,null),true)
  }
  for(const city of ['Brentwood','San Jose','Santa Clara','Sunnyvale','Los Banos',null,undefined]) {
    assert.equal(isLocalDiscoveryCity(city),false)
    assert.equal(isLocalDiscoveryBusiness(city,null),false)
  }
})
test('outside-city providers remain discoverable with explicit stored local service coverage',()=>{
  assert.equal(isLocalDiscoveryBusiness('Stockton',{service_areas:['Tracy','Lathrop']}),true)
  assert.equal(isLocalDiscoveryBusiness('Service area only',[{service_areas:[]},{service_areas:['Manteca']}]),true)
  for(const checks of [null,[],{},'Tracy',[{service_areas:'Tracy'}],[{service_areas:['near Mountain House','95391','San Jose']}]] ) {
    assert.equal(isLocalDiscoveryBusiness('Stockton',checks),false)
  }
})
