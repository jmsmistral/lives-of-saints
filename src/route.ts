import {lives,nameFor,visitFor} from '../content/library.ts'

const indexes=new Set(['','about','about/texts','about/plates','paths','lives','lives/companion','books','books/guides','books/here','shelf','shelf/saved','shelf/notes','practices'])

// Only a public identifier enters the location. A selected edition or
// a point in the essay may be linked independently of the personal place.
export function route(path:string){
  const [section='',id='',target='']=path.split('/')
  const valid=/^[a-z]+(?:\/[A-Za-z0-9][A-Za-z0-9-]*){0,2}$/.test(path)
  if(valid&&section==='books'&&id==='saint'&&Object.hasOwn(lives,target)){
    return {section,id,target,current:'',read:'',visit:undefined}
  }
  const visit=valid&&section==='paths'&&target?visitFor(path):undefined
  const reflection=Object.hasOwn(lives,id)||(section==='read'&&id==='return')
  if(valid&&target==='after'&&(section==='lives'||section==='read')&&reflection){
    return {section:'read',id,target,current:'read/'+id,read:id,visit:undefined}
  }
  const anchor=section==='books'&&target==='editions'
  const current=visit?.step.key??(id?section+'/'+id:'')
  if(!indexes.has(path)&&(!valid||!nameFor(current)||target&&!anchor&&!visit)){
    return {section:'missing',id:'',target:'',current:'',read:'',visit:undefined}
  }
  const read=visit?.step.read||(section==='read'?id:'')
  return {section,id,target,current,read,visit}
}
