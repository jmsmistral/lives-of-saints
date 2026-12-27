import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {books,guides,lives,passageBooks,reading} from '../content/library.ts'
import {textualNotes} from '../content/local.ts'
import {readingHtml} from '../src/life.ts'

type Row = [heading:string,english:string,witness:string]
const rows=(key:string):Row[]=>JSON.parse(readFileSync('public/text/'+key+'.json','utf8'))
const lines=(t:string)=>t.split('\n').filter(Boolean)

test('The sermon, the Böddeken text and the prior account at Gregory’s table have separate places',()=>{
  assert.deepEqual(lives.scholastica.reading.local,['ben',33,34])
  assert.match(books.bertarius.by,/attributed/)
  assert.equal(guides.bertarius.length,10)
  assert.equal(guides.boddeken.length,4)
  for(const key of ['bertarius','boddeken']){
    const text=rows(key), seen:number[]=[]
    for(const {reading:r} of guides[key]){
      const [edition,from,to]=r.local!
      assert.equal(edition,key)
      for(let i=from;i<=to;i++){
        seen.push(i)
        const [heading,body,latin]=text[i]
        assert.ok(body&&latin&&textualNotes[key][i])
        const [division,range]=heading.split(' · ')
        assert.equal(division,'§'+(i+1))
        if(key==='bertarius'){
          assert.equal(r.source,'sc1563')
          if(i===from)assert.equal(r.anchor,'page='+(5+Math.floor((Number.parseInt(range)-477)/2)))
        }else{
          assert.equal(r.source,'scHerl')
          assert.match(range,/^40[34](–404)?$/)
        }
      }
    }
    assert.deepEqual(seen,Array.from({length:key==='bertarius'?24:9},(_,i)=>i))
    assert.match(text.at(-1)![2],/Amen\.$/)
  }
  assert.deepEqual(reading('scholastica-hands').local,['bertarius',12,12])
  assert.deepEqual(reading('scholastica-lament').local,['boddeken',7,7])
  const reply=rows('bertarius')[15][2]
  assert.match(reply,/parcat tibi/i)
  assert.match(reply,/parcat mihi/i)
  assert.equal(lines(rows('aldhelm')[1][2]).length,27)
})

test('Lines in the two Latin poems and the two English Lives keep their numbering and language',()=>{
  const tests:[string,number,number,string][]=[
    ['scholastica-bride',0,80,'la'],
    ['scholastica-pilgrim',8,44,'la'],
    ['scholastica-night',0,64,'enm'],
    ['brigid-bride',5,58,'enm']
  ]
  for(const [id,first,length,lang] of tests){
    const r=reading(id), [key,from,to]=r.local!, data=rows(key)
    assert.equal(passageBooks[id],lang==='la'?'cassino':'south-english')
    const html=readingHtml(r,data)
    assert.equal(html.split('<div lang="'+lang+'">').length-1,to-from+1)
    let next=1
    for(const [i,[label,english,poem]] of data.slice(from,to+1).entries()){
      const [start,last]=label.split(' · ')[1].split('–').map(Number)
      const count=lines(poem).length
      assert.equal(count,last-start+1)
      assert.ok(poem.split('\n\n').every(couplet=>lines(couplet).length===2))
      if(lang==='la')assert.equal(count,lines(english).length)
      if(i===0&&id==='scholastica-pilgrim'){
        assert.match(label,/^Invocation/)
        assert.equal(count,6)
        continue
      }
      assert.equal(start,next)
      next=last+1
    }
    assert.equal(from+(id==='scholastica-pilgrim'?1:0),first)
    assert.equal(next-1,length)
  }
})
