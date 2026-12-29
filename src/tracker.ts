import {books,comparison,extras,guides,lives,people,personFor,selections,stopId,stops} from '../content/library.ts'
import {companionForBook} from '../content/companions.ts'
import type {Reader} from './state.ts'

// Build from the edition, never from saved titles, visits or the current search.
// Each guide is counted by its sittings, even when marked as a whole.
export function readingProgress(items:Reader['items']){
  const passages=[...Object.keys(lives),...Object.keys(extras)]
  let total=passages.length
  let completed=passages.filter(id=>items['read/'+id]?.read).length
  for(const book of Object.keys(books)){
    const parts=guides[book]
    const count=parts?.length||1
    total+=count
    if(items['books/'+book]?.read)completed+=count
    else parts?.forEach((_,i)=>{if(items['read/'+stopId(book,i)]?.read)completed++})
  }
  const percent=total?completed*100/total:0
  const label=percent>0&&percent<.01?'<0.01%':percent>99.99&&percent<100?'>99.99%':
    percent.toLocaleString('en-GB',{maximumFractionDigits:2})+'%'
  return {completed,total,label}
}

// A guide's companion is the life selected by the editors. Some books
// without guides belong to several lives. Keep those associations together.
function bookPeople(book:string){
  const companion=companionForBook[book]
  return companion?[lives[companion]]:people.filter(p=>p.books.includes(book))
}
export function readingDetails(key:string){
  const [type,id]=key.split('/')
  const sitting=type==='read'?stops[id]:undefined
  const book=type==='books'?id:sitting?.book
  const pair=type==='together'?comparison(id):undefined
  const related=book?bookPeople(book):pair?pair.passages.map(([read])=>personFor(read)):
    [type==='lives'?lives[id]:type==='read'?personFor(id):undefined]
  const saints=related.flatMap(p=>p?[{name:p.name,dates:p.dates}]:[])
  const parts=type==='books'?guides[id]:undefined
  const passages=parts?parts.map((_,i)=>stopId(id,i)):type==='books'?
    Object.values(selections[id]??{}).flat():pair?pair.passages.map(([read])=>read):[]
  return {saints,passages,group:parts?'Sittings':'Passages'}
}
