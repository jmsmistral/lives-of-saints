import assert from 'node:assert/strict'
import test from 'node:test'
import {nameFor,people,terms} from '../content/library.ts'
import {findTerms,relatedTerms,marginEntry,practiceIndex,practicePage} from '../src/practices.ts'
import {searchPanel} from '../src/catalogue.ts'
import {parseBackup,initial} from '../src/state.ts'

test('headwords, accents and variant spellings all find the article',()=>{
  for(const [key,t] of Object.entries(terms)){
    for(const q of [t.term,...t.aliases??[]])assert.equal(findTerms(q)[0],key,q)
  }
  for(const [q,id] of Object.entries({'νηψις':'watchfulness','askesis':'asceticism','hesychia':'silence','metanoia':'repentance','staretz':'elder','theotokos':'theotokos','Logismoi':'thoughts','synaxarium':'synaxarion'})){
    assert.ok(searchPanel(q).includes('href="#/practices/'+id+'"'),q)
  }
  assert.deepEqual(findTerms('  '),[])
})

test('every guide entry and its margin note give the same readings and definition',()=>{
  const contents=practiceIndex()
  for(const [key,t] of Object.entries(terms)){
    const href='practices/'+key
    assert.equal(nameFor(href),t.term)
    assert.ok(contents.includes('href="#/'+href+'"'))
    const page=practicePage(key), note=marginEntry(key)
    for(const copy of [page,note]){
      assert.ok(copy.includes(t.definition),key)
      assert.ok(copy.includes('Sources and editions'))
      assert.ok(!/undefined|\]\(#\//.test(copy),key)
      for(const id of t.readings)assert.ok(copy.includes('href="#/read/'+id+'"'),key+' '+id)
    }
    for(const id of t.readings)assert.ok(relatedTerms(id).includes(key),id+' reaches '+key)
  }
})

test('suggestions cover the lives, with the exact passage first',()=>{
  for(const p of people)assert.ok(relatedTerms(p.id).length,p.name)
  assert.equal(relatedTerms('moses-smoke')[0],'fasting')
  assert.equal(relatedTerms('lyon-witnesses')[0],'martyrdom')
  assert.ok(relatedTerms('macrina').includes('dying'))
  assert.ok(relatedTerms('thomais').includes('synaxarion'))
  assert.ok(relatedTerms('elizabeth-hearings-20').includes('obedience'))
  assert.ok(relatedTerms('uganda-month').includes('baptism'))
  const example={...initial(),last:'practices/eucharist',order:['practices/hours'],items:{'practices/hours':{note:'Psalm 111'}}}
  assert.deepEqual(parseBackup(JSON.stringify(example)),example)
})
