import {books, lives, nameFor, reading, sources, stops, visitFor} from '../content/library.ts'
import {act, arrowTitle, esc, lifeDates, link, note, save, selectedReference, smallAction, statusText} from './shared.ts'
import {mergeBackups, type Reader} from './state.ts'
import {parseShelf, reader, storageIssue, write} from './store.ts'
import {normal} from './find.ts'
import {icon} from './icons.ts'
import {readingDetails,readingProgress} from './tracker.ts'

const headings:Record<string,string>={read:'Passage',books:'Book',together:'Pair',lives:'Life',paths:'Path',practices:'Practice'}
const titleFor=(key:string)=>nameFor(key)||key
function row(key:string,section:'saved'|'notes',index?:number){
  const [type,id]=key.split('/'),it=reader.items[key]??{},name=nameFor(key)
  const inNotes=section==='notes'
  const book=name&&type==='books'?books[id]:undefined
  const person=name&&type==='lives'?lives[id]:undefined
  const r=type==='read'?reading(id):person?.reading
  const pub=book?selectedReference(id,it.edition)[0]:r?.source
  const s=pub?sources[pub]:undefined
  const earlier=index!==undefined&&index>0?smallAction('up','Move up · '+titleFor(key),'up',key):''
  const later=index!==undefined&&index<reader.order.length-1?smallAction('down','Move down · '+titleFor(key),'down',key):''
  const local=!!r?.local
  const publication=s?`<div class="meta">${esc(s.by)} · ${esc(s.title)}${r?' · '+esc(r.span):''} · ${local?'Read here':s.access==='Uncertain'?'Access uncertain':s.access}</div>`:''
  return `<article class="shelf-row">
    <div class="private reorder">${earlier}${later}</div>
    <div><div class="kicker">${headings[type]}${!name?' · Outside this edition':''}</div>
    <h3>${name?link(key,arrowTitle(name)):esc(key)}</h3>
    ${person?lifeDates(person):''}${inNotes?'':publication}
    ${!inNotes&&book&&s?`<details id="on-shelf-${id}" class="shelf-imprint"><summary>Edition details</summary><p class="meta">${esc(s.edition)}</p>${link(key+'/editions','See the references '+icon('arrow'),'under')}</details>`:''}
    ${inNotes&&it.marker?`<p class="private shelf-place">${icon('save')}<span><span class="sr">Bookmark · </span>${esc(it.marker)}</span></p>`:''}
    ${inNotes&&it.note?`<p class="personal private">${esc(it.note)}</p>`:''}
    <div class="private actions">${note(key)}${book?act('marker','Paper bookmark','tool',key):''}${name||!inNotes?save(key):''}</div></div></article>`
}
function allEntries(){
  const keys=Object.keys(reader.items)
  const notes=keys.filter(k=>reader.items[k].note||reader.items[k].marker)
  const tracked=keys.filter(k=>reader.items[k].read!==undefined).sort((a,b)=>{
    const left=reader.items[a],right=reader.items[b]
    return Number(left.read)-Number(right.read)||(right.updated??0)-(left.updated??0)
  })
  return {saved:reader.order,notes,tracked}
}

