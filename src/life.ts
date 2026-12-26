import type {Pair, Person, Reading} from '../content/model.ts'
import {art, books, evenings, extras, guides, lives, nameFor, pairs, personFor, reading, sources, stopId, stops, workFor} from '../content/library.ts'
import {act, divider, esc, evidence, ext, goSource, link, mark, note, pairFor, pairLink, paras, personLink, picture, readingMeta, recognition, roman, save, smallAction, sourceLinks, termsFor, titlePage, tools} from './shared.ts'
import {icon, flourish} from './icons.ts'
import {reader} from './store.ts'

function firstLine(p:Person) {
  const n=evenings.indexOf(p.id)
  if(n<0)return `<div class="kicker">${link('lives','Lives')} <i></i><span>${esc(p.place).replaceAll(' ·','&nbsp;·')}&nbsp;· ${esc(p.dates).replaceAll(' ·','&nbsp;·').replace(/\b([cd])\. /g,'$1.&nbsp;')}</span></div>`
  return `<div class="kicker">${link('paths/first-evenings','The first evenings')} <i></i> ${roman(n+1)} of ${roman(evenings.length)}</div>`
}
export function nextEvening(id:string){
  const ix=evenings.indexOf(id)
  if(ix<0)return ''
  if(ix===evenings.length-1)return extras.return?link('read/return','Return to Antony '+icon('arrow'),'under'):''
  return personLink(evenings[ix+1],'Next · '+lives[evenings[ix+1]].name)
}
export function front(p:Person) {
  const {id,reading:r}=p, s=sources[r.source], key='read/'+id
  const idx=evenings.indexOf(id)
  const altName=id==='antony'?'Athanasius':s.by
  const next=evenings[idx+1]
  return `<section class="spread ${p.art?'':'unillustrated'}">
    <div class="opening">
      ${firstLine(p)}
      <h1 class="${p.name.length>20?'long-name':''}">${esc(p.name)}</h1>
      <p class="subtitle">${esc(p.title)}</p>
      <div class="scene">${id==='antony'?'<img class="bee" src="./bee.svg" alt="">':''}<p>${esc(p.scene)}</p></div>
      <p class="question">${esc(p.question)}</p>
      <div class="reading-ticket">
        <div class="rubric">${icon('book')}<span>${esc(altName)}, <cite>${esc(s.title)}</cite>&nbsp;· ${esc(r.span)}</span></div>
        <div class="duration">${readingMeta(r)}${act('reading-source','Edition &amp; directions','under',id)}</div>
        <div class="actions">
          ${r.local?link(key,'Read the passage '+icon('arrow'),'button'):goSource(r,'Read the passage')}
          ${save(key)}${note(key)}
        </div>
        ${!r.local?`<p class="directions">${esc(r.cue)}</p>`:''}
        ${!r.local?`<div class="more">${link(key,r.second?'Both texts &amp; reading guide':'Reading guide','under')}${r.second?goSource(r.second,'Second text','under'):''}</div>`:''}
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
      <h2>${link('books/'+book,esc(b.title)+' '+icon('arrow'))}</h2><p>${esc(why)}</p></div></article>
    <article>${person.art?picture(person.art,true):''}<div><div class="kicker">${person.discovery?'A life to discover':'Another life'}</div>
      <h2>${personLink(other)}</h2><p>${esc(reason)}</p></div></article></div>`
}
function furtherPassages(p:Person){
  const focus=p.deeper[2]
  const refs=Object.entries(extras).filter(([key,r])=>r.person===p.id&&key!=='return')
  refs.sort(([a],[b])=>Number(b===focus)-Number(a===focus))
  if(!refs.length)return ''
  return `<nav class="more-passages" aria-label="More passages for ${esc(p.name)}">
    <div class="kicker">Read a little further</div>
    ${refs.map(([id,r])=>`<div>
      ${link('read/'+id,esc(r.title)+' '+icon('arrow'))}
      <div class="duration">${readingMeta(r.reading)}</div>
    </div>`).join('')}
  </nav>`
}
export function home(){
  const last=reader.last
  const p=personFor(last.split('/')[1])||lives.antony
  const title=nameFor(last)
  return `<div class="wrap">${last&&title?`<div class="resume"><div><span class="kicker">Your place</span>${link(last,esc(title))}</div>${link(last,'Resume '+icon('arrow'),'outline')}</div>`:''}
    ${front(p)}
    <div class="below-actions">${link('lives/'+p.id,icon('book')+' Explore the life','text-link')}${pairLink(p.id)}</div>
    ${divider}${related(p.id)}
    <div class="closing">${link('paths/first-evenings','All the first evenings '+icon('arrow'),'under')}</div></div>`
}
export function life(p:Person){
  const key='lives/'+p.id, r='read/'+p.id
  return `<div class="wrap">${front(p)}
    <div class="below-actions">${act('after','After reading '+icon('down'))}${pairLink(p.id)}${nextEvening(p.id)}</div>
    ${divider}
    <div id="after" tabindex="-1" class="essay">
      <aside>
        <div class="marginal"><div class="kicker">The life</div><strong>${esc(p.name)}</strong><div>${p.dates} · ${esc(p.place)}</div>${recognition(p)}${save(key)}${note(key)}</div>
        ${termsFor(p)}
      </aside>
      <article class="prose">
        <div class="kicker">After reading · Editor’s reflection</div>
        ${p.sections.map(([head,...pp],i)=>`<section id="section-${i}"><h2>${esc(head)}${i===0?act('evidence','1','ref',p.id,'aria-label="Sources for this study"'):''}</h2>${paras(pp)}</section>`).join('')}
        <div class="suggestion"><span class="kicker">For this evening · A suggestion</span><p>${esc(p.response)}</p></div>
        ${furtherPassages(p)}
        ${p.discovery?`<details><summary>Why this life?</summary><p>${esc(p.discovery)}</p></details>`:''}
        <details id="evidence"><summary>Sources and further reading</summary>${evidence(p)}</details>
        ${tools(r,true)}
      </article>
      <aside class="right-margin"><div class="marginal"><div class="kicker">The witness</div><cite>${esc(sources[p.reading.source].title)}</cite><p>${esc(sources[p.reading.source].by)}</p>${act('evidence','Sources &amp; editions','under',p.id)}<p>${link(r,'Return to the text','under')}</p></div></aside>
    </div>
    ${divider}${related(p.id)}
    <div class="closing">${pairLink(p.id)}${nextEvening(p.id)}</div>
    </div>`
}

