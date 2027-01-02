import test from 'node:test'
import assert from 'node:assert/strict'
import {initial,mergeBackups,parseBackup,maxText,startReading,stopTracking,toggleCompleted} from '../src/state.ts'
import {books,evenings,extras,guides,paths,people,routes,stopId,terms} from '../content/library.ts'
import {printOrder} from '../src/print.ts'
import {reader,parseShelf} from '../src/store.ts'
import {privacyHelp,resetPanel,shelf,shelfContents,trackerCsv} from '../src/shelf.ts'
import {firstEvenings,passage} from '../src/life.ts'
import {bookPage} from '../src/catalogue.ts'
import {pathPage} from '../src/journeys.ts'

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

test('Older shelves carry over active passages and completed books without turning browsing into reading',()=>{
  const data=initial()
  data.order=['books/life-of-antony','read/moses','lives/monica']
  data.items={'read/moses':{note:'a note'},'read/antony':{read:true},'books/life-of-antony':{marker:'p. 12',read:true}}
  data.positions={'read/antony':{y:400},'read/macrina':{y:58},'lives/monica':{y:200},'practices/theosis':{y:100}}
  data.cursors={'books/life-of-antony':'read/life-of-antony-2','paths/first-evenings':'lives/monica'}
  data.last='paths/desert/again'
  const r=parseShelf(JSON.stringify(data))
  assert.equal(r.items['read/macrina'].read,false)
  assert.equal(r.items['read/antony'].read,true)
  assert.equal(r.items['read/life-of-antony-2'].read,false)
  assert.equal(r.items['read/poemen-knees'].via,'paths/desert/again')
  assert.deepEqual(r.items['books/life-of-antony'],data.items['books/life-of-antony'])
  assert.deepEqual(r.items['read/moses'],data.items['read/moses'])
  assert.ok(!r.items['lives/monica']&&!r.items['practices/theosis'])
  assert.deepEqual(r.order,data.order)
  assert.deepEqual(r.positions,data.positions)
  stopTracking(r,'read/macrina')
  assert.ok(!r.items['read/macrina'])
  assert.deepEqual(parseShelf(JSON.stringify(r)),r)
})

test('An older shelf can find the same study paragraph without starting a reading or moving notes',()=>{
  const data=initial()
  const paragraph={y:1275,at:'section-1-p2',offset:-12,letter:14}
  data.positions={'lives/antony':paragraph,'lives/macrina':{y:1245,at:'section-0'},'read/macrina':{y:395,at:'text-3'},'lives/monica':{y:41}}
  data.items['lives/antony']={note:'By the gate'}
  data.order=['lives/antony']
  const restored=parseShelf(JSON.stringify(data))
  assert.deepEqual(restored.positions['read/antony'],paragraph)
  assert.deepEqual(restored.positions['read/macrina'],data.positions['read/macrina'])
  assert.deepEqual(restored.positions['lives/monica'],data.positions['lives/monica'])
  assert.deepEqual(restored.items,data.items)
  assert.deepEqual(restored.order,data.order)
  assert.deepEqual(parseShelf(JSON.stringify(restored)),restored)
})
test('Reading status follows one passage across visits, independently of saving, notes and positions',()=>{
  const key='read/poemen-knees', first='paths/desert/poemen-knees', again='paths/desert/again'
  try{
    reader.order=[key]
    reader.items[key]={note:'the old man’s knees'}
    reader.positions[first]={y:90}
    reader.positions[again]={y:380}
    assert.match(shelf(),/Reading Tracker/)
    assert.doesNotMatch(shelfContents(),/data-action="mark"/)
    startReading(reader,'poemen-knees',first)
    assert.match(shelfContents(),/>Started</)
    assert.match(pathPage('desert'),/data-status="read\/poemen-knees">Started</)
    toggleCompleted(reader.items[key])
    startReading(reader,'poemen-knees',again)
    const html=shelfContents()
    assert.equal(html.match(/data-action="mark"/g)?.length,1)
    assert.match(html,/>Completed</)
    assert.ok(html.includes('href="#/'+again+'"'))
    assert.match(passage('poemen-knees'),/data-status="read\/poemen-knees">Completed</)
    toggleCompleted(reader.items[key])
    startReading(reader,'poemen-knees')
    assert.match(shelfContents(),/>Started</)
    assert.doesNotMatch(shelfContents(),/paths\/desert\/again/)
    stopTracking(reader,key)
    assert.doesNotMatch(shelfContents(),/data-action="mark"/)
    assert.deepEqual(reader.items[key],{note:'the old man’s knees'})
    assert.deepEqual(reader.order,[key])
    assert.equal(reader.positions[again].y,380)
    assert.equal(reader.positions[first].y,90)
  }finally{Object.assign(reader,initial())}
})

