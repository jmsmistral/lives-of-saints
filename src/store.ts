import {route} from './route.ts'
import {initial, maxState, parseBackup, startReading, type Reader} from './state.ts'

const storage='company-of-saints.v1'
export let reader=initial()
export let storageIssue=''
let snapshot:string|null=null
let blocked=false
const conflict='The shelf changed in another tab. To keep both copies, export this one from My Shelf, reload and merge the backup.'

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
// Earlier editions kept a last page and a pointer per book or path. Only
// a reading itself counts, never a life, comparison, index or book listing.
export function parseShelf(json:string){
  const data=parseBackup(json)
  if(data.last||Object.keys(data.cursors).length){
    const places=Object.keys(data.positions).filter(k=>data.positions[k].y>0)
    for(const key of [...places,...Object.values(data.cursors),data.last]){
      const {read,visit}=route(key)
      if(read)startReading(data,read,visit?.step.key,0)
    }
    data.last=''
    data.cursors={}
  }
  // Studies used to live at the end of a portrait. Their paragraph IDs
  // have moved intact. A position already saved in the reading takes priority.
  for(const [key,place] of Object.entries(data.positions)){
    if(!key.startsWith('lives/')||!/^section-\d+(?:-p\d+)?$/.test(place.at??''))continue
    const reading='read/'+key.slice(6)
    if(route(reading).read&&!data.positions[reading]){
      data.positions[reading]=place
      delete data.positions[key]
    }
  }
  return data
}
if(typeof window!=='undefined'){
  try{
    snapshot=localStorage.getItem(storage)
    if(snapshot!==null)reader=parseShelf(snapshot)
  }catch{
    warn('Browser storage is unavailable or unreadable. Changes are temporary. Export your notes from My Shelf before leaving.',true)
  }
}

function clearReader(){
  reader=initial()
  snapshot=null
  warn('')
}
export function resetShelf(){
  try{
    const stored=localStorage.getItem(storage)
    if(stored!==null&&stored!==snapshot)return warn(conflict,true)
    localStorage.removeItem(storage)
    if(localStorage.getItem(storage)!==null)return warn(conflict,true)
    clearReader()
    return true
  }catch{
    return warn('Could not clear the shelf. Allow site storage in this browser and try again.',blocked)
  }
}

// Each tab receives the other tab’s edits. An edit or import that races
// the storage event is caught again immediately before writing.
export function listenToShelf(onChange:(previous:Reader,reset:boolean)=>void){
  window.addEventListener('storage',event=>{
    if(event.key!==storage&&event.key!==null)return
    try{
      const raw=localStorage.getItem(storage)
      const before=reader
      if(raw===null){
        clearReader()
        onChange(before,true)
        return
      }
      if(blocked||raw===snapshot)return
      if(storageIssue){warn(conflict,true);return}
      reader=parseShelf(raw)
      snapshot=raw
      onChange(before,false)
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
    return warn('Could not save in this browser. Changes are temporary. Export a copy from My Shelf before leaving.')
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
export const privacy='Notes, reading progress and places are kept only in this browser. Anyone with access to it may read them. Clearing site data can erase them. Export a copy from My Shelf.'
