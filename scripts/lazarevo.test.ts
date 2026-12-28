import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {books,evenings,guides,passageBooks,reading,selections,year} from '../content/library.ts'
import {credits,textualNotes} from '../content/local.ts'
import {readingHtml} from '../src/life.ts'
import {printOrder} from '../src/print.ts'

const rows:[string,string,string][]=JSON.parse(readFileSync('public/text/lazarevo.json','utf8'))
test('Juliana has three distinct entry points, including the original programme and annual route',()=>{
  assert.equal(evenings[3],'juliana')
  assert.equal(reading('juliana').source,'julShort')
  assert.match(JSON.stringify(year),/juliana-of-lazarevo/)
  assert.equal(guides['juliana-of-lazarevo'].length,6)
  assert.ok(guides['juliana-of-lazarevo'].every(p=>p.reading.source==='julLong'))
  assert.equal(books.yuliania.editions[0][0],'jlEdition')
  assert.equal(passageBooks['juliana-village'],'juliana-of-lazarevo')
  assert.equal(selections.yuliania.juliana.length,5)
  assert.match(printOrder('books/yuliania'),/the guests|guests to leave/i)
  assert.match(credits.lazarevo,/1860.*AI-assisted/)
})
test('the whole short Life follows the two printed columns through the final qualification',()=>{
  const parts=guides.yuliania
  assert.equal(parts.length,9)
  let next=0
  for(const {reading:r} of parts){
    const [key,a,b]=r.local!
    assert.equal(key,'lazarevo')
    assert.equal(a,next)
    assert.equal(r.source,'jlEdition')
    const start=rows[a][0].split(' · ')[1].split('–')[0]
    assert.equal(r.anchor,'page='+(Number(start)+12))
    const html=readingHtml(r,rows)
    assert.equal(html.match(/class="textual-note"/g)?.length,b-a+1)
    assert.equal(html.match(/<div lang="ru">/g)?.length,b-a+1)
    next=b+1
  }
  assert.equal(next,rows.length)
  assert.equal(next,28)
  for(const [i,[tag,,ru]] of rows.entries()){
    assert.equal(tag.split(' · ')[0],String(i+1))
    assert.doesNotMatch(ru,/[A-Za-z]/)
    assert.ok(textualNotes.lazarevo[i][2]?.length)
  }
  assert.match(rows[11][2],/не отпусти/)
  assert.equal(rows[20][2].match(/отпусти/g)?.length,2)
  assert.match(rows[23][1],/4 January/)
  assert.match(rows[23][2],/Генваря в 4-й/)
  assert.match(rows[25][2],/7122/)
  assert.match(rows.at(-1)![1],/there was no testimony\.$/)
  assert.match(rows.at(-1)![2],/не бе свидетельство\.$/)
})
