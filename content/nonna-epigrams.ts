import {s,webText,type Batch} from './batch.ts'
import {chapter,day,speaker} from './gregory-texts.ts'
import type {Art,Citation,GuidePart,Reading} from './model.ts'

const work='epigrams-for-nonna'
const title='On his Mother who was taken to God from the Altar'
export const paton='The Greek Anthology, II, Books VII–VIII. W. R. Paton, tr. Loeb Classical Library. London, William Heinemann and New York, G. P. Putnam’s Sons. Printed 1917, reprinted 1919.'
const manuscript='Universitätsbibliothek Heidelberg · Cod. Pal. graec. 23'
export function leaf(page:number,height:number,url:string,alt:string):Art{
  return {file:'epigrams-'+page+'.jpg',size:[1200,height],title:'Palatine Anthology · p. '+page,
    maker:'Constantinople',date:'tenth century',collection:manuscript,licence:'Public Domain Mark',
    licenceUrl:'https://creativecommons.org/publicdomain/mark/1.0/',checked:day,url,alt}
}
export function facsimile(page:number,where:string,url:string){
  return s('Palatine Anthology · p. '+page,manuscript,'Tenth century, Constantinople. '+where+' Image from the library, Public Domain Mark. The marginal numbers differ from the printed edition.',url,'Free','Greek',day)
}
const sources={
  neLoeb:s(title,speaker,paton+' Book VIII, 24–74, pp. 410–431. Toronto copy of the reprint, Warburg Institute, PDF, 19 MB. Add 12 to the page number.','https://resources.warburg.sas.ac.uk/pdf/ekh112b2445785v2.pdf','Free','Greek and English',day),
  neOrder:s('Anthologia Palatina 8 as a Hellenistic Book of Poems: Structure and Meaning in Gregory of Nazianzus','Óscar Prieto Domínguez','The Classical Quarterly 74.1 (2024), pp. 290–308. DOI 10.1017/S0009838824000466. For the three movements of the poems for Nonna see pp. 299–300. Cambridge University Press, PDF.','https://www.cambridge.org/core/services/aop-cambridge-core/content/view/20BFDD83A30741CA3DAC29024326EFE8/S0009838824000466a.pdf/anthologia_palatina_8_as_a_hellenistic_book_of_poems_structure_and_meaning_in_gregory_of_nazianzus.pdf','Free','English',day),
  neCodex:s('Cod. Pal. graec. 23 · description','Universitätsbibliothek Heidelberg','Catalogue of the Bibliotheca Palatina. For the place and date see Entstehungsort and Entstehungszeit. The main part of the manuscript was copied around 950.','https://digi.ub.uni-heidelberg.de/bpd/virtuelle_bibliothek/codpalgraec/beschreibungen/cpgraec23.html','Free','German',day),
  nePal:s('Palatine Anthology','Heidelberg University Library','An introduction to the manuscript. The second part is now in Paris.','https://digi.ub.uni-heidelberg.de/en/bpd/glanzlichter/anthologia/einfuehrung.html','Free','English',day),
  ne329:facsimile(329,'24 begins in the last third of the page.','https://digi.ub.uni-heidelberg.de/iiif/2/cpgraec23%3A329.jpg/full/1200,/0/default.jpg'),
  ne330:facsimile(330,'From the last line of 25 to the first of 30.','https://digi.ub.uni-heidelberg.de/iiif/2/cpgraec23%3A330.jpg/full/1200,/0/default.jpg'),
  ne331:facsimile(331,'The mother answers in 32. The page begins and ends in mid-poem.','https://digi.ub.uni-heidelberg.de/iiif/2/cpgraec23%3A331.jpg/full/1200,/0/default.jpg'),
  ne332:facsimile(332,'The perils at sea. The last two poems are 42 and 43.','https://digi.ub.uni-heidelberg.de/iiif/2/cpgraec23%3A332.jpg/full/1200,/0/default.jpg'),
  ne333:facsimile(333,'The address to the table, 44, comes first. Look for Sarah at the foot.','https://digi.ub.uni-heidelberg.de/iiif/2/cpgraec23%3A333.jpg/full/1200,/0/default.jpg'),
  ne334:facsimile(334,'From 52 to the sleep of Nonna, 60.','https://digi.ub.uni-heidelberg.de/iiif/2/cpgraec23%3A334.jpg/full/1200,/0/default.jpg'),
  ne335:facsimile(335,'From fear and joy, 61, to the first verses after the poems for Nonna.','https://digi.ub.uni-heidelberg.de/iiif/2/cpgraec23%3A335.jpg/full/1200,/0/default.jpg'),
  neLegend:s('Empedocles','K. Scarlett Kingsley and Richard Parry','Stanford Encyclopedia of Philosophy, Spring 2026 edition. In section 1, on his life and writings, see the different accounts of his end.','https://plato.stanford.edu/archives/spr2026/entries/empedocles/','Free','English',day),
  neWine:s('Exposition on Psalm 8','Augustine of Hippo','Sections 1–3. Anonymous translator, Nicene and Post-Nicene Fathers, first series, VIII, 1888. Revised for New Advent.','https://www.newadvent.org/fathers/1801008.htm','Free','English',day),
  nePress:s('Ψαλμὸς 8 · Psalm 8','Septuagint','The Septuagint online. Look for the heading, ὑπὲρ τῶν ληνῶν.','https://www.septuagint.bible/-/psalmos-8','Free','Greek',day),
  neMe:s('Epigram 8.69',speaker,'Anthologia Graeca. Compare the texts under GRC, FRA and ENG. The English is Paton’s.','https://anthologiagraeca.org/passages/urn%3Acts%3AgreekLit%3Atlg7000.tlg001.ag%3A8.69/','Free','Greek, French and English',day),
  neDaughter:chapter('Judges 11','judges/11')
}

