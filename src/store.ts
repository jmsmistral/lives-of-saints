import {initial, maxState, parseBackup, type Reader} from './state.ts'

const storage='company-of-saints.v1'
export let reader=initial()
export let storageIssue=''
let snapshot:string|null=null
let blocked=false
const conflict='The shelf changed in another tab. To keep both copies, export this one from My shelf, reload and merge the backup.'

// Never replace an unreadable original or a newer revision unknowingly.
// The same reading and export tools work in memory if a browser refuses storage.
function warn(message:string,stop=false){
  storageIssue=message
  blocked=stop
  const el=document.querySelector('#notice')
  if(el){
    el.textContent=message
    el.classList.toggle('storage-warning',!!message)
  }
  return false
}
if(typeof window!=='undefined'){
  try{
    snapshot=localStorage.getItem(storage)
    if(snapshot!==null)reader=parseBackup(snapshot)
  }catch{
    warn('Browser storage is unavailable or unreadable. Changes are temporary. Export your notes from My shelf before leaving.',true)
  }
}

// Each tab receives the other tab’s edits. An edit or import that races
// the storage event is caught again immediately before writing.
export function listenToShelf(onChange:(previous:Reader)=>void){
  window.addEventListener('storage',event=>{
    if(blocked||(event.key!==storage&&event.key!==null))return
    try{
      const raw=localStorage.getItem(storage)
      if(raw===snapshot)return
      if(storageIssue){warn(conflict,true);return}
      const before=reader
      reader=raw===null?initial():parseBackup(raw)
      snapshot=raw
      onChange(before)
    }catch{
      warn('The new copy of this shelf could not be read. Export this one before leaving.',true)
    }
  })
}
export function write(data:Reader=reader){
  if(blocked)return false
  try{
    const raw=JSON.stringify(data)
    if(raw.length>maxState)throw new Error()
    if(localStorage.getItem(storage)!==snapshot)return warn(conflict,true)
    if(raw!==snapshot)localStorage.setItem(storage,raw)
    snapshot=raw
    reader=data
    if(storageIssue)warn('')
    return true
  }catch{
    return warn('Could not save in this browser. Changes are temporary. Export a copy from My shelf before leaving.')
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
