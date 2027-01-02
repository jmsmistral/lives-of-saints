import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {books,evenings,extras,guides,lives,people,reading,routes,stops,sourceHref,sources} from '../content/library.ts'
import {portraits} from '../content/portraits.ts'
import {companionForBook} from '../content/companions.ts'
import {firstEvenings,front,home,life,passage,readingHtml} from '../src/life.ts'
import {route} from '../src/route.ts'
import {reader} from '../src/store.ts'
import {shelfContents} from '../src/shelf.ts'
import {initial,parseBackup,startReading} from '../src/state.ts'
import {printOrder} from '../src/print.ts'
import {esc,note,save,saveEdition,recognition} from '../src/shared.ts'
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
test('Life dates use numeric centuries and closed en dashes without adding precision',()=>{
  assert.equal(lives.antony.dates,'c. 251–356')
  assert.equal(lives.dositheos.dates,'6th century')
  assert.equal(lives['peter-korisa'].dates,'12th–13th centuries (uncertain)')
  assert.equal(lives.syncletica.dates,'4th century (traditional)')
  assert.equal(lives['marina-xu'].dates,'Died 1900')
  assert.equal(lives['jacob-atka'].dates,'1802 or 1804–1864')
  for(const {dates,name} of people){
    assert.doesNotMatch(dates,/\s–|–\s|\d-\d|\?|^died |\b[a-zA-Z]+ centur(?:y|ies)\b/,name)
  }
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
    for(const id of readings){
      assert.ok(list.includes('href="#/read/'+id+'"><span>'+esc(extras[id].title)+'</span>'),id)
      assert.ok(list.includes('data-status="read/'+id+'"'),id)
    }
  }
})
test('Further reading identifies the work and elder for numbered passages in editorial order',()=>{
  const groups=(id:string)=>[...life(lives[id]).matchAll(/<h3 class="passage-source">([^<]+)<\/h3>/g)].map(m=>m[1])
  const sayings=books.sayings.title+' · '
  assert.deepEqual(groups('antony'),[sayings+'Antony','Seven Letters','Desert Ascetics of Egypt'])
  assert.deepEqual(groups('dorotheos').filter(t=>t.startsWith(sayings)),[sayings+'Isaac of Thebes',sayings+'Ammonas'])
  assert.deepEqual(groups('gregory-tatev'),[])
  const numbers=[...life(lives.antony).matchAll(/<span class="passage-number">([^<]+)<\/span>/g)].map(m=>m[1])
  assert.deepEqual(numbers,[
    '1–3','4–9','10–12','13','14–17','18–19','20–21','22–25','26–28','29','30–33','34–38',
    'I.6','II.5','II.9','VI.1','VI.4'
  ])
})
test('Every life has an independent portrait with feast days, all books and sources',()=>{
  assert.equal(icon('arrow').replace('i-arrow','i-external'),icon('external'))
  assert.deepEqual(Object.keys(portraits).sort(),Object.keys(lives).sort())
  for(const key of ['opening','legacy','before','bridge'] as const){
    assert.equal(new Set(people.map(p=>portraits[p.id][key])).size,people.length,key)
  }
  for(const p of people){
    const page=life(p), id=p.id, key='lives/'+id, portrait=portraits[id]
    for(const text of [esc(portrait.opening),esc(portrait.legacy),recognition(p),save(key),note(key),'id="evidence"','href="#/read/'+id+'"']){
      assert.ok(page.includes(text),id+' · '+text.slice(0,40))
    }
    for(const book of p.books){
      assert.ok(page.includes('href="#/books/'+book+'"'),book)
    }
    const anchors=[...p.evidence.map(([id])=>id),...p.books.flatMap(id=>books[id].editions.map(([key])=>key))]
    const sources=page.slice(page.indexOf('id="evidence"'))
    for(const source of anchors)assert.ok(sources.includes(esc(sourceHref(source).split('#')[0])),id+' · '+source)
    assert.doesNotMatch(page,/id="after"|id="section-0"|Post-passage reflection|data-action="mark"/,id)
    assert.ok(!page.includes(esc(portrait.before)),id)
    assert.ok(!page.includes(esc(portrait.bridge)),id)
  }
})
test('Each opening passage contains its own two introductions, full study and reading controls in order',()=>{
  for(const {id,sections,reading:r} of people){
    const html=passage(id), portrait=portraits[id]
    const positions=['id="before"',esc(portrait.before),r.local?'class="original prose"':'class="retelling prose"',
      'id="after"',esc(portrait.bridge),...sections.map((_,i)=>'id="section-'+i+'"'),
      'For this evening · A suggestion','class="actions finish"'].map(token=>html.indexOf(token))
    assert.ok(positions.every((at,i)=>at>0&&(!i||at>positions[i-1])),id)
    assert.ok(html.includes('href="#/lives/'+id+'"')&&html.includes('data-key="after"'),id)
    assert.ok(html.includes(save('read/'+id))&&html.includes(note('read/'+id)),id)
    assert.equal(!!portrait.retelling,!r.local,id)
    if(r.lead&&!r.local){
      const warning=html.indexOf('class="before-text"')
      const external='href="'+esc(sourceHref(r.source,r.anchor))+'" class="under" target="_blank"'
      assert.ok(warning>0&&warning<html.indexOf(external),id)
    }
    if(portrait.retelling){
      assert.ok(html.includes(esc(portrait.retelling.split('\n')[0])),id)
      assert.match(plain(html),/An editorial retelling[\s\S]+(?:Open original passage|Download PDF)/,id)
    }
    assert.ok(!html.includes(esc(portrait.opening)),id)
    assert.doesNotMatch(html,/#\/lives\/[^"]+\/after|\]\(#\//,id)
  }
})
test('First Evenings pairs each plain name link with a labelled reading and its full citation',()=>{
  const entries=firstEvenings().split('<div class="evening">').slice(1)
  assert.equal(entries.length,evenings.length)
  for(const [i,id] of evenings.entries()){
    const p=lives[id], s=sources[p.reading.source], row=entries[i]
    assert.ok(row.includes('href="#/lives/'+id+'">'+esc(p.name)+'</a>'),id)
    assert.ok(row.includes('Passage reading</span> <a class="passage-link" href="#/read/'+id+'">'+esc(p.title)+'</a>'),id)
    assert.ok(row.includes('<cite>'+esc(s.title)+'</cite>'),id)
    assert.ok(plain(row).includes(esc(s.by+' · '+s.title+' · '+p.reading.span)),id)
  }
})
test('First Evenings reflections follow the reading in place',()=>{
  const intro=firstEvenings()
  assert.match(intro,/Post-passage reflection/)
  assert.match(intro,/Read together/)
  for(const id of evenings){
    const scene=passage(id)
    const head=scene.split('<h1>')[0]
    assert.ok(head.includes('href="#/paths/first-evenings">The First Evenings</a><a class="text-link" href="#/lives/'+id+'">'+lives[id].name+'</a><span class="life-dates">'),id)
    const details=scene.indexOf('class="duration"'),guide=scene.indexOf('class="reading-guide"')
    assert.ok(details>0&&details<guide&&guide<scene.indexOf('Post-passage reflection'),id)
    assert.ok(scene.indexOf('id="after"')>guide,id)
  }
  const opening=life(lives.antony)
  const first=opening.indexOf('href="#/read/antony"')
  assert.ok(first>0&&first<opening.indexOf('href="#/books/life-of-antony"'))
  for(const cue of ['Antony of Egypt','The whole Life','Free in this edition','Moses of Scetis'])assert.ok(plain(opening).includes(cue),cue)
  assert.ok(plain(passage('antony')).includes('Sections 3–4'))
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
    assert.doesNotMatch(html,/§|undefined|\]\(#\//,id)
    for(const [,href] of html.matchAll(/href="#\/([^"]*)"/g))assert.notEqual(route(href).section,'missing',id+' → '+href)
  }
  assert.throws(()=>readingHtml(lives.antony.reading,[]))
  const headings=(id:string)=>{
    const r=reading(id)
    const html=readingHtml(r,files.get(r.local![0])!)
    return [...html.matchAll(/<h3 [^>]*>(.*?)<\/h3>/g)].map(m=>plain(m[1]))
  }
  assert.deepEqual(headings('antony'),['Section 3','Section 4'])
  assert.equal(headings('teresa')[0],'Chapter VIII Section 6')
  assert.equal(headings('teresa-bee')[0],'I.ii Paragraph 8')
  assert.equal(headings('stylite-1')[2],'Section 3 p. 22')
  assert.equal(headings('symeon-scribe')[0],'Sections 33–34')
  assert.equal(headings('matthew-50-1')[0],'Section 1 Reading 1')
  const prayer=readingHtml(lives.monica.reading,files.get('confessions')!)
  assert.match(prayer,/IX\.33[\s\S]*?<details id="intervening"[\s\S]*?IX\.34[\s\S]*?IX\.36[\s\S]*?<\/details>[\s\S]*?IX\.37/)
  const printed=printOrder('paths/first-evenings')
  assert.match(plain(printed),/Book IX · Chapters 11–12, then paragraph 37/)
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
