import {test} from 'node:test'
import assert from 'node:assert/strict'
import {reading,sourceHref,sources} from '../content/library.ts'
import {esc,ext,goSource,refEntry,sourceLinks} from '../src/shared.ts'
import {printEdition} from '../src/print.ts'

test('Citations can open a journal on the physical page or download the same file',()=>{
  for(const [id,source] of Object.entries(sources)){
    if(!source.pdf||source.pdf===source.url)continue
    const href=sourceHref(id,'page=2'), u=new URL(href)
    assert.equal(u.searchParams.get('file'),source.pdf)
    assert.equal(new URL(source.pdf).origin,u.origin)
    assert.ok(u.hash.startsWith('#page=2'))
    const html=refEntry([id,'Printed edition','page=2'])
    assert.ok(html.includes(esc(href)))
    assert.ok(html.includes(esc(source.pdf+'#page=2')))
    assert.match(html,/Download PDF · file p.\s2/)
    assert.match(html,/opens in a new tab/)
  }
  assert.match(sourceHref('lvivOriginal','page=3'),/#page=3&pagemode=none$/)
  const link=goSource(reading('margaret-writer'))
  assert.match(link,/viewer\.html\?file=.*#page=13/)
  assert.match(link,/Open passage/)
  assert.doesNotMatch(link,/Download/)
})

test('An attachment has an honest action and two locators when file and print pagination differ',()=>{
  for(const [id,file,print] of [['sava-assembly',168,151],['simeon-council',168,151],['kim-sewing',29,247]] as const){
    const first=reading(id)
    const r=first.second?{...first.second,minutes:first.minutes}:first
    assert.equal(sources[r.source].pdf,sources[r.source].url)
    assert.ok(r.cue.includes('page '+file+' of the file'))
    assert.ok(r.span.includes('p. '+print))
    assert.match(goSource(r),/Download PDF/)
    assert.doesNotMatch(goSource(r),/opens in a new tab|Open passage/)
    assert.ok(printEdition(r).includes('PDF p. '+file))
    assert.ok(sourceLinks(first).replaceAll(' ',' ').includes('PDF p. '+file))
  }
  assert.match(ext(sourceHref('scBaselII','page=10'),'Latin'),/i-download/)
  assert.match(ext(sourceHref('sc1563','page=6'),'Latin'),/PDF p\.\s6/)
  assert.doesNotMatch(ext(sourceHref('syLentPdf','page=9'),'English'),/i-download/)
})
