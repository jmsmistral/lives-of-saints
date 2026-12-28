import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {books,extras,guides,lives,passageBooks} from '../content/library.ts'
import {credits,readingByline,textualNotes} from '../content/local.ts'
import {readingHtml} from '../src/life.ts'

const works=[
  ['olympias-life','zfLife',409,423,6,18,15,36,4],
  ['sergia','zfReturn',44,51,8,16,9,22,3]
] as const

for(const [work,source,first,last,offset,chapters,sittings,count,short] of works){
  const rows:[string,string,string][]=JSON.parse(readFileSync('public/text/'+work+'.json','utf8'))
  test(work+' follows its own print, from the blessing to the last Amen',()=>{
    assert.equal(rows.length,count)
    assert.equal(guides[work].length,sittings)
    assert.equal(books[work].editions[0][0],source)
    assert.ok(lives.olympias.books.includes(work))
    assert.match(credits[work],/without independent scholarly review/)
    assert.ok(rows[0][0].startsWith('Title · '))
    assert.ok(rows[0][1].includes('Give the blessing'))
    assert.ok(rows.at(-1)![2].endsWith('Ἀμήν.'))
    let previous:number=first,chapter=0,next=0
    for(const {reading:r} of guides[work]){
      const [id,a,b]=r.local!
      assert.equal(id,work)
      assert.equal(r.work,work)
      assert.equal(r.source,source)
      assert.match(readingByline(r),/Working translation.*AI assistance/)
      assert.equal(a,next)
      assert.equal(r.anchor,'page='+(offset+parseInt(rows[a][0].split(' · ')[1])))
      const html=readingHtml(r,rows)
      assert.equal(html.match(/class="textual-note"/g)?.length,b-a+1)
      assert.equal(html.match(/class="parallel-text"/g)?.length,b-a+1)
      assert.doesNotMatch(html,/undefined|NaN|\]\(#\//)
      for(;next<=b;next++){
        const [label,en,gr]=rows[next]
        const [unit,p]=label.split(' · ')
        const n=unit==='Title'?0:parseInt(unit.slice(1))
        assert.ok(chapter===n||chapter+1===n,label)
        chapter=n
        const [start,end=start]=p.split('–').map(Number)
        assert.ok(previous<=start&&start<=previous+1&&end>=start,label)
        previous=end
        assert.match(en,/[a-z]/)
        assert.match(gr,/[α-ω]/)
        assert.doesNotMatch(gr,/[a-zA-Z]/)
        assert.ok(textualNotes[work][next]?.[2]?.length)
      }
    }
    assert.equal(next,count)
    assert.equal(previous,last)
    assert.equal(chapter,chapters)
  })
  test(work+' has independent short readings using the same annotated passages',()=>{
    const picks=Object.entries(extras).filter(([,e])=>e.reading.work===work)
    assert.equal(picks.length,short)
    for(const [k,e] of picks){
      const [id,a,b]=e.reading.local!
      assert.equal(id,work)
      assert.equal(e.person,'olympias')
      assert.equal(passageBooks[k],work)
      assert.equal(e.reading.anchor,'page='+(offset+parseInt(rows[a][0].split(' · ')[1])))
      assert.ok(a>=0&&a<=b&&b<rows.length)
    }
  })
}
