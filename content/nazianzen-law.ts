import {s,webText,type Batch} from './batch.ts'
import {grec,seventh,speaker,day,printed} from './gregory-texts.ts'
import type {Citation} from './model.ts'

const title='On the Words of the Gospel, “When Jesus Had Finished These Sayings,” Etc.'
const work='when-jesus-had-finished'
const study='The Fall of Eve and the Fate of Her Daughters: Competing Interpretations of Genesis 3:13 in 1 Timothy and Gregory of Nazianzus'
const where='Harvard Theological Review 118.3 (2025), pp. 504–525. DOI 10.1017/S0017816025100916.'
const sources={
  nlMatthew:seventh(title,'Oration 37. On Matthew 19.1–12. Pp. 338–344. There is an omission at the end of section 6 in the English.'),
  nlPG:grec('Oratio XXXVII · In dictum Evangelii','For the end of section 6 compare col. 289 on PDF page 153.'),
  nlRead:s('Oratio XXXVII · In dictum Evangelii',speaker,'Searchable Greek. Migne Reading Room, PG 36, cols. 281–308. Check the text against the printing.','https://www.mignereadingroom.org/PG/36/in_matth_19/281-308','Free','Greek',day),
  nlW:s(title,speaker,printed+' Oration 37. Wikisource transcription with the notes.','https://en.wikisource.org/wiki/Nicene_and_Post-Nicene_Fathers%3A_Series_II/Volume_VII/Orations_of_Gregory_Nazianzen/Oration_37','Free','English',day),
  nlNew:s(title,speaker,printed+' Oration 37, revised for New Advent. The omission at section 6 remains.','https://www.newadvent.org/fathers/310237.htm','Free','English',day),
  nlCerf:s('Discours 32–37',speaker,'Claudio Moreschini, critical text, introduction and notes. Paul Gallay, French translation. Sources Chrétiennes 318. Paris, Cerf, 1985. ISBN 9782204024105.','https://www.editionsducerf.fr/librairie/sc-318-discours-32-37/','Purchase','Greek and French',day),
  nlNotice:s('Grégoire de Nazianze, Discours 32–37 · notice','Alain Le Boulluec','Revue des Études Grecques 101 (1988), pp. 585–586. Persée.','https://www.persee.fr/doc/reg_0035-2039_1988_num_101_482_1550_t2_0585_0000_2','Free','French',day),
  nlEve:s(study,'Matthew J. Klem',where+' Cambridge University Press.','https://www.cambridge.org/core/journals/harvard-theological-review/article/fall-of-eve-and-the-fate-of-her-daughters-competing-interpretations-of-genesis-313-in-1-timothy-and-gregory-of-nazianzus/412B7741C492F7B050EB82FFD5F77E0F','Free','English',day),
  nlPdf:s(study,'Matthew J. Klem',where+' Full article in PDF. Printed p. 504 is PDF page 1.','https://www.cambridge.org/core/services/aop-cambridge-core/content/view/412B7741C492F7B050EB82FFD5F77E0F/S0017816025100916a.pdf/fall_of_eve_and_the_fate_of_her_daughters_competing_interpretations_of_genesis_313_in_1_timothy_and_gregory_of_nazianzus.pdf','Free','English',day)
}

