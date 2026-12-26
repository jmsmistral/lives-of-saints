import {books, evenings, extras, guides, lives, nameFor, paths, reading, routes, sources, stops, visitFor, year, type Itinerary, type Visit} from '../content/library.ts'
import {reader} from './store.ts'
import {act, arrowTitle, divider, esc, link, locator, note, passageAccess, picture, reflection, roman, titlePage, tools} from './shared.ts'
import {guideLength} from './catalogue.ts'
import {icon} from './icons.ts'

type Step=Itinerary['steps'][number]
export const readTime=(ids:string[])=>ids.reduce((total,id)=>total+reading(id).minutes,0)
const minutes=(route:Itinerary)=>readTime(route.steps.map(x=>x.read))
const access=(route:Itinerary)=>{
  const list=route.steps.map(step=>reading(step.read))
  if(list.every(r=>r.local&&!r.second))return 'Free here'
  const labels=new Set(list.flatMap(r=>[r.local?'Free':passageAccess(r),...(r.second?[passageAccess(r.second)]:[])]))
  if([...labels].every(label=>label==='Free'||label==='Free excerpt'))return 'Free'
  return [...labels].join(' & ')
}
function resumeVisit(id:string){
  const v=visitFor(reader.cursors['paths/'+id]||'')
  return v&&(id==='year'?v.route.month:v.route.id===id)?v:undefined
}
function pathName(visit:Visit){
  return visit.route.month?'Month '+visit.route.month:visit.route.title
}
function waymark(visit:Visit){
  const {i,route,step}=visit
  if(step.kind==='return')return 'Final reading'
  if(step.kind==='companion')return 'Companion'
  return (i+1)+' of '+route.steps.length
}
export function resumeLine(id:string){
  const key=reader.cursors['paths/'+id]
  if(!key||!nameFor(key))return ''
  const v=resumeVisit(id)
  if(!v&&id!=='first-evenings')return ''
  const message=v?'Resume · '+(id==='year'?pathName(v)+' · ':'')+waymark(v):'Resume · '+esc(nameFor(key))
  return link(key,message,'under returning private')
}
function detailsFor(id:string){
  const route=routes[id], p=paths[id]
  const long=p.longer[0], g=guides[long]
  const source=sources[books[long].editions[0][0]]
  const sustained=g?g.length+' sittings · '+(g.every(part=>part.reading.local)?'Free here':sources[g[0].reading.source].access):source.access
  return `<div class="path-choices"><span>${minutes(route)} min · ${access(route)}</span><span>${icon('book')} ${sustained}</span>${resumeLine(id)}</div>`
}
export function pathsPage(){
  const lead=year.length?'First evenings, a year of reading or a single question.':'Begin with a pair of lives, a question or a whole book.'
  return `<div class="wrap itineraries">
    ${titlePage('The reading order','Paths',lead)}
    <div class="thresholds">
      <section>${picture('wilderness',true)}<div><div class="kicker">The first evenings</div>
        <h2>${link('paths/first-evenings',arrowTitle('Learning to notice'))}</h2>
        <p>Fourteen encounters in seven pairs. Begin with the people Antony goes out to see and return to the people who come looking for him.</p>
        <div class="path-choices"><span>${Math.min(...evenings.map(k=>reading(k).minutes))}–${Math.max(...evenings.map(k=>reading(k).minutes))} min each · Free</span>${resumeLine('first-evenings')}</div>
      </div></section>
      ${year.length?`<section>${picture(yearArt(),true)}<div><div class="kicker">A year of reading</div>
        <h2>${link('paths/year',arrowTitle('A year in the company of saints'))}</h2>
        <p>Twelve questions and a place at the table for a second voice each month. Take a whole book slowly, or come for a single page.</p>
        <div class="path-choices"><span>Monthly reading order · Free</span>${resumeLine('year')}</div>
      </div></section>`:''}
    </div>
    ${divider}
    <section class="questions"><h2>Questions worth living with</h2>
      ${Object.entries(paths).map(([id,p],i)=>`<article>
        <span class="path-number">${roman(i+1)}</span>
        <div><h3>${link('paths/'+id,arrowTitle(p.title))}</h3>
        <p>${esc(p.question)}</p>${detailsFor(id)}</div>
        <div class="long-choice"><div class="kicker">Stay with a book</div>${link('books/'+p.longer[0],esc(books[p.longer[0]].title))}</div>
      </article>`).join('')}
    </section>
    <div class="closing">${link('books/guides',icon('book')+' Browse all whole-work guides','outline')}</div>
    </div>`
}
function yearArt(){
  return books[year.at(-1)!.main].art||lives.macrina.art!
}
function scene(step:Step) {
  return extras[step.read]?.title||lives[step.read]?.title||stops[step.read]?.part.title
}
function rubric(step:Step){
  const id=extras[step.read]?.person||step.read
  return lives[id]?.name||books[stops[step.read].book].title
}
function compareLink(route:Itinerary, step:Step) {
  const pair=paths[route.id]?.together
  return pair&&step.kind==='passage'&&step.read===pair.passages[1][0]?
    link('together/'+route.id,icon('book')+' Read together · '+esc(pair.theme),'under path-pair'):''
}
export function readingRow(route:Itinerary, step:Step) {
  const i=route.steps.indexOf(step), r=reading(step.read)
  const active=reader.cursors['paths/'+route.id]===step.key
  const access=r.local?'Free here':passageAccess(r)
  return `<article class="path-reading" id="step-${i+1}" tabindex="-1"${active?' aria-current="step"':''}>
    <div class="path-number">${step.kind==='return'?icon('back'):roman(i+1)}</div>
    <div><div class="kicker">${step.kind==='return'?'Return to ':''}${esc(rubric(step))}
    ${active?'<span class="private">Your place</span>':''}</div>
    <h3>${link(step.key,arrowTitle(scene(step)))}</h3>
    <p>${esc(step.why)}</p>
    <div class="meta">${r.minutes} min · ${access} · ${locator(r.span)}</div>${compareLink(route,step)}
    </div></article>`
}
function difficulty(id:string){
  const [head,body]=paths[id].difficulty
  return `<aside class="difficulty"><div class="kicker">A difficulty</div><h3>${esc(head)}</h3>${reflection([body])}</aside>`
}
function longerBook(id:string){
  const [long,reason]=paths[id].longer, b=books[long]
  const cost=guides[long]?guideLength(long):b.scope+' · '+sources[b.editions[0][0]].access
  return `<aside class="longer" id="longer" tabindex="-1">
    <div class="kicker">For a longer reading</div>
    ${b.art&&b.art!==paths[id].art?picture(b.art,true):''}
    <h2>${link('books/'+long,arrowTitle(b.title))}</h2>
    <div class="meta">${esc(b.by)}</div>
    <p>${esc(reason)}</p>
    <div class="meta">${esc(cost)}</div>
    ${link('books/'+long,guides[long]?'Open the reading guide':'Choose an edition','under')}
    </aside>`
}
export function pathPage(id:string){
  const p=paths[id], key='paths/'+id, route=routes[id]
  const step=resumeVisit(id), i=Object.keys(paths).indexOf(id)
  return `<div class="wrap path">
    <header class="path-head"><div>
      <div class="kicker">${link('paths','Paths')} <i></i> Question ${roman(i+1)}</div>
      <h1>${esc(p.title)}</h1>
      <p class="question">${esc(p.question)}</p>
      <div class="prose">${reflection([p.intro])}</div>
      <div class="meta">${route.steps.length-1} readings and a return · ${minutes(route)} min · ${access(route)}</div>
      <div class="actions">
        ${link(step?step.step.key:route.steps[0].key,(step?'Resume · '+waymark(step):'Begin reading')+' '+icon('arrow'),'button')}
        ${act('jump','Reading order','under','order')}
        ${act('jump','Longer book','under','longer')}
      </div>
    </div>${picture(p.art)}</header>
    ${divider}
    <div class="path-body">
      <section id="order" tabindex="-1"><h2>The short reading</h2>
        ${route.steps.slice(0,-1).map(s=>readingRow(route,s)).join('')}
        ${difficulty(id)}
        ${readingRow(route,route.steps.at(-1)!)}
      </section>
      <div>${longerBook(id)}
      <div class="path-tools">${tools(key)}</div></div>
    </div>
    <div class="closing">${link('paths',icon('back')+' Other paths','under')}</div>
  </div>`
}

