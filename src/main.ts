import '@fontsource-variable/eb-garamond'
import '@fontsource-variable/eb-garamond/wght-italic.css'
import '@fontsource-variable/cormorant-garamond'
import '@fontsource-variable/cormorant-garamond/wght-italic.css'
import '@fontsource-variable/source-sans-3'
import './style.css'
import './journeys.css'
import './practices.css'
import './about.css'
import './catalogue.css'
import './reading.css'
import './shelf.css'
import {about, register, creditList} from './about.ts'
import './print.css'
import {marginEntry,lookup,practiceIndex,practicePage,termResults} from './practices.ts'
import {printOrder} from './print.ts'
import {margins} from '../content/margins.ts'
import {art, books, comparison, evenings, lives, nameFor, paths, reading, stops, routes as itineraries, terms} from '../content/library.ts'
import {act, artCredit, esc, evidence, link, mark, note, citationList, save, saveEdition, smallAction, sourceLinks, statusText, titlePage} from './shared.ts'
import {flourish, icon} from './icons.ts'
import {route} from './route.ts'
import {currentPlace,identifyParagraphs,returnToPlace} from './place.ts'
import {maxText,move,startReading,stopTracking,toggleCompleted,type Position} from './state.ts'
import {item, listenToShelf, prefs, privacy, reader, resetShelf, storageIssue, write} from './store.ts'
import {firstEvenings, home, life, loadText, passage, together} from './life.ts'
import {pathsPage, pathPage, yearPage, monthPage} from './journeys.ts'
import {booksPage, bookPage, bookSaintsPanel, livesPage, companions, filterForm, searchPanel, oneBook} from './catalogue.ts'
import {emptyLives, emptyBooks} from './indices.ts'
import {exportShelf, exportTracker, exportTrackerPdf, forgetPreview, importPanel, preview, privacyHelp, progressHelp, resetPanel, restore, shelf, shelfContents} from './shelf.ts'

