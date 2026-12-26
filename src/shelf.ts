import {books, lives, nameFor, reading, sources} from '../content/library.ts'
import {act, arrowTitle, esc, link, note, save, smallAction, titlePage} from './shared.ts'
import {mergeBackups, parseBackup, type Reader} from './state.ts'
import {privacy, reader, write} from './store.ts'
import {icon} from './icons.ts'

export function shelf(){
  const keys=reader.order
  const other=Object.keys(reader.items).filter(k=>{
    const it=reader.items[k]
    return !keys.includes(k)&&(it.note||it.read||it.marker)
  })
  function row(key:string,i:number){
    const [type,id]=key.split('/'),it=reader.items[key]??{},name=nameFor(key)
    const book=type==='books'?books[id]:undefined
    const r=type==='read'?reading(id):type==='lives'?lives[id]?.reading:undefined
    const pub=book?.editions[0]?.[0]||r?.source
    const s=pub?sources[pub]:undefined
    return `<article class="shelf-row"><div class="private reorder">${i>0?smallAction('up','Move up · '+name,'up',key):''}${i>=0&&i<keys.length-1?smallAction('down','Move down · '+name,'down',key):''}</div>
      <div><div class="kicker">${({read:'Passage',books:'Book',together:'Pair',lives:'Life',paths:'Path',practices:'Practice'} as Record<string,string>)[type]}${it.read?' · Read':''}</div>
      <h2>${name?link(key,arrowTitle(name)):esc(key)}</h2>
      ${s?`<div class="meta">${esc(s.by)} · ${esc(s.title)} · ${esc(r?.span||book?.scope)} · ${s.access}</div><div class="print-only">${esc(s.edition)} · ${esc(s.url)}</div>`:''}
      ${it.marker?`<p class="private">Bookmark · ${esc(it.marker)}</p>`:''}
      ${it.note?`<p class="personal private">${esc(it.note)}</p>`:''}
      <div class="private actions">${note(key)}${book?act('marker','Paper bookmark','tool',key):''}${name?save(key):''}</div></div></article>`
  }
  return `<div class="narrow shelf">${titlePage('Your private library','My shelf','Save a passage, a life or a book. Put them in the order you would like to read.')}
    <div class="private actions">${keys.length?act('print',icon('print')+' Print list','outline'):''}${act('export','Export shelf','under')}${act('import','Import backup','under')}</div>
    <p class="private meta">${privacy} Print includes only saved titles and publication details.</p>
    ${keys.length?keys.map(row).join(''):`<p class="empty">Your shelf is empty. ${link('books','Look through the books '+icon('arrow'))}</p>`}
    ${other.length?`<section class="private"><h2>Other notes &amp; reading</h2>${other.map(k=>row(k,-1)).join('')}</section>`:''}</div>`
}
let imported: Reader|undefined
export function exportShelf(){
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob([JSON.stringify(reader,null,2)],{type:'application/json'}))
  a.download='company-of-saints-'+new Date().toISOString().slice(0,10)+'.json'
  a.click()
  setTimeout(()=>URL.revokeObjectURL(a.href),2000)
}
export function importPanel(){
  imported=undefined
  return `<p>Choose a shelf export to review. Nothing changes until you confirm.</p>
    <label>Backup file <input type="file" id="file" accept=".json,application/json"></label><div id="preview" aria-live="polite"></div>`
}
export async function preview(file:File) {
  const el=document.getElementById('preview')!
  imported=undefined
  try{
    if(file.size>20_000_000)throw new Error('File too large')
    const v=parseBackup(await file.text())
    const items=Object.entries(v.items)
    const notes=items.filter(([,it])=>it.note)
    const conflict=notes.filter(([k,it])=>reader.items[k]?.note&&reader.items[k]?.note!==it.note)
    const unknown=new Set([...v.order,...Object.keys(v.items)].filter(k=>!nameFor(k)))
    imported=v
    el.innerHTML=`<h3>Backup preview</h3><p>${v.order.length} saved · ${notes.length} notes · ${items.filter(([,it])=>it.marker).length} bookmarks · ${items.filter(([,it])=>it.read).length} read</p>
      <ul>${[...new Set([...v.order,...items.map(([key])=>key)])].slice(0,10).map(key=>`<li>${esc(nameFor(key)??key)}</li>`).join('')}</ul>
      <p>${conflict.length} differing notes. Merge keeps both versions and retains this browser’s places and settings. ${unknown.size?unknown.size+' unknown entries will be preserved.':''}</p>
      ${act('merge','Merge with this shelf','button')}
      <details><summary>Replace this shelf instead</summary><p>This discards all current notes, bookmarks and settings. Export them first if you want to keep them.</p>
      ${act('replace','Replace everything with this backup','outline')}</details>`
  }catch(err){
    el.textContent='Could not read this backup. Your shelf has not changed. '+(err instanceof Error?err.message:'')
  }
}
export function restore(replace:boolean){
  if(!imported)return false
  try{
    const candidate=replace?imported:mergeBackups(reader,imported)
    if(write(candidate)){imported=undefined;return true}
  }catch{}
  document.getElementById('preview')!.textContent='The result is too large or storage is unavailable. Your original shelf is unchanged.'
  return false
}
