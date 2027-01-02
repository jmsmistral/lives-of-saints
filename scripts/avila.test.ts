import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {books,extras,passageBooks,people,reading,selections,sourceHref} from '../content/library.ts'
import {beforeText,credits,textualNotes} from '../content/local.ts'
import {readingHtml} from '../src/life.ts'
import {esc,sourceLinks} from '../src/shared.ts'

const texts=(key:string):[string,string][]=>JSON.parse(readFileSync('public/text/'+key+'.json','utf8'))

test('each of the twelve readings follows its own book, scan and printed page numbers',()=>{
  const editions:[string,string,string,number][]=[
    ['way','way-of-perfection','avWay',42],
    ['foundations','teresa-foundations','avFound',80],
    ['toledo','teresa-letters','avL2',12],
    ['seville','teresa-letters','avL3',12]
  ]
  let total=0
  for(const [file,book,source,delta] of editions){
    const rows=texts(file)
    const used:number[]=[]
    const ids=selections[book].teresa.filter(k=>reading(k).source===source)
    for(const id of ids){
      const r=reading(id),[k,a,b]=r.local!
      assert.equal(file,k)
      assert.equal(passageBooks[id],book)
      assert.equal(r.anchor,'page='+(delta+Number(r.span.split(' ').at(-1)!.split('–')[0])))
      assert.ok(sourceLinks(r).includes(esc(sourceHref(source,r.anchor))))
      assert.match(credits[file],/Public domain/)
      assert.ok(beforeText(r))
      const rendered=readingHtml(r,rows)
      for(let n=a;n<=b;n++){
        used.push(n)
        assert.ok(rendered.includes(esc(rows[n][0])))
        const note=textualNotes[file][n]
        if(note)assert.ok(rendered.includes(esc(note[0])))
      }
      assert.doesNotMatch(rendered,/\]\(#\//)
      total++
    }
    assert.deepEqual(used,rows.map((_,n)=>n))
  }
  assert.equal(total,12)
})

test('interlocutors and the dates of the letters are distinct from the author and editions',()=>{
  const r=reading('teresa-isabel')
  const letter=readingHtml(r,texts('seville'))
  const postscript=letter.indexOf('The secretary is Isabel')
  assert.ok(postscript>letter.indexOf('Teresa de Jesus.'))
  assert.ok(postscript<letter.indexOf('it must be one that I shall love'))
  assert.ok(sourceLinks(r).includes('/carta/326/'))
  assert.match(credits.seville,/1922/)
  assert.match(beforeText(reading('teresa-melons')),/Jerónima/)
  assert.match(beforeText(reading('teresa-rent')),/lost a daughter/)
  assert.match(beforeText(reading('teresa-glance')),/end of section 3/)
  assert.ok(sourceLinks(reading('teresa-account')).includes('Ellas van seguras'))
  assert.equal(books['hour-of-recreation'].genre,'Testimony')
  assert.equal(extras['teresa-doorway'].person,'teresa')
  assert.equal(passageBooks['teresa-doorway'],'hour-of-recreation')
  assert.ok(!people.some(p=>p.name===books['hour-of-recreation'].by))
})

test('the game is located with distinct images of the two versions',()=>{
  const refs=sourceLinks(reading('teresa-chess'))
  for(const url of ['098-camino.jpg','099-camino.jpg','122CaminoVALLADOLID.jpg','123CaminoVALLADOLID.jpg'])
    assert.ok(refs.includes(url))
  assert.match(texts('way')[2][1],/neither could, nor would/)
  assert.match(texts('foundations')[4][1],/6000 ducats/)
})
