import type {Art, Book, GuidePart, Pair, Person, Source, Sources, Special} from './model.ts'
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
export const pdfDownload=(s:Source):Source=>({...s,pdf:s.url})

// Only for articles with a working viewer on the journal’s own domain.
// Keep the downloadable file beside the viewer in case the reader prefers paper.
export function journalViewer(s:Source,plugin='pdfJsViewer/pdf.js'):Source {
  const viewer=new URL(s.url).origin+'/plugins/generic/'+plugin+'/web/viewer.html?file='
  return {...pdfDownload(s),url:viewer+encodeURIComponent(s.url)}
}

export const oca='Orthodox Church in America'
export const webText=(text:string)=>':~:text='+encodeURIComponent(text).replaceAll('-','%2D')
export function sequence(source:string, movement:string, rows:[string,string,number,string,string,string?][]):GuidePart[] {
  return rows.map(([title,span,minutes,cue,pause,anchor])=>({title,movement,pause,reading:{source,span,minutes,cue,anchor}}))
}
