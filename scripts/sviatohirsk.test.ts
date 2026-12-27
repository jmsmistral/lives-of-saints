import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {books,guides,passageBooks,reading,sources} from '../content/library.ts'
import {beforeText,credits,textualNotes} from '../content/local.ts'
import {readingHtml} from '../src/life.ts'
import {sourceLinks} from '../src/shared.ts'

type Section=[string,string,string?]
const text=(book:string):Section[]=>JSON.parse(readFileSync('public/text/'+book+'.json','utf8'))
test('Two pre-revolutionary Lives have different offsets even within a volume',()=>{
  const rows=text('sviatohirsk')
  const keys=['io-witnesses','io-dream','io-candles','io-stove','io-grief']
  assert.equal(rows.length,keys.length)
  for(const [i,key] of keys.entries()){
    const r=reading(key)
    const [name,span]=rows[i][0].split(' · ')
    assert.equal(passageBooks[key],'sviatohirsk-'+name.toLowerCase())
    const page=Number(span.split('–')[0])
    const first=name==='John'
    assert.equal(r.source,first?'ioJohnA':'ioHerman')
    assert.equal(r.anchor,'page='+(page+(first?page<397?40:48:32)))
    assert.deepEqual(r.local,['sviatohirsk',i,i])
    assert.ok(r.span.includes(span))
    assert.ok(beforeText(r))
    assert.match(rows[i][2]!,/[ѣіѲ]/)
    const html=readingHtml(r,rows)
    assert.match(html,/lang="ru"/)
    assert.match(html,/class="textual-note"/)
    assert.match(sourceLinks(r),/AI-assisted/)
    assert.ok(sources[r.source].edition.includes(first?'Иоанна':'Германа'))
  }
})

test('The calendar Life remains a complete, separately marked abridgement',()=>{
  const id='holy-mountains'
  const rows=text(id)
  assert.equal(guides[id].length,19)
  assert.equal(rows.length,33)
  assert.match(books[id].note,/abridgement/)
  assert.match(credits[id],/Nikodim/)
  const a=textualNotes[id]
  assert.equal(a[5][2]?.[0][2],'page=464')
  assert.match(a[14][1],/14 August.*24th/)
  assert.deepEqual(a[25][2]?.slice(0,3).map(([s,,p])=>[s,p]),[
    ['ioSonA','page=469'],['ioSonA','page=474'],['ioSonB','page=48']
  ])
  assert.equal(a[32][2]?.[0][2],'page=68')
  assert.match(readingHtml(reading('io-attendant'),rows),/lectern/)
})
