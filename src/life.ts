import {companionForBook} from '../content/companions.ts'
import {margins} from '../content/margins.ts'
import {credits, bylines, readingByline, plates, beforeText, licences, originals, textualNotes} from '../content/local.ts'
import type {Person, Reading} from '../content/model.ts'
import {art, books, comparison, evenings, extras, guides, lives, nameFor, pairs, paths, people, personFor, reading, routes, sourceHref, sources, stopId, stops, visitFor, passageBooks, type Visit} from '../content/library.ts'
import {act, arrowTitle, divider, editorialLine, esc, evidence, ext, goSource, licenceLink, link, locator, mark, note, pairLink, paras, passageList, reflection, personLink, picture, readingMeta, recognition, roman, save, smallAction, sourceLinks, titlePage, tools} from './shared.ts'
import {icon, flourish, compass} from './icons.ts'
import {printEdition,printReference} from './print.ts'
import {pathEnd,pathNav,resumeLine} from './journeys.ts'
import {reader} from './store.ts'
import {termsFor,lookupButton} from './practices.ts'

function firstLine(p:Person) {
  const n=evenings.indexOf(p.id)
  if(p.community)return `<div class="kicker">${link('lives/companion','Companion shelf')} <i></i><span>${esc(p.community)}</span></div>`
  if(n<0)return `<div class="kicker">${link('lives','Lives')} <i></i><span>${esc(p.place).replaceAll(' ·','&nbsp;·')}&nbsp;· ${esc(p.dates).replaceAll(' ·','&nbsp;·').replace(/\b([cd])\. /g,'$1.&nbsp;')}</span></div>`
  return `<div class="kicker">${link('paths/first-evenings','The first evenings')} <i></i> ${roman(n+1)} of ${roman(evenings.length)}</div>`
}
export function nextEvening(id:string){
  const ix=evenings.indexOf(id)
  if(ix<0)return ''
  if(ix===evenings.length-1)return extras.return?link('read/return','Return to Antony '+icon('arrow'),'under'):''
  return personLink(evenings[ix+1],'Next · '+lives[evenings[ix+1]].name)
}
function longer(p:Person){
  const short=passageBooks[p.id]
  const book=guides[short]?short:p.deeper[0]
  const b=books[book]
  if(!guides[book])return link('books/'+book,'A book to follow '+icon('arrow'),'under')
  const subject=companionForBook[book]
  let kind=book===short?(b.genre==='Life'?'The whole Life':'The whole work'):'Whole-book guide'
  if(book==='brigit')kind='The whole sermon'
  if(b.genre==='Life'&&subject&&subject!==p.id)kind='The Life of '+esc(lives[subject].name)
  return link('books/'+book,kind+' · '+guides[book].length+' sittings '+icon('arrow'),'under')
}
export function front(p:Person,resuming=false) {
  const {id,reading:r}=p, s=sources[r.source], key='read/'+id
  const idx=evenings.indexOf(id)
  const altName=id==='antony'?'Athanasius':s.by
  const next=evenings[idx+1]
  return `<section class="spread ${p.art?'':'unillustrated'}">
    <div class="opening">
      ${resuming?`<div class="kicker">Your place <i></i> ${link('lives/'+id,'The life')}</div>`:firstLine(p)}
      <h1 class="${p.name.length>20?'long-name':''}">${esc(p.name)}</h1>
      <p class="subtitle">${esc(p.title)}</p>
      <div class="scene">${id==='antony'?'<img class="bee" src="./bee.svg" alt="">':''}<p>${esc(p.scene)}</p></div>
      <p class="question">${esc(p.question)}</p>
      <div class="reading-ticket">${printEdition(r)}
        <div class="rubric">${icon('book')}<span>${esc(altName)}, <cite>${esc(s.title).replaceAll(' ·','&nbsp;·')}</cite>&nbsp;· ${locator(r.span,s.title)}</span></div>
        <div class="duration">${readingMeta(r)}${act('reading-source','Edition &amp; directions','under',id)}</div>
        <div class="actions">
          ${resuming?link(key,'Resume reading '+icon('arrow'),'button'):r.local?link(key,'Read the passage '+icon('arrow'),'button'):goSource(r,'Read the passage')}
          ${save(key)}${note(key)}
        </div>
        ${!r.local?`<p class="directions">${esc(r.cue)}</p>`:''}
        <div class="more">
          ${!r.local?(resuming?goSource(r,'Open passage','under'):link(key,r.second?'Both texts &amp; reading guide':'Reading guide','under')):''}
          ${r.second?goSource(r.second,'Second text','under'):''}
          ${longer(p)}
        </div>
      </div>
    </div>
    ${p.art?picture(p.art):''}
    ${idx>=0?`<div class="page-turn">${idx>0?link('lives/'+evenings[idx-1],icon('prev')+'<span class="sr">Previous evening</span>','turn'):''}${next?link('lives/'+next,icon('next')+'<span class="sr">Next evening</span>','turn'):''}</div>`:''}
  </section>`
}
function related(id:string) {
  const p=lives[id], [book,why]=p.deeper,[other,reason]=p.next
  const b=books[book], person=lives[other]
  return `<div class="related">
    <article>${b.art?picture(b.art,true):''}<div><div class="kicker">${guides[book]?'Read the whole book':'Further reading'}</div>
      <h2>${link('books/'+book,arrowTitle(b.title))}</h2><p>${esc(why)}</p>${printReference(book)}</div></article>
    <article>${person.art?picture(person.art,true):''}<div><div class="kicker">${person.discovery?'A life to discover':'Another life'}</div>
      <h2>${personLink(other)}</h2><p>${esc(reason)}</p>${printReference(person.reading)}</div></article></div>`
}
function furtherPassages(p:Person){
  const focus=p.deeper[2]
  const refs=Object.entries(extras).filter(([key,r])=>r.person===p.id&&key!=='return')
  refs.sort(([a],[b])=>Number(b===focus)-Number(a===focus))
  return passageList(refs.map(([id])=>id),'Read a little further')
}
function lifeForBook(id:string){
  return lives[companionForBook[id]]??people.find(p=>p.books.includes(id))
}
const firstOrder=()=>`<div class="closing">${link('paths/first-evenings','All the first evenings '+icon('arrow'),'under')}</div>`

