import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {extras,lives,passageBooks,reading,sources} from '../content/library.ts'
import {beforeText,credits,originals,textualNotes} from '../content/local.ts'
import {passage,readingHtml} from '../src/life.ts'
import {editorialLine} from '../src/shared.ts'

function sections(id:string):[string,string,string][] {
  return JSON.parse(readFileSync('public/text/'+id+'.json','utf8'))
}

test('Gaza keeps the correspondence distinct from the teaching, its parallels and the chancellor',()=>{
  const talks=sections('judgement')
  assert.deepEqual(lives.dorotheos.reading.local,['judgement',4,5])
  assert.deepEqual(reading('gaza-whole').local,['judgement',0,8])
  assert.deepEqual(talks.slice(0,9).map(([head])=>head.split(/\s/)[0]),Array.from({length:9},(_,i)=>'VI.'+(i+1)))
  assert.deepEqual(talks.slice(9).map(([head])=>head.split(/\s/)[0]),['V.4','IX.2','X.2','XI.7'])
  assert.match(talks[8][2],/κύκλον/)
  assert.match(talks[9][2],/Ἰωάννῃ/)
  assert.match(talks[11][2],/λυχνικὸν/)
  assert.match(talks[12][2],/ξενοδόχον/)
  assert.equal(reading('gaza-sheep').source,'doroDis')
  assert.equal(passageBooks['gaza-isaac'],'sayings')
  assert.equal(passageBooks['gaza-ammonas'],'sayings')
  assert.match(readingHtml(reading('gaza-circle'),talks),/figure class="compass"/)
  assert.doesNotMatch(readingHtml(reading('dorotheos'),talks),/figure class="compass"/)
  for(const [id,x] of Object.entries(extras)){
    if(!id.startsWith('gaza-'))continue
    assert.ok(beforeText(x.reading),id)
    const loc=x.reading.local
    if(!loc)continue
    assert.equal(passageBooks[id],loc[0]==='gaza-letters'?'gaza-letters':loc[0]==='gaza-sayings'?'sayings':'dorotheos')
    assert.match(credits[loc[0]],/AI-assisted/)
    assert.ok(originals[loc[0]])
    const rows=sections(loc[0])
    for(let n=loc[1];n<=loc[2];n++)assert.ok(textualNotes[loc[0]][n]&&rows[n][2],id)
  }
})

test('The questions in civil type have independent page, Slavonic and Russian references',()=>{
  const letters=sections('gaza-letters')
  const nos=[312,313,314,315,316,326,327,328,332,333]
  assert.deepEqual(letters.map(([,body])=>Number(/^Question (\d+)/.exec(body)?.[1])),nos)
  assert.deepEqual(letters.map(([, ,body])=>Number(/^Вопросъ (\d+)/.exec(body)?.[1])),nos)
  assert.equal(reading('gaza-cover').anchor,'page=263')
  assert.equal(reading('gaza-psalms').anchor,'page=273')
  assert.deepEqual(reading('gaza-city').local,['gaza-letters',6,6])
  for(const [i,n] of nos.entries()){
    const lines=textualNotes['gaza-letters'][i][2]!
    const russian=lines.find(([id])=>id.startsWith('doRus'))!
    assert.ok(sources[russian[0]].url.endsWith('/'+(n-2)),n.toString())
    assert.notEqual(sources[russian[0]].url,sources.do1852small.url)
  }
})

test('A reader can take a shorter route before entering a difficult section',()=>{
  const page=passage('gaza-whole')
  for(const id of ['gaza-wound','gaza-circle']){
    const n=page.indexOf('href="#/read/'+id+'"')
    assert.ok(n>0&&n<page.indexOf('aria-label="Source text"'))
    assert.ok(reading(id).local![1]>6)
  }
  const s=editorialLine('<img src=x> [circle](#/read/gaza-circle) [bad](javascript:bad)')
  assert.ok(!s.includes('<img')&&!s.includes('href="javascript:')&&s.includes('href="#/read/gaza-circle"'))
})
