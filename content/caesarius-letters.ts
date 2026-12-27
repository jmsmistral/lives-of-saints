import {s,webText,type Batch} from './batch.ts'
import {day,chapter,speaker} from './gregory-texts.ts'
import {eighth,basilGreek,correspondence} from './basil.ts'
import type {Citation,Special} from './model.ts'

const basil='Basil of Caesarea'
const g=(title:string,url:string)=>s(title,speaker,'Browne and Swallow, 1894. Wikisource transcription, including the editors’ introduction.',url,'Free','English',day)
const b=(title:string,url:string)=>s(title,basil,'Blomfield Jackson, 1895. Wikisource transcription, with the notes.',url,'Free','English',day)
const sources={
  ncSeven:g('Letter 7 · To Caesarius','https://en.wikisource.org/wiki/Nicene_and_Post-Nicene_Fathers:_Series_II/Volume_VII/Letters_of_Gregory_Nazianzen/Miscellaneous_Letters/To_His_Brother_Caesarius/Letter_VII'),
  ncTwenty:g('Letter 20 · To Caesarius','https://en.wikisource.org/wiki/Nicene_and_Post-Nicene_Fathers%3A_Series_II/Volume_VII/Letters_of_Gregory_Nazianzen/Miscellaneous_Letters/To_His_Brother_Caesarius/Letter_XX'),
  ncTwentyNine:g('Letter 29 · To Sophronius','https://en.wikisource.org/wiki/Nicene_and_Post-Nicene_Fathers:_Series_II/Volume_VII/Letters_of_Gregory_Nazianzen/Miscellaneous_Letters/To_Sophronius,_Prefect_of_Constantinople/Letter_XXIX'),
  ncLetters:eighth('To Caesarius, Sophronius and Aburgius','Letters 26 and 32–33 on pp. 131, 134–135.'),
  ncGreek:basilGreek('Letter 26 · To Caesarius','Cols. 301 and 304.'),
  ncBToC:b('Letter 26 · To Caesarius, brother of Gregory','https://en.wikisource.org/wiki/Nicene_and_Post-Nicene_Fathers%3A_Series_II/Volume_VIII/The_Letters/Letter_26'),
  ncBToS:b('Letter 32 · To Sophronius the Master','https://en.wikisource.org/wiki/Nicene_and_Post-Nicene_Fathers%3A_Series_II/Volume_VIII/The_Letters/Letter_32'),
  ncBToA:b('Letter 33 · To Aburgius','https://en.wikisource.org/wiki/Nicene_and_Post-Nicene_Fathers:_Series_II/Volume_VIII/The_Letters/Letter_33'),
  ncPaul:chapter('Romans 6','romans/6'),
  ncErr:chapter('Romans 7','romans/7'),
  ncQuake:s('Church History · IV.11','Socrates of Constantinople','Tr. A. C. Zenos, Nicene and Post-Nicene Fathers, second series, II, 1890. Revised at New Advent.','https://www.newadvent.org/fathers/26014.htm','Free','English',day)
}
function send(by:'Gregory'|'Basil',n:number,i:number,pages:string,copy:string,minutes:number,title:string,lead:string,cue:string,note:string):Special{
  const first=by==='Gregory'
  const span='Letter '+n+' · p'+(pages.includes('–')?'p':'')+'. '+pages
  return {person:first?'gregory-nazianzus':'basil',title,note,
    reading:{span,work:first?'nazianzen-letters':correspondence,source:first?'nzMessages':'ncLetters',
      anchor:'page='+(parseInt(pages)+(first?74:88)),minutes,local:[first?'naz-caesarius':'basil-caesarius',i,i],
      lead,cue,references:[[copy,'The letter with the nineteenth-century notes']]}}
}
export default {
  sources,
  extras:{
    'nc-blush':send('Gregory',7,0,'457–458','ncSeven',6,'What people are saying',
      'Caesarius, a doctor, has a chance to make his way at the court of Julian. His father is a bishop. His brother can already hear the objections at home. Listen for the change of voice when Gregory begins to speak in his own defence.',
      'From the blush at the start of Letter VII to the smoke and fire at the end. Skip the long introduction in brackets on a first reading.',
      'Gregory has given his father assurances about a decision which his brother has yet to make. How much of the letter would survive if the doctor had no private means? Leave the question open until [Caesarius is nearly killed](#/read/nc-shake).'),
    'nc-shake':send('Gregory',20,1,'459','ncTwenty',4,'A bore on the subject',
      'Caesarius has escaped the earthquake at Nicaea. Gregory has an admission to make about the number of times he has written to him. Find the other admission, in brackets, about which jobs might still be open to a Christian.',
      'The whole of XX, from the uses of fright to the hope that they may give thanks together.',
      'At what point does a man whose life has been spared owe anyone a story about it? Gregory is already imagining the use others might make of theirs. [Basil also wrote to the survivor.](#/read/nc-give-thanks)'),
    'nc-give-thanks':send('Basil',26,0,'131','ncBToC',4,'Paid by the living',
      'One man nearly died. Two men have been given something. Begin by asking who the gift is for. Look again when Basil begins to describe exactly what it feels like to expect to die.',
      'All of XXVI, from the thanks at the top of the letter to the recollection of speaking face to face.',
      'Which of your own hopes for another person could you offer only as a guess? Keep the word “debt” in mind for [a letter about the same man’s property](#/read/nc-sophronius).'),
    'nc-sophronius':send('Gregory',29,2,'465','ncTwentyNine',5,'The first of his friends',
      'Caesarius is dead. A friend with influence might help. Gregory tries out a piece of wisdom about the instability of human affairs. See how far he gets with it before he has to name his brother.',
      'Read XXIX from the turning circle to the appeal to Sophronius to choose his own means of helping. The introduction begins on p. 464.',
      'The letter gives Sophronius a place of extraordinary honour, then threatens to take it away. What could it mean to be a friend to a dead man? [Basil takes the question to the same official.](#/read/nc-treasury)'),
    'nc-treasury':send('Basil',32,1,'134–135','ncBToS',6,'Who can ask for proofs?',
      'The goods have gone to the poor. People say that Caesarius owed them money. In the first half of the letter look for a supposition the people dividing up the estate have made. In the second, find a man with the authority to test it.',
      'Start at the foot of the right column under XXXII. Read both sections, through the two short pleas to Sophronius.',
      'Could giving a claimant everything he asks for be a way of avoiding his claim on one’s attention? There may be a creditor here who needs the money badly. [Basil sounds out a friend in a letter that may belong here.](#/read/nc-aburgius)'),
    'nc-aburgius':send('Basil',33,2,'135','ncBToA',2,'Dragged into public life',
      'Someone who wants to live quietly must answer demands for money. Basil asks Aburgius for advice. See how little it would be possible to recover about the case if only this letter survived.',
      'All of XXXIII, to the choice of people to approach. Comes Thesaurorum is the treasury official.',
      'Basil knows what Gregory would be good at and what he would find intolerable. How much weight ought a friend’s knowledge of one’s limitations to carry in a public dispute? Go back to [the letter in which Gregory had to speak for himself](#/read/nc-sophronius).')
  }
} satisfies Batch

