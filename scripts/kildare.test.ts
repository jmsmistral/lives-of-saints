import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {guides,lives,passageBooks,reading,selections,sources} from '../content/library.ts'
import {originals,textualNotes} from '../content/local.ts'
import {readingHtml} from '../src/life.ts'

type Row=[string,string,string?]
const rows=(id:string):Row[]=>JSON.parse(readFileSync('public/text/'+id+'.json','utf8'))

test('Two uninterrupted orders at Kildare, partial Middle Irish and full Latin',()=>{
  const homily=rows('brigit'), latin=rows('cogitosus')
  for(const [book,parts,sections,offset] of [['brigit',19,36,18],['cogitosus',22,40,48]] as const){
    assert.equal(guides[book].length,parts)
    const data=book==='brigit'?homily:latin
    assert.equal(data.length,sections)
    const seen:number[]=[]
    for(const {reading:r} of guides[book]){
      const [work,a,b]=r.local!
      assert.equal(work,book)
      const n=book==='brigit'?Number(r.span.match(/\d+/)![0]):parseInt(data[a][0].split(' · ')[1])
      assert.equal(r.anchor,'page='+(n+offset))
      for(let i=a;i<=b;i++)seen.push(i)
    }
    assert.deepEqual(seen,Array.from({length:sections},(_,i)=>i))
    assert.match(data.at(-1)![1],book==='brigit'?/Amen\.$/:/peace of the Gospel\.$/)
  }
  assert.deepEqual(homily.flatMap((r,i)=>r[2]?[i]:[]),originals.brigit[3])
  assert.equal(homily.filter(r=>r[2]).length,10)
  assert.equal(latin.filter(r=>r[2]).length,40)
  assert.match(latin[36][2]!,/Atque alius paries/)
  assert.equal(latin[36][0],'§37 · 141')
  assert.ok(textualNotes.cogitosus[36][2]?.some(([id])=>id==='bgF131'))
  assert.deepEqual(guides.cogitosus[5].skip?.[0],'cogitosus-7')
})
test('Brigid’s visit to the dairy has four witnesses with four distinct places',()=>{
  assert.deepEqual(lives.brigid.reading.local,['brigit',7,10])
  const ids=['brigid','brigid-centre','brigid-guest','brigid-weight']
  assert.deepEqual(ids.map(key=>passageBooks[key]),['brigit','bethu-brigte','two-lives','cogitosus'])
  assert.deepEqual(ids.map(key=>reading(key).anchor),['page=79','12','page=168','page=183'])
  const irish=readingHtml(reading('brigid'),rows('brigit'))
  assert.equal(irish.split('lang="mga"').length-1,4)
  assert.match(irish,/hamper, eight fists/)
  assert.match(irish,/With thy right hand this kitchen!/)
  assert.match(irish,/Middle Irish · page 62/)
  assert.match(rows('brigit')[29][1],/receive the sacrament from/)
  assert.match(readingHtml(reading('brigid-guest'),rows('vita-prima')),/Omnis hospes Christus est/)
  assert.equal(sources.briH.access,'Purchase')
})
test('The First Life is a selection with its own section numbers, distinct from the guide to Cogitosus',()=>{
  const data=rows('vita-prima')
  assert.deepEqual(data.map(([n])=>parseInt(n.slice(1))),[1,2,3,4,5,13,14,15,16,100,104,106,113,114])
  const covered=new Set<number>()
  for(const id of selections['two-lives'].brigid){
    const r=reading(id)
    const [key,begin,end]=r.local!
    assert.equal(key,'vita-prima')
    assert.equal(r.anchor,'page='+(48+parseInt(data[begin][0].split(' · ')[1])))
    for(let i=begin;i<=end;i++)covered.add(i)
  }
  assert.equal(covered.size,data.length)
  assert.ok(!guides['two-lives'])
  assert.match(reading('brigid-refuge').lead!,/another version/i)
  assert.match(textualNotes['vita-prima'][11][1],/MS Rat/)
  assert.match(data.at(-1)![1],/Amen\.$/)
})
