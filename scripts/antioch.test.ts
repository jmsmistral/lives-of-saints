import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {guides,passageBooks,reading} from '../content/library.ts'
import {textualNotes} from '../content/local.ts'
import {readingHtml} from '../src/life.ts'

type Section=[string,string,string?]
const rows=(name:string):Section[]=>JSON.parse(readFileSync('public/text/'+name+'.json','utf8'))

test('The two hands in the homily and the shorter reading about silver have the same Greek and notes',()=>{
  const work='matthew-50',data=rows(work),order=guides[work]
  const columns=[37,37,38,38,41,41,42,42]
  let i=0
  for(const {reading:r} of order){
    const [key,a,b]=r.local!
    assert.equal(key,work)
    assert.equal(a,i)
    assert.equal(r.source,'zbPages')
    assert.equal(r.anchor,'page='+(28+Number(r.span.match(/pp?\. (\d+)/)?.[1])))
    const col=Number(data[a][0].match(/ · (\d+)/)?.[1])
    assert.equal(r.references![0][2],'page='+columns[col-503])
    for(;i<=b;i++){
      const [head,en,gr]=data[i]
      assert.ok(en&&gr&&!/[a-zA-Z]/.test(gr))
      assert.ok(head.startsWith('§'+(i<6?1:i<14?2:i<19?3:i<26?4:5)+' '+(i+1)+' · '))
      assert.ok(textualNotes[key][i])
    }
  }
  assert.equal(i,29)
  assert.equal(i,data.length)
  assert.match(data[11][2]!,/ἐκτείνας/)
  assert.match(data[15][2]!,/ἐκτεινομένην/)
  assert.match(data.at(-1)![1],/forever\. Amen\.$/)
  assert.match(data.at(-1)![2]!,/Ἀμήν\.$/)
  for(const k of ['chrysostom','hand-in-the-wind','hand-at-supper'])assert.equal(passageBooks[k],work)
  const silver=readingHtml(reading('chrysostom'),data)
  assert.match(silver,/honest earnings[\s\S]*οὗτος εἶπε[\s\S]*overlaid his table with silver[\s\S]*bound in prison/)
  assert.doesNotMatch(silver,/munificence/)
  assert.match(readingHtml(order.at(-1)!.reading,data),/48009013/)
})
