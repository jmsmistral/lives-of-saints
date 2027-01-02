import {art,books,extras,guides,lives,nameFor,origin,paths,people,personFor,reading,sources,sourceHref,stops,year} from '../content/library.ts'
import {credits,plates} from '../content/local.ts'
import {icon} from './icons.ts'
import {act,arrowTitle,date,divider,esc,ext,licenceLink,link,picture,titlePage} from './shared.ts'
import {normal} from './find.ts'
import {privacy} from './store.ts'

const inline=(route:string,text:string)=>link(route,text,'passage-link')
const heading=(title:string)=>link('about','About this edition')+' <i></i> '+title
const type=[['cormorant-garamond','Cormorant Garamond'],['eb-garamond','EB Garamond'],['source-sans-3','Source Sans 3'],['source-sans-3-pdf','Source Sans 3 (PDF)'],['noto-serif-cjk','Noto Serif JP and KR (PDF)']]

export function about(){
  return `<article class="wrap colophon">
    <div class="edition-opening">
      <header>
        <div class="kicker">About this edition</div>
        <h1>The reader’s part</h1>
        <div class="prose">
          <p>At the feet of Gregory of Tatev sits a pupil with a red book. His chin is in his hand. There is no telling what he makes of the lesson.</p>
          <p>Gregory built his own ${inline('read/tatev-atom','Book of Questions')} on four pillars. He could turn to the apostles, the prophets and their interpreters for the first three. For the last he had to count on something he could never supply himself. The reader would have to love the truth.</p>
        </div>
        ${link('lives/gregory-tatev',arrowTitle('Read about the teacher'))}
      </header>
      ${picture('tatevClass')}
    </div>
    ${divider}
    <div class="edition-body">
      <div class="prose">
        <h2>Whose company?</h2>
        <p>These lives have been chosen for the conversations they make possible. Put ${inline('lives/martin','Martin’s cloak')} beside ${inline('lives/olga','Olga’s sewing')}. What might it mean for Christ to receive a piece of clothing? What if, in a few months, he needs another?</p>
        <p>“Less familiar” is an invitation to look beyond the company usually offered to a reader in English. A name one reader has never seen may be the first one another learnt at home. Each choice has its own reason, under <i>Why this life?</i></p>
        <p>We know many more people who could write, or had disciples to write for them, than people who worked in other people’s houses. Oceania enters through just two lives, ${inline('lives/mackillop','Mary MacKillop')} and ${inline('lives/peter-to-rot','Peter To Rot')}. There is much more of Italy here than of Ireland. A missing life may simply mean there was no good way to put a text into the reader’s hands.</p>
        <h2>Who remembers?</h2>
        <p>Look under <i>Feast days</i> on each life page for the churches and calendars that commemorate the saint. For ${inline('lives/moses','Moses of Scetis')}, one witness is a Byzantine Catholic Church in America and another is an Eastern Orthodox Church there. Both keep his memory on 28 August. Neither name tells you what to call the Christians he lived among in Egypt.</p>
        <p>Dates belong to the calendars cited. A year in a web address may be the year of the celebration. An absent label means only that we have made no claim for that Church. The ${inline('lives/companion','Oriental Orthodox shelf')} names five Churches individually. Its two lives from each are a beginning.</p>
        <h2>How far can we go?</h2>
        <p>In ${inline('read/macrina','the account of Macrina’s death')} it matters that Gregory saw his sister move her hands. It matters too that he thought he knew the prayer. We can ask how a body learns to pray and why anyone would hope to have that very body back at the resurrection. The questions are ours.</p>
        <p>Each saint’s opening reading brings the passage and its reflection together. Where we can print the text, the translator or edition is named above it. Elsewhere we give an editorial retelling and a link to read the original. The small numbers in the reflection lead back to witnesses. A dream remembered by the dreamer, a miracle recounted long afterwards and a Church’s judgement about a life each deserve their own hearing.</p>
        <p>Every suggestion for the evening is optional. Accounts of bodily austerity can be hard to read. You can pass them by. Take questions about a personal rule or the sacraments to someone you trust in your Church. Your safety, your health and the people who depend on you matter.</p>
      </div>
      ${picture('martin')}
      <nav class="registers" aria-label="Credits">
        ${link('about/texts',arrowTitle('Texts & translations'))}
        ${link('about/plates',arrowTitle('The illustrations'))}
        ${link('practices',arrowTitle('Practices & Terms'))}
      </nav>
      <div class="edition-details">
        <details><summary>Access, editions and reading times</summary>
          <p>On a small screen or in quiet reading, tap a paragraph of the source text to write a note, consult the edition, look up a term or change the type. Tap again or scroll to put the tools away. The controls at the head of the reading stay available.</p>
          <p>Minutes are approximate, for the indicated passage or group of passages. Allow extra time for the essay, notes and pauses. The span on a book page describes the work. Guide times add up the sittings in that edition.</p>
          <p>A free reading may be a selection. Preview means a portion can be inspected. A loan may require membership, a purchase link takes you to an edition, and uncertain access means you should check before planning around the book. Availability can vary with country and time.</p>
          <p>External sources open in another tab. The date is the date of inspection. If your browser misses a highlighted phrase, use the directions with the passage. A scan includes covers and flyleaves. Its page counter may run ahead of the printed number.</p>
        </details>
        <details><summary>Type and ornament</summary>
          <p>${type.map(([file,name])=>`<a href="./licences/${file}.txt" class="under" target="_blank" rel="noopener">${name}<span class="sr"> licence (opens in a new tab)</span></a>`).join(' · ')}</p>
          <p>The typefaces are stored with the edition under the SIL Open Font Licence. The cross, the bee, the other ornaments and the diagram in the note to ${link('read/gaza-circle','Dorotheos’s circle','under')} were drawn for this guide. Choose any illustration to see its credit.</p>
        </details>
        <details><summary>A private copy</summary>
          <p>${privacy}</p><p>There are no accounts. Your Reading Tracker stays in this browser. A copied reading link contains the public location only. External libraries have their own privacy policies. A backup includes your notes in plain text. Keep it somewhere private.</p>
          ${link('shelf',arrowTitle('Go to My Shelf'))}
        </details>
      </div>
    </div></article>`
}

