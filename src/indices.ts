import {bookLives,books,extras,guides,lives,paths,people,personFor,reading,sources,stops} from '../content/library.ts'
import {portraits} from '../content/portraits.ts'
import {additionalStates,questions,subjectsByWord} from '../content/finding.ts'
import type {Person} from '../content/model.ts'
import {normal,query,rank,type Query} from './find.ts'

export const period=(n:number)=>n<6?'1st–5th centuries':n<=10?'6th–10th centuries':n<=15?'11th–15th centuries':n<=18?'16th–18th centuries':'19th century onwards'

// These are overlapping ways into an entry. The finer place names and
// occupations of each individual remain available by typing them.
type Groups=Record<string,string[]>
const regions:Groups={
  'North Africa':['Egypt','North Africa'],
  'East Africa':['East Africa','Ethiopia'],
  'Asia Minor & Byzantium':['Asia Minor','Asia Minor and Greece','Byzantium'],
  'Middle East':['Middle East','Lebanon','Levant','Syria','Cyprus'],
  'Caucasus & historic Armenia':['Caucasus','Armenia'],
  'Greece & the Balkans':['Greece and the Balkans','Greece','Balkans','Asia Minor and Greece'],
  'Eastern Europe & Siberia':['Eastern Europe','Eastern Europe and Central Asia','Russia','Belarus','Alaska and Siberia'],
  'Central & northern Europe':['Finland','Central Europe'],
  'Britain & Ireland':['Britain and Ireland','British Isles'],
  'Western Europe':['Western Europe','France'],
  'Italy':['Italy'],
  'Iberian Peninsula':['Spain','Iberia'],
  'South Asia':['South Asia'],
  'East & Southeast Asia':['Japan','China','Korea','Asia'],
  'North America & Alaska':['North America','Alaska and Siberia','Alaska'],
  'Central & South America':['Central America','South America'],
  'Oceania':['Oceania']
}
const roles:Groups={
  'Abbess or abbot':['Abbess','Abbot'],
  'Artist or musician':['Painter','Musician'],
  'Artisan':['Artisan','Watchmaker','Craft worker','Carpenter','Seamstress','Tailor','Bookbinder','Weaver'],
  'Bishop':['Bishop'],
  'Carer':['Carer','Midwife','Foster parent'],
  'Child':['Child'],
  'Clergy':['Priest','Bishop','Deacon','Subdeacon'],
  'Convert':['Convert'],
  'Deacon or deaconess':['Deacon','Deaconess'],
  'Displaced or in exile':['Displaced','Exile','Refugee'],
  'Enslaved at some point':['Enslaved','Formerly enslaved'],
  'Founder':['Founder'],
  'Hermit':['Hermit'],
  'Householder':['Householder'],
  'Lay person':['Laywoman','Layman','Householder','Benedictine oblate'],
  'Married':['Married','Husband','Wife','Widowed','Widow','Widower'],
  'Martyr':['Martyr'],
  'Missionary':['Missionary'],
  'Monastic':['Monastic','Abbot','Abbess','Monk','Nun'],
  'Parent':['Parent','Mother','Father','Foster parent'],
  'Physician':['Physician'],
  'Priest':['Priest'],
  'Prisoner':['Prisoner'],
  'Religious life':['Religious sister','Religious brother','Carmelite','Friar','Monastic','Nun','Monk'],
  'Ruler':['Ruler'],
  'Single':['Single'],
  'Soldier':['Soldier'],
  'Spiritual guide':['Spiritual guide','Spiritual elder'],
  'Teacher':['Teacher','Catechist'],
  'Widowed':['Widowed','Widow','Widower'],
  'Worker':['Worker','Manual worker','Domestic worker','Mill worker','Farm worker','Farmer','Porter','Portress','Barber','Cook','Shepherd','Steward'],
  'Writer or translator':['Translator','Writer','Poet','Letter writer']
}
const practices:Groups={
  'Almsgiving':['Almsgiving','Charity'],
  'Asceticism':['Asceticism','Detachment','Simplicity'],
  'Care of the sick':['Care of the sick','Care for the dying'],
  'Confession':['Confession','Conscience'],
  'Contemplation':['Contemplation'],
  'Discernment':['Discernment'],
  'Fasting':['Fasting'],
  'Forgiveness':['Forgiveness','Love of enemies','Enemies'],
  'Gratitude':['Gratitude'],
  'Hospitality':['Hospitality'],
  'Hours & Psalms':['Hours','Psalms'],
  'Intercession':['Intercession'],
  'Jesus Prayer':['Jesus Prayer'],
  'Liturgy & Eucharist':['Liturgy','Eucharist','Worship'],
  'Manual labour':['Manual labour','Gardening'],
  'Mercy':['Mercy','Care','Love of neighbour'],
  'Obedience':['Obedience'],
  'Pilgrimage':['Pilgrimage'],
  'Prayer':['Prayer','Prayer at work','Prayer at home','Rule of prayer','Intercession','Jesus Prayer','Body in prayer'],
  'Remembrance of death':['Remembrance of death'],
  'Repentance':['Repentance','Compunction'],
  'Silence & solitude':['Silence','Solitude'],
  'Simplicity':['Simplicity','Poverty'],
  'Spiritual direction':['Spiritual direction','Spiritual friendship'],
  'Spiritual reading':['Spiritual reading','Reading Scripture','Scripture'],
  'Watchfulness':['Watchfulness','Thoughts','Vigil']
}
function labels(groups:Groups,items:string[]){
  return Object.keys(groups).filter(label=>groups[label].some(item=>items.includes(item)))
}
const easternCatholic=(p:Person)=>p.setting==='Catholic'&&/Syro-Malabar|Maronite/.test(p.place)
function traditions(p:Person){
  const list=[...new Set(p.recognition.map(([church])=>church))] as string[]
  if(list.length>1)list.push('Shared veneration')
  if(p.setting==='Early')list.push('Early lives')
  if(easternCatholic(p))list.push('Eastern Catholic')
  if(p.community)list.push(p.community)
  return list
}

