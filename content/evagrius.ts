import {s,webText,type Batch} from './batch.ts'
import type {Citation,Special} from './model.ts'

const work='evagrius'
const by='Evagrius Scholasticus'
const title='The Ecclesiastical History of Evagrius Scholasticus'
const day='2026-12-27'
const note='Tr. Edward Walford, 1846. Public-domain transcription by Roger Pearse, 19 October 2002. Printed pages marked in the text.'
const scripture=(title:string,path:string)=>s(title,'New American Bible, Revised Edition','United States Conference of Catholic Bishops.','https://bible.usccb.org/bible/'+path,'Free','English',day)
const sources={
  syEvN:s(title,by,'Michael Whitby, tr., with introduction. Liverpool University Press, 2000. Translated Texts for Historians 33. lxiii + 390 pp. ISBN 0853236054. Library holdings at CiNii. Disregard the language of origin in the catalogue note.','https://ci.nii.ac.jp/ncid/BA6216574X?l=en','Borrow','English',day),
  syEvGPdf:s(title,by,'J. Bidez and L. Parmentier, eds. London, Methuen, 1898. At Internet Archive. PDF, 29 MB. For I.13–14 and II.10 add 26 to the printed page.','https://archive.org/download/ecclesiasticalhi00evag/ecclesiasticalhi00evag.pdf','Free','Greek',day),
  syEvI:s('Ecclesiastical History · Book I',by,note,'https://www.tertullian.org/fathers/evagrius_1_book1.htm','Free','English',day),
  syEvII:s('Ecclesiastical History · Book II',by,note,'https://www.tertullian.org/fathers/evagrius_2_book2.htm','Free','English',day),
  syWal:s('Ecclesiastical History of Evagrius · Preface to the online edition','Roger Pearse','19 October 2002. The historian’s dates, attribution to Walford and manuscripts in the introduction of Bidez and Parmentier. For the emperors see the first column under Tables.','https://www.tertullian.org/fathers/evagrius_0_intro2.htm','Free','English',day),
  syStaff:s('Early Christian Female Pilgrimage to the Shrines of Saint Menas, Saint Simeon the Elder, and Saint Thecla','Grace Stafford','Studies in Late Antiquity 3.2 (2019), pp. 251–293. DOI 10.1525/sla.2019.3.2.251. Expand the abstract at Semantic Scholar. Full article may require a library.','https://www.semanticscholar.org/paper/Early-Christian-Female-Pilgrimage-to-the-Shrines-of-Stafford/42b971dff92eec64c7b0879bed4ec81dc65b4a23','Preview','English',day),
  syFaithO:s('The Fourth Ecumenical Council','Orthodox Church in America','The Orthodox Faith, volume III, Church History. Fifth century.','https://www.oca.org/orthodoxy/the-orthodox-faith/church-history/fifth-century/the-fourth-ecumenical-council','Free','English',day),
  syFaithChal:s('Common Declaration','Pope John Paul II and Syriac Orthodox Patriarch Ignatius Zakka I Iwas','Rome, 23 June 1984. English text at the Holy See. Read paragraphs 3–4 on the Incarnation with paragraphs 8–9 on concelebration and pastoral care.','https://www.vatican.va/content/john-paul-ii/en/speeches/1984/june/documents/hf_jp-ii_spe_19840623_jp-ii-zakka-i.html','Free','English',day),
  syEk:s('1 Corinthians 15.8–15','Scrivener 1881','Greek text at Biblia. For comparison of a single word with the letter in Evagrius.','https://biblia.com/bible/scrmorph/1-corinthians/15/8-15','Free','Greek',day),
  syPs66:scripture('Psalm 66','psalms/66'),syEph2:scripture('Ephesians 2','ephesians/2'),
  syActs15:scripture('Acts 15','acts/15')
}

const greek=(pp:string):Citation=>['syEvGPdf','Greek · '+(pp.includes('–')?'pp. ':'p. ')+pp,'page='+(26+parseInt(pp))]
function chapter(title:string,span:string,page:number,g:string,start:number,end:number,minutes:number,lead:string,cue:string,note:string):Special{
  return {person:'simeon-stylite',title,note,reading:{source:'syEvWPdf',work,minutes,span,lead,cue,local:[work,start,end],anchor:'page='+(page+22),references:[greek(g)]}}
}

