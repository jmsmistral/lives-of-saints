import {initial, parseBackup, type Reader} from './state.ts'
const storage = 'company-of-saints.v1'
export let reader = initial()
export let storageIssue=''
let locked=false
try {
  const raw=typeof window==="undefined"?null:localStorage.getItem(storage)
  if(raw) reader=parseBackup(raw)
} catch {
  locked=true
  storageIssue='Browser storage is unavailable or unreadable. Changes are temporary. Export your notes before leaving.'
}

export function write(data: Reader = reader) {
  try {
    const raw=JSON.stringify(data)
    if(locked || raw.length>5_000_000) throw new Error()
    localStorage.setItem(storage,raw)
    reader=data
    return true
  } catch {
    storageIssue='Could not save to this browser. Export your notes before leaving.'
    const el=document.querySelector('#notice')
    if(el) el.textContent=storageIssue
    return false
  }
}

export function item(key:string){
  return reader.items[key]??={}
}
export function prefs(){
  const p=reader.prefs, root=document.documentElement
  root.classList.toggle('dark',p.dark)
  root.classList.toggle('quiet',p.quiet)
  root.style.setProperty('--factor',String(p.size/100))
  root.style.setProperty('--leading',String(p.leading/100))
}
export const privacy='Notes and places are kept only in this browser. Anyone with access to it may read them. Clearing site data can erase them. Export a copy from My shelf.'
