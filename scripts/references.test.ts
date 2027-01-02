import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readdirSync} from 'node:fs'
import {art,books,extras,guides,lives,people,reading,sources,stops} from '../content/library.ts'
import {credits} from '../content/local.ts'
import {life,passage} from '../src/life.ts'
import {normal} from '../src/find.ts'

test('Personal names and transliterations identify one person, apart from the collective title',()=>{
  const index=new Map<string,Set<string>>()
  for(const p of people){
    for(const name of [p.name,...p.aliases]){
      const key=normal(name)
      assert.ok(key,p.id)
      if(!index.has(key))index.set(key,new Set())
      index.get(key)!.add(p.id)
    }
  }
  assert.deepEqual([...index].filter(([,ids])=>ids.size>1),[['uganda martyrs',new Set(['charles-lwanga','joseph-mukasa','kizito'])]])
})
test('Each tradition has its own accessible commemoration evidence',()=>{
  for(const p of people){
    assert.ok(p.setting==='Early'||p.recognition.some(([church])=>church===p.setting),p.id)
    const labels=new Map<string,string>()
    for(const [church,id,detail] of p.recognition){
      assert.equal(sources[id].access,'Free',id)
      assert.ok(detail.trim(),id)
      const url=sources[id].url
      assert.ok(!labels.has(url)||labels.get(url)===church,id)
      labels.set(url,church)
    }
    assert.ok(p.books.every(k=>books[k]?.editions.length>0),p.id)
    assert.ok(p.evidence.length>=2,p.id)
  }
})
test('Text, illustration and licence files are accounted for',()=>{
  const files=(folder:string)=>readdirSync('public/'+folder).filter(f=>!f.startsWith('.')).sort()
  const images=Object.values(art)
  assert.deepEqual(files('art'),images.map(a=>a.file).sort())
  assert.deepEqual(files('text'),Object.keys(credits).map(k=>k+'.json').sort())
  assert.deepEqual(files('licences'),['cormorant-garamond.txt','eb-garamond.txt','noto-serif-cjk.txt','source-sans-3-pdf.txt','source-sans-3.txt'])
  assert.deepEqual(files('fonts/tracker'),['CormorantGaramond-Reader.ttf','EBGaramond-Reader.ttf','SourceSans3-Regular.ttf'])
  for(const a of images){
    assert.ok(a.title&&a.maker&&a.date&&a.alt&&a.collection&&a.licence,a.file)
    assert.ok(a.size.every(n=>Number.isSafeInteger(n)&&n>0),a.file)
    if(/\bCC (?:BY|BY-SA)\b/.test(a.licence))assert.ok(a.licenceUrl,a.file)
  }
})
test('Sources and plates have valid dates and external addresses',()=>{
  for(const s of [...Object.values(sources),...Object.values(art)]){
    const url=new URL(s.url)
    assert.equal(url.protocol,'https:',s.title)
    assert.ok(!url.username&&!url.password,s.title)
    assert.equal(new Date(s.checked+'T12:00:00Z').toISOString().slice(0,10),s.checked,s.title)
  }
})
test('Numbers in ISBN format pass their check digits',()=>{
  for(const [id,s] of Object.entries(sources)){
    const unbroken=s.edition.replace(/(\d)[- –](?=\d)/g,'$1')
    for(const [code] of unbroken.matchAll(/\b(?:97[89]\d{10}|\d{9}[\dX])\b/g)){
      const short=code.length===10
      const n=[...code].reduce((total,c,i)=>{
        const weight=short?10-i:i%2===0?1:3
        return total+(c==='X'?10:Number(c))*weight
      },0)
      assert.equal(n%(short?11:10),0,id+' '+code)
    }
  }
})
test('Passages are accessible or identified as readings in a physical book',()=>{
  for(const id of [...Object.keys(lives),...Object.keys(extras),...Object.keys(stops)]){
    const r=reading(id)
    const s=sources[r.source]
    if(!r.local&&!['Free','Preview'].includes(s.access)){
      assert.ok(stops[id]&&guides[stops[id].book]&&['Borrow','Purchase'].includes(s.access),id)
    }
    if(r.second){
      assert.ok(r.second.cue&&r.second.span,id)
      assert.ok(['Free','Preview'].includes(sources[r.second.source].access),id)
    }
    for(const part of [r,r.second]){
      if(!part?.anchor)continue
      assert.ok(!part.anchor.startsWith('#')&&!sources[part.source].url.includes('#'),id)
      if(sources[part.source].url.startsWith('https://bible.usccb.org/'))
        assert.match(part.anchor,/^\d{8}(-\d+)?:~:text=.+/,id)
    }
  }
})

test('Editorial links open from the study and the suggestion beneath it',()=>{
  for(const p of people)assert.doesNotMatch(life(p)+passage(p.id),/\]\(#\//,p.id)
  const gregory=passage('gregory-nazianzus')
  const suggestion=gregory.split('For this evening · A suggestion')[1].split('</div>')[0]
  assert.match(suggestion,/href="#\/read\/naz-bedside"/)
  assert.match(gregory,/href="#\/read\/basil-answer"/)
})
