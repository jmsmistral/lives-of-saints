import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {books,lives,passageBooks,reading,selections,sources} from '../content/library.ts'
import {credits,textualNotes} from '../content/local.ts'
import {readingHtml} from '../src/life.ts'
import {bookPage} from '../src/catalogue.ts'
import {sourceLinks} from '../src/shared.ts'

const rows:[string,string,string][]=JSON.parse(readFileSync('public/text/diveyevo.json','utf8'))
test('all nine Diveyevo selections keep the Russian with the right chapter, page and plate offset',()=>{
  assert.equal(rows.length,13)
  const keys=Object.values(selections.diveyevo).flat().filter(k=>reading(k).local)
  assert.equal(keys.length,9)
  assert.equal(keys[0],'alexandra-price')
  assert.match(credits.diveyevo,/1896.*AI-assisted/)
  const seen:number[]=[]
  for(const key of keys){
    const r=reading(key)
    assert.equal(passageBooks[key],'diveyevo')
    assert.equal(r.source,'diveScan')
    const [file,start,end]=r.local!
    const [chapter,pages]=rows[start][0].split(' · ')
    assert.ok(r.span.startsWith(chapter+' · '))
    const offset=['II','III'].includes(chapter)?17:21
    assert.equal(r.anchor,'page='+(Number(pages.split('–')[0])+offset))
    const html=readingHtml(r,rows)
    assert.match(sourceLinks(r),/AI-assisted/)
    assert.equal(html.match(/<div lang="ru">/g)?.length,end-start+1)
    assert.equal(html.match(/class="textual-note"/g)?.length,end-start+1)
    for(let n=start;n<=end;n++){
      const [head,en,ru]=rows[n]
      assert.equal(file,'diveyevo')
      assert.ok(head.startsWith(chapter+' · '))
      assert.ok(textualNotes[file][n])
      assert.match(en,/[a-z]{4}/)
      assert.match(ru,/[а-я]{5}/)
      seen.push(n)
    }
  }
  assert.deepEqual(seen.sort((a,b)=>a-b),rows.map((_,i)=>i))
  assert.match(readingHtml(reading('elena-psalms'),rows),/Russian · pages <span class="range">277–278/)
})
test('distinguish the two directions of commemoration, contrary dates and the source of the garden account',()=>{
  assert.match(rows[5][2],/Марфо, помяни нас/)
  assert.match(rows[6][2],/Молитесь же и вы все о ней/)
  assert.match(rows[6][1],/pray for her/)
  assert.ok(textualNotes.diveyevo[6][2]?.some(([k])=>k==='marthaO'))
  assert.match(lives.alexandra.dates,/1787.*1789/)
  assert.match(rows[11][2],/крепостная девушка Устинья/)
  assert.match(rows[11][2],/сад общий/)
  assert.match(rows[12][2],/как будто покойно/)
  assert.ok(lives.elena.evidence.some(([id])=>id==='dvEE'))
})
test('the four books retain their Russian titles and separate catalogue access from the reading here',()=>{
  for(const key of ['diveyevo-women','diveyevo-sisters','diveyevo-office','diveyevo-martha']){
    const b=books[key], s=sources[b.editions[0][0]]
    assert.ok(b.title.endsWith(' · '+s.title))
    assert.ok(bookPage(key).includes('<i lang="ru">'+s.title+'</i>'))
  }
  assert.equal(sources.dvRsl2.access,'Uncertain')
  assert.equal(passageBooks['martha-singers'],'diveyevo-office')
  assert.equal(passageBooks['alexandra-roof'],'diveyevo-women')
})