export const lawNotes:Record<number,[string,string,Citation[]]>={
  0:['The words that dropped out','Browne and Swallow go from one Maker to one debt. At the end of section 6 in the Greek, after “man and woman”, there is more. Look for εἷς χοῦς, “one dust”. Here is a working translation of the missing stretch.\n\n“Both of us are the same dust. One image, one law, one death, one resurrection. Each of us was born of a man and a woman.”\n\nMigne prints “one death”. Klem notes its absence in some manuscripts. Even without it, the movement is extraordinary. To make a point about an unequal penalty Gregory has gone all the way from the handful of earth in Genesis to what will become of that earth on the last day.',
    [['nlMatthew','The English on the left · p. 340','page=414'],['nlPG','At the end of section 6, above the short piece of Latin · col. 289','page=153'],['nlPdf','Klem, pp. 508–509, especially note 13','page=6'],['taImage','Image · Genesis 1.27','01001027'],['dvGen','Dust · Genesis 2.7','01002007'],['nvAge','Blessing and curse · Sirach 3.9','28003009']]],
  1:['Whose body?','The word ὁμότιμον, of equal honour, appears twice. At the first occurrence the English asks simply whether the hearer is a body too. In the Greek, the man’s body has the same claim to honour as the woman’s. The honour will come back when the two are one flesh.\n\nTry reading the two claims about the serpent aloud, first in 1 Timothy, then here. One makes a point of Adam escaping deception. The other insists he did not. Gregory’s sharpest question concerns whom God became flesh for. Read it with [what he says about the woman who taught his father](#/read/death-of-his-father-3).',
    [['nlPG','The question in the last part of col. 289','page=153'],['nlPG','The one flesh · at the head of col. 292','page=154'],['vatTimothy','1 Timothy 2.11–15','62002011'],['perEve','What Eve says · Genesis 3.13','01003013'],['doDays','Ephesians 5.21–33','57005021'],['nlPdf','Gorgonia and Nonna · Klem, pp. 517–519','page=14']]]
}

export default {
  sources,
  books:{[work]:{title,by:speaker,genre:'Own words',scope:'Oration 37 · on Matthew 19',art:'naz',
    note:'Who made the law? When a preacher takes a question about divorce he has a question of his own about the sex of the legislators. Read [the two sections on the double standard](#/read/naz-equal) with his praise of his mother as a teacher. Listen for the word “both”.',
    borrow:'For a first visit, read sections 5–7 with Matthew 19 open. For the whole sermon allow time for the sharp divisions he makes among his listeners, especially in the address to eunuchs. His assumptions about people’s bodies and his harsh words about remarriage need a critical ear. For a close reading choose Moreschini and Gallay. The free translation drops an important part of section 6. The note here supplies it from the Greek.',
    editions:[
      ['nlMatthew','The whole sermon. It begins part of the way down p. 338.','page=412'],
      ['nlNew','A revised English text. Begin with the question about divorce in section 5.',webText('is it lawful for a man to put away his wife')],
      ['nlW','A transcription in the older English, with footnotes.'],
      ['nlPG','The double standard · cols. 289–292','page=153'],
      ['nlRead','Search the Greek from col. 289.','PG36-289'],
      ['nlCerf','The volume for study in Greek or French. Ask a library for SC 318.'],
      ['nlNotice','The bibliographic notice with the names of the editors.'],
      ['nlEve','Read Klem’s argument about how Gregory handles a difficult passage of Scripture. The article also asks what he learnt from his mother and sister.']
    ]}},
  extras:{
    'naz-equal':{person:'gregory-nazianzus',title:'The law and the dust',
      reading:{source:'nlMatthew',work,local:['naz-law',0,1],anchor:'page=413',span:'Oration 37 · Sections 6–7 · pp. 339–340',minutes:5,
        lead:'Some Pharisees have asked Jesus whether a man may divorce his wife for any reason. Gregory turns to a husband who seems to want one rule for his wife and another for himself. Watch what happens when the preacher gets as far as the ground we are made of.',
        cue:'Read VI and its note. A few words have gone missing from the translation. Then follow VII to the point where the preacher says he has more work to do on the verse. Stop before the churning of milk.',
        references:[['doGod','The question in Matthew 19.3','48019003'],['nlRead','The end of section 6 in Greek · col. 289','PG36-289'],['nlPdf','Another English rendering · p. 508','page=5']]},
      note:'In the account of [his father’s conversion](#/read/death-of-his-father-3), Gregory knew whom to blame for what had happened in Eden. Why might the same preacher read the same story differently in the presence of a man who demanded something he would not give?'}
  }
} satisfies Batch
