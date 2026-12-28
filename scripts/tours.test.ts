import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {guides,passageBooks,reading,sources} from '../content/library.ts'
import {licences,textualNotes} from '../content/local.ts'
import {readingHtml} from '../src/life.ts'

type Section = [string,string,string]
function text(file:string):Section[]{
  return JSON.parse(readFileSync('public/text/'+file+'.json','utf8'))
}

test('Amiens preserves the printed number, the Latin and the variant without dating the encounter',()=>{
  const life=text('mart'), html=readingHtml(reading('martin'),life)
  assert.deepEqual(reading('martin').local,['mart',3,3])
  assert.equal(passageBooks.martin,'life-of-martin')
  assert.equal(life.length,28)
  assert.match(life[3][1],/unto me”\), declared/)
  assert.match(life[3][1],/twenty years/)
  assert.match(life[3][2],/annorum duodeuiginti/)
  assert.match(html,/twenty-two/)
  assert.match(html,/lang="la"/)
  assert.match(html,/class="chapter-argument">Christ appears/)
  assert.match(html,/pdf#page=124/)
  assert.match(html,/pdf#page=19/)
  assert.doesNotMatch(html,/Martin retires from Military Service/)
})

test('The letters and conversations have separate continuous reading orders and attributable parallel texts',()=>{
  const ep=text('martEp'), dial=text('gallus')
  assert.deepEqual(ep.map(([k])=>k.split(' · ')[0]),['I.1–5','I.6–9','I.10–15','II.1–6','II.7–14','II.15–19','III.1–5','III.6–10','III.11–16','III.17–21'])
  assert.deepEqual(dial.map(([k])=>k.split(' · ')[0]),[27,14,18].flatMap((count,i)=>Array.from({length:count},(_,j)=>'I'.repeat(i+1)+'.'+(j+1))))
  assert.deepEqual(reading('martin-condate').local,['martEp',7,9])
  assert.equal(passageBooks['martin-condate'],'severus-letters')
  assert.equal(passageBooks['martin-trier'],'gallus')
  assert.deepEqual(reading('martin-trier').local,['gallus',51,53])
  assert.equal(guides.gallus.at(-1)?.reading.local?.[2],58)
  assert.match(ep[9][2],/\[illinc nos.+te legentem\.\]$/)
  assert.match(dial[14][1],/instrumentality of the beast/)
  assert.match(dial[38][1],/a girl of such eminent merit/)
  assert.equal((dial[27][2]+dial[28][2]).match(/oblaturus sacrificium/g)?.length,1)
  assert.match(dial[28][2],/^cum hac igitur oblaturus sacrificium/)
  assert.match(dial[58][2],/dolore discessum est\.$/)
  for(const file of ['mart','martEp','gallus']){
    assert.ok(licences[file].endsWith('by-sa/4.0/'))
    const entries=Object.values(textualNotes[file])
    assert.equal(entries.length,text(file).length)
    assert.ok(entries[0][2]?.some(([k])=>sources[k].url.endsWith('.xml')))
  }
})

test('The scan references follow each chapter through the repeated leaves in the Vienna copy',()=>{
  for(const key of ['mtHalm','mtRoberts']){
    let last=0
    for(const file of ['mart','martEp','gallus']){
      const records=text(file)
      for(const [n,[title]] of records.entries()){
        const citation=textualNotes[file][n][2]?.findLast(([k])=>k===key)
        assert.ok(citation)
        const [first,end=first]=citation[1].match(/\d+/g)!.map(Number)
        const offset=key==='mtRoberts'?14:first>=160?13:11
        assert.equal(citation[2],'page='+(first+offset),title)
        assert.ok(first>=last&&(!last||first<=last+1),title)
        if(key==='mtHalm')assert.equal(title.split(' · ')[1],first===end?String(first):first+'–'+end)
        last=end
      }
    }
    assert.equal(last,key==='mtHalm'?216:54)
  }
  assert.ok(textualNotes.gallus[51][2]?.some(([k,,a])=>k==='mtHalm'&&a==='page=116'))
  assert.ok(textualNotes.gallus[51][2]?.some(([k,,a])=>k==='mtRoberts'&&a==='page=135'))
})
