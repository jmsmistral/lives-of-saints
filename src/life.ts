import {companionForBook} from '../content/companions.ts'
import {portraits} from '../content/portraits.ts'
import {margins} from '../content/margins.ts'
import {credits, bylines, readingByline, plates, beforeText, licences, originals, textualNotes} from '../content/local.ts'
import type {Person, Reading} from '../content/model.ts'
import {books, comparison, distinctWorks, evenings, extras, guides, lives, pairs, paths, personFor, reading, routes, sourceHref, sources, stopId, stops, passageBooks, type Visit} from '../content/library.ts'
import {act, arrowTitle, bookLine, divider, editorialLine, esc, evidence, ext, goSource, licenceLink, lifeDates, link, locator, mark, note, pairFor, pairLink, paras, passageList, reflection, personLink, picture, readingMeta, recognition, roman, save, smallAction, sourceLinks, status, titlePage, tools} from './shared.ts'
import {icon, flourish, compass} from './icons.ts'
import {printEdition,printReference} from './print.ts'
import {pathEnd,pathHeading,pathNav} from './journeys.ts'
import {reader} from './store.ts'
import {termsFor,lookupButton} from './practices.ts'

function firstLine(p:Person) {
  const parent=p.community?link('lives/companion','Companion shelf'):link('lives','Lives')
  return `<div class="kicker">${parent} <i></i><span>${esc(p.community||p.place).replaceAll(' ·','&nbsp;·')}</span></div>`
}
export function nextEvening(id:string){
  const ix=evenings.indexOf(id)
  if(ix<0)return ''
  if(ix===evenings.length-1)return link('read/return','Return to Antony '+icon('arrow'),'under')
  const next=evenings[ix+1]
  return link('read/'+next,arrowTitle('Next reading · '+lives[next].title))
}
function relatedBooks(p:Person){
  const count=distinctWorks(p.books)
  if(!count)return ''
  return link('books/saint/'+p.id,count+(count===1?' related book':' related books'),'under related-books')
}
function wholeWork(p:Person){
  const short=passageBooks[p.id]
  const book=guides[short]?short:p.deeper[0]
  const b=books[book]
  if(!guides[book])return ''
  const subject=companionForBook[book]
  let kind=book===short?(b.genre==='Life'?'The whole Life':'The whole work'):'Whole-book guide'
  if(book==='brigit')kind='The whole sermon'
  if(b.genre==='Life'&&subject&&subject!==p.id)kind='The Life of '+esc(lives[subject].name)
  return link('books/'+book,kind+' · '+guides[book].length+' sittings '+icon('arrow'),'under')
}
export function front(p:Person) {
  const {id,reading:r}=p, key='lives/'+id, portrait=portraits[id]
  return `<section class="spread ${p.art?'':'unillustrated'}">
    <div class="opening">
      ${firstLine(p)}
      <h1 class="${p.name.length>20?'long-name':''}">${esc(p.name)}</h1>
      <div class="life-context">${lifeDates(p)}${relatedBooks(p)}</div>
      ${p.community?`<p class="meta">${esc(p.place)}</p>`:''}
      <div class="scene" id="portrait">${id==='antony'?'<img class="bee" src="./bee.svg" alt="">':''}${paras([portrait.opening,portrait.legacy])}</div>
      <div class="portrait-tools actions">${save(key)}${note(key)}${act('jump','Sources','under','evidence')}</div>
      <div class="portrait-reading">
        <div class="kicker">${evenings.includes(id)?'The first evenings':'A first reading'}</div>
        <h2>${link('read/'+id,arrowTitle(p.title))}</h2>
        <div class="duration">${readingMeta(r)}${status('read/'+id)}</div>
        ${wholeWork(p)}
      </div>
    </div>
    ${p.art?picture(p.art):''}
  </section>`
}
function related(id:string) {
  const p=lives[id], [book,why]=p.deeper,[other,reason]=p.next
  const b=books[book], person=lives[other]
  return `<div class="related">
    <article>${b.art?picture(b.art,true):''}<div><div class="kicker">${guides[book]?'Read the whole book':'Recommended book'}</div>
      <h2>${link('books/'+book,arrowTitle(b.title))}</h2><p>${esc(why)}</p>${printReference(book)}</div></article>
    <article>${person.art?picture(person.art,true):''}<div><div class="kicker">${person.discovery?'A life to discover':'Another life'}</div>
      <h2>${personLink(other)}</h2>${lifeDates(person)}<p>${esc(reason)}</p>${printReference(person.reading)}</div></article></div>`
}
function furtherPassages(p:Person){
  const focus=p.deeper[2]
  const refs=Object.entries(extras).filter(([key,r])=>r.person===p.id&&key!=='return')
  refs.sort(([a],[b])=>Number(b===focus)-Number(a===focus))
  return passageList(refs.map(([id])=>id),'Further reading',refs.length)
}
export function home(){
  const here=(key:string,title:string)=>link(key,title,'passage-link')
  return `<article class="wrap home">
    <header>
      <h1>In the Company <i>of</i> Saints</h1>
      <p>A library of Catholic and Orthodox lives, letters and prayers. Read the saints’ own words alongside the memories of others. What did a life with God look like to the people who shared a house, a meal or a day’s work with them?</p>
    </header>
    ${divider}
    <div class="guide">
      <section>
        <h2>How to read a life</h2>
        <p>Begin with ${here('paths/first-evenings','The first evenings')}. Fourteen lives are arranged in pairs. Each pair shares a question. Take one life at a time.</p>
        <p>Choose a name for a portrait, feast days, books and sources. Choose a reading title for the passage and its <i>Post-passage reflection</i>. Both are on the same page. Where the original opens elsewhere, a retelling and a link to the source let you read either way.</p>
        <p>The small numbers in the essay lead to its sources. Look on the life page for <i>Further reading</i>. Once you’ve read both lives, choose <i>Read together</i> to see the two scenes side by side.</p>
      </section>
      <section>
        <h2>Finding your way</h2>
        <p>In ${here('paths','Paths')}, follow one question or plan ${here('paths/year','a year of reading')}. Search ${here('lives','Lives')} by name, place or occupation, or choose <i>Less familiar lives</i>.</p>
        <p>The count beside a saint’s dates opens their list in ${here('books','Books')}. There you can compare editions or read a whole work in sittings. Look up unfamiliar words and ways of prayer in ${here('practices','Practices')}. ${here('about','About')} explains how the lives were chosen.</p>
        <p>In ${here('shelf','My Shelf')}, the <i>Reading Tracker</i> lists each passage you open as <i>Started</i>. Choose <i>Mark as completed</i> at the end. ${here('shelf/saved','Saved Titles')} and ${here('shelf/notes','Notes &amp; Bookmarks')} stay in this browser.</p>
      </section>
    </div>
    <p class="guide-tools">Use the magnifying glass to search the library and <i>Aa</i> to adjust the type, switch themes or read quietly.</p>
  </article>`
}
function reference(p:Person,i:number,heading:string) {
  const sections=margins[p.id]
  if(!sections[i].length)return ''
  const n=sections.slice(0,i+1).filter(refs=>refs.length).length
  return act('margin',String(n),'ref',p.id,`data-section="${i}" aria-label="Note ${n} · Sources for ${esc(heading)}" aria-haspopup="dialog"`)
}
export function life(p:Person){
  const further=furtherPassages(p)
  return `<div class="wrap portrait">${front(p)}
    ${divider}
    <div class="essay">
      <aside aria-label="Commemorations">
        <div class="marginal feast-days"><h2 class="kicker">Feast days</h2>${recognition(p)}</div>
        ${termsFor(p)}
      </aside>
      <article class="prose">
        ${p.discovery?`<section class="discovery"><h2 class="kicker">Why this life?</h2><p>${esc(p.discovery)}</p></section>`:''}
        <section id="life-books" tabindex="-1"><h2 class="kicker">Books</h2>${p.books.map(id=>bookLine(id,id===p.deeper[0]?p.deeper[1]:undefined)).join('')}</section>
        ${further?`<div id="further" tabindex="-1">${further}</div>`:''}
        <section id="evidence" tabindex="-1"><h2 class="kicker">Sources</h2>${evidence(p,false)}</section>
      </article>
      <aside class="right-margin" aria-label="Life and reading">
        <div class="marginal"><div class="kicker">In this life</div>
          ${act('jump','Books','under','life-books')}
          ${further?act('jump','Further reading','under','further'):''}
          ${act('jump','Sources','under','evidence')}
          ${link('read/'+p.id,'Read the passage','under')}
        </div>
      </aside>
    </div>
    ${divider}<div class="closing">${link('lives','All lives','under')}${personLink(p.next[0],'Another life · '+lives[p.next[0]].name)}</div>
  </div>`
}
function study(p:Person){
  return `${divider}
    <article id="after" tabindex="-1" class="study prose">
      <h2 class="kicker">Post-passage reflection</h2>
      <div class="bridge"><p>${esc(portraits[p.id].bridge)}</p><p><i>${esc(p.question)}</i></p></div>
      ${p.sections.map(([head,...pp],i)=>`<section id="section-${i}"><h3>${esc(head)}${reference(p,i,head)}</h3>${reflection(pp)}</section>`).join('')}
      <div class="suggestion"><span class="kicker">For this evening · A suggestion</span>${reflection([p.response])}</div>
    </article>`
}
function readingCitation(r:Reading){
  const s=sources[r.source]
  return `<div class="meta reading-citation"><b>${esc(s.by)}</b>&nbsp;· <cite>${esc(s.title)}</cite>&nbsp;· <span>${locator(r.span,s.title)}</span></div>`
}
export function together(id:string) {
  const pair=comparison(id)!, path=paths[id]
  const key=path?'paths/'+id:'paths/first-evenings'
  const second=pair.passages[1][0], route=routes[id]
  const next=path?route.steps[route.steps.findIndex(s=>s.read===second)+1]:undefined
  const onward=next?link(next.key,'Continue the path '+icon('arrow'),'outline'):nextEvening(second)
  return `<div class="wrap compare">${titlePage('<span>'+link(key,esc(path?.title??'The first evenings'))+'&nbsp;· Read&nbsp;together</span>',esc(pair.theme))}
    <div class="parallel">${pair.passages.map(([read,moment])=>{
      const p=personFor(read)!, r=reading(read)
      return `<article>${p.art?picture(p.art,true):flourish}<h2>${link('lives/'+p.id,esc(p.name))}</h2>
      ${lifeDates(p)}
      <p class="prose">${esc(moment)}</p>
      ${readingCitation(r)}
      ${printEdition(r)}<div class="actions">${link((path?key+'/':'read/')+read,'Reopen passage','under')}${act('reading-source','Source','under',read)}${note('read/'+read)}${status('read/'+read)}</div>
      </article>`
    }).join('')}</div>
    ${divider}
    <div class="together"><h2>${esc(pair.question)}</h2><p>${esc(pair.bridge)}</p>
    ${id==='who-receives'?link('read/king','Read Matthew 25:35–40 '+icon('arrow'),'under'):''}
    ${tools('together/'+id)}<small>Both scenes are editorial retellings.</small></div>
    <div class="closing">${onward}${link(key,'Reading order','under')}</div>
    </div>`
}
function eveningEntry(id:string){
  const p=lives[id]
  return `<div class="evening">
    <span class="number">${roman(evenings.indexOf(id)+1)}</span>
    <div>
      <h3>${link('lives/'+id,esc(p.name))}</h3>
      ${lifeDates(p)}
      <p class="evening-passage"><span class="meta">Passage reading</span> ${link('read/'+id,esc(p.title),'passage-link')}</p>
      ${readingCitation(p.reading)}
    </div>
    <span class="meta">${p.reading.minutes} min${status('read/'+id)}</span>
  </div>`
}
export function firstEvenings(){
  return `<div class="wrap path">
    <header class="path-head">
      <div>${pathHeading('first-evenings','Seven pairs of lives')}
        <div class="prose">
          <p>Choose a name for the life or a reading title for the passage. All the texts are free.</p>
          <p>The <i>Post-passage reflection</i> follows the text on the same page. After both readings, choose <i>Read together</i> to compare them.</p>
        </div>
        <div class="actions">${act('print','Print order','under')}</div>
      </div>${picture('wilderness')}
    </header>
    ${divider}
    <div class="narrow">
    ${pairs.map((pair,i)=>`<section class="pair-row" id="pair-${i+1}"><div class="kicker">Pair ${roman(i+1)}</div><h2>${pair.theme}</h2>
      <p>${esc(pair.question)}</p>
      ${pair.people.map(eveningEntry).join('')}
      ${pairLink(pair.people[0])}</section>`).join('')}
    <div class="closing">${tools('paths/first-evenings')}${link('paths',icon('back')+' Other paths','under')}</div>
    ${extras.return?`<div class="closing">${link('read/return','One last visit to Antony '+icon('arrow'),'button')}</div>`:''}
    </div>
    </div>`
}
function nextPart(id:string) {
  const rec=stops[id]
  if(!rec) return ''
  const {book,index}=rec, next=guides[book][index+1]
  return `<div class="closing">${next?link('read/'+stopId(book,index+1),'Next · '+esc(next.title)+' '+icon('arrow'),'button'):mark('books/'+book)}
    ${link('books/'+book,'Contents','under')}</div>`
}
// Sources beside a passage opened elsewhere would otherwise be visible only
// in the edition dialog. In the local texts the notes sit beside the words.
function comparisons(r:Reading){
  if(r.local||!r.references?.length)return ''
  const links=r.references.map(([id,label,at])=>{
    const {access}=sources[id]
    const linkText=esc(label)+(access==='Free'?'':' · '+access)
    return ext(sourceHref(id,at),linkText,'under')
  })
  return `<div class="collation further" role="group" aria-label="For comparison">${links.join('')}</div>`
}
export function passage(id:string,visit?:Visit){
  const r=reading(id), p=personFor(id), rec=stops[id], s=sources[r.source], key='read/'+id
  const skip=rec?.part.skip, skipKey=skip&&(visit?.route.steps.find(x=>x.read===skip[0])?.key??'read/'+skip[0])
  const title=rec?.part.title??extras[id]?.title??p?.title
  const book=passageBooks[id]
  const whole=guides[book]?.some(x=>x.reading.source===r.source)
  const volume=rec&&books[rec.book]
  const bookTitle=volume&&(volume.subtitleLang?volume.title.split(' · ')[0]:volume.title)
  const evening=(evenings.includes(id)||id==='return')&&!visit
  const sequence=evening?link('paths/first-evenings','The First Evenings','text-link evening-series'):''
  const signed=r.local&&!rec&&!evening&&p?.name===s.by
  const parent=rec?link('books/'+rec.book,esc(bookTitle).replaceAll(' ·','&nbsp;·'))+
    '<span class="sitting">'+(rec.index+1)+' of '+guides[rec.book].length+'</span>':p?link('lives/'+p.id,(signed?'By ':'')+esc(p.name))+lifeDates(p):''
  const portrait=lives[id]&&portraits[id]
  const lifeLabel=p?'Read about '+esc(p.name):''
  const local=r.local, lead=beforeText(r), firstNote=reader.items['read/antony']?.note
  const besideTitle=rec&&bookTitle===s.title?'':s.title
  const citation=rec&&bookTitle===s.title?esc(rec.part.movement):`<cite>${esc(s.title).replaceAll(' ·','&nbsp;·')}</cite>`
  const directions=`<div class="duration">${readingMeta(r)}${act('reading-source','Edition &amp; directions','under',id)}${lookupButton(id)}${status(key)}</div>`
  const retold=portrait?.retelling
  const original=retold?goSource(r,'Open original passage','under'):''
  const reflectionGuide=portrait||id==='return'?`<div class="reading-guide">${r.lead?'':original}${act('jump','Post-passage reflection '+icon('arrow'),'under','after')}</div>`:''
  const context=portrait?.before??(id==='return'?'In the opening reading Antony walked from house to house in search of teachers. Athanasius now brings us to a deserted fort. Friends have been delivering bread to Antony there for nearly twenty years. The people at the door want more than a glimpse of him.':'')
  const introduction=`${context?`<section class="reading-context" id="before"><h2 class="kicker">Before you read</h2><p>${esc(context)}</p></section>`:''}${lead?`<p class="before-text">${editorialLine(lead)}</p>`:''}`
  return `<div class="narrow reader">
    ${visit?pathNav(visit):''}
    ${titlePage(sequence+parent,esc(title))}
    ${local||retold?`<div class="local-head"><p>${signed?'':esc(s.by)+'&nbsp;· '}${citation}&nbsp;· ${locator(r.span,besideTitle)}</p>
      ${directions}${reflectionGuide}</div>
      <div class="rail">${save(key)}${note(key)}${smallAction('copy','Copy passage link','copy',key)}</div>`:`<div class="band"><div>${esc(s.by)}&nbsp;· ${citation}</div>
      <div class="locator">${locator(r.span,besideTitle)}</div>
      ${directions}
      ${introduction}<p>${esc(r.cue)}</p>
      ${skip&&skipKey?`<p>${link(skipKey,esc(skip[1]),'under')}</p>`:''}
      <div class="actions">${!local?goSource(r):''}${save(key)}${note(key)}${smallAction('copy','Copy passage link','copy',key)}</div>
    </div>`}
    ${printEdition(r)}
    ${local||retold?introduction:''}
    ${retold?`<article class="retelling prose">
      <h2 class="kicker">The passage · An editorial retelling</h2>
      ${paras(retold.split('\n'))}
      </article>
      <div class="band edition"><div>${citation} · ${locator(r.span,besideTitle)}</div>
        <p>${esc(r.cue)}</p>${original}${comparisons(r)}
      </div>`:''}
    ${local&&skip&&skipKey?`<p>${link(skipKey,esc(skip[1]),'under')}</p>`:''}
    ${local?`<article class="original prose" aria-label="Source text" aria-busy="true"><p class="opening-text" role="status">Opening the text…</p>${goSource(r,'Open the reference edition','under')}</article>`:''}
    ${r.second&&local?'<div class="second-reading">':''}
    ${r.second?`<div class="band"><div>${esc(sources[r.second.source].by)} · ${locator(r.second.span)}</div><p>${esc(r.second.cue)}</p>${printEdition({...r.second,minutes:0})}${goSource(r.second,r.second.action?undefined:'Open second text')}</div>`:''}
    ${r.second&&local?'</div>':''}
    ${portrait?study(lives[id]):''}
    ${!local&&p&&!portrait?`<div class="prompt"><div class="kicker">As you read</div>${reflection([extras[id]?.note||p.question])}${comparisons(r)}</div>`:''}
    ${rec?`<div class="suggestion"><span class="kicker">A place to pause</span><p>${editorialLine(rec.part.pause)}</p>${comparisons(r)}</div>`:''}
    ${id==='return'?`${divider}
      <article id="after" tabindex="-1" class="study prose">
        <h2 class="kicker">Post-passage reflection</h2>
        <div class="bridge"><p>The visitors to the fort have found a man able to meet grief and settle quarrels. Athanasius now asks us to judge the hidden years by what becomes possible between people when the door opens.</p></div>
        ${reflection([extras.return.note])}
      </article>`:extras[id]&&local?`<div class="suggestion"><span class="kicker">Post-passage reflection</span>${reflection([extras[id].note])}</div>`:''}
    ${id==='return'?`<div class="private">${firstNote?`<details><summary>Your first note</summary><p class="personal">${esc(firstNote)}</p></details>`:act('note','Revisit your first note','under','read/antony')}</div>${visit?'':`<p>${link('books','Choose a whole Life '+icon('arrow'))}</p>`}`:''}
    <div class="actions finish">${mark(key)}${note(key)}${book&&!rec?link('books/'+book,(whole?'The whole work':guides[book]?'Related guide':'Related book')+' '+icon('arrow'),'under'):''}</div>
    ${visit?pathEnd(visit):''}
    ${p?`<div class="closing see-life">${link('lives/'+p.id,lifeLabel,'under')}${pairLink(p.id)}${!visit&&id!=='return'?nextEvening(p.id):''}</div>`:visit?`<div class="closing">${link('books/'+rec.book,'The book','under')}</div>`:nextPart(id)}
    ${local?`<div class="reading-tools" role="group" aria-label="Reading tools" hidden>
      ${note(key)}
      ${act('reading-source','Edition','tool',id,'aria-haspopup="dialog"')}
      ${act('lookup','Terms','tool',id,'aria-haspopup="dialog"')}
      ${act('settings','Aa','settings-button','','aria-label="Reading settings" aria-haspopup="dialog"')}
      ${smallAction('hide-tools','Hide reading tools','close')}
    </div>`:''}
    <details><summary>Sources for this passage</summary>${sourceLinks(r)}</details>
    ${portrait&&!visit?divider+related(id):''}
  </div>`
}
// The journal resets its asterisk on every printed page. Number the calls
// within each section and keep the two languages independently navigable.
function journalCopy(body:string,index:number,lang:'en'|'ru'){
  const year=index<26?1882:1883
  const key=`printed-${index}-${lang}-`
  const mark=lang==='ru'?'*)':'*'
  const language=lang==='ru'?'Russian':'English'
  let calls=0,notes=0
  return body.split(/\n+/).map(line=>{
    if(line.startsWith(mark+' ')){
      const id=key+(++notes)
      return `<div class="printed-note" id="${id}" role="note" tabindex="-1">
        <div class="printed-head" lang="en"><span>${year} · Printed note ${notes}</span>
        <button type="button" class="under" data-action="jump" data-key="${id}-origin" aria-label="Back to the text at note ${notes} in ${language}">Back to the text</button></div>
        <p>${esc(line.slice(mark.length+1))}</p></div>`
    }
    const paragraph=esc(line).replace(/ ?\*\)?/g,()=>{
      const id=key+(++calls)
      return `&#8288;<sup class="printed-call"><button type="button" lang="en" data-action="jump" data-key="${id}" id="${id}-origin" aria-label="Read note ${calls} of ${year} in ${language}">${calls}</button></sup>`
    })
    return '<p>'+paragraph+'</p>'
  }).join('')
}
function verseCopy(body:string,firstLine?:number) {
  let number=firstLine??0
  return body.split(/\n\n/).map(stanza=>{
    if(!firstLine&&!stanza.includes('\n'))return '<p>'+esc(stanza)+'</p>'
    const lines=stanza.split('\n').map(line=>{
      const mark=number&&number%5===0?` data-verse="${number}"`:''
      if(firstLine)number++
      return `<span${mark}>${esc(line).replaceAll(' · ','&#8239;· ')}</span>`
    })
    return `<p class="stanza${firstLine?' numbered':''}">${lines.join('\n')}</p>`
  }).join('')
}
function readingCopy(key:string,body:string,heading:string,index:number) {
  if(key==='spiritual-son')return journalCopy(body,index,'en')
  if(key==='castle'){
    if(/^[IV]+\.[ivx]+$/.test(heading))return '<p class="chapter-argument">'+esc(body)+'</p>'
    if(body.startsWith('IHS\n'))return '<p class="monogram">IHS</p>'+paras(body.slice(4).split('\n'))
  }
  if(['own-life','affairs','silence','pitra','canticle','assisi','confessions','mac','cassino','brigit','ostia'].includes(key))return verseCopy(body)
  const lines=body.split(/\n+/)
  if((key==='mart'&&index>0)||(key==='martEp'&&lines[0].startsWith('Letter '))){
    const title=lines.splice(0,key==='mart'?1:2)
    return '<p class="chapter-argument">'+title.map(esc).join('<br>')+'</p>'+paras(lines)
  }
  if(key!=='gkc')return paras(lines)
  // Preserve emphasis and the one four-line stanza. All transcription text is escaped first.
  const html=[]
  for(let i=0;i<lines.length;){
    const n=lines[i].startsWith("'Of Courtesy,")?4:1
    const text=lines.slice(i,i+n).map(esc).join('<br>')
    html.push('<p>'+text.replace(/‹([^‹›]+)›/g,'<i>$1</i>')+'</p>')
    i+=n
  }
  return html.join('')
}
function textualNote(key:string,index:number) {
  const note=textualNotes[key]?.[index]
  if(!note)return ''
  const copies=note[2]?.map(([id,title,anchor])=>ext(sourceHref(id,anchor),esc(title),'under')).join('')
  return `<details class="textual-note"><summary>${esc(note[0])}</summary>${reflection(note[1].split(/\n\n+/))}${key==='judgement'&&index===8?compass:''}${copies?`<div class="collation">${copies}</div>`:''}</details>`
}
type ReadingSection=[heading:string, copy:string, parallel?:string]
// The compact headings belong to the transcriptions. Expand only their
// editorial labels, keeping the text and the section anchors intact.
function readingHeading(key:string,head:string){
  const unit=key==='castle'?'Paragraph':'Section'
  const label=head.replace(/§§?(?=\d)/g,sign=>unit+(sign==='§§'?'s ':' '))
  const detail=(s:string)=>`<span class="division">${esc(s)}</span>`
  const [first,second]=label.split(' · ')
  let title
  if(second&&(key==='ter'||key==='castle')){
    title=detail(first)+' '+esc(second)
  }else if(key==='matthew-50'){
    const [section,part]=label.split('\u2002')
    title=detail(section)+' Reading '+esc(part)
  }else if(second&&(key==='mandra'||key==='teleda')){
    // Where the Greek is absent the page reference is part of the heading.
    title=esc(first)+' '+detail((/[–,]/.test(second)?'pp. ':'p. ')+second)
  }
  const inset=!title&&head.length>10
  return `<h3 class="${inset?'inset':''}">${title??esc(label)}</h3>`
}
function parallelText(key:string,copy:string,location:string,index:number,heading:string){
  const [lang,language,label]=originals[key]
  // The working English has its own line breaks. Number the printed Greek alone.
  const numbered=key==='own-life'||key==='affairs'||key==='silence'
  const first=numbered?Number(heading.match(/\bLines (\d+)/)?.[1]):undefined
  const verse=numbered||key==='ostia'||key==='naz-epigrams'||key==='naz-siblings'||key==='naz-nets'||key==='pitra'||key==='brigit'||key==='laud'||key==='cassino'||(key==='aldhelm'&&index===1)
  const unit=(Array.isArray(label)?label[index]:label)+(/[–,]/.test(location)?'s':'')
  // The six lines on the stone are a reading in their own right.
  return `<details class="parallel-text"${key==='ostia'?' open':''}><summary>${language} · ${unit} ${locator(location)}</summary><div lang="${lang}">${key==='spiritual-son'?journalCopy(copy,index,'ru'):verse?verseCopy(copy,first):paras(copy.split(/\n+/))}</div></details>`
}
// One section at a time so the printed locator, notes, illustrations and
// a returning reader’s position refer to the same numbered text.
export function readingHtml(r:Reading,text:ReadingSection[]){
  const [key,from,to]=r.local!
  const src=sources[key+'Original']??sources[r.source]
  const selected=text.slice(from,to+1)
  if(selected.length!==to-from+1||selected.some(([head,body])=>!head||!body))throw new Error('Incomplete reading')
  return `<header class="source-heading"><h2 class="kicker">Source text</h2><small class="byline">${esc(readingByline(r))}${licences[key]?' · '+licenceLink(key):''}</small></header>`+
    selected.map(([title,body,parallel],i)=>{
      const [head,location]=parallel?title.split(' · '):[title,'']
      const n=i+from
      const fold=r.intervening
      return `${fold?.[0]===n?`<details id="intervening" class="intervening"><summary>${esc(fold[2])}</summary>`:''}
        <section id="text-${n}">${readingHeading(key,head)}${readingCopy(key,body,head,n)}${parallel?parallelText(key,parallel,location,n,head):''}${textualNote(key,n)}${picture(plates[key]?.[n]||'',false,true)}</section>
        ${fold?.[1]===n?'</details>':''}`
    }).join('')+
    `<div class="source-end">${bylines[key]?`<small class="print-only">${esc(credits[key])}</small>`:''}${flourish}<div class="meta">End of this reading</div>${src.url!==sources[r.source].url?ext(src.url,'Transcription and notes','under'):''} ${goSource(r,'Reference edition','under')}</div>`
}
export async function loadText(r:Reading,request:AbortController) {
  const node=document.querySelector<HTMLElement>('.original')
  if(!node||!r.local)return
  const timeout=window.setTimeout(()=>request.abort(),15_000)
  try{
    const response=await fetch('./text/'+r.local[0]+'.json',{signal:request.signal})
    if(!response.ok)throw new Error('Reading unavailable')
    const text:ReadingSection[]=await response.json()
    if(!node.isConnected)return
    node.innerHTML=readingHtml(r,text)
  }catch{
    if(!node.isConnected)return
    node.classList.add('unavailable')
    node.innerHTML=`<p role="alert">The reading copy could not be opened. Your reading position is unchanged.</p>
      <p class="directions">${esc(r.cue)}</p>
      <div class="actions">${act('retry','Try again','outline')}${goSource(r,'Open the reference edition','under')}</div>`
  }finally{
    clearTimeout(timeout)
    node.setAttribute('aria-busy','false')
  }
}