type Notes=Record<number,[string,string,Citation[]]>
export const cGregory:Notes={
  0:['Another Caesarius','In the old edition a heading extends over several letters to a man named Caesarius. Bradley Storin distinguishes a magistrate of that name in 14 and 23 from the brother in 7 and 20. Keep to the latter two here.\n\nThere is a second danger in the heading. The introduction tells us what Caesarius did. Inside the letter his brother is repeating the sort of thing that people say. Even the description of his mother as too weak to be trusted with the news belongs to this attempt to recall him. [Meet Nonna in the account written after her husband died.](#/read/death-of-his-father-3)',
    [['nzPortrait','Storin on the sequence in the manuscripts · p. 49'],['nzLettersIII','The grouping by recipient'],['ncSeven','The editorial account of the emperor’s intentions']]],
  1:['The change of pronoun','Gregory takes his share of the fright and the deliverance. You could read this whole letter without learning where the earthquake took place. Only at the end can you be quite certain that the men are apart. For the disaster itself compare Socrates, writing in the next century. He tells us about Nicaea, and nothing here about Caesarius.\n\nAt home or away, Paul says, we seek to please the Lord. Gregory slips a second pair into the sentence, private life and public employment. The older editors could find no source for the earlier saying attributed to Peter.',
    [['nzLetterGreek','Letter 20 · cols. 53 and 56','page=33'],['nzInBody','2 Corinthians 5.6–9','55005006'],['ncTwenty','The note on Peter'],['ncQuake','Socrates IV.11 · the consuls and the day in October',webText('an earthquake in Bithynia')]]],
  2:['How much has happened?','A servant reading the introduction above this letter might have a case to answer. In the letter itself Gregory has heard that enemies are plundering the estate, or are going to. Compare that sentence with the certainty of the editors’ account and with [Basil’s much more specific allegations](#/read/nc-treasury). We have the case for the family. Listen for [the announcement at the funeral](#/read/brother-caesarius-10).',
    [['nzMessages','The introduction and the letter · pp. 464–465','page=538'],['ncBToS','The other advocate']]]
}
export const cBasil:Notes={
  0:['One of us has nearly died','The command to give ourselves to God as people alive from the dead comes from Paul’s account of baptism. The English printing sends us to the wrong chapter. See the Greek note at the foot of col. 301.\n\nMost of the letter is in the plural. Towards the end Basil distinguishes the danger he has known himself from what he imagines Caesarius must have felt. We have no promise in the survivor’s own hand. [Gregory speaks of a letter](#/read/brother-caesarius-7) at the funeral. Start with [his brother’s almost embarrassed invitation](#/read/nc-shake) before trying to tell anyone what their survival means.',
    [['ncPaul','Romans 6.3–13 · the command in v. 13','53006013'],['ncGreek','Romans 6.13 · foot of col. 301','page=155'],['ncLetters','“Rom. vii. 13” · p. 131, note 3','page=219'],['ncErr','The other verse · Romans 7.13','53007013']]],
  1:['Whose debt?','The words about the poor come to us as something Caesarius is reported to have said. Basil’s contempt for enslaved members of the household takes the place of any account from them. The men demanding money get little better. It matters that Basil wants somebody who can require evidence.\n\n“Gregory the bishop” introduces another difficulty. The father was already a bishop. The son had yet to become one on the usual dating of these letters. Jackson records a suggestion that a reader’s identification in the margin slipped into the text.',
    [['ncLetters','Notes at the foot of p. 135 · both columns','page=223'],['ncTwentyNine','Gregory’s account to Sophronius']]],
  2:['Which Gregory?','A bishop, a friend, a man without money, the same treasury official. The editor records both an argument for reading these two letters together and an older view that the second concerns Gregory of Nyssa. Neither Caesarius nor the creditors appear by name here.',
    [['ncLetters','Letter 33 · see note 2, right column','page=223'],['ncBToS','Read again for the official Basil wants to involve']]]
}
