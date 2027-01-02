import {s,webText,type Batch} from './batch.ts'
import {day,speaker} from './gregory-texts.ts'
import type {Citation,GuidePart,Reading} from './model.ts'

const work='gregory-will'
const manuscript=(leaf:string,url:string)=>s('Will · Vat. gr. 463, f. '+leaf,speaker,'Biblioteca Apostolica Vaticana. Copy made in 1062. On a double page look on the '+(leaf.endsWith('v')?'left':'right')+'. Each page has two columns.',url,'Free','Greek',day)
const sources={
  ntMan:s('Ἴσον τῆς διαθήκης · Copy of the will',speaker,'J. P. Migne, Patrologia Graeca 37, Paris, 1862. Cols. 389–396. Includes the witnesses. Greek and Latin. Toronto copy, PDF, 71 MB. The date in the heading differs from modern editions.','https://archive.org/download/patrologiaecursu37mignuoft/patrologiaecursu37mignuoft.pdf','Free','Greek and Latin',day),
  ntBarnes:s('The Last Will and Testament of Gregory of Nazianzus',speaker,'Timothy D. Barnes, tr. In his “Emperors and Bishops of Constantinople (324–431)”, in Christianity, Democracy, and the Shadow of Constantine, ed. George E. Demacopoulos and Aristotle Papanikolaou. Fordham University Press, 2017. From p. 189. Library of Congress, PDF, 34 MB.','https://tile.loc.gov/storage-services/master/gdc/gdcebookspublic/20/20/42/60/16/2020426016/2020426016.pdf','Free','English',day),
  ntBeau:s('Le testament de Grégoire de Nazianze','Joëlle Beaucamp','Critical text, translation and commentary. In Fontes Minores X, ed. Ludwig Burgmann, Frankfurt am Main, 1998, pp. 1–100. Link to the series list at Göttingen, item 22. Ask a library for the volume.','https://adw-goe.de/fileadmin/forschungsprojekte/edition_byzantinische_rechtsquellen/dokumente/Publikationen_Byzantinische_Rechtsquellen.pdf','Borrow','Greek and French',day),
  ntReview:s('Le testament de Grégoire de Nazianze · review','André Tuilier','Revue des Études Grecques 112.2 (1999), pp. 773–774, Persée.','https://www.persee.fr/doc/reg_0035-2039_1999_num_112_2_4391_t2_0773_0000_2','Free','French',day),
  ntGreek:s('Wills in the Roman Empire · A Documentary Approach','Maria Nowak','Warsaw, 2015. ISBN 9788393842520. Appendix, pp. 393–398, Greek after Beaucamp and another English version. PDF, 6 MB, Taubenschlag Foundation.','https://www.taubenschlagfoundation.pl/wp-content/uploads/2018/04/Wills_Roman_Empire-academia-1.pdf','Free','Greek and English',day),
  ntDaley:s('Gregory of Nazianzus','Brian E. Daley','The Early Church Fathers. Routledge, 2006, ISBN 9780415121811. Study and translations of eight orations, shorter poems, letters and the will.','https://www.routledge.com/Gregory-of-Nazianzus/Daley/p/book/9780415121811','Purchase','English',day),
  ntDaleyReview:s('Gregory of Nazianzus · review','Francois Beyrouti','Bryn Mawr Classical Review 2008.03.14. Guide to the translations and the introductory chapters.','https://bmcr.brynmawr.edu/2008/2008.03.14/','Free','English',day),
  ntEv:s('The Life of Evagrius Ponticus','Joel Kalvesmaki, ed.','Guide to Evagrius Ponticus. See Gregory’s Letter 228 in Bradley K. Storin’s translation and section 14 of the will translated by Kalvesmaki.','https://evagriusponticus.net/life.htm','Free','English',day),
  ntDw:s('The Cappadocian Fathers on Slave Management','Chris L. de Wet','Studia Historiae Ecclesiasticae 39 (2013). SciELO South Africa. PDF, see especially pp. 4–5 of the file.','https://www.scielo.org.za/j/she/a/qRGhSDntHmnxxCBSKk8J9rd/?format=pdf&ilang=en&lang=en','Free','English',day),
  ntVat:s('Vat. gr. 0463','Institut de recherche et d’histoire des textes, CNRS','Pinakes, manuscript 67094, Biblioteca Apostolica Vaticana. Under “Date” see the year of copying.','https://pinakes.irht.cnrs.fr/notices/cote/67094/','Free','French',day),
  ntList:s('Gregorius Nazianzenus · Testamentum','Institut de recherche et d’histoire des textes, CNRS','Pinakes, CPG 3033, list of manuscripts. Under Vaticano look for Vat. gr. 0463, ff. 457v–460.','https://pinakes.irht.cnrs.fr/notices/oeuvre/12791/','Free','French',day),
  ntDate:manuscript('457v','https://digi.vatlib.it/view/MSS_Vat.gr.463/0918'),ntLand:manuscript('458r','https://digi.vatlib.it/view/MSS_Vat.gr.463/0919'),
  ntGirls:manuscript('458v','https://digi.vatlib.it/view/MSS_Vat.gr.463/0920'),ntGifts:manuscript('459r','https://digi.vatlib.it/view/MSS_Vat.gr.463/0921'),
  ntSeal:manuscript('459v','https://digi.vatlib.it/view/MSS_Vat.gr.463/0922'),ntEnd:manuscript('460r','https://digi.vatlib.it/view/MSS_Vat.gr.463/0923')
}

