import test from 'node:test'
import assert from 'node:assert/strict'
import {art,reading,nameFor,sources,sourceHref} from '../content/library.ts'
import {credits,plates} from '../content/local.ts'
import {about,creditList,register} from '../src/about.ts'
import {esc,picture} from '../src/shared.ts'

test('Each illustration has a linked source, rights statement and route back to a reading',()=>{
  const html=creditList('plates','')
  const rows=html.split('<article ').slice(1)
  assert.equal(rows.length,Object.keys(art).length)
  for(const row of rows){
    const id=row.match(/data-key="([^"]+)"/)?.[1]!
    const a=art[id]
    assert.ok(a?.licence)
    assert.ok(row.includes('href="'+esc(a.url)+'"'),id)
    const routes=[...row.matchAll(/href="#\/([^"]+)"/g)].map(m=>m[1])
    assert.ok(routes.length,id)
    for(const key of routes)assert.ok(nameFor(key),key)
  }
  assert.ok(creditList('plates','Muschio').includes('geHand'))
  assert.ok(creditList('plates','Gregory Armenia Tatev').includes('tatevClass'))
})
test('Each local text credit leads to the associated source text',()=>{
  const rows=creditList('texts','').split('<article ').slice(1)
  assert.equal(rows.length,Object.keys(credits).length)
  const files=new Set()
  for(const row of rows){
    const id=row.match(/href="#\/read\/([^"]+)"/)?.[1]!
    const r=reading(id)
    assert.ok(sources[r.source]&&r.local,id)
    assert.ok(row.includes('Edition &amp; directions'))
    files.add(r.local![0])
  }
  assert.deepEqual(files,new Set(Object.keys(credits)))
  assert.ok(creditList('texts','lowther clarke').includes('life-of-macrina'))
  assert.ok(creditList('texts','Zhurina').includes('polotsk'))
  assert.ok(register('plates').includes(sourceHref('geClergy2','bd')))
  assert.ok(register('texts','<script>').includes('&lt;script&gt;'))
})
test('About pairs its opening and the essay on the selection with credited illustrations',()=>{
  const [opening,essay]=about().split('<div class="edition-body">')
  assert.ok(opening.includes(picture('tatevClass')))
  assert.ok(essay.includes(picture('martin')))
})
test('About links the selection to the cited texts',()=>{
  const page=about()
  for(const [,key] of page.matchAll(/href="#\/([^"]+)"/g)){
    if(['lives/companion','about/plates','about/texts','shelf','practices'].includes(key))continue
    assert.ok(nameFor(key),key)
  }
  assert.ok(page.includes('read/tatev-atom'))
})

test('Illustrations in a reading keep their source and rights with the image on paper',()=>{
  for(const group of Object.values(plates)){
    for(const id of Object.values(group)){
      const a=art[id], notice=picture(id,false,true).split('<span class="print-only">')[1]!
      assert.ok(notice,id)
      for(const text of [a.title,a.maker,a.date,a.collection,a.licence]){
        assert.ok(notice.replace(/<[^>]+>/g,'').includes(esc(text)),id+' '+text)
      }
      assert.ok(notice.includes(esc(a.url)),id)
      if(a.licenceUrl)assert.ok(notice.includes(esc(a.licenceUrl)),id)
    }
  }
})
