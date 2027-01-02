import test from 'node:test'
import assert from 'node:assert/strict'
import {initial,parseBackup,mergeBackups} from '../src/state.ts'
import {books, comparison, lives, nameFor, pairs, paths, personFor, reading, routes, sourceHref, stops, visitFor, year} from '../content/library.ts'
import {seasons} from '../content/months.ts'
import {esc, lifeDates} from '../src/shared.ts'
import {firstEvenings, passage, together} from '../src/life.ts'
import {printOrder} from '../src/print.ts'
import {pathsPage, pathPage, yearPage, monthPage} from '../src/journeys.ts'
import {guideLength} from '../src/catalogue.ts'

test('The featured paths each have one linked title without an arrow',()=>{
  const featured=pathsPage().split('<div class="thresholds">')[1].split('<section class="questions">')[0]
  assert.doesNotMatch(featured,/class="kicker"|i-arrow/)
  assert.deepEqual([...featured.matchAll(/<h2><a [^>]*href="#\/paths\/([^"]+)">([^<]+)<\/a><\/h2>/g)].map(m=>m.slice(1)),[
    ['first-evenings','The first evenings'],
    ['year','A year in the company of saints']
  ])
})

test('Both featured paths use the same heading and link back to Paths',()=>{
  for(const [id,page,label] of [
    ['first-evenings',firstEvenings(),'Seven pairs of lives'],
    ['year',yearPage(),'Twelve months of reading']
  ]){
    const header=page.split('</header>')[0]
    assert.match(header,/<header class="path-head">/)
    assert.ok(header.includes('href="#/paths">Paths</a> <i></i> '+label))
    assert.ok(header.includes('<h1>'+nameFor('paths/'+id)+'</h1>'))
    assert.match(header,/data-action="print"/)
    if(id==='first-evenings')assert.doesNotMatch(header,/href="#\/lives\/antony"/)
  }
  assert.match(printOrder('paths/first-evenings'),/<h1>The first evenings<\/h1>/)
})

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

