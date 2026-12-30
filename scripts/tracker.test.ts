import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {books,extras,guides,lives,nameFor,reading,stops} from '../content/library.ts'
import {initial,startReading,stopTracking,toggleCompleted} from '../src/state.ts'
import {reader} from '../src/store.ts'
import {progressHelp,shelfContents,trackerReport} from '../src/shelf.ts'
import {readingProgress} from '../src/tracker.ts'
import {trackerPdf} from '../src/tracker-pdf.ts'

const readings=[...Object.keys(lives),...Object.keys(extras),...Object.keys(stops)].map(id=>'read/'+id)
const volumes=Object.keys(books).map(id=>'books/'+id)
const units=[...readings,...volumes.filter(k=>!guides[k.slice(6)])]

test('The shelf keeps the count visible and offers an information dialog for the explanation',()=>{
  const html=shelfContents()
  assert.ok(html.includes('0 of '+units.length.toLocaleString('en-GB')+' readings completed'))
  assert.match(html,/data-action="progress-info"[^>]*aria-haspopup="dialog"[^>]*aria-label="How reading progress is counted"/)
  assert.doesNotMatch(html,/Each passage counts once|<details id="progress-count"/)
  assert.match(progressHelp.body,/Each passage counts once/)
  assert.match(progressHelp.body,/Only completed readings count/)
})

test('Progress counts completed readings once, independently of the path, notes and shelf search',()=>{
  try{
    reader.items={'read/antony':{note:'A note'},'read/outside-edition':{read:true}}
    startReading(reader,'poemen-knees','paths/desert/again')
    assert.deepEqual(readingProgress(reader.items),{completed:0,total:units.length,label:'0%'})
    toggleCompleted(reader.items['read/poemen-knees'])
    startReading(reader,'poemen-knees')
    const {completed,label}=readingProgress(reader.items)
    assert.equal(completed,1)
    assert.notEqual(label,'0%')
    assert.ok(shelfContents('no such title').includes('id="library-progress" value="1" max="'+units.length+'"'))
    stopTracking(reader,'read/poemen-knees')
    assert.equal(readingProgress(reader.items).completed,0)
  }finally{Object.assign(reader,initial())}
})

test('A complete guide covers all sittings and preserves individual marks when undone',()=>{
  const items=initial().items
  items['read/life-of-antony-1']={read:true}
  items['books/life-of-antony']={read:true}
  assert.equal(readingProgress(items).completed,guides['life-of-antony'].length)
  toggleCompleted(items['books/life-of-antony'])
  assert.equal(readingProgress(items).completed,1)
  items['books/sayings']={read:true}
  assert.equal(readingProgress(items).completed,2)
})

test('Full progress follows the current catalogue and only reaches 100% at the last reading',()=>{
  const items=initial().items
  for(const key of units)items[key]={read:true}
  assert.deepEqual(readingProgress(items),{completed:units.length,total:units.length,label:'100%'})
  for(const key of volumes)items[key]={read:true}
  assert.equal(readingProgress(items).completed,units.length)
  try{
    lives['test-addition']={...lives.antony,id:'test-addition'}
    const next=readingProgress(items)
    assert.equal(next.total,units.length+1)
    assert.equal(next.completed,units.length)
    assert.notEqual(next.label,'100%')
    items['read/test-addition']={read:true}
    assert.equal(readingProgress(items).label,'100%')
  }finally{delete lives['test-addition']}
})

test('Every tracker title links to its reading or book and carries the recorded saint names and dates',()=>{
  try{
    const keys=[...readings,...volumes]
    for(const key of keys)reader.items[key]={read:true}
    const {entries}=trackerReport()
    assert.equal(entries.length,keys.length)
    entries.forEach(({title,saints,target,passages},i)=>{
      assert.equal(target,keys[i])
      assert.equal(title,nameFor(target))
      assert.ok(saints.length&&saints.every(s=>s.name&&s.dates),target)
      for(const id of passages)assert.ok(reading(id),id)
    })
    const sayings=entries.find(row=>row.target==='books/sayings')!
    assert.ok(sayings.saints.length>1&&sayings.passages.includes('poemen-knees'))
  }finally{Object.assign(reader,initial())}
})

test('PDF uses the site fonts and links to the last path visit and individual sittings, keeping notes private',async()=>{
  const base='http://127.0.0.1:4189/'
  try{
    reader.items={
      'read/poemen-knees':{read:false,via:'paths/desert/again',note:'Private note'},
      'books/confessions':{read:true,marker:'Private bookmark'},
      'read/outside-edition':{read:true}
    }
    reader.positions['read/poemen-knees']={at:'private-position',y:125}
    const snapshot=structuredClone(reader)
    const report=trackerReport()
    assert.doesNotMatch(JSON.stringify(report),/Private note|Private bookmark|private-position/)
    assert.deepEqual(report.entries[0].saints,[{name:lives.poemen.name,dates:lives.poemen.dates}])
    assert.equal(report.entries[1].passages.length,guides.confessions.length)
    assert.equal(report.entries[2].target,'')
    const bytes=await trackerPdf(report,base,async file=>readFileSync('public/fonts/tracker/'+file,'base64'))
    const pdf=Buffer.from(bytes).toString('latin1')
    assert.ok(pdf.startsWith('%PDF-'))
    for(const font of ['EBGaramond-Reader','CormorantGaramond-Reader','SourceSans3-Regular']){
      assert.ok(pdf.includes('/BaseFont /'+font))
    }
    assert.equal(pdf.match(/\/FontFile2 /g)?.length,3)
    for(const key of ['paths/desert/again','books/confessions','read/confessions-1','read/confessions-'+guides.confessions.length]){
      assert.ok(pdf.includes('/URI ('+base+'#/'+key+')'),key)
    }
    assert.doesNotMatch(pdf,/outside-edition/)
    assert.deepEqual(reader,snapshot)
  }finally{Object.assign(reader,initial())}
})
