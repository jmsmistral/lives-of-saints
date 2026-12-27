import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {lives,passageBooks,selections,reading,sources} from '../content/library.ts'
import {bookPage} from '../src/catalogue.ts'
import {front,passage,readingHtml} from '../src/life.ts'
import {goSource} from '../src/shared.ts'
import {printOrder} from '../src/print.ts'

test('a shared reference links a reading to the right book both ways',()=>{
  const expected={
    'andre-silent':'friend-of-the-suffering',
    'parumala-priest':'sacred-lamps',
    wine:'theodosius-life',
    'dijon-prayer':'dijon-works',
    dijon:'praise-of-glory',
    'damascus-salary':'awad',
    'kim-twenty':'kim-letters',
    'atka-loss':'atka-yukon',
    'mackillop-woods':'single-year',
    'iasi-hymn':'veniamin'
  }
  for(const [id,book] of Object.entries(expected)){
    assert.equal(passageBooks[id],book)
    assert.ok(passage(id).includes('href="#/books/'+book+'"'),id)
    assert.ok(bookPage(book).includes('href="#/read/'+id+'"'),book)
  }
  assert.doesNotMatch(bookPage('miracle-man'),/read\/andre-silent/)
  const ids=Object.values(selections).flatMap(map=>Object.values(map).flat())
  assert.equal(new Set(ids).size,ids.length)
})

test('visitors in a longer Life introduce the book by its actual subject',()=>{
  for(const [visitor,subject] of Object.entries({
    theophil:'ioannikios',scholastica:'benedict','gregory-nyssa':'macrina',
    'maria-cabeza':'isidore',dimitri:'maria-paris',yuri:'maria-paris'
  })){
    const ticket=front(lives[visitor])
    assert.ok(ticket.includes('The Life of '+lives[subject].name+' · '),visitor)
  }
  assert.match(front(lives.antony),/The whole Life/)
})

test('a shorter retelling offers the related guide without calling it the same work',()=>{
  assert.match(passage('dositheos'),/Related guide/)
  assert.doesNotMatch(passage('dositheos'),/The whole work/)
  assert.match(passage('dos-again'),/The whole work/)
})

test('the Lisieux correspondence counts exchanges and names the person or object on each side',()=>{
  const id='lisieux-letters'
  const readers=['therese-marie','therese-cousin','therese-portrait','therese-likeness']
  const book=bookPage(id)
  const top=book.split('class="actions"')[0]
  assert.match(top,/4 passages/)
  assert.match(top,/href="#\/read\/therese-marie"/)
  assert.match(top,/8 min/)
  assert.match(top,/Free/)
  assert.doesNotMatch(top,/Purchase/)
  assert.match(book,/Purchase · English/)
  for(const key of readers){
    const r=reading(key)
    const html=passage(key)
    assert.equal(passageBooks[key],id)
    assert.ok(book.includes('href="#/read/'+key+'"'))
    assert.ok(r.second)
    for(const part of [r,r.second]){
      assert.equal(sources[part.source].access,'Free')
      assert.ok(part.action)
      assert.ok(html.includes(goSource(part)))
    }
    assert.doesNotMatch(html,/Open second text/)
  }
  assert.match(passage('therese-portrait'),/View the photograph/)
  assert.match(goSource({...reading('therese-marie'),action:'<i>Marie & Thérèse</i>'}),/&lt;i&gt;Marie &amp; Thérèse&lt;\/i&gt;/)
  const photo=printOrder('shelf',['read/therese-portrait'])
  assert.ok(photo.includes(sources.ls43.url))
  assert.ok(photo.includes(sources.ls258.url))
})

test('the bird in the 1912 printing can be read beside the photograph of the handwritten page',()=>{
  const r=reading('therese-bird')
  const rows=JSON.parse(readFileSync('public/text/fleur.json','utf8'))
  const html=readingHtml(r,rows)
  assert.match(html,/I draw away from you/)
  assert.match(html,/it is still in the sun’s rays/)
  assert.equal(html.match(/class="textual-note"/g)?.length,2)
  for(const address of [sources.ls5r.url,sources.lis11.url+'#218',sources.soulOld.url+'#id00763']){
    assert.ok(html.includes(address),address)
  }
  assert.ok(passage('therese-bird').includes('#/read/therese-marie'))
  assert.ok(passage('therese-marie').includes('#/read/therese-bird'))
})
