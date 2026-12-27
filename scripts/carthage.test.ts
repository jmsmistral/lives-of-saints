import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {art,books,lives,passageBooks,reading,selections,sourceHref} from '../content/library.ts'
import {beforeText,credits,plates,textualNotes} from '../content/local.ts'
import {passage,readingHtml} from '../src/life.ts'
import {esc,sourceLinks} from '../src/shared.ts'

type Row=[string,string,string]
const text=(file:string):Row[]=>JSON.parse(readFileSync('public/text/'+file+'.json','utf8'))
const book='augustine-saints'
const sermon=text('feast')
const longer=text('erfurt')

test('each form of the feast sermons can be read through, with its own language, leaves and section numbers',()=>{
  const keys=Object.values(selections[book]).flat()
  assert.equal(keys.length,8)
  for(const [id,rows] of [['feast',sermon],['erfurt',longer]] as const){
    const covered:number[]=[]
    assert.match(credits[id],/AI-assisted/)
    const part=keys.filter(k=>reading(k).local?.[0]===id)
    for(const k of part){
      const r=reading(k)
      assert.equal(passageBooks[k],book)
      assert.ok(beforeText(r))
      assert.ok(sourceLinks(r).includes(esc(sourceHref(r.source,r.anchor))))
      const [,a,b]=r.local!
      const html=readingHtml(r,rows)
      assert.equal(html.match(/<div lang="la">/g)?.length,b-a+1)
      assert.doesNotMatch(html,/\]\(#\//)
      for(let n=a;n<=b;n++){
        const [heading,en,la]=rows[n]
        assert.ok(en&&la&&en!==la)
        assert.ok(html.includes(esc(heading.split(' · ')[0])))
        assert.ok(html.includes(esc(textualNotes[id][n][0])))
        covered.push(n)
      }
      if(id==='feast'){
        assert.match(html,/Latin · columns? /)
        assert.equal(r.anchor,a<4?'page=648':a<9?'page=649':'page=650')
      }else{
        assert.match(html,/Latin · folios? /)
        assert.doesNotMatch(html,/Latin · column/)
        assert.equal(r.source,a===0?'perLeaf270':'perLeaf273')
      }
    }
    assert.deepEqual(covered.sort((a,b)=>a-b),rows.map((_,i)=>i))
  }
  assert.deepEqual(sermon.map(([h])=>h.split(' · ')[0]),['280.1','280.2','280.3','280.4','280.5','280.6','281.1','281.2','281.3','282.1','282.2','282.3'])
})

test('six photographs follow the library’s foliation and the Latin of the longer form retains the difficult readings',()=>{
  const names=['132v','133r','133v','134r','134v','135r']
  names.forEach((f,i)=>{
    const img=art[plates.erfurt[i]]
    assert.equal(img.file,'erfurt-'+f+'.jpg')
    assert.equal(img.url,sourceHref('perLeaf'+(270+i)))
    assert.ok(img.collection.includes('f. '+f))
    assert.match(img.licence,/Public Domain Mark/)
  })
  assert.match(sermon[9][2],/^Duarum sanctarum/)
  assert.match(longer[0][2],/^Quarum martyrum/)
  assert.equal(longer[4][2].match(/onerata/g)?.length,2)
  assert.match(longer[4][2],/gemendum/)
  const html=readingHtml(reading('felicity-labour'),longer)
  assert.match(html,/honorata/)
  assert.match(html,/Who forgot the cow/)
  assert.match(html,/#\/read\/perpetua-standing/)
  assert.match(readingHtml(reading('perpetua-standing'),text('pass')),/Perpetua was received/)
})

test('the feast sermons and both women are connected without identifying one book as another',()=>{
  for(const k of ['augustine','perpetua','felicity'])assert.ok(lives[k].books.includes(book))
  assert.ok(books.passion.editions.some(([s])=>s==='perHeff'))
  assert.equal(passageBooks['perpetua-claimed'],'carthage-antiquity')
  assert.equal(passageBooks['perpetua-ladder'],'passion')
  assert.match(passage('felicity-erfurt'),/#\/read\/felicity-labour/)
  assert.ok(sourceLinks(reading('perpetua-dreams')).includes('1261'))
})
