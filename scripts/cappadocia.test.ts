import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {extras,guides,lives,passageBooks,reading,sources} from '../content/library.ts'
import {originals,textualNotes} from '../content/local.ts'
import {passage,readingHtml} from '../src/life.ts'

type Section=[string,string,string?]
const rows=(id:string):Section[]=>JSON.parse(readFileSync('public/text/'+id+'.json','utf8'))

test('Both friends lead into the same complete oration. The dispute in the shorter reading can be opened in place.',()=>{
  const data=rows('praise'),work='praise-of-basil'
  for(const id of ['basil','gregory-nazianzus','basil-cells','basil-city','naz-farewell','naz-appendage']){
    assert.equal(passageBooks[id],work)
    assert.equal(sources[reading(id).source].by,'Gregory of Nazianzus')
  }
  const excerpt=lives['gregory-nazianzus'].reading
  assert.deepEqual(excerpt.local,['praise',14,20])
  const html=readingHtml(excerpt,data)
  assert.match(html,/§16[\s\S]*?<details id="intervening"[\s\S]*?Armenians[\s\S]*?§17[\s\S]*?§18[\s\S]*?<\/details>\s*<section id="text-18"><h3 class="">§19/)
  assert.equal(data.length,82)
  const sections:number[]=[]
  for(const [i,part] of guides[work].entries()){
    const r=part.reading,[k,a,b]=r.local!
    assert.equal(k,'praise')
    assert.ok(!r.intervening)
    assert.equal(r.anchor,'page='+(74+Number(r.span.match(/pp?\. (\d+)/)?.[1])))
    if(part.skip)assert.equal(part.skip[0],work+'-'+(i+2))
    for(let j=a;j<=b;j++){
      assert.equal(data[j][0].split(' · ')[0],'§'+(j+1))
      sections.push(j)
    }
  }
  assert.deepEqual(sections,[...data.keys()])
  assert.match(data[62][1],/Thebes of the seven portals/)
  assert.match(data[81][1],/Amen\.$/)
  assert.deepEqual(originals.praise[3],[18,19,34,58,81])
  assert.match(data[19][2]!,/δύο σώματα φέρουσα/)
  assert.match(data[34][2]!,/εἴτουν συνδούλοις/)
  assert.match(data[58][2]!,/πάρεργον/)
  assert.match(data[81][2]!,/συνεποπτεύοντες/)
})

test('Basil’s writings keep the two Macrinas, the end of the ninth chapter and the list in Letter 94 distinct',()=>{
  const elias=rows('basil-elias')[0]
  assert.equal(passageBooks['basil-elias'],'basil-letters')
  assert.match(elias[1],/physicians, doctors/)
  assert.match(elias[2]!,/τοὺς νοσοκομοῦντας, τοὺς ἰατρεύοντας/)
  assert.match(rows('basil-cloak')[1][1],/grandmother Macrina/)
  assert.match(textualNotes['basil-cloak'][1][1],/elder sister/)
  assert.equal(passageBooks['basil-maker'],'six-days')
  const ch=rows('basil-light')
  assert.equal(passageBooks['basil-light'],'basil-spirit')
  assert.equal(ch.length,2)
  assert.match(ch[0][2]!,/ὅλον ἑκάστῳ/)
  assert.match(ch[1][1],/oracles of the Spirit themselves\.$/)
  assert.match(ch[1][2]!,/τοιαῦται\.$/)
})

test('The letters retain the numbering of both collections including 40, 60 and 76',()=>{
  const d=rows('naz-letters')
  assert.deepEqual(d.map(([t])=>parseInt(t)),[1,2,4,5,6,8,19,16,17,18,40,41,43,42,45,46,47,48,49,50,58,59,60,76,25,26,27,115])
  assert.match(d[10][1],/council has been called for the election/)
  assert.match(d[22][1],/my lady Mother/)
  assert.match(d[23][2]!,/περιπτύξασθαι τὴν ἁγίαν κόνιν/)
  assert.match(d[27][2]!,/τοῦ ἁγίου Βασιλείου/)
  assert.match(rows('naz-night')[0][2]!,/Χριστὸς καθεύδει/)
  const all=Object.keys(extras).filter(k=>passageBooks[k]==='nazianzen-letters')
  const count=all.reduce((n,id)=>{
    const [,a,b]=reading(id).local!
    return n+b-a+1
  },0)
  assert.equal(count,29)
  assert.equal(guides['nazianzen-letters'],undefined)
  assert.equal(reading('basil-solitude').anchor,'page=198')
  assert.match(rows('basil-pontus')[1][1],/tone of mind/)
  assert.equal(passageBooks['basil-answer'],'basil-letters')
  assert.equal(reading('basil-answer').anchor,'page=255')
  assert.equal(reading('naz-mirror').anchor,'page=534')
})

test('The letter exchange can be followed from the broken promise through the two voices to the gift',()=>{
  const path=['naz-promise','basil-river','naz-river','naz-tree','basil-reading','basil-solitude','naz-vegetables','naz-eusebius','naz-election','naz-vote','naz-throne','naz-sasima','naz-reserve','basil-answer','naz-mask','naz-bedside','naz-mirror','naz-night','naz-gift','praise-of-basil-26']
  for(const [i,next] of path.entries()){
    if(i>0)assert.ok(extras[path[i-1]].note.includes('(#/read/'+next+')'),path[i-1])
  }
  assert.match(passage('naz-promise'),/>By Gregory of Nazianzus<\/a>/)
  assert.match(passage('antony'),/Athanasius of Alexandria/)
  assert.match(passage('basil'),/Gregory of Nazianzus/)
})
