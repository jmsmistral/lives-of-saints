import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {guides, extras, passageBooks, reading, stops} from '../content/library.ts'
import {beforeText, textualNotes} from '../content/local.ts'
import {readingHtml} from '../src/life.ts'
import {esc, roman, sourceLinks} from '../src/shared.ts'
import {printOrder} from '../src/print.ts'

const work='interior-castle'
const rows:[string,string][]=JSON.parse(readFileSync('public/text/castle.json','utf8'))
const parts=guides[work]
const shorter=Object.keys(extras).filter(k=>extras[k].reading.local?.[0]==='castle')
const openings=[38,45,59,70,78,88,98,104,119,129,138,147,154,165,174,187,198,206,216,228,236,247,252,261,269,278,286]

test('Stanbrook headings, numbered paragraphs and first pages agree across the seven mansions',()=>{
  const counts=[[12,22],[20],[15,19],[13,8,13],[10,13,12,12],[27,15,27,22,14,15,19,12,21,7,12],[16,15,14,24]]
  const heads=counts.flatMap((chapters,m)=>chapters.flatMap((n,c)=>{
    const id=roman(m+1)+'.'+roman(c+1).toLowerCase()
    return [id,...Array.from({length:n},(_,i)=>id+' · §'+(i+1))]
  }))
  assert.deepEqual(rows.map(([h])=>h),['Preface',...heads,'Epilogue'])
  assert.equal(parts.length,59)
  let at=0, page=35
  for(const [index,{reading:r,skip}] of parts.entries()){
    const [id,from,to]=r.local!
    assert.equal(id,'castle')
    assert.equal(from,at)
    assert.equal(r.source,'avStan')
    const [a,b=a]=r.span.split(' ').at(-1)!.split('–').map(Number)
    // The separate editor’s note occupies pp. 171 to part of p. 174.
    if(from===226)assert.deepEqual([page,a],[170,174])
    else assert.ok(a===page||a===page+1,r.span)
    page=b
    at=to+1
    if(skip){
      assert.equal(stops[skip[0]].book,work)
      assert.ok(stops[skip[0]].index>index)
    }
  }
  assert.equal(page,300)
  assert.equal(at,rows.length)
  assert.deepEqual(parts.filter(p=>/^[IV]+\.[ivx]+$/.test(rows[p.reading.local![1]][0]))
    .map(p=>Number(p.reading.anchor?.slice(5))-6),openings)
})

test('the short readings and full guide use the same locators, spelling and file page offset',()=>{
  assert.equal(shorter.length,12)
  for(const key of shorter)assert.equal(passageBooks[key],work,key)
  for(const r of [...parts.map(p=>p.reading),...shorter.map(reading)]){
    const [,from,to]=r.local!
    const [chapter,start='1']=rows[from][0].split(' · §')
    const [endChapter,end]=rows[to][0].split(' · §')
    assert.equal(chapter,endChapter)
    const prefix=end?chapter+' · '+(start===end?'Paragraph '+start:'Paragraphs '+start+'–'+end):chapter
    assert.ok(r.span.startsWith(prefix+' · p'),r.span)
    assert.equal(r.anchor,'page='+(6+Number(r.span.split(' ').at(-1)!.split('–')[0])))
    const html=readingHtml(r,rows)
    assert.doesNotMatch(html,/\]\(#\//)
    assert.equal(html.match(/class="chapter-argument"/g)?.length??0,/^[IV]+\.[ivx]+$/.test(rows[from][0])?1:0,r.span)
    if(from<=451&&to>=451)assert.match(beforeText(r),/Jewish people/)
    if(from<=423&&to>=423){
      assert.ok(html.includes('Why the brackets?'))
      assert.ok(sourceLinks(r).includes('pdf#page=319'))
    }
  }
  assert.match(rows[145][1],/religious books/)
  assert.match(rows[369][1],/act with perfect truth/)
  assert.match(rows[423][1],/^\[The fact is,.+strength\.\]$/s)
  assert.match(rows[443][1],/practise this/)
  assert.match(rows[457][1],/Vigil of St. Andrew/)
})

test('chapter arguments, marginal readings, illustrations and alternatives stay with their sitting',()=>{
  const order=printOrder('books/'+work).replace(/<[^>]+>/g,'').replaceAll('&nbsp;',' ')
  const section=(i:number)=>readingHtml(parts[i-1].reading,rows)
  assert.match(section(1),/class="monogram">IHS/)
  assert.match(section(32),/avila-print.jpg/)
  assert.match(section(57),/avila-kitchen.jpg/)
  assert.match(section(59),/class="monogram">IHS/)
  assert.deepEqual([422,423,425].map(i=>textualNotes.castle[i][0]),['A desire to go on living','Why the brackets?','A letter and a scrap of paper'])
  for(const part of parts){
    assert.ok(order.includes(esc(part.pause)),part.title)
    if(part.skip)assert.ok(order.includes(esc(part.skip[1])),part.title)
  }
})
