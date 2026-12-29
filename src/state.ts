export const maxText={note:60_000,marker:500}
export const maxState=5_000_000
// A saved title or a note alone has no reading status. Keep the original
// completion flag so a passage can be started (false) or completed (true).
export type Item = {
  note?:string, marker?:string, edition?:string, read?:boolean,
  via?:string, updated?:number
}
export type Position = {y:number, at?:string, offset?:number, letter?:number}
export type Reader = {
  version: 1
  order: string[]
  items: Record<string, Item>
  positions: Record<string, Position>
  last: string
  cursors: Record<string, string>
  prefs: {size:number, leading:number, dark:boolean, quiet:boolean}
}

export function initial(): Reader {
  return {version:1, order:[], items:{}, positions:{}, last:'', cursors:{},
    prefs:{size:100, leading:160, dark:false, quiet:false}}
}

export function startReading(data:Reader,id:string,via?:string,updated=Date.now()){
  const key='read/'+id
  const entry=data.items[key]??={}
  entry.read??=false
  if(via)entry.via=via
  else delete entry.via
  entry.updated=updated
}

export function toggleCompleted(entry:Item){
  entry.read=!entry.read
  entry.updated=Date.now()
}

export function stopTracking(data:Reader,key:string){
  const entry=data.items[key]
  if(!entry)return
  delete entry.read
  delete entry.via
  delete entry.updated
  if(!Object.keys(entry).length)delete data.items[key]
}

function valid(test:unknown,why = 'Invalid data'): asserts test {
  if(!test) throw new Error(why)
}
function dict(v:unknown,keys?:string[]): asserts v is Record<string,unknown>{
  valid(v!==null && typeof v==='object' && !Array.isArray(v) && Object.getPrototypeOf(v)===Object.prototype,'Expected a record')
  if(keys) valid(Object.keys(v).every(k=>keys.includes(k)),'Unexpected field')
}
function str(s:unknown,limit:number): asserts s is string {
  valid(typeof s==='string' && s.length<=limit,'Invalid text or length')
}
function range(n:unknown,lo:number,hi:number){
  valid(typeof n==='number' && Number.isFinite(n) && n>=lo && n<=hi,'Number outside the permitted range')
}
function ref(id:unknown): asserts id is string {
  str(id,170)
  valid(/^(read|lives|together|books|paths|practices)\/[A-Za-z0-9][A-Za-z0-9-]*$/.test(id),'Unknown type of entry')
}

// Only reading positions may include a third, public path segment.
function place(id:unknown): asserts id is string {
  str(id,250)
  if(!/^paths\/[A-Za-z0-9][A-Za-z0-9-]*\/[A-Za-z0-9][A-Za-z0-9-]*$/.test(id))ref(id)
}

// Keep well-formed IDs from other editions. They can be exported again.
export function parseBackup(json:string): Reader {
  // Earlier exports used indentation. Limit the compact representation
  // actually written to storage, including escaped characters.
  valid(json.length<=20_000_000,'The backup is too large')
  const v:unknown = JSON.parse(json)
  dict(v,Object.keys(initial()))
  valid(v.version===1,'Unrecognised backup version')
  valid(Array.isArray(v.order) && new Set(v.order).size===v.order.length,'Invalid or duplicated shelf entries')
  v.order.forEach(ref)
  if(v.last!=='') place(v.last)
  dict(v.prefs,Object.keys(initial().prefs))
  range(v.prefs.size,80,165)
  range(v.prefs.leading,135,215)
  valid(typeof v.prefs.dark==='boolean' && typeof v.prefs.quiet==='boolean','Invalid reading preferences')
  dict(v.items)
  for(const [id,it] of Object.entries(v.items)){
    ref(id)
    dict(it,['note','marker','read','edition','via','updated'])
    if(it.edition!==undefined){
      str(it.edition,100)
      valid(id.startsWith('books/')&&/^[A-Za-z0-9_-]+$/.test(it.edition),'Invalid book reference')
    }
    if(it.note!==undefined) str(it.note,maxText.note)
    if(it.marker!==undefined) str(it.marker,maxText.marker)
    if(it.read!==undefined) valid(typeof it.read==='boolean')
    if(it.updated!==undefined){
      valid(it.read!==undefined)
      range(it.updated,0,Number.MAX_SAFE_INTEGER)
    }
    if(it.via!==undefined){
      place(it.via)
      valid(id.startsWith('read/')&&it.read!==undefined&&it.via.startsWith('paths/')&&it.via.split('/').length===3,'Invalid reading path')
    }
  }
  dict(v.positions)
  for(const [id,pos] of Object.entries(v.positions)){
    place(id)
    dict(pos,['y','at','offset','letter'])
    range(pos.y,0,5_000_000)
    if(pos.at!==undefined) {
      str(pos.at,100)
      valid(/^[A-Za-z0-9-]+$/.test(pos.at))
    }
    if(pos.offset!==undefined)range(pos.offset,-5_000_000,5_000_000)
    if(pos.letter!==undefined){
      valid(pos.at&&Number.isInteger(pos.letter),'Missing paragraph or invalid character position')
      range(pos.letter,0,1_000_000)
    }
  }
  dict(v.cursors)
  for(const [id,val] of Object.entries(v.cursors)){
    ref(id)
    place(val)
    const [section,key]=id.split('/')
    const ok=section==='books'?val.startsWith('read/'+key+'-')&&/-(?:[1-9]\d*)$/.test(val):
      section!=='paths'?false:
      key==='first-evenings'?/^(lives|read|together)\//.test(val):
      key==='year'?/^paths\/month-\d+\//.test(val):
      val.startsWith(id+'/')
    valid(ok,'Reading place belongs to a different book or path')
  }
  valid(JSON.stringify(v).length<=maxState,'The backup is too large')
  return v as unknown as Reader
}

// Only a full entry, or a version already appended at a merge boundary,
// is a duplicate. For example, ‘gate’ is a distinct note from ‘the gate’.
function combine(current:string,other:string,kind:'note'|'marker'){
  if(!current||!other)return current||other
  const sep=kind==='note'?'\n\n———\n\n':'\n·\n'
  if((sep+current+sep).includes(sep+other+sep))return current
  return current+sep+other
}
export function mergeBackups(here:Reader,there:Reader): Reader {
  const combined=structuredClone(here)
  combined.order=Array.from(new Set([...here.order,...there.order]))
  combined.last ||= there.last
  combined.positions={...there.positions,...here.positions}
  combined.cursors={...there.cursors,...here.cursors}
  for(const [id,item] of Object.entries(there.items)){
    const mine=here.items[id]??{}
    const entry={...item,...mine}
    for(const k of ['note','marker'] as const){
      if(item[k])entry[k]=combine(mine[k]??'',item[k],k)
    }
    if(mine.read||item.read)entry.read=true
    // An existing reading opened directly keeps its own place on merge.
    if(mine.read!==undefined&&!mine.via)delete entry.via
    combined.items[id]=entry
  }
  return parseBackup(JSON.stringify(combined))
}

export function move(order:string[],key:string,delta:number){
  const i=order.indexOf(key)
  if(i>=0 && i+delta>=0 && i+delta<order.length){
    order.splice(i,1)
    order.splice(i+delta,0,key)
  }
}