// A return to a book or a path should carry the particular sitting, including
// its own question and illustration. The text keeps the passage note, while
// the destination remembers which visit to it we were reading.
function reopenReading(last:string,id:string,visit?:Visit){
  const stop=stops[id]
  const b=stop?books[stop.book]:undefined
  const p=personFor(id)??lifeForBook(stop.book)!
  const alternative=lives[p.next[0]]
  const r=reading(id),s=sources[r.source]
  const illustration=b?.art??p.art
  const title=b?b.title.split(' · ')[0]:p.name
  const subtitle=stop?.part.title??extras[id]?.title??p.title
  const prompt=visit?.step.why??stop?.part.pause??extras[id]?.note??p.question
  const back=visit?link('paths/'+visit.route.id,esc(visit.route.title),'under'):stop?link('books/'+stop.book,'Reading order','under'):link('lives/'+p.id,'The life','under')
  const index=stop?'Sitting '+(stop.index+1)+' of '+guides[stop.book].length:
    visit?(visit.step.kind==='return'?'A return':'Reading '+(visit.i+1)+' of '+visit.route.steps.length):'A passage'
  const locatorLine=stop?esc(stop.part.movement):'<cite>'+esc(s.title)+'</cite>'
  const next=visit?visit.route.steps[visit.i+1]?.key:stop&&guides[stop.book][stop.index+1]?'read/'+stopId(stop.book,stop.index+1):undefined
  return `<div class="wrap">
    <section class="spread return-spread ${illustration?'':'unillustrated'}">
      <div class="opening returning">
        <div class="kicker">Your place <i></i> ${index}</div>
        <h1 class="${title.length>20?'long-name':''}">${esc(title)}</h1>
        <p class="subtitle">${esc(subtitle)}</p>
        <div class="return-prompt">${reflection([prompt])}</div>
        <div class="reading-ticket">${printEdition(r)}
          <div class="rubric">${icon('book')}<span>${esc(b?.by??s.by)} · ${locatorLine} · ${locator(r.span,stop?'':s.title)}</span></div>
          <div class="duration">${readingMeta(r)}${act('reading-source','Edition &amp; directions','under',id)}</div>
          <div class="actions">${link(last,'Resume reading '+icon('arrow'),'button')}${save('read/'+id)}${note('read/'+id)}</div>
          <div class="more">${back}${!r.local?goSource(r,'Open passage','under'):''}</div>
        </div>
      </div>
      ${illustration?picture(illustration):''}
    </section>
    <div class="below-actions">
      ${stop?link('lives/'+p.id,'Explore the life · '+esc(p.name),'under'):link('lives/'+p.id+'/after','After reading '+icon('arrow'),'under')}
      ${next?link(next,'Next · '+arrowTitle(nameFor(next)!.split(' · ').at(-1)!),'under'):''}
    </div>
    ${divider}
    <div class="related">
      <article>${p.art&&p.art!==illustration?picture(p.art,true):''}<div><div class="kicker">Inside the life</div>
        <h2>${personLink(p.id)}</h2><p>${esc(p.scene)}</p></div></article>
      <article>${alternative.art?picture(alternative.art,true):''}<div><div class="kicker">${alternative.discovery?'A life to discover':'Another life'}</div>
        <h2>${personLink(alternative.id)}</h2><p>${esc(p.next[1])}</p></div></article>
    </div>
    ${firstOrder()}</div>`
}
export function home(){
  const last=reader.last
  const v=visitFor(last)
  const [type,id]=last.split('/')
  const read=v?.step.read??(type==='read'?id:'')
  if(read&&reading(read)&&(v||Object.hasOwn(stops,read)||Object.hasOwn(extras,read)))return reopenReading(last,read,v)
  const p=(type==='books'?lifeForBook(id):personFor(id))??lives.antony
  const title=nameFor(last)
  const resuming=last==='read/'+p.id
  return `<div class="wrap">${!resuming&&last&&title?`<div class="resume"><div><span class="kicker">Your place</span>${link(last,esc(title))}</div>${link(last,'Resume '+icon('arrow'),'outline')}</div>`:''}
    ${front(p,resuming)}
    <div class="below-actions">${link('lives/'+p.id+'/after','Explore the life '+icon('arrow'),'text-link')}${pairLink(p.id)}</div>
    ${divider}${related(p.id)}
    ${firstOrder()}</div>`
}
function reference(p:Person,i:number,heading:string) {
  const sections=margins[p.id]
  if(!sections[i].length)return ''
  const n=sections.slice(0,i+1).filter(refs=>refs.length).length
  return act('margin',String(n),'ref',p.id,`data-section="${i}" aria-label="Note ${n} · Sources for ${esc(heading)}" aria-haspopup="dialog"`)
}
export function life(p:Person){
  const key='lives/'+p.id, r='read/'+p.id
  return `<div class="wrap">${front(p)}
    <div class="below-actions">${act('after','After reading '+icon('down'))}${pairLink(p.id)}${nextEvening(p.id)}</div>
    ${divider}
    <div id="after" tabindex="-1" class="essay">
      <aside aria-label="The life">
        <div class="marginal"><div class="kicker">The life</div><strong>${esc(p.name)}</strong><div>${p.dates} · ${esc(p.place)}</div>${recognition(p)}${save(key)}${note(key)}</div>
        ${termsFor(p)}
      </aside>
      <article class="prose">
        <div class="kicker">After reading · Editor’s reflection</div>
        ${p.sections.map(([head,...pp],i)=>`<section id="section-${i}"><h2>${esc(head)}${reference(p,i,head)}</h2>${reflection(pp)}</section>`).join('')}
        <div class="suggestion"><span class="kicker">For this evening · A suggestion</span>${reflection([p.response])}</div>
        ${furtherPassages(p)}
        ${p.discovery?`<details><summary>Why this life?</summary><p>${esc(p.discovery)}</p></details>`:''}
        <details id="evidence"><summary>Sources and further reading</summary>${evidence(p)}</details>
        ${tools(r,true)}
      </article>
      <aside class="right-margin" aria-label="The witness"><div class="marginal"><div class="kicker">The witness</div><cite>${esc(sources[p.reading.source].title)}</cite><p>${esc(sources[p.reading.source].by)}</p>${act('evidence','Sources &amp; editions','under',p.id)}<p>${link(r,'Return to the text','under')}</p></div></aside>
    </div>
    ${divider}${related(p.id)}
    <div class="closing">${pairLink(p.id)}${nextEvening(p.id)}</div>
    </div>`
}

