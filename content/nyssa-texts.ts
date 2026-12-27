import {s} from './batch.ts'
import {day} from './gregory-texts.ts'

export const nyssen='Gregory of Nyssa'
export const fifthEdition='William Moore and Henry Austin Wilson, tr. Nicene and Post-Nicene Fathers, second series, V, ed. Philip Schaff and Henry Wace. Copyright 1893. Reprint, Charles Scribner’s Sons, New York, 1917.'
export function fifth(title:string,where:string){
  return s(title,nyssen,fifthEdition+' '+where+' PDF, about 72 MB. Add 20 to the printed page number.','https://archive.org/download/selectlibraryofn05scha/selectlibraryofn05scha.pdf','Free','English',day)
}
export function pg46(title:string,where:string){
  return s(title,nyssen,'Greek and Latin, J. P. Migne, Patrologia Graeca 46, Paris, 1863. '+where+' PDF, about 51 MB.','https://archive.org/download/PatrologiaGraeca/Patrologia%20Graeca%20Vol.%2046.pdf','Free','Greek and Latin',day)
}
