import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {guides,lives,passageBooks,reading,sourceHref} from '../content/library.ts'
import {beforeText,credits,plates,textualNotes} from '../content/local.ts'
import {readingHtml} from '../src/life.ts'
import {esc,sourceLinks} from '../src/shared.ts'

const book='lyon-letter'
const parts=guides[book]
const rows:[string,string][]=JSON.parse(readFileSync('public/text/lyon.json','utf8'))
const pdf=(n:number)=>'page='+(62+n)

test('the entire Lyon sequence in Lake includes both ends of the frame, the delayed extract and the letter to Rome',()=>{
  assert.match(rows[0][1],/^Soter, the bishop/)
  assert.match(rows.at(-1)![1],/under Antoninus\.$/)
  assert.match(credits.lyon,/do not survive here in full/)
  const filled=rows.slice(1).flatMap(([title])=>{
    const [ch,verses]=title.split('.')
    const [a,b=a]=verses.split('–').map(Number)
    return Array.from({length:b-a+1},(_,i)=>ch+'.'+(i+a))
  })
  assert.deepEqual(filled,Object.entries({I:63,II:8,III:4,IV:3}).flatMap(([c,n])=>Array.from({length:n},(_,i)=>c+'.'+(i+1))))
  assert.match(rows[29][1],/Alcibiades/)
  assert.match(rows[31][1],/Father Eleutherus/)
  assert.deepEqual(parts.map(p=>p.reading.anchor),[405,409,413,415,423,425,429,435,437,441,443].map(pdf))
  let cursor=0
  for(const {reading:r,skip} of parts){
    const [file,from,to]=r.local!
    assert.equal(file,'lyon')
    assert.equal(cursor,from)
    assert.equal(r.source,'blLakePdf')
    assert.ok(beforeText(r))
    assert.ok(sourceLinks(r).includes(esc(sourceHref(r.source,r.anchor))))
    const rendered=readingHtml(r,rows)
    assert.doesNotMatch(rendered,/\]\(#\//)
    for(let i=from;i<=to;i++){
      const note=textualNotes.lyon[i]
      if(note)assert.ok(rendered.includes(esc(note[0])))
    }
    if(skip)assert.ok(reading(skip[0]).local![1]>to)
    cursor=to+1
  }
  assert.equal(cursor,rows.length)
})

test('the shorter scene preserves the two confessions and its hidden interval without changing the guide',()=>{
  const r=lives.blandina.reading
  assert.equal(passageBooks.blandina,book)
  assert.equal(r.anchor,pdf(413))
  assert.deepEqual(r.local,['lyon',7,16])
  const body=readingHtml(r,rows)
  const first=body.indexOf('they themselves confessed')
  const second=body.indexOf('I am a Christian woman')
  const fold=body.indexOf('id="intervening"')
  const interval=body.indexOf('Sanctus also himself')
  const close=body.lastIndexOf('</details>',body.indexOf('id="text-16"'))
  assert.ok(first>0&&first<second&&second<fold&&fold<interval&&interval<close)
  assert.ok(body.indexOf('with their outward eyes')>close)
  assert.equal(plates.lyon[8],'lyon-confession')
  assert.match(body,/Χριστιανή εἰμι/)
  assert.match(body,/Χριστιανός εἰμι/)
  assert.equal(reading('lyon-witnesses').anchor,pdf(437))
  assert.equal(reading('lyon-alcibiades').anchor,pdf(441))
  assert.deepEqual(lives.blandina.recognition.map(a=>a[1]),['lyonFeast','blPil'])
  assert.match(sourceLinks(reading('lyon-sister')),/page=20/)
})