const life='A place in the church'
const altar='The table'
const heaven='The last couplets'
function set(a:number,b:number,poems:string,pages:string,minutes:number,lead:string,cue:string,...references:Citation[]):Reading{
  return {source:'neLoeb',work,local:['naz-epigrams',a,b],anchor:'page='+(12+parseInt(pages,10)),
    span:'Greek Anthology VIII.'+poems+' · pp. '+pages,minutes,lead,cue,references}
}
const guide:GuidePart[]=[
  {movement:life,title:'Where the foot used to be',
    reading:set(0,2,'24–26','410–413',3,
      'Gregory begins the poems for his mother with a day of the week. A few lines later he asks what is to become of the widows. Between the two look for the parts of the church that knew her.',
      'Read from 24 to the end of 26. The break after the cutting of hair is in the printed book. Take a breath there.',
      ['ne329','See the beginning of 24 below the middle of the manuscript page.'],['neLoeb','The preceding poems, for his father · pp. 408–411','page=420']),
    pause:'Imagine trying to say where in a building someone is most missed. How much would you need to know about their ordinary week?'},
  {movement:life,title:'Two women called Anna',
    reading:set(3,5,'27–29','412–415',3,
      'There is room in these three poems for a wise wife, a child offered for the service of God, a man said to have jumped into a volcano and several rivals for a place in the story.',
      'Begin with Sarah. Watch what happens to the word “leapt” as you pass from 28 to 29. Stop with the clothing left behind.',
      ['ne330','On p. 330, find Σάρρα about a third of the way down.'],['neLoeb','Paton’s note about the strange company in 29 begins on the left, p. 414.','page=426']),
    pause:'He can still find a use for a story he scorns. What does he want the listener who admired an extraordinary death to notice about the way his mother lived?'},
  {movement:life,title:'One name twice',
    reading:set(6,8,'30–32','414–417',3,
      'Two sons have come home. Their mother puts out her arms to both. Listen for the name she calls and for the reason Gregory gives for writing so many epitaphs.',
      'Read the three poems from the fields in 30 through the promise at the end of 32. After 31 give the reading to another voice.',
      ['ne331','On the manuscript page look for τέκνον, “child”, at the start of 32.'],['neLoeb','The rest of the mother’s speech · pp. 416–417','page=428']),
    pause:'At first the debt belongs to the son who was fed at the breast. Who is in debt by the time his mother is allowed to speak? Read [what she says about being fed](#/read/nonna) before deciding.'},
  {movement:life,title:'A tongue locked in mid-song',
    reading:set(9,13,'33–37','416–419',3,
      'There is a body to carry. Gregory asks the martyrs to receive it, then asks a quite different favour of two people he knew very well.',
      'Start at 33 with the funeral party. Hold together the last words about the tongue in 35 and the petition at the end of 37.',
      ['ne332','The sea and the earthquake. The first lines here complete 36.'],['neLoeb','The prayer to his parents · p. 419','page=431']),
    pause:'If she can still help a son at sea, where does the help come from? Gregory manages to say something about who listens and who speaks in the space of five Greek lines.'},
  {movement:life,title:'The last thing in her possession',
    reading:set(14,18,'38–42','418–421',3,
      'First a tomb is going to speak. Then the dead woman will be addressed in the second person. Try saying the poems aloud and noticing when you need to take a breath.',
      'Read the five four-line poems, 38 to 42. In 40 look for something Nonna could not have left behind any sooner.',
      ['ne332','The tomb in 38, the wine vats in 40 and the poems to his mother and the King at the foot.'],['neOrder','Why end a group at 42? See pp. 299–300.','page=10']),
    pause:'At what point in a song does a singer give up the voice that is singing? Where does Gregory think that last gift went?'},

  {movement:altar,title:'One hand still free',
    reading:set(19,24,'43–48','420–423',4,
      'Gregory has spoken to his mother. Now the father comes into view and the son ventures to ask something for himself. A little later he brings our attention to the planks of a table.',
      'Begin with the servant of the table. In 44 and 47 listen for two different accounts of the last words. Finish with Nonna giving her name in 48.',
      ['ne333','The address in 44 opens this manuscript page. Look for the short imperative ἔρχεο, “come”, in the fourth poem.'],['neLoeb','The two hands · pp. 422–423','page=434']),
    pause:'When the act of praying takes both hands, what is each doing? How would you show someone else in the room that you wanted them to pray too?'},
  {movement:altar,title:'Why leave Isaac?',
    reading:set(25,29,'49–52b','422–425',4,
      'We are going to hear the claims of a son about his mother’s holiness and his own question about being left behind. They come from the same man. The comparison with Jephthah’s daughter is painful.',
      'Read 49 to 52b. At 51 allow time for the note. Go on through the question to Sarah and stop at the second address to the martyrs.',
      ['neLoeb','At the foot of p. 425 Paton names Abraham and Isaac.','page=437'],['ne334','First lines here finish 52. The next word in large initial script is Μάρτυρες, “martyrs”.']),
    pause:'What would this son lose if he had to choose between being happy for her and wanting her back? Can you hear both wishes in the question he asks?'},
  {movement:altar,title:'What the church had to keep',
    reading:set(30,35,'53–58','424–427',4,
      'On the light of the Trinity and the refusal of a hand. Gregory’s account of his mother’s holiness puts them side by side. Keep an ear out, too, for what he expects to happen to her body.',
      'Start at 53. Let 54 and 55 answer one another. Stop with the two strangers we might imagine meeting outside the church in 58.',
      ['ne334','Find Ἡ Τριάς in the upper part of the page and the name of Nonna’s father towards the foot.'],['neLoeb','The conversation · 58, pp. 426–427','page=438']),
    pause:'If you came late and heard only the exchange of questions and answers, how much could you know about Nonna? Which of the earlier poems would you most want to give the speakers?'},
  {movement:heaven,title:'The woman who stands',
    reading:set(36,45,'59–67b','426–429',3,
      'Ten pairs of lines. A chariot, a husband, a terrible joy, a witness. What was held together in an account of a death is coming apart into little poems that can be carried in the memory.',
      'Read from Elijah to the last breath. Stop after 67b. Notice how her posture changes in 66.',
      ['ne335','In the middle of the upper half of the manuscript page look for Στήλη, the monument in 67.'],['neLoeb','The seven couplets on pp. 428–429','page=440']),
    pause:'The tomb is still here. The table is still here. Has Nonna stopped doing the thing that brought her here? Look back at 66, one line for each posture.'},
  {movement:heaven,title:'A procession in one line',
    reading:set(46,52,'68–74','430–431',3,
      'Everyone has been asked to accompany a woman out of church. The word for sending her on her way is going to come back with a different subject. Give the last line space.',
      'Begin at 68. Stop at the single line of 74. In the printed book turn the leaf once, if you like, and see whose voice comes next.',
      ['ne335','Follow the last short poems down the page.'],['nsKin','The prayer the poet gives both parents to say for him, 75 · pp. 432–433','page=444']),
    pause:'At the beginning he remembered what her hands brought to the table. Here the table itself has something to give. Whose gift is it? [The parents’ reply](#/read/kin-parents) follows on the next leaf.'}
]