export default {
  sources,
  books:{
    [work]:{title,by,genre:'Testimony',scope:'Six books on the years 431 to 594 · I.13–14 and the end of II.10 here',
      note:'By the time Evagrius goes up the mountain the hermit has gone and a church stands about his pillar. Follow the eyes of a man used to assessing evidence. Whose word will he take for the appearance of a face? Whose view of the pillar does he ask us to imagine?',
      borrow:'For a recent translation with the historical setting, borrow Whitby. In any edition keep a finger in Book I while you read II.10. The encouragement given to the stylite comes back in his own greeting to a bishop.',
      editions:[
        ['syEvWPdf','The whole history in the translation used here. Open at I.13, p. 24.','page=46'],
        ['syEvN','For study in English, with introduction and bibliography. Ask for volume 33 of the Liverpool series.'],
        ['syEvGPdf','For the text behind the Greek panels, with variants and marginal references. Begin at I.13, p. 20.','page=46'],
        ['syEvI','Book I on a single page. For the shrine read chapters 13 and 14 together.',webText('In these times flourished')],
        ['syEvII','Book II. Go back to chapter 9 for the question asked by the emperor Leo.',webText('Simeon, too, of holy memory')],
        ['syWal','How the name of the English translator was recovered.']
      ]}
  },
  extras:{
    'symeon-foot':chapter('One foot forward','I.13 · first part, pp. 24–26',24,'20–22',0,1,4,
      'An account of a test that could have ended in violence. The messenger has a second set of instructions. Simeon has heard only the first.',
      'Begin with Domnus, bishop of Antioch. Stop when Evagrius has finished supplying what he missed in the written accounts.',
      'Imagine the messenger telling the story back at home. How far did Simeon get? What does he himself ever learn of the alternative? The same author will give us [a letter](#/read/symeon-basil) in which Simeon takes the messenger’s part.'),
    'symeon-prefect':chapter('An emperor is asked to change his mind','I.13 · p. 26',26,'22',2,2,2,
      'An anti-Jewish story. Evagrius admires a man who wants to keep Jewish neighbours out of their places of prayer. You can go directly to [the arrival of the body in Antioch](#/read/symeon-wall).',
      'Read the historian’s whole account of the order concerning the synagogues and its reported reversal.',
      'The writer imagines how a Christian emperor might feel at being deprived of the prayers of a holy man. Whose loss of prayer has escaped his notice? See how much more the teller of [the Syriac Life](#/read/telneshe-58) is prepared to supply.'),
    'symeon-wall':chapter('A wall for Antioch','I.13 · last part, pp. 26–28',26,'22–23',3,4,4,
      'Includes an account of damage done to human remains in the name of devotion. To go round it, [visit the shrine](#/read/symeon-star).',
      'From the reckoning of the years to the close of the chapter. Mark the point at which the historian takes his place among the priests.',
      'A city asks to be protected. An army asks to be protected. The man to whom both turn for protection has had to be guarded every mile of the road. Was it possible to keep him safe from his friends?'),
    'symeon-star':chapter('One of the doors','I.14 · pp. 28–30',28,'23–25',5,7,4,
      'The people have come for the feast. Keep track of the spaces above their heads. Where is there a roof? Where can they see the sky?',
      'Read the whole chapter from the ascent of the hill to the view from outside.',
      'Evagrius has a reason for believing even the part of the wonder that he did not see. Where does he confess that he has no reason to give? Draw a line in imagination from the star through the open door. At whose feet does it end?'),
    'symeon-basil':chapter('My lord, the bishop','II.10 · close of the chapter, pp. 78–79',78,'61–62',8,10,4,
      'The emperor Leo has asked about a disputed council. The letter that Evagrius lets us read is addressed to Basil of Antioch. The historian tells us twice that he has passed over words in the letter.',
      'Read from the mention of the two letters through the greetings. Listen for a sentence from the Gospel about a very small meeting.',
      'The writer is certain of the presence of the Spirit in an assembly of hundreds. Try the argument in the other direction. How much trust has he placed in what can happen when only two or three Christians are in the room?')
  }
} satisfies Batch