export function together(id:string) {
  const pair=comparison(id)!, path=paths[id]
  const key=path?'paths/'+id:'paths/first-evenings'
  const second=pair.passages[1][0], route=routes[id]
  const next=path?route.steps[route.steps.findIndex(s=>s.read===second)+1]:undefined
  const onward=next?link(next.key,'Continue the path '+icon('arrow'),'outline'):nextEvening(second)
  return `<div class="wrap compare">${titlePage('<span>'+link(key,esc(path?.title??'The first evenings'))+'&nbsp;· Read&nbsp;together</span>',esc(pair.theme))}
    <div class="parallel">${pair.passages.map(([read,moment])=>{
      const p=personFor(read)!, r=reading(read), s=sources[r.source]
      return `<article>${p.art?picture(p.art,true):flourish}<h2>${link('lives/'+p.id,esc(p.name))}</h2>
      <p class="prose">${esc(moment)}</p>
      <div class="meta">${esc(s.by)} · <cite>${esc(s.title)}</cite> · ${locator(r.span,s.title)}</div>
      ${printEdition(r)}<div class="actions">${link((path?key+'/':'read/')+read,'Reopen passage','under')}${act('reading-source','Source','under',read)}${note('read/'+read)}</div>
      </article>`
    }).join('')}</div>
    ${divider}
    <div class="together"><h2>${esc(pair.question)}</h2><p>${esc(pair.bridge)}</p>
    ${id==='who-receives'?link('read/king','Read Matthew 25:35–40 '+icon('arrow'),'under'):''}
    ${tools('together/'+id)}<small>Both scenes are editorial retellings.</small></div>
    <div class="closing">${onward}${link(key,'Reading order','under')}</div>
    </div>`
}
export function firstEvenings(){
  return `<div class="narrow">${titlePage(link('paths','Paths')+' · The first evenings','Learning to notice','Read across each pair, in your own time. After the second sitting, bring the two scenes together. All the texts are free.',resumeLine('first-evenings'))}
    ${pairs.map((pair,i)=>`<section class="pair-row" id="pair-${i+1}"><div class="kicker">Pair ${roman(i+1)}</div><h2>${pair.theme}</h2>
      <p>${esc(pair.question)}</p>
      ${pair.people.map(id=>{const p=lives[id];return `<div class="evening"><span class="number">${roman(evenings.indexOf(id)+1)}</span><div><h3>${personLink(id)}</h3><p>${esc(p.title)}</p>${link('read/'+id,esc(sources[p.reading.source].title)+' · '+locator(p.reading.span),'under')}</div><span class="meta">${p.reading.minutes} min</span></div>`}).join('')}
      ${pairLink(pair.people[0])}</section>`).join('')}
    <div class="closing">${tools('paths/first-evenings')}${act('print',icon('print')+' Print order','under')}</div>
    ${extras.return?`<div class="closing">${link('read/return','One last visit to Antony '+icon('arrow'),'button')}</div>`:''}
    </div>`
}
function nextPart(id:string) {
  const rec=stops[id]
  if(!rec) return ''
  const {book,index}=rec, next=guides[book][index+1]
  return `<div class="closing">${next?link('read/'+stopId(book,index+1),'Next · '+esc(next.title)+' '+icon('arrow'),'button'):mark('books/'+book)}
    ${link('books/'+book,'Contents &amp; place','under')}</div>`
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
  const signed=r.local&&!rec&&p?.name===s.by
  const parent=rec?link('books/'+rec.book,esc(bookTitle).replaceAll(' ·','&nbsp;·'))+
    '<span class="sitting">'+(rec.index+1)+' of '+guides[rec.book].length+'</span>':p?link('lives/'+p.id,(signed?'By ':'')+esc(p.name)):''
  const lifeLabel=p&&extras[id]?'Read about '+esc(p.name):'After reading'
  const local=r.local, lead=beforeText(r), firstNote=reader.items['read/antony']?.note
  const besideTitle=rec&&bookTitle===s.title?'':s.title
  const citation=rec&&bookTitle===s.title?esc(rec.part.movement):`<cite>${esc(s.title).replaceAll(' ·','&nbsp;·')}</cite>`
  const introduction=lead?`<p class="before-text">${editorialLine(lead)}</p>`:''
  return `<div class="narrow reader">
    ${visit?pathNav(visit):''}
    ${titlePage(parent,esc(title))}
    ${local?`<div class="local-head"><p>${signed?'':esc(s.by)+'&nbsp;· '}${citation}&nbsp;· ${locator(r.span,besideTitle)}</p>
      <div class="duration">${readingMeta(r)}${act('reading-source','Edition &amp; directions','under',id)}${lookupButton(id)}</div></div>
      <div class="rail">${save(key)}${note(key)}${smallAction('copy','Copy passage link','copy',key)}</div>`:`<div class="band"><div>${esc(s.by)}&nbsp;· ${citation}</div>
      <div class="locator">${locator(r.span,besideTitle)}</div>
      <div class="duration">${readingMeta(r)}${act('reading-source','Edition &amp; directions','under',id)}${lookupButton(id)}</div>
      ${introduction}<p>${esc(r.cue)}</p>
      ${skip&&skipKey?`<p>${link(skipKey,esc(skip[1]),'under')}</p>`:''}
      <div class="actions">${!local?goSource(r):''}${save(key)}${note(key)}${smallAction('copy','Copy passage link','copy',key)}</div>
    </div>`}
    ${printEdition(r)}
    ${local?introduction:''}
    ${local&&skip&&skipKey?`<p>${link(skipKey,esc(skip[1]),'under')}</p>`:''}
    ${local?`<article class="original prose" aria-label="Source text" aria-busy="true"><p class="opening-text" role="status">Opening the text…</p>${goSource(r,'Open the reference edition','under')}</article>`:''}
    ${r.second&&local?'<div class="second-reading">':''}
    ${r.second?`<div class="band"><div>${esc(sources[r.second.source].by)} · ${locator(r.second.span)}</div><p>${esc(r.second.cue)}</p>${printEdition({...r.second,minutes:0})}${goSource(r.second,r.second.action?undefined:'Open second text')}</div>`:''}
    ${!local&&p?`<div class="prompt"><div class="kicker">As you read</div>${reflection([extras[id]?.note||p.question])}${comparisons(r)}</div>`:''}
    ${rec?`<div class="suggestion"><span class="kicker">A place to pause</span><p>${editorialLine(rec.part.pause)}</p>${comparisons(r)}</div>`:''}
    ${extras[id]&&local?`<div class="suggestion"><span class="kicker">After reading</span>${reflection([extras[id].note])}</div>`:''}
    ${r.second&&local?'</div>':''}
    ${id==='return'?`<div class="private">${firstNote?`<details><summary>Your first note</summary><p class="personal">${esc(firstNote)}</p></details>`:act('note','Revisit your first note','under','read/antony')}</div>${visit?'':`<p>${link('books','Choose a whole Life '+icon('arrow'))}</p>`}`:''}
    <div class="actions finish">${mark(key)}${note(key)}${book&&!rec?link('books/'+book,(whole?'The whole work':guides[book]?'Related guide':'Related book')+' '+icon('arrow'),'under'):''}</div>
    ${visit?pathEnd(visit):''}
    ${visit?`<div class="closing see-life">${p?link('lives/'+p.id+'/after',extras[id]?lifeLabel:esc(p.name)+' · After reading','under'):rec?link('books/'+rec.book,'The book','under'):''}${p?pairLink(p.id):''}</div>`:p?`<div class="closing">${link('lives/'+p.id+'/after',lifeLabel+' '+icon('arrow'),'button')}${pairLink(p.id)}${id==='return'?'':nextEvening(p.id)}</div>`:nextPart(id)}
    ${local?`<div class="reading-tools" role="group" aria-label="Reading tools" hidden>
      ${note(key)}
      ${act('reading-source','Edition','tool',id,'aria-haspopup="dialog"')}
      ${act('lookup','Terms','tool',id,'aria-haspopup="dialog"')}
      ${act('settings','Aa','settings-button','','aria-label="Reading settings" aria-haspopup="dialog"')}
      ${smallAction('hide-tools','Hide reading tools','close')}
    </div>`:''}
    <details><summary>Sources for this passage</summary>${sourceLinks(r)}</details>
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
        <section id="text-${n}"><h3 class="${head.length>10&&key!=='ter'&&key!=='castle'?'inset':''}">${esc(key==='ter'?head.replace(/^Chapter /,''):head)}</h3>${readingCopy(key,body,head,n)}${parallel?parallelText(key,parallel,location,n,head):''}${textualNote(key,n)}${picture(plates[key]?.[n]||'',false,true)}</section>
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
    node.innerHTML=`<p role="alert">The reading copy could not be opened. Your place is still kept.</p>
      <p class="directions">${esc(r.cue)}</p>
      <div class="actions">${act('retry','Try again','outline')}${goSource(r,'Open the reference edition','under')}</div>`
  }finally{
    clearTimeout(timeout)
    node.setAttribute('aria-busy','false')
  }
}