// A short route can start with a different passage about the same person.
type Choice={id:string, invitation:string,order:number}
const choices:Record<string,Map<string,Choice>>=Object.fromEntries(Object.entries(questions).map(([topic,items])=>
  [topic,new Map(items.map(([id,invitation],order)=>[personFor(id)!.id,{id,invitation,order}]))]))
function material(id:string){
  const r=reading(id)
  const s=sources[r.source]
  const access=r.local?'Free':s.access==='Preview'?'Free excerpt':s.access
  return {
    Length:[...(r.minutes<=3?['3 min or less']:[]),...(r.minutes<=5?['5 min or less']:[]),r.minutes<=10?'10 min or less':'Over 10 min'],
    Access:[access,...(r.local?['In this edition']:[]),...(s.language==='English'||r.local?['English']:[])]
  }
}
const filters=(p:Person)=>({
  Tradition:traditions(p),
  Period:[period(p.century)],
  Region:labels(regions,[p.region]),
  'State of life':labels(roles,[...p.states,...additionalStates[p.id]??[]]),
  Practice:[...labels(practices,p.themes.map(t=>t.replace(/^The /,'').replace(/^./,x=>x.toUpperCase()))),
    ...Object.keys(questions).filter(k=>choices[k].has(p.id))],
  ...material(p.id)
})
export type SearchState={q:string, filters:Record<string,string>,discovery:boolean,open?:boolean}
export type BookScope=''|'guides'|'here'
export type BookState={q:string,genre:string,scope:BookScope,borrow:boolean,az:boolean,saint?:string}
export const emptyLives=():SearchState=>({q:'',filters:{},discovery:false})
export const emptyBooks=(scope:BookScope=''):BookState=>({q:'',genre:'',scope,borrow:false,az:false})
const byName=new Intl.Collator('en',{sensitivity:'base',numeric:true,ignorePunctuation:true})

