import {s,type Batch} from './batch.ts'
import {basilGreek,correspondence,eighth} from './basil.ts'
import type {Citation,Special} from './model.ts'

const day='2026-12-28'
const set='Letters 58–60 and 225'
const text='basil-kindred'
const scan=(n:number,cue:string):Citation=>['zaKin',cue+' · p. '+n,'page='+(88+n)]
const pg=(n:number,cue:string):Citation=>['zaKinGreek',cue+' · col. '+n,'page='+(6+Math.ceil(n/2))]
const copy=(n:number,url:string)=>s('Letter '+n,'Basil of Caesarea','Wikisource contributors, after Blomfield Jackson, 1895. Compare the scan.',url,'Free','English',day)
const sources={
  zaKin:{...eighth(set,'Pp. 159–161 and 267. The first letter is to Basil’s brother Gregory. His uncle, also Gregory, is the recipient of the next two.'),checked:day},
  zaKinGreek:{...basilGreek(set,'Cols. 408–416, 840–841. See the last sentence before the heading for 61 in col. 416.'),checked:day},
  zaW58:copy(58,'https://en.wikisource.org/wiki/Nicene_and_Post-Nicene_Fathers:_Series_II/Volume_VIII/The_Letters/Letter_58'),zaW59:copy(59,'https://en.wikisource.org/wiki/Nicene_and_Post-Nicene_Fathers:_Series_II/Volume_VIII/The_Letters/Letter_59'),
  zaW60:copy(60,'https://en.wikisource.org/wiki/Nicene_and_Post-Nicene_Fathers:_Series_II/Volume_VIII/The_Letters/Letter_60'),zaW225:copy(225,'https://en.wikisource.org/wiki/Nicene_and_Post-Nicene_Fathers:_Series_II/Volume_VIII/The_Letters/Letter_225'),
  zaUni:s('Gregory of Nyssa','University of Graz','Sources for the Church Fathers, section on the life. See the dates of the appointment, deposition and return.','https://patristics.uni-graz.at/en/sources-for-the-church-fathers/gregory-of-nyssa/','Free','English',day),
  zaGray:s('Gregory of Nyssa as Biographer · Weaving Lives for Virtuous Readers','Allison L. Gray','Publisher’s sample. Includes the table of contents and the opening of the introduction. See especially pp. 2 and 4–9.','https://cdn.mohrsiebeck.com/e9,0f60306c0b42efac644c2e48d2de76.pdf','Preview','English',day),
  zaSir:s('Sirach 40','New American Bible, Revised Edition','United States Conference of Catholic Bishops.','https://bible.usccb.org/bible/sirach/40','Free','English',day)
}
function letter(n:number,a:number,b:number,minutes:number,title:string,pages:string,lead:string,cue:string,note:string,...references:Citation[]):Special{
  return {person:'basil',title,note,reading:{source:'zaKin',work:correspondence,span:'Letter '+n+' · '+pages,minutes,lead,cue,local:[text,a,b],
    anchor:'page='+(88+parseInt(pages.split(' ')[1])),references:[...references,['zaW'+n,'Letter '+n+' on a single page']]}}
}

export default {
  sources,
  extras:{
    'basil-third':letter(58,0,2,5,'A third letter','pp. 159–160',
      'There are two Gregories in this letter. One is Basil’s uncle, a bishop from whom he would dearly like to hear. The other is his brother, who comes with a letter. Watch the first three things Basil does when he receives it.',
      'Start at LVIII in the right column of p. 159. Stop at the demand about the form of the invitation on p. 160.',
      'There is a small astonishment in the middle of this outburst. Basil has written an answer. He will take the chance of addressing someone who has never written to him. What would it cost him to discard a genuine invitation? [Hear the voice he uses with his uncle.](#/read/basil-silence)',
      pg(408,'The charge'),['zaGray','A historian’s reading · p. 8 and note 24','page=23']),
    'basil-silence':letter(59,3,6,7,'How long can two men keep quiet?','pp. 160–161',
      'Basil writes to his uncle Gregory. Try to put yourself in the place of a man who has been called gentle and peaceable by the one person in the world who has reason to question it.',
      'Begin low in the left column on p. 160 at LIX. Read through the request for a definite answer on p. 161.',
      'What would be left of this quarrel if both men were entirely willing to abandon it and each had already said in public that he would not be the first to do so? Now see [how much Basil will leave to his uncle to decide](#/read/basil-visitor).',
      pg(409,'The heading and first two lines'),['nzLCall','The first voice in the letter · Isaiah 42.14','29042014']),
    'basil-visitor':letter(60,7,8,3,'Even now, my brother','p. 161',
      'The man accused of bringing a made-up letter has arrived with a letter. This time listen for a distinction between two kinds of message.',
      'Begin at LX in the left column on p. 161. Continue to the last sentence, opposite the Latin in the Greek edition. The editions differ over who was to hear the message.',
      'They can make new arrangements about what to entrust to Gregory. That seems a considerable achievement for three members of a family. Later Basil will have occasion to [defend his brother before an official](#/read/basil-hearing).',
      pg(413,'Basil receives his brother'),pg(416,'The last sentence')),
    'basil-hearing':letter(225,9,11,5,'If there was a fault, it was ours','p. 267',
      'Basil’s brother Gregory is now the bishop of Nyssa. A hearing has been called. His friends have to explain to an official called Demosthenes why Gregory has failed to appear.',
      'Letter CCXXV starts in the left column of p. 267 and ends in the right. Read the description of Gregory’s illness with Basil’s reference to his own health near the end.',
      'It is hard to tell who would come off worse if Basil’s petition succeeded in getting the case reopened at home. Nothing in the letter guarantees a good outcome. When Gregory has his own story to tell, listen for [what his sister makes of it](#/read/mac-complaint).',
      pg(840,'The summons'),['nyO','The removal from office and the return'])
  }
} satisfies Batch

