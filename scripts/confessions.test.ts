import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import test from 'node:test'
import {guides, passageBooks, sources} from '../content/library.ts'
import {textualNotes} from '../content/local.ts'
import {sourceLinks} from '../src/shared.ts'

function copy(key:string):[string,string][]{
  return JSON.parse(readFileSync('public/text/'+key+'.json','utf8'))
}
const text=copy('confessions')

test('the shorter Augustine readings keep their addresses and wording',()=>{
  const sections=new Map(text)
  const normal=(p:string)=>p.replace(/\s+/g,' ')
  for(const [head,body] of copy('aug8')){
    assert.equal(normal(body),normal(sections.get(head)!),head)
  }
  for(const id of ['augustine','garden','pontitianus','monica','at-the-window']){
    assert.equal(passageBooks[id],'confessions',id)
  }
})

test('the thirteen books offer a continuous sequence and three witnesses at every stop',()=>{
  const books=['I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII','XIII']
  const numbers=[31,18,21,31,25,26,27,30,37,70,41,43,53]
  assert.deepEqual(text.map(([head])=>head),numbers.flatMap((n,i)=>Array.from({length:n},(_,j)=>books[i]+'.'+(j+1))))
  let at=0, page=57
  for(const {reading:r} of guides.confessions){
    const [file,from,to]=r.local!
    assert.equal(file,'confessions')
    assert.equal(from,at)
    at=to+1
    const [roman,start]=text[from][0].split('.')
    const [last,end]=text[to][0].split('.')
    assert.equal(roman,last)
    assert.equal(r.span,start===end?'Paragraph '+start:'Paragraphs '+start+'–'+end)
    const n=books.indexOf(roman)+1
    const ch=sources[r.source].url.split('/Book_'+roman+'/Chapter_')[1]
    assert.match(ch,/^\d+$/)
    const [scan,latin,notes]=r.references!
    const next=Number(scan[2]!.slice(5))
    assert.ok(next>=page && next<=219)
    page=next
    const id='B'+n+'C'+ch+'S'+start
    assert.equal(notes[2],'C'+id)
    assert.equal(latin[2],n===4?':~:text=4.'+ch+'.'+start:'T'+id)
    assert.ok(sourceLinks(r).includes(sources[notes[0]].url+'#'+notes[2]))
  }
  assert.equal(at,text.length)
  const note=textualNotes.confessions[text.findIndex(([h])=>h==='X.34')]
  assert.match(note[1],/falli nollent/)
  assert.equal(note[2]![0][2],'page=164')
})
