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

test('From the funeral in Constantinople to the feast in Antioch and back',()=>{
  const work='meletius-antioch',data=rows(work)
  const all:number[]=[]
  for(const {reading:r} of guides[work]){
    const [key,a,b]=r.local!
    assert.equal(key,work)
    assert.equal(r.source,'yaSaint')
    assert.equal(sources[r.source].by,'John Chrysostom')
    const col=parseInt(data[a][0].split(' · ')[1])
    assert.equal(r.anchor,'page='+(col<517?111:col<519?112:115))
    for(let i=a;i<=b;i++){
      all.push(i)
      const [tag,en,gr]=data[i]
      assert.equal(tag.split(' · ')[0],String(i+1))
      assert.ok(gr&&en&&!/[a-zA-Z∆]/.test(gr))
    }
  }
  assert.deepEqual(all,Array.from({length:24},(_,i)=>i))
  assert.match(data[7][2]!,/ῥίζας/)
  assert.match(data.at(-1)![2]!,/Ἀμήν\.$/)
  for(const k of ['the-carriage','a-name-at-home'])assert.equal(passageBooks[k],work)
  assert.match(readingHtml(reading('the-carriage'),data),/a snowstorm of stones/i)
  assert.match(guides[work][3].pause,/#\/read\/for-meletius-2/)
  assert.match(guides['for-meletius'][1].pause,/#\/read\/meletius-antioch-4/)
  assert.match(textualNotes.meletius[20][1],/#\/read\/meletius-antioch-7/)
  assert.match(textualNotes[work][18][1],/#\/read\/meletius-lamps/)
})

test('The whole dialogue and six visits take different ways from the death of Basil to the harvest',()=>{
  const work='soul-and-resurrection',data=rows('resurrection'),order=guides[work]
  const seen:number[]=[],paired:number[]=[]
  for(const {reading:r} of order){
    const [key,a,b]=r.local!
    assert.equal(key,'resurrection')
    assert.equal(r.source,'yrDialogue')
    assert.equal(sources[r.source].by,'Gregory of Nyssa')
    assert.match(sources[r.source].edition,/William Moore/)
    const page=Number(r.span.match(/pp?\. (\d+)/)![1])
    assert.equal(r.anchor,'page='+(page+20))
    for(let i=a;i<=b;i++){
      const [tag,en,gr]=data[i]
      assert.equal(tag.split(' · ')[0],String(i+1))
      if(gr){
        assert.ok(tag.includes(' · ')&&!/[a-zA-Z∆]/.test(gr))
        paired.push(i)
      }
      assert.ok(en)
      seen.push(i)
    }
  }
  assert.deepEqual(seen,Array.from({length:215},(_,i)=>i))
  assert.equal(paired.length,68)
  assert.match(data[0][1],/^Basil, great amongst/)
  assert.match(data[127][2]!,/Θε/)
  assert.match(textualNotes.resurrection[127][0],/objection/)
  assert.match(data[131][2]!,/ὥστε σοι/)
  assert.match(data[186][1],/influx and efflux/)
  assert.match(data.at(-1)![1],/man as he was made\.$/)
  assert.match(data.at(-1)![2]!,/ἡ ἀνθρωπίνη φύσις\.$/)
  const brief=[1,6,35,50,56,58]
  for(const [j,n] of brief.entries()){
    const part=order[n-1],[,a,b]=part.reading.local!
    assert.equal(part.skip?.[0],j<5?work+'-'+brief[j+1]:undefined)
    for(let i=a;i<=b;i++)assert.ok(paired.includes(i))
  }
  assert.match(order.at(-1)!.pause,/#\/read\/mac-hands/)
  for(const id of ['teacher','mac-doctor','mac-machine','mac-anger','the-mourner','mac-face','mac-seed'])assert.equal(passageBooks[id],work)
  assert.deepEqual(reading('mac-seed').local,['resurrection',204,205])
  assert.match(readingHtml(reading('mac-machine'),data),/hero-whistle.jpg/)
  assert.match(readingHtml(reading('mac-face'),data),/influx and efflux/)
})

test('The printed chapter numbers govern both the clay figure and the soul in a bush',()=>{
  const key='human-image',data=rows(key),fall=reading('human-fall'),wax=reading('human-wheat')
  assert.equal(data.length,19)
  assert.deepEqual(fall.local,[key,0,7])
  assert.deepEqual(wax.local,[key,8,18])
  assert.equal(passageBooks['human-wheat'],key)
  assert.equal(passageBooks['human-fall'],key)
  assert.equal(data[7][0],'XXVIII.8')
  assert.match(data[8][1],/clay figure/)
  assert.equal(data[14][0],'XXIX.7')
  assert.match(data[14][1],/seal impressed on wax/)
  assert.match(sources[wax.source].edition,/Henry Austin Wilson/)
  assert.match(sources.yrManW29.url,/Chapter_29$/)
  assert.match(sources.yrManW30.url,/Chapter_30$/)
})
