import {art, books, extras, lives, nameFor, origin, pairs, reading, sources, sourceHref} from '../content/library.ts'
import type {Person, Reading, Citation} from '../content/model.ts'
import {credits, licences, originals, textualNotes} from '../content/local.ts'
import {flourish, icon} from './icons.ts'
import {reader} from './store.ts'

export const esc=(s:unknown)=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;')
// Keep the arrow with the last word, even across a short mobile line.
const withArrow=(label:string,dir:'arrow'|'external')=>label.replace(/[^ ]+$/,last=>`<span class="with-arrow">${last} ${icon(dir)}</span>`)
export const arrowTitle=(text:string)=>withArrow(esc(text).replaceAll(' ·','&nbsp;·'),'arrow')
// Keep the number with a short label, even when a title wraps.
// Keep the full locator on a bookmark or a path step. On a page that
// already names the work, only the part after that title is needed.
export function afterTitle(span:string,title:string){
  if(!title||!span.startsWith(title))return span
  const tail=span.slice(title.length)
  if(tail.startsWith(' · '))return tail.slice(3)
  if(/\d$/.test(title)&&/^[.:]\d+(?:–\d+)?$/.test(tail))
    return (tail.includes('–')?'Verses ':'Verse ')+tail.slice(1)
  return span
}
export const locator=(s:string,title='')=>esc(afterTitle(s,title))
  .replace(/(?:pp?\.\s*|§§?\s*)?\d{1,4}[a-z]?–\d{1,4}[a-z]?/g,'<span class="range">$&</span>')
  .replace(/\b(Letters?|Orations?|cols?\.|pp?\.) (?=\d|<span class="range">\d)/g,'$1&nbsp;')
  .replaceAll(' ·','&nbsp;·')