test('each comparison shows the dates of both lives and keeps the passages and notes distinct',()=>{
  const ids=[...pairs.map(x=>x.id),...Object.keys(paths).filter(k=>paths[k].together)]
  for(const id of ids){
    const pair=comparison(id)!, html=together(id)
    assert.equal(pair.theme,nameFor('together/'+id))
    assert.equal(pair.passages.length,2)
    const headings=[...html.matchAll(/<h2><a [^>]*href="#\/lives\/([^"]+)">[^<]+<\/a><\/h2>\s*<span class="life-dates">([^<]+)<\/span>/g)]
    assert.deepEqual(headings.map(([,who,dates])=>[who,dates.replaceAll('&nbsp;',' ')]),pair.passages.map(([read])=>{
      const p=personFor(read)!
      return [p.id,p.dates]
    }),id)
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

test('Reading times stand alone without a repeated local access label or a stray separator',()=>{
  const pages=[pathsPage(),yearPage(),...Object.keys(paths).map(pathPage),...year.map((_,i)=>monthPage('month-'+(i+1)))]
  for(const page of pages){
    assert.doesNotMatch(page,/Free here| ·\s*·| ·\s*<\/(?:div|p|span)>/)
  }
  assert.match(guideLength('life-of-antony'),/^22 sittings · About /)
  assert.match(guideLength('chacko'),/sittings · Free · About /)
  assert.doesNotMatch(printOrder('paths/year'),/Free here/)
})
test('The year introduces each theme and leads with the book, its saints and the monthly question',()=>{
  const page=yearPage()
  assert.ok(page.includes('Choose a book title'))
  const groups=page.split('<div class="questions calendar">')[1].split('<section>').slice(1)
  assert.equal(groups.length,4)
  for(const [i,group] of groups.entries()){
    const {title,intro,question,scripture:[source,,anchor]}=seasons[i]
    const opening=group.split('<article')[0]
    assert.ok(opening.includes('<h2>'+esc(title)+'</h2>')&&opening.includes(esc(intro)))
    assert.ok(opening.includes(esc(question))&&opening.includes('href="'+sourceHref(source,anchor)+'"'))
    const entries=group.split('<article id="month-').slice(1)
    assert.equal(entries.length,3)
    for(const [j,entry] of entries.entries()){
      const n=3*i+j+1, id='month-'+n, m=year[n-1]
      const row=entry.split('</article>')[0]
      const main=row.split('<div class="long-choice">')[0]
      assert.match(main,/<div class="path-choices"><span>\d+ sittings · (?:\d+ hr ?)?(?:\d+ min)?<\/span><\/div>/)
      const part=n===4?' · Part I':n===5?' · Part II':''
      const heading=main.match(/<h3><a [^>]*href="([^"]+)">(.+?)<\/a><\/h3>/)!
      assert.equal(heading[1],'#/paths/'+id)
      assert.equal(heading[2].replace(/<[^>]+>/g,''),esc(books[m.main].title)+part)
      const saints=n===11?['mitrofan','marina-xu']:[personFor(m.revisit[0])!.id]
      assert.deepEqual([...main.matchAll(/href="#\/lives\/([^"]+)"/g)].map(m=>m[1]),saints)
      const prompt=main.indexOf(esc(m.question))
      for(const saint of saints){
        const p=lives[saint], where=main.indexOf('href="#/lives/'+saint+'">'+esc(p.name)+'</a>'+lifeDates(p))
        assert.ok(main.indexOf('</h3>')<where&&where<prompt,id+' must place '+p.name+' before the question')
      }
      assert.ok(row.includes(esc(m.pairing)))
      assert.doesNotMatch(row,/<svg/)
      const [companion,back]=routes[id].steps.slice(-2)
      const minutes=reading(companion.read).minutes+reading(back.read).minutes
      assert.ok(row.includes('Two short readings · '+minutes+' min'))
      const links=row.split('<div class="short-entry">').slice(1)
      assert.equal(links.length,2)
      for(const [index,step] of [companion,back].entries()){
        const role=index===0?'Companion':'Return'
        assert.ok(links[index].includes(role+' · '+reading(step.read).minutes+' min'))
        assert.ok(links[index].includes('href="#/'+step.key+'"'))
        assert.ok(links[index].includes('href="#/lives/'+personFor(step.read)!.id+'"'))
      }
    }
  }
})

test('a month can be read whole, in part, or as just the short pair',()=>{
  const overview=yearPage()
  for(let month=1;month<=year.length;month++){
    const id='month-'+month, plan=monthPage(id), {steps}=routes[id]
    assert.ok(plan.includes(esc(year[month-1].pairing)))
    assert.doesNotMatch(plan,/<h[23]>[^\n]*i-arrow/)
    assert.ok(overview.includes('href="#/paths/'+id+'"'))
    const light='href="#/'+steps.at(-2)!.key+'"'
    assert.ok(overview.includes(light)&&plan.includes(light))
    let at=plan.indexOf('id="order"')
    for(const [i,step] of steps.entries()){
      const index=plan.indexOf('href="#/'+step.key+'"',at+1)
      assert.ok(index>at,step.key)
      const v=visitFor(step.key)!
      assert.equal(v.i,i)
      assert.equal(v.route.month,month)
      const view=passage(v.step.read,v)
      const skip=stops[step.read]?.part.skip
      if(skip)assert.ok(view.includes('href="#/paths/'+id+'/'+skip[0]+'"'))
      for(const adjacent of [steps[i-1],steps[i+1]]){
        if(adjacent)assert.ok(view.includes('href="#/'+adjacent.key+'"'),step.key)
      }
      assert.ok(view.includes('href="#/paths/'+id+'"'))
      assert.ok(!view.includes('aria-pressed="true"'))
      if(step.kind==='return'){
        const target=month<year.length?'month-'+(month+1):'year'
        assert.ok(view.includes('href="#/paths/'+target+'"'))
        assert.ok(view.includes('data-action="note" data-key="paths/'+id+'"'))
      }
      at=index
    }
  }
})
