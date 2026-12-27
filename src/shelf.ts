import {books, lives, nameFor, reading, sources} from '../content/library.ts'
import {act, arrowTitle, esc, link, note, save, selectedReference, smallAction} from './shared.ts'
import {mergeBackups, parseBackup, type Reader} from './state.ts'
import {reader, storageIssue, write} from './store.ts'
import {normal} from './find.ts'
import {icon} from './icons.ts'

const headings:Record<string,string>={read:'Passage',books:'Book',together:'Pair',lives:'Life',paths:'Path',practices:'Practice'}
const titleFor=(key:string)=>nameFor(key)||key
function row(key:string,i:number,filtered:boolean){
  const [type,id]=key.split('/'),it=reader.items[key]??{},name=nameFor(key)
  const book=name&&type==='books'?books[id]:undefined
  const r=type==='read'?reading(id):type==='lives'?lives[id]?.reading:undefined
  const pub=book?selectedReference(id,it.edition)[0]:r?.source
  const s=pub?sources[pub]:undefined
  const earlier=smallAction('up','Move up · '+titleFor(key),'up',key)
  const later=smallAction('down','Move down · '+titleFor(key),'down',key)
  const local=!!r?.local
  const publication=s?`<div class="meta">${esc(s.by)} · ${esc(s.title)}${r?' · '+esc(r.span):''} · ${local?'Read here':s.access==='Uncertain'?'Access uncertain':s.access}</div>`:''
  return `<article class="shelf-row">
    <div class="private reorder">${i>0&&!filtered?earlier:''}${i>=0&&i<reader.order.length-1&&!filtered?later:''}</div>
    <div><div class="kicker">${headings[type]}${it.read?' · Read':''}${!name?' · Outside this edition':''}</div>
    <h2>${name?link(key,arrowTitle(name)):esc(key)}</h2>
    ${publication}
    ${book&&s?`<details id="on-shelf-${id}" class="shelf-imprint"><summary>Edition details</summary><p class="meta">${esc(s.edition)}</p>${link(key+'/editions','See the references '+icon('arrow'),'under')}</details>`:''}
    ${it.marker?`<p class="private shelf-place">${icon('save')}<span><span class="sr">Bookmark · </span>${esc(it.marker)}</span></p>`:''}
    ${it.note?`<p class="personal private">${esc(it.note)}</p>`:''}
    <div class="private actions">${note(key)}${book?act('marker','Paper bookmark','tool',key):''}${name||i>=0?save(key):''}</div></div></article>`
}
function allEntries(){
  const saved=new Set(reader.order)
  const others=Object.keys(reader.items).filter(k=>{
    const it=reader.items[k]
    return !saved.has(k)&&(it.note||it.read||it.marker)
  })
  return {saved,others}
}
export function shelfContents(query=''){
  const {saved,others}=allEntries()
  const text=normal(query)
  const include=(key:string)=>{
    if(!text)return true
    const entry=reader.items[key]
    const all=normal([titleFor(key),entry?.note,entry?.marker].join(' '))
    return text.split(' ').every(w=>all.includes(w))
  }
  const chosen=[...saved].filter(include)
  const extra=others.filter(include)
  if(!chosen.length&&!extra.length&&text)return '<p class="empty">No matching titles, bookmarks or notes on this shelf.</p>'
  const list=chosen.map((k,i)=>row(k,i,!!text)).join('')
  const loose=extra.filter(k=>reader.items[k].note||reader.items[k].marker)
  const read=extra.filter(k=>!reader.items[k].note&&!reader.items[k].marker)
  const more=(keys:string[])=>keys.map(k=>row(k,-1,!!text)).join('')
  return `${text?'<p class="meta">Clear the search to reorder saved items. Printing uses your entire reading list.</p>':''}
    ${list||(!text&&!extra.length?`<p class="empty">Nothing saved yet. ${link('paths/first-evenings','Begin with the first evenings '+icon('arrow'),'under')}</p>`:'')}
    ${loose.length?`<section class="private shelf-more"><h2>Other notes &amp; bookmarks</h2>${more(loose)}</section>`:''}
    ${read.length?`<details id="shelf-read" class="private shelf-more" ${text?'open':''}><summary>Other passages &amp; books read</summary>${more(read)}</details>`:''}`
}
export function shelf(query=''){
  const {saved,others}=allEntries()
  const searchable=saved.size+others.length>2||query
  return `<div class="narrow shelf">
    <header class="shelf-head">
      <h1>My shelf</h1>
      <div class="private actions">${saved.size?act('print',icon('print')+' Print list','outline'):''}
        ${act('export','Export shelf','under')}${act('import','Import backup','under')}</div>
    </header>
    <p class="private meta">${saved.size?'Put saved items in your reading order. Printing omits notes and bookmarks.':'Use Save beside a life, book or passage to keep it here. Your notes appear here too, even on passages you haven’t saved.'}</p>
    <details id="shelf-privacy" class="private shelf-privacy"><summary>Privacy &amp; backups</summary>
      <p>Notes and places live in this browser. Anyone who uses it may read them. Clearing site data can erase them.</p>
      <p>Export creates a plain-text copy of the entire shelf, including notes, bookmarks, settings and places in books. Keep the file somewhere private. You can import a copy on another browser or combine it with a shelf you already have.</p>
    </details>
    ${searchable?`<label class="private search-field">${icon('search')}<input type="search" id="shelf-search" value="${esc(query)}" autocomplete="off" spellcheck="false" aria-label="Search this shelf" placeholder="Titles, notes and bookmarks…"></label>`:''}
    <div id="shelf-contents">${shelfContents(query)}</div>
  </div>`
}

export function exportShelf(){
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob([JSON.stringify(reader)],{type:'application/json'}))
  a.download='company-of-saints-'+new Date().toISOString().slice(0,10)+'.json'
  a.click()
  setTimeout(()=>URL.revokeObjectURL(a.href),2000)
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
  return [r.order.length+' saved',noun(items.filter(x=>x.note).length,'note'),noun(items.filter(x=>x.marker).length,'bookmark'),items.filter(x=>x.read).length+' read'].join(' · ')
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
    merge=`<p>Merge keeps both versions of different notes and bookmarks. This browser’s places, chosen references, settings and reading order take precedence. New titles follow the saved ones.</p>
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
      <p>Replacing discards all current notes, bookmarks, reading places and settings. Keep an export first if you want to recover them.</p>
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
    const v=parseBackup(json)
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
