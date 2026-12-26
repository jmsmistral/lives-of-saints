import test from 'node:test'
import assert from 'node:assert/strict'
import {passageBooks,selections} from '../content/library.ts'
import {bookPage} from '../src/catalogue.ts'
import {passage} from '../src/life.ts'

test('a shared reference links a reading to the right book both ways',()=>{
  const expected={
    'andre-silent':'friend-of-the-suffering',
    'parumala-priest':'sacred-lamps',
    wine:'theodosius-life',
    'dijon-prayer':'dijon-works',
    dijon:'praise-of-glory',
    'damascus-salary':'awad',
    'kim-twenty':'kim-letters',
    'atka-loss':'atka-yukon',
    'mackillop-woods':'single-year',
    'iasi-hymn':'veniamin'
  }
  for(const [id,book] of Object.entries(expected)){
    assert.equal(passageBooks[id],book)
    assert.ok(passage(id).includes('href="#/books/'+book+'"'),id)
    assert.ok(bookPage(book).includes('href="#/read/'+id+'"'),book)
  }
  assert.doesNotMatch(bookPage('miracle-man'),/read\/andre-silent/)
  const ids=Object.values(selections).flatMap(map=>Object.values(map).flat())
  assert.equal(new Set(ids).size,ids.length)
})

test('a shorter retelling offers the related guide without calling it the same work',()=>{
  assert.match(passage('dositheos'),/Related guide/)
  assert.doesNotMatch(passage('dositheos'),/The whole work/)
  assert.match(passage('dos-again'),/The whole work/)
})
