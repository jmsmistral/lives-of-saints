import {s,webText,type Batch} from './batch.ts'
import {day,chapter} from './gregory-texts.ts'
import type {Citation} from './model.ts'

const basil='Basil of Caesarea'
const english='Tr. Blomfield Jackson. Nicene and Post-Nicene Fathers, second series, vol. VIII, New York, Christian Literature Company, 1895.'
export const eighth=(title:string,where:string,credit=english)=>s(title,basil,credit+' '+where+' Brigham Young University copy. PDF, about 72 MB.','https://archive.org/download/selectlibraryofn08scha/selectlibraryofn08scha.pdf','Free','English',day)
export const basilGreek=(title:string,where:string)=>s(title,basil,'J. P. Migne, Patrologia Graeca 32, Petit-Montrouge, 1857. '+where+' Greek with Latin translation. PDF, about 65 MB.','https://archive.org/download/PatrologiaGraeca/Patrologia%20Graeca%20Vol.%2032.pdf','Free','Greek and Latin',day)
export const jackson='Blomfield Jackson, tr. Nicene and Post-Nicene Fathers, second series, VIII (1895). Public domain. From Wikisource, checked against the Brigham Young University scan with AI assistance. Paragraphs shortened for reading.'
const html=english+' Revised by Kevin Knight for New Advent.'
const basWS='Wikisource contributors, after Jackson, 1895.'
const title='On the Holy Spirit'
const chapter9='The Spirit and the soul · IX.22–23'
const hex='Hexaemeron'
const letter='Letter 94 · To Elias, Governor of the Province'
const spirit='basil-spirit'
const days='six-days'
export const correspondence='basil-letters'
const sources={
  nzAwake:eighth('Letter 223 · Against Eustathius of Sebasteia','For sections 2–3 see pp. 263–264.'),
  nzEus:s('Letter 223 · Against Eustathius of Sebasteia',basil,html,'https://www.newadvent.org/fathers/3202223.htm','Free','English',day),
  nzGarment:s('Letter 223',basil,basWS,'https://en.wikisource.org/wiki/Nicene_and_Post-Nicene_Fathers:_Series_II/Volume_VIII/The_Letters/Letter_223','Free','English',day),
  nzBOrbs:eighth(hex+' · the first homily','I.7, pp. 55–56.'),
  nzBSpirit:eighth(title,'Chapter IX, pp. 15–16. Also XXIX.73 on p. 46.'),
  nzBLetter:eighth(letter,'Pp. 179–180. The heading and the first lines are in the right column on p. 179.'),
  nzBPG:basilGreek(chapter9,'Cols. 108–109.'),
  nzEPG:basilGreek(letter,'Cols. 485, 488–489. Look in col. 488 for those who care for the sick.'),
  nzBHe:s(hex+' · Homily I',basil,basWS,'https://en.wikisource.org/wiki/Nicene_and_Post-Nicene_Fathers:_Series_II/Volume_VIII/The_Hexaemeron/Homily_1','Free','English',day),
  nzBSp:s(title+' · Chapter IX',basil,basWS,'https://en.wikisource.org/wiki/Nicene_and_Post-Nicene_Fathers:_Series_II/Volume_VIII/De_Spiritu_Sancto/Chapter_9','Free','English',day),
  nzElias:s(letter,basil,basWS,'https://en.wikisource.org/wiki/Nicene_and_Post-Nicene_Fathers:_Series_II/Volume_VIII/The_Letters/Letter_94','Free','English',day),
  nzSix:s(hex,basil,html+' All nine homilies on the six days of creation.','https://www.newadvent.org/fathers/3201.htm','Free','English',day),
  nzFirst:s(hex+' · Homily I',basil,html,'https://www.newadvent.org/fathers/32011.htm','Free','English',day),
  nzWay:s('Exegetic Homilies',basil,'Tr. Agnes Clare Way. The Fathers of the Church, Catholic University of America Press, 378 pp. Paperback ISBN 9780813213590. Includes all nine homilies.','https://www.cuapress.org/9780813211466/exegetic-homilies/','Purchase','English',day),
  nzSp:s('De Spiritu Sancto · '+title,basil,html,'https://www.newadvent.org/fathers/3203.htm','Free','English',day),
  nzHildebrand:s(title,basil,'Tr. Stephen M. Hildebrand. Popular Patristics 42, St Vladimir’s Seminary Press, 2011. ISBN 9780881418767.','https://svspress.com/on-the-holy-spirit-st-basil-the-great/','Purchase','English',day),
  nzGreekSp:s('De Spiritu Sancto 9',basil,'Early Church Texts. Greek transcription based on Migne, cols. 108–109. The Greek is freely available. Parallel text and aids require a subscription.','https://earlychurchtexts.com/main/basilofcaes/de_spiritu_sancto_9.shtml','Free','Greek',day),
  nzLetters:s('The Letters',basil,html+' Index. Some letters in the printed numbering are absent here.','https://www.newadvent.org/fathers/3202.htm','Free','English',day),
  nzBL1:s('Letters · Volume 1 (1–185)',basil,'Tr. Agnes Clare Way. The Fathers of the Church, Catholic University of America Press. Paperback ISBN 9780813215570.','https://www.cuapress.org/9780813211138/letters-volume-1-1-185/','Purchase','English',day),
  nzBL2:s('Letters · Volume 2 (186–368)',basil,'Agnes Clare Way. The Fathers of the Church, Catholic University of America Press. Paperback ISBN 9780813215648.','https://www.cuapress.org/9780813215648/letters-volume-2-186-368/','Purchase','English',day),
  nzImage:chapter('Colossians 1','colossians/1'),
  nzBody:chapter('2 Corinthians 4','2corinthians/4'),nzHome:chapter('Philippians 3','philippians/3')
}
export default {
  sources,
  books:{
    [correspondence]:{title:'Letters of Basil of Caesarea',partSources:['nzAwake'],by:basil,genre:'Own words',art:'basil',scope:'Collected letters · begin with 94',
      note:'A long correspondence about travelling, falling out, getting help, finding silence and keeping churches in communion. Leave room for the different people who will hear the letter. When Basil writes to a governor, what would it be unsafe for a messenger to carry in writing? After [a friend escapes death](#/read/nc-give-thanks), he writes to him about a debt of gratitude. See what becomes of the word “debt” over the next few letters.\n\nFor his family read [58](#/read/basil-third), [59](#/read/basil-silence) and [60](#/read/basil-visitor) in that order, then [225](#/read/basil-hearing). How many things can be meant by calling someone your brother?',
      editions:[
        ['nzLetters','Older translation. The numbers link to individual letters. Some are written to Basil or pass under his name.'],
        ['nzBL1','Way’s first volume includes the letter to Elias. Try it for a second translation of the list of helpers.'],
        ['nzBL2','Companion volume. For the retrospective account of his early hopes, look for Letter 223.'],
        ['nzBLetter','Basil’s letter to the governor. Begin below the end of Letter 93 on the right.','page=267'],
        ['basLetter','Open just the letter on a single page.'],
        ['nzEPG','The letter begins in the left column under ΕΠΙΣΤΟΛΗ ϞΔ.','page=249'],
        ['nzEus','Read the self-defence in Letter 223. Compare what Basil says in section 2 about education with Gregory’s enthusiasm for Athens.',webText('Much time had I spent in vanity')],
        ['zaKin','Jackson’s Letters 58–60. Two Gregories and a letter Basil dared to show his friends.','page=247'],
        ['zaKin','Letter 225 before the deposition of Gregory of Nyssa.','page=355'],
        ['zaKinGreek','In Greek begin with the complaint against a brother, half way down the right column.','page=210'],
        ['zaKinGreek','In Greek begin the letter about the summons at the name of Demosthenes.','page=430'],
        ['nzElias','Starting transcription for the English of Letter 94.'],
        ['nzGarment','Transcription of Letter 223.'],
        ['ncLetters','Letter 26. Two more letters follow at the foot of p. 134 and on p. 135.','page=219'],
        ['nzBToGreg','For the correspondence with Gregory, begin in the left column on p. 110.','page=198']
      ]},
    [days]:{title:'Hexaemeron · The six days of creation',by:basil,genre:'Own words',art:'basil',scope:'Nine homilies on Genesis',
      note:'Basil can find the whole world between the two nouns of the first verse. Start with a dancer and a weaver in the seventh section of the first homily. A very old account of matter follows. Its strangeness can help us hear a question that remains. Does the world exist because God could no more be without a world than a fire without brightness?',
      editions:[
        ['nzSix','All nine homilies. Follow the order of the days, then see where the ninth discourse actually stops.'],
        ['nzFirst','Open the first, at the distinction between the kinds of work.',webText('Among arts')],
        ['nzWay','Way’s translation in a volume that also contains homilies on the Psalms. A good choice for reading Basil as a preacher.'],
        ['nzBOrbs','The older edition with the translator’s notes. Section 7 runs onto p. 56.','page=143'],
        ['nzBHe','Transcription used for the reading here.']
      ]},
    [spirit]:{title,by:basil,genre:'Own words',art:'basil',scope:'Thirty chapters · begin with IX',
      note:'When Christians give glory to the Father, does it matter whether they say “with” or “in” the Holy Spirit? Try chapter IX for what is at stake in such a small word. If God is present in two people, does each receive half as much of God?',
      editions:[
        ['nzHildebrand','For a first reading in a modern English translation, ask for Hildebrand in the Popular Patristics series.'],
        ['nzSp','Complete in one page. Start with chapter I for the dispute about the words of prayer or open at IX.',webText('Let us now investigate what are our common conceptions')],
        ['nzBSpirit','The 1895 translation and notes. For chapter IX start in the left column of p. 15.','page=103'],
        ['nzGreekSp','Greek of IX in a single page. The last sentence here opens chapter X in Jackson.'],
        ['nzBSpirit','The evening thanksgiving. Go to the middle of the right column on p. 46.','page=134'],
        ['ymBasil','For this prayer in Greek, start near the top of col. 205.','page=107'],
        ['nzBPG','Printed Greek, beginning on the right under ΚΕΦΑΛΑΙΟΝ Θ.','page=58'],
        ['nzBSp','Starting transcription for the English reading here.']
      ]}
  },
  extras:{
    'basil-maker':{person:'basil',title:'A dancer and a weaver',
      reading:{source:'nzBOrbs',work:days,local:['basil-maker',0,0],anchor:'page=143',span:'I.7 · pp. 55–56',minutes:4,
        lead:'Basil has barely got beyond the first line of Genesis. To understand the verb, he thinks first of a dance, then of things that remain when their maker has gone home.',
        cue:'Begin with the three kinds of art and stop at the invitation to guess. The ancient account of the elements belongs to the science of the preacher’s time.'},
      note:'One distinction does not quite hold still. The sermon ends, but Gregory of Nazianzus can pick it up years later and [take it on his own lips](#/read/praise-of-basil-26). What kind of work was the preaching?'},
    'basil-light':{person:'basil',title:'Light upon a transparent body',
      reading:{source:'nzBSpirit',work:spirit,local:['basil-light',0,1],anchor:'page=103',span:'IX.22–23 · pp. 15–16',minutes:5,
        lead:'Watch what the sunlight falls on. At first it is a person enjoying the sun. The second time it is something which can light up another object in its turn. Notice too who holds the weak by the hand.',
        cue:'Read the whole ninth chapter as numbered by Jackson. Stop before the controversy resumes.',
        references:[['nzBPG','The ninth chapter · col. 108','page=58'],['nzGreekSp','The Greek apart from the Latin']]},
      note:'What is there for a transparent body to do when light falls on it? Why would a writer who speaks so seriously of the work of purification choose that example? [Read further on sharing the life of God.](#/practices/theosis)'},
    'basil-cloak':{person:'basil',title:'The shoes of untanned hide',
      reading:{source:'nzAwake',work:correspondence,local:['basil-cloak',0,1],anchor:'page=351',span:'Letter 223.2–3 · pp. 263–264',minutes:6,
        lead:'Basil has been accused of changing his convictions. He thinks back to his first search for people who lived the Gospel and the mistake he made on coming home. The extremes of hunger, exposure and loss of sleep belong to this account of his admiration. They are dangerous to copy.',
        cue:'Begin with the waking from sleep. Read to the appeal to the judgement seat. The Macrina here is his grandmother.'},
      note:'Basil trusted the evidence of his eyes. Having come to doubt it, he nearly loses the capacity to trust anyone. How does he judge what has grown in himself since childhood? Now read what [his friend thought of people who copied him](#/read/praise-of-basil-30).'},
    'basil-elias':{person:'basil',title:'The governor’s other ear',
      reading:{source:'nzBLetter',work:correspondence,local:['basil-elias',0,0],anchor:'page=267',span:'Letter 94 · pp. 179–180',minutes:4,
        lead:'Basil is too ill to go and see Elias. Other people have been able to get a hearing. The institutions he is building have to be defended before someone with public business of his own.',
        cue:'Read the whole letter. Watch for the moment when what has seemed to be a burden on the governor becomes a credit to him.',
        references:[['basLetter','Another copy of the letter'],['nzEPG','Greek and Latin · the list, col. 488','page=250']]},
      note:'What is it like for a governor to be asked to take pride in people being cared for at the gates of his city? Try [the invitation to visit](#/read/basil-city) in the voice of a man who has come to praise the bishop.'}
  }
} satisfies Batch