const subjects=new Map<string,string[]>()
for(const [text,names] of Object.entries(subjectsByWord)){
  for(const id of names.split(' ')){
    if(!Object.hasOwn(lives,id))throw new Error('Missing place or subject link for '+id)
    if(!subjects.has(id))subjects.set(id,[])
    subjects.get(id)!.push(text)
  }
}
// The wording of a path question may never occur literally in the essays.
// Retain the editor's choice of witnesses when someone searches that question.
const questionsByPerson=new Map<string,Set<string>>()
for(const {title,question,steps} of Object.values(paths)){
  for(const [read] of steps){
    const id=personFor(read)?.id
    if(!id)continue
    if(!questionsByPerson.has(id))questionsByPerson.set(id,new Set())
    questionsByPerson.get(id)!.add(normal(title+' '+question))
  }
}
const lifeIndex=people.map(p=>{
  const fields=filters(p), {opening,legacy}=portraits[p.id]
  return {p,fields,names:[p.name,...p.aliases].map(normal),
    traits:normal([p.place,p.region,p.community,p.setting,...p.states,...p.themes,...subjects.get(p.id)??[],...fields.Tradition,...fields['State of life'],...fields.Practice].join(' ')),
    questions:[...questionsByPerson.get(p.id)??[]],
    brief:normal([p.title,p.question,p.scene,p.discovery,opening,legacy].join(' ')),
    essay:normal([...p.sections.flat(),p.response].join(' '))}
})
export const facets=Object.keys(lifeIndex[0].fields).map(name=>{
  const values=lifeIndex.flatMap(e=>e.fields[name as keyof typeof e.fields])
  if(name==='Access'||name==='Length')values.push(...Object.values(choices).flatMap(c=>[...c.values()].flatMap(({id})=>material(id)[name])))
  return [name,[...new Set(values)].sort(byName.compare)] as const
})
const specialTopics:[string,RegExp][]=[
  ['Prayer at work',/\b(?:prayer|pray|praying)(?: at| while)? work(?:ing)?\b/],
  ['Care at home',/\b(?:care|caring)(?: at| in the)? home\b/]
]
function matchLife(record:typeof lifeIndex[number],state:SearchState,input:Query,topic?:string){
  const {p,fields,names,traits,brief,essay}=record
  if(state.discovery&&!p.discovery)return
  const suggestion=topic?choices[topic]?.get(p.id):undefined
  if(topic&&!suggestion)return
  const id=suggestion?.id??p.id
  const facets=suggestion?{...fields,...material(id)}:fields
  for(const [label,value] of Object.entries(state.filters)){
    if(value&&!facets[label as keyof typeof fields]?.includes(value))return
  }
  let score=0
  let alias=''
  if(input.phrase){
    const rankNames:number[]=names.map(n=>rank(n,input))
    const best=Math.max(...rankNames)
    if(best){
      const i=rankNames.indexOf(best)
      score=50+best*2+(i===0?1:0)
      if(i>0)alias=p.aliases[i-1]
    }else{
      if(input.phrase.length<3)return
      const subject=rank(traits,input)
      const introduction=rank(brief,input)
      if(input.phrase==='doctor'&&p.states.includes('Physician'))score=42
      else if(subject)score=35+subject
      else if(input.words.length>1&&record.questions.some(q=>rank(q,input)))score=31
      else if(introduction)score=20+introduction
      else score=rank([...names,traits,brief,essay].join(' '),input)
      if(!score)return
    }
  }
  return {p,id,score,alias,suggestion}
}
function criteria(state:SearchState){
  const text=normal(state.q)
  const match=specialTopics.find(([,pattern])=>pattern.test(text))
  const practice=state.filters.Practice
  const topic=match?.[0]??(Object.hasOwn(questions,practice)?practice:undefined)
  const filters={...state.filters}
  let input=query(text)
  if(match){
    if(/\bshort\b/.test(text)&&!filters.Length)filters.Length='5 min or less'
    const rest=text.replace(match[1],'').replace(/\b(i|want|find|please|looking|like|short|reading|readings|life|lives|about|on|a|an|in|the|for|with|and|of|at|saint|saints|what|is|by)\b/g,'')
    input=query(rest)
  }
  return {filter:{...state,filters},input,topic}
}
export function matches(p:Person,state:SearchState){
  const {filter,input,topic}=criteria(state)
  const entry=lifeIndex.find(item=>item.p===p)
  return !!entry&&!!matchLife(entry,filter,input,topic)
}
export function findLives(state:SearchState){
  const {filter,input,topic}=criteria(state)
  const results=lifeIndex.map(row=>matchLife(row,filter,input,topic)).filter(row=>!!row)
  // When a name clearly matches, suppress incidental mentions in a different life.
  const named=results.some(r=>r.score>=58)&&!results.some(r=>r.score>=38&&r.score<50)
  return results.filter(r=>!named||r.score>=50)
    .sort((a,b)=>b.score-a.score||(a.suggestion?.order??0)-(b.suggestion?.order??0)||byName.compare(a.p.name,b.p.name))
}

