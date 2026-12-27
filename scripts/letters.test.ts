import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {guides,extras,passageBooks,reading,sources,books,people,sourceHref} from '../content/library.ts'
import {beforeText,textualNotes} from '../content/local.ts'
import {readingHtml} from '../src/life.ts'
import {esc,reflection,roman,sourceLinks,citationList} from '../src/shared.ts'
import {printOrder} from '../src/print.ts'
import {route} from '../src/route.ts'

const key='antony-letters'
const rows:[string,string,string][]=JSON.parse(readFileSync('public/text/'+key+'.json','utf8'))
const parts=guides[key]
const plain=(html:string)=>html.replace(/<[^>]+>/g,'').replaceAll('&nbsp;',' ')

test('Seven letters retain the printed divisions, column ranges and photographic page references',()=>{
  const divisions=[7,12,6,4,4,4].flatMap((n,i)=>Array.from({length:n},(_,j)=>roman(i+1)+'.'+(j+1))).concat('VII')
  assert.deepEqual(rows.map(([title])=>title.split(' · ')[0]),divisions)
  assert.equal(parts.length,21)
  assert.equal(new Set(parts.map(p=>p.movement)).size,7)
  let end=977
  for(const [title,english,latin] of rows){
    const [first,last=first]=title.split(' · ')[1].split('–').map(Number)
    assert.ok(first===end||first===end+1,title)
    assert.ok(last>=first&&last-first<3)
    assert.ok(english.trim().length>0&&latin.trim().length>0&&english!==latin)
    end=last
  }
  assert.equal(end,1000)
  const selections=Object.keys(extras).filter(id=>extras[id].reading.source==='anMigne')
  assert.equal(selections.length,5)
  for(const id of selections)assert.equal(passageBooks[id],key)
  const all=parts.map(p=>p.reading).concat(selections.map(reading))
  for(const r of all){
    const [file,from,to]=r.local!
    assert.equal(file,key)
    const first=Number(rows[from][0].split(' · ')[1].split('–')[0])
    const last=Number(rows[to][0].split(' · ')[1].split('–').at(-1))
    const span=first===last?'col. '+first:'cols. '+first+'–'+last
    assert.ok(r.span.endsWith(' · '+span),r.span)
    assert.equal(r.anchor,'page='+(496+Math.floor((first-977)/2)))
  }
  assert.equal(sources.anMigne.language,'Latin')
  assert.equal(parts[0].reading.anchor,'page=496')
  assert.match(rows[37][2],/De Ario vero qui in Alexandria/)
  assert.doesNotMatch(rows[37][2],/Epistola VIII/)
})

test('Latin stays optional, escaped and identified by language within its own passage',()=>{
  const r=parts[4].reading
  const html=readingHtml(r,rows)
  assert.equal(html.match(/class="original-latin"/g)?.length,2)
  assert.match(html,/>I\.6<\/h3>/)
  assert.match(html,/<details class="original-latin"><summary>Latin · columns <span class="range">980–981<\/span><\/summary><div lang="la">/)
  assert.match(html,/<summary>Latin · column 981<\/summary>/)
  assert.match(html,/<section id="text-6">/)
  assert.doesNotMatch(html,/id="text-[47]"/)
  const probe=readingHtml(parts[0].reading,[['I.1 · 977–978','part <one>','<test> & <value>\npart two']])
  assert.match(probe,/&lt;test&gt; &amp; &lt;value&gt;<\/p><p>part two/)
  assert.doesNotMatch(probe,/<test>|<one>/)
  assert.match(sourceLinks(r),/AI-assisted working translation/)
  assert.match(plain(printOrder('books/'+key)),/J.-P. Migne/)
  assert.ok(plain(printOrder('books/'+key)).includes(parts[20].pause))
  assert.ok(beforeText(reading('antony-hands')).includes('rest'))
  assert.ok(beforeText(reading('antony-thief')).includes('care'))
  assert.equal(parts[2].skip?.[0],key+'-4')
})

test('All notes open beside the relevant paragraph and lead back to named sources and readings',()=>{
  const annotations=textualNotes[key]
  assert.equal(Object.keys(annotations).length,rows.length)
  for(const p of parts){
    const [,from,to]=p.reading.local!
    const html=readingHtml(p.reading,rows),sourcesHtml=sourceLinks(p.reading)
    assert.doesNotMatch(html,/undefined|\]\(#\//)
    for(let i=from;i<=to;i++){
      const [title,,citations]=annotations[i]
      assert.ok(plain(html).includes(title),title)
      for(const [id] of citations??[])assert.ok(plain(sourcesHtml).includes(esc(sources[id].title)),title+' '+id)
    }
    for(const [,href] of html.matchAll(/href="#\/([^"]*)"/g))assert.notEqual(route(href).section,'missing',href)
  }
  assert.equal(books[key].editions[0][0],'anMigne')
  assert.match(reflection(['[Test](#/books/antony-letters)']),/href="#\/books\/antony-letters"/)
  assert.match(reflection(['[Test](#/practices/fasting)']),/href="#\/practices\/fasting"/)
})

test('Each source is typeset once, even when several paragraphs point to it',()=>{
  for(const person of people){
    const html=citationList(person.evidence)
    assert.equal((html.match(/class="reference"/g)??[]).length,new Set(person.evidence.map(([id])=>id)).size,person.id)
    for(const [id,line,anchor] of person.evidence){
      assert.ok(html.includes(esc(sourceHref(id,anchor))),person.id+' '+id)
      assert.ok(plain(html).includes(esc(line)),person.id+' '+line)
    }
  }
})