test('The tracker and lists distinguish a passage, a sitting and the whole book',()=>{
  try{
    startReading(reader,'antony')
    startReading(reader,'life-of-antony-1')
    toggleCompleted(reader.items['read/antony'])
    assert.match(firstEvenings(),/data-status="read\/antony">Completed</)
    assert.match(bookPage('life-of-antony'),/data-status="read\/life-of-antony-1">Started</)
    assert.ok(!reader.items['books/life-of-antony'])
    assert.match(shelfContents('started'),/href="#\/read\/life-of-antony-1"/)
    assert.doesNotMatch(shelfContents('completed'),/href="#\/read\/life-of-antony-1"/)
    reader.items['books/life-of-antony']={read:true}
    assert.match(shelfContents('completed'),/Whole book/)
    assert.equal(reader.items['read/life-of-antony-1'].read,false)
    assert.doesNotMatch(printOrder('shelf',['read/antony']),/Started|Completed|Reading Tracker/)
  }finally{Object.assign(reader,initial())}
})

test('Checked backups retain completion and cannot redirect a reading link to a different passage',()=>{
  const a=initial(),b=initial()
  startReading(a,'poemen-knees','paths/desert/again')
  startReading(b,'poemen-knees')
  b.items['read/poemen-knees'].read=true
  const merged=mergeBackups(a,b)
  assert.equal(merged.items['read/poemen-knees'].read,true)
  assert.equal(merged.items['read/poemen-knees'].via,'paths/desert/again')
  assert.equal(mergeBackups(b,a).items['read/poemen-knees'].via,undefined)
  assert.deepEqual(parseShelf(JSON.stringify(merged)),merged)
  for(const invalid of [{via:'https://example.org'},{via:'paths/desert/again?note=mine'},{updated:-1},{updated:'today'}]){
    assert.throws(()=>parseBackup(JSON.stringify({...a,items:{'read/antony':{read:false,...invalid}}})))
  }
  try{
    reader.items['read/antony']={read:false,via:'paths/desert/again'}
    assert.ok(shelfContents().includes('href="#/read/antony"'))
    assert.ok(!shelfContents().includes('href="#/paths/desert/again"'))
  }finally{Object.assign(reader,initial())}
})

