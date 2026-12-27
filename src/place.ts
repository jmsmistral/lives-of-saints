import type {Position} from './state.ts'

// Section numbers belong to the edition. A paragraph ordinal and a character
// offset within it let the same line return at a different measure or size.
// No words or selections are copied into storage.
export function identifyParagraphs(main:HTMLElement){
  const counts=new Map<string,number>()
  const paragraphs=main.querySelectorAll('.prose p, p.prose, .reader .before-text, .prompt p, .suggestion p, .band > p')
  for(const p of paragraphs){
    if(p.id||p.closest('.private'))continue
    const parent=p.closest('section[id],article[id]')?.id??'page'
    const n=(counts.get(parent)??0)+1
    counts.set(parent,n)
    p.id=parent+'-p'+n
    p.setAttribute('data-place','')
  }
}

function* runs(p:Element){
  const walker=document.createTreeWalker(p,NodeFilter.SHOW_TEXT)
  let before=0
  while(walker.nextNode()){
    const node=walker.currentNode as Text
    if(node.data.trim())yield {node,before}
    before+=node.length
  }
}
function measure(node:Text,index:number,range:Range){
  range.setStart(node,index)
  range.setEnd(node,index+1)
  return range.getBoundingClientRect()
}
function lineAt(p:Element,y:number){
  const range=document.createRange()
  for(const {node,before} of runs(p)){
    range.selectNodeContents(node)
    if(range.getBoundingClientRect().bottom<y)continue
    let lo=0, hi=node.length-1
    while(lo<hi){
      const mid=Math.floor((lo+hi)/2)
      if(measure(node,mid,range).bottom<y)lo=mid+1
      else hi=mid
    }
    const rect=measure(node,lo,range)
    if(rect.height)return {letter:before+lo,offset:rect.top}
  }
}
function lineTop(p:Element,letter:number){
  for(const {node,before} of runs(p)){
    if(letter>=before&&letter<before+node.length){
      return measure(node,letter-before,document.createRange()).top
    }
  }
}
export function currentPlace(main:HTMLElement,previous?:Position):Position{
  const y=Math.max(0,window.scrollY)
  if(!y)return {y}
  // A new measure can put earlier words before the bookmarked word on
  // the same line. Replacing the bookmark with that first word on every
  // resize would walk backwards through the paragraph.
  if(previous?.at&&previous.letter!==undefined){
    const p=document.getElementById(previous.at)
    if(p&&main.contains(p)&&p.getBoundingClientRect().height){
      const top=lineTop(p,previous.letter)
      if(top!==undefined&&Math.abs(top-(previous.offset??0))<1)return {...previous,y}
    }
  }
  const candidates=main.querySelectorAll('section[id],article[id],p[data-place]')
  const line=16
  let following:Element|undefined
  for(let n=candidates.length-1;n>=0;n--){
    const node=candidates[n]
    const rect=node.getBoundingClientRect()
    if(!rect.height)continue
    if(rect.top>line){
      following=node
      continue
    }
    if(node.hasAttribute('data-place')){
      const part=rect.bottom>line&&lineAt(node,line)
      if(part)return {y,at:node.id,...part}
      // In the gap between paragraphs, the preceding stanza may reflow by
      // several lines. Keep the first visible words of its neighbour still.
      if(following&&following.parentElement===node.parentElement&&following.hasAttribute('data-place')){
        const first=lineAt(following,line)
        if(first&&first.offset<80)return {y,at:following.id,...first}
      }
    }
    return {y,at:node.id,offset:rect.top}
  }
  return {y}
}
export function returnToPlace(main:HTMLElement,position?:Position){
  const node=position?.at?document.getElementById(position.at):null
  if(!position||!node||!main.contains(node)){
    window.scrollTo(0,position?.y??0)
    return
  }
  // A reading in an optional section may have been saved on another device.
  let parent=node.closest('details')
  while(parent){
    parent.open=true
    parent=parent.parentElement?.closest('details')??null
  }
  const letter=position.letter
  const top=letter===undefined?undefined:lineTop(node,letter)
  window.scrollTo(0,scrollY+(top??node.getBoundingClientRect().top)-(position.offset??0))
}