export const evagriusNotes:Record<number,[string,string,Citation[]]>={
  0:['To each other','That little word ἀλλήλοις deserves a second reading. At the close of [the account of the illness](#/read/telneshe-34) Domnus brings Communion to Simeon. Here Evagrius goes so far as to speak of each giving it to the other. We cannot reconstruct the rite from this sentence. Listen for the second movement to and fro in the paragraph that follows.',
    [greek('20–21'),['syLentPdf','Communion in the Syriac Life · p. 158','page=57']]],
  1:['The history of a footstep','For the test we depend here on a memory passed on by people in the desert. Notice the force envisaged if Simeon resists. This is a terrible power to put into the hands of someone who believes he knows another’s will. Which part of the instructions does the messenger actually carry out? For the words that release Simeon, turn back to the moment when Moses has died and Joshua has to go on.',
    [greek('22'),['syJosh','Joshua 1.6–7','06001006'],['simeO','The elders in the later commemoration',webText('A whole crowd of people')]]],
  2:['Was the prefect removed?','In a law of 423 the emperor forbids further seizures and makes special provision where churches already stand. The prefect Asclepiodotus was still in office in 425. Take care with the causal chain in this paragraph. Evagrius gives us neither the law nor the words of the letter.',
    [['syRoman','Law of 15 February 423 · no. 27',webText('27. Policy on Synagogues')],['sySchDoi','Francesco Massa on the chronology · pp. 271–272'],['steinCouncil','Nostra aetate · 4']]],
  3:['Who is speaking for the city?','If you read [the Syriac procession](#/read/telneshe-59) beside this one, give each writer time to name the people he sees. Here we hear a request made in the name of a whole city. There we can pick out villagers in the candlelight. Look for the last pair in the list. How often do the two walk together?',
    [['syLentPdf','The villagers · p. 196','page=95'],greek('22–23')]],
  4:['The second companion','For a moment the collar seems to be the only thing in the room that can remember what it was like to be Simeon. Theodoret knew about a piece of iron Simeon could be persuaded to part with. The chain that [the smith cuts](#/read/symeon-smith) was fastened to a foot. Resist the pleasure of making these the same object.',
    [greek('23'),['syLTPdf','Theodoret · XXVI.10, pp. 6–7','page=628']]],
  5:['Thirty or three hundred?','Theopolis is Antioch, the City of God. Page 28 of this translation gives nearly thirty stadia from the city. Page 24 of the Greek edition below reads τριακοσίους, three hundred. Conveniently both are on the fiftieth page of their files. One can be quite sure of what each book says while leaving the distance open.',
    [['syEvWPdf','English · p. 28','page=50'],greek('24'),['syEvWPdf','The change of name · IV.6, p. 194','page=216']]],
  6:['A beard and a headdress','It is possible to repeat the whole story in good faith and still let a new detail in by accident. Try telling it in the first person, as far as Evagrius allows. Then try telling what other people see. At which point does a man begin to look back at the crowd?',
    [greek('24'),['syEvI','The whole visit · I.14',webText('Let me, however, add a record')]]],
  7:['From the threshold','An animal can go where a woman cannot. The author knows how the rule is kept and does not know its reason. There are already women here. What arrangements for travel lie behind that last sentence? For a historian’s way into that question read Grace Stafford on the women whose journeys left no travel diaries. Then make [one journey with a mother](#/read/kontakion-6) in a Byzantine hymn.',
    [greek('24–25'),['syStaff','Stafford · abstract and publication details']]],
  8:['A psalm in the plural','Read the last verse of Psalm 66, numbered 65 in the Greek Psalter. The psalmist blesses God for hearing my prayer. Here it is ours. Look at the gift in Ephesians and then at the gift the writer of the letter sees being given even to the emperor.',
    [['syPs66','Psalm 66.20','23066020'],['syEph2','Ephesians 2.8–9','57002008'],['syEvII','Leo’s inquiry · II.9',webText('Leo also addresses circular letters')]]],
  9:['The refuse of the monks','Behind this severe English phrase lies ἔκτρωμα, the word with which Paul speaks of his own untimely birth among the apostles. Read to the end of verse 10 for what grace can do with such a person. How can a man who calls himself this have a judgment of his own to offer the emperor?\n\nAt Chalcedon in 451 the council confessed the one Christ in two natures, divine and human. Christians parted company over the council. Hear also what a Syriac Orthodox patriarch and a pope could say together about the humanity of Christ in 1984.',
    [['anCor15','1 Corinthians 15.8–10','54015008'],['syEk','Paul in Greek · verse 8'],['scM18','Matthew 18.18–20','48018018'],['syActs15','Compare Acts 15.28','52015028'],['syFaithO','The council · Eastern Orthodox account'],['syFaithChal','Common Declaration · 3–4 and 8–9']]],
  10:['The words he was given','Ἴσχυε καὶ ἀνδρίζου. In [the story of the messenger](#/read/symeon-foot) the translator has “Be stout, and play the man”. Here he has “be stout and courageous”. Both times the editors of the Greek point to the same verse in Joshua. The echo is there for the reader even if we can say nothing about the writer of the letter remembering his day of testing.\n\nRobert Doran is inclined to accept this letter. Read the [three letters gathered under a rival heading](#/read/symeon-leo). Notice the difference between a letter to the emperor and one to a bishop about the reply to the emperor.',
    [greek('22'),greek('62'),['syJosh','Joshua 1.6','06001006'],['syEst','Doran · last lines before the sources'],['syTorPdf','Torrey · pp. 257–259','page=6']]]
}
