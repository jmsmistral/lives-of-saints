import {books, comparison, guides, lives, nameFor, origin, pairs, paths, personFor, reading, routes, selections, sourceHref, sources, stops, terms, year} from '../content/library.ts'
import type {Reading} from '../content/model.ts'
import {credits,bylines} from '../content/local.ts'
import {seasons} from '../content/months.ts'
import {beside} from '../content/companions.ts'
import {imprints} from '../content/imprints.ts'
import {editorialLine,esc,locator,roman,selectedReference} from './shared.ts'

// A paper programme has no reader data. Only the shortlist takes an ordered
// array of public identifiers and, optionally, their source identifiers. Even a note visible on screen stays off paper.
function heading(kicker:string,title:string){
  return `<header><div class="running">In the Company of Saints <span>${esc(kicker)}</span></div>
    <h1>${esc(title)}</h1></header>`
}
function unit(html:string,cl=''){
  return `<article class="entry ${cl}">${html}</article>`
}
function access(id:string,local=false,anchor?:string){
  const s=sources[id]
  const page=s.pdf===s.url&&anchor?.match(/^page=(\d+)$/)?.[1]
  return `<span class="paper-access">${local?'In this edition':s.access} · <a href="${esc(sourceHref(id,anchor))}">${esc(origin(id))}</a>${page?' · PDF p. '+page:''}${!local&&s.language!=='English'?' · '+esc(s.language):''}</span>`
}
function imprint(id:string,file?:string){
  if(imprints[id])return imprints[id]
  const s=sources[id]
  const tr=file&&s.language!=='English'?(bylines[file]||credits[file])+' · ':''
  return tr+s.edition
}
// These two reference sites revise the original public-domain English.
// Print the translator and location of the version used in the reader.
function edition(r:Reading){
  const file=r.local?.[0]
  if(file&&['ell','mart','martEp','gallus','confessions'].includes(file))return file+'Original'
  return r.source
}
function citation(r:Reading,showCue=false,short=false):string{
  const id=edition(r), s=sources[id]
  const credit=short?'':`<div class="paper-work">${esc(s.by)} · <cite>${esc(s.title)}</cite></div>
    <div class="paper-edition">${esc(imprint(id,r.local?.[0]))}</div>`
  return `${credit}<div class="paper-locator">${r.local?.[0]==='confessions'&&r.source==='conf9'?'Book IX · ':''}${locator(r.span,short?'':s.title)} · ${access(id,!!r.local,id===r.source?r.anchor:undefined)}</div>
    ${showCue?'<p>'+esc(r.cue)+'</p>':''}${r.second?citation({...r.second,minutes:0},showCue):''}`
}
function label(text:string){
  return `<div class="folio">${esc(text)}</div>`
}
function paperPassage(id:string,rubric='',reason=''){
  const r=reading(id), name=personFor(id)?.name??stops[id]?.part.title
  return unit(`${label([rubric,name,r.minutes+' min'].filter(Boolean).join(' · '))}
    ${citation(r)}${reason?`<p>${esc(reason)}</p>`:''}`)
}
function monthOrder(i:number){
  const m=year[i], book=books[m.main], first=guides[m.main][m.plan[0][0]-1].reading
  const name='Month '+roman(i+1)+' · '+seasons[Math.floor(i/3)].title
  return `<section class="folio-month">
    ${heading(name,m.question)}
    ${unit(`<h2>${esc(book.title)}</h2><div>${esc(book.by)}</div>
      <div class="paper-edition">${esc(m.edition)}</div>${access(edition(first),!!first.local)}`,'main-work')}
    ${m.plan.map(([,,aim,span],j)=>unit(`<h3><i>${roman(j+1)}</i> ${locator(span)}</h3><p>${esc(aim)}</p>`,'part')).join('')}
    ${paperPassage(m.companion[0],'Companion',m.pairing)}
    ${paperPassage(m.revisit[0],'Return')}
    <p class="handoff">${esc(m.forward)}</p></section>`
}
export function printEdition(r:Reading){
  const id=edition(r)
  return `<div class="print-only reader-imprint">${esc(imprint(id,r.local?.[0]))} · ${access(id,!!r.local,id===r.source?r.anchor:undefined)}</div>`
}
function bookDetails(id:string,forGuide:boolean,preferred?:string){
  const b=books[id], guide=guides[id]?.[0].reading, r=forGuide?guide:undefined
  const [listing,,anchor]=selectedReference(id,preferred)
  const key=r?edition(r):listing,s=sources[key]
  const other=!forGuide&&guide&&guide.source!==key&&b.editions.some(([k])=>k===guide.source)&&!guide.local
  return `<div class="paper-work">${esc(b.by)}${!b.title.split(' · ').includes(s.title)&&s.title!==b.title?' · <cite>'+esc(s.title)+'</cite>':''}</div>
    <div class="paper-edition">${esc(r?imprint(key,r.local?.[0]):s.edition)}</div>
    <div class="paper-locator">${forGuide?esc(b.scope)+' · ':''}${access(key,!!r?.local,r?undefined:anchor)}</div>
    ${other?`<p>Reading guide · ${esc(sources[guide.source].edition)} ${access(guide.source)}</p>`:''}`
}
// The two recommendations after a study must work away from the screen.
// Keep the edition used in the guide even if a different one is on the shelf.
export function printReference(ref:string|Reading){
  const text=typeof ref==='string'?bookDetails(ref,Boolean(guides[ref])):citation(ref)
  return `<div class="print-only paper-reference">${text}</div>`
}
// Where a number locates the exact reading, the question is more useful
// beside a paper book than repeated directions for navigating the website.
const numbered=new Set(['life-of-antony','life-of-martin','severus-letters','gallus','life-of-teresa','passion','life-of-macrina','yuliania',
  'life-of-benedict','possidius','mary-of-egypt','confessio','zita-lucca','isidore-madrid','confessions','antony-letters','interior-castle'])
