import {journalViewer, s,webText,type Batch} from './batch.ts'
import type {Reading} from './model.ts'

const person='nino'
const soc='Socrates Scholasticus'
const soz='Sozomen'
const the='Theodoret of Cyrrhus'
const hist='Ecclesiastical History'
const ruf='Rufinus of Aquileia'
const np='Nicene and Post-Nicene Fathers, second series, ed. Philip Schaff and Henry Wace. Vol. '
const ii=np+'2. New York, Christian Literature Company, 1890. Wellesley College copy at Internet Archive. PDF, 59 MB.'
const iii=np+'3. New York, Christian Literature Company, 1906 printing. Wellesley College copy at Internet Archive. PDF, 80 MB.'
const anon='Anonymous Church History'
const fcc='Fourth Century Christianity, Wisconsin Lutheran College.'
const study='Architecture and Asceticism · Cultural Interaction between Syria and Georgia in Late Antiquity'
const author='Emma Loosley Leeming'
const captive='Mission from Below · Captive Women and Conversion on the East Roman Frontiers'
const writers='“Representing” Mission from Below · Historians as Interpreters and Agents of Christianization'
const ster='Andrea Sterk'
const lomidze='Saint Nino · On the Christianisation of Georgia through the Agency of a Woman, and the Related Challenges for Its Church'
const kad='Kadmos 13 (2021), pp. 9–62.'
const nt='New American Bible, Revised Edition. US Conference of Catholic Bishops.'
const sources={
  nnGPdf:s('Historia ecclesiastica · X and XI',ruf,'Ed. Theodor Mommsen in Eusebius Werke II.2, ed. Eduard Schwartz. Leipzig, J. C. Hinrichs, 1908. University of Toronto copy at Internet Archive. Subtract 496 from the printed page in this part of the PDF. About 42 MB.','https://archive.org/download/p2eusebiuswerke02euse/p2eusebiuswerke02euse.pdf','Free','Latin','2026-12-27'),
  nnG:s('Eusebius Werke II.2','Eduard Schwartz and Theodor Mommsen, eds.','Record and second way to read the Toronto copy. In this volume the accounts of the Iberians and of Bacurius are in the continuation by Rufinus.','https://archive.org/details/p2eusebiuswerke02euse','Free','Greek and Latin','2026-12-27'),
  nn2Pdf:s(hist,soc,'Revised with notes by A. C. Zenos. '+ii+' First work in the volume. Add 34 to the printed page.','https://archive.org/download/selectlibraryofn02scha/selectlibraryofn02scha.pdf','Free','English','2026-12-27'),
  nnSozPdf:s(hist,soz,'Revised by Chester D. Hartranft. '+ii+' Second work in the volume. Add 34 to the printed page.','https://archive.org/download/selectlibraryofn02scha/selectlibraryofn02scha.pdf','Free','English','2026-12-27'),
  nn3Pdf:s(hist,the,'Tr. Blomfield Jackson. '+iii+' For the Iberians add 20 to the printed page number.','https://archive.org/download/selectlibraryofn03scha/selectlibraryofn03scha.pdf','Free','English','2026-12-27'),
  nnSJr:s(hist+' · Book II',soz,'Chester D. Hartranft’s version, 1890. Revised for New Advent by Kevin Knight.','https://www.newadvent.org/fathers/26022.htm','Free','English','2026-12-27'),
  nnTJr:s(hist+' · Book I',the,'Tr. Blomfield Jackson, 1892. Revised for New Advent by Kevin Knight.','https://www.newadvent.org/fathers/27021.htm','Free','English','2026-12-27'),
  nnSC1:s('Histoire ecclésiastique I',soc,'Tr. Pierre Périchon and Pierre Maraval. Sources chrétiennes 477. Cerf, 2003. 280 pp. ISBN 9782204072144.','https://www.editionsducerf.fr/librairie/sc-477-histoire-ecclesiastique-i/','Purchase','French','2026-12-27'),
  nnSC2:s('Histoire ecclésiastique · Livres I–II',soz,'Ed. Joseph Bidez. Tr. André-Jean Festugière. Introduction by Bernard Grillet and Guy Sabbah, notes by Guy Sabbah. Sources chrétiennes 306. Cerf, 1983. 408 pp. ISBN 9782204021357.','https://www.editionsducerf.fr/librairie/sc-306-histoire-ecclesiastique-livres-i-ii/','Purchase','French','2026-12-27'),
  nnSC3:s('Histoire ecclésiastique I · Livres I–II',the,'Text of Léon Parmentier and Günther Christian Hansen. Tr. Pierre Canivet, revised with notes by Luce Pietri, Annick Martin, Jean Bouffartigue and Françoise Thelamon. Sources chrétiennes 501. Cerf, 2006. 540 pp. ISBN 9782204080231.','https://www.editionsducerf.fr/librairie/sc-501-histoire-ecclesiastique-i/','Purchase','French','2026-12-27'),
  nnAG:s(anon+' · CPG 6034','Anonymous, formerly attributed to Gelasius of Cyzicus',fcc+' Introduction, bibliography and links to all three books in a preliminary English translation. Dates the work to about 475.','https://www.fourthcentury.com/anonymous-church-history-cpg-6034/','Free','English','2026-12-27'),
  nnAG3:s(anon+' · Book III','Anonymous, formerly attributed to Gelasius of Cyzicus','Tr. Robert Read and Philip Balge from G. C. Hansen’s edition. Preliminary translation, revised 20 June 2022. '+fcc+' PDF, 33 pages.','https://www.fourthcentury.com/wp-content/uploads/2022/06/Anonymous-Church-History-Book-3-RR-Jun-20-2022-Most-Recent.pdf','Free','English','2026-12-27'),
  nnLc:s(study,author,'Brill, 2018. ISBN 9789004375314, electronic edition at the Library of Congress. PDF, about 19 MB. For the chapters add 19 to printed pages.','https://tile.loc.gov/storage-services/master/gdc/gdcebookspublic/20/18/02/74/35/2018027435/2018027435.pdf','Free','English','2026-12-27'),
  nnLoos:s('Creating an »Orthodox« Past · Georgian Hagiography and the Construction of a Denominational Identity',author,'Medieval Worlds 10 (2019), pp. 61–71, doi 10.1553/medievalworlds_no10_2019s61. Map on p. 62. PDF.','https://www.medievalworlds.net/0xc1aa5572%200x003b0d6e.pdf','Free','English','2026-12-27'),
  nnMission:s(captive,ster,'Church History 79.1 (2010), pp. 1–39. Cambridge University Press, extract and references. See notes 65–67 on Bacurius.','https://www.cambridge.org/core/journals/church-history/article/abs/mission-from-below-captive-women-and-conversion-on-the-east-roman-frontiers/02A92DD706FC886B1DF6C11690FB8822','Preview','English','2026-12-27'),
  nnReport:s(writers,ster,'Church History 79.2 (2010), pp. 271–304. Cambridge University Press, extract and references. See notes 69–79 for differences among the histories.','https://www.cambridge.org/core/journals/church-history/article/abs/representing-mission-from-below-historians-as-interpreters-and-agents-of-christianization/975205D08A0BABC445B72129657CA097','Preview','English','2026-12-27'),
  nnLom:journalViewer(s(lomidze,'Ephrem Lomidze',kad+' PDF, German text from p. 36 and extended English summary on pp. 60–62. Subtract 8 from print numbers.','https://kadmos.iliauni.edu.ge/index.php/kadmos/article/download/349/357/1098','Free','Georgian, German and English','2026-12-27')),
  nnLPage:s(lomidze,'Ephrem Lomidze',kad+' Journal record, abstract and link to the article. DOI 10.32859/kadmos/13/9-62.','https://kadmos.iliauni.edu.ge/index.php/kadmos/article/view/349','Free','English','2026-12-27'),
  nnPat:s('Keynote address to religious leaders in Finland','Ecumenical Patriarch Bartholomew','11 September 2023. See the section on relations with Jews, in the English text at the Orthodox Church of Finland.','https://ort.fi/juhlavuosi/2023/09/15/keynote-address-of-his-all-holiness-ecumnical-patriarch-bartholomew-interfaith-breakfast-with-religious-leaders-of-finland-september-11th-2023/','Free','English','2026-12-27'),
  nnGenesis:s('Genesis 28','Genesis',nt,'https://bible.usccb.org/bible/genesis/28','Free','English','2026-12-27'),
  nnTent:s('Exodus 31','Exodus',nt,'https://bible.usccb.org/bible/exodus/31','Free','English','2026-12-27'),
  nnRom:s('Romans 11','Paul',nt,'https://bible.usccb.org/bible/romans/11','Free','English','2026-12-27')
}