type Notes=Record<number,[string,string,Citation[]]>
export const makerNotes:Notes={
  0:['A shadow cannot be declined','Basil asks what it would mean for a cause to have no choice about its effect. The flame gives light simply by being a flame. If the world could only follow from God in that way, in what sense could God have wanted it? His account of the elements is ancient natural philosophy. The question he puts to the first sentence of Genesis can still be asked.',
    [['taImage','Genesis 1.1','01001001'],['nzBOrbs','Jackson · p. 56, first column','page=144']]]
}
export const lightNotes:Notes={
  0:['How much light?','The awkward “shared without loss of ceasing to be entire” is what the 1895 edition prints. The Greek is more direct. The Spirit is shared out without suffering change, and partaken of whole. Listen for the two successive uses of “whole” just before it. There is a difference in how much a person can receive. There is no piece missing from God.',
    [['nzBPG','Near the foot of col. 108 · ὅλον ἑκάστῳ','page=58'],['nzBSpirit','English wording · p. 15','page=103'],['scilLove','Romans 12.3, the measure of faith','53012003'],['anJohn15','John 15.26, the Spirit of truth','51015026']]],
  1:['Two images','First a royal portrait needs cleaning. Then the Spirit lets a person see an image and, through the image, the beauty of the original. Try hearing the second image as the Son in whom we come to know the Father. The translator changes from “It” to “He”. In Greek the word for spirit, pneuma, is neuter. Neither English pronoun tells us by itself what Basil thinks the Spirit can do.\n\nThe Greek here stops with the English. The following line in Migne, about answering opponents, begins section 24 in Jackson.',
    [['nzImage','Colossians 1.15–16','59001015'],['nzBPG','The two images and the last sentence · col. 109','page=59'],['nzBSpirit','Chapter X and section 24 begin here','page=104']]]
}
export const eliasNotes:Notes={
  0:['More than one kind of care','Jackson prints “physicians, doctors”. In the Greek there are people to nurse the sick, people to treat them, animals to carry loads and people to see travellers on their way. The first two groups are distinguished by what they do. Whether they were paid and how far this resembles a modern hospital are further questions. Basil says they are still gathering material. The flourishing city of [Gregory’s memorial](#/read/basil-city) is a view from much later on.',
    [['nzEPG','Greek and Latin · col. 488, at C','page=250'],['nzBLetter','Jackson’s list · p. 180','page=268'],['doroJ','Sung Hyun Nam on the kinds of service and the limits of the evidence · pp. 4–5 and note 28','page=5']]]
}
export const clothingNotes:Notes={
  0:['What a person carries','Take the last scriptural echo back to Paul. Read the whole sentence there. What else, besides the dying of Jesus, might another person hope to see in this very body?',
    [['nzDepth','Wisdom that passes away · 1 Corinthians 2.6','54002006'],['doGod','Matthew 19.21','48019021'],['nzHome','Philippians 3.20–21','58003020'],['nzBody','2 Corinthians 4.10–11','55004010']]],
  1:['Two women called Macrina','In this difficult letter, written to defend himself, Basil claims a continuous inheritance of faith from his mother and his grandmother. It is his elder sister who turns him from his pride in eloquence in the [account by another of the children](#/read/life-of-macrina-2). There is a different question behind each account. Neither writer sets out to give us a complete list of his teachers.',
    [['macOriginal','The younger Macrina · Basil returns from the university',webText('Basil returns from the University')],['nzAwake','The elder Macrina · right column, p. 263','page=351']]]
}
