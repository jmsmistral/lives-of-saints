import test from 'node:test'
import assert from 'node:assert/strict'
import {initial,parseBackup,mergeBackups,move} from '../src/state.ts'
import {people,evenings,books,reading,lives} from '../content/library.ts'
import {matches} from '../src/catalogue.ts'
test('notes, physical place and separate read status survive export',()=>{
  const r=initial()
  r.order=['lives/antony','books/life-of-antony']
  r.items={'read/antony':{read:true,note:'ὁδός · water'},'books/life-of-antony':{marker:'p. 4'}}
  const parsed=parseBackup(JSON.stringify(r))
  assert.deepEqual(r,parsed)
  assert.equal(parsed.items['books/life-of-antony'].read,undefined)
  move(parsed.order,'lives/antony',1)
  assert.equal(parsed.order[0],'books/life-of-antony')
})
test('merge preserves both voices and unrelated entries',()=>{
  const a=initial(),b=initial()
  a.order=['read/antony'];b.order=['read/moses','read/antony']
  a.items['read/antony']={note:'local'}
  b.items['read/antony']={note:'other'}
  b.items['read/moses']={note:'well'}
  const c=mergeBackups(a,b)
  assert.match(c.items['read/antony'].note!,/local[\s\S]+other/)
  assert.equal(c.items['read/moses'].note,'well')
  assert.deepEqual(c.order,['read/antony','read/moses'])
  assert.equal(a.items['read/antony'].note,'local')
})
test('malformed backups never become state',()=>{
  for(const v of [{version:99},{order:['read/a','read/a']},{order:['"><script>']},{positions:{'read/one':{y:-3}}},{items:{'read/a':{note:[]}}},{items:{'read/a':{note:'a'.repeat(60001)}}},{prefs:{...initial().prefs,size:800}}]){
    assert.throws(()=>parseBackup(JSON.stringify({...initial(),...v})))
  }
  assert.throws(()=>parseBackup(JSON.stringify(initial()).replace('"items":{}','"items":{"__proto__":{}}')))
})
test('opening order and search variants',()=>{
  const ids=['antony','moses','therese','juliana','martin','olga','elizabeth','bakhita','mariam','porphyrios','teresa','palamas','macrina','monica']
  assert.deepEqual(evenings,ids)
  for(const [q,id] of [['Moses the Black','moses'],['Therese','therese'],['Iuliania','juliana']]){
    assert.ok(matches(lives[id],{q,filters:{},discovery:false,extended:false}))
  }
  assert.ok(people.every(p=>p.books.every(k=>books[k])&&reading(p.id)))
})
test('two witnesses from one Church do not constitute shared veneration',()=>{
  const query={q:'',filters:{Tradition:'Shared veneration'},discovery:false,extended:false}
  assert.equal(matches(lives.charbel,query),false)
  assert.equal(matches(lives.mariam,query),false)
  assert.equal(matches(lives.macrina,query),true)
})
