import {bookLives,books,distinctWorks,extras,guides,lives,people,personFor,reading,selections,sourceHref,sources,stopId,stops,terms,paths} from '../content/library.ts'
import {beside} from '../content/companions.ts'
import {interests} from '../content/finding.ts'
import {reader} from './store.ts'
import {act,arrowTitle,divider,editorialLine,esc,ext,lifeDates,link,mark,reflection,passageList,personLink,picture,readingMeta,readLine,refEntry,save,saveEdition,smallAction,status,titlePage} from './shared.ts'
import {icon} from './icons.ts'
import {normal} from './find.ts'
import {findTerms} from './practices.ts'
import {emptyBooks,emptyLives,facets,findBooks,findLives,findPassages,findPaths,type BookState,type BookScope,type SearchState} from './indices.ts'
export {matches,period} from './indices.ts'

const options=(items:string[],value:string)=>items.map(v=>`<option ${v===value?'selected':''}>${esc(v)}</option>`).join('')
function searchField(label:string,value:string,placeholder:string){
  return `<label class="search-field">${icon('search')}<input type="search" id="search" name="q" aria-label="${label}" autocomplete="off" value="${esc(value)}" placeholder="${placeholder}"></label>`
}
const wrapSelect=(label:string,control:string,value:string)=>`<label>${label}<span class="pick">
  <span class="picked" aria-hidden="true">${esc(value)}${icon('down')}</span>${control}</span></label>`