export default {
  sources,
  art:{
    'epigrams-332':leaf(332,1870,'https://digi.ub.uni-heidelberg.de/iiif/2/cpgraec23%3A332.jpg/full/1200,/0/default.jpg','A column of Greek with titles in the left margin. The two little poems at the foot of the page turn from Nonna to her husband.'),
    'epigrams-335':leaf(335,1865,'https://digi.ub.uni-heidelberg.de/iiif/2/cpgraec23%3A335.jpg/full/1200,/0/default.jpg','Close pairs of lines in brown ink. Near the bottom a line beginning with the word for “this” ends the series for Nonna. A heading for another poem appears beside the next lines.')
  },
  books:{[work]:{title,by:speaker,genre:'Testimony',art:'epigrams-332',scope:'Greek Anthology VIII.24–74 · all 53 epigrams for Nonna',
    note:'How many times can you write the epitaph of someone you love? If you have only a few minutes, read [the poem in which two sons come home](#/read/epigrams-for-nonna-3) and the two that follow it. For an evening with a friend, start with [what the church remembers](#/read/epigrams-for-nonna-1) and change readers whenever the voice changes.',
    borrow:'The title is the heading of 24 in Paton. This sequence within Book VIII includes 52b and 67b. The whole sequence is here in Greek and in Paton’s English prose. After the ten sittings you can go on to [the parents’ reply](#/read/kin-parents), [a life in ten lines](#/read/kin-count), [the poems for Caesarius](#/read/kin-tomb) and [three for his sister](#/read/kin-couple). His “thee” addresses one person. Begin with the prose and look at the Greek for the gradual change in the length of the poems. The headings in the manuscript and the divisions in print do not always agree. For an argument about reading the poems in this order, go on to Prieto Domínguez.',
    editions:[
      ['neLoeb','Greek on the left, English on the right. Start lower down p. 410.','page=422'],
      ['neLoeb','The end of the sequence and the beginning of the parents’ reply · pp. 430–433','page=442'],
      ['neLoeb','Paton, p. 399. Why the translator would have preferred to leave Book VIII out of his anthology.','page=411'],
      ['ymNets','Compare the much shorter sequence for Naucratius, 156–158 · pp. 468–469','page=480'],
      ['nsKin','Seven further readings from this volume · 75–103, pp. 432–445','page=444'],
      ['nsWaltz','For the whole of Book VIII in Greek with French facing it and an appendix on metre.'],
      ['neOrder','The three groups proposed on pp. 299–300 have given this guide its shape. For the last line as a seal see p. 297.','page=10'],
      ['nePal','How the manuscript came to be in two libraries.'],
      ['neCodex','The catalogue with the description of the writing, date and physical book.'],
      ['ne332','At the foot of the page, 42–43. In the second poem both parents are named.'],
      ['ne333','The table and the last words · 44–52.'],
      ['ne335','The last couplets and the first lines of the prayer that follows them.']
    ]}},
  guides:{[work]:guide}
} satisfies Batch
