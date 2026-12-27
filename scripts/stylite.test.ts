import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {books,passageBooks,reading,sources} from '../content/library.ts'
import {beforeText,originals,textualNotes} from '../content/local.ts'
import {readingHtml} from '../src/life.ts'

type Section = [string,string,string?]
const rows=(file:string):Section[]=>JSON.parse(readFileSync('public/text/'+file+'.json','utf8'))

test('Theodoret XXVI follows the Greek edition through the prayer, with four parallel texts',()=>{
  const data=rows('teleda')
  const readings='snow order bassus smith rivers beard chief sheaf ravenna ninth honey'.split(' ').map(k=>'symeon-'+k)
  const seen:number[]=[]
  assert.equal(data.length,26)
  assert.equal(data.filter(a=>a[2]).length,4)
  assert.deepEqual(originals.teleda[3],[9,22,23,25])
  for(const key of readings){
    const r=reading(key),[k,i,j]=r.local!
    assert.equal(k,'teleda')
    assert.equal(passageBooks[key],'syrian-monks')
    assert.equal(r.source,books['syrian-monks'].editions[0][0])
    assert.equal(sources[r.source].by,'Theodoret of Cyrrhus')
    assert.equal(r.anchor,'page='+(622+parseInt(data[i][0].split(' · ')[1])))
    const html=readingHtml(r,data)
    assert.equal(html.split('lang="grc"').length-1,data.slice(i,j+1).filter(x=>x[2]).length)
    for(let n=i;n<=j;n++)seen.push(n)
  }
  assert.deepEqual(seen,Array.from(data.keys()))
  assert.match(data[9][2]!,/γνώμη/)
  assert.match(data[23][1],/conversation with God/)
  assert.match(data[25][1],/the way of life of the Gospel\.$/)
  assert.match(beforeText(reading('symeon-order')),/read\/symeon-smith/)
  assert.match(beforeText(reading('symeon-bassus')),/read\/symeon-smith/)
  assert.match(textualNotes.teleda[24][1],/Jews/)
  assert.match(textualNotes.teleda[25][1],/variant/)
})