export const socrates:Reading={
  source:'nn2Pdf',work:'socrates',span:'I.20 · pp. 24–25',local:['socrates',0,4],anchor:'page=58',minutes:7,
  cue:'Read the whole chapter on the Iberians. End at the return to Constantine’s reign. These are people of the Caucasus. Euxine is an old name for the Black Sea. The editor queries the proposed connection with Spain.',
  lead:'Socrates writes in the fifth century. Listen for all the ways he describes the woman who receives the child. He sees providence at work even in a capture. That judgment can be read without excusing the captors.',
  references:[['ninoH','I.20 in New Advent',webText('In what Manner the Iberians were converted')]]
}
const anonWork='anonymous-history'
export default {
  sources,
  books:{
    socrates:{title:hist,by:soc,genre:'Testimony',scope:'A church history in seven books · begin with I.20',art:person,
      note:'For a story in which both parents find themselves preaching. The people who fix the pillars of a building are easier to picture than the people who found a church. Try watching them come back to work. Then go back one chapter to meet another child far from home.',
      editions:[
        ['nn2Pdf','The whole history in the first part of the volume. The chapter here begins at the top of p. 24.','page=58'],
        ['ninoH','Book I in searchable English, with some modernisation.',webText('In what Manner the Iberians were converted')],
        ['nnSC1','Book I in French with an introduction and notes by Maraval. A choice for a closer study of the historian.']
      ]},
    sozomen:{title:hist,by:soz,genre:'Testimony',scope:'The surviving history · read II.7 beside Socrates',
      note:'Best on the king’s hesitation. His loyalty to the religion in which he grew up is something the writer can understand. Listen to how the queen helps him think about it. There is a second speaker beside her when the women of Iberia hear the news.',
      editions:[
        ['nnSozPdf','Turn to the second half of the volume, p. 263. Look for the short title in the first column.','page=297'],
        ['nnSJr','The same chapter in New Advent. Read the heading of the next one as well.',webText('How the Iberians received the Faith of Christ')],
        ['nnSC2','For Books I and II in Festugière’s French with Sabbah’s notes.']
      ]},
    'cyrrhus-history':{title:hist,by:the,genre:'Testimony',scope:'Five books · one chapter from the first',
      note:'For the moment the hunter becomes the prey. Two biblical comparisons will do much of the work in this short version. Think of a traveller to Damascus and of a craftsman working in the wilderness. Read the neighbouring chapters too for the scale of the Christian world Constantine is asked to take care of.',
      editions:[
        ['nn3Pdf','Jackson’s English. I.23 in this numbering. Read into I.24 for the letter to the king of Persia.','page=78'],
        ['nnTJr','The same order of chapters in the New Advent revision.',webText('Conversion of the Iberians')],
        ['nnSC3','For the first two books with Annick Martin’s introduction. Chapter numbers may differ between editions.']
      ]},
    [anonWork]:{title:anon,by:'Anonymous, formerly attributed to Gelasius of Cyzicus',genre:'Testimony',scope:'Three books · an episode in the third',
      note:'A later and unusually detailed account. Best after Rufinus. Notice how the writer gives a reason both for the position of the pillars in church and for the woman’s anxiety. The numbering extends beyond this story into another building project.',
      editions:[
        ['nnAG3','Read III.10.1–21 in the preliminary English translation on pp. 9–12.','page=9'],
        ['nnAG','The introduction and links to all three volumes of the translation. The editors explain the doubtful attribution.']
      ]},
    'syria-georgia':{title:study,by:author,genre:'Commentary',scope:'A study of two Christian landscapes · select by place',
      note:'Begin with the two Georgian towns on p. 60. The author asks how people who could never make a pilgrimage to Jerusalem might have visited its holy places in their own country. Keep the notes at hand for the jump from stories about saints to surviving buildings.',
      editions:[['nnLc','Full book. For the tunic and Mtskheta open chapter 3 at p. 60. Compare the more recent article on dates.','page=79']]},
    'agency-nino':{title:lomidze,by:'Ephrem Lomidze',genre:'Commentary',scope:'One study in two languages with a three-page English summary',
      note:'Choose this for the difficulty created by the success of the woman in the story. Who has authority to witness, to serve, to preside at the liturgy? The author has an answer. Keep the Wardrops’ pp. 13, 23 and 42 open and ask what a storyteller might mean by baptism under someone’s hand.',
      editions:[
        ['nnLom','Begin with the English at the end. Then try the discussion of the captive and the pilgrim on pp. 38–43 in German.','page=52'],
        ['nnLPage','Journal page with a shorter abstract and access to the same file.']
      ]}
  },
  extras:{
    'nino-rufinus':{person,title:'The king who has yet to be baptized',note:'Watch for what the author says a woman can teach, then tally what the captive actually has to explain before a people can become Christian. Who gets called the apostle in this telling? Compare the title of [the Georgian Life](#/read/kartli-1).',
      reading:{source:'nnGPdf',work:'rufinus',minutes:7,span:'X.11 · pp. 973–976',local:['rufinus',0,8],anchor:'page=477',
        cue:'From Per idem tempus, with 11 in the margin on p. 973, through the return to the subject on p. 976. Some editions number the chapter differently.',
        lead:'Rufinus has just told us from whom he heard the story of Frumentius. Let him keep you waiting for the same information here. He writes as a Roman about people he calls barbarians.'}},
    'nino-sozomen':{person,title:'What the queen would give',note:'One word of comparison is enough to change the company the queen keeps. Who else is there when the women hear about Christ? See [the division of labour in Socrates](#/read/nino).',
      reading:{source:'nnSozPdf',work:'sozomen',minutes:8,span:'II.7 · pp. 263–264',local:['sozomen',0,4],anchor:'page=297',cue:'Read the whole chapter. Stop at the reference to the writer’s own day, before the Armenians and Persians.',references:[['nnSJr','Book II in New Advent',webText('How the Iberians received the Faith of Christ')]]}},
    'nino-theodoret':{person,title:'Who could still see?',note:'In this description of the hunt we learn something about the others that [Mirian wonders about](#/read/kartli-17) in the Georgian Life. The visit the king makes to the woman afterwards concerns the design of a church. Does Theodoret need a miracle with a column?',
      reading:{source:'nn3Pdf',work:'cyrrhus-history',minutes:5,span:'I.23 · pp. 58–59',local:['cyrrhus',0,3],anchor:'page=78',cue:'From the change of country in the first sentence to the introduction of the letter to Persia. Stop before the letter itself.',references:[['nnTJr','Book I in New Advent',webText('Conversion of the Iberians')]]}},
    'nino-anonymous':{person,title:'Why the ropes broke',note:'Who fears for the workmen? Who fears for those newly received into the faith? Here the narrator thinks he knows the purpose for which God left the column crooked. Compare [the uncertainty in Rufinus](#/read/nino-rufinus).',
      reading:{source:'nnAG3',work:anonWork,minutes:12,anchor:'page=9',span:'III.10.1–21 · pp. 9–12',cue:'On p. 9 find the number 3.10.1 at the left. Read through the sentence about Baccurius in 3.10.21 on p. 12. Stop before the return to Constantine.'}},
    'nino-places':{person,title:'Jerusalem within walking distance',note:'Try the thought of a pilgrimage for someone unable to leave home. In the [story of the tunic](#/read/kartli-12), does the visitor even need to know where it lies?',
      reading:{source:'nnLc',work:'syria-georgia',minutes:2,anchor:'page=79',span:'Chapter 3 · p. 60',cue:'Begin with Urbnisi and Mtskheta near the top of the page. End just before the Life of David Garejeli. Read notes 19–21.'}}
  }
} satisfies Batch
