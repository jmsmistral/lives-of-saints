import test from 'node:test'
import assert from 'node:assert/strict'
import {books, guides, nameFor, paths, reading, selections, sourceHref, year, sources} from '../content/library.ts'
import {printOrder} from '../src/print.ts'
import {reader} from '../src/store.ts'
import {esc} from '../src/shared.ts'

test('every printed guide uses the text and sittings of its own edition',()=>{
  for(const [id,parts] of Object.entries(guides)){
    const html=printOrder('books/'+id)
    assert.equal((html.match(/class="entry paper-stop"/g)??[]).length,parts.length)
    for(const {title,reading:r} of parts){
      assert.ok(html.includes(esc(title)),title)
      assert.ok(html.includes(esc(sources[r.source].url)),r.source)
    }
    assert.doesNotMatch(html,/<button|undefined|\]\(#\//)
  }
  const older=printOrder('books/story-of-a-soul')
  assert.match(older,/T\. N\. Taylor/)
  assert.doesNotMatch(older,/John Clarke|Purchase/)
  assert.match(printOrder('books/life-of-antony'),/Ellershaw/)
})
test('print all months together or separately, including both short readings',()=>{
  const pages=year.map((m,i)=>{
    const html=printOrder('paths/month-'+(i+1))
    assert.ok(html.includes(esc(m.forward)))
    assert.ok(html.includes(esc(m.edition)))
    assert.equal((html.match(/class="entry part"/g)??[]).length,4)
    assert.match(html,/Companion · /)
    assert.match(html,/Return · /)
    return html
  })
  assert.equal(printOrder('paths/year'),pages.join(''))
  assert.equal(printOrder('paths/month-5/again'),'')
  assert.match(printOrder('paths/first-evenings'),/Return · Antony/)
  for(const [id,p] of Object.entries(paths)){
    const html=printOrder('paths/'+id)
    assert.ok(html.includes(esc(p.title))&&html.includes(esc(p.longer[1])))
    assert.doesNotMatch(html,/<button|undefined|\]\(#\//)
  }
})
test('only saved titles enter the shortlist, in the order chosen',()=>{
  reader.items['read/antony']={read:true,note:'Private paragraph',marker:'My own page'}
  reader.items['read/monica']={read:true}
  const listing=printOrder('shelf',['books/story-of-a-soul','read/antony'])
  assert.match(listing,/John Clarke[\s\S]*?T\. N\. Taylor[\s\S]*?Athanasius/)
  assert.doesNotMatch(listing,/My own page|Private paragraph|Monica|read\/antony|aria-pressed/)
  assert.doesNotMatch(printOrder('paths/first-evenings'),/Private paragraph/)
})

test('a book without a whole reading order prints all its references and the actual places to start',()=>{
  for(const [id,b] of Object.entries(books)){
    if(guides[id])continue
    const page=printOrder('books/'+id)
    for(const [k,why,at] of b.editions){
      assert.ok(page.includes(esc(sourceHref(k,at))),id+'/'+k)
      assert.ok(page.includes(esc(why)),id+'/'+k)
    }
    for(const key of Object.values(selections[id]??{}).flat()){
      assert.ok(page.includes(esc(nameFor('read/'+key))),key)
      const r=reading(key)
      assert.ok(page.includes(esc(r.cue)),key)
      if(r.second)assert.ok(page.includes(esc(r.second.cue)),key)
    }
    assert.doesNotMatch(page,/<button|undefined|\]\(#\//)
  }
})
