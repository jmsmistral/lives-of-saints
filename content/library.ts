import type {Art, Book, GuidePart, Month, Pair, Path, Person, Reading, Sources, Special, Term} from './model.ts'
import * as first from './first.ts'

export const people: Person[] = [...first.people]
export const sources: Sources = {...first.sources}
export const books: Record<string,Book> = {...first.books}
export const art: Record<string,Art> = {...first.art}
export const pairs: Pair[] = [...first.pairs]
export const guides: Record<string,GuidePart[]> = {}
export const extras: Record<string,Special> = {}
export const paths: Record<string,Path> = {}
export const terms: Record<string,Term> = {}
export const year: Month[] = []
export const lives: Record<string,Person> = Object.fromEntries(people.map(p=>[p.id,p]))
export const evenings = pairs.flatMap(p=>p.people)
export const stops: Record<string, {book:string, index:number, part:GuidePart}> = {}
export const stopId = (book:string,index:number) => book+'-'+(index+1)
for (const [book,parts] of Object.entries(guides)) {
  parts.forEach((part,index)=>{stops[stopId(book,index)]={book,index,part}})
}
export function reading(id:string): Reading {
  return lives[id]?.reading ?? extras[id]?.reading ?? stops[id]?.part.reading
}
export function readingTitle(id:string) {
  if (lives[id]) return lives[id].name+' · '+lives[id].title
  if (extras[id]) return lives[extras[id].person].name+' · '+extras[id].title
  if (stops[id]) return books[stops[id].book].title+' · '+stops[id].part.title
  return ''
}
export function sourceHref(id:string,anchor?:string) {
  return sources[id].url + (anchor ? '#'+anchor : '')
}
export function personFor(id:string): Person | undefined {
  return lives[id] ?? lives[extras[id]?.person]
}
export function workFor(source:string) {
  return Object.keys(books).find(k=>books[k].editions.some(([ref])=>ref===source))
}
export function nameFor(key:string) {
  const [type,id]=key.split('/')
  switch(type){
    case 'lives':return lives[id]?.name
    case 'read':return readingTitle(id)
    case 'books':return books[id]?.title
    case 'together':return pairs.find(p=>p.id===id)?.theme
    case 'paths':return id==='first-evenings'?'The first evenings':id==='year'?'A year in the company of saints':paths[id]?.title
    case 'practices':return terms[id]?.term
  }
}
export function origin(id:string) {
  const url=new URL(sources[id].url)
  return url.hostname.replace(/^www\./,'')
}