function trackerEntry(key:string){
  const {via,updated}=reader.items[key]
  const visit=via?visitFor(via):undefined
  // A path in a backup may have changed since it was saved.
  const step=visit&&'read/'+visit.step.read===key?visit:undefined
  const name=nameFor(key), title=name||key
  const [type,id]=key.split('/')
  const part=name&&type==='read'?stops[id]:undefined
  const context=part?'Sitting '+(part.index+1):type==='books'?'Whole book':headings[type]
  return {title,context,path:step?.route.title??'',target:name?step?.step.key??key:'',updated}
}
function trackedRow(key:string){
  const {title,context,path,target}=trackerEntry(key)
  const label=reader.items[key].read?'Move to Started':'Mark as completed'
  return `<li>
    <div><div class="meta">${context}${path?' · '+esc(path):''}${target?'':' · Outside this edition'}</div>
      ${target?link(target,arrowTitle(title)):esc(key)}</div>
    <div class="tracker-status"><span>${statusText(key)}</span>
      ${act('mark',label,'under',key,`aria-label="${label} · ${esc(title)}"`)}</div>
    ${smallAction('untrack','Remove from Reading Tracker · '+title,'close',key)}
  </li>`
}
export const progressHelp={
  title:'How reading progress is counted',
  body:`<p>Each passage counts once, even if you read it on several paths. A book with a reading order counts by sitting. Marking the whole book complete covers all its sittings. Other books count once each.</p>
    <p>Only completed readings count. The total changes as the library grows.</p>`
}
export const privacyHelp={
  title:'Privacy & backups',
  body:`<p>Your shelf is stored in this browser. Anyone with access to this browser profile can read your notes and see your progress. Clearing site data can erase your shelf.</p>
    <p><i>Export shelf</i> saves a complete backup, including notes, bookmarks, reading positions and settings. Keep the plain-text file private. Use <i>Import backup</i> to review it and choose whether to merge it with your shelf or replace it.</p>
    <p>The <i>CSV</i> and <i>PDF</i> exports in Reading Tracker include all started and completed readings, even during a search. Both leave out notes, bookmarks and reading positions. The PDF includes links back to this reader.</p>`
}
function infoButton(action:string,title:string){
  return act(action,icon('info'),'shelf-info','',`aria-haspopup="dialog" aria-label="${esc(title)}" title="${esc(title)}"`)
}
function tracker(keys:string[],filtered:boolean){
  const {completed,total,label}=readingProgress(reader.items)
  return `<div class="reading-progress">
    <div><label for="library-progress">Overall reading progress</label><span>${esc(label)}</span></div>
    <progress id="library-progress" value="${completed}" max="${total}">${esc(label)}</progress>
    <div class="progress-details">
      <div class="progress-count">${completed.toLocaleString('en-GB')} of ${total.toLocaleString('en-GB')} readings completed
        ${infoButton('progress-info',progressHelp.title)}
      </div>
      <div class="tracker-export" role="group" aria-label="Export tracker">
        <span>${icon('download')} Export</span>
        ${act('export-tracker','CSV','under','','aria-label="CSV export of Reading Tracker"')}
        ${act('export-pdf','PDF','under','','aria-label="PDF export of Reading Tracker"')}
      </div>
    </div>
  </div>
  <p class="meta">Opening a passage marks it Started. Mark it as completed here or at the end of the reading.</p>
  ${keys.length?'<ul>'+keys.map(trackedRow).join('')+'</ul>':filtered?'<p class="meta">No matching readings in the tracker.</p>':link('paths/first-evenings','Begin with the first evenings '+icon('arrow'),'under')}`
}
function savedTitles(keys:string[],filtered:boolean){
  if(!reader.order.length)return '<p class="meta">Choose Save beside a life, book or passage to keep it here.</p>'
  return `<div class="saved-intro">
    <p class="meta">${filtered?'Clear the search to reorder titles. Printing uses your full list.':'Arrange your titles in reading order. Notes, bookmarks and progress stay out of print.'}</p>
    ${act('print',icon('print')+' Print list','under')}
  </div>
  ${keys.length?keys.map((k,i)=>row(k,'saved',filtered?undefined:i)).join(''):'<p class="meta">No matching saved titles.</p>'}`
}
function notesAndBookmarks(keys:string[],filtered:boolean){
  if(!keys.length)return filtered?'<p class="meta">No matching notes or bookmarks.</p>':
    '<p class="meta">Choose Note beside a reading or Paper bookmark on a book. You can keep either here without saving the title.</p>'
  return keys.map(k=>row(k,'notes')).join('')
}
export function shelfContents(query='',view='',entries=allEntries()){
  const text=normal(query)
  const include=(key:string)=>{
    if(!text)return true
    const entry=reader.items[key]
    const all=normal([titleFor(key),entry?.note,entry?.marker,statusText(key)].join(' '))
    return text.split(' ').every(w=>all.includes(w))
  }
  const sections=[
    {id:'',title:'Reading Tracker',keys:entries.tracked.filter(include),render:tracker},
    {id:'saved',title:'Saved Titles',keys:entries.saved.filter(include),render:savedTitles},
    {id:'notes',title:'Notes & Bookmarks',keys:entries.notes.filter(include),render:notesAndBookmarks}
  ]
  const active=sections.find(s=>s.id===view)??sections[0]
  return `<nav class="shelf-tabs private" aria-label="Shelf sections">
    ${sections.map(s=>`<a href="#/shelf${s.id?'/'+s.id:''}"${s===active?' aria-current="page"':''}>${esc(s.title)} <span>${s.keys.length.toLocaleString('en-GB')}</span></a>`).join('')}
  </nav>
  <section class="shelf-section ${active.id||'tracker'}${active.id==='saved'?'':' private'}" aria-labelledby="shelf-section-title">
    <h2 class="sr" id="shelf-section-title">${esc(active.title)}</h2>
    ${active.render(active.keys,!!text)}
  </section>`
}
export function shelf(query='',view=''){
  const entries=allEntries()
  const searchable=new Set([...entries.saved,...entries.notes,...entries.tracked]).size>2||query
  return `<div class="narrow shelf">
    <header class="shelf-head">
      <h1>My Shelf</h1>
      <div class="private actions">
        ${act('export','Export shelf','under')}
        ${act('import','Import backup','under','','aria-haspopup="dialog"')}
        ${act('reset','Reset all data','under','','aria-haspopup="dialog"')}
        ${infoButton('shelf-privacy',privacyHelp.title)}
      </div>
    </header>
    ${searchable?`<label class="private search-field">${icon('search')}<input type="search" id="shelf-search" value="${esc(query)}" autocomplete="off" spellcheck="false" aria-label="Search this shelf" placeholder="Readings, titles, notes and bookmarks…"></label>`:''}
    <div id="shelf-contents" data-view="${esc(view)}">${shelfContents(query,view,entries)}</div>
  </div>`
}

