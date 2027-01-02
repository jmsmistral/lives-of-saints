export type Access = 'Free' | 'Preview' | 'Purchase' | 'Borrow' | 'Uncertain'
export type Genre = 'Life' | 'Own words' | 'Testimony' | 'Prayer' | 'Commentary'
export type Setting = 'Early' | 'Catholic' | 'Eastern Orthodox' | 'Oriental Orthodox'
export type Church = 'Catholic' | 'Eastern Orthodox' | 'Oriental Orthodox'
export type Source = {
  title: string
  by: string
  edition: string
  url: string
  pdf?: string // Publisher sends this as a download. A separate viewer, where checked, is the main URL.
  checked: string
  access: Access
  language: string
}
export type Sources = Record<string, Source>
export function source(title: string, by: string, edition: string, url: string,
  access: Access = 'Free', language = 'English', checked = '2026-12-26'): Source {
  return {title, by, edition, url, checked, access, language}
}
export type Art = {
  file: string
  size: [width:number, height:number]
  alt: string
  title: string
  maker: string
  date: string
  collection: string
  licence: string
  licenceUrl?: string
  url: string
  checked: string
}
export type Reading = {
  source: string
  work?: string // Explicit choice if several books cite this source.
  span: string
  cue: string
  action?: string // Specific label for an external document or image
  lead?: string // Brief context before a selected passage, beyond the locator
  minutes: number
  anchor?: string
  local?: [string, number, number]
  intervening?: [first:number, last:number, invitation:string] // Available in place, outside the proposed reading.
  references?: Citation[] // Parallel texts and witnesses for this reading
  second?: {source: string, span: string, cue: string, anchor?: string, action?: string}
}
export type StudySection = [heading: string, ...paragraphs: string[]]
export type Citation = [id: string, where: string, anchor?: string]
export type Person = {
  id: string
  name: string
  aliases: string[]
  // Use 1515–1582, c. 251–356, Died 1900 or 6th century as the evidence permits.
  // Preserve alternative years and identify traditional or uncertain dates.
  dates: string
  place: string
  setting: Setting
  community?: string
  century: number
  region: string
  states: string[]
  themes: string[]
  recognition: [church: Church, evidence: string, detail: string, anchor?: string][]
  discovery?: string
  art?: string
  title: string
  scene: string
  question: string
  reading: Reading
  sections: StudySection[]
  response: string
  evidence: Citation[]
  books: string[]
  deeper: Citation
  next: [person: string, reason: string]
  moment?: string
  extended?: boolean
}
export type Book = {
  title: string
  subtitleLang?: string
  abridges?: string // A separate reading order and bookmark in a shorter version of this work.
  by: string
  genre: Genre
  editions: Citation[]
  partSources?: string[]  // Separate chapter or folio URLs belonging to a listed edition
  scope: string
  note: string
  borrow?: string
  art?: string
}
export type GuidePart = {
  movement: string
  title: string
  reading: Reading
  pause: string
  skip?: [resumeAt: string, invitation: string]
}
export type Pair = {
  id: string
  theme: string
  people: [string, string]
  question: string
  bridge: string
}
export type Special = {person: string, title: string, note: string, reading: Reading}
export type Term = {
  term:string
  aliases?:string[]
  context:string
  definition:string
  text:string[]
  readings:string[]
  sources:Citation[]
  related:string[]
  themes?:string[]
}
export type Comparison = Pick<Pair,'theme'|'question'|'bridge'> & {
  passages: [[reading:string, scene:string], [reading:string, scene:string]]
}
export type Path = {
  together?: Comparison
  title: string
  question: string
  intro: string
  steps: [reading: string, reason: string][]
  art: string
  difficulty: [title: string, argument: string]
  returnTo: [reading: string, why: string]
  longer: [book: string, why: string]
}
export type Month = {
  question: string
  opening: string
  main: string
  art?: string
  edition: string
  plan: [start: number, end: number, aim: string, span: string][]
  pairing: string
  companion: [passage: string, reason: string]
  revisit: [passage: string, reason: string]
  forward: string
}
