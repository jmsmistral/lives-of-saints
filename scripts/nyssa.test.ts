import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {guides,passageBooks,reading,sources} from '../content/library.ts'
import {textualNotes} from '../content/local.ts'
import {readingHtml} from '../src/life.ts'

type Section=[string,string,string?]
const rows=(name:string):Section[]=>JSON.parse(readFileSync('public/text/'+name+'.json','utf8'))

test('Ecclesiastes IV leads from the king’s inventory to the writing hand, in both languages',()=>{
  const work='ecclesiastes-iv', data=rows(work)
  const order=guides[work], seen:number[]=[]
  for(const {reading:r} of order){
    const [key,a,b]=r.local!
    assert.equal(key,work)
    assert.equal(r.source,'ynSermon')
    assert.equal(sources[r.source].by,'Gregory of Nyssa')
    assert.equal(r.anchor,'page='+(16+Math.ceil(parseInt(data[a][0].split(' · ')[1])/2)))
    for(let i=a;i<=b;i++){
      const [head,en,gr]=data[i]
      assert.equal(head.split(' · ')[0],String(i+1))
      assert.ok(gr&&!/[a-zA-Z]/.test(gr)&&en)
      seen.push(i)
    }
  }
  assert.deepEqual(seen,Array.from({length:27},(_,i)=>i))
  assert.match(data[0][2]!,/^Ἔτι ἡμῖν/)
  assert.match(data.at(-1)![1],/writing on water[\s\S]+Amen\.$/)
  assert.match(data.at(-1)![2]!,/Ἀμήν\.$/)
  for(const k of ['price-of-a-person','a-loan','writing-on-water'])assert.equal(passageBooks[k],work)
  const price=readingHtml(reading('price-of-a-person'),data)
  assert.match(price,/σχεδόν/)
  assert.match(price,/href="#\/read\/gregory-will-3"/)
  assert.match(textualNotes['naz-will'][7][1],/#\/read\/price-of-a-person/)
  assert.match(textualNotes['naz-father'][20][1],/#\/read\/price-of-a-person/)
  assert.match(textualNotes.affairs[6][1],/#\/read\/ecclesiastes-iv-1/)
  assert.match(textualNotes.affairs[10][1],/#\/read\/ecclesiastes-iv-3/)
  assert.match(readingHtml(reading('a-loan'),data),/strips Christ naked/)
})

test('A hand at the council, on the road home and in two accounts of the funeral',()=>{
  const work='for-meletius', data=rows('meletius')
  const order=guides[work], seen:number[]=[]
  for(const {reading:r} of order){
    const [key,a,b]=r.local!
    assert.equal(key,'meletius')
    assert.equal(r.source,'ymDeath')
    assert.equal(sources[r.source].by,'Gregory of Nyssa')
    for(let i=a;i<=b;i++){
      const [head,en,gr]=data[i]
      assert.equal(head.split(' · ')[0],String(i+1))
      assert.ok(gr&&en&&!/[a-zA-Z]/.test(gr))
      seen.push(i)
    }
  }
  assert.deepEqual(seen,Array.from({length:23},(_,i)=>i))
  assert.equal(data.at(-1)![0],'23 · 864')
  assert.match(data.at(-1)![2]!,/Ἀμήν\.$/)
  for(const k of ['meletius-hand','meletius-lamps'])assert.equal(passageBooks[k],work)
  const hand=readingHtml(reading('meletius-hand'),data)
  assert.match(hand,/right hand that has forgotten us/)
  assert.match(hand,/ἡ δεξιὰ ἡμῶν/)
  assert.match(hand,/href="#\/read\/for-meletius-3"/)
  assert.match(readingHtml(reading('for-meletius-5'),data),/Paulinus was a rival/)
  assert.match(order[2].pause,/#\/read\/gregory-poems-27/)
  assert.match(order[5].pause,/#\/read\/gregory-poems-28/)
  assert.match(textualNotes['own-life'][68][1],/#\/read\/for-meletius-3/)
  assert.match(textualNotes['own-life'][71][1],/#\/read\/meletius-lamps/)
})
