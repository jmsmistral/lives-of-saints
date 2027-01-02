import test from 'node:test'
import assert from 'node:assert/strict'
import {books, distinctWorks, extras, guides, lives, paths, people, personFor, reading, selections, sourceHref, sources, stops} from '../content/library.ts'
import {additionalStates, interests, questions, subjectsByWord} from '../content/finding.ts'
import {emptyBooks, emptyLives, facets, findBooks, findLives, findPassages, findPaths} from '../src/indices.ts'
import {beside} from '../content/companions.ts'
import {printOrder} from '../src/print.ts'
import {esc} from '../src/shared.ts'
import {front,passage} from '../src/life.ts'
import {bookPage, booksPage, bookSaintsPanel, livesPage, searchPanel} from '../src/catalogue.ts'
import {route} from '../src/route.ts'
import {normal} from '../src/find.ts'

test('Every displayed name and variant, across scripts, leads back to the person',()=>{
  for(const p of people){
    for(const q of [p.name,...p.aliases]){
      const hits=findLives({...emptyLives(),q})
      assert.ok(hits.some(row=>row.p===p&&row.score>=50),q+' · '+p.name)
      if(q===p.name)assert.equal(hits[0]?.p,p,q)
    }
  }
  for(const [q,id] of [['Therese','therese'],['St. Thérèse of Lisieux','therese'],['Moses the Black','moses'],['Iuliania','juliana'],['MAKRINA','macrina'],['金任伊','teresa-kim'],['Иулиания','juliana'],['Θωμαις','thomais'],['John of the Cross','john-cross']]){
    assert.equal(findLives({...emptyLives(),q})[0]?.p.id,id,q)
  }
  const names=findLives({...emptyLives(),q:'Therese'})
  assert.equal(names[1]?.alias,'Thérèse Kim')
  assert.equal(names[1]?.p.id,'teresa-kim')
  assert.notEqual(normal('മാതാ'),normal('മത'))
})
test('Place, question, occupation and subject searches have actual reading links',()=>{
  for(const names of [...Object.values(subjectsByWord),Object.keys(additionalStates).join(' ')]){
    for(const key of names.split(' '))assert.ok(Object.hasOwn(lives,key),key)
  }
  for(const [q,id] of [['Carthage','speratus'],['Cappadocia','macrina'],['Kerala','chavara'],['lace','zelie'],['physician','luke'],['lamp Macrina','macrina'],['care at home in France','louis'],['doctor prayer at work','gianna']]){
    assert.ok(findLives({...emptyLives(),q}).some(row=>row.p.id===id),q)
  }
  assert.ok(!findLives({...emptyLives(),q:'France'}).some(row=>row.p.id==='frances'))
  assert.ok(findLives({...emptyLives(),q:'Catholic prayer at work'}).every(row=>row.p.recognition.some(([church])=>church==='Catholic')))
  assert.equal(findLives({...emptyLives(),q:'zzz nowhere in this book'}).length,0)
  for(const [k,p] of Object.entries(paths)){
    assert.ok(findPaths(p.question).includes(k))
    assert.ok(findPaths(p.title).includes(k))
  }
  for(const [q,route] of [['Jesus Prayer','practices/jesus-prayer'],['THEOSIS','practices/theosis'],['What is a human being?','paths/desire'],['the lamp','read/'],['Moses the Black','lives/moses'],['Prayer at work','read/martha-candle']]){
    assert.ok(searchPanel(q).match(/href="#\/([^"]+)"/)?.[1].startsWith(route),q)
  }
  assert.ok(!searchPanel('"<b onfocus=foo>').includes('<b onfocus'))
})
test('Clearing library search leaves the results area empty',()=>{
  for(const query of ['', '   ', '…'])assert.equal(searchPanel(query),'')
})
test('Combined filters use the selected reading, including its own duration, language and access',()=>{
  for(const [key,values] of facets){
    for(const v of values)assert.ok(findLives({...emptyLives(),filters:{[key]:v}}).length,v)
  }
  for(const [topic,options] of Object.entries(questions)){
    const short=findLives({...emptyLives(),discovery:true,filters:{Practice:topic,Length:'5 min or less',Access:'English'}})
    assert.ok(short.length>=4)
    for(const {id,p} of short){
      const r=reading(id)
      assert.ok(r.minutes<=5&&p.discovery)
      assert.ok(r.local||sources[r.source].language==='English')
      assert.ok(r.local||['Free','Preview'].includes(sources[r.source].access))
      assert.ok(options.some(([key])=>id===key))
    }
    assert.deepEqual(findLives({...emptyLives(),q:topic}).map(row=>row.id),options.map(([key])=>key))
    assert.equal(new Set(options.map(([id])=>personFor(id)?.id)).size,options.length)
  }
  const filters={Tradition:'Eastern Orthodox',Region:'Eastern Europe & Siberia',Period:'19th century onwards','State of life':'Worker',Practice:'Prayer at work',Length:'3 min or less',Access:'Free'}
  const selected=findLives({...emptyLives(),discovery:true,filters})
  assert.deepEqual(selected.map(x=>x.id),['martha-candle'])
  assert.equal(findLives({...emptyLives(),filters:{...filters,Region:'Oceania'}}).length,0)
})
test('A reading can be found by title, including alternatives and whole-work sittings',()=>{
  for(const id of ['macrina','bells','martha-candle','life-of-antony-1','confessions-128','return']){
    const title=(lives[id]??extras[id]??stops[id].part).title
    const found=findPassages(title)
    assert.ok(found.some(hit=>hit.id===id&&hit.score>=8),title)
  }
})
test('Passage references distinguish chapters, sections and paragraphs in search',()=>{
  for(const [id,span] of Object.entries({
    antony:'Sections 3–4',
    teresa:'Chapter VIII · Sections 6–10',
    therese:'Paragraph 37 and note 63',
    martin:'Chapter 3'
  })){
    assert.equal(reading(id).span,span)
    assert.ok(findPassages(lives[id].name+' '+span).some(hit=>hit.id===id),id)
  }
})
test('Works and recommended editions are distinct entries',()=>{
  assert.equal(findBooks(emptyBooks())[0]?.id,'life-of-antony')
  assert.equal(findBooks(emptyBooks('guides')).length,Object.keys(guides).length)
  for(const [key,b] of Object.entries(books)){
    const hits=findBooks({...emptyBooks(),q:b.title})
    assert.ok(hits.some(h=>h.id===key&&h.score===50),b.title)
    assert.ok(hits[0]?.score===50)
  }
  assert.ok(findBooks({...emptyBooks(),q:'McCarthy',genre:'Own words'}).some(h=>h.id==='confessio'))
  assert.ok(findBooks({...emptyBooks(),q:'Lydia Black'}).some(h=>h.id==='jacob-journals'))
  assert.equal(new Set(interests.map(([label])=>label)).size,interests.length)
  for(const [interest,work,edition] of interests){
    const b=books[work]
    assert.ok(b.borrow&&b.editions.some(([id])=>id===edition),interest)
    assert.ok(sources[edition].checked&&sources[edition].url.startsWith('https:'),interest)
  }
})

