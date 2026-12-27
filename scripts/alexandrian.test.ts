import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {guides,lives,passageBooks,reading,sources,stopId} from '../content/library.ts'
import {credits,originals,plates,textualNotes} from '../content/local.ts'
import {passage,readingHtml} from '../src/life.ts'

function parts(id:string):[string,string,string?][] {
  return JSON.parse(readFileSync('public/text/'+id+'.json','utf8'))
}

test('Theodora keeps a complete sequence of 21 sections distinct from the later accounts',()=>{
  const a=parts('alexandrian')
  const stops=guides.alexandrian
  const seen:number[]=[]
  assert.equal(stops.length,13)
  assert.equal(a.length,21)
  for(const [i,part] of stops.entries()){
    const r=part.reading
    const [key,start,end]=r.local!
    assert.equal(r.source,'taGh')
    assert.equal(key,'alexandrian')
    const first=Number(/pp?\. (\d+)/.exec(r.span)![1])
    assert.equal(r.anchor,'page='+(first+18))
    for(let n=start;n<=end;n++){
      seen.push(n)
      assert.equal(a[n][0].split(/\s/)[0],'§'+(n+1))
      assert.ok(textualNotes[key][n])
      assert.equal(a[n].length,2)
    }
    if(part.skip){
      const page=passage(stopId(key,i)),target=part.skip[0]
      const link=page.indexOf('href="#/read/'+target+'"')
      assert.ok(link>0&&link<page.indexOf('aria-label="Source text"'))
      assert.equal(reading(target).local![0],key)
      assert.ok(reading(target).local![1]>end)
    }
  }
  assert.deepEqual(seen,a.map((_,i)=>i))
  assert.match(a[11][1],/ten years/)
  assert.match(a[15][1],/seven years/)
  assert.match(a[20][1],/Abba Theodore, the spiritual son/)
  assert.match(credits.alexandrian,/Wessely/)
  assert.equal(lives.theodora.reading.source,'theodO')
  assert.equal(passageBooks['theodora-caxton'],'golden-legend')
  assert.equal(passageBooks['theodora-disguise'],'disguise')
})

test('The three later passages carry column numbers and the calendar has its own Greek and miniature',()=>{
  const a=parts('metaphrastes')
  const b=parts('menologion')
  assert.equal(a.length,3)
  assert.equal(b.length,1)
  assert.equal(originals.metaphrastes[2],'column')
  assert.equal(originals.menologion[2],'page')
  for(const [i,id] of ['city','birth','grave'].entries()){
    const r=reading('theodora-'+id)
    assert.deepEqual(r.local,['metaphrastes',i,i])
    assert.equal(r.source,'ta115A')
    assert.equal(r.anchor,'page='+[364,376,378][i])
    assert.match(a[i][2]!,/[α-ω]/)
    assert.ok(textualNotes.metaphrastes[i])
  }
  assert.ok(sources.taVatStart.url.endsWith('/0185'))
  assert.ok(sources.taVatEnd.url.endsWith('/0213'))
  const notice=reading('theodora-notice')
  assert.ok(sources[notice.source].url.endsWith('/0051'))
  assert.match(b[0][2]!,/Θεοδώρας/)
  assert.equal(plates.menologion[0],lives.theodora.art)
  assert.match(readingHtml(notice,b),/theodAr\.jpg/)
})