function part(a:number,b:number,where:string,pdf:number,minutes:number,lead:string,cue:string,...references:Citation[]):Reading{
  return {work,source:'ntMan',local:['naz-will',a,b],span:where,anchor:'page='+pdf,lead,cue,minutes,references}
}
const household='Who belongs to whom?'
const papers='Clothes, land and papers'
const name='Before witnesses'
const guide:GuidePart[]=[
  {movement:household,title:'Two men called Gregory',
    reading:part(0,3,'Heading and sections 1–3 · col. 389',201,5,
      'Which man is to have everything? A bishop has already given it all away. He has come to the capital. The Church that is to receive it is a long way east in Cappadocia, the part of Asia Minor he calls home.',
      'Begin with the copyist’s claim about the signatures. Read to the second instruction to the heir to keep everything safe for the Church. What might have happened between the first decision to give and the writing of the will?',
      ['ntDate','The date by the decorated initial · f. 457v'],['ntBarnes','The disputed last day of the month · pp. 193–194','page=204']),
    pause:'For the poor, for the Church, to a man he trusts. In what circumstances could the second or the third of those provisions defeat the first?'},
  {movement:household,title:'The things they already had',
    reading:part(4,6,'Sections 4–6 · col. 392',202,3,
      'Nothing can be kept back. Yet quite a lot of it has already changed hands. There are people whom Gregory no longer owns and there is the matter of what they own.',
      'Read from the household slaves to the fifty gold pieces. How many times does Gregory have to insist that something once given must stay given?',
      ['ntLand','In the second column look for the animals · f. 458r'],['ntGreek','A second English account of the bequests · p. 396','page=414']),
    pause:'He is planning for a world in which his protection will be gone. What does it mean to make somebody free if that freedom still depends on you?'},
  {movement:household,title:'Two girls of her own choosing',
    reading:part(7,7,'Section 7 · col. 392',202,4,
      'The kinswoman’s allowance has been settled. There is still the question of a house. Gregory had held off deciding it for her. What mattered to him was where she wanted to live.',
      'Give this one provision a reading to itself. Notice every occurrence of the word “free” or “freedom”. Who can move away? Read to the last mention of the Church.',
      ['ntGirls','The provision for the girls at the foot of the left column and over into the right · f. 458v'],
      ['ntDw','De Wet places these arrangements beside the preaching of Gregory of Nyssa. Read the two accounts of the deacon’s status critically.','page=4']),
    pause:'A reader can protest that it was possible for the girls to go free. What account could either of them have given of the household years in which she must try to be the sort of person someone else would want to thank?'},
  {movement:papers,title:'Five coins apiece',
    reading:part(8,11,'Sections 8–11 · cols. 392–393',202,4,
      'Three men in succession receive the same sum. The first is definitely free already. Look for the switch from legal instructions to an apology. It comes just where you might have expected a fourth bequest.',
      'Begin with Theophilus. Read through the instructions to Alypiane and her sisters. Is it entirely true that there is nothing to give her?',
      ['ntBarnes','For the three sisters · p. 191','page=202'],['ntMan','The older editors explain “daughter” in note 36 · col. 392','page=202']),
    pause:'When did the poor acquire a right to the estate? Try to name the difference between obeying parents who are dead and keeping faith with people who were promised something.'},
  {movement:papers,title:'Among my papers',
    reading:part(12,13,'Sections 12–13 · col. 393',203,3,
      'Someone is still on the land. In a second case the land has changed hands long ago but an important piece of paper has stayed with the wrong man.',
      'Read the charge against Meletius and then the quiet instructions concerning Amphilochius. Decide who in each case could actually put matters right.',
      ['ntGreek','The two properties and the documents · p. 397','page=415']),
    pause:'There is a great deal of careful provision in this will. What happens to that care when someone Gregory wants to help is slow to act on his instructions?'},
  {movement:papers,title:'One shirt and two cloaks',
    reading:part(14,16,'Sections 14–16 · col. 393',203,3,
      'Gregory thanks one deacon publicly before God and other people. There are things, he says, that God alone can do for the man. Then he gives him something to wear.',
      'Read to the twenty gold pieces for Elaphius. Does anything in those two lines of thanks to Evagrius tell us how to read the two more economical entries?',
      ['ntGifts','The word which differs here · f. 459r'],['ntEv','Another English version with a letter about the same man',webText('To Evagrius the Deacon')]),
    pause:'[Read two small letters.](#/read/tokens-of-friendship) Which of the things that Gregory gives in section 14 could ever do the work of a letter?'},
  {movement:name,title:'In my own hand',
    reading:part(17,21,'Section 17, signatures and certificate · cols. 393–396',203,4,
      'The day on which an heir might have to defend this will in court has been provided for. Now comes a different day of judgement, and then a page full of people saying “I”.',
      'Start with the last appeal to the courts. Go all the way to John the notary. Which of the names have you read before? Whose task was it to let others see the will?',
      ['ntSeal','Where the witnesses begin · f. 459v'],['ntEnd','Look in the left column for the last name · f. 460r'],['ntBarnes','Read what follows each name in the longer text · pp. 192–193','page=203']),
    pause:'The last speaker draws attention to the distance between a signature and the words we have just read. If you go back to the two Gregorys at the beginning, how much do you now know about the one who never gets to speak?'}
]

