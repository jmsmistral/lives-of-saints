import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {books,evenings,extras,guides,lives,people,reading,routes,stops} from '../content/library.ts'
import {companionForBook} from '../content/companions.ts'
import {firstEvenings,front,home,life,passage,readingHtml} from '../src/life.ts'
import {route} from '../src/route.ts'
import {reader} from '../src/store.ts'
import {shelfContents} from '../src/shelf.ts'
import {initial,parseBackup,startReading} from '../src/state.ts'
import {printOrder} from '../src/print.ts'
import {note,save,saveEdition} from '../src/shared.ts'
import {icon} from '../src/icons.ts'

const plain=(html:string)=>html.replace(/<[^>]*>/g,'').replaceAll('&nbsp;',' ')

test('Home is a stable guide, including for a returning reader',()=>{
  const guide=home()
  for(const key of ['paths','paths/first-evenings','lives','books','practices','about','shelf']){
    assert.ok(guide.includes('href="#/'+key+'"'),key)
  }
  for(const cue of ['Catholic and Orthodox','Post-passage reflection','Read together','Reading Tracker','Started','Mark as completed']){
    assert.ok(plain(guide).includes(cue),cue)
  }
  assert.doesNotMatch(guide,/reading-ticket|Your place|data-action=|href="#\/(read|lives|books)\//)
  try{
    reader.last='paths/desert/again'
    reader.cursors['paths/desert']=reader.last
    reader.items['read/antony']={read:true,note:'A private note'}
    assert.equal(home(),guide)
  }finally{Object.assign(reader,initial())}
})
test('Each life opens with its dates beneath the name, including uncertain dates and companion lives',()=>{
  for(const p of people){
    const page=front(p).replaceAll('&nbsp;',' ')
    assert.ok(p.dates.trim(),p.name)
    assert.equal(page.match(/<\/h1>\s*<div class="life-context"><span class="life-dates">([^<]+)<\/span>/)?.[1],p.dates,p.name)
    assert.ok(!page.slice(0,page.indexOf('<h1')).includes(p.dates),p.name)
    const header=passage(p.id).split('<h1>')[0]
    assert.equal(header.match(/<span class="life-dates">([^<]+)<\/span>/)?.[1].replaceAll('&nbsp;',' '),p.dates,p.name)
  }
  const dates=[...firstEvenings().matchAll(/<\/h3>\s*<span class="life-dates">([^<]+)<\/span>/g)]
  assert.deepEqual(dates.map(match=>plain(match[1])),evenings.map(id=>lives[id].dates))
})
test('Further reading lists every additional passage on each life without a disclosure',()=>{
  for(const p of people){
    const readings=Object.keys(extras).filter(k=>k!=='return'&&extras[k].person===p.id)
    const html=life(p)
    assert.doesNotMatch(html,/>(?:Read a little further|A book to follow)\s*</,p.id)
    const list=html.match(/<nav class="more-passages" aria-label="Further reading">[\s\S]*?<\/nav>/)?.[0]??''
    if(!readings.length){assert.equal(list,'',p.id);continue}
    assert.match(list,/>Further reading</)
    assert.doesNotMatch(list,/<details|<summary|<[^>]+\shidden\b/)
    assert.doesNotMatch(list,/i-arrow|i-external/,p.id)
    const links=[...list.matchAll(/href="#\/read\/([^"]+)"/g)].map(m=>m[1])
    assert.equal(links.length,readings.length,p.id)
    if(p.deeper[2])assert.equal(links[0],p.deeper[2],p.id)
    assert.deepEqual(links.sort(),readings.sort(),p.id)
    for(const id of readings)assert.ok(list.includes('data-status="read/'+id+'"'),id)
  }
})
test('Forward links use the diagonal arrow while the life keeps its reading and essay',()=>{
  assert.equal(icon('arrow').replace('i-arrow','i-external'),icon('external'))
  for(const p of people){
    const opening=front(p)
    assert.match(opening,/Read the passage/,p.name)
    assert.doesNotMatch(opening,/data-action="after"|Post-passage reflection/,p.name)
    assert.match(life(p),/id="after"[\s\S]*?Post-passage reflection/,p.name)
  }
})
test('First Evenings passages link to the reflections and the life still offers the whole work',()=>{
  const intro=firstEvenings()
  assert.match(intro,/Post-passage reflection/)
  assert.match(intro,/Read together/)
  for(const id of evenings){
    const page=life(lives[id])
    assert.ok(intro.includes('href="#/lives/'+id+'"')&&intro.includes('href="#/read/'+id+'"'))
    assert.match(page,/id="after"/)
    const scene=passage(id)
    const head=scene.split('<h1>')[0]
    assert.ok(head.includes('href="#/paths/first-evenings">The First Evenings</a><a class="text-link" href="#/lives/'+id+'">'+lives[id].name+'</a><span class="life-dates">'),id)
    const details=scene.indexOf('class="duration"'),guide=scene.indexOf('class="reading-guide"')
    assert.ok(details>0&&details<guide&&guide<scene.indexOf('Post-passage reflection'),id)
    const reflection='href="#/lives/'+id+'/after"'
    assert.ok(scene.includes(reflection)&&scene.indexOf(reflection)<scene.indexOf('class="actions finish"'))
    assert.ok(scene.lastIndexOf(reflection)>scene.indexOf('class="actions finish"'))
  }
  const opening=life(lives.antony)
  const first=opening.indexOf('href="#/read/antony"')
  assert.ok(first>0&&first<opening.indexOf('href="#/books/life-of-antony"'))
  for(const cue of ['Antony of Egypt','The whole Life','§§3–4','Free in this edition','Moses of Scetis'])assert.ok(plain(opening).includes(cue),cue)
  for(const key of Object.keys(guides)){
    const related=people.filter(p=>p.books.includes(key))
    if(related.length!==1)assert.ok(related.some(p=>p.id===companionForBook[key]),key)
  }
  for(const [work,id] of Object.entries(companionForBook))assert.ok(guides[work]&&lives[id].books.includes(work))
})
test('Every reading, book and path visit has a working link in the Reading Tracker',()=>{
  const readings=[...Object.keys(lives),...Object.keys(extras),...Object.keys(stops)].map(id=>'read/'+id)
  const visits=Object.values(routes).flatMap(v=>v.steps.map(s=>s.key))
  try{
    for(const k of [...readings,...visits,...Object.keys(books).map(key=>'books/'+key)]){
      const {read,visit}=route(k)
      if(read)startReading(reader,read,visit?.step.key)
      else reader.items[k]={read:true}
      const html=shelfContents()
      assert.ok(html.includes('href="#/'+k+'"'),k)
      assert.ok(html.includes(read?'>Started<':'>Completed<'),k)
      assert.doesNotMatch(html,/undefined|\]\(#\//)
      reader.items={}
    }
  }finally{Object.assign(reader,initial())}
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