function paperAlternative(book:string,[id,invitation]:[string,string]){
  const stop=stops[id]
  const destination=stop?.book===book?'Sitting '+(stop.index+1):nameFor('read/'+id)
  return `<p class="bypass">${esc(invitation)} · ${esc(destination)}</p>`
}
function paperReadings(id:string){
  const b=books[id]
  const visits=Object.values(selections[id]??{}).flat()
  return unit(`<p>${editorialLine(b.note)}</p>${b.borrow?'<p>'+editorialLine(b.borrow)+'</p>':''}`)+
    (beside[id]?paperPassage(beside[id][0],'To read alongside',beside[id][1]):'')+
    visits.map((key,i)=>{
      const r=reading(key)
      const prior=i>0?reading(visits[i-1]):undefined
      const repeat=prior&&!prior.second&&edition(prior)===edition(r)&&prior.local?.[0]===r.local?.[0]
      return unit(`${i===0?label(visits.length===1?'Related passage':'Related passages'):''}
        <h3>${esc(nameFor('read/'+key))} <span>· ${r.minutes} min</span></h3>
        ${citation(r,true,repeat)}`,'paper-stop')
    }).join('')+
    b.editions.slice(1).map(([k,why,anchor],i)=>{
      const s=sources[k]
      return unit(`${i===0?label('Other references'):''}<h3>${esc(s.title)}</h3>
        ${esc(s.by)} · ${esc(s.edition)} · ${access(k,false,anchor)}<p>${esc(why)}</p>`)
    }).join('')
}
function bookOrder(id:string){
  const b=books[id], parts=guides[id]
  return heading(parts?'Reading order':'The book',b.title)+
    unit(bookDetails(id,true)+(parts?'':'<p>'+esc(b.editions[0][1])+'</p>'),'main-work')+
    (parts?parts.map((p,i)=>{
      const r=p.reading, group=p.movement!==parts[i-1]?.movement
      const prior=parts[i-1]?.reading
      const imprintChanged=prior&&imprint(edition(prior),prior.local?.[0])!==imprint(edition(r),r.local?.[0])
      const span=id==='confessions'?'Book '+p.movement.split(' · ')[0]+' · '+r.span:r.span
      return unit(`${group?label(p.movement):''}
        ${imprintChanged?`<div class="paper-edition">${esc(imprint(edition(r),r.local?.[0]))}</div>`:''}
        <h3><i>${i+1}</i> ${esc(p.title)} <span>· ${r.minutes} min</span></h3>
        <div class="paper-locator"><a href="${esc(sourceHref(r.source,r.anchor))}">${locator(span)}</a></div>
        <p>${numbered.has(id)?editorialLine(p.pause):esc(r.cue)}</p>${p.skip?paperAlternative(id,p.skip):''}`,'paper-stop')
    }).join(''):paperReadings(id))
}
function firstOrder(){
  return heading('Reading order',nameFor('paths/first-evenings')!)+
    pairs.map((p,i)=>`<section class="paper-pair">
      <h2>${roman(i+1)} · ${esc(p.theme)}</h2>
      ${p.people.map((id,j)=>paperPassage(id,String(i*2+j+1))).join('')}
      <p class="handoff">${esc(p.question)}</p></section>`).join('')+
    paperPassage('return','Return','What has the man behind the door learnt to do for others?')
}
function pathOrder(id:string){
  const p=paths[id], [book,why]=p.longer
  return heading('Reading order',p.title)+`<p class="handoff">${esc(p.question)}</p>`+
    p.steps.map(([r,reason],i)=>paperPassage(r,roman(i+1),reason)).join('')+
    unit(`${label('A difficulty')}<h3>${esc(p.difficulty[0])}</h3><p>${esc(p.difficulty[1].replace(/\[([^\]]+)\]\([^)]+\)/g,'$1'))}</p>`)+
    paperPassage(p.returnTo[0],'Return',p.returnTo[1])+
    unit(`${label('For a longer reading')}<h2>${esc(books[book].title)}</h2>${bookDetails(book,true)}<p>${esc(why)}</p>`)
}
function listEntry(key:string,i:number,preferred?:string){
  const [kind,id]=key.split('/'),name=nameFor(key)
  if(!name)return ''
  let detail=''
  if(kind==='read'||kind==='lives')detail=citation(reading(id))
  if(kind==='books')detail=bookDetails(id,false,preferred)
  if(kind==='together')detail=comparison(id)!.passages.map(([read])=>citation(reading(read))).join('')
  if(kind==='practices')detail=esc(terms[id].context)
  if(kind==='paths'){
    const route=routes[id]
    const book=route?.month?year[route.month-1].main:paths[id]?.longer[0]
    detail=book?`<cite>${esc(books[book].title)}</cite>${bookDetails(book,true)}`:
      id==='year'?'Twelve months · see the year for individual reading orders.':'Seven pairs and a return to Antony.'
  }
  return unit(`<h2><i>${i+1}</i> ${esc(name)}</h2>${detail}`)
}
export function printOrder(path:string,order:string[]=[],references:Record<string,string|undefined>={}){
  const [type,id,step]=path.split('/')
  if(step)return ''
  if(type==='shelf'){
    const titles=order.filter(k=>nameFor(k))
    return heading('My Shelf','Reading list')+(titles.length?titles.map((k,i)=>listEntry(k,i,references[k])).join(''):'<p>No saved titles in this edition.</p>')
  }
  if(type==='books'&&Object.hasOwn(books,id))return bookOrder(id)
  if(type!=='paths')return ''
  if(id==='year')return year.map((_,i)=>monthOrder(i)).join('')
  if(id==='first-evenings')return firstOrder()
  if(routes[id]?.month)return monthOrder(routes[id].month!-1)
  return Object.hasOwn(paths,id)?pathOrder(id):''
}