type Credit={text:string,html:string}
const readings=[...Object.keys(lives),...Object.keys(extras),...Object.keys(stops)]
function context(keys:string[]){
  return keys.map(k=>link(k,esc(nameFor(k)),'under')).join(' ')
}
function illustrations():Credit[]{
  const contexts=new Map<string,Set<string>>()
  function add(id:string|undefined,key:string){
    if(!id)return
    if(!contexts.has(id))contexts.set(id,new Set())
    contexts.get(id)!.add(key)
  }
  for(const p of people)add(p.art,'lives/'+p.id)
  for(const [k,b] of Object.entries(books))add(b.art,'books/'+k)
  for(const [k,p] of Object.entries(paths))add(p.art,'paths/'+k)
  add('yearIcon','paths/year')
  year.forEach((m,i)=>add(m.art,'paths/month-'+(i+1)))
  for(const id of readings){
    const local=reading(id).local
    if(!local)continue
    const [file,start,end]=local
    for(const [n,key] of Object.entries(plates[file]??{}))if(+n>=start&&+n<=end)add(key,'read/'+id)
  }
  return Object.entries(art).sort(([,a],[,b])=>a.title.localeCompare(b.title,'en')).map(([id,a])=>{
    const keys=[...contexts.get(id)??[]]
    const aliases=keys.flatMap(k=>k.startsWith('lives/')?lives[k.split('/')[1]].aliases:[])
    return {text:normal([a.title,a.maker,a.date,a.collection,a.alt,a.licence,...keys.map(nameFor),...aliases].join(' ')),
      html:`<article class="credit plate-credit">${picture(id,true)}
        <div><h2>${act('art',esc(a.title),'text-link',id,'aria-haspopup="dialog"')}</h2>
          <p>${esc(a.maker)}, ${esc(a.date)}. ${esc(a.collection)}</p>
          <div class="meta">${a.licenceUrl?ext(a.licenceUrl,esc(a.licence),'under'):esc(a.licence)} · ${ext(a.url,'Collection record','under')} · Checked ${date(a.checked)}</div>
          <div class="credit-context">${context(keys)}</div>
        </div></article>`}
  })
}
function texts():Credit[]{
  const related=new Map<string,string[]>()
  for(const id of readings){
    const local=reading(id).local
    if(!local)continue
    const [file]=local
    if(!related.has(file))related.set(file,[])
    related.get(file)!.push(id)
  }
  return Object.entries(credits).map(([file,credit])=>{
    const ids=related.get(file)!
    const first=ids.find(id=>reading(id).local![1]===0)??ids[0]
    const r=reading(first)
    const key=Object.hasOwn(sources,file+'Original')?file+'Original':r.source
    const s=sources[key]
    const works=[...new Set(ids.filter(id=>stops[id]).map(id=>stops[id].book))]
    const names=[...new Set(ids.map(id=>personFor(id)).filter(p=>!!p))]
    const title=s.title
    const attribution=[s.by,...names.map(p=>p.name).filter(n=>n!==s.by)].join(' · ')
    return {title,text:normal([title,s.by,s.language,s.edition,credit,...names.flatMap(p=>[p.name,...p.aliases]),...ids.map(id=>nameFor('read/'+id))].join(' ')),
      html:`<article class="credit">
        <h2>${link('read/'+first,arrowTitle(title))}</h2>
        <div class="meta">${esc(attribution)}</div>
        <p>${esc(credit)} ${licenceLink(file)}</p>
        <div class="meta">${ext(sourceHref(key,key===r.source?r.anchor:undefined),esc(origin(key)),'under')} · ${esc(s.language)} · Checked ${date(s.checked)}</div>
        <div class="credit-context">${works.map(id=>link('books/'+id,'Whole work · '+guides[id].length+' sittings','under')).join('')}${act('reading-source','Edition &amp; directions','under',first,'aria-haspopup="dialog"')}</div>
      </article>`}
  }).sort((a,b)=>a.title.localeCompare(b.title,'en'))
}

