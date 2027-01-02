import {bookLives, books, evenings, extras, guides, lives, nameFor, paths, personFor, reading, routes, sourceHref, sources, stops, year, type Itinerary, type Visit} from '../content/library.ts'
import {companionForBook} from '../content/companions.ts'
import {seasons} from '../content/months.ts'
import {act, arrowTitle, divider, esc, ext, lifeDates, link, locator, note, passageAccess, picture, reflection, status, roman, titlePage, tools} from './shared.ts'
import {guideAccess, guideLength} from './catalogue.ts'
import {icon} from './icons.ts'

type Step=Itinerary['steps'][number]
export const readTime=(ids:string[])=>ids.reduce((total,id)=>total+reading(id).minutes,0)
const minutes=(route:Itinerary)=>readTime(route.steps.map(x=>x.read))
const metadata=(...parts:string[])=>parts.filter(Boolean).join(' · ')
const access=(route:Itinerary)=>{
  const list=route.steps.map(step=>reading(step.read))
  if(list.every(r=>r.local&&!r.second))return ''
  const labels=new Set(list.flatMap(r=>[r.local?'Free':passageAccess(r),...(r.second?[passageAccess(r.second)]:[])]))
  if([...labels].every(label=>label==='Free'||label==='Free excerpt'))return 'Free'
  return [...labels].join(' & ')
}
function pathName(visit:Visit){
  return visit.route.month?'Month '+visit.route.month:visit.route.title
}
function waymark(visit:Visit){
  const {i,route,step}=visit
  if(step.kind==='return')return route.month?'Return':'Final reading'
  if(step.kind==='companion')return 'Companion'
  return (i+1)+' of '+(route.steps.length-(route.month?2:0))
}
function detailsFor(id:string){
  const route=routes[id], p=paths[id]
  const long=p.longer[0], g=guides[long]
  const source=sources[books[long].editions[0][0]]
  const sustained=g?metadata(g.length+' sittings',guideAccess(long)):source.access
  return `<div class="path-choices"><span>${metadata(minutes(route)+' min',access(route))}</span><span>${icon('book')} ${sustained}</span></div>`
}
export function pathsPage(){
  const lead='First evenings, a year of reading or a single question.'
  return `<div class="wrap itineraries">
    ${titlePage('The reading order','Paths',lead)}
    <div class="thresholds">
      <section>${picture('wilderness',true)}<div>
        <h2>${link('paths/first-evenings',esc(nameFor('paths/first-evenings')))}</h2>
        <p>Fourteen encounters in seven pairs. Begin with the people Antony goes out to see and return to the people who come looking for him.</p>
        <div class="path-choices"><span>${Math.min(...evenings.map(k=>reading(k).minutes))}–${Math.max(...evenings.map(k=>reading(k).minutes))} min each · Free</span></div>
      </div></section>
      <section>${picture('yearIcon',true)}<div>
        <h2>${link('paths/year',esc(nameFor('paths/year')))}</h2>
        <p>Twelve questions and a place at the table for a second voice each month. Take a whole book slowly, or come for a single page.</p>
        <div class="path-choices"><span>Monthly reading order · Free</span></div>
      </div></section>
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
    <div class="closing">${link('books/guides',icon('book')+' Browse all whole-work guides','outline')}${link('practices','Practices &amp; Terms '+icon('arrow'),'under')}</div>
    </div>`
}
function scene(step:Step) {
  return extras[step.read]?.title||lives[step.read]?.title||stops[step.read]?.part.title
}
function rubric(step:Step){
  const person=personFor(step.read)
  const label=person?link('lives/'+person.id,esc(person.name)):esc(books[stops[step.read].book].title)
  return {label,dates:person?lifeDates(person):''}
}
function compareLink(route:Itinerary, step:Step) {
  const pair=paths[route.id]?.together
  return pair&&step.kind==='passage'&&step.read===pair.passages[1][0]?
    link('together/'+route.id,icon('book')+' Read together · '+esc(pair.theme),'under path-pair'):''
}
export function readingRow(route:Itinerary, step:Step) {
  const i=route.steps.indexOf(step), r=reading(step.read), {label,dates}=rubric(step)
  const access=r.local?'':passageAccess(r)
  const title=route.month?esc(scene(step)):arrowTitle(scene(step))
  return `<article class="path-reading" id="step-${i+1}" tabindex="-1">
    <div class="path-number">${step.kind==='return'?icon('back'):step.kind==='companion'?icon('book'):roman(i+1)}</div>
    <div><div class="kicker">${step.kind==='return'?'Return to ':step.kind==='companion'?'Companion · ':''}${label}
    ${status('read/'+step.read)}</div>${dates}
    <h3>${link(step.key,title)}</h3>
    <p>${esc(step.why)}</p>
    <div class="meta">${metadata(r.minutes+' min',access,locator(r.span))}</div>${compareLink(route,step)}
    </div></article>`
}
function difficulty(id:string){
  const [head,body]=paths[id].difficulty
  return `<aside class="difficulty" aria-label="A difficulty"><div class="kicker">A difficulty</div><h3>${esc(head)}</h3>${reflection([body])}</aside>`
}
function longerBook(id:string){
  const [long,reason]=paths[id].longer, b=books[long]
  const cost=guides[long]?guideLength(long):b.scope+' · '+sources[b.editions[0][0]].access
  return `<aside class="longer" aria-label="For a longer reading" id="longer" tabindex="-1">
    <div class="kicker">For a longer reading</div>
    ${b.art&&b.art!==paths[id].art?picture(b.art,true):''}
    <h2>${link('books/'+long,arrowTitle(b.title))}</h2>
    <div class="meta">${esc(b.by)}</div>
    <p>${esc(reason)}</p>
    <div class="meta">${esc(cost)}</div>
    ${link('books/'+long,guides[long]?'Open the reading guide':'Choose an edition','under')}
    </aside>`
}
export function pathHeading(id:string,label:string){
  return `<div class="kicker">${link('paths','Paths')} <i></i> ${esc(label)}</div>
    <h1>${esc(nameFor('paths/'+id))}</h1>`
}
export function pathPage(id:string){
  const p=paths[id], key='paths/'+id, route=routes[id]
  const i=Object.keys(paths).indexOf(id)
  return `<div class="wrap path">
    <header class="path-head"><div>
      ${pathHeading(id,'Question '+roman(i+1))}
      <p class="question">${esc(p.question)}</p>
      <div class="prose">${reflection([p.intro])}</div>
      <div class="meta">${metadata((route.steps.length-1)+' readings and a return',minutes(route)+' min',access(route))}</div>
      <div class="actions">
        ${link(route.steps[0].key,'Begin reading '+icon('arrow'),'button')}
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
      <div class="path-tools">${tools(key)}${act('print','Print this path','under')}</div></div>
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
    <div class="closing">${nextStep||nextMonth(route.month!)}${linkToPath}${note('paths/'+slug)}</div></section>`
}

