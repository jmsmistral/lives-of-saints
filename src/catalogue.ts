import {books, guides, lives, nameFor, paths, people, reading, selections, sources, stopId, terms, year} from '../content/library.ts'
import type {Person} from '../content/model.ts'
import {reader} from './store.ts'
import {act, bookLine, divider, esc, link, mark, passageList, personLink, picture, readLine, refEntry, save, smallAction, titlePage, tools} from './shared.ts'
import {flourish, icon} from './icons.ts'

const normal=(s:string)=>s.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replaceAll('æ','ae').replaceAll('ø','o').replace(/[‘’']/g,'').replace(/[^\p{L}\d]+/gu,' ').trim()
export const period=(n:number)=>n<6?'1st–5th centuries':n<=10?'6th–10th centuries':n<=15?'11th–15th centuries':n<=18?'16th–18th centuries':'19th century onwards'
const filters: Record<string,(p:Person)=>string[]>={
  Tradition:p=>[...p.recognition.map(a=>a[0]),...(p.setting==='Early'?['Early lives']:[]),...(new Set(p.recognition.map(([church])=>church)).size>1?['Shared veneration']:[])],
  Period:p=>[period(p.century)],
  Region:p=>[p.region],
  'State of life':p=>p.states,
  Practice:p=>p.themes,
  Length:p=>p.reading.minutes<=5?['5 min or less','10 min or less']:p.reading.minutes<=10?['10 min or less']:['Over 10 min'],
  Access:p=>[...(sources[p.reading.source].access==='Preview'?['Free','Free excerpt']:[sources[p.reading.source].access]),...(p.reading.local?['In this edition']:[])]
}
type SearchState={q:string, filters:Record<string,string>,discovery:boolean,extended:boolean}
const empty=():SearchState=>({q:'',filters:{},discovery:false,extended:false})
let state=empty(), bookSearch='', genre='', full=false
const haystack=new Map(people.map(p=>[p.id,normal([p.name,...p.aliases,p.title,p.scene,p.question,p.place,p.region,p.setting,p.community,...p.themes,...p.states,p.discovery,...p.sections.flat(),p.response,p.themes.some(x=>x==='Manual labour')?'work':null,p.states.includes('Parent')?'care at home family':null].join(' '))]))
const fits=(str:string,q:string)=>normal(q).split(' ').every(word=>word.length<3||str.includes(word))
export function matches(p:Person,filter:SearchState){
  const {q,discovery,extended}=filter
  return (!discovery||p.discovery)&&(!extended||p.extended)&&fits(haystack.get(p.id)!,q)&&Object.entries(filter.filters).every(([key,value])=>!value||filters[key](p).includes(value))
}
const options=(items:string[],value:string)=>items.map(v=>`<option ${v===value?'selected':''}>${esc(v)}</option>`).join('')
function resultLives(){
  const arr=people.filter(p=>matches(p,state)).sort((a,b)=>a.name.localeCompare(b.name,'en'))
  return `<div class="count" role="status">${arr.length} ${arr.length===1?'life':'lives'}</div>${arr.length?arr.map(p=>`<article class="index-row">
    <div>${p.community?`<div class="label">${link('lives/companion','Companion shelf')} · ${esc(p.community)}</div>`:''}<h2>${personLink(p.id)}</h2><div class="meta">${esc(p.place)} · ${p.dates}</div>
    ${p.extended?'<small>Extended study</small>':''}</div>
    <div><p>${esc(state.discovery?p.discovery:p.scene)}</p>${link('read/'+p.id,esc(p.title)+' · '+p.reading.minutes+' min','under')}</div>${save('lives/'+p.id)}</article>`).join(''):'<p>No lives match this combination. Try a name, place or practice, or clear the filters.</p>'}`
}
export function livesPage(q?:string){
  if(q!==undefined) state={...empty(),q}
  return `<div class="wrap index">${titlePage('An index of lives','Lives','Try a place, a question or a name. Follow a less familiar voice into the collection.',link('lives/companion','Companion shelf · Oriental Orthodox lives '+icon('arrow'),'under'))}
    <form id="lives-filter" role="search"><label class="search-field">${icon('search')}<input type="search" aria-label="Search lives" name="q" value="${esc(state.q)}" placeholder="Search lives, places, work, prayer…"></label>
    <div class="filter-row"><label><input type="checkbox" name="discovery" ${state.discovery?'checked':''}> Less familiar lives</label>
    <label><input type="checkbox" name="extended" ${state.extended?'checked':''}> Extended studies</label>
    ${act('filters','Filters '+icon('down'),'text-link','',`aria-expanded="${!!Object.values(state.filters).some(Boolean)}" aria-controls="filter-grid"`)}${act('clear','Clear all','under')}</div>
    <div id="filter-grid" ${Object.values(state.filters).some(Boolean)?'':'hidden'}>${Object.entries(filters).map(([name,fn])=>`<label>${name}<select name="${name}"><option value="">Any</option>${options([...new Set(people.flatMap(fn))].sort((a,b)=>a.localeCompare(b,'en',{numeric:true})),state.filters[name])}</select></label>`).join('')}</div></form>
    <div id="results">${resultLives()}</div></div>`
}
export function companions(){
  const other=people.filter(p=>p.community)
  const churches=[...new Set(other.map(p=>p.community!))]
  return `<div class="narrow companions">
    ${titlePage(link('lives','Lives')+' <i></i> Companion shelf','Oriental Orthodox lives','As a girl in Egypt, Sarah reads the lives of monks. Centuries later, her own story is read aloud in church. What happens between one reading and the next?')}
    ${churches.map(church=>`<section>
      <h2 class="kicker">${esc(church)}</h2>
      ${other.filter(p=>p.community===church).map(p=>`<article>
        ${p.art?picture(p.art,true):''}
        <div><h3>${link('lives/'+p.id,esc(p.name))}</h3><div class="meta">${esc(p.place)} · ${esc(p.dates)}</div>
        <p>${esc(p.scene)}</p>${link('read/'+p.id,esc(p.title)+' · '+p.reading.minutes+' min '+icon('arrow'),'under')}</div>
      </article>`).join('')}
      </section>`).join('')}
    <aside class="band"><h2>About this shelf</h2>
      <p>These pages follow particular Oriental Orthodox Churches through their own books of remembrance, hymns and witnesses. We name the Church whose commemoration we have traced. In the earliest lives this is a way of identifying the reader of a story today. It need not tell us how the person in the story would have named their community.</p>
      <p>These Churches form a communion distinct from the Eastern Orthodox Churches. All the lives on this shelf can also be found by name in the ${link('lives','main index','under')}.</p>
    </aside></div>`
}
function firstListing(id:string) {
  const editions=books[id].editions
  const first=sources[editions[0][0]]
  const access=first.access==='Uncertain'?'Access uncertain':first.access
  const local=Object.values(selections[id]??{}).flat().some(k=>reading(k).local)
  return (local?'Free selection here · ':'')+(editions.length>1?'First edition listed · ':'')+first.language+' · '+access
}
function resultBooks(){
  const keys=Object.keys(books).filter(k=>{
    const b=books[k]
    return (!full||guides[k])&&(!genre||b.genre===genre)&&fits(normal([b.title,b.by,b.note,...b.editions.map(([id])=>Object.values(sources[id]).join(' ')),...people.filter(p=>p.books.includes(k)).map(p=>p.name)].join(' ')),bookSearch)
  }).sort((a,b)=>books[a].title.localeCompare(books[b].title))
  return `<div class="count" role="status">${keys.length} ${keys.length===1?'work':'works'}</div>${keys.map(k=>{
    const b=books[k]
    return `<div class="index-row"><div><div class="kicker">${b.genre}</div><p>${esc(b.scope)}</p><small>${esc(guides[k]?'Whole-work guide · '+guideLength(k):firstListing(k))}</small></div>${bookLine(k)}${save('books/'+k)}</div>`
  }).join('')}`
}
export function booksPage(){
  return `<div class="wrap index">${titlePage('The annotated library','Books','Meet someone in their own words, follow a witness or stay with a complete Life. Save your choices to print a shortlist.')}
    <details class="borrow"><summary>If I can borrow only one book</summary>${Object.entries(books).filter(([,b])=>b.borrow).map(([id,b])=>bookLine(id,b.borrow)).join('')}</details>
    <form id="book-filter" role="search">
      <label class="search-field">${icon('search')}<input type="search" name="q" aria-label="Search books" value="${esc(bookSearch)}" placeholder="Search by title, saint, author or translator"></label>
      <div class="filter-row"><label>Read <select name="genre"><option value="">All kinds</option>${options(['Own words','Life','Testimony','Prayer','Commentary'],genre)}</select></label><label><input type="checkbox" name="full" ${full?'checked':''}> Whole-work guides</label>${link('shelf','Print shortlist','under')}</div>
    </form>
    <div id="results">${resultBooks()}</div>
    </div>`
}
export function filterForm(form:HTMLFormElement){
  const data=new FormData(form),q=String(data.get('q')||'')
  const results=document.querySelector('#results')!
  if(form.id==='lives-filter'){
    state={q,discovery:data.has('discovery'),extended:data.has('extended'),filters:Object.fromEntries(Object.keys(filters).map(k=>[k,String(data.get(k)||'')]))}
    results.innerHTML=resultLives()
  }
  if(form.id==='book-filter'){
    bookSearch=q;full=data.has('full');genre=String(data.get('genre')||'')
    results.innerHTML=resultBooks()
  }
}
export function searchPanel(q:string) {
  if(!normal(q))return '<p>Search across lives, works and the reading guide. Try “Moses the Black” or “prayer”.</p>'
  const found=people.filter(p=>matches(p,{...empty(),q})).sort((a,b)=>Number(fits(normal([b.name,...b.aliases].join(' ')),q))-Number(fits(normal([a.name,...a.aliases].join(' ')),q)))
  const show=(title:string,links:string[])=>links.length?`<h3 class="kicker">${title}</h3>${links.slice(0,6).join('')}`:''
  const rows=show('Lives',found.map(p=>personLink(p.id,p.name+' · '+p.place)))+
    show('Books',Object.keys(books).filter(id=>fits(normal(books[id].title+' '+books[id].by),q)).map(id=>link('books/'+id,esc(books[id].title))))+
    show('Paths & practices',[...Object.keys(paths).filter(id=>fits(normal(paths[id].title+' '+paths[id].question),q)).map(id=>link('paths/'+id,paths[id].title)),...Object.keys(terms).filter(id=>fits(normal(terms[id].term),q)).map(id=>link('practices/'+id,terms[id].term))])
  return rows?rows+(found.length?act('all-lives','See matching lives & filters '+icon('arrow'),'under',q):''):'<p>Nothing found. Try a shorter search.</p>'
}
export function guideLength(id:string) {
  const parts=guides[id]
  if(!parts)return ''
  const minutes=parts.reduce((total,part)=>total+part.reading.minutes,0)
  const hours=minutes<240?Math.round(minutes/30)/2:Math.round(minutes/60)
  const total=minutes<90?minutes+' min':hours+' hours'
  const access=[...new Set(parts.map(({reading:r})=>r.local?'Free':sources[r.source].access))].join(' / ')
  return parts.length+' sittings · '+access+' · About '+total+' of reading'
}
function bookHeading(title:string) {
  const [main,...subtitle]=title.split(' · ')
  return esc(main)+(subtitle.length?`<span class="sr"> · </span><i>${esc(subtitle.join(' · '))}</i>`:'')
}
function readingOrder(id:string,last:string) {
  const parts=guides[id]
  if(!parts)return ''
  const groups=parts.flatMap(({movement},i)=>movement!==parts[i-1]?.movement?[{movement,i}]:[])
  return `<section class="contents" id="contents" tabindex="-1">
    <h2>Reading order</h2>
    ${groups.length>1?`<details class="movements"><summary>Find a section</summary>${groups.map(({movement,i})=>
        act('jump',esc(movement),'under','sitting-'+(i+1))).join('')}</details>`:''}
    ${parts.map((part,i)=>{
      const partId=stopId(id,i),active=last==='read/'+partId
      return `${part.movement!==parts[i-1]?.movement?`<h3 class="kicker">${esc(part.movement)}</h3>`:''}
        <section class="toc-row" id="sitting-${i+1}" tabindex="-1"${active?' aria-current="step"':''}>
          <span class="toc-number">${i+1}</span>${readLine(partId,part.pause,part.title)}
          ${active?'<small>Your place</small>':reader.items['read/'+partId]?.read?'<small>Read</small>':''}
        </section>`
    }).join('')}
    <div class="actions">${mark('books/'+id)}${act('jump','Reading order '+icon('up'),'under','contents')}</div>
  </section>`
}
export function bookPage(id:string){
  const b=books[id], parts=guides[id], key='books/'+id
  const cursor=reader.cursors[key]
  const current=cursor?parts?.findIndex((_,i)=>cursor==='read/'+stopId(id,i))??-1:-1
  const last=current<0?'':cursor
  const marker=reader.items[key]?.marker
  const related=people.filter(p=>p.books.includes(id))
  const passages=Object.entries(selections[id]??{}).map(([person,ids])=>passageList(ids,lives[person].name)).join('')
  const editions=b.editions.length>1?'Choosing an edition':'The edition'
  const access=parts?guideLength(id):firstListing(id)
  const nav=`<nav aria-label="In this book" class="book-jumps">
    ${parts?act('jump','Contents','under','contents'):''}
    ${passages?act('jump','Passages','under','passages'):''}
    ${last?act('jump','Your place','under','sitting-'+(current+1)):''}
    ${act('jump',b.editions.length>1?'Editions':'Edition','under','editions')}
    ${act('jump','Lives','under','with-this-book')}
  </nav>`
  return `<div class="narrow book">${titlePage(link('books','Books')+' · '+b.genre,bookHeading(b.title),esc(b.by),nav)}
    <div class="book-info">${b.art?picture(b.art,true):''}<div><div class="meta">${esc(b.scope)}</div>
    <div class="locator">${esc(access)}</div></div></div>
    <div class="actions">
      ${parts?link(last||'read/'+stopId(id,0),(last?'Resume · '+(current+1)+' of '+parts.length:'Begin reading')+' '+icon('arrow'),'button'):''}
      ${save(key)}${act('marker','Paper bookmark','tool',key)}${act('note',reader.items[key]?.note?'My book note':'Book note','tool',key)}
      ${smallAction('copy','Copy book link','copy',key)}
    </div>
    ${marker?`<p class="personal private">${esc(marker)}</p>`:''}
    <p class="prose">${esc(b.note)}</p>
    ${readingOrder(id,last)}
    ${passages?`<section id="passages" tabindex="-1"><h2>Selected passages</h2>${passages}</section>`:''}
    ${divider}<h2 id="editions" tabindex="-1">${editions}</h2>
    ${b.borrow?`<p class="prose">${esc(b.borrow)}</p>`:''}
    ${b.editions.map(entry=>refEntry(entry)).join('')}
    <div class="actions">${parts?act('jump','Return to reading order '+icon('up'),'under','contents'):mark(key)}</div>
    <h2 id="with-this-book" tabindex="-1">In these lives</h2><div class="actions">${related.map(p=>personLink(p.id)).join('')}</div></div>`
}
export function pathsPage(){
  return `<div class="narrow">${titlePage('Choose a reading','Paths','Begin with an evening, follow a question or give a whole book your attention.')}
    <section class="line-item"><div class="kicker">The first evenings</div><h2>${link('paths/first-evenings','Learning to notice '+icon('arrow'))}</h2><p>Read in pairs. Begin beside Antony in Egypt and watch the people he watches.</p></section>
    ${year.length?`<section class="line-item"><h2>${link('paths/year','A year in the company of saints '+icon('arrow'))}</h2></section>`:''}
    ${Object.entries(paths).map(([id,path])=>`<section class="line-item"><h2>${link('paths/'+id,esc(path.title)+' '+icon('arrow'))}</h2><p>${esc(path.question)}</p></section>`).join('')}
    ${divider}<h2>Stay with a book</h2>${Object.keys(guides).map(id=>bookLine(id)).join('')}</div>`
}