export const paras=(pp:string[])=>pp.map(p=>`<p>${esc(p)}</p>`).join('')
// Editorial links to a reading, a book, a path step or a detail in an illustration.
export const reflection=(pp:string[])=>pp.map(p=>'<p>'+editorialLine(p)+'</p>').join('')
export function editorialLine(line:string){
  return esc(line).replace(/\[([^\]]+)\]\(#\/((?:read|lives|books|practices|paths\/[a-z0-9-]+)\/[a-z0-9-]+|lives\/[a-z0-9-]+\/after)\)/g,(_,title,key)=>link(key,title,'passage-link'))
    .replace(/\[([^\]]+)\]\(#\/art\/([a-zA-Z0-9-]+)\)/g,(_,title,key)=>act('art',title,'passage-link',key,'aria-haspopup="dialog"'))
}
export const divider=`<div class="divider" aria-hidden="true">${flourish}</div>`
export const roman=(n:number)=>['','I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII','XIII','XIV','XV','XVI','XVII','XVIII','XIX','XX'][n]??String(n)
export const link=(href:string,label:string,cl='text-link')=>`<a class="${cl}" href="#/${href}">${label}</a>`
const attachments=new Set(Object.values(sources).flatMap(s=>s.pdf?[s.pdf]:[]))
export function ext(url:string,label:string,cl='text-link'){
  const [file,anchor]=url.split('#')
  let text
  if(attachments.has(file)){
    const page=anchor?.match(/^page=(\d+)$/)?.[1]
    const detail=page?' p. '+page:''
    text=label==='Download PDF'
      ? 'Download PDF'+(page&&cl!=='button'?' · file'+detail:'')+' '+icon('download')
      : label+' <span class="pdf-note">· PDF'+detail+' '+icon('download')+'<span class="sr"> download</span></span>'
  }else{
    text=(cl==='button'?label+' '+icon('external'):withArrow(label,'external'))+'<span class="sr"> (opens in a new tab)</span>'
  }
  return `<a href="${esc(url)}" class="${cl}" target="_blank" rel="noopener noreferrer">${text}</a>`
}
export const act=(action:string,label:string,cl='text-link',key='',attrs='')=>`<button type="button" class="${cl}" data-action="${action}" data-key="${esc(key)}" ${attrs}>${label}</button>`
export const smallAction=(action:string,label:string,symbol:string,key='')=>act(action,icon(symbol),'icon-button',key,`aria-label="${esc(label)}" title="${esc(label)}"`)
export function save(key:string){
  const saved=reader.order.includes(key)
  return act('save',icon(saved?'saved':'save')+(saved?'Saved':'Save'),'tool',key,`aria-pressed="${saved}" aria-label="${saved?'Saved · Remove from shelf':'Save to shelf'} · ${esc(nameFor(key)||key)}"${saved?' title="Remove from shelf"':''}`)
}
// The shelf retains the reference selected in the bibliography. Never
// interpret an imported identifier as an address or as a different work.
export function selectedReference(id:string,preferred?:string){
  const entries=books[id].editions
  return entries.find(([key])=>key===preferred)??entries[0]
}
export function saveEdition(book:string,source:string){
  const key='books/'+book
  const saved=reader.order.includes(key)&&selectedReference(book,reader.items[key]?.edition)[0]===source
  const label=saved?'On my shelf · Remove book from shelf':'Save with this reference'
  return act('edition',icon(saved?'saved':'save')+(saved?'On my shelf':'Save with this reference'),'tool',key,
    `data-edition="${esc(source)}" aria-pressed="${saved}" aria-label="${label} · ${esc(sources[source].title)} · ${esc(sources[source].by)}"${saved?' title="Remove book from shelf"':''}`)
}
export function note(key:string){
  const label=key.startsWith('paths/')?(reader.items[key]?.note?'My path note':'Path note'):(reader.items[key]?.note?'My note':'Note')
  return act('note',icon('note')+label,'tool',key,`aria-label="${label} · ${esc(nameFor(key)||key)}"`)
}
export function statusText(key:string){
  const read=reader.items[key]?.read
  return read===undefined?'':read?'Completed':'Started'
}
export function status(key:string){
  return `<span class="private reading-status" data-status="${esc(key)}">${statusText(key)}</span>`
}
export function mark(key:string){
  const done=!!reader.items[key]?.read
  const book=key.startsWith('books/')
  const label=book?(done?'Whole book completed':'Mark whole book as completed'):(done?'Completed':'Mark as completed')
  const undo=done?' · Move back to Started':''
  return act('mark',(done?icon('check'):'')+label,'outline',key,
    `aria-pressed="${done}" aria-label="${label}${undo} · ${esc(nameFor(key)||key)}"${done?' title="Move back to Started"':''}`)
}
export const tools=(key:string,withRead=false)=>`<div class="actions">${withRead?mark(key):''}${save(key)}${note(key)}${smallAction('copy','Copy link','copy',key)}</div>`
export function titlePage(kicker:string,title:string,description='',extras=''){
  return `<header class="page-title"><div class="kicker">${kicker}</div><h1>${title}</h1>${description?`<p>${description}</p>`:''}${extras}</header>`
}
export function artCredit(id:string) {
  const a=art[id]
  return `<p><i>${esc(a.title)}</i><br>${esc(a.maker)}, ${esc(a.date)}.<br>${esc(a.collection)}</p><p>${a.licenceUrl?ext(a.licenceUrl,a.licence):esc(a.licence)} · ${ext(a.url,'Collection record')}<br>Checked ${date(a.checked)}</p>`
}
export function picture(id:string,small=false,printCredit=false){
  const a=art[id]
  if(!a) return ''
  const [width,height]=a.size
  const imprint=printCredit?`<span class="print-only"><i>${esc(a.title)}</i> · ${esc(a.maker)}, ${esc(a.date)}<br>${esc(a.collection)} · ${a.licenceUrl?ext(a.licenceUrl,esc(a.licence)):esc(a.licence)} · ${ext(a.url,'Source')}</span>`:''
  return `<figure class="${small?'mini':width>height?'plate landscape':'plate'}" style="--ratio:${width/height};--native:${width+16}px"><button class="frame" data-action="art" data-key="${id}" aria-label="View artwork and credit · ${esc(a.title)}"><img ${small?'loading="lazy"':'fetchpriority="high"'} width="${width}" height="${height}" src="./art/${a.file}" alt="${esc(a.alt)}">${small?'':`<span>${icon('expand')}</span>`}</button>${small?'':`<figcaption>${act('art',`<i>${esc(a.title)}</i><span>${esc(a.maker)}, ${a.date}</span>`,'caption',id)}${imprint}</figcaption>`}</figure>`
}
export function date(d:string){
  return new Date(d+'T12:00:00Z').toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'})
}
export function refEntry([id,where,loc]:Citation,anchor?:string,also:Citation[]=[],book=''){
  const s=sources[id]
  const page=(anchor??loc)?.match(/^page=\d+$/)?.[0]
  return `<div class="reference"><h3>${ext(sourceHref(id,anchor??loc),esc(s.title).replaceAll(' ·','&nbsp;·'))}</h3>
    <span class="label">${esc(s.by)}</span><p>${esc(s.edition)}</p>
    ${where?`<p class="why">${esc(where)}</p>`:''}
    ${also.map(([,label,at])=>at?`<p>${ext(sourceHref(id,at),esc(label),'under')}</p>`:`<p class="why">${esc(label)}</p>`).join('')}
    ${s.pdf&&s.pdf!==s.url?'<p>'+ext(s.pdf+(page?'#'+page:''),'Download PDF','under')+'</p>':''}
    <small>${s.access} · ${s.language} · ${origin(id)} · Checked ${date(s.checked)}</small>${book?saveEdition(book,id):''}</div>`
}
// Many passages in one edition still give us only one witness.
// Preserve every locator and keep the order in which the sources first occur.
export function citationList(refs:Iterable<Citation>){
  const groups=new Map<string,Citation[]>()
  for(const ref of refs){
    const id=ref[0], group=groups.get(id)
    if(group)group.push(ref)
    else groups.set(id,[ref])
  }
  return [...groups].map(([id,entries])=>entries.length===1?refEntry(entries[0]):refEntry([id,''],undefined,entries)).join('')
}
export function licenceLink(key:string){
  return licences[key]?ext(licences[key],originals[key]?.[0]==='grc'?'Greek text licence':'Licence','under'):''
}

export function sourceLinks(r:Reading) {
  const key=r.local?.[0]
  const local=key?`<div class="reference"><h3>Reading copy</h3><p>${esc(credits[key])} ${licenceLink(key)}</p></div>`:''
  const witnesses=new Map<string,Citation>()
  for(const ref of r.references??[])witnesses.set(JSON.stringify(ref),ref)
  if(r.local){
    const [file,from,to]=r.local
    for(let n=from;n<=to;n++)for(const citation of textualNotes[file]?.[n]?.[2]??[])witnesses.set(JSON.stringify(citation),citation)
  }
  const further=witnesses.size?'<h3 class="kicker">For comparison</h3>'+citationList(witnesses.values()):''
  return refEntry([r.source,afterTitle(r.span,sources[r.source].title)+'. '+r.cue],r.anchor)+(r.second?refEntry([r.second.source,r.second.span+'. '+r.second.cue],r.second.anchor):'')+local+further
}
export function recognition(p:Person){
  const groups=new Map<string,string[]>()
  for(const [church,source,detail,anchor] of p.recognition){
    if(!groups.has(church))groups.set(church,[])
    groups.get(church)!.push(ext(sourceHref(source,anchor),esc(detail).replaceAll(' ·','&nbsp;·').replace(/(pp?\.|§§?) (\d)/g,'$1&nbsp;$2')))
  }
  return Array.from(groups,([church,links])=>`<div class="entry-meta"><span>${esc(church)}</span>${links.join('')}</div>`).join('')
}
export function evidence(p:Person){
  const refs=[...p.evidence]
  for(const [,src,detail,anchor] of p.recognition) if(!refs.some(([ref,,at])=>ref===src&&(!anchor||anchor===at)))refs.push([src,detail,anchor])
  return `<h3 class="kicker">Evidence for this life</h3>${citationList(refs)}<h3 class="kicker">Related books</h3>${p.books.map(k=>bookLine(k)).join('')}${p.art?`<h3 class="kicker">Illustration</h3>${artCredit(p.art)}`:''}`
}
export function bookLine(id:string,reason?:string) {
  const b=books[id]
  return `<article class="book-line"><h3>${link('books/'+id,arrowTitle(b.title))}</h3><div class="meta">${esc(b.by)} · ${b.genre}</div><p>${editorialLine(reason||b.note)}</p></article>`
}
export const passageAccess=(r:Pick<Reading,'source'>)=>sources[r.source].access==='Preview'?'Free excerpt':sources[r.source].access
export function goSource(r:Reading|NonNullable<Reading['second']>,label?:string,cl='button'){
  const s=sources[r.source]
  const action=r.action?esc(r.action):['Free','Preview'].includes(s.access)?'Open passage':'View edition'
  return ext(sourceHref(r.source,r.anchor),s.pdf===s.url?'Download PDF':label??action,cl)
}
export function pairFor(id:string){return pairs.find(x=>x.people.includes(id))}
export function readLine(id:string,reason:string,label?:string){
  const r=reading(id)
  return `<div class="line-item"><div class="meta">${r.minutes} min · ${passageAccess(r)} · ${locator(r.span)}</div><h3>${link('read/'+id,arrowTitle(label||nameFor('read/'+id)||id))}</h3>${reason?`<p>${editorialLine(reason)}</p>`:''}</div>`
}
export function passageList(ids:string[],heading:string|Person,limit=4) {
  if(!ids.length)return ''
  const onLife=typeof heading==='string'
  const label=onLife?heading:heading.name
  const formatTitle=onLife?esc:arrowTitle
  const local=ids.every(id=>reading(id).local)
  const rows=ids.map(id=>{
    const r=reading(id)
    const num=r.source==='sayingsOriginal'?r.span.match(/\d+(?:–\d+)?/)?.[0]:undefined
    const where=num?`<span class="saying-n">${num}</span>`:''
    const title=formatTitle((extras[id]??lives[id]).title)
    return `<div class="passage-row">${link('read/'+id,where+'<span>'+title+'</span>')}
      <div class="duration">${local?r.minutes+' min':readingMeta(r)}${status('read/'+id)}</div>
    </div>`
  })
  const extra=rows.length-limit
  return `<nav class="more-passages" aria-label="${esc(label)}">
    <div class="passage-heading"><div><div class="kicker">${esc(label)}</div>${onLife?'':lifeDates(heading)}</div>${local?'<small>Free to read here</small>':''}</div>
    ${rows.slice(0,limit).join('')}
    ${extra>0?`<details><summary>${extra} more ${extra===1?'passage':'passages'}</summary>${rows.slice(limit).join('')}</details>`:''}
  </nav>`
}
export function personLink(id:string,copy?:string) {
  return link('lives/'+id,arrowTitle(copy||lives[id].name))
}
export function lifeDates(p:Person) {
  const dates=esc(p.dates).replaceAll(' ·','&nbsp;·').replace(/\b([cd])\. /g,'$1.&nbsp;')
  return `<span class="life-dates">${dates}</span>`
}
export function pairLink(id:string){
  const pair=pairFor(id)
  return pair ? link('together/'+pair.id,icon('book')+' Read together','outline'):''
}
export function readingMeta(r:Reading) {
  const s=sources[r.source]
  return `<span><span>${r.minutes} min</span><span>${r.local?(s.language==='English'?'Free in this edition':'Free English translation'):passageAccess(r)}</span>${r.local||s.language==='English'?'':'<span>'+esc(s.language)+'</span>'}</span>`
}
