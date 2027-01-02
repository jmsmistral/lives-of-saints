import {art, books, extras, lives, personFor, reading, readingTitle, stops, terms} from '../content/library.ts'
import {chapters,headwords} from '../content/practices.ts'
import type {Person} from '../content/model.ts'
import {act,arrowTitle,esc,link,locator,picture,readingMeta,status,reflection,citationList,roman,sourceLinks,titlePage,tools} from './shared.ts'
import {icon} from './icons.ts'
import {normal} from './find.ts'

const entries=Object.entries(terms)
const index=entries.map(([id,t])=>({
  id,names:[t.term,...t.aliases??[]].map(normal),context:normal(t.context+' '+t.definition)
}))
export function findTerms(input:string){
  const q=normal(input)
  if(!q)return []
  const hits=index.map(({id,names,context})=>{
    const score=names.includes(q)?4:names.some(n=>n.startsWith(q))?3:names.some(n=>n.includes(q))?2:
      q.length>2&&q.split(' ').every(w=>context.includes(w))?1:0
    return {id,score}
  })
  return hits.filter(x=>x.score).sort((a,b)=>b.score-a.score).map(x=>x.id)
}

// The order matters. Start with passages specifically discussed in the article,
// then other passages on the same life and finally the wider subject.
export function relatedTerms(id:string){
  const results=new Set<string>()
  const p=personFor(id)
  const stop=stops[id]
  const local=reading(id)?.local
  const overlaps=(other:string)=>{
    const o=reading(other).local
    return local&&o&&local[0]===o[0]&&local[2]>=o[1]&&o[2]>=local[1]
  }
  for(const [k,t] of entries)if(t.readings.includes(id)||t.readings.some(overlaps))results.add(k)
  if(p){
    for(const [k,t] of entries)if(t.readings.some(key=>personFor(key)===p))results.add(k)
    for(const theme of p.themes)for(const [k,t] of entries)if(t.themes?.includes(theme))results.add(k)
  }else if(stop){
    const {book,part}=stop
    if(books[book].genre==='Life')results.add('life')
    const context=normal([part.title,part.pause,part.reading.cue].join(' '))
    for(const item of index)if(item.names.some(n=>n.length>4&&(' '+context+' ').includes(' '+n+' ')))results.add(item.id)
  }
  return [...results]
}
export const lookupButton=(readingId:string)=>act('lookup','Practices &amp; Terms','under',readingId,'aria-haspopup="dialog"')
const button=(key:string)=>act('term',esc(terms[key].term),'under',key,'aria-haspopup="dialog"')
export function termsFor(p:Person) {
  const links=relatedTerms(p.id).slice(0,5)
  return `<div class="marginal terms"><div class="kicker">In the margin</div>${links.map(button).join('')}${lookupButton(p.id)}</div>`
}

const searchField=(target:string,value='')=>`<label class="search-field">${icon('search')}<input type="search" id="${target}" value="${esc(value)}" aria-label="Find a practice or term" autocomplete="off" spellcheck="false" placeholder="Try “nepsis”"></label>`
const termName=(id:string)=>esc(terms[id].term)+(headwords[id]?` <i>${esc(headwords[id])}</i>`:'')
const fullLink=(key:string)=>link('practices/'+key,termName(key))
export function practiceIndex(value=''){
  const html=termResults(value)
  return `<div class="wrap vocabulary">
    ${titlePage('A companion to the readings','Practices &amp; Terms','Begin with a word, or with the person who taught us to listen for it.')}
    ${searchField('practice-search',value)}
    <div id="practice-results" aria-live="polite">${html}</div>
    <div id="chapters" ${html?'hidden':''}>${chapters.map(({title,art,keys,lead,reading},i)=>`<section id="chapter-${i}" class="word-chapter">
      ${picture(art,true)}
      <div class="chapter-head"><span class="chapter-n">${roman(i+1)}</span><h2>${esc(title)}</h2>
        <p>${esc(lead)}</p>${link('lives/'+personFor(reading)!.id,esc(personFor(reading)!.name),'under')}
        ${link('read/'+reading,arrowTitle(extras[reading]?.title??lives[reading].title),'text-link practice-passage')}</div>
      <ul>${keys.map(k=>`<li>${fullLink(k)}</li>`).join('')}</ul></section>`).join('')}
    </div>
    <div class="closing">${link('paths','Read by question '+icon('arrow'),'under')}</div>
  </div>`
}

