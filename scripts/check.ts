import {readFileSync,existsSync,writeFileSync} from 'node:fs'
import {art, books, distinctWorks, cites, passageBooks, selections, evenings, extras, guides, lives, pairs, paths, people, personFor, reading, routes, sources, visitFor, stops, terms, year} from '../content/library.ts'
import {chapters,headwords} from '../content/practices.ts'
import {seasons} from '../content/months.ts'
import {imprints} from '../content/imprints.ts'
import {beside,openWith} from '../content/companions.ts'
import {portraits} from '../content/portraits.ts'
import {margins} from '../content/margins.ts'
import {beforeText,credits,bylines,plates,introductions,licences,originals,textualNotes} from '../content/local.ts'
import type {Reading} from '../content/model.ts'

const errors:string[]=[],used=new Set<string>(),referenced=new Set<string>(),pictures=new Set<string>()
function expect(pass:unknown,msg:string){if(!pass)errors.push(msg)}
// Compact labels are confined to the source files, where the reader expands them.
for(const [group,entries] of Object.entries({people,books,sources,guides,extras,pairs,paths,year,seasons,terms,art,portraits,margins,imprints,credits,bylines,introductions,textualNotes})){
  for(const [id,entry] of Object.entries(entries)){
    expect(!JSON.stringify(entry).includes('§'),group+' '+id+' needs a written reference unit')
  }
}
function uniq(ids:string[],type:string) {
  const set=new Set<string>()
  for(const id of ids){expect(!set.has(id),'Duplicate '+type+' '+id);set.add(id)}
}
function checkProse(text:string,where:string){
  expect(!text.includes('\\n'),where+' has literal newline escapes in the copy')
  for(const [,key] of text.matchAll(/\]\(#\/([^)]+)\)/g)){
    const read=/^read\/([a-z0-9-]+)$/.exec(key)
    if(key.startsWith('art/'))pictures.add(key.slice(4))
    else if(/^(?:lives\/[a-z0-9-]+|read\/[a-z0-9-]+\/after)$/.test(key))expect(lives[key.split('/')[1]],where+' unknown life '+key)
    else if(/^books\/[a-z0-9-]+$/.test(key))expect(books[key.slice(6)],where+' unknown book '+key)
    else if(/^practices\/[a-z0-9-]+$/.test(key))expect(terms[key.slice(10)],where+' unknown practice '+key)
    else expect(read?reading(read[1]):visitFor(key),where+' unknown internal link '+key)
  }
}
function source(id:string,where:string){
  expect(sources[id],where+' unknown source '+id)
  used.add(id)
}
const ranges = new Map<string,Set<number>>()
function checkRead(r:Reading,where:string){
  source(r.source,where)
  checkProse(beforeText(r),where)
  if(r.second)source(r.second.source,where)
  for(const [ref,label] of r.references??[]){source(ref,where);expect(label,where+' missing parallel reference label')}
  expect(r.minutes>0&&r.span&&r.cue,where+' missing directions')
  if(r.local){
    const [key,a,b]=r.local
    expect(credits[key],where+' missing translation credit for '+key)
    if(r.intervening){
      const [first,last,title]=r.intervening
      expect(a<first&&first<=last&&last<b&&title,where+' optional reading must lie within the excerpt')
    }
    if(!ranges.has(key))ranges.set(key,new Set())
    for(let n=a;n<=b;n++)ranges.get(key)?.add(n)
    const path='public/text/'+key+'.json'
    expect(existsSync(path),where+' missing text')
    const data=existsSync(path)?JSON.parse(readFileSync(path,'utf8')):[]
    expect(a>=0&&a<=b&&b<data.length&&data.slice(a,b+1).every((x:string[])=>x[0]&&x[1]),where+' invalid reading range')
    const language=originals[key]
    for(let i=a;i<=b&&i<data.length;i++){
      const [head,,parallel]=data[i]
      const expected=language&&(language[3]?.includes(i)??true)
      if(expected&&Array.isArray(language[2]))expect(language[2][i]?.trim(),where+' missing location unit in '+key+' at '+i)
      if(expected||parallel)expect(expected&&parallel?.trim()&&/^[^·]+ · [^·]+$/.test(head),where+' incomplete parallel text or locator in '+key+' at '+i)
    }
    if(sources[key+'Original'])used.add(key+'Original')
  }
}
function refBook(id:string,where:string){
  expect(books[id],where+' unknown book '+id)
  referenced.add(id)
}
for(const [id,entries] of Object.entries(margins)){
  const p=lives[id]
  expect(p&&entries.length===p.sections.length&&entries.some(e=>e.length),id+' check note placement')
  for(const refs of entries){
    expect(new Set(refs).size===refs.length&&refs.every(n=>p?.evidence[n-1]),id+' invalid source in margin')
  }
}
const names=people.map(p=>p.name)
uniq(names,'person')
uniq(people.map(p=>p.id).concat(Object.keys(extras),Object.keys(stops)),'reading')
uniq(people.map(p=>p.scene),'scene')
uniq(people.map(p=>p.question),'question')
uniq(people.map(p=>p.response),'response')
uniq(Object.values(books).map(b=>b.title+' · '+b.by),'work')
for(const p of people){
  const id=p.id
  const portrait=portraits[id]
  expect(portrait?.opening&&portrait.legacy&&portrait.before&&portrait.bridge,id+' needs a portrait and both reading introductions')
  expect(Boolean(portrait?.retelling)!==Boolean(p.reading.local),id+' needs either a local passage or an editorial retelling')
  for(const copy of Object.values(portrait??{}))checkProse(copy,id)
  expect(margins[id],id+' missing study notes in content/margins.ts')
  expect(/^[a-z0-9-]+$/.test(id),id+' unstable ID')
  expect(p.recognition.length&&p.sections.length&&p.scene&&p.evidence.length&&p.question&&p.response,id+' incomplete life')
  if(p.setting==='Oriental Orthodox'){
    expect(p.community&&p.recognition.some(([name])=>name==='Oriental Orthodox'),id+' companion shelf needs a named Church and witness')
  }
  if(p.extended)expect(p.sections.length>=3,id+' lacks developed sections')
  for(const [,k] of p.recognition)source(k,id)
  for(const [k] of p.evidence)source(k,id)
  expect(p.books.length&&p.books.includes(p.deeper[0]),id+' missing deeper recommendation')
  if(p.deeper[2])expect(extras[p.deeper[2]]?.person===id,id+' points to the wrong additional reading')
  for(const k of p.books)refBook(k,id)
  if(p.art)pictures.add(p.art)
  expect(lives[p.next[0]]&&p.next[0]!==id&&p.next[1],id+' missing contrasting life')
  for(const line of [...p.sections.flat(),p.response])checkProse(line,id)
  checkRead(p.reading,id)
}
for(const [id,r] of Object.entries(extras)){
  expect(lives[r.person],id+' unknown person')
  checkRead(r.reading,id)
  checkProse(r.note,id)
}
for(const id of [...people.map(p=>p.id),...Object.keys(extras)]){
  const p=personFor(id)!, r=reading(id), k=passageBooks[id]
  if(!k&&!Object.values(books).some(b=>cites(b,r.source)))continue
  expect(k&&p.books.includes(k)&&cites(books[k],r.source)&&selections[k]?.[p.id]?.includes(id),
    id+' needs a book from the same life citing '+r.source+' (set reading.work for ambiguous editions)')
}
for(const [book,id] of Object.entries(openWith)){
  expect(passageBooks[id]===book&&Object.values(selections[book]??{})[0]?.[0]===id,book+' should open with '+id)
}
for(const [key,[id,reason]] of Object.entries(beside)){
  const r=reading(id),s=sources[r?.source]
  expect(books[key]&&r&&s&&reason,key+' needs a companion passage and a reason')
  if(r&&s){
    expect(r.local||s.access==='Free'||s.access==='Preview',key+' companion is not free')
    if(r.second)expect(['Free','Preview'].includes(sources[r.second.source]?.access),key+' second text is not free')
  }
}
uniq(Object.values(beside).map(([,reason])=>reason),'companion invitation')
for(const [id,b] of Object.entries(books)){
  expect(b.title&&b.note&&b.editions.length&&b.scope&&b.by,id+' incomplete book')
  checkProse(b.note,id)
  if(b.borrow)checkProse(b.borrow,id)
  if(b.abridges)expect(books[b.abridges]&&!books[b.abridges].abridges&&guides[b.abridges]&&guides[id],id+' abridgement needs its own guide and the full work')
  for(const [k,why] of b.editions){
    source(k,id)
    expect(why,id+' missing edition note')
    expect(!why?.includes('](#/'),id+' put the link in the book introduction, edition notes print as plain text')
  }
  if(b.editions.every(([k])=>!['Free','Preview'].includes(sources[k]?.access))&&!selections[id]&&!guides[id]){
    expect(beside[id],id+' needs a free way in')
  }
  if(b.art)pictures.add(b.art)
}
for(const [key,parts] of Object.entries(guides)){
  refBook(key,'Guide')
  expect(parts.length>=2,'Short guide '+key)
  let end=-1
  for(const part of parts){
    checkRead(part.reading,key)
    checkProse(part.pause,key)
    if(part.skip)expect(reading(part.skip[0]) && part.skip[1] && reading(part.skip[0])!==part.reading,key+' invalid alternative stop')
    expect(part.title&&part.pause&&part.movement,key+' missing stop details')
    if(part.reading.local){
      const [k,a,b]=part.reading.local
      expect(a===end+1,key+' guide gap at '+a)
      end=b
      if(part===parts.at(-1))expect(end+1===JSON.parse(readFileSync('public/text/'+k+'.json','utf8')).length,'Missing ending '+key)
    }
  }
}
for(const [key,[tag,language,unit]] of Object.entries(originals))expect(ranges.has(key)&&tag&&language&&unit,key+' unused or incomplete original language')
for(const key in bylines)expect(credits[key],key+' missing full credit')
for(const [key,images] of Object.entries(plates)){
  for(const [n,id] of Object.entries(images)){
    expect(ranges.get(key)?.has(+n),key+' image outside reading '+n)
    pictures.add(id)
  }
}
for(const [key,notes] of Object.entries(introductions)){
  for(const [n,text] of notes)expect(ranges.get(key)?.has(n)&&text,key+' unused introduction '+n)
}
for(const [key,notes] of Object.entries(textualNotes)){
  for(const [n,[title,text,witnesses]] of Object.entries(notes)){
    for(const [id,label] of witnesses??[]){source(id,key+' note '+n);expect(label,key+' missing witness label')}
    expect(ranges.get(key)?.has(+n)&&title&&text,key+' unused text note '+n)
    checkProse(text,key)
  }
}
// A chapter of another edition may be reached through a note in the text.
for(const [id,b] of Object.entries(books)){
  for(const src of b.partSources??[]){
    expect(used.has(src),id+' unlinked chapter '+src)
    source(src,id)
  }
}
for(const [key,url] of Object.entries(licences))expect(credits[key]&&url.startsWith('https://'),key+' invalid licence')
for(const key of Object.keys(credits))expect(ranges.has(key),key+' unused text credit')
uniq(evenings,'evening')
uniq(pairs.map(p=>p.id),'pair')
for(const id of evenings){
  expect(lives[id]?.extended&&lives[id].moment&&sources[reading(id).source]?.access==='Free',id+' incomplete or paid opening')
}
const index=chapters.flatMap(c=>c.keys)
uniq(index,'entry in practice guide')
for(const c of chapters){
  expect(art[c.art]&&personFor(c.reading)&&c.title&&c.lead,c.title+' incomplete practice chapter')
  pictures.add(c.art)
}
for(const key of [...index,...Object.keys(headwords)])expect(terms[key],key+' unknown practice')
for(const [id,t] of Object.entries(terms)){
  expect(index.includes(id)&&/^[a-z0-9-]+$/.test(id)&&t.term&&t.context&&t.definition&&t.text.length&&t.sources.length,id+' incomplete practice')
  checkProse(t.text.join(' '),id)
  for(const theme of t.themes??[])expect(people.some(p=>p.themes.includes(theme)),id+' unused practice theme '+theme)
  expect(t.readings.length&&t.related.length&&Object.values(terms).some(o=>o.related.includes(id)),id+' isolated entry')
  uniq(t.readings,id+' reading')
  uniq(t.related,id+' link')
  for(const k of t.related)expect(k!==id&&terms[k],id+' broken cross-reference '+k)
  for(const r of t.readings)expect(reading(r),id+' unknown passage '+r)
  for(const [k,where] of t.sources){source(k,id);expect(where,id+' missing source locator for '+k)}
}
uniq(Object.values(paths).map(p=>p.title),'path title')
uniq(Object.values(routes).flatMap(p=>p.steps.map(s=>s.key)),'path step')
for(const route of Object.values(routes)){
  for(const stage of route.steps)expect(visitFor(stage.key)?.step===stage,stage.key+' invalid address')
}
for(const [id,p] of Object.entries(paths)){
  refBook(p.longer[0],id)
  if(p.together){
    const [a,b]=p.together.passages
    const order=p.steps.map(([read])=>read)
    expect(!pairs.some(pair=>pair.id===id)&&order.includes(a[0])&&order.indexOf(a[0])<order.indexOf(b[0]),id+' invalid path comparison')
    expect(p.together.theme&&p.together.question&&p.together.bridge&&p.together.passages.every(([key,m])=>personFor(key)&&m),id+' missing comparison or source')
  }
  checkProse(p.intro,id)
  checkProse(p.difficulty[1],id)
  pictures.add(p.art)
  expect(p.steps.length>=3&&p.steps.some(([r])=>r===p.returnTo[0]),id+' missing readings or return')
  expect(p.steps.slice(0,2).some(([r])=>personFor(r)?.discovery),id+' include a less familiar voice near the beginning')
  expect(p.question&&p.intro&&p.difficulty.every(Boolean)&&p.returnTo[1]&&p.longer[1],id+' missing guidance')
  for(const [r,why] of p.steps){
    const rec=reading(r)
    expect(rec&&why,id+' missing passage or reason '+r)
    if(rec){
      expect(rec.local||['Free','Preview'].includes(sources[rec.source]?.access),id+' paid reading '+r)
      if(rec.second)expect(sources[rec.second.source]?.access==='Free',id+' paid companion '+r)
    }
  }
}
const annualWorks=new Set<string>()
pictures.add('yearIcon')
expect(year.length===12,'Expected twelve months')
expect(seasons.length*3===year.length,'Each theme must cover three months')
for(const {title,intro,question,scripture:[id,label]} of seasons){
  source(id,title)
  expect(intro&&question&&label,title+' needs a meditation, a question and a Scripture reference')
  checkProse(intro,title)
  checkProse(question,title)
}
uniq(year.map(m=>m.question),'monthly question')
uniq(year.map(m=>m.pairing),'monthly pairing')
for(const [i,m] of year.entries()){
  const id='month-'+(i+1), route=routes[id]
  expect(guides[m.main],'Missing year guide '+m.main)
  checkProse(m.opening,id)
  expect(m.pairing.trim(),id+' missing relationship between the two short readings')
  pictures.add(m.art??books[m.main].art!)
  expect(m.companion.every(Boolean)&&m.revisit.every(Boolean)&&m.edition&&m.opening&&m.forward&&m.plan.length===4,id+' incomplete plan')
  expect(!annualWorks.has(m.main)||year[i-1].main===m.main,id+' repeated book')
  annualWorks.add(m.main)
  let expected=year[i-1]?.main===m.main?year[i-1].plan.at(-1)![1]+1:1
  for(const [start,end,aim,span] of m.plan){
    expect(start===expected&&start<=end&&guides[m.main]?.[end-1]&&aim&&span,id+' incomplete reading break '+start)
    expected=end+1
  }
  if(year[i+1]?.main!==m.main)expect(expected===guides[m.main]?.length+1,id+' unfinished book')
  let short=0
  for(const {read,kind} of route.steps){
    const r=reading(read)
    expect(r&&(r.local||sources[r.source]?.access==='Free'&&sources[r.source]?.language==='English'),id+' unavailable in English '+read)
    if(kind!=='main')short+=r?.minutes
    const skip=stops[read]?.part.skip
    if(skip)expect(route.steps.some(s=>s.read===skip[0]),id+' alternative leaves reading order')
  }
  expect(short>0&&short<10,id+' long short route')
}
for(const id of pictures)expect(art[id],'Unknown art '+id)
for(const [id,a] of Object.entries(art)){
  expect(existsSync('public/art/'+a.file)&&a.alt&&a.collection&&a.licence&&a.url&&a.checked,id+' missing art or credit')
}
for(const [id,s] of Object.entries(sources)){
  if(s.pdf){
    const page=new URL(s.url)
    expect(new URL(s.pdf).origin===page.origin && (s.pdf===s.url || page.searchParams.get('file')===s.pdf),id+' PDF and viewer must lead to the same publisher file')
  }
  expect(/^https?:\/\//.test(s.url)&&s.title&&s.by&&s.edition&&s.language&&/^\d{4}-\d{2}-\d{2}$/.test(s.checked),id+' incomplete citation')
}
for(const [key,text] of Object.entries(imprints))expect(sources[key]&&text,'Bad paper imprint '+key)
const unused=Object.keys(sources).filter(k=>!used.has(k))
const orphaned=Object.keys(books).filter(k=>!referenced.has(k))
if(unused.length)errors.push('Unused sources '+unused.join(', '))
if(orphaned.length)errors.push('Orphaned books '+orphaned.join(', '))
if(errors.length){console.error(errors.join('\n'));process.exit(1)}

const core=people.filter(p=>p.setting!=='Oriental Orthodox')
const measures: [string,number,number][]=[
  ['Individual lives in the core',core.length,120],
  ...(['Early','Catholic','Eastern Orthodox'] as const).map((k,i):[string,number,number]=>[k+' settings',core.filter(p=>p.setting===k).length,i===0?30:45]),
  ['Less familiar lives',core.filter(p=>p.discovery).length,60],
  ['Extended studies',core.filter(p=>p.extended).length,36],
  ['Less familiar extended studies',core.filter(p=>p.extended&&p.discovery).length,18],
  ['Distinct substantial works',distinctWorks(Object.keys(books)),60],
  ['Whole works with guides',distinctWorks(Object.keys(guides)),8],
  ['Opening readings',evenings.length,14],
  ['Thematic paths',Object.keys(paths).length,10],
  ['Months',year.length,12]
]
const here=Object.keys(guides).filter(k=>guides[k].every(p=>p.reading.local))
const marginCount=Object.values(margins).flat().filter(a=>a.length).length
const noteCount=Object.values(textualNotes).reduce((n,r)=>n+Object.keys(r).length,0)
const short=people.length+Object.keys(extras).length
const planned=year.reduce((n,_,i)=>n+routes['month-'+(i+1)].steps.length-2,0)
const report=[
  '# Coverage','',
  'Generated from the catalogue by `npm run check`. The first seven rows cover the core collection. Settings describe historical communities. Each life documents present commemorations separately.','',
  '| Measure | Actual | Aim |','| --- | ---: | ---: |',
  ...measures.map(([what,n,target])=>'| '+what+' | '+n+' | '+target+' |'),'',
  `**${people.length} lives** including ${people.length-core.length} on the separate [Oriental Orthodox shelf](http://127.0.0.1:4189/#/lives/companion). In all, ${people.filter(p=>p.extended).length} have extended studies and ${people.filter(p=>p.discovery).length} have an individual reason for the less familiar selection.`,'',
  '## Reading','',
  `- The [book index](http://127.0.0.1:4189/#/books) has ${Object.keys(books).length} entries. Translations share a work. The full and shorter forms of the Life of Ioannikios have independent reading orders and count as one work.`,
  `- [${Object.keys(guides).length} reading orders](http://127.0.0.1:4189/#/books/guides) give ${Object.keys(stops).length} sittings. [${distinctWorks(here)} distinct works](http://127.0.0.1:4189/#/books/here) can be read here in full across ${here.length} orders. Others use an external edition for one or more sittings.`,
  `- ${short} readings outside the book guides include each person’s first passage. An extract can return to a passage in a longer reading.`,
  `- The [year](http://127.0.0.1:4189/#/paths/year) visits ${annualWorks.size} whole works in ${planned} main sittings and ${2*year.length} shorter visits. Paths reuse readings.`,'',
  '## Sources and notes','',
  `${Object.keys(sources).length} source records, ${Object.keys(art).length} [credited illustrations](http://127.0.0.1:4189/#/about/plates), ${marginCount} study sections with marginal sources, ${noteCount} notes on the [texts](http://127.0.0.1:4189/#/about/texts) and ${Object.keys(terms).length} [terms and practices](http://127.0.0.1:4189/#/practices). More than one record can point to the same volume.`,'',
  'Links above use the [local preview](README.md). For the extent and limits of the checks see [Reading copy checks](AUDIT.md).',''
].join('\n')
writeFileSync('COVERAGE.md',report)
console.log(report)
