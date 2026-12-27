import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {books,guides,passageBooks,reading,sources} from '../content/library.ts'
import {beforeText,textualNotes} from '../content/local.ts'
import {readingHtml} from '../src/life.ts'

type Section = [string,string,string?]
const rows=(name:string):Section[]=>JSON.parse(readFileSync('public/text/'+name+'.json','utf8'))

test('The Georgian Life begins at the heading on p. 7 and ends before the Latin on p. 59',()=>{
  const data=rows('kartli')
  const seen:number[]=[]
  assert.equal(guides.kartli.length,30)
  assert.equal(data.length,57)
  for(const {reading:r} of guides.kartli){
    const [k,a,b]=r.local!
    assert.equal(k,'kartli')
    assert.equal(r.anchor,'page='+(parseInt(data[a][0].split(' · ').at(-1)!)+8))
    assert.equal(r.source,books.kartli.editions[0][0])
    for(let j=a;j<=b;j++)seen.push(j)
  }
  assert.deepEqual(seen,Array.from(data.keys()))
  assert.match(data[0][1],/^The Conversion of King Mirian/)
  assert.match(data[37][1],/I, Sidonia, was awake/)
  assert.match(data.at(-1)![1],/true faith\.$/)
  assert.match(beforeText(reading('kartli-8')),/dream/)
  assert.match(beforeText(reading('kartli-14')),/care/)
  assert.equal(guides.kartli[18].skip?.[0],'kartli-20')
  assert.equal(guides.kartli[29].skip?.[0],'nino-rufinus')
})

test('The four histories have independent author credits and passage locators',()=>{
  const historians=['nino','nino-rufinus','nino-sozomen','nino-theodoret']
  assert.deepEqual(historians.map(k=>passageBooks[k]),['socrates','rufinus','sozomen','cyrrhus-history'])
  assert.deepEqual(historians.map(k=>reading(k).anchor),['page=58','page=477','page=297','page=78'])
  assert.deepEqual(historians.map(k=>sources[reading(k).source].by),
    ['Socrates Scholasticus','Rufinus of Aquileia','Sozomen','Theodoret of Cyrrhus'])
  const latin=readingHtml(reading(historians[1]),rows('rufinus'))
  assert.equal(latin.split('lang="la"').length-1,9)
  assert.match(latin,/Fabricari tamen ecclesiam/)
  assert.match(latin,/Bacurius/)
  assert.match(rows('socrates')[0][1],/king’s son/)
  assert.match(rows('sozomen')[2][1],/the queen and the captive/)
})

test('The three comparisons after the Georgian Life keep their own boundaries, voices and cautions',()=>{
  const keys=['nino-years','nino-cross','nino-lake','nino-sidina','nino-ink']
  assert.deepEqual(keys.map(k=>passageBooks[k]),['moktsevai','nune','nouni','nouni','nouni'])
  assert.deepEqual(keys.map(k=>reading(k).anchor),['page=69','page=73','page=79','page=91','page=95'])
  assert.equal(new Set(keys.map(k=>reading(k).source)).size,3)
  assert.match(sources[reading(keys[1]).source].by,/Khorenats/)
  assert.match(beforeText(reading(keys[1])),/her God/)
  assert.match(rows('nune')[0][1],/promising to worship Nuné/)
  assert.match(textualNotes.nune[0][1],/զԱստուածն Նունէի/)
  assert.deepEqual(textualNotes.nune[0][2]![0].slice(2),['7'])
  assert.match(rows('nouni')[4][1],/write it down from her lips/)
  assert.match(rows('moktsevai')[1][1],/\[Then the king/)
})
