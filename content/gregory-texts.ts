import {s} from './batch.ts'

export const day='2026-12-27'
export const speaker='Gregory of Nazianzus'
export const printed='Tr. Charles Gordon Browne and James Edward Swallow. Nicene and Post-Nicene Fathers, second series, vol. VII, ed. Philip Schaff and Henry Wace. New York, Christian Literature Company, 1894.'
export function seventh(title:string,where:string){
  return s(title,speaker,printed+' '+where+' University of Toronto copy. PDF, about 66 MB. Add 74 to the printed page number.','https://archive.org/download/selectlibraryofn07schauoft/selectlibraryofn07schauoft.pdf','Free','English',day)
}
export function grec(title:string,where:string){
  return s(title,speaker,'J. P. Migne, Patrologia Graeca 36. Petit-Montrouge, 1858. '+where+' PDF, about 59 MB. Greek and Latin on facing columns.','https://archive.org/download/PatrologiaGraeca/Patrologia%20Graeca%20Vol.%2036.pdf','Free','Greek and Latin',day)
}
export const chapter=(name:string,path:string)=>s(name,'New American Bible, Revised Edition','United States Conference of Catholic Bishops.','https://bible.usccb.org/bible/'+path,'Free','English',day)
export const npnfCredit='Tr. Charles Gordon Browne and James Edward Swallow. Nicene and Post-Nicene Fathers, second series, VII (1894). Public domain. Based on the Wikisource transcription, checked against the Toronto scan with AI assistance. Shorter paragraphs, corrections from the printing and occasional changes to spacing and punctuation. See the scan for editorial notes.'
export const ws='https://en.wikisource.org/wiki/Nicene_and_Post-Nicene_Fathers:_Series_II/Volume_VII/'
