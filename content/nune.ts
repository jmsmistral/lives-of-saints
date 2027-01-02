import {s,type Batch} from './batch.ts'
import {inWardrop} from './kartli.ts'
import type {Reading} from './model.ts'

const person='nino'
const title='History of the Armenians'
const by='Attributed to Movsēs Khorenats‘i (Moses of Chorene)'
const d='The Armenian Version of Djouansher'
const team='Arak-29 Charitable Foundation'
const first='moktsevai'
const second='nune'
const third='nouni'
const nt='New American Bible, Revised Edition. US Conference of Catholic Bishops.'
const extracts:Record<string,string>={moktsevai:'nnMok',nune:'nnChor',nouni:'nnDj'}
const sources={
  nnMok:inWardrop('The Conversion of Georgia','Anonymous, Georgian','Passage relating to Nino in the MS. entitled ‘The Conversion of Georgia’ (Moktzevai Kart’hlisai), pp. 61–64.'),
  nnChor:inWardrop(title,by,'Passage relating to Nino in the Armenian History of Moses of Chorene (chapter LXXXVI), pp. 65–66.'),
  nnDj:inWardrop(d,'Armenian adaptation of the Georgian chronicles','Tr. F. C. Conybeare. Prefatory note and passages from chapters VIII–XI, pp. 67–88.'),
  nnGalFour:s('Galatians 4','Paul',nt,'https://bible.usccb.org/bible/galatians/4','Free','English','2026-12-27'),
  nnDH:s('Dignitatis humanae','Second Vatican Council','Declaration on Religious Freedom, 7 December 1965. See especially paragraph 10, on the nature of faith.','https://www.vatican.va/archive/hist_councils/ii_vatican_council/documents/vat-ii_decl_19651207_dignitatis-humanae_en.html','Free','English','2026-12-27'),
  nnRapp:s('The Conversion of K’art’li · The Shatberdi Variant, Kek.Inst. S-1141','S. H. Rapp and P. C. Crego','Le Muséon 119.1–2 (2006), pp. 169–226. DOI 10.2143/MUS.119.1.2011772. Peeters, abstract and first-page preview.','https://poj.peeters-leuven.be/content.php?id=2011772&url=article','Preview','English','2026-12-27'),
  nnArak:s(title+' · II.86',by,'Parallel text of the chapter in the concordance of the '+team+'. English adapted from the translation of Robert W. Thomson. Use 86:7 to check the object of the king’s promise.','https://arak29.org/khorenatsi_new/book/tKhor2_86.htm?wid=1982','Free','Armenian and English','2026-12-27'),
  nnAboutAr:s('About the concordance',team,'The team’s account of the English text and credits for work on the concordance, 2022.','https://arak29.org/khorenatsi_new/book/about.htm','Free','English','2026-12-27'),
  nnJapan:s(title,by,'Translation and commentary on the literary sources by Robert W. Thomson. Harvard Armenian Texts and Studies 4. Harvard University Press, 1978. ISBN 0674395719. National Diet Library, Japan.','https://ndlsearch.ndl.go.jp/en/books/R100000002-I000006279388','Borrow','English','2026-12-27'),
  nnTL:s('Rewriting Caucasian History · The Medieval Armenian Adaptation of the Georgian Chronicles','Robert W. Thomson, tr.','The Original Georgian Texts and the Armenian Adaptation. Oxford, Clarendon Press, ISBN 0198263732. National Science Library catalogue, Tbilisi, copy listed under 2002.','https://opac.sciencelib.ge/cgi-bin/koha/opac-detail.pl?biblionumber=4338','Borrow','English','2026-12-27')
}

function print(work:string,pages:string,n:number,a:number,b:number,cue:string,lead:string):Reading{
  const page=Number(pages.split('–')[0])
  return {source:extracts[work],work,minutes:n,span:(pages.includes('–')?'pp. ':'p. ')+pages,anchor:'page='+(page+8),local:[work,a,b],cue,lead}
}

