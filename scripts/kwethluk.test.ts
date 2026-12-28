import {test} from 'node:test'
import assert from 'node:assert/strict'
import {extras,guides,lives,passageBooks,reading,sourceHref,sources,stops} from '../content/library.ts'
import {passage} from '../src/life.ts'
import {esc} from '../src/shared.ts'

test('Kwethluk keeps the clothing story, the family interviews and the later office distinct',()=>{
  const a=lives.olga.reading,b=reading('olga-tea')
  assert.equal(a.source,'olg')
  assert.equal(passageBooks.olga,'olga-life')
  assert.equal(a.second?.anchor,'page=4')
  assert.equal(a.second?.source,'olgEarly')
  assert.match(sources.olgEarly.edition,/2008/)
  assert.match(sources[b.source].url,/kyuk\.org/)
  assert.equal(sources.ogStudy.access,'Uncertain')
  assert.equal(guides['olga-life'][4].skip?.[0],'olga-life-6')
  assert.deepEqual(guides['olga-service'].map(p=>p.reading.anchor),[1,3,5,9,11,13,15,18].map(n=>'page='+n))
  const [epistle,gospel]=guides['olga-service'][7].reading.references!
  assert.deepEqual([epistle[0],gospel[0]],[reading('olga-garment').source,reading('olga-garment').second?.source])
})

test('An outside reading offers its companion texts beside the question with their exact locations',()=>{
  for(const id of [...Object.keys(lives),...Object.keys(extras),...Object.keys(stops)]){
    const r=reading(id)
    if(r.local||!r.references?.length)continue
    const html=passage(id).split('class="collation further"')[1]?.split('</div>')[0]
    assert.ok(html,id)
    for(const [key,where,at] of r.references){
      assert.ok(html.includes('href="'+esc(sourceHref(key,at))+'"'),id+' '+where)
      if(sources[key].access!=='Free')assert.ok(html.includes(sources[key].access),id)
    }
  }
})