test('The link beside each life opens precisely its own books with the recommended work first',()=>{
  for(const p of people){
    const key='books/saint/'+p.id
    const count=distinctWorks(p.books)
    const label=count+(count===1?' related book':' related books')
    assert.ok(front(p).includes('href="#/'+key+'">'+label+'</a>'),p.name)
    const dest=route(key)
    assert.equal(dest.section,'books')
    assert.equal(dest.current,'')
    assert.equal(dest.target,p.id)
    const state={...emptyBooks(),saint:dest.target}
    const ids=findBooks(state).map(r=>r.id)
    assert.equal(ids[0],p.deeper[0],p.name)
    assert.deepEqual(ids.sort(),[...p.books].sort(),p.name)
    const html=booksPage(state)
    assert.ok(html.includes('href="#/books"')&&html.includes('href="#/lives/'+p.id+'"'))
    assert.ok(html.includes('data-saint="'+p.id+'"'))
    assert.doesNotMatch(html,/id="chosen-book"/)
  }
  const abraam={...emptyBooks(),saint:'abraam'}
  assert.deepEqual(findBooks({...emptyBooks(),q:'Fayoum'}).map(r=>r.id).sort(),[...lives.abraam.books].sort())
  assert.deepEqual(findBooks({...abraam,scope:'guides'}).map(r=>r.id),['abraam-friend'])
  assert.deepEqual(findBooks({...abraam,genre:'Testimony',q:'Leeder'}).map(r=>r.id),['modern-sons'])
  assert.deepEqual(findBooks({...abraam,q:'Confessions'}),[])
  assert.match(booksPage({...emptyBooks(),saint:'moses'}),/href="#\/read\/moses-roof"/)
  assert.match(booksPage({...emptyBooks(),saint:'ioannikios'}),/entries including abridgements/)
})

