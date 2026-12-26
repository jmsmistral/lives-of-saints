import test from 'node:test'
import assert from 'node:assert/strict'
import {initial,parseBackup,mergeBackups} from '../src/state.ts'
import {comparison, nameFor, pairs, paths, routes, visitFor} from '../content/library.ts'
import {passage, together} from '../src/life.ts'
import {pathPage} from '../src/journeys.ts'

test('a return shares the original note but has an independent reading position',()=>{
  const r=initial(), entry='paths/desert/poemen-knees', again='paths/desert/again'
  const earlier=visitFor(entry)!, returning=visitFor(again)!
  assert.equal(returning.step.kind,'return')
  assert.equal(returning.step.read,earlier.step.read)
  assert.match(nameFor(again)!,/^Return · Poemen/)
  for(const v of [earlier,returning]){
    const html=passage(v.step.read,v)
    assert.match(html,/data-action="note" data-key="read\/poemen-knees"/)
  }
  r.items['read/poemen-knees']={note:'Who speaks first?'}
  r.positions[entry]={y:1255,at:'text-30',offset:-117}
  r.positions[again]={y:0}
  r.last=r.cursors['paths/desert']=again
  const copy=parseBackup(JSON.stringify(r))
  const merged=mergeBackups(initial(),copy)
  assert.deepEqual(merged,r)
  assert.equal(merged.positions[entry].y,1255)
  assert.equal(merged.positions[again].y,0)
})
test('the entire route is navigable in order without marking anything read',()=>{
  for(const id of Object.keys(paths)){
    const html=pathPage(id)
    const steps=routes[id].steps
    let at=-1
    for(const [i,step] of steps.entries()){
      const index=html.indexOf('href="#/'+step.key+'"',at+1)
      assert.ok(index>at,step.key)
      const visit=visitFor(step.key)!
      assert.equal(visit.i,i)
      const page=passage(step.read,visit)
      for(const adjacent of [steps[i-1],steps[i+1]]){
        if(adjacent)assert.ok(page.includes('href="#/'+adjacent.key+'"'),step.key)
      }
      assert.ok(page.includes('href="#/paths/'+id+'"'))
      at=index
    }
  }
})
test('a reading address cannot introduce markup, query parameters or a personal note',()=>{
  const entry='paths/desert/again'
  for(const suffix of ['#note','?from=me','/no/longer','"><img>']){
    assert.throws(()=>parseBackup(JSON.stringify({...initial(),last:entry+suffix})))
    assert.equal(visitFor(entry+suffix),undefined)
  }
  assert.throws(()=>parseBackup(JSON.stringify({...initial(),items:{[entry]:{note:'one'}}})))
  assert.equal(visitFor('paths/desert/unpublished'),undefined)
})

test('each comparison leads to the two source passages and keeps their own notes',()=>{
  const ids=[...pairs.map(x=>x.id),...Object.keys(paths).filter(k=>paths[k].together)]
  for(const id of ids){
    const pair=comparison(id)!, html=together(id)
    assert.equal(pair.theme,nameFor('together/'+id))
    assert.equal(pair.passages.length,2)
    for(const [read] of pair.passages){
      const target=paths[id]?'paths/'+id+'/'+read:'read/'+read
      assert.ok(html.includes('href="#/'+target+'"'),target)
      assert.ok(html.includes('data-action="reading-source" data-key="'+read+'"'))
      assert.ok(html.includes('data-action="note" data-key="read/'+read+'"'))
    }
    if(!paths[id])continue
    const second=pair.passages[1][0]
    const v=visitFor('paths/'+id+'/'+second)!
    const toPair='href="#/together/'+id+'"'
    assert.ok(pathPage(id).includes(toPair))
    assert.ok(passage(second,v).includes(toPair))
    assert.ok(html.includes('href="#/'+v.route.steps[v.i+1].key+'"'))
  }
})
