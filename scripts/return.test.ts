import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {books,extras,guides,lives,people,reading,routes,stops} from '../content/library.ts'
import {companionForBook} from '../content/companions.ts'
import {home,passage,readingHtml} from '../src/life.ts'
import {route} from '../src/route.ts'
import {reader} from '../src/store.ts'
import {initial,parseBackup} from '../src/state.ts'
import {printOrder} from '../src/print.ts'
import {esc,note,save,saveEdition} from '../src/shared.ts'

const plain=(html:string)=>html.replace(/<[^>]*>/g,'').replaceAll('&nbsp;',' ')

test('The first spread offers the passage first and the complete Life on the same page',()=>{
  assert.equal(reader.last,'')
  const opening=home()
  const first=opening.indexOf('href="#/read/antony"')
  assert.ok(first>0&&first<opening.indexOf('href="#/books/life-of-antony"'))
  for(const cue of ['Antony of Egypt','The whole Life','§§3–4','Free in this edition','Moses of Scetis'])assert.ok(plain(opening).includes(cue),cue)
  for(const key of Object.keys(guides)){
    const related=people.filter(p=>p.books.includes(key))
    if(related.length!==1)assert.ok(related.some(p=>p.id===companionForBook[key]),key)
  }
  for(const [work,id] of Object.entries(companionForBook))assert.ok(guides[work]&&lives[id].books.includes(work))
})
test('Read can resume every book, sitting, passage and path visit',()=>{
  const readingKeys=[...Object.keys(lives),...Object.keys(extras),...Object.keys(stops)].map(id=>'read/'+id)
  const visits=Object.values(routes).flatMap(v=>v.steps.map(s=>s.key))
  try{
    for(const k of [...readingKeys,...visits,...Object.keys(books).map(key=>'books/'+key)]){
      reader.last=k
      const html=home()
      assert.ok(html.includes('href="#/'+k+'"'),k)
      const read=route(k).read
      if(read)assert.ok(html.includes('data-key="read/'+read+'"'),k)
      if(stops[read])assert.ok(html.includes(esc(stops[read].part.title)),k)
      assert.doesNotMatch(html,/undefined|\]\(#\//)
      for(const [,href] of html.matchAll(/href="#\/([^"]*)"/g)){
        assert.notEqual(route(href).section,'missing',k+' → '+href)
      }
    }
  }finally{reader.last=''}
})
test('Every local selection renders its credited range and notes',()=>{
  const files=new Map<string,[string,string][]>()
  for(const id of [...Object.keys(lives),...Object.keys(extras),...Object.keys(stops)]){
    const r=reading(id)
    if(!r.local)continue
    const [key,a,b]=r.local
    if(!files.has(key))files.set(key,JSON.parse(readFileSync('public/text/'+key+'.json','utf8')))
    const html=readingHtml(r,files.get(key)!)
    assert.ok(html.includes('class="byline"')&&html.includes('End of this reading'),id)
    const ids=[...html.matchAll(/<section id="text-(\d+)"/g)].map(m=>Number(m[1]))
    assert.deepEqual(ids,Array.from({length:b-a+1},(_,i)=>a+i))
    assert.doesNotMatch(html,/undefined|\]\(#\//)
    for(const [,href] of html.matchAll(/href="#\/([^"]*)"/g))assert.notEqual(route(href).section,'missing',id+' → '+href)
  }
  assert.throws(()=>readingHtml(lives.antony.reading,[]))
  const prayer=readingHtml(lives.monica.reading,files.get('confessions')!)
  assert.match(prayer,/IX\.33[\s\S]*?<details id="intervening"[\s\S]*?IX\.34[\s\S]*?IX\.36[\s\S]*?<\/details>[\s\S]*?IX\.37/)
  const printed=printOrder('paths/first-evenings')
  assert.match(plain(printed),/Book IX · chapters 11–12, then §37/)
})
test('Reading tools open the current edition and note even within a larger book',()=>{
  for(const id of ['antony','life-of-antony-1','praise-of-basil-9']){
    const bar=passage(id).match(/<div class="reading-tools"[^>]* hidden>([\s\S]+?)<\/div>/)?.[1]
    assert.ok(bar,id)
    assert.ok(bar.includes(note('read/'+id)),id)
    for(const action of ['reading-source','lookup'])assert.ok(bar.includes(`data-action="${action}" data-key="${id}"`),action)
    assert.ok(bar.includes('data-action="hide-tools"'))
  }
  const outside=people.find(p=>!p.reading.local)!
  assert.doesNotMatch(passage(outside.id),/class="reading-tools"/)
})
test('Character places can be moved to another device or read from earlier exports',()=>{
  const r=initial()
  r.positions={'read/antony':{y:399,at:'text-3',offset:12},'read/monica':{y:1841,at:'text-243-p1',offset:-3.2,letter:397}}
  assert.deepEqual(parseBackup(JSON.stringify(r)),r)
  for(const letter of [-1,0.75,'a word']){
    assert.throws(()=>parseBackup(JSON.stringify({...r,positions:{'read/antony':{y:10,at:'text-3-p1',letter}}})))
  }
})

test('Shelf buttons begin their accessible names with the words on the button',()=>{
  const controls=['read/antony','paths/first-evenings','books/life-of-antony']
  try{
    for(const key of controls){
      for(const saved of [false,true]){
        reader.order=saved?[key]:[]
        reader.items[key]=saved?{note:'In the margin'}:{}
        const labels=[save(key),note(key)]
        if(key.startsWith('books/'))labels.push(saveEdition('life-of-antony','ell'))
        for(const button of labels){
          const label=button.match(/aria-label="([^"]+)"/)?.[1]
          assert.ok(label?.startsWith(plain(button).trim()),label)
        }
      }
    }
  }finally{reader.order=[];reader.items={}}
})