test('The tracker export follows the complete reading order and keeps notes and places private',()=>{
  const base='http://127.0.0.1:4189/'
  try{
    reader.order=['books/life-of-antony']
    reader.items={
      'books/life-of-antony':{note:'Margin note',marker:'Library bookmark'},
      'read/poemen-knees':{read:false,via:'paths/desert/again',updated:1000,note:'Private note'},
      'read/teresa-jugs':{read:false,updated:2000},
      'read/life-of-antony-1':{read:true,updated:3000},
      'books/confessions':{read:true},
      'read/outside-edition':{read:true,via:'paths/desert/again'}
    }
    reader.positions['read/teresa-jugs']={y:123456,at:'text-88'}
    const before=structuredClone(reader)
    assert.match(shelf('teresa'),/data-action="export-tracker"/)
    const csv=trackerCsv(base)
    const lines=csv.trimEnd().split('\r\n')
    assert.equal(lines.length,6)
    assert.match(lines[0],/^\uFEFF"Title","Reading","Path","Status","Last activity \(UTC\)","Link"$/)
    assert.match(lines[1],/"Teresa of Ávila · No more little jugs, thank you","Passage","","Started"/)
    assert.match(lines[2],/"The school of the desert","Started","1970-01-01T00:00:01.000Z"/)
    assert.ok(lines[2].endsWith('"'+base+'#/paths/desert/again"'))
    assert.match(lines[3],/"Sitting 1","","Completed"/)
    assert.match(lines[4],/"Whole book","","Completed","",/)
    assert.match(lines[5],/"read\/outside-edition","Passage","","Completed","",""$/)
    assert.doesNotMatch(csv,/Margin note|Library bookmark|Private note|123456|text-88|#\/books\/life-of-antony/)
    assert.deepEqual(reader,before)
  }finally{Object.assign(reader,initial())}
})

test('Each shelf section has its own entries, including notes on both saved and unsaved titles',()=>{
  try{
    const book='books/life-of-antony',reading='read/antony',other='read/therese'
    reader.order=[book,reading]
    reader.items={
      [book]:{note:'A margin note',marker:'Page 98'},
      [reading]:{read:true},
      [other]:{note:'A separate <note>',read:false}
    }
    const tracker=shelf(),saved=shelf('','saved'),notes=shelf('','notes')
    for(const [html,path] of [[tracker,'shelf'],[saved,'shelf/saved'],[notes,'shelf/notes']]){
      assert.equal(html.match(/aria-current="page"/g)?.length,1)
      assert.ok(html.includes('href="#/'+path+'" aria-current="page"'))
      assert.equal(html.match(/<section class="shelf-section/g)?.length,1)
      assert.match(html,/data-action="import"[^>]*>Import backup<\/button>\s*<button [^>]*data-action="reset"/)
      assert.match(html,/data-action="shelf-privacy"[^>]*aria-haspopup="dialog"[^>]*aria-label="Privacy &amp; backups"/)
      assert.doesNotMatch(html,/shelf-data|<summary>Privacy|Your shelf is stored/)
    }
    assert.match(privacyHelp.body,/Clearing site data/)
    assert.equal(tracker.match(/data-action="mark"/g)?.length,2)
    assert.doesNotMatch(tracker,/A margin note|Page 98|data-action="print"/)
    assert.equal(saved.match(/class="shelf-row"/g)?.length,2)
    assert.match(saved,/data-action="print"/)
    assert.match(saved,/data-action="down"/)
    assert.doesNotMatch(saved,/A margin note|Page 98|read\/therese|data-action="mark"/)
    assert.equal(notes.match(/class="shelf-row"/g)?.length,2)
    assert.equal(notes.match(/A margin note/g)?.length,1)
    assert.match(notes,/Page 98/)
    assert.match(notes,/A separate &lt;note&gt;/)
    assert.doesNotMatch(notes,/data-action="(?:print|down|up|mark)"/)
    assert.equal(printOrder('shelf/notes',reader.order),printOrder('shelf/saved',reader.order))
  }finally{Object.assign(reader,initial())}
})

test('Shelf search counts matches across sections while keeping the saved order and full tracker',()=>{
  try{
    reader.order=['books/confessions','read/antony']
    reader.items={'books/confessions':{marker:'Page 22'},'read/antony':{read:true},'read/moses':{read:false,note:'Page 22'}}
    const before=structuredClone(reader)
    const saved=shelfContents('page 22','saved')
    assert.match(saved,/Reading Tracker <span>1<\/span>/)
    assert.match(saved,/Saved Titles <span>1<\/span>/)
    assert.match(saved,/Notes &amp; Bookmarks <span>2<\/span>/)
    assert.match(saved,/href="#\/books\/confessions"/)
    assert.doesNotMatch(saved,/data-action="(?:down|up)"|href="#\/read\//)
    assert.match(shelfContents('page 22'),/href="#\/read\/moses"/)
    assert.match(shelfContents('zzzzz','notes'),/No matching notes or bookmarks/)
    assert.equal(trackerCsv('http://127.0.0.1:4189/').trimEnd().split('\r\n').length,3)
    assert.deepEqual(reader,before)
  }finally{Object.assign(reader,initial())}
})

test('My Shelf offers separate downloads and a cancellable reset even when empty',()=>{
  const html=shelf()
  for(const action of ['export','export-tracker','export-pdf','reset'])assert.ok(html.includes('data-action="'+action+'"'))
  for(const format of ['CSV','PDF'])assert.ok(html.includes('aria-label="'+format+' export of Reading Tracker"'))
  assert.doesNotMatch(html,/data-action="confirm-reset"/)
  assert.match(resetPanel(),/autofocus>Cancel<\/button>/)
  assert.match(resetPanel(),/data-action="confirm-reset"/)
  assert.equal(trackerCsv('http://127.0.0.1:4189/').trimEnd().split('\r\n').length,1)
})
