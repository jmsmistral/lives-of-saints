// A separate opt-in network check. Offline builds never contact these sites.
import {appendFileSync,existsSync,mkdirSync,readFileSync,writeFileSync} from 'node:fs'
import {setTimeout as wait} from 'node:timers/promises'
import {sources,art} from '../content/library.ts'
import {licences} from '../content/local.ts'

type Destination={url:string,keys:string[]}
type Result=Destination & {
  at:string, status?:number, final?:string, mime?:string, title?:string, review?:string
}
const unique=new Map<string,Destination>()
function collect(key:string,href:string){
  const url=new URL(href)
  url.hash=''
  const address=url.href
  const dest=unique.get(address)??{url:address,keys:[]}
  dest.keys.push(key)
  unique.set(address,dest)
}
for(const [id,source] of Object.entries(sources)){
  collect(id,source.url)
  if(source.pdf&&source.pdf!==source.url)collect('file/'+id,source.pdf)
}
for(const [id,a] of Object.entries(art)){
  collect('art/'+id,a.url)
  if(a.licenceUrl)collect('licence/'+id,a.licenceUrl)
}
for(const [id,address] of Object.entries(licences))collect('text/'+id,address)

const directory='output/links'
const args=process.argv.slice(2)
const keys=args.filter(a=>!a.startsWith('--'))
const resume=args.includes('--resume')
const target=directory+(keys.length?'/selected':'/all')+'.jsonl'
const work=[...unique.values()].filter(d=>!keys.length||d.keys.some(k=>keys.includes(k)))
const unknown=keys.filter(key=>!work.some(d=>d.keys.includes(key)))
if(unknown.length)throw Error('No reference for '+unknown.join(', '))
mkdirSync(directory,{recursive:true})
const done=new Map<string,Result>()
if(resume&&existsSync(target)){
  for(const line of readFileSync(target,'utf8').trim().split('\n').filter(Boolean)){
    const r:Result=JSON.parse(line)
    done.set(r.url,r)
  }
}else writeFileSync(target,'')

const hosts=new Map<string,Destination[]>()
for(const item of work){
  if(done.has(item.url))continue
  const host=new URL(item.url).hostname
  if(!hosts.has(host))hosts.set(host,[])
  hosts.get(host)!.push(item)
}

// Read just the head on long pages. A title is a hint for manual review,
// never evidence that an edition is complete or a requested passage exists.
async function inspect(dest:Destination){
  const r:Result={...dest,at:new Date().toISOString()}
  try{
    const res=await fetch(dest.url,{signal:AbortSignal.timeout(25000)})
    r.status=res.status
    r.final=res.url
    r.mime=res.headers.get('content-type')?.split(';')[0]
    if(!res.ok||res.status===202)r.review='HTTP '+res.status
    if(!r.review&&res.url.startsWith('http:'))r.review='Redirected to HTTP'
    if(!res.body||!r.mime?.includes('html')){
      await res.body?.cancel()
      return r
    }
    let head=''
    const decoder=new TextDecoder()
    const reader=res.body.getReader()
    while(head.length<120000&&!/<\/title>/i.test(head)){
      const chunk=await reader.read()
      if(chunk.done)break
      head+=decoder.decode(chunk.value,{stream:true})
    }
    await reader.cancel()
    r.title=head.match(/<title\b[^>]*>([^]*?)<\/title>/i)?.[1]?.replace(/\s+/g,' ').trim().slice(0,300)
    if(!r.review&&/just a moment|challenge|captcha|access denied|not found|^404|forbidden|blocked|verification required|temporarily unavailable|robot check|server error/i.test(r.title??''))
      r.review='Inspect page title'
  }catch(error){
    const e=error as Error & {cause?:{code?:string}}
    r.review=e.cause?.code??e.message
  }
  return r
}

// One request at a time per origin, with a pause. Leave throttled servers alone.
let count=0,issues=0
const queues=[...hosts.values()].sort((a,b)=>b.length-a.length)
async function worker(){
  for(let queue=queues.shift();queue;queue=queues.shift()){
    let limited=false
    for(let i=0;i<queue.length;i++){
      if(i&&!limited)await wait(1000)
      const r:Result=limited?{...queue[i],at:new Date().toISOString(),review:'Skipped after 429'}:await inspect(queue[i])
      if(r.status===429)limited=true
      if(r.review)issues++
      done.set(r.url,r)
      appendFileSync(target,JSON.stringify(r)+'\n')
      if(++count%100===0)console.log(count,'checked or deferred,',issues,'for review')
    }
  }
}
await Promise.all(Array.from({length:6},worker))
// Include earlier attempts when resuming, excluding URLs retired since the first pass.
const results=work.map(d=>({...done.get(d.url)!,keys:d.keys}))
const moved=results.filter(r=>r.final&&r.final!==r.url)
const review=results.filter(r=>r.review)
console.log(count,'new results,',work.length,'destinations,',moved.length,'redirects,',review.length,'for review. See',target)
for(const reason of new Set(review.map(r=>r.review))){
  console.log(reason,review.filter(r=>r.review===reason).map(r=>r.keys[0]).join(', '))
}
if(review.length)process.exitCode=1