function nextMonth(n:number){
  return n<year.length?link('paths/month-'+(n+1),'Month '+(n+1)+' '+icon('arrow'),'outline'):
    link('paths/year',icon('back')+' Return to the year','outline')
}
function shortTime(route:Itinerary){
  return readTime(route.steps.slice(-2).map(s=>s.read))+' min'
}
function mainTime(route:Itinerary){
  const count=route.steps.length-2
  const mins=readTime(route.steps.slice(0,count).map(s=>s.read))
  const duration=mins<90?mins+' min':Math.floor(mins/60)+' hr'+(mins%60?' '+mins%60+' min':'')
  return count+' sittings · '+duration
}
function shortEntry(step:Step){
  const {label,dates}=rubric(step)
  return `<div class="short-entry">
    <div class="kicker">${step.kind==='companion'?'Companion':'Return'} · ${reading(step.read).minutes} min</div>
    ${label}${dates}
    ${link(step.key,esc(scene(step)),'under')}
  </div>`
}
function calendarEntry(n:number){
  const m=year[n-1], id='month-'+n, book=books[m.main], route=routes[id]
  const part=year[n]?.main===m.main?'I':year[n-2]?.main===m.main?'II':''
  // The guide and the return can feature different people in a collective Life.
  const guide=companionForBook[m.main], returning=personFor(m.revisit[0])
  const saints=bookLives[m.main].filter(p=>!guide||p.id===guide||p===returning)
  return `<article id="month-${n}" class="calendar-entry">
    <div class="path-number">${roman(n)}</div>
    <div>
      <h3>${link('paths/'+id,esc(book.title)+(part?' <span class="book-part">· Part '+part+'</span>':''))}</h3>
      <div class="month-saints">${saints.map(p=>`<div>${link('lives/'+p.id,esc(p.name))}${lifeDates(p)}</div>`).join('')}</div>
      <p class="month-question">${esc(m.question)}</p>
      <div class="path-choices"><span>${mainTime(route)}</span></div>
      <div class="pairing">
        <div class="kicker">Two short readings · ${shortTime(route)}</div>
        <p>${esc(m.pairing)}</p>
      </div>
    </div>
    <div class="long-choice">
      ${route.steps.slice(-2).map(shortEntry).join('')}
    </div>
  </article>`
}
export function yearPage(){
  return `<div class="wrap path">
    <header class="path-head">
      <div>${pathHeading('year','Twelve months of reading')}
        <div class="prose">
          <p>Four themes shape the year, each for three months. Begin anywhere. Choose a book title to open the month’s reading order, or a saint’s name to read their Life.</p>
          <p>Each month ends with two short readings. The <i>companion</i> explores the same question in another life. The <i>return</i> brings you back to one scene in the main story. For a short evening, read just this pair. All the texts are free.</p>
        </div>
        <div class="actions">${link('paths/month-1','The first month '+icon('arrow'),'button')}
          ${act('print','Print the year','under')}</div>
      </div>${picture('yearIcon')}
    </header>
    ${divider}
    <div class="questions calendar">
      ${seasons.map(({title,intro,question,scripture:[source,where,anchor]},i)=>`<section><h2>${esc(title)}</h2>
        <div class="theme-intro">
          <p>${esc(intro)}</p>
          <p class="theme-question">${esc(question)}</p>
          ${ext(sourceHref(source,anchor),esc(where),'under')}
        </div>
        ${[1,2,3].map(n=>calendarEntry(i*3+n)).join('')}</section>`).join('')}
    </div>
    <div class="closing">${tools('paths/year')} ${link('paths',icon('back')+' Other paths','under')}</div>
    </div>`
}
function monthPart(route:Itinerary,i:number){
  const m=year[route.month!-1], [a,b,aim,span]=m.plan[i], offset=m.plan[0][0]
  const section=route.steps.slice(a-offset,b-offset+1)
  return `<section id="part-${i+1}" class="month-part" tabindex="-1">
    <div class="kicker">Part ${roman(i+1)}</div><h3>${locator(span)}</h3>
    <p>${esc(aim)}</p>
    <ol start="${a}" aria-label="Sittings in part ${i+1}">
      ${section.map(s=>{
        const r=reading(s.read)
        return `<li><a href="#/${s.key}">
          <span class="path-number" aria-hidden="true">${stops[s.read].index+1}</span>
          <span>${esc(scene(s))}<span class="meta">${locator(r.span)} ${status('read/'+s.read)}</span></span>
          <span class="meta">${r.minutes} min</span></a></li>`
      }).join('')}
    </ol>
    </section>`
}
export function monthPage(id:string){
  const route=routes[id], n=route.month!, m=year[n-1], book=books[m.main]
  const light=route.steps.at(-2)!, start=route.steps[0]
  const begin=m.plan[0][0]===1?'Begin the book':'Begin at '+esc(reading(start.read).span)
  return `<div class="wrap path month">
    <header class="path-head"><div>
      <div class="kicker">${link('paths/year','The year')} <i></i> Month ${roman(n)}</div>
      <h1>${esc(m.question)}</h1>
      <div class="prose">${reflection([m.opening])}</div>
      <div class="meta"><cite>${esc(book.title)}</cite><br>${mainTime(route)}</div>
      <div class="actions">
        ${link(start.key,begin+' '+icon('arrow'),'button')}
        ${link(light.key,'Two short readings · '+shortTime(route),'under')}
        ${act('jump','Reading order','under','order')}
      </div>
    </div>${picture(m.art??book.art!)}</header>
    ${divider}
    <div class="path-body">
      <section id="order" tabindex="-1">
        <div class="kicker">${esc(seasons[Math.floor((n-1)/3)].title)}</div>
        <h2>${link('books/'+m.main,esc(book.title))}</h2>
        <p class="byline">${esc(book.by)}</p><p class="meta">${esc(m.edition)}</p>
        <div class="path-choices">
          ${m.plan.map((_,i)=>act('jump','Part '+roman(i+1),'under','part-'+(i+1))).join('')}
          ${act('jump','Two short readings','under','short')}
        </div>
        ${m.plan.map((_,i)=>monthPart(route,i)).join('')}
      </section>
      <section id="short" tabindex="-1">
        <h2>Two short readings</h2>
        <p class="meta">${shortTime(route)}</p>
        <p class="pairing">${esc(m.pairing)}</p>
        ${readingRow(route,light)}
        ${readingRow(route,route.steps.at(-1)!)}
        <div class="path-tools">${tools('paths/'+id)}${act('print','Print this month','under')}</div>
      </section>
    </div>
    ${divider}
    <section class="carry" id="forward"><h2 class="kicker">A question to carry with you</h2>
      <p class="question">${esc(m.forward)}</p>
      <nav class="closing" aria-label="Months">
        ${n>1?link('paths/month-'+(n-1),icon('back')+' Month '+(n-1),'under'):''}
        ${n<year.length?link('paths/year','The year','under'):''}
        ${nextMonth(n)}
      </nav>
    </section>
    </div>`
}
