import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {books,guides,passageBooks,reading,sources} from '../content/library.ts'
import {beforeText,credits,textualNotes} from '../content/local.ts'
import {passage,readingHtml} from '../src/life.ts'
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

test('Both instalments of the spiritual son run in order, with numbered printed leaves',()=>{
  const book='spiritual-son',rows=text(book)
  assert.equal(guides[book].length,39)
  assert.equal(rows.length,60)
  let index=0
  const pages:number[]=[]
  const pageRange=(i:number)=>rows[i][0].split(' · ')[1].split('–').map(Number)
  for(const [n,part] of guides[book].entries()){
    const r=part.reading
    const [,a,b]=r.local!
    assert.equal(a,index)
    assert.ok(b>=a)
    const first=pageRange(a)[0],last=pageRange(b).at(-1)!
    assert.equal(r.source,n<17?'ioSonA':'ioSonB')
    assert.equal(r.anchor,'page='+first)
    assert.ok(r.span.endsWith(first===last?'p. '+first:'pp. '+first+'–'+last))
    for(;index<=b;index++){
      const range=pageRange(index)
      for(let page=range[0];page<=range.at(-1)!;page++){
        if(page!==pages.at(-1))pages.push(page)
      }
      assert.ok(textualNotes[book][index])
      assert.match(rows[index][2]!,/[ѣіѲ]/)
    }
    assert.ok(beforeText(r))
    assert.ok(sourceLinks(r).includes('AI-assisted'))
  }
  assert.deepEqual(pages,[452,37].flatMap(p=>Array.from({length:32},(_,i)=>p+i)))
  assert.equal(index,rows.length)
  assert.ok(rows[25][1].endsWith('Andrei Kovalevsky'))
  assert.ok(rows[59][1].endsWith('Andrei Kovalevsky'))
  for(const n of [3,4,6,9,10,12,15,16,17,18,19,20,21,22,23,24,28,30,32,33,37,38,39]){
    assert.ok(guides[book][n-1].skip,'Missing alternative at '+n)
  }
  assert.match(beforeText(reading(book+'-23')),/urgent medical/)
  assert.match(beforeText(reading(book+'-33')),/no programme or target/)
  assert.match(textualNotes[book][18][1],/January 1868.*September 1868/)
  assert.match(textualNotes[book][58][1],/Julian.*Saturday/)
})

test('Journal notes keep reading direction, language, date and two-way navigation',()=>{
  const id='spiritual-son',rows=text(id)
  const html=guides[id].map(part=>readingHtml(part.reading,rows)).join('')
  assert.ok(!html.includes('*)'))
  assert.equal(html.match(/aria-label="Back to the text at note/g)?.length,26)
  assert.equal(html.match(/class="printed-note"/g)?.length,26)
  assert.equal(html.match(/class="textual-note"/g)?.length,60)
  const refs=new Map([[0,1],[2,1],[11,1],[12,1],[14,1],[16,1],[18,1],[22,1],[23,2],[26,1],[39,1],[48,1]])
  for(const [section,count] of refs){
    for(const tag of ['en','ru']){
      for(let n=1;n<=count;n++){
        const key=`printed-${section}-${tag}-${n}`
        for(const attr of ['id','data-key']){
          for(const suffix of ['','-origin']){
            assert.equal(html.split(`${attr}="${key}${suffix}"`).length,2)
          }
        }
        assert.ok(html.includes(`Read note ${n} of ${section<26?1882:1883} in ${tag==='ru'?'Russian':'English'}`))
      }
    }
  }
  const excerpt=readingHtml(reading('io-meeting'),rows)
  assert.ok(excerpt.includes('printed-39-en-1-origin'))
  assert.ok(!excerpt.includes('printed-0-en-1-origin'))
  const art=readingHtml(reading('io-journey'),rows)
  assert.ok(art.includes('akhtyrka.jpg'))
  assert.ok(art.includes('different example'))
})

test('Theophil in three books has one identity and a real disagreement about dates',()=>{
  const rows=text('spiritual-son')
  assert.deepEqual(reading('theophil').local,reading('spiritual-son-12').local)
  assert.equal(passageBooks.theophil,'spiritual-son')
  assert.equal(passageBooks['fed-tea'],'spiritual-son')
  assert.equal(passageBooks['fed-friday'],'sviatohirsk-john')
  assert.equal(passageBooks['fed-forge'],'sviatohirsk-tobias')
  const visit=reading('theophil')
  assert.match(beforeText(visit),/difficulty with his dates/)
  assert.match(readingHtml(visit,rows),/href="#\/lives\/theophil"/)
  assert.match(rows[18][1],/30 January 1868/)
  assert.match(rows[39][1],/September 1868/)
  assert.match(beforeText(reading('fed-tea')),/dangerous to imitate/)
  assert.match(sources.fedMinutes.edition,/38/)
  assert.match(sources.fedRoll.edition,/121/)
})

test('A non-local introduction, including any warning, precedes the link to the source',()=>{
  for(const id of ['fed-january','fed-friday','fed-names','fed-forge']){
    const page=passage(id)
    const lead=reading(id).lead!
    const destination=page.indexOf(sources[reading(id).source].url)
    assert.ok(lead&&page.indexOf(lead)>0&&page.indexOf(lead)<destination,id)
    assert.equal(page.indexOf(lead),page.lastIndexOf(lead))
  }
})
