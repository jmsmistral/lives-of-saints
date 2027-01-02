import test from 'node:test'
import assert from 'node:assert/strict'
import {books,extras,lives,people,paths,pairs,routes,stops,terms} from '../content/library.ts'
import {route} from '../src/route.ts'
import {about,register} from '../src/about.ts'
import {livesPage,booksPage,bookPage,companions} from '../src/catalogue.ts'
import {firstEvenings,home,life,passage,together} from '../src/life.ts'
import {pathsPage,yearPage,monthPage,pathPage} from '../src/journeys.ts'
import {practiceIndex,practicePage} from '../src/practices.ts'
import {emptyBooks} from '../src/indices.ts'
import {shelf} from '../src/shelf.ts'

test('Follow every internal link from the contents, studies, guides, practices and year',()=>{
  const linked=new Set<string>()
  const check=(key:string,html:string)=>{
    assert.notEqual(route(key).section,'missing',key)
    assert.equal((html.match(/<h1\b/g)??[]).length,1,'Heading on '+key)
    assert.doesNotMatch(html,/\bResume\b|\bYour place\b|Five minutes with someone new/,key)
    assert.doesNotMatch(html,/(?:href|src)="[^"]*undefined|>undefined<|#\/#\//)
    for(const [,href] of html.matchAll(/href="#\/([^"]*)"/g)){
      assert.notEqual(route(href).section,'missing',key+' → '+href)
      linked.add(href)
    }
  }
  check('',home())
  check('lives',livesPage())
  check('lives/companion',companions())
  check('books',booksPage())
  check('shelf',shelf())
  check('shelf/saved',shelf('','saved'))
  check('shelf/notes',shelf('','notes'))
  check('paths',pathsPage())
  check('paths/first-evenings',firstEvenings())
  check('paths/year',yearPage())
  check('practices',practiceIndex())
  check('about',about())
  check('about/plates',register('plates'))
  check('about/texts',register('texts'))
  const expected=new Set<string>()
  function page(key:string,html:string){
    check(key,html)
    expected.add(key)
  }
  for(const p of people){
    page('lives/'+p.id,life(p))
    page('books/saint/'+p.id,booksPage({...emptyBooks(),saint:p.id}))
  }
  for(const k of Object.keys(books))page('books/'+k,bookPage(k))
  for(const k of Object.keys(terms))page('practices/'+k,practicePage(k))
  for(const k of [...pairs.map(p=>p.id),...Object.keys(paths)])page('together/'+k,together(k))
  for(const k of [...Object.keys(lives),...Object.keys(extras),...Object.keys(stops)])page('read/'+k,passage(k))
  for(const r of Object.values(routes)){
    page('paths/'+r.id,r.month?monthPage(r.id):pathPage(r.id))
    for(const step of r.steps){
      const v=route(step.key)
      assert.equal(v.visit?.step,step)
      page(step.key,passage(step.read,v.visit))
    }
  }
  assert.deepEqual([...expected].filter(k=>!linked.has(k)),[],'No orphaned pages')
})
test('Unrecognised locations do not replace a place or open an unrelated work',()=>{
  for(const key of ['books/constructor','books/saint','books/saint/constructor','books/saint/unknown','books/saint/antony/extra','lives/__proto__','lives/antony/typo','paths/first-evenings/again','paths/creation/not-here','read/a/b/c','read/%22','shelf/extra','shelf/','extra/whatever']){
    assert.equal(route(key).section,'missing',key)
    assert.equal(route(key).current,'')
  }
  assert.equal(route('lives/macrina').read,'')
  for(const path of ['lives/macrina/after','read/macrina/after']){
    assert.deepEqual(route(path),{section:'read',id:'macrina',read:'macrina',current:'read/macrina',target:'after',visit:undefined})
  }
  assert.equal(route('read/unknown/after').section,'missing')
  assert.equal(route('books/narekWine/editions').current,'books/narekWine')
})