// An unobtrusive way to move independently of the book, including when a
// person decides to skip a reading. Keep the reader’s own route visible.
export function pathNav(visit:Visit){
  const {route,step,i}=visit
  const side=(delta:number)=>{
    const other=route.steps[i+delta]
    if(!other)return '<span></span>'
    const label=esc((delta<0?'Previous':'Next')+' · '+scene(other))
    return `<a class="icon-button" href="#/${other.key}" title="${label}" aria-label="${label}">${icon(delta<0?'prev':'next')}</a>`
  }
  return `<nav aria-label="Reading path" class="route-nav">
    ${side(-1)}
    <div>${link('paths/'+route.id,esc(pathName(visit)),'under')} <span>${waymark(visit)}</span></div>
    ${side(1)}
    </nav>${step.kind==='passage'||step.kind==='main'?`<details class="route-hint"><summary>${step.kind==='passage'?'Why this reading?':'In this part of the book'}</summary>
       <p class="route-cue">${esc(step.why)}</p></details>`:''}<p class="route-cue">${esc(step.why)}</p>`
}
export function pathEnd(visit:Visit){
  const {route,i}=visit, next=route.steps[i+1], slug=route.id
  const isYear=route.month!==undefined
  const lookBack=next?.kind==='return'
  const linkToPath=link('paths/'+slug,'Reading order','under')
  const nextStep=next?link(next.key,`<span>${lookBack?'Return':'Next'} · ${esc(scene(next))}</span> ${icon('arrow')}`,'button'):''
  if(!isYear){
    const book=paths[slug].longer[0]
    return `<section class="path-end">
      ${compareLink(route,visit.step)}
      ${lookBack?difficulty(slug):''}
      ${!next?`<p class="question">${esc(paths[slug].question)}</p><p>${esc(paths[slug].longer[1])}</p>`:''}
      <div class="closing">
        ${nextStep||link('books/'+book,icon('book')+' '+esc(books[book].title),'outline')}
        ${linkToPath}${note('paths/'+slug)}
      </div></section>`
  }
  const m=year[route.month!-1]
  return `<section class="path-end">${!next?`<p class="question">${esc(m.forward)}</p>`:''}
    <div class="closing">${nextStep||link('paths/'+(route.month!<year.length?'month-'+(route.month!+1):'year'),route.month!<year.length?'Next month':'The year','outline')}${linkToPath}</div></section>`
}