export default {
  sources,guides:{[work]:guide},
  books:{[work]:{title:'The will of Gregory of Nazianzus',by:speaker,genre:'Own words',scope:'381 · seventeen clauses and the signatures',art:'naz',
    note:'It will take two men of the same name to get the goods from the first of them to the poor. The nearer you get to the household, the less simple it seems to write “everything”. Begin with [a house to be built for a kinswoman](#/read/gregory-will-3). There is something very wrong with the last provision for her.',
    borrow:'For an evening with the will, read the older Greek text in translation here and take Barnes alongside it. He argues for a different date and gives the seven declarations in full. To read it in the company of Gregory’s speech on loving the poor, borrow Daley. For the documents themselves choose Beaucamp, whose commentary is in French.',
    editions:[
      ['ntMan','The older edition followed here. Heading above col. 389, last lines in col. 396.','page=201'],
      ['ntBarnes','Timothy Barnes’s translation begins near the foot of p. 189. Stay for the argument on the date on pp. 193–194.','page=200'],
      ['ntGreek','The newer Greek text on pp. 393–395 and a further English version through p. 398.','page=411'],
      ['ntDaley','Read Part 5 with the second speech in Part 2, On Loving the Poor.'],
      ['ntDaleyReview','For a reader’s view of Daley’s selection.'],
      ['ntBeau','The 1998 critical edition · item 22 in the series list.','page=4'],
      ['ntReview','A short introduction to Beaucamp’s work on the manuscripts.'],
      ['ntDate','Start here for the six pages in the Vatican copy. Look for the large initial Υ about a third of the way down the page.'],
      ['ntVat','The catalogue of the manuscript, including its date.'],
      ['ntList','Find some of the places where copies survived.'],
      ['ntDw','Especially good on the difference between the two Cappadocian bishops called Gregory. Check section 3 before accepting the description of the heir on PDF p. 5.','page=4']
    ]}},
  extras:{
    'tokens-of-friendship':{person:'gregory-nazianzus',title:'How to tell that someone is your friend',
      reading:{work:'nazianzen-letters',source:'nzLetterGreek',local:['naz-gifts',0,1],minutes:4,span:'Letters 228 and 229 to Pansophius · col. 372',anchor:'page=200',
        lead:'A deacon has done something for Gregory. He has put him in touch with the man to whom Gregory is now writing. There is one further favour for which he must ask Pansophius himself.',
        cue:'First read the questions about flowers and corn. In the second letter look for the invitation and the wish. What is left of the distance between the men by the time you come to the end?',
        references:[['ntEv','Storin’s version of 228 and the gift to Evagrius in the will',webText("Who doesn't praise a plant")],['nzGall2','The second volume of the Budé correspondence.'],['nzStorin','For Letter 228, see p. 120.']]},
      note:'Notice where love of wisdom leaves him. He wants this man to write him a longer letter. In [the will](#/read/gregory-will-6) it is Gregory who will have to look for a sign adequate to his friendship with Evagrius.'}
  }
} satisfies Batch