export function termResults(value:string,within=false){
  const matches=findTerms(value)
  if(!normal(value))return ''
  if(!matches.length)return '<p>No entry found. Try part of the word.</p>'
  return matches.map(k=>{
    const title=termName(k)
    return `<div class="word-hit">${within?act('term',title,'text-link',k):fullLink(k)}<p>${esc(terms[k].definition)}</p></div>`
  }).join('')
}
export function lookup(id:string){
  const keys=relatedTerms(id).slice(0,8)
  return `<div class="lookup">${searchField('lookup-search')}
    <div id="lookup-results" aria-live="polite"></div>
    <div id="lookup-list">${keys.length?`<h3 class="kicker">With this reading</h3><div class="word-list">${keys.map(button).join('')}</div>`:''}
    ${chapters.map(({title,keys})=>`<details><summary>${esc(title)}</summary><div class="word-list">${keys.map(button).join('')}</div></details>`).join('')}</div>
    <div class="actions">${link('practices','Open the complete guide '+icon('arrow'),'under')}</div>
  </div>`
}
function termSources(id:string){
  const t=terms[id]
  return `<details class="word-refs"><summary>Sources and editions</summary>
    <div class="kicker">For the passages</div>
    ${t.readings.map(r=>`<details><summary>${esc(readingTitle(r))}</summary>${sourceLinks(reading(r))}</details>`).join('')}
    <div class="kicker">For this entry</div>
    ${citationList(t.sources)}</details>`
}
function passages(id:string){
  return `<div class="word-passages">${terms[id].readings.map(key=>{
    const r=reading(key)
    const person=personFor(key)
    const label=person?link('lives/'+person.id,esc(person.name)):link('books/'+stops[key].book,esc(books[stops[key].book].title))
    const title=extras[key]?.title??lives[key]?.title??stops[key].part.title
    return `<div><strong>${label}</strong>${link('read/'+key,arrowTitle(title))}
      <div class="meta">${locator(r.span)}</div><div class="duration">${readingMeta(r)}${status('read/'+key)}</div></div>`
  }).join('')}</div>`
}
function explanation(id:string){
  const t=terms[id]
  return `<div class="prose definition"><p>${esc(t.definition)}</p></div>
    <div class="prose">${reflection(t.text)}</div>`
}
const related=(id:string,inDialog=false)=>`<nav class="word-links" aria-label="Related entries">
  ${inDialog?'<h3 class="kicker">Read alongside</h3>':'<h2 class="kicker">Read alongside</h2>'}
  <div class="word-list">${terms[id].related.map(k=>inDialog?button(k):link('practices/'+k,esc(terms[k].term),'under')).join('')}</div>
</nav>`
export function marginEntry(id:string){
  return `<div class="word-margin"><p class="meta">${esc(terms[id].context)}</p>
    ${explanation(id)}
    ${link('practices/'+id,'Open as a page '+icon('arrow'),'under')}
    <h3 class="kicker">The passages</h3>${passages(id)}
    ${termSources(id)}${related(id,true)}
  </div>`
}
export function practicePage(id:string){
  const t=terms[id], key='practices/'+id
  const first=t.readings.map(k=>personFor(k)?.art).find(k=>k&&art[k])
  return `<div class="wrap word-page">
    ${titlePage(link('practices','Practices &amp; Terms'),esc(t.term),esc(t.context))}
    <div class="word-spread">
      <article id="definition">${explanation(id)}${act('jump','Go to the passages '+icon('down'),'under jump-words','word-readings')}${tools(key)}${termSources(id)}${related(id)}</article>
      <aside>${first?picture(first,true):''}<h2 id="word-readings" tabindex="-1" class="kicker">The passages</h2>${passages(id)}</aside>
    </div>
    <div class="closing">${link('practices',icon('back')+' All practices and terms','under')}</div>
  </div>`
}