test('Each Books entry opens a list of all associated lives with the recorded dates',()=>{
  const rows=booksPage().split('<article class="index-row index-book"').slice(1)
  for(const [i,{id}] of findBooks(emptyBooks()).entries()){
    const saints=people.filter(p=>p.books.includes(id))
    const row=rows[i]
    assert.ok(row.includes('data-action="book-saints" data-key="'+id+'" aria-haspopup="dialog"'),id)
    assert.ok(row.includes(saints.length===1?'Related saint · '+esc(saints[0].name):saints.length+' related saints'),id)
    const panel=bookSaintsPanel(id)
    assert.ok(panel.body.includes(esc(books[id].title)),id)
    assert.ok(panel.body.includes('data-book="'+id+'"'),id)
    assert.deepEqual([...panel.body.matchAll(/href="#\/lives\/([^"]+)"/g)].map(m=>m[1]),saints.map(p=>p.id),id)
    assert.deepEqual([...panel.body.matchAll(/class="life-dates">([^<]+)</g)].map(m=>m[1].replaceAll('&nbsp;',' ')),saints.map(p=>p.dates),id)
  }
})

test('A free reading beside a library book has its own title, reference and link',()=>{
  for(const [id,[key,reason]] of Object.entries(beside)){
    const html=bookPage(id),title=lives[key]?.title??extras[key]?.title??stops[key].part.title
    const r=reading(key),s=sources[r.source]
    assert.ok(html.includes('href="#/read/'+key+'"'),id)
    assert.ok(html.includes(esc(reason))&&html.includes(esc(s.title)),key)
    assert.ok(html.replace(/<[^>]*>/g,'').replaceAll('&nbsp;',' ').includes(esc(title)),key)
    assert.ok(printOrder('books/'+id).includes(esc(reason)),id)
    assert.ok(!printOrder('shelf',['books/'+id]).includes(esc(reason)),id)
  }
})

test('the book index opens one specific reading or reference without confusing a companion with the book',()=>{
  const rows=booksPage().split('<article class="index-row index-book"').slice(1)
  assert.equal(rows.length,Object.keys(books).length)
  for(const [i,{id,b}] of findBooks(emptyBooks()).entries()){
    const page=bookPage(id)
    const row=rows[i]
    assert.ok(row.includes('href="#/books/'+id+'"'),id)
    if(guides[id]){
      assert.ok(row.includes('href="#/read/'+id+'-1"'))
      continue
    }
    const primary=Object.values(selections[id]??{})[0]?.[0]
    const next=primary??beside[id]?.[0]
    if(next){
      const link='href="#/read/'+next+'"'
      assert.ok(row.includes(link)&&page.includes(link),id)
      const r=reading(next)
      assert.ok(row.includes(r.minutes+' min'),id)
      if(!r.local&&sources[r.source].language!=='English')assert.ok(row.includes(esc(sources[r.source].language)),id)
      if(!primary){
        assert.match(row,/Read alongside/)
        assert.match(page,/data-key="companion"/)
        assert.equal(page.split(link).length,2,id)
      }
    }
    if(!primary){
      const [source,,at]=b.editions[0],href='href="'+esc(sourceHref(source,at))+'"'
      assert.ok(page.split('class="actions"')[0].includes(href),id)
      if(!next)assert.ok(row.includes(href),id)
    }
  }
})

test('The full journal article and calendar abridgement count once and lead to one another',()=>{
  const short='holy-mountains',long='spiritual-son'
  assert.equal(books[short].abridges,long)
  const all=booksPage()
  assert.ok(all.includes((Object.keys(books).length-1)+' works · '+Object.keys(books).length+' entries including abridgements'))
  for(const [here,there] of [[short,long],[long,short]]){
    const html=bookPage(here)
    assert.ok(html.includes('href="#/books/'+there+'"'))
    assert.ok(html.includes(guides[there].length+' sittings'))
    assert.ok(html.includes('href="#/read/'+here+'-1"'))
  }
})

test('A printed reading order names a new instalment without repeating the imprint on each leaf',()=>{
  const journal=printOrder('books/spiritual-son')
  assert.equal(journal.match(/Душеполезное чтение/g)?.length,2)
  assert.match(journal,/1882 III[\s\S]*1883 I/)
  const life=printOrder('books/hadjiephentis')
  assert.match(life,/instalment 1 of 3[\s\S]*instalment 2 of 3[\s\S]*instalment 3 of 3/)
})

test('Reading orders and pauses render editorial links and give each sitting its place in the work',()=>{
  const plain=(s:string)=>s.replace(/<[^>]+>/g,'').replaceAll('&nbsp;',' ')
  const linked=/\]\(#\//
  assert.doesNotMatch(booksPage(),linked)
  assert.doesNotMatch(booksPage({...emptyBooks(),borrow:true}),linked)
  for(const id of Object.keys(guides)){
    const order=bookPage(id)
    assert.doesNotMatch(order,linked,id)
    assert.doesNotMatch(printOrder('books/'+id),linked,id)
    for(const [i,p] of guides[id].entries()){
      const html=passage(id+'-'+(i+1))
      assert.doesNotMatch(html,linked,p.title)
      for(const [,key] of p.pause.matchAll(/\]\(#\/(read\/[-a-z0-9]+)\)/g)){
        assert.ok(order.includes('href="#/'+key+'"'),key)
        assert.ok(html.includes('href="#/'+key+'"'),key)
      }
      if(sources[p.reading.source].title===books[id].title&&!books[id].subtitleLang){
        assert.ok(plain(html).includes(esc(p.movement)),p.title)
      }
    }
  }
  assert.match(bookPage('kartli'),/href="#\/read\/kartli-8"[^>]*>the two hosts/)
})

test('Book notes keep paragraph breaks and a neighbouring title need only appear once',()=>{
  const notes=bookPage('nyssa-letters').match(/<div class="prose">([\s\S]+?)<\/div>/)?.[1]??''
  assert.equal(notes.match(/<p>/g)?.length,3)
  assert.match(notes,/href="#\/read\/nyssa-pilgrim"/)
  const top=passage('nyssa-pilgrim').match(/class="local-head">([\s\S]+?)<\/p>/)?.[1]??''
  assert.equal(top.match(/On Pilgrimages/g)?.length,1)
  assert.match(top,/382–383/)
  assert.match(passage('king'),/Verses [^<]*<span class="range">35–40/)
  assert.equal(reading('king').span,'Matthew 25:35–40')
})

test('Read here in full includes only books with local text for every sitting',()=>{
  const here=findBooks(emptyBooks('here')).map(x=>x.id)
  const included=Object.keys(guides).filter(k=>guides[k].every(({reading:r})=>r.local))
  assert.deepEqual(new Set(here),new Set(included))
  assert.ok(here.includes('life-of-antony'))
  assert.ok(!here.includes('juliana-of-lazarevo'))
  const page=booksPage(emptyBooks('here'))
  assert.match(page,/value="here" selected/)
  assert.match(page,/including abridgements/)
  assert.ok(!livesPage().includes('name="extended"'))
})
test('Alphabet jumps go to the first matching entry, including after filtering',()=>{
  const allBooks={...emptyBooks(),az:true}
  for(const state of [allBooks,{...allBooks,genre:'Life'},{...allBooks,scope:'here' as const}]){
    const html=booksPage(state),list=findBooks(state)
    assert.match(html,/class="alphabet"/)
    for(const [,index,initial] of html.matchAll(/data-key="entry-(\d+)"[^>]*>([A-Z])<\/button>/g)){
      const ix=list.findIndex(row=>row.sortTitle.startsWith(initial.toLowerCase()))
      assert.equal(ix,Number(index))
      assert.ok(html.includes('id="entry-'+index+'"'))
    }
  }
  assert.match(livesPage(),/Jump by name/)
  assert.doesNotMatch(livesPage({...emptyLives(),q:'John'}),/Jump by name/)
  assert.doesNotMatch(booksPage(),/Jump by title/)
})

test('A name opens the life and leads to that person’s passage and recommended book',()=>{
  const first=(html:string,section:string)=>html.match(new RegExp('href="#/'+section+'/([^"]+)"'))?.[1]
  for(const p of people){
    const panel=searchPanel(p.name)
    assert.equal(first(panel,'lives'),p.id,p.name)
    assert.equal(first(panel,'read'),p.id,p.name)
    assert.ok(panel.includes('href="#/books/'+p.deeper[0]+'"'),p.name)
  }
  for(const [id,q] of Object.entries({therese:'Therese',antony:'Antony',moses:'Moses the Black',juliana:'Iuliania',macrina:'Macrina'})){
    const panel=searchPanel(q)
    assert.equal(first(panel,'read'),id,q)
    assert.equal(first(panel,'books'),lives[id].deeper[0],q)
  }
})
