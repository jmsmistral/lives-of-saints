export type Item = {note?: string, marker?: string, read?: boolean}
export type Position = {y:number, at?:string, offset?:number}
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
  valid(/^(read|lives|together|books|paths|practices)\/[a-z0-9][a-z0-9-]*$/.test(id),'Unknown type of entry')
}

// Only reading positions may include a third, public path segment.
function place(id:unknown): asserts id is string {
  str(id,250)
  if(!/^paths\/[a-z0-9][a-z0-9-]*\/[a-z0-9][a-z0-9-]*$/.test(id))ref(id)
}

// Keep well-formed IDs from other editions. They can be exported again.
export function parseBackup(json:string): Reader {
  valid(json.length<=5_000_000,'The backup is too large')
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
    dict(it,['note','marker','read'])
    if(it.note!==undefined) str(it.note,60000)
    if(it.marker!==undefined) str(it.marker,500)
    if(it.read!==undefined) valid(typeof it.read==='boolean')
  }
  dict(v.positions)
  for(const [id,pos] of Object.entries(v.positions)){
    place(id)
    dict(pos,['y','at','offset'])
    range(pos.y,0,5_000_000)
    if(pos.at!==undefined) {
      str(pos.at,100)
      valid(/^[a-z0-9-]+$/.test(pos.at))
    }
    if(pos.offset!==undefined) range(pos.offset,-5_000_000,5_000_000)
  }
  dict(v.cursors)
  for(const [id,val] of Object.entries(v.cursors)){
    ref(id)
    place(val)
  }
  return v as unknown as Reader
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
      const other=item[k], current=mine[k]
      if(other && current && !current.includes(other)){
        entry[k]=current+(k==='note'?'\n\n———\n\n':' · ')+other
      }
    }
    entry.read=mine.read || item.read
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