export function together(pair:Pair) {
  const [a,b]=pair.people.map(id=>lives[id])
  return `<div class="wrap compare">${titlePage(link('paths/first-evenings','The first evenings')+' · Read together',pair.theme)}
    <div class="parallel">${[a,b].map(p=>`<article>${p.art?picture(p.art,true):flourish}<h2>${link('lives/'+p.id,esc(p.name))}</h2>
      <p class="prose">${esc(p.moment)}</p>
      <div class="meta">${esc(sources[p.reading.source].by)} · <cite>${esc(sources[p.reading.source].title)}</cite> · ${esc(p.reading.span)}</div>
      <div class="actions">${link('read/'+p.id,'Reopen passage','under')}${act('reading-source','Source','under',p.id)}${note('read/'+p.id)}</div>
      </article>`).join('')}</div>
    ${divider}
    <div class="together"><h2>${esc(pair.question)}</h2><p>${esc(pair.bridge)}</p>
    ${pair.id==='who-receives'?link('read/king','Read Matthew 25:35–40 '+icon('arrow'),'under'):''}
    ${tools('together/'+pair.id)}<small>Both scenes are editorial retellings.</small></div>
    <div class="closing">${nextEvening(b.id)}${link('paths/first-evenings','Reading order','under')}</div>
    </div>`
}
export function firstEvenings(){
  return `<div class="narrow">${titlePage(link('paths','Paths')+' · The first evenings','Learning to notice','Read across each pair, in your own time. After the second sitting, bring the two scenes together. All the texts are free.')}
    ${pairs.map((pair,i)=>`<section class="pair-row"><div class="kicker">Pair ${roman(i+1)}</div><h2>${pair.theme}</h2>
      <p>${esc(pair.question)}</p>
      ${pair.people.map(id=>{const p=lives[id];return `<div class="evening"><span class="number">${roman(evenings.indexOf(id)+1)}</span><div><h3>${personLink(id)}</h3><p>${esc(p.title)}</p>${link('read/'+id,esc(sources[p.reading.source].title)+' · '+esc(p.reading.span),'under')}</div><span class="meta">${p.reading.minutes} min</span></div>`}).join('')}
      ${pairLink(pair.people[0])}</section>`).join('')}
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
export function passage(id:string){
  const r=reading(id), p=personFor(id), rec=stops[id], s=sources[r.source], key='read/'+id
  const title=rec?.part.title??extras[id]?.title??p?.title
  const book=rec?.book??workFor(r.source)
  const parent=rec?link('books/'+rec.book,esc(books[rec.book].title).replaceAll(' ·','&nbsp;·'))+
    '<span class="sitting">'+(rec.index+1)+' of '+guides[rec.book].length+'</span>':p?link('lives/'+p.id,esc(p.name)):''
  const local=r.local, firstNote=reader.items['read/antony']?.note
  return `<div class="narrow reader">
    ${titlePage(parent,esc(title))}
    ${local?`<div class="local-head"><p>${esc(s.by)} · <cite>${esc(s.title)}</cite> · ${esc(r.span)}</p>
      <div class="duration">${readingMeta(r)}${act('reading-source','Edition &amp; directions','under',id)}</div></div>
      <div class="rail">${save(key)}${note(key)}${smallAction('copy','Copy passage link','copy',key)}</div>`:`<div class="band"><div>${esc(s.by)} · <cite>${esc(s.title)}</cite></div>
      <div class="locator">${esc(r.span)}</div>
      <div class="duration">${readingMeta(r)}${act('reading-source','Edition &amp; directions','under',id)}</div>
      <p>${esc(r.cue)}</p>
      <div class="actions">${!local?goSource(r):''}${save(key)}${note(key)}${smallAction('copy','Copy passage link','copy',key)}</div>
    </div>`}
    ${local?`<article class="original prose" aria-label="Source text" aria-busy="true"><p>Opening the text…</p></article>`:''}
    ${r.second?`<div class="band"><div>${esc(sources[r.second.source].by)} · ${esc(r.second.span)}</div><p>${esc(r.second.cue)}</p>${goSource(r.second,'Open second text')}</div>`:''}
    ${!local&&p?`<div class="prompt"><div class="kicker">As you read</div><p>${esc(extras[id]?.note||p.question)}</p></div>`:''}
    ${rec?`<div class="suggestion"><span class="kicker">A place to pause</span><p>${esc(rec.part.pause)}</p></div>`:''}
    ${extras[id]&&local?`<div class="suggestion"><span class="kicker">After reading</span><p>${esc(extras[id].note)}</p></div>`:''}
    ${id==='return'?`<div class="private">${firstNote?`<details><summary>Your first note</summary><p class="personal">${esc(firstNote)}</p></details>`:act('note','Revisit your first note','under','read/antony')}</div><p>${link('books','Choose a whole Life '+icon('arrow'))}</p>`:''}
    <div class="actions finish">${mark(key)}${note(key)}${book&&!rec?link('books/'+book,(guides[book]?'The whole work':'Related book')+' '+icon('arrow'),'under'):''}</div>
    ${p?`<div class="closing">${link('lives/'+p.id+'/after','After reading '+icon('arrow'),'button')}${pairLink(p.id)}${id==='return'?'':nextEvening(p.id)}</div>`:nextPart(id)}
    <details><summary>Sources for this passage</summary>${sourceLinks(r)}</details>
  </div>`
}
const credits: Record<string,string>={korisa:'Teodosije of Hilandar · Life of Peter of Koriša. English reading translation here from the Slavonic in Novaković, 1871 and 1884. Section numbers from 1871. English headings and paragraph breaks supplied.',studenica:'Sava of Serbia · Life of Simeon. Translated here from the Slavonic, Šafařík’s 1873 edition. Section headings and paragraph breaks supplied.',stefan:'Stefan the First-Crowned · Life of Simeon, end of chapter VI. Translated here from the Slavonic, Šafařík’s 1873 edition. Heading and paragraph breaks supplied.',retord:'Pierre Retord to the parish priest of Salles, 10 February 1843 · translated here from the French of 1844. Period language retained. Headings and paragraph breaks added.',berneux:'Siméon Berneux to Masson and Simonin, 25 August 1841 · translated here from the French of 1843. Headings added.',leocadie:'André Bessette to Léocadie · 31 January 1882. One sentence translated here from the French in the Oratory’s photograph. Heading supplied.',kolbe:'Maximilian Kolbe to Maria Kolbe, Auschwitz, 15 June 1941 · one clause translated here from the German. Heading supplied.',laura:'Laura Montoya · brief excerpts translated here from Spanish. Titles supplied. See the source for the surrounding passage.',ashe:'Robert P. Ashe · Two Kings of Uganda, London, 1890. Headings supplied. The ellipsis on pp. 219–20 marks the omission of two lines of a hymn and their translation.',kateri:'Claude Chauchetière · translated here from the French of the 1887 edition. Catherine is Kateri. Headings and paragraph breaks added.',kip:'Pierre Cholenec · letter of 27 August 1715. English by William Ingraham Kip, 1847. Period language retained, headings and reading breaks added.',crossing:'Andrew Kim · letters to Libois, 1845. Translated here from Charles Dallet’s French edition, 1874. Reading divisions and headings added.',han:'Translated here from the French in Charles Dallet, Histoire de l’église de Corée, volume II, Paris, 1874. Headings and reading breaks added.',tokyo:'Nicholas of Japan · from the diaries, volume V · translated here from Russian. Each entry gives the Julian date first, then the Gregorian.',atka:'From the prefaces to the 1840 catechism. Translated here from the Russian column alongside Unangam Tunuu. Headings and reading breaks added.',aminak:'Aminak recalls a massacre before the Orthodox mission. He has just described a ship he thought was Spanish. Translated here from Holmberg’s German, 1856.',rafqa:'Narine Fares Agle · two sentences translated here from the French in Cattaneo, p. 18',porres:'José Manuel Valdés · Lima, 1863 · translated here from Spanish, reading breaks added',valdizan:'Hermilio Valdizán · Rome, 1913 · translated here from Spanish',vannini:'Josephine Vannini · letter 58 · two sentences translated here from the Italian',camillus:'Cicatelli and Dolera · English edition of 1850 · reading breaks added',fullerton:'Georgiana Fullerton · Sadlier edition · reading breaks added',dijon:'Translated by the Benedictines of Stanbrook · 1914 · reading paragraphs added',juan:'David Lewis · 1897 · paragraph breaks added',ascent:'Translated by David Lewis · 1906 · reading paragraphs added',scudder:'Translated by Vida D. Scudder · 1905 · reading paragraphs added',gkc:'G. K. Chesterton · Hodder and Stoughton, 1923',aug8:'Translated by J. G. Pilkington · 1887',poss:'Translated by H. T. Weiskotten · 1919',ben:'Translated by P. W. · 1911 edition',ell:'Translated by H. Ellershaw · 1892',mart:'Translated by Alexander Roberts · 1894',ter:'Translated by David Lewis · 1904 edition',mac:'Translated by W. K. Lowther Clarke · 1916',pass:'Translated by R. E. Wallis · Ante-Nicene Fathers III'}
function readingCopy(key:string,body:string) {
  const lines=body.split('\n')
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
export async function loadText(r:Reading) {
  const node=document.querySelector<HTMLElement>('.original')
  if(!node||!r.local)return
  const [key,from,to]=r.local
  try{
    const response=await fetch('./text/'+key+'.json')
    if(!response.ok) throw new Error()
    const text:[string,string][]=await response.json()
    const src=sources[key+'Original']??sources[r.source]
    node.innerHTML=`<header class="source-heading"><div class="kicker">Source text</div><small>${esc(credits[key]||src.edition)}</small></header>`+
      text.slice(from,to+1).map(([head,body],i)=>`<section id="text-${i+from}"><h3 class="${head.length>10&&key!=='ter'?'inset':''}">${esc(key==='ter'?head.replace(/^Chapter /,''):head)}</h3>${readingCopy(key,body)}</section>`).join('')+
      `<div class="source-end">${flourish}<div class="meta">End of this reading</div>${src.url!==sources[r.source].url?ext(src.url,'Transcription and notes','under'):''} ${goSource(r,'Reference edition','under')}</div>`
  }catch{node.innerHTML=`<p>The reading copy could not be opened. ${goSource(r,'Open the source','under')}</p>`}
  node.setAttribute('aria-busy','false')
}
