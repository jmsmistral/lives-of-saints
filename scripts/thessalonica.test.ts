import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {guides,passageBooks,reading,books} from '../content/library.ts'
import {textualNotes} from '../content/local.ts'
import {readingHtml} from '../src/life.ts'

function text(file:string):[string,string,string][]{
  return JSON.parse(readFileSync('public/text/'+file+'.json','utf8'))
}

test('The two sermons in PG 151 have separate reading orders and point back to the right columns',()=>{
  for(const [key,file,count] of [['peace','pal-peace',13],['tabor','pal-tabor',19],['pal-heart','pal-heart',3]] as const){
    const rows=text(file)
    assert.equal(rows.length,count)
    let next=0
    for(const {reading:r} of guides[key]){
      const [book,start,end]=r.local!
      assert.equal(book,file)
      assert.equal(start,next)
      const ref=textualNotes[file][start][2]![0]
      assert.equal(ref[0],r.source)
      assert.equal(ref[2],r.anchor)
      for(const [,en,gr] of rows.slice(start,end+1)){
        assert.ok(en.length>60&&gr.length>60)
        assert.match(gr,/\p{Script=Greek}/u)
      }
      next=end+1
    }
    assert.equal(next,rows.length)
    assert.equal(Object.keys(textualNotes[file]).length,next)
  }
  assert.equal(passageBooks.mountain,'tabor')
  assert.equal(passageBooks['pal-face'],'tabor')
  assert.equal(passageBooks['pal-lamp'],'peace')
  assert.equal(passageBooks['pal-lamb'],'tabor')
  assert.equal(books['pal-documents'].editions[0][0],'pgDossier')
  assert.equal(passageBooks['pal-singers'],'pal-documents')
  assert.equal(passageBooks['pal-icons'],'pal-documents')
})

test('The lamp has a second printed witness and the two accounts of the procession retain their authors',()=>{
  const rows=text('pal-tabor'), crowd=text('pal-crowd')
  const lamp=readingHtml(reading('pal-lamb'),rows)
  assert.match(rows[11][2],/αὐτοῖς ὀφθήσεται/)
  assert.match(rows[16][2],/λύχνον τὸ σῶμα/)
  assert.match(lamp,/lang="grc"/)
  assert.match(lamp,/pdf#page=217/)
  assert.match(lamp,/pdf#page=320/)
  assert.match(lamp,/74[0-9]{3}023/)
  assert.match(lamp,/74022005/)
  assert.equal(reading('pal-lamp').source,'pg151')
  assert.equal(reading('pal-icons').source,'pgPhil')
  assert.match(crowd[0][2],/μελῳδοὶ/)
  assert.match(crowd[1][2],/φίλους/)
})

test('The 30 numbered paragraphs in Anderson’s translation start after her introduction',()=>{
  const n:number[]=[]
  for(const {reading:r} of guides['pal-share']){
    const [a,b,start]=r.span.match(/\d+/g)!.map(Number)
    for(let i=a;i<=b;i++)n.push(i)
    assert.equal(r.source,'pgParticipation')
    assert.equal(r.anchor,'page='+(start+1))
  }
  assert.deepEqual(n,Array.from({length:30},(_,i)=>i+1))
  assert.equal(reading('pal-bowl').source,'pgShareWeb')
  assert.equal(passageBooks['pal-bowl'],'pal-share')
})
