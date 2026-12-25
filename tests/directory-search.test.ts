import {test} from 'node:test'
import assert from 'node:assert/strict'
import {directorySearchFilter,directoryTextSearch,normalizeSearchApostrophes,searchTagCandidates,searchWords} from '../lib/directory-search'

test('straight and smart apostrophe searches query both stored name spellings',()=>{
 const expected=directoryTextSearch("Sam's Club")
 for(const query of ["Sam’s Club","Sam‘s Club","Samʼs Club","Sam＇s Club","  Sam’s   Club  "]) assert.deepEqual(directoryTextSearch(query),expected)
 assert.ok(expected.filter.includes("name.ilike.%Sam's Club%"))
 assert.ok(expected.filter.includes('name.ilike.%Sam’s Club%'))
 assert.equal(normalizeSearchApostrophes('Sam’s Club').toLowerCase(),normalizeSearchApostrophes("Sam's Club").toLowerCase())
})
test('name typography support does not admit PostgREST operators or user wildcards',()=>{
 const result=directoryTextSearch("Sam’s%,id.in.(private),name.eq.*\"Club\"")
 assert.equal(result.term,"Sam's id in private name eq Club")
 assert.ok(!/[()*_"]/u.test(result.filter))
 assert.ok(!result.filter.includes('id.in.('))
 assert.equal(result.filter.split(',').length,10)
})
test('ordinary Unicode names, whitespace, length limits and empty searches remain bounded',()=>{
 assert.equal(directoryTextSearch('  café   repair  ').term,'café repair')
 assert.equal(directoryTextSearch('a'.repeat(120)).term.length,100)
 assert.deepEqual(directoryTextSearch('%,()._*'),{term:'',filter:''})
 assert.equal(directoryTextSearch('garage door repair').filter.split(',').length,5)
})

test('everyday wording matches a listing that has every word, not only the exact phrase',()=>{
 assert.deepEqual(searchWords('kids haircuts near me'),['kids','haircut'])
 const filter=directorySearchFilter('kids haircut')
 assert.ok(filter.startsWith(directoryTextSearch('kids haircut').filter))
 assert.ok(filter.endsWith(',and(or(name.ilike.%kids%,description.ilike.%kids%,category.ilike.%kids%,city.ilike.kids%),or(name.ilike.%haircut%,description.ilike.%haircut%,category.ilike.%haircut%,city.ilike.haircut%))'))
 assert.ok(!filter.split(',and(')[1].includes('address'))
})
test('a city in the search narrows by city and "house" alone is not Mountain House',()=>{
 assert.deepEqual(searchWords('barber Mountain House'),['barber','mountain'])
 assert.ok(directorySearchFilter('house painter').includes('city.ilike.house%'))
})
test('short, single and filter-like searches keep the exact phrase match',()=>{
 for(const query of ['car wash','plumber','tv','near me'])assert.equal(directorySearchFilter(query),directoryTextSearch(query).filter,query)
 assert.equal(directorySearchFilter('%,()'),'')
 const words=directorySearchFilter('repair%,id.in.(private),name.eq.*').replace(/^.*?,and\(/,'')
 assert.ok(!words.includes('id.in.(')&&!words.includes('*'))
})
test('checked tags match with or without a plural',()=>{
 assert.deepEqual(searchTagCandidates('Kids Haircut'),['kids haircut','kids haircuts'])
 assert.deepEqual(searchTagCandidates('party rentals'),['party rentals','party rental'])
 assert.deepEqual(searchTagCandidates('  '),[])
})