export type Register='texts'|'plates'
const indexes:Partial<Record<Register,Credit[]>>={}
export function creditList(section:Register,query:string){
  const words=normal(query).split(' ')
  const index=indexes[section]??=(section==='texts'?texts():illustrations())
  const entries=index.filter(entry=>words.every(word=>entry.text.includes(word)))
  return `<div role="status" class="count">${entries.length} ${entries.length===1?'credit':'credits'}</div>`+
    (entries.map(e=>e.html).join('')||'<p>No matching credits. Try one name or a word from a title.</p>')
}
export function register(section:Register,query=''){
  const text=section==='texts'
  const intro=text?`<p>These are the texts set here for reading. Select a title for a first passage. See the ${inline('books/here','books you can read from beginning to end here')}. The ${inline('books','full catalogue')} also includes editions to read elsewhere.</p>
    <p>The guide and its new English translations were prepared with AI. A translation made here is a reading aid, open to correction. Where it follows an older translation, as in ${inline('lives/dositheos','Dositheos')}, we name the language in between. For work that turns on a particular word, compare the cited text and a scholarly edition.</p>
    <p>Free access to a book need not include permission to reprint it. The copies linked here may have different conditions of use. Follow the credit to the edition you wish to quote.</p>`
    :`<p>A likeness, a place, a page in someone’s hand. The captions distinguish them. Open a picture and touch the detail you want to see. Or choose Enlarge and use the arrow keys. The links below each credit lead back to the reading.</p>
       <p>Try ${act('art','Gemma’s handwriting','passage-link','geHand','aria-haspopup="dialog"')}. The photograph is described as a diary. Compare the lines with ${ext(sourceHref('geClergy2','bd'),'paragraph 32','passage-link')} of her autobiography.</p>`
  const label=text?'Search texts, authors and translators':'Search illustrations, artists and collections'
  return `<div class="narrow credit-index">
    ${titlePage(heading(text?'Reading copies':'Plates'),text?'Texts &amp; translations':'The illustrations')}
    <div class="prose">${intro}</div>
    <label class="search-field">${icon('search')}<input type="search" id="credit-query" data-kind="${section}" aria-label="${label}" value="${esc(query)}" placeholder="${text?'Title, author, translator…':'Title, artist, saint, collection…'}"></label>
    <div id="credit-list">${creditList(section,query)}</div>
  </div>`
}