export function resetPanel(){
  return `<p>This will permanently clear your saved titles, notes, bookmarks, reading positions and all Started and Completed readings in this browser. Reading settings will return to their defaults.</p>
    <p>To keep a copy, ${act('export','export your shelf','under')} before resetting.</p>
    <p class="meta" role="alert" id="reset-error"></p>
    <div class="actions">${act('close','Cancel','outline','','autofocus')}${act('confirm-reset','Reset all data','button')}</div>`
}

function download(body:BlobPart,type:string,filename:string){
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob([body],{type}))
  a.download=filename
  a.click()
  setTimeout(()=>URL.revokeObjectURL(a.href),2000)
}
const today=()=>new Date().toISOString().slice(0,10)
export function exportShelf(){
  download(JSON.stringify(reader),'application/json','company-of-saints-'+today()+'.json')
}

export function trackerCsv(base:string){
  const rows=[['Title','Reading','Path','Status','Last activity (UTC)','Link']]
  for(const key of allEntries().tracked){
    const {title,context,path,target,updated}=trackerEntry(key)
    const date=updated?new Date(updated).toJSON()??'':''
    rows.push([title,context,path,statusText(key),date,target?base+'#/'+target:''])
  }
  // Keep non-English names intact in spreadsheet applications.
  const cell=(text:string)=>'"'+text.replaceAll('"','""')+'"'
  return '\uFEFF'+rows.map(row=>row.map(cell).join(',')).join('\r\n')+'\r\n'
}
export function exportTracker(){
  download(trackerCsv(location.origin+location.pathname),'text/csv;charset=utf-8','reading-tracker-'+today()+'.csv')
}

// Snapshot only public descriptions, reading status and links for PDF layout.
export function trackerReport(){
  const entries=allEntries().tracked.map(key=>{
    const {title,context,path,target}=trackerEntry(key)
    // The last visit supplies the link. The reading itself identifies the saint.
    return {title,context,path,target,status:statusText(key),...readingDetails(target?key:'')}
  })
  return {entries,progress:readingProgress(reader.items)}
}
export async function exportTrackerPdf(){
  const report=trackerReport()
  const {trackerPdf}=await import('./tracker-pdf.ts')
  const body=await trackerPdf(report,location.origin+location.pathname)
  download(body,'application/pdf','reading-tracker-'+today()+'.pdf')
}