export const kindredNotes:Record<number,[string,string,Citation[]]>={
  0:['What was in the letter?','We have the delight and the thanksgiving. We have an uncle’s denial as reported by the man who is writing. We have no words from the letter he showed his friends. In the Greek, συμπλάσας and πλάσμα, the act of making something up and the thing made up, come close together.\n\nAllison Gray sees an effort to mend a family quarrel. Read that judgement beside Basil’s admission that he does not know what Gregory thought he was doing.',
    [scan(159,'The accusation, and the editor’s inference in note 3'),pg(408,'A letter brought to Basil'),['zaGray','Introduction, pp. 8–9 · including note 24','page=23']]],
  1:['What can be entrusted to him?','Where Jackson has “unworthy minister” the word ἀναξιόπιστος can be more pointed still. This is someone who cannot be trusted with such business. In [the next letter but one](#/read/basil-visitor), what remains of the charge?',
    [pg(409,'Beside the Latin at the top of the page')]],
  2:['A need the brother could meet','The reference is to the wisdom of Ben Sira. The old note may send you to Ecclesiastes, a book without a fortieth chapter. Here it is Ecclesiasticus, also called Sirach. Read a little further in the verse. How much help can even a brother give?',
    [scan(160,'The abbreviation in note 1'),['zaSir','Kin in time of trouble · Sirach 40.24','28040024']]],
  3:['An old date and a damaged line','The note to Letter 59 on p. 160 gives 361 and also says the date is much the same as that of Letter 58. The preceding note puts 58 in 371. In the Greek and Latin volume both headings have 371 in the notes. Best leave the precise date open. The article in brackets in the second quotation is supplied where the paper copy is hard to read.\n\nThe silence and the woman in labour are in a single verse of Isaiah. In the mouth of the prophet it is God who is at the end of his endurance.',
    [scan(159,'Note 2'),scan(160,'Note 3'),pg(409,'Note to Letter LIX at the foot'),['nzLCall','The voice · Isaiah 42.14','29042014']]],
  4:['Who is speaking for whom?','The cost of this silence to Basil himself takes up a good part of the letter. The city gets a sentence. How difficult would it be for his uncle to read the sentence about the city without hearing a plea on behalf of the man?',
    [pg(412,'The end of section 1')]],
  5:['Two invitations','Basil has borrowed the opening of the second chapter of Philippians. Paul goes on to ask his friends to have the mind of Christ. Basil goes on to ask for relief from his sadness. Look at the argument for a meeting that precedes the end of the paragraph. How could a refusal to meet deprive someone of the chance to do him good?',
    [['anPhil','The beginning of the appeal · Philippians 2.1–2','58002001'],pg(413,'The impossibility of correction')]],
  6:['The smallest person','In Matthew someone looking round for the greatest person in the kingdom is asked to look at a child. Now there are whole cities involved. Whose interests could disappear in a dispute about the standing of two bishops?',
    [['scM18','The little ones · Matthew 18.10','48018010'],scan(161,'The first lines and note 1')]],
  7:['Care received','Try the test that Basil takes from the Gospel on the last visit his brother made. He has been ill and can say in some detail what Gregory’s presence has meant. What did he tell Gregory in [Letter 58](#/read/basil-third) he should have done?',
    [['anJohn13','How to tell who belongs to Christ · John 13.34–35','51013034'],scan(161,'The visitor')]],
  8:['In which direction?','The English in the 1895 printing has “to you”. The old Greek reads εἰπεῖν ἡμῖν, to tell us. The Latin beside it has nobis. In the first case Basil has entrusted no spoken message to his brother to take back. In the second he has spared him having to say anything on arrival. The English here keeps Jackson’s words.\n\nEither way there is a reservation at the end. What change has become possible between the brothers even with that reservation still in place?',
    [scan(161,'Just above LXI'),pg(416,'Compare ἡμῖν and nobis above the next letter')]],
  9:['Whose business?','The heading presents this as a collective approach to an official. Read the last words of this paragraph very slowly. How far can a churchman acknowledge the right of an official to ask questions about the Church while at the same time asking him to do something about the answers?',
    [scan(267,'The heading, the opening and note 3'),pg(840,'The plural in the first line')]],
  10:['How far did he get?','Basil is pressing two things on the official at once. His brother obeyed the summons, and he had to stop. Even the mention of the soldiers helps Basil to show how little control Gregory had over his own movements. We have no account of it here from the men who were guarding him.',
    [scan(267,'From the name of Philochares'),pg(840,'The soldiers')]],
  11:['How to divide the work','Let the treasurers account for the money. Let the bishops who made Gregory a bishop answer for his appointment. One of those bishops is writing the letter. What sort of risk does Basil run by speaking in the first person plural?\n\nThis letter did not save Gregory’s position. He lost it in 376 and returned in 378. When he later [asks a man in power to spare a life](#/read/nyssa-case) see how much more he is prepared to leave unsaid about the charge.',
    [scan(267,'Two questions for investigation'),['nyO','The account of the deposition and return'],['zaUni','Under Life, the two dates and the opposition to Gregory']]]
}