function bookIndex(){
  return Object.entries(books).map(([id,b])=>{
    const persons=bookLives[id]??[]
    const title=query(b.title).phrase
    const sortTitle=normal(b.title).replace(/^(?:the|an?) /,'')
    const precedence=normal(b.title+' '+b.by)
    const names=normal(persons.flatMap(p=>[p.name,...p.aliases]).join(' '))
    const editions=b.editions.map(([k])=>sources[k])
    const detail=normal([b.scope,b.note,b.borrow,...editions.flatMap(s=>[s.title,s.by,s.edition,s.language])].join(' '))
    const recommended=lifeIndex.filter(({p})=>p.deeper[0]===id).map(({names})=>names)
    return {id,b,title,sortTitle,precedence,names,detail,recommended}
  })
}
let library:ReturnType<typeof bookIndex>|undefined
export function findBooks(state:BookState,quick=false){
  const input=query(state.q)
  const saint=state.saint&&Object.hasOwn(lives,state.saint)?lives[state.saint]:undefined
  const list=library??=bookIndex()
  const result=[]
  for(const {id,b,title,sortTitle,precedence,names,detail,recommended} of list){
    if(state.saint&&!saint?.books.includes(id))continue
    if(state.scope&&!guides[id]||state.genre&&b.genre!==state.genre||state.borrow&&!b.borrow)continue
    if(state.scope==='here'&&!guides[id].every(part=>part.reading.local))continue
    let score=!input.phrase&&saint?.deeper[0]===id?1:0
    if(input.phrase){
      const high=rank(precedence,input),name=rank(names,input)
      if(input.phrase===title)score=50
      else if(high)score=40+high
      else if(name)score=20+name
      else if(!quick||input.phrase.length>3)score=rank(precedence+' '+names+' '+detail,input)
      if(!score)continue
      // Prefer the book chosen in a matching life. An exact title still wins.
      if(name&&score<50)for(const variants of recommended){
        for(const [i,variant] of variants.entries()){
          if(variant===input.phrase)score=Math.max(score,i?48:49)
          else if(variant.startsWith(input.phrase+' '))score=Math.max(score,i?46:47)
        }
      }
    }
    result.push({id,b,score,sortTitle})
  }
  return result.sort((a,b)=>state.az?byName.compare(a.sortTitle,b.sortTitle):b.score-a.score)
}

// Defer the index of individual passages until the reader opens Search.
function passageIndex(){
  return [...Object.keys(lives),...Object.keys(extras),...Object.keys(stops)].map(id=>{
    const p=personFor(id), stop=stops[id],r=reading(id)
    const title=(lives[id]??extras[id]??stop.part).title
    const by=p?.name??books[stop.book].title
    return {id,title,by,caption:normal(title),detail:normal([title,by,r.span,stop?.part.movement,p?.aliases.join(' '),portraits[id]?.before,portraits[id]?.retelling,portraits[id]?.bridge].join(' '))}
  })
}
let passages:ReturnType<typeof passageIndex>|undefined
export function findPassages(text:string){
  const q=query(text)
  if(q.phrase.length<3)return []
  const index=passages??=passageIndex()
  return index.map(entry=>{
    const direct=rank(entry.caption,q)
    return {...entry,score:direct?direct+5:rank(entry.detail,q)}
  }).filter(r=>r.score>0).sort((a,b)=>b.score-a.score)
}
export function findPaths(text:string){
  const q=query(text)
  return Object.keys(paths).filter(id=>rank(normal(paths[id].title+' '+paths[id].question),q))
}