const selection=(title:string,count:number,singular:string,plural:string)=>`<div class="count" role="status">${count} ${count===1?singular:plural}${title?' · '+esc(title):''}</div>`
const returnToSearch=act('jump','Return to search '+icon('up'),'under index-return','search')
// The alphabet follows the visible results. Do not offer it when the
// entries are ranked by relevance or arranged by a reading question.
function alphabet(sorted:string[],by:'name'|'title'){
  if(sorted.length<18)return ''
  const initials=new Map<string,number>()
  for(const [i,key] of sorted.entries()){
    const c=key[0]
    const initial=/[a-z]/.test(c)?c.toUpperCase():/\d/.test(c)?'0–9':/\p{Script=Cyrillic}/u.test(c)?'А–Я':/\p{Script=Hangul}/u.test(c)?'한':c
    if(!initials.has(initial))initials.set(initial,i)
  }
  if(initials.size<3)return ''
  const letters=Array.from(initials,([letter,i])=>act('jump',esc(letter),'initial','entry-'+i)).join('')
  return `<nav class="alphabet" aria-label="Jump by ${by}">${act('jump','Skip to entries','skip','entry-0')}${letters}${act('jump',icon('up'),'up-index','search','aria-label="Return to search" title="Return to search"')}</nav>`
}
function resultLives(state:SearchState){
  const result=findLives(state)
  const names=Object.values(state.filters).filter(Boolean)
  const path=normal(state.q).includes(' ')&&!names.length&&!state.discovery?findPaths(state.q)[0]:undefined
  const trail=path?`<p class="path-hit">Follow the question · ${link('paths/'+path,arrowTitle(paths[path].title),'under')}</p>`:''
  const index=state.q||result.some(row=>row.suggestion)?'':alphabet(result.map(row=>normal(row.p.name)),'name')
  const heading=selection(names.join(' · '),result.length,'life','lives')+index+trail
  if(!result.length)return heading+`<div class="no-hits"><p>No life matches this search. Try part of a name or remove a filter.</p>${act('clear','Show all lives','under')}</div>`
  return heading+result.map(({p,id,alias,suggestion},i)=>{
    const r=reading(id)
    const s=sources[r.source]
    const access=r.local?'Read here':s.access==='Preview'?'Free excerpt':s.access
    const language=r.local||s.language==='English'?'':' · '+esc(s.language)
    return `<article class="index-row" id="entry-${i}" tabindex="-1">
      <div class="index-who">${p.community?`<div class="label">${link('lives/companion',esc(p.community))}</div>`:''}
        <h2>${personLink(p.id)}</h2>
        <div class="meta">${lifeDates(p)} · ${esc(p.place)}</div>
        ${alias?`<div class="alias">${esc(alias)}</div>`:''}</div>
      <div><p>${esc(suggestion?.invitation??(state.discovery?p.discovery:p.scene))}</p>
        <div class="choice">${link('read/'+id,esc(suggestion?readingLabel(id):p.title),'under')}
          <span class="meta">${r.minutes} min · ${access}${language}</span>${status('read/'+id)}</div></div>
      ${save('lives/'+p.id)}</article>`
  }).join('')+(result.length>5?returnToSearch:'')
}
function readingLabel(id:string){
  return lives[id]?.title??extras[id]?.title??stops[id].part.title
}
export function livesPage(state:SearchState=emptyLives()){
  const active=Object.values(state.filters).filter(Boolean).length
  const open=state.open??false
  return `<div class="wrap index">
    <header class="catalogue-heading">
      <div><h1>Lives</h1>
        ${link('lives/companion','Oriental Orthodox shelf '+icon('arrow'),'under')}
      </div>
    </header>
    <form id="lives-filter" role="search">
      ${searchField('Search lives',state.q,'Name, place, work, question…')}
      <div class="filter-row">
        <label><input type="checkbox" name="discovery" ${state.discovery?'checked':''}> Less familiar lives</label>
        ${act('filters','Filters <span id="filter-total">'+(active?'('+active+')':'')+'</span> '+icon('down'),'text-link','',`aria-expanded="${open}" aria-controls="filter-grid"`)}
        ${act('clear','Clear all','under')}
      </div>
      <div id="filter-grid" ${open?'':'hidden'}>
        ${facets.map(([name,opts])=>wrapSelect(name,`<select name="${name}"><option value="">Any</option>${options(opts,state.filters[name])}</select>`,state.filters[name]||'Any')).join('')}
        ${act('apply','Show results '+icon('down'),'outline')}
      </div>
    </form>
    <div id="results" tabindex="-1">${resultLives(state)}</div></div>`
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
        <div><h3>${link('lives/'+p.id,esc(p.name))}</h3><div class="meta">${lifeDates(p)} · ${esc(p.place)}</div>
        <p>${esc(p.scene)}</p>${link('read/'+p.id,esc(p.title)+' · '+p.reading.minutes+' min '+icon('arrow'),'under')} ${status('read/'+p.id)}</div>
      </article>`).join('')}
      </section>`).join('')}
    <aside class="band"><h2>About this shelf</h2>
      <p>These pages follow particular Oriental Orthodox Churches through their own books of remembrance, hymns and witnesses. We name the Church whose commemoration we have traced. In the earliest lives this is a way of identifying the reader of a story today. It need not tell us how the person in the story would have named their community.</p>
      <p>These Churches form a communion distinct from the Eastern Orthodox Churches. All the lives on this shelf can also be found by name in the ${link('lives','main index','under')}.</p>
    </aside></div>`
}

// Put the cost and language of the reading next to its own link. A letter
// available online may also be in a two-volume set available for purchase.
function openingChoice(id:string,index?:BookState){
  const selected=index?.saint?selections[id]?.[index.saint]?.[0]:undefined
  const key=selected??Object.values(selections[id]??{})[0]?.[0]??(index?beside[id]?.[0]:undefined)
  if(key){
    const besideBook=beside[id]?.[0]===key
    const title=(besideBook?'Read alongside · ':'')+readingLabel(key)
    return `${link('read/'+key,arrowTitle(title),'under')}<span class="duration">${readingMeta(reading(key))}${status('read/'+key)}</span>`
  }
  const [source,,at]=books[id].editions[0]
  const {access,language}=sources[source]
  const action={Free:'Open source',Borrow:'View record',Purchase:'View edition',Preview:'See preview',Uncertain:'Open reference'}
  return `${ext(sourceHref(source,at),action[access],'under')}
    <small>${esc(language)} · ${access==='Uncertain'?'Access uncertain':access}</small>`
}

function relatedSaints(id:string){
  const saints=bookLives[id]
  if(!saints?.length)return ''
  const label=saints.length===1?'Related saint · '+saints[0].name:saints.length+' related saints'
  return act('book-saints',esc(label)+' '+icon('info'),'book-saints',id,
    `aria-haspopup="dialog" aria-label="${esc(label)} · ${esc(books[id].title)}"`)
}
export function bookSaintsPanel(id:string){
  const saints=bookLives[id],book=books[id]
  return {
    title:saints.length===1?'Related saint':'Related saints',
    body:`<p class="saints-book"><cite>${esc(book.title)}</cite> · ${esc(book.by)}</p>
      <ul class="saint-list" data-book="${esc(id)}">${saints.map(p=>`<li>${link('lives/'+p.id,'<span>'+arrowTitle(p.name)+'</span>'+lifeDates(p))}</li>`).join('')}</ul>`
  }
}
export function oneBook(i:number) {
  const [,key,source]=interests[i]??interests[0]
  const b=books[key],s=sources[source]
  const url=s.url
  return `<article class="one">
    ${b.art?picture(b.art,true):''}<div><h2>${link('books/'+key,arrowTitle(b.title))}</h2>
    <div class="meta">${esc(b.by)}</div>
    ${relatedSaints(key)}
    <p>${editorialLine(b.borrow??'')}</p>
    <div class="meta">${esc(s.title)} · ${esc(s.edition)}</div>
    <div class="actions">${ext(url,s.access==='Free'?'Open the text':'View this edition','under')}
      <small>${s.access==='Uncertain'?'Access uncertain':s.access} · ${esc(s.language)}</small>
      ${saveEdition(key,source)}</div></div></article>`
}
function resultBooks(state:BookState){
  const result=findBooks(state)
  const works=distinctWorks(result.map(r=>r.id))
  const header=selection(works<result.length?result.length+' entries including abridgements':'',works,'work','works')
  if(!result.length)return header+`<div class="no-hits"><p>No books match these choices. Try a surname or a shorter title.</p>${act('clear-books',state.saint?'Show all related books':'Show all books','under')}</div>`
  const index=state.az?alphabet(result.map(row=>row.sortTitle),'title'):''
  return header+index+result.map(({id,b},i)=>{
    const parts=guides[id]
    return `<article class="index-row index-book" id="entry-${i}" tabindex="-1">
      <div class="index-who">
        <div class="kicker">${b.genre}</div>
        <h2>${link('books/'+id,arrowTitle(b.title))}</h2>
        <div class="meta">${esc(b.by)}</div>
        ${relatedSaints(id)}
        ${status('books/'+id)}
      </div>
      <div>${reflection((state.borrow?b.borrow??'':b.note).split(/\n\n+/))}
        <div class="meta">${esc(parts?b.scope.split(' · about ')[0]:b.scope)}</div>
        <div class="choice">${parts?
          link('read/'+stopId(id,0),'First sitting','under')+'<small>'+esc(guideLength(id))+'</small>':
          openingChoice(id,state)}</div>
      </div>
      ${save('books/'+id)}
    </article>`
  }).join('')+(result.length>5?returnToSearch:'')
}
export function booksPage(state:BookState=emptyBooks(),interest=0){
  const saint=state.saint?lives[state.saint]:undefined
  return `<div class="wrap index">
    ${saint?`<header class="catalogue-heading saint-books">
      <div><h1>Books</h1><div class="books-for">Related to ${personLink(saint.id)}</div></div>
      ${link('books',icon('back')+' All books','under')}
    </header>`:`<header class="catalogue-heading">
      <div><h1>Books</h1>${link('shelf/saved','Print a shortlist from My Shelf '+icon('arrow'),'under')}</div>
      <p>Read a Life, hear the saint’s own voice or stay with a whole book.</p>
    </header>
    <details class="borrow"><summary>If I can borrow only one book</summary>
      ${wrapSelect('What would you like to read?',`<select id="interest">${interests.map(([label],i)=>`<option value="${i}" ${interest===i?'selected':''}>${esc(label)}</option>`).join('')}</select>`,(interests[interest]??interests[0])[0])}
      <div id="chosen-book">${oneBook(interest)}</div>
    </details>`}
    <form id="book-filter" role="search"${saint?' data-saint="'+saint.id+'"':''}>
      ${searchField('Search books',state.q,saint?'Search within these books…':'Saint, title, author or translator…')}
      <div class="filter-row">
        <label>Read <select name="genre"><option value="">All kinds</option>${options(['Own words','Life','Testimony','Prayer','Commentary'],state.genre)}</select></label>
        <label>Show <select name="scope"><option value="">All works</option>
          <option value="guides" ${state.scope==='guides'?'selected':''}>Whole-work guides</option>
          <option value="here" ${state.scope==='here'?'selected':''}>Read here in full</option></select></label>
        <label><input type="checkbox" name="borrow" ${state.borrow?'checked':''}> Library choices</label>
        <label title="Ignore an initial A, An or The"><input type="checkbox" name="az" ${state.az?'checked':''}> A–Z by title</label>
        ${act('clear-books',saint?'Clear filters':'Clear all','under')}
      </div>
    </form>
    <div id="results" tabindex="-1">${resultBooks(state)}</div>
  </div>`
}
export function filterForm(form:HTMLFormElement){
  const data=new FormData(form),q=String(data.get('q')||'')
  const results=document.querySelector('#results')!
  if(form.id==='lives-filter'){
    const filters=Object.fromEntries(facets.map(([name])=>[name,String(data.get(name)??'')]))
    const open=!document.getElementById('filter-grid')!.hidden
    const state={q,discovery:data.has('discovery'),filters,open}
    const n=Object.values(filters).filter(Boolean).length
    document.getElementById('filter-total')!.textContent=n?'('+n+')':''
    history.replaceState({...history.state,search:state},'')
    results.innerHTML=resultLives(state)
  }
  if(form.id==='book-filter'){
    const state={q,saint:form.dataset.saint,genre:String(data.get('genre')??''),scope:String(data.get('scope')??'') as BookScope,borrow:data.has('borrow'),az:data.has('az')}
    history.replaceState({...history.state,search:state},'')
    results.innerHTML=resultBooks(state)
  }
}
export function searchPanel(q:string) {
  if(!normal(q))return ''
  const found=findLives({...emptyLives(),q})
  const works=findBooks({...emptyBooks(),q},true)
  const passages=findPassages(q)
  const show=(title:string,links:string[],more='')=>links.length?`<section><h3 class="kicker">${title}</h3>${links.join('')}${more}</section>`:''
  const readings=found.filter(item=>item.suggestion).map(item=>item.id)
  // A search for Thérèse should reach her own first reading before
  // the section headed Thérèse in a letter about Kateri Tekakwitha.
  const first=found.filter(item=>item.score>=58).map(item=>item.id)
  const entries=(ids:string[])=>ids.map(id=>({id,title:readingLabel(id),by:personFor(id)!.name}))
  const direct=readings.length?entries(readings):[...entries(first),...passages.filter(p=>!first.includes(p.id))]
  const matches=findTerms(q)
  const journeys=findPaths(q)
  const topics=show('Paths &amp; practices',[...journeys.map(id=>link('paths/'+id,esc(paths[id].title))),
    ...matches.map(id=>link('practices/'+id,esc(terms[id].term)))].slice(0,5))
  const directTerm=matches.some(id=>[terms[id].term,...terms[id].aliases??[]].some(word=>normal(word).replace(/^the /,'')===normal(q).replace(/^the /,'')))
  const topicsFirst=!readings.length&&(directTerm||journeys.some(id=>[paths[id].title,paths[id].question].some(sentence=>normal(sentence)===normal(q))))
  const livesGroup=show('Lives',found.slice(0,4).map(({p,alias})=>
    link('lives/'+p.id,esc(p.name)+`<small>${lifeDates(p)} · ${esc(alias||p.place)}</small>`)),
    act('all-lives','Matching lives &amp; filters '+icon('arrow'),'under',q))
  const passageGroup=show('Passages',direct.slice(0,4).map(({id,title,by})=>link('read/'+id,esc(title)+`<small>${esc(by)} · ${reading(id).minutes} min</small>`)))
  const bookGroup=show('Books',works.slice(0,4).map(({id,b})=>link('books/'+id,esc(b.title)+'<small>'+esc(b.by)+'</small>')),
      act('all-books','Search the book index '+icon('arrow'),'under',q))
  const results=readings.length?passageGroup+livesGroup+bookGroup:
    works[0]?.score===50&&!first.length?bookGroup+livesGroup+passageGroup:
    passages[0]?.score>=8&&(found[0]?.score??0)<35?passageGroup+livesGroup+bookGroup:
    livesGroup+passageGroup+bookGroup
  return (topicsFirst?topics+results:results+topics)||'<p>Nothing found. Try a shorter search.</p>'
}

export function guideAccess(id:string) {
  const external=guides[id].filter(part=>!part.reading.local)
  return [...new Set(external.map(part=>sources[part.reading.source].access))].join(' / ')
}
export function guideLength(id:string) {
  const parts=guides[id]
  if(!parts)return ''
  const minutes=parts.reduce((total,part)=>total+part.reading.minutes,0)
  const hours=minutes<240?Math.round(minutes/30)/2:Math.round(minutes/60)
  const total=minutes<90?minutes+' minutes':hours.toString().replace('.5','½')+' hours'
  return [parts.length+' sittings',guideAccess(id),'About '+total].filter(Boolean).join(' · ')
}
function bookHeading(title:string,subtitleLang?:string) {
  const [main,...subtitle]=title.split(' · ')
  const other=subtitle.join(' · ')
  return esc(main)+(other?`<span class="sr"> · </span><i${subtitleLang?' lang="'+esc(subtitleLang)+'"':''}>${esc(other)}</i>`:'')
}
function readingOrder(id:string) {
  const parts=guides[id]
  if(!parts)return ''
  const groups=parts.flatMap(({movement},i)=>movement!==parts[i-1]?.movement?[{movement,i}]:[])
  return `<section class="contents" id="contents" tabindex="-1">
    <div class="order-heading"><h2>Reading order</h2>${act('print',icon('print')+' Print order','under')}</div>
    ${groups.length>1?`<details class="movements"><summary>Find a section</summary>${groups.map(({movement,i})=>
        act('jump',esc(movement),'under','sitting-'+(i+1))).join('')}</details>`:''}
    ${parts.map((part,i)=>{
      const partId=stopId(id,i)
      return `${part.movement!==parts[i-1]?.movement?`<h3 class="kicker">${esc(part.movement)}</h3>`:''}
        <section class="toc-row" id="sitting-${i+1}" tabindex="-1">
          <span class="toc-number">${i+1}</span>${readLine(partId,part.pause,part.title)}
          ${status('read/'+partId)}
        </section>`
    }).join('')}
    <div class="actions">${mark('books/'+id)}${act('jump','Reading order '+icon('up'),'under','contents')}</div>
  </section>`
}
function companion(id:string){
  const choice=beside[id]
  if(!choice)return ''
  const [key,reason]=choice, r=reading(key), s=sources[r.source]
  return `<section class="beside" id="companion" tabindex="-1">
    <div class="kicker">To read alongside</div>
    <h2>${link('read/'+key,arrowTitle(readingLabel(key)))}</h2>
    <div class="duration">${readingMeta(r)}${status('read/'+key)}</div>
    <p class="meta">${esc(s.by)} · <cite>${esc(s.title)}</cite></p>
    <p>${esc(reason)}</p></section>`
}
export function bookPage(id:string){
  const b=books[id], parts=guides[id], key='books/'+id
  const marker=reader.items[key]?.marker
  const related=bookLives[id]
  const groups=Object.entries(selections[id]??{})
  const count=groups.reduce((total,[,ids])=>total+ids.length,0)
  const passages=parts||count>1?groups.map(([person,ids])=>passageList(ids,lives[person])).join(''):''
  const versions=b.abridges?[b.abridges]:Object.keys(books).filter(k=>books[k].abridges===id)
  const editions=b.editions.length>1?'Choosing an edition':'The edition'
  const nav=`<nav aria-label="In this book" class="book-jumps">
    ${parts?act('jump','Contents','under','contents'):''}
    ${passages?act('jump',count+(count===1?' passage':' passages'),'under','passages'):''}
    ${beside[id]?act('jump','Read alongside','under','companion'):''}
    ${act('jump',b.editions.length>1?'Editions':'Edition','under','editions')}
    ${act('jump','Lives','under','with-this-book')}
  </nav>`
  return `<div class="narrow book">${titlePage(link('books','Books')+' · '+b.genre,bookHeading(b.title,b.subtitleLang),esc(b.by),nav)}
    <div class="book-info">${b.art?picture(b.art,true):''}<div><div class="meta">${esc(parts?b.scope.split(' · about ')[0]:b.scope)}</div>
    ${parts?`<div class="locator">${esc(guideLength(id))}</div>`:`<div class="book-choice">${openingChoice(id)}</div>`}</div></div>
    <div class="actions">
      ${parts?link('read/'+stopId(id,0),'Begin reading '+icon('arrow'),'button'):''}
      ${save(key)}${act('marker','Paper bookmark','tool',key)}${act('note',reader.items[key]?.note?'My book note':'Book note','tool',key)}
      ${smallAction('copy','Copy book link','copy',key)}
    </div>
    ${marker?`<p class="personal private">${esc(marker)}</p>`:''}
    <div class="prose">${reflection(b.note.split(/\n\n+/))}</div>
    ${versions.map(k=>`<p class="meta">${b.abridges?'For the full text':'For the abridgement'} · ${link('books/'+k,arrowTitle(books[k].title.split(' · ')[0]),'under')} · ${esc(guideLength(k))}</p>`).join('')}
    ${companion(id)}
    ${readingOrder(id)}
    ${passages?`<section id="passages" tabindex="-1"><h2>Related passages</h2>${passages}</section>`:''}
    ${divider}<h2 id="editions" tabindex="-1">${editions}</h2>
    ${b.borrow?`<p class="prose">${editorialLine(b.borrow??'')}</p>`:''}
    ${b.editions.map(entry=>refEntry(entry,undefined,[],b.editions.length>1?id:'')).join('')}
    <div class="actions">${parts?act('jump','Return to reading order '+icon('up'),'under','contents'):mark(key)}</div>
    <h2 id="with-this-book" tabindex="-1">In these lives</h2><div class="actions">${related.map(p=>personLink(p.id)).join('')}</div></div>`
}