const main=document.querySelector('main')!
const modal=document.querySelector('dialog')!
const header=document.querySelector('#header')!
const notice=document.querySelector<HTMLElement>('#notice')!
const footer=document.querySelector('footer')!
const paper=document.querySelector('#paper')!
window.addEventListener('beforeprint',()=>{
  const path=location.hash.replace(/^#\/?/,'')
  const order=route(path).section==='shelf'?reader.order:[]
  const references=Object.fromEntries(order.map(k=>[k,reader.items[k]?.edition]))
  paper.innerHTML=printOrder(path,order,references)
})
window.addEventListener('afterprint',()=>paper.replaceChildren())
const brand='In the Company of Saints'
let textRequest:AbortController|undefined
let settingsPlace:Position|undefined
let current='', displayed='', rendering=false, ticket=0, timer=0, alertTimer=0
const routes:Record<string,string>={'':'Home',paths:'Paths',lives:'Lives',books:'Books',practices:'Practices',about:'About',shelf:'My Shelf'}
function layout(section:string,id:string){
  const tab=section==='together'?'paths':section!=='read'?section:
    Object.hasOwn(stops,id)?'books':evenings.includes(id)||id==='return'?'paths':'lives'
  header.innerHTML=`<header class="mast">
    ${link('','<img src="./mark.svg" alt=""><span>In the Company <i>of</i> Saints</span>','brand')}
    <nav aria-label="Main">${Object.entries(routes).map(([key,label])=>`<a href="#/${key}" ${tab===key?'aria-current="page"':''}>${key==='shelf'?icon('save'):''}${label}</a>`).join('')}</nav>
    <div class="utilities">${smallAction('search','Search the library','search')}
      ${act('settings','Aa','settings-button','','aria-label="Reading settings" title="Reading settings"')}
    </div></header>
    <div class="quiet-bar">${act('quiet','Leave quiet reading','under')} ${act('settings','Aa','settings-button','','aria-label="Reading settings"')}</div>`
  footer.innerHTML=`<span>${flourish} ${brand}</span>${link('paths/first-evenings','The first evenings')}${link('practices','Practices &amp; Terms')}${link('about','About this edition')}${link('shelf','My Shelf')}`
}
function toast(message:string){
  clearTimeout(alertTimer)
  if(storageIssue){notice.textContent=storageIssue;return}
  notice.textContent=message
  alertTimer=window.setTimeout(()=>{notice.textContent=storageIssue},3200)
}
function showModal(title:string,html:string,cl=''){
  modal.className=cl
  modal.innerHTML=`<div class="modal-heading"><h2 id="dialog-title">${title}</h2>${smallAction('close','Close','close')}</div>${html}`
  if(!modal.open) modal.showModal()
  else modal.querySelector<HTMLElement>('[data-action="close"]')?.focus({preventScroll:true})
  modal.scrollTop=0
  modal.querySelector<HTMLElement>('[autofocus]')?.focus()
}
function illustration(id:string){
  const {file,size:[w,h],alt}=art[id]
  showModal('The illustration',`<div class="art-view" role="group" aria-label="Illustration">
      <img width="${w}" height="${h}" draggable="false" src="./art/${file}" alt="${esc(alt)}">
    </div>${artCredit(id)}`,'lightbox')
  const view=modal.querySelector<HTMLElement>('.art-view')!
  const image=view.querySelector('img')!
  const button=document.createElement('button')
  button.className='under art-scale'
  button.textContent='Enlarge'
  modal.querySelector('h2')!.after(button)
  // The same local file, at a scale where the handwriting can be read.
  // Centre on the spot the reader chose, or the middle for the keyboard.
  function scale(x=.5,y=.5){
    const width=image.getBoundingClientRect().width
    const detail=modal.classList.toggle('detail')
    modal.scrollTop=0
    button.textContent=detail?'Fit image':'Enlarge'
    if(!detail){
      view.removeAttribute('tabindex')
      view.setAttribute('aria-label','Illustration')
      image.style.removeProperty('width')
      return
    }
    image.style.width=Math.round(Math.min(w*1.7,Math.max(w,width*2)))+'px'
    view.tabIndex=0
    view.setAttribute('aria-label','Enlarged illustration. Scroll or use the arrow keys to explore.')
    view.scrollLeft=image.clientWidth*x-view.clientWidth/2
    view.scrollTop=image.clientHeight*y-view.clientHeight/2
    view.focus({preventScroll:true})
  }
  button.onclick=()=>scale()
  image.onclick=e=>{
    if(!modal.classList.contains('detail'))scale(e.offsetX/image.clientWidth,e.offsetY/image.clientHeight)
  }
  // Native touch and trackpad scrolling, plus drag with a primary mouse button.
  image.onpointerdown=e=>{
    if(e.pointerType!=='mouse'||e.button!==0||!modal.classList.contains('detail'))return
    image.setPointerCapture(e.pointerId)
    const left=view.scrollLeft+e.clientX, top=view.scrollTop+e.clientY
    image.onpointermove=move=>{
      if(move.pointerId!==e.pointerId)return
      view.scrollLeft=left-move.clientX
      view.scrollTop=top-move.clientY
    }
  }
  image.onlostpointercapture=()=>{image.onpointermove=null}
  function missing(){
    if(!view.isConnected)return
    modal.classList.remove('detail')
    button.remove()
    view.removeAttribute('tabindex')
    view.textContent='The local image could not be opened. '+alt
    view.setAttribute('role','status')
  }
  image.onerror=missing
  if(image.complete&&!image.naturalWidth)missing()
}
function settings(){
  const {size,leading,dark,quiet}=reader.prefs
  return `<label>Type size <output id="size-out">${size}%</output><input type="range" id="size" min="80" max="165" step="5" value="${size}"></label>
    <label>Line spacing <output id="leading-out">${leading}%</output><input type="range" id="leading" min="135" max="215" step="5" value="${leading}"></label>
    <label><input type="checkbox" id="dark" ${dark?'checked':''}> Dark theme</label>
    <label><input type="checkbox" id="quiet" ${quiet?'checked':''}> Quiet reading</label>
    ${main.querySelector('.reading-tools')?'<p class="meta reading-hint">Tap a paragraph of the source text for notes, the edition and more. Scroll to put the tools away.</p>':''}
    <p class="sample prose">A traveller takes the road up the mountain. <i>Who has been expecting him?</i></p>
    ${act('close','Done','button')}`
}
function edit(key:string,isMarker=false){
  const kind=isMarker?'marker':'note',title=esc(nameFor(key)||key)
  showModal(isMarker?'Paper bookmark':'A note in the margin',`<p>${title}</p>
    <label for="edit">${isMarker?'Page, section or place':'Private note'}</label>
    <textarea autofocus id="edit" rows="${isMarker?3:8}" data-kind="${kind}" data-key="${key}" maxlength="${maxText[kind]}" spellcheck="false" autocomplete="off"></textarea>
    <div class="meta" role="status" id="autosave">${storageIssue||'Changes save as you write.'}</div>
    <p class="meta">${privacy}</p><div class="actions">${act('close','Done','button')}${act('erase','Clear '+kind,'under')}${act('undo','Undo clear','under','','hidden')}</div>`,'private')
  const field=modal.querySelector<HTMLTextAreaElement>('#edit')!
  field.value=reader.items[key]?.[kind]??''
  field.setSelectionRange(field.value.length,field.value.length)
}
// Reopen only the public disclosures that were expanded in this history entry.
// A paragraph below an edition note should stay in the same place on Back.
main.addEventListener('toggle',e=>{
  if(rendering||!(e.target instanceof HTMLDetailsElement)||!main.contains(e.target))return
  const open=[...main.querySelectorAll('details')].flatMap((el,i)=>el.open?[el.id||i]:[])
  history.replaceState({...history.state,open},'')
},true)
function reopen(){
  if(!Array.isArray(history.state?.open))return
  main.querySelectorAll('details').forEach((el,i)=>{el.open=history.state.open.includes(el.id||i)})
}
function remember(){
  if(rendering||main.querySelector('.original.unavailable'))return
  if(!current||!nameFor(current)){
    // Keep index scroll with its filters, without adding the search to a
    // shared link or replacing the reader’s last place in a book.
    if(displayed===location.hash)history.replaceState({...history.state,indexY:Math.max(0,scrollY)},'')
    return
  }
  if(!scrollY&&!reader.positions[current])return
  reader.positions[current]=currentPlace(main,reader.positions[current])
  write()
}
function applyPreferences(place=settingsPlace){
  prefs()
  if(place)returnToPlace(main,place)
  write()
}
function focusSection(target:string){
  const el=document.getElementById(target)
  el?.focus({preventScroll:true})
  el?.scrollIntoView()
}

function page(section:string,id:string,target:string) {
  if(!section)return home()
  if(section==='about'&&!id)return about()
  if(section==='about'&&(id==='texts'||id==='plates'))return register(id,history.state?.credit??'')
  if(section==='practices'&&!id)return practiceIndex(history.state?.word)
  if(section==='practices'&&Object.hasOwn(terms,id))return practicePage(id)
  if(section==='shelf')return shelf(main.querySelector<HTMLInputElement>('#shelf-search')?.value,id)
  if(section==='lives'&&!id)return livesPage(history.state?.search)
  if(section==='lives'&&id==='companion')return companions()
  if(section==='lives'&&Object.hasOwn(lives,id))return life(lives[id])
  if(section==='read'&&reading(id))return passage(id)
  if(section==='books'&&id==='saint')return booksPage({...emptyBooks(),...history.state?.search,saint:target})
  if(section==='books'&&(id===''||id==='guides'||id==='here'))return booksPage(history.state?.search??emptyBooks(id),history.state?.interest)
  if(section==='books'&&Object.hasOwn(books,id))return bookPage(id)
  if(section==='paths'&&!id)return pathsPage()
  if(section==='paths'&&id==='first-evenings')return firstEvenings()
  if(section==='paths'&&id==='year')return yearPage()
  if(section==='paths'&&itineraries[id]?.month)return monthPage(id)
  if(section==='paths'&&Object.hasOwn(paths,id))return pathPage(id)
  if(section==='together'&&comparison(id))return together(id)
  return `<div class="narrow">${titlePage('This edition','Page not found')}${link('','Return home')}</div>`
}
async function draw(refresh=false){
  clearTimeout(timer)
  settingsPlace=undefined
  if(modal.open)modal.close()
  if(!refresh){
    if(current&&nameFor(current))remember()
    clearTimeout(alertTimer)
    notice.textContent=storageIssue
  }
  const fromShelf=displayed.startsWith('#/shelf')
  displayed=location.hash
  const y=scrollY
  const prior=refresh&&document.activeElement instanceof HTMLElement?document.activeElement:null
  const selection=prior instanceof HTMLInputElement?prior.selectionStart:null
  const turn=++ticket
  textRequest?.abort()
  rendering=true
  const path=location.hash.replace(/^#\/?/,'')
  const destination=route(path)
  const {section,id,target,visit,read}=destination
  if(section==='read'&&target==='after'&&path.startsWith('lives/')){
    displayed='#/read/'+id+'/after'
    history.replaceState(history.state,'',displayed)
  }
  const switchingShelf=section==='shelf'&&document.activeElement?.closest('.shelf-tabs')
  current=destination.current
  prefs()
  layout(section,id)
  main.innerHTML=visit?passage(read,visit):page(section,id,target)
  const title=section==='books'&&id==='saint'?'Books · '+lives[target].name:
    section==='shelf'?main.querySelector('#shelf-section-title')?.textContent+' · My Shelf':main.querySelector('h1')?.textContent
  document.title=section?(title||routes[section]||'Reading')+' · '+brand:brand
  if(!refresh){
    const focus=switchingShelf?main.querySelector<HTMLElement>('.shelf-tabs [aria-current]'):main
    focus?.focus({preventScroll:true})
    window.scrollTo(0,0)
  }
  if(read&&reading(read)?.local){
    textRequest=new AbortController()
    await loadText(reading(read),textRequest)
  }
  if(turn!==ticket)return
  // A failed or superseded request never opened a passage for the reader.
  if(!refresh&&read&&!main.querySelector('.original.unavailable')){
    startReading(reader,read,visit?.step.key)
    write()
    updateStatus('read/'+read)
  }
  if(current&&nameFor(current))identifyParagraphs(main)
  reopen()
  await document.fonts.ready
  if(turn!==ticket)return
  if(refresh){
    window.scrollTo(0,y)
    if(prior&&prior!==document.body){
      const focused=prior.id?document.getElementById(prior.id):prior.dataset.action?
        Array.from(main.querySelectorAll<HTMLButtonElement>('button[data-action]')).find(el=>
          el.dataset.key===prior.dataset.key&&el.dataset.action===prior.dataset.action):undefined
      const target=focused??main.querySelector<HTMLElement>('.shelf-tabs [aria-current]')
      target?.focus({preventScroll:true})
      if(focused instanceof HTMLInputElement&&selection!==null)focused.setSelectionRange(selection,selection)
    }
  }
  else if((target==='after'||target==='editions')&&!visit&&history.state?.placed!==current){
    // A fresh link should land at the essay. Back and Reload should return
    // to the paragraph the visitor reached after following that link.
    focusSection(target)
    history.replaceState({...history.state,placed:current},'')
  }
  else if(section==='lives'&&Object.hasOwn(lives,id)&&history.state?.portrait!==id){
    // A name opens the portrait from its beginning. Preserve the reader’s
    // place when coming back through history, a reload or My Shelf.
    history.replaceState({...history.state,portrait:id},'')
    if(fromShelf)returnToPlace(main,reader.positions[current])
  }
  else if(current&&nameFor(current)&&!main.querySelector('.original.unavailable'))returnToPlace(main,reader.positions[current])
  else{
    if(history.state?.indexY)window.scrollTo(0,history.state.indexY)
    if(history.state?.from){
      const prior=Array.from(main.querySelectorAll<HTMLAnchorElement|HTMLButtonElement>('a[href^="#/"],button.book-saints')).find(el=>{
        const key=el instanceof HTMLAnchorElement?el.hash:el.dataset.key
        if(key!==history.state.from)return false
        const {top,bottom}=el.getBoundingClientRect()
        return top>=0&&bottom<=innerHeight&&!el.closest('details:not([open])')
      })
      prior?.focus({preventScroll:true})
    }
  }
  rendering=false
}
function updateStatus(key:string){
  for(const el of document.querySelectorAll<HTMLElement>('[data-status]')){
    if(el.dataset.status===key)el.textContent=statusText(key)
  }
}
function updateEntry(key:string){
  if(main.querySelector('#shelf-contents')){void draw(true);return}
  updateStatus(key)
  document.querySelectorAll<HTMLButtonElement>('button[data-key]').forEach(el=>{
    if(el.dataset.key!==key)return
    // Retain the focused button. Read its label and state from the same
    // rendering functions used on first arrival and after a shelf import.
    const action=el.dataset.action
    if(action==='note'&&!el.querySelector('svg')){
      if(key.startsWith('books/'))el.textContent=reader.items[key]?.note?'My book note':'Book note'
      return
    }
    const html=action==='save'?save(key):action==='edition'?saveEdition(key.split('/')[1],el.dataset.edition!):
      action==='note'?note(key):action==='mark'?mark(key):''
    if(!html)return
    const template=document.createElement('template')
    template.innerHTML=html
    const next=template.content.firstElementChild!
    for(const attr of ['aria-pressed','aria-label','title']){
      if(next.hasAttribute(attr))el.setAttribute(attr,next.getAttribute(attr)!)
      else el.removeAttribute(attr)
    }
    el.replaceChildren(...next.childNodes)
  })
}
// Keep the previous entry intact, including the filter, disclosures and focus.
let erased='',shelfChanged=false
const trail:{content:Node[],focus:HTMLElement,y:number}[]=[]
async function showClearedShelf(){
  // A second tab may still have an editor, search or backup preview open.
  // Redraw without recording the old position or starting the passage again.
  settingsPlace=undefined
  erased=''
  shelfChanged=false
  trail.length=0
  forgetPreview()
  if(modal.open)modal.close()
  modal.replaceChildren()
  paper.replaceChildren()
  history.replaceState(null,'')
  main.replaceChildren()
  window.scrollTo(0,0)
  await draw(true)
  main.focus({preventScroll:true})
  toast('All reader data cleared')
}
modal.addEventListener('close',()=>{
  trail.length=0
  if(settingsPlace){
    returnToPlace(main,settingsPlace)
    settingsPlace=undefined
    remember()
  }
  erased=''
  if(modal.querySelector('#preview')){
    forgetPreview()
    modal.replaceChildren()
  }
  const input=modal.querySelector<HTMLTextAreaElement>('#edit')
  if(input){
    const key=input.dataset.key!
    modal.innerHTML=''
    if(shelfChanged||input.dataset.kind==='marker'||current==='read/return'&&key==='read/antony')void draw(true)
    else updateEntry(key)
  }else if(shelfChanged)void draw(true)
  shelfChanged=false
})
function updateCatalogue(form:HTMLFormElement){
  filterForm(form)
  if(form.id==='book-filter'&&!form.dataset.saint){
    const scope=history.state.search.scope
    const hash=scope?'#/books/'+scope:'#/books'
    if(hash!==location.hash){
      history.replaceState(history.state,'',hash)
      displayed=hash
      current=route(hash.slice(2)).current
    }
  }
}
// When the margin is too narrow for the side controls, bring them to the
// paragraph. Keep the ordinary controls available to keyboard users.
function hideReadingTools(){
  const bar=main.querySelector<HTMLElement>('.reading-tools:not([hidden])')
  if(bar)bar.hidden=true
}
main.addEventListener('click',e=>{
  const bar=main.querySelector<HTMLElement>('.reading-tools')
  if(!bar||!(e.target instanceof Element)||bar.contains(e.target))return
  if(!e.target.closest('.original p')||e.target.closest('a,button,summary')||
     e.detail!==1||!window.getSelection()?.isCollapsed){
    bar.hidden=true
    return
  }
  if(reader.prefs.quiet||window.matchMedia('(max-width:1050px)').matches)bar.hidden=!bar.hidden
})
document.addEventListener('keydown',e=>{
  if(!modal.open&&e.key==='Escape')hideReadingTools()
})
document.addEventListener('selectionchange',()=>{
  if(!modal.open&&!window.getSelection()?.isCollapsed)hideReadingTools()
})
document.addEventListener('click',async e=>{
  if(!(e.target instanceof Element))return
  const anchor=e.target.closest('a')
  if(anchor){
    if(anchor.classList.contains('skip')){e.preventDefault();main.focus();return}
    if(anchor.target==='_blank')return
    if(modal.open)modal.close()
    if(anchor.hash&&anchor.hash!==location.hash){
      remember()
      // A link from a book’s dialog returns to the button in the catalogue.
      const book=anchor.closest<HTMLElement>('.saint-list')?.dataset.book
      if((book||main.contains(anchor))&&(!current||!nameFor(current))){
        history.replaceState({...history.state,from:book||anchor.hash},'')
      }
    }
    if(anchor.hash===location.hash){e.preventDefault();window.scrollTo(0,0)}
    return
  }
  if(e.target===modal){
    const box=modal.getBoundingClientRect()
    if(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom)modal.close()
  }
  const btn=e.target.closest<HTMLButtonElement>('[data-action]')
  if(!btn)return
  const {action,key=''}=btn.dataset
  switch(action){
    case 'hide-tools':hideReadingTools();break
    case 'close':modal.close();break
    case 'retry':await draw();break
    case 'jump':focusSection(key);break
    case 'art':illustration(key);break
    case 'margin':{
      const p=lives[key], index=Number(btn.dataset.section)
      const notes=citationList(margins[key][index].map(n=>p.evidence[n-1]))
      showModal(esc(p.sections[index][0]),notes+'<div class="actions">'+act('evidence','All sources for '+esc(p.name),'under',key)+'</div>')
      break
    }
    case 'evidence':showModal(esc(lives[key].name),evidence(lives[key]));break
    case 'reading-source':showModal('Edition &amp; directions',sourceLinks(reading(key)));break
    case 'note':edit(key);break
    case 'marker':edit(key,true);break
    case 'erase':{
      const input=modal.querySelector('textarea')!
      if(!input.value)break
      erased=input.value
      modal.querySelector<HTMLElement>('[data-action=undo]')!.hidden=false
      input.value='';input.dispatchEvent(new Event('input',{bubbles:true}));input.focus();break
    }
    case 'undo':{
      const input=modal.querySelector('textarea')!
      if(!erased||input.value)break
      input.value=erased
      input.dispatchEvent(new Event('input',{bubbles:true}));input.focus();break
    }
    case 'settings':{
      settingsPlace=current&&nameFor(current)&&!rendering?currentPlace(main,reader.positions[current]):undefined
      showModal('Reading settings',settings(),'settings')
      break
    }
    case 'quiet':reader.prefs.quiet=false;applyPreferences(currentPlace(main,reader.positions[current]));break
    case 'save':case 'edition':{
      const i=reader.order.indexOf(key)
      const adding=i<0||action==='edition'&&btn.getAttribute('aria-pressed')==='false'
      if(adding){
        if(i<0)reader.order.push(key)
        if(btn.dataset.edition)item(key).edition=btn.dataset.edition
      }else reader.order.splice(i,1)
      if(write())toast(!adding?'Removed from My Shelf':action==='edition'?'Reference saved to My Shelf':'Saved to My Shelf')
      updateEntry(key);break
    }
    case 'mark':case 'untrack':{
      const removing=action==='untrack'
      if(removing)stopTracking(reader,key)
      else toggleCompleted(item(key))
      if(write())toast(removing?'Removed from Reading Tracker':statusText(key)+' · Reading Tracker')
      if(btn.closest('.tracker')){
        // The row can move to the other group or leave the filtered list.
        await draw(true)
        const target=main.querySelector<HTMLElement>(`.tracker [data-action="mark"][data-key="${key}"]`)
          ??main.querySelector<HTMLElement>('.shelf-tabs [aria-current]')
        target?.focus({preventScroll:true})
        target?.scrollIntoView({block:'nearest'})
      }else updateEntry(key)
      break
    }
    case 'up':case 'down':{
      move(reader.order,key,action==='up'?-1:1)
      write()
      await draw(true)
      const selector=`.reorder [data-key="${key}"]`
      const focus=main.querySelector<HTMLElement>(selector+`[data-action="${action}"]`)??main.querySelector<HTMLElement>(selector)
      focus?.focus({preventScroll:true})
      focus?.scrollIntoView({block:'nearest'})
      break
    }
    case 'print':window.print();break
    case 'export':exportShelf();break
    case 'shelf-privacy':showModal(esc(privacyHelp.title),privacyHelp.body);break
    case 'progress-info':showModal(progressHelp.title,progressHelp.body);break
    case 'book-saints':{
      const {title,body}=bookSaintsPanel(key)
      showModal(title,body)
      break
    }
    case 'export-tracker':exportTracker();break
    case 'export-pdf':{
      btn.disabled=true
      btn.setAttribute('aria-busy','true')
      btn.textContent='PDF…'
      try{await exportTrackerPdf()}
      catch{toast('The PDF could not be prepared. Try again or choose CSV.')}
      finally{btn.disabled=false;btn.removeAttribute('aria-busy');btn.textContent='PDF'}
      break
    }
    case 'reset':showModal('Reset all data?',resetPanel(),'private');break
    case 'confirm-reset':
      if(resetShelf())await showClearedShelf()
      else document.getElementById('reset-error')!.textContent=storageIssue
      break
    case 'import':showModal('Import a backup',importPanel(),'private');break
    case 'merge':case 'replace':if(restore(action==='replace')){modal.close();await draw(true);toast('Shelf restored')}break
    case 'copy':{
      const share=location.origin+location.pathname+'#/'+key
      try{await navigator.clipboard.writeText(share);toast('Link copied')}
      catch{showModal('Copy link',`<input autofocus readonly aria-label="Link" value="${esc(share)}">`);modal.querySelector('input')!.select()}
      break
    }
    case 'search':
      showModal('Search the library',`
        <label for="quick">Begin with a name, a place, a title or a question.</label>
        <div class="search-field">${icon('search')}<input autofocus type="search" id="quick" autocomplete="off" placeholder="Try “Macrina” or “prayer at work”"></div>
        <div id="matches" aria-live="polite"></div>`)
      break
    case 'all-lives':case 'all-books':{
      if(modal.open)modal.close()
      remember()
      const inBooks=action==='all-books'
      const search={...(inBooks?emptyBooks():emptyLives()),q:key}
      history.pushState({search},'',inBooks?'#/books':'#/lives')
      await draw()
      document.getElementById('search')?.focus({preventScroll:true})
      break
    }
    case 'clear':case 'clear-books':{
      const form=document.querySelector<HTMLFormElement>('main form[role="search"]')!
      for(const input of form.querySelectorAll<HTMLInputElement|HTMLSelectElement>('input,select')){
        if(input instanceof HTMLInputElement&&input.type==='checkbox')input.checked=false
        else{
          input.value=''
          const display=input.closest('.pick')?.querySelector('.picked')
          if(display)display.firstChild!.textContent='Any'
        }
      }
      updateCatalogue(form)
      document.getElementById('search')?.focus()
      break
    }
    case 'filters':case 'apply':{
      const grid=document.getElementById('filter-grid')!
      grid.hidden=action==='apply'||!grid.hidden
      main.querySelector('[data-action="filters"]')!.setAttribute('aria-expanded',String(!grid.hidden))
      history.replaceState({...history.state,search:{...emptyLives(),...history.state?.search,open:!grid.hidden}},'')
      if(action==='apply'){
        const results=document.getElementById('results')!
        results.focus({preventScroll:true})
        results.scrollIntoView({block:'start'})
      }
      break
    }
    case 'lookup':showModal('Practices &amp; Terms',lookup(key),'lexicon');break
    case 'term':{
      const previous=modal.open?modal.querySelector('h2')?.textContent:''
      if(previous)trail.push({content:[...modal.childNodes],focus:btn,y:modal.scrollTop})
      const back=previous?act('term-back',icon('back')+' '+esc(previous),'under word-return'):''
      showModal(esc(terms[key].term),back+marginEntry(key)+back,'lexicon')
      break
    }
    case 'term-back':{
      const prior=trail.pop()
      if(prior){
        modal.replaceChildren(...prior.content)
        prior.focus.focus({preventScroll:true})
        modal.scrollTop=prior.y
      }
      break
    }
  }
})
document.addEventListener('input',e=>{
  const target=e.target as HTMLInputElement
  if(target instanceof HTMLSelectElement){
    const display=target.closest('.pick')?.querySelector('.picked')
    if(display)display.firstChild!.textContent=target.selectedOptions[0].text
  }
  if(target.form){updateCatalogue(target.form);return}
  switch(target.id){
    case 'lookup-search':case 'practice-search':{
      const inside=target.id==='lookup-search'
      if(!inside)history.replaceState({...history.state,word:target.value},'')
      const html=termResults(target.value,inside)
      document.getElementById(inside?'lookup-results':'practice-results')!.innerHTML=html
      document.getElementById(inside?'lookup-list':'chapters')!.hidden=!!html
      break
    }
    case 'interest':{
      const selected=Number(target.value)
      history.replaceState({...history.state,interest:selected},'')
      document.getElementById('chosen-book')!.innerHTML=oneBook(selected)
      break
    }
    case 'credit-query':{
      history.replaceState({...history.state,credit:target.value},'')
      document.getElementById('credit-list')!.innerHTML=creditList(target.dataset.kind==='texts'?'texts':'plates',target.value)
      break
    }
    case 'quick':document.querySelector('#matches')!.innerHTML=searchPanel(target.value);break
    case 'shelf-search':{
      const contents=document.getElementById('shelf-contents')!
      contents.innerHTML=shelfContents(target.value,contents.dataset.view)
      break
    }
    case 'file':void preview(target.files?.[0]);break
    case 'edit':{
      const key=target.dataset.key!
      if(target.value){
        erased=''
        modal.querySelector<HTMLElement>('[data-action=undo]')!.hidden=true
      }
      item(key)[target.dataset.kind as 'marker'|'note']=target.value
      const status=target.value.length===target.maxLength?'The text limit has been reached. Saved up to this point.':'Saved in this browser.'
      document.getElementById('autosave')!.textContent=write()?status:storageIssue
      break
    }
    case 'size':case 'leading':
      reader.prefs[target.id]=Number(target.value);document.getElementById(target.id+'-out')!.textContent=target.value+'%';applyPreferences();break
    case 'quiet':case 'dark':reader.prefs[target.id]=target.checked;applyPreferences();break
  }
})
document.addEventListener('submit',e=>{
  e.preventDefault()
  if(e.target instanceof HTMLFormElement&&e.target.matches('form[role=search]')){
    const first=main.querySelector<HTMLElement>('#results article h2 a, #results .no-hits button')
    first?.focus({preventScroll:true})
    document.getElementById('results')?.scrollIntoView({block:'start'})
  }
})
main.addEventListener('error',e=>{
  if(e.target instanceof HTMLImageElement){
    e.target.closest('.spread')?.classList.add('unillustrated')
    const figure=e.target.closest('figure')
    if(figure)figure.hidden=true
  }
},true)
history.scrollRestoration='manual'
// Back between two different searches on #/lives also needs to redraw.
window.addEventListener('popstate',()=>void draw())
window.addEventListener('hashchange',()=>{if(location.hash!==displayed)void draw()})
window.addEventListener('pagehide',remember)
let readingWidth=window.innerWidth
window.addEventListener('resize',()=>{
  if(window.innerWidth===readingWidth)return
  readingWidth=window.innerWidth
  if(rendering||!current||!reader.positions[current]||main.querySelector('.original.unavailable'))return
  returnToPlace(main,settingsPlace??reader.positions[current])
})
window.addEventListener('scroll',()=>{
  if(rendering)return
  if(!modal.open)hideReadingTools()
  clearTimeout(timer)
  timer=window.setTimeout(remember,180)
},{passive:true})
listenToShelf((previous,reset)=>{
  if(reset){void showClearedShelf();return}
  prefs()
  const field=modal.querySelector<HTMLTextAreaElement>('#edit')
  const reviewing=modal.querySelector<HTMLElement>('#preview')
  const itemsChanged=JSON.stringify([reader.items,reader.order])!==JSON.stringify([previous.items,previous.order])
  if(modal.open&&reviewing&&(itemsChanged||JSON.stringify(reader.prefs)!==JSON.stringify(previous.prefs))){
    forgetPreview()
    reviewing.textContent='Your shelf changed in another tab. Choose the file again to compare the latest copies.'
    modal.querySelector<HTMLInputElement>('#file')!.value=''
  }
  if(!itemsChanged)return
  if(modal.open&&field){
    const key=field.dataset.key!,kind=field.dataset.kind as 'note'|'marker'
    const value=reader.items[key]?.[kind]??''
    if(field.value!==value){
      field.value=value
      erased=''
      modal.querySelector<HTMLElement>('[data-action=undo]')!.hidden=true
      modal.querySelector<HTMLElement>('#autosave')!.textContent='Updated in another tab. Changes save as you write.'
    }
  }
  const refreshedMarker=current.startsWith('books/')&&previous.items[current]?.marker!==reader.items[current]?.marker
  const firstNote=current==='read/return'&&previous.items['read/antony']?.note!==reader.items['read/antony']?.note
  if(main.querySelector('#shelf-contents')||refreshedMarker||firstNote){
    if(modal.open)shelfChanged=true
    else void draw(true)
    return
  }
  const keys=new Set([...main.querySelectorAll<HTMLElement>('[data-action=save],[data-action=edition],[data-action=note],[data-action=mark]')].map(el=>el.dataset.key!))
  for(const el of document.querySelectorAll<HTMLElement>('[data-status]'))keys.add(el.dataset.status!)
  for(const key of keys){
    if(previous.order.includes(key)!==reader.order.includes(key)||JSON.stringify(previous.items[key])!==JSON.stringify(reader.items[key]))updateEntry(key)
  }
})
notice.textContent=storageIssue
notice.classList.toggle('storage-warning',!!storageIssue)
void draw()