export default {
  sources,
  books:{
    [first]:{title:'The Conversion of Georgia · Moktzevai Kart’hlisai',by:'Anonymous, Georgian',genre:'Testimony',scope:'A passage on Nino from a Georgian chronicle · four pages in this edition',
      note:'For the passing of years. What does the writer know to tell us about Nino’s third year? Her sixth? The life of a church is dated here by the building of its walls and the placing of its altar. Notice how the deaths of a king and a queen can still bring them both close to the pillar.',
      editions:[
        ['nnMok','The whole of the shorter Georgian extract in the English volume. It ends on p. 64 with a burial.','page=69'],
        ['nnRapp','For the complete Shatberdi version in a modern scholarly translation, seek out this article. The short extract above cannot stand in for that tenth-century witness.']
      ]},
    [second]:{title,by,genre:'Testimony',scope:'A chapter on Nuné in the second book',
      note:'Read II.86 for the messengers sent to Gregory and for a city seen from its roofs. A solitary woman, far from her own people, turns to another church to ask what to do next. In this telling there is a road between the two stories of how Armenia and Georgia received the gospel.',
      borrow:'For further reading choose Thomson for his commentary on the writer’s use of other sources.',
      editions:[
        ['nnArak','The complete chapter in both languages. Begin at 86:1 for the heading.'],
        ['nnChor','An older English extract on pp. 65–66. Read the note here on the last words of the king’s promise.','page=73'],
        ['nnJapan','Look for this translation in a research library. The English online at Arak-29 is adapted.'],
        ['nnAboutAr','A note on the team and the use of Thomson in the concordance.']
      ]},
    [third]:{title:d,by:'Armenian adaptation of the Georgian chronicles',genre:'Testimony',scope:'Passages on Nouni · chapters VIII to XI as printed by F. C. Conybeare',
      note:'Read the opening of chapter VIII and the end of the saint’s life in XI, only a few minutes apart. They almost meet. Then go back for a sentence put into the mouth of a man in a dream. What might it cost someone to listen to good news?',
      editions:[
        ['nnDj','F. C. Conybeare’s translation in the Wardrops’ volume. Prefatory note on pp. 67–70, texts on pp. 71–88. In places the English simply marks differences from the longer Georgian Life.','page=75'],
        ['nnSecondPdf','A second copy. Go to the end of chapter XI to see how the translator moves between the two versions.','page=96'],
        ['nnTL','For sustained comparison choose Thomson’s translation of the Georgian and Armenian texts with introduction and commentary.']
      ]}
  },
  extras:{
    'nino-years':{person,title:'The first three years',note:'Listen for the first year in which she is said to preach, and for the word about her prayer that goes missing in the description of preaching. How soon in this account is the story of the teacher a story of a place?',
      reading:print(first,'61–64',9,0,3,'Below the Latin, begin at the mention of Elene. Stop at the dots after the burial in the Lower Church.','This short Georgian account has a gap in its middle. It includes the deaths of Nino’s companions and a scene of forced conversion. The order of events differs from [the long Life](#/books/kartli).')},
    'nino-cross':{person,title:'There are forests full of that',note:'The people looking across the river from their roofs accept a new sign. The people who take the trouble to go up and look closely are harder to satisfy. What have they seen about the material of the cross that a worshipper might forget?',
      reading:{...print(second,'65–66',6,0,2,'Read from the flight of Nuné through the reference to Agathangelos. Stop before Conybeare’s preface.','Nuné is Nino, Mikhran is Mirian. Watch the end of the hunt. Where the old translation has the ruler promise to worship Nuné, the Armenian of II.86.7 has him promise to worship her God.'),
        references:[['nnArak','II.86.7 · the promise','7'],['nnArak','The chapter from the beginning']]}},
    'nino-lake':{person,title:'No shame in listening',note:'Mariam announces the resurrection. How far does the voice in the dream have to go beyond her testimony to reach the woman who is dreaming? Compare [the ten sayings](#/read/kartli-6) in the Georgian account.',
      reading:print(third,'71–75',5,0,2,'Read the first paragraph of VIII on p. 71, the first paragraph on p. 73 and the last two paragraphs before IX on p. 75.','Three separate moments in one conversation. The queen’s question opens the account. We return to Nouni’s first-person story at a lake, and again as she leaves the house of her hosts in Mtskheta.')},
    'nino-sidina':{person,title:'Sidina saw it all',note:'The storyteller counts the words spoken to Nina and gives us none of them. Who is allowed to interrupt? Read [Sidonia’s own account](#/read/nino-sidonia) in the Georgian Life and ask which of the words she remembers best.',
      reading:print(third,'83–84',2,3,3,'In chapter X read from the approach of dawn near the foot of p. 83 to the crowd giving glory to God.','Efforts to erect a pillar in the new church have failed. In the night those who stay see what looks like an invading army. The attack has just been revealed as an illusion.')},
    'nino-ink':{person,title:'From her lips',note:'After the question about her birth, another woman is to be heard. For how much of the story is Solomê responsible? Read the [other answer](#/read/nino-salome), given to two women with writing materials.',
      reading:print(third,'87–88',3,4,4,'In XI start with the departure of Saint Ninau for Rana. Read to the promise about Jacob, before the last communion.','Nouni and Ninau are the same woman. Remember whom she first spoke to [in chapter VIII](#/read/nino-lake).')}
  }
} satisfies Batch
