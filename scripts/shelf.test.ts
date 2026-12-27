import test from 'node:test'
import assert from 'node:assert/strict'
import {initial,mergeBackups,parseBackup,maxText} from '../src/state.ts'
import {books,evenings,extras,guides,paths,people,routes,stopId,terms} from '../content/library.ts'
import {printOrder} from '../src/print.ts'

test('A shorter note is safe, including after clearing locally and importing twice',()=>{
  const here=initial(),there=initial()
  const id='books/life-of-antony'
  here.items[id]={note:'The gate',marker:'page 25',edition:'gregg'}
  there.items[id]={note:'gate',marker:'25',edition:'ellOriginal'}
  const merged=mergeBackups(here,there)
  assert.equal(merged.items[id].note,'The gate\n\n———\n\ngate')
  assert.equal(merged.items[id].marker,'page 25\n·\n25')
  assert.equal(merged.items[id].edition,'gregg')
  assert.deepEqual(mergeBackups(merged,there),merged)
  assert.deepEqual(mergeBackups(merged,here),merged)
  here.items[id]={note:'',marker:''}
  assert.deepEqual(mergeBackups(here,there).items[id],there.items[id])
  assert.equal(here.items[id].note,'')
})
test('Restoring positions never marks a complete book read or loses a path',()=>{
  const a=initial(),b=initial()
  const id='books/life-of-antony',j='read/life-of-antony-4'
  a.last=j
  a.positions[j]={y:305,at:'section-2',offset:-31}
  a.cursors[id]=j
  a.items[id]={read:false,marker:'§12'}
  a.prefs.size=130
  b.last='read/antony'
  b.positions[j]={y:762}
  b.positions[b.last]={y:1042}
  b.cursors[id]='read/life-of-antony-2'
  b.cursors['paths/first-evenings']=b.last
  b.items[b.last]={read:true}
  b.items[id]={note:'Borrow again'}
  b.order=[id,'read/older-edition']
  const m=mergeBackups(a,b)
  assert.equal(m.prefs.size,130)
  assert.equal(m.last,j)
  assert.deepEqual(m.order,b.order)
  assert.deepEqual(m.positions[j],a.positions[j])
  assert.equal(m.positions[b.last].y,1042)
  assert.equal(m.cursors[id],j)
  assert.equal(m.cursors['paths/first-evenings'],b.last)
  assert.deepEqual(m.items[id],{read:false,marker:'§12',note:'Borrow again'})
})
test('Every address emitted by this edition can be transferred',()=>{
  const state=initial()
  state.order.push(...people.map(p=>'lives/'+p.id),...Object.keys(extras).map(k=>'read/'+k),
    ...Object.keys(books).map(k=>'books/'+k),...Object.keys(paths).map(k=>'paths/'+k),...Object.keys(terms).map(k=>'practices/'+k))
  for(const [id,parts] of Object.entries(guides)){
    const stop='read/'+stopId(id,parts.length-1)
    state.cursors['books/'+id]=stop
    state.items['books/'+id]={edition:books[id].editions[0][0]}
    state.positions[stop]={y:17}
  }
  state.cursors['paths/first-evenings']='read/'+evenings[0]
  for(const r of Object.values(routes)){
    state.cursors['paths/'+r.id]=r.steps.at(-1)!.key
    if(r.month)state.cursors['paths/year']=r.steps[0].key
    for(const step of r.steps)state.positions[step.key]={y:5}
  }
  assert.deepEqual(parseBackup(JSON.stringify(state,null,2)),state)
})
test('A malformed or oversize transfer leaves the originals alone',()=>{
  const a=initial(),b=initial(),k='books/demo'
  for(const data of [
    {items:{[k]:{edition:'https://example.com'}}},
    {items:{'read/demo':{edition:'some'}}},
    {items:{[k]:{extra:'no'}}},
    {items:{[k]:{marker:'x'.repeat(maxText.marker+1)}}},
    {cursors:{[k]:'read/a-different-book-3'}},
    {positions:{[k]:{at:'" onfocus="',y:22}}},
    {prefs:{...a.prefs,quiet:'false'}}
  ])assert.throws(()=>parseBackup(JSON.stringify({...a,...data})))
  a.items[k]={note:'a'.repeat(maxText.note)}
  b.items[k]={note:'b'.repeat(maxText.note)}
  assert.throws(()=>mergeBackups(a,b))
  assert.equal(a.items[k].note!.length,maxText.note)
  assert.equal(b.items[k].note![0],'b')
})
test('The library list prints the chosen edition and ignores unrelated identifiers',()=>{
  const k='books/life-of-antony'
  const list=printOrder('shelf',['books/unknown',k],{[k]:'gregg'})
  assert.match(list,/Gregg/)
  assert.match(list,/<i>1<\/i>/)
  assert.doesNotMatch(list,/unknown|<i>2<\/i>/)
  for(const unlisted of ['soul','missing','constructor','<Private>']){
    assert.equal(printOrder('shelf',[k],{[k]:unlisted}),printOrder('shelf',[k]))
  }
})