export const giftsNotes:Record<number,[string,string,Citation[]]>={
  0:['The first joint','How early can you praise a friend? All three pictures turn on the same word, ἄρτι, “just now”. Storin hears sheaves in the making. I have followed a hint in note 49 of the older edition, the joints forming in the stalk. Even the ear of corn is still to come.\n\nThen, halfway through an account of everything Evagrius may still become, a small claim about what he already is. In the very act of wanting wisdom this deacon has some share in it.',
    [['nzLetterGreek','ἄρτι δεσμούμενον and the note at the foot of col. 371','page=200'],['ntEv','The other reading of the harvest and a parallel in Plato',webText("Who doesn't praise a plant")]]],
  1:['What came with the invitation?','The word σύμβολα comes back in [the disposition of the clothes](#/read/gregory-will-6). It can take something as small as a shirt to express a friendship. Here something has arrived of a feast. We get no list, no date for the feast and no assurance that Gregory ever came. Even the name of his correspondent depends on the heading above the first letter.',
    [['nzLetterGreek','Read the two headings, Πανσοφίῳ and Τῷ αὐτῷ · col. 372','page=200']]]
}

export const testamentNotes:Record<number,[string,string,Citation[]]>={
  0:['Three days for one will','The consuls give us 381. The second name has suffered in transmission. Read Syagrius for Evagrius here. The Kalends are the first of a month. In this printing the day before them is 31 December. Why would a man who had left the capital months earlier still call himself its bishop? Daley is prepared to think he did. Beaucamp corrects “January” to “June”, giving 31 May.\n\nThere is a third possibility, which you can see. In the Vatican copy, follow the lines beside the large initial Υ on the left. At the end of the fourth line look for Ἰου and at the beginning of the next for λίων. July. That puts the signing on 30 June, the date argued by Barnes. A great deal turns on very little ink.',
    [['ntMan','The older heading · above col. 389','page=201'],['ntDate','The copy of 1062 · f. 457v'],['ntGreek','For the June reading, line 5 · p. 393','page=411'],['ntBarnes','The three proposals and their consequences · pp. 193–194','page=204'],['ntBarnes','The second consul · note 59, p. 199','page=210'],['ntBarnes','For Daley’s argument in 2010 and the other witnesses · notes 71–74, p. 200','page=211']]],
  1:['The title he signs with','Take the same few words to [his account of giving up the see](#/read/gregory-poems-34). The day on which an office was surrendered might be settled by a historian. At what point did this man think himself released from his responsibility for the people who had listened to him?',
    [['ntSeal','The bishop’s own declaration · f. 459v'],['ntBarnes','His resignation in the chronology proposed by Barnes · p. 194','page=205']]],
  2:['Feeding the poor','One Greek word, πτωχοτρόφους, makes the purpose of the appointments very plain. They are to feed people. The more solemn phrase about service to the poor at the end of the first paragraph is going to have to mean something as exact as that.',
    [['ntMan','πτωχοτρόφους in the middle of the column · col. 389','page=201']]],
  3:['The other Gregory','A deacon can be a man who once belonged to the bishop as property. The past tense is crucial. De Wet draws attention to the dependence of the clergy on the labour of people they owned. His account on p. 5 can leave you thinking of the heir as still enslaved when he was appointed. In this instance Gregory says quite expressly how long ago he had set him free.\n\nThe older printing is briefer at the end of the clause. In the longer text the bishop spells out why he chose an heir at all. Everything is to reach the Church through this man.',
    [['ntMan','ὃν πάλαι ἠλευθέρωσα · col. 389','page=201'],['ntDw','The inference from the appointment · PDF p. 5','page=5'],['ntGreek','The purpose of the appointment · p. 396','page=414']]],
  4:['One quiet Latin word','A peculium was a fund of money or goods someone in slavery could manage as their own. That is the word you see here in Greek letters, in the plural, πεκούλια. Think how long it might take someone to put a little by. Then consider that a third party might be able to walk away with it.',
    [['ntBarnes','The word retained in the English · p. 190','page=201'],['ntGreek','Apportioning the goods of the household · p. 181','page=199']]],
  5:['A field with animals','“Mares” follows the Latin printed with this Greek. Nowak has mares and cattle, Barnes mules and sheep. The second noun here is πρόβατα, usually sheep. What is particularly clear is the scruple about giving. Gregory was there. He has transferred both possession and title. Giving somebody the use of something could still leave the power of taking it away.',
    [['ntMan','Gregales equas et oves · col. 391 opposite col. 392','page=202'],['ntLand','A large Τ beside the line about the animals in the right column · f. 458r'],['ntGreek','The animals at Arianzus · p. 396','page=414'],['ntBarnes','Another reading · pp. 190 and 199, note 61 for the place','page=201']]],
  7:['Who chooses?','The phrase translated “as befits a free woman” can also mean “in comfort”. But the distinction between free and unfree has a terrible precision by the end. The verb “choose” is used twice of Roussiane. First the place, then the two people. He has thought of consulting one person in this house.\n\nNeither girl has a name here. We cannot discover from this document whether Roussiane freed them. We can tell what the Church stood to receive if she did not. Set that beside [the story he told in praise of his mother](#/read/death-of-his-father-8) and the lines in which he says [who first made one man the property of another](#/read/gregory-affairs-3). Then listen to [Gregory of Nyssa auctioning the earth](#/read/price-of-a-person). Who could have given Roussiane a right over the girls which, in his judgement, hardly belongs even to God?',
    [['ntMan','ἐπιλέξηται twice · col. 392','page=202'],['ntGirls','The words for freedom and Church at the head of the right column · f. 458v'],['ntGreek','What the Church could inherit · pp. 396–397. See also the analysis on pp. 180–181.','page=414'],['ntGreek','Limits on the rights of the owner · p. 180','page=198']]],
  8:['Three successive fives','A παῖς can be a child, a boy in service or a slave. His freedom is already settled. His age is less certain. The name of his brother varies between the English versions. The printing here and the copy of 1062 have Εὐπράξιον, Eupraxius. Barnes gives Eutaxius. In the first legacy only, the word for gold is left out.',
    [['ntGirls','Find the initial Ε in the gap between the columns at the left of the name · f. 458v'],['ntBarnes','The brothers · p. 191','page=202'],['ntGreek','Both names in the English · pp. 396–397','page=414']]],
  11:['Silk, linen, wool','His “daughter” is a niece, a daughter of Gorgonia, on the identification in the note to the old edition. We have no account from either of her sisters to put beside the accusation in brackets. One has the name of Gregory’s mother. [Listen again to the funeral speech for their mother](#/read/sister-gorgonia-4) and its confidence about her descendants.\n\nAs for the carriages, even their wheels are in doubt. Daley understands ponies. On the more usual reading this is a curious collection of things to survive a man who was said to have left [everything to the poor](#/read/brother-caesarius-10). Basil had had to reckon first with [the creditors](#/read/nc-treasury). See how it looked [to the surviving brother](#/read/gregory-affairs-6).',
    [['ntMan','Note 36 and the last two lines in Greek · col. 392','page=202'],['ntBarnes','The word for carriages · note 62, pp. 199–200','page=210'],['ncLetters','Basil, Letter 32 · pp. 134–135','page=222']]],
  12:['The wrong man?','The name Meletius will be familiar if you have read [the account of a death at the council](#/read/gregory-poems-27). Here look first at the relationship. This Meletius is a relative by marriage, the subject of a claim to land in Cappadocia. There is no warrant here for making him the bishop of Antioch. Even the name of the place has come down to us in several forms.',
    [['ntMan','γαμβρός · col. 393 and note 38','page=203'],['ntBarnes','Where was the property? Note 63, p. 200','page=211']]],
  13:['The first signature after Gregory’s','Keep the name Amphilochius in mind until [you reach the declarations](#/read/gregory-will-7). If all you had was the page with the signatures, would you have guessed that the first man to sign as a witness might have had an interest in an instruction about a scrap of paper?',
    [['ntMan','The deed and the signature in one column · col. 393','page=203']]],
  14:['Friendship or philosophy?','Open the Vatican copy. About two thirds of the way down the right column there is a long word between τῆς and σύμβολα. The last word of the three runs over the line. This scribe has written “tokens of philosophy”. Beaucamp regards it as an error. In the print used here, the shorter word is “friendship”. Both words turn up, a few breaths apart, when Gregory describes this very man in [a letter to Pansophius](#/read/tokens-of-friendship).\n\nEvagrius would have a long life as a teacher of prayer in Egypt. Think of him here as someone with whom it was possible to share a worry.',
    [['ntGifts','In the right column find φιλοσοφίας after the large Τ and before the next large initial · f. 459r'],['ntMan','τῆς φιλίας σύμβολα · col. 393','page=203'],['ntBarnes','The judgement of the editor of the Greek · p. 194','page=205'],['ntEv','Evagrius of Pontus and the two passages near the head of this collection.']]],
  16:['What sort of garment?','I have taken κάμασον to be a shirt. Even that much is uncertain. What the sigillion was eludes us. The old editors were also at a loss. Notice the point at which the English editions disagree about where one of these gifts is to be found. In this printing a comma puts “at home” with the money.',
    [['ntMan','Look for note 41 below col. 394','page=203'],['ntBarnes','For other guesses at the garments · notes 65–67, p. 200','page=211'],['ntGreek','The page turns between the gift and its whereabouts · pp. 397–398','page=415']]],
  17:['The last court','He first asks the reader to treat this as a less formal instruction, a codicil, should it fail as a will. Then comes the sanction. In Greek λόγον, “account”, sounds twice. The Latin facing it has the challenger pay a penalty. Barnes joins the words about giving account to the invocation of the Trinity. Read the two sentences aloud that way. Who has to speak those names now?',
    [['ntMan','The full stop before the invocation · cols. 393–394','page=203'],['ntBarnes','Another division · Section 17, p. 192','page=203'],['ntGreek','What might a testator threaten? Nowak, p. 201','page=219']]],
  19:['Another Antioch','Optimus was bishop of Antioch in Pisidia. The troubled succession after the death of Meletius concerned Antioch in Syria. Even a list giving a town beside each name needs to be read with care. Further down, the form “Ide” in this print corresponds to Hyde in Lycaonia in Barnes.',
    [['ntBarnes','The identification of the three sees · notes 68–70, p. 200','page=211'],['ntMan','Ἴδῃ in the second declaration on the page · col. 396','page=204']]],
  20:['And so on','That little phrase is in the printed text four times. If you would like to see what has fallen away, open the last leaf below. In the left column beside the large Κ, the priest Cledonius has as much to say as a bishop. On the same page, after a space, come verses about Basil.\n\nIn the letters there is a Cledonius with a question for a man who had given up speaking for Lent. [See how quickly he gets an answer](#/read/naz-ears).',
    [['ntEnd','Themistius and Cledonius · f. 460r'],['ntBarnes','The declarations and the line of certification · p. 193','page=204']]],
  21:['A copy kept at home','The “I” of a notary has the last word in this edition. Go back to the first sentence. It is the document he copied that is said to have borne the actual signatures. Neither the printed Greek here nor the handsome book you can open in the Vatican Library lets us say we have seen Gregory’s own writing.',
    [['ntMan','The smaller type under Cledonius · col. 396','page=204'],['ntList','For other manuscripts of the will.'],['ntGreek','A further line about transcription in this edition · p. 398','page=416']]]
}
