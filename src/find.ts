// Fold spelling variants for lookup only. Preserve the marks that carry
// vowels in scripts such as Malayalam and recompose Hangul syllables.
export const normal=(s:string)=>s.normalize('NFD').toLowerCase()
  .replace(/[\u0300-\u036f\u064b-\u065f]/g,'').normalize('NFC')
  .replaceAll('æ','ae').replaceAll('œ','oe').replaceAll('ø','o').replaceAll('ł','l')
  .replaceAll('đ','d').replaceAll('ß','ss').replaceAll('ς','σ')
  .replace(/[‘’ʼ']/g,'').replace(/[^\p{L}\p{M}\d]+/gu,' ').trim()

// Avoid matching ‘king’ in ‘working’ while allowing unfinished words and
// short names. An exact phrase takes precedence over a bag of keywords.
const smallWords=new Set('a an and are as at about by can did does for from have how i in is it of on or should that the to what when where who why with'.split(' '))
const forms:Record<string,string>={cares:'care',caring:'care',prayed:'pray',praying:'pray',prayers:'prayer',working:'work',grieving:'grie',forgiving:'forgiv',forgiveness:'forgiv',labourers:'labour',neighbours:'neighbour'}
export function query(input:string){
  const raw=normal(input)
  const phrase=raw.replace(/^(?:saint|st|saints|sts) /,'')
  const words=phrase.split(' ')
  const keep=words.filter(w=>!smallWords.has(w))
  return {phrase,words:(keep.length?keep:words).map(w=>Object.hasOwn(forms,w)?forms[w]:w)}
}
export type Query=ReturnType<typeof query>
export function contains(s:string,word:string){
  if(word==='hospital')return /(?:^| )hospitals?(?: |$)/.test(s)
  if(word==='france')return /(?:^| )france(?: |$)/.test(s)
  return /^[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]+$/u.test(word)?
    s.includes(word):s.startsWith(word)||s.includes(' '+word)
}
export function rank(s:string,q:Query){
  if(!q.phrase||!s)return 0
  if(s===q.phrase)return 5
  if(s.startsWith(q.phrase+' '))return 4
  if(contains(s,q.phrase))return 3
  if(q.words.every(w=>contains(s,w)))return 2
  return 0
}
