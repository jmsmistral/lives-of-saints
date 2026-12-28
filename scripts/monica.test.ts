import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {guides,lives,passageBooks,reading,selections} from '../content/library.ts'
import {licences,plates,textualNotes} from '../content/local.ts'
import {readingHtml} from '../src/life.ts'

type Section=[string,string,string]
const text=(file:string):Section[]=>JSON.parse(readFileSync('public/text/'+file+'.json','utf8'))

test('The Ostia reading keeps the six lines and their surviving physical witness in view',()=>{
  const stone=text('ostia')
  assert.deepEqual(stone[0].slice(1).map(x=>x.split(/\n+/).length),[6,6])
  assert.match(stone[0][2],/Gloria uos/)
  assert.match(stone[0][2],/subole\.$/)
  const html=readingHtml(reading('ostia-stone'),stone)
  assert.match(html,/class="parallel-text" open/)
  assert.equal(plates.ostia[0],'ostia')
  assert.match(html,/10732/)
})

test('The birthday conversation ends at §36, before the separate critical notice',()=>{
  const rows=text('beata')
  const guide=guides['happy-life']
  assert.equal(rows.length,36)
  assert.equal(guide.length,15)
  const numbers=guide.flatMap(({reading:r})=>{
    const [key,from,to]=r.local!
    assert.equal(key,'beata')
    const page=Number(rows[from][0].split(' · ')[1].split('–')[0])
    assert.equal(r.anchor,'page='+(page+40))
    return rows.slice(from,to+1).map(row=>row[0].split(' · ')[0])
  })
  assert.deepEqual(numbers,Array.from({length:36},(_,i)=>'§'+(i+1)))
  assert.equal(reading('beata-later').anchor,'page=157')
  assert.deepEqual(reading('beata-later').local,['beata-later',0,0])
  assert.match(text('beata-later')[0][2],/corpus incorruptibile/)
  assert.match(textualNotes.beata[24][1],/#\/read\/beata-later/)
  assert.match(rows[21][2],/∗{6}/)
  assert.match(rows[21][1],/\[…\]/)
  assert.match(rows[34][2],/foue precantes, trinitas/)
  assert.match(rows[35][2],/discessimus\.$/)
})

test('Two books from one Latin volume can be found and marked separately',()=>{
  assert.ok(lives.monica.books.includes('on-order'))
  assert.equal(selections['on-order'].monica.length,5)
  assert.equal(selections['happy-life'].monica.length,6)
  assert.equal(passageBooks['order-ask'],'on-order')
  assert.equal(passageBooks['beata-orata'],'happy-life')
  const sections=text('ordo')
  assert.equal(sections.length,12)
  assert.equal(sections[3][0],'II.1 · 145')
  assert.equal(sections[11][0],'Reconsiderations I.3 · 186–187')
  assert.match(textualNotes.ordo[10][1],/#\/read\/order-heard/)
  assert.match(sections[11][1],/God did not hear sinners/)
  assert.match(sections[7][2],/\[semper erat ordo/)
  for(const [k,count] of [['ordo',12],['beata',36],['beata-later',1]] as const){
    assert.match(licences[k],/by-sa\/4\.0/)
    assert.equal(Object.keys(textualNotes[k]).length,count)
  }
})
