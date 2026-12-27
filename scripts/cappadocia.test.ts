import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {guides,lives,passageBooks,reading,sources} from '../content/library.ts'
import {originals,textualNotes} from '../content/local.ts'
import {readingHtml} from '../src/life.ts'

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
