import type {Art, Book, GuidePart, Pair, Person, Sources, Special} from './model.ts'
export {source as s} from './model.ts'
export type Batch = {
  people?: Person[]
  sources?: Sources
  art?: Record<string,Art>
  books?: Record<string,Book>
  pairs?: Pair[]
  guides?: Record<string,GuidePart[]>
  extras?: Record<string,Special>
}
export const oca='Orthodox Church in America'
export const webText=(text:string)=>':~:text='+encodeURIComponent(text).replaceAll('-','%2D')
export function sequence(source:string, movement:string, rows:[string,string,number,string,string,string?][]):GuidePart[] {
  return rows.map(([title,span,minutes,cue,pause,anchor])=>({title,movement,pause,reading:{source,span,minutes,cue,anchor}}))
}