let imported:Reader|undefined
let attempt=0
export function forgetPreview(){
  attempt++
  imported=undefined
}
export function importPanel(){
  forgetPreview()
  return `<p>Choose a shelf export to review. Nothing changes until you confirm.</p>
    <label>Backup file <input type="file" id="file" accept=".json,application/json"></label>
    <div id="preview" aria-live="polite"></div>`
}
function tally(r:Reader){
  const items=Object.values(r.items)
  const noun=(n:number,text:string)=>n+' '+text+(n===1?'':'s')
  return [r.order.length+' saved',noun(items.filter(x=>x.note).length,'note'),noun(items.filter(x=>x.marker).length,'bookmark'),items.filter(x=>x.read===false).length+' started',items.filter(x=>x.read).length+' completed'].join(' · ')
}
function describe(v:Reader){
  const entries=Object.keys(v.items)
  const keys=[...new Set([...v.order,...entries])]
  const conflict=entries.filter(k=>reader.items[k]&&(['note','marker'] as const).some(field=>{
    const a=reader.items[k][field],b=v.items[k][field]
    return a&&b&&a!==b
  }))
  const unknown=keys.filter(k=>!nameFor(k))
  const changed=entries.some(k=>{
    const chosen=v.items[k].edition
    return chosen&&nameFor(k)&&chosen!==selectedReference(k.split('/')[1],chosen)[0]
  })
  let merge=''
  try{
    const combined=mergeBackups(reader,v)
    merge=`<p>Merge keeps completed readings and both versions of different notes and bookmarks. This browser’s places, chosen references, settings and reading order take precedence. New titles follow the saved ones.</p>
      <p class="meta">After merging · ${tally(combined)}</p>${act('merge','Merge with this shelf','button')}`
  }catch{
    merge='<p>The two copies would exceed the storage limit or make an individual note or bookmark too long. Both copies remain separate.</p>'
  }
  const list=(rows:string[])=>'<ul>'+rows.map(key=>'<li>'+esc(titleFor(key))+'</li>').join('')+'</ul>'
  return `<h3>Backup preview</h3>
    <p class="meta">${tally(v)}</p>${list(keys.slice(0,10))}
    ${keys.length>10?'<p class="meta">Plus '+(keys.length-10)+' further entries.</p>':''}
    ${changed?'<p>One or more chosen editions are no longer listed. Those books will show their first current reference.</p>':''}
    ${unknown.length?'<p>Entries outside this edition will be kept ('+unknown.length+').</p>':''}
    ${conflict.length?`<details><summary>Different notes or bookmarks · ${conflict.length}</summary>${list(conflict)}</details>`:''}
    ${merge}
    <details><summary>Replace this shelf instead</summary>
      <p class="meta">Here now · ${tally(reader)}</p>
      <p>Replacing discards all current notes, bookmarks, reading progress, places and settings. Keep an export first if you want to recover them.</p>
      <div class="actions">${act('export','Export current shelf','under')}${act('replace','Replace everything with this backup','outline')}</div>
    </details>`
}
export async function preview(file?:File){
  forgetPreview()
  const id=attempt
  const el=document.getElementById('preview')!
  el.textContent=file?'Reading backup…':''
  if(!file)return
  try{
    if(file.size>20_000_000)throw new Error('File too large')
    const json=await file.text()
    if(id!==attempt||!el.isConnected)return
    const v=parseShelf(json)
    el.innerHTML=describe(v)
    imported=v
  }catch{
    if(id===attempt)el.textContent='This file could not be read as a shelf backup. Your shelf has not changed.'
  }
}
export function restore(replace:boolean){
  if(!imported)return false
  try{
    const candidate=replace?imported:mergeBackups(reader,imported)
    if(write(candidate)){forgetPreview();return true}
  }catch{ /* Preserve both original copies. */ }
  document.getElementById('preview')!.textContent=(storageIssue||'This copy is too large to save.')+' Your original shelf is unchanged.'
  forgetPreview()
  return false
}
