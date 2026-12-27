import {s,webText,type Batch} from './batch.ts'
import type {Access} from './model.ts'

const house='Holy Dormition Lavra, Sviatohirsk'
const author='Andrei Kovalevsky'
const journal='Душеполезное чтение'
const press='Moscow, University Press. Azbyka scan'
const john='Очерк жизни затворника Святогорской пустыни, иеросхимонаха Иоанна'
const herman='Очерк жизни в Бозе почившего Святогорской Успенской пустыни настоятеля, архимандрита Германа'
const life='Духовник Святогорской Успенской пустыни иеромонах Иоанникий'
const archive='Russian State Library, Manuscripts, fond 771, inventory 2, file 4'
const register='Святогорский патерик'
const person='ioannikios'
const source=(title:string,by:string,edition:string,url:string,access:Access='Free',lang='Russian')=>
  s(title,by,edition,url,access,lang,'2026-12-27')

export default {
  sources:{
    ioTh:source('Holy Thursday','Orthodox Church in America','The Orthodox Faith II, Worship. The Church Year. See the first paragraph on the supper with the apostles.','https://www.oca.org/orthodoxy/the-orthodox-faith/worship/the-church-year/holy-thursday','Free','English'),
    ioBright:source('Post-Easter Sundays','Orthodox Church in America','The Orthodox Faith II, Worship. See Thomas Sunday, opening lines on the celebration of each day in Bright Week.','https://www.oca.org/orthodoxy/the-orthodox-faith/worship/the-church-year/post-easter-sundays','Free','English'),
    ioIndex:source('Журнал «Душеполезное чтение»','Azbyka Very','Contents by volume. For the biographical sketch of Ioannikios see 1882, part III, item 32 and 1883, part I, item 3. For John the Recluse see 1874, part I.','https://azbyka.ru/otechnik/pravoslavnye-zhurnaly/dushepoleznoe-chtenie/'),
    ioSonA:source('The confessor of the Holy Mountains',author,life+'. '+journal+', 1882, part III, pp. 452–483. First instalment of the biographical sketch. '+press+', about 31 MB. Begins with the news of his death.','https://azbyka.ru/otechnik/assets/uploads/dushepoleznoe-chtenie/%D0%94%D0%A7_1882_3.pdf'),
    ioSonB:source('The confessor of the Holy Mountains',author,life+' · Окончание. '+journal+', 1883, part I, pp. 37–68. Conclusion. '+press+', about 33 MB. The author signs the last page.','https://azbyka.ru/otechnik/assets/uploads/dushepoleznoe-chtenie/%D0%94%D0%A7_1883_1.pdf'),
    ioHerman:source('The Life of Herman',author,herman+'. '+journal+', 1893, part I. Instalment on pp. 185–196, signed on p. 196. File pages 217–228. '+press+', about 49 MB. See also pp. 394–403 and 595–603 of the same volume.','https://azbyka.ru/otechnik/assets/uploads/dushepoleznoe-chtenie/%D0%94%D0%A7_1893_1.pdf'),
    ioJohnA:source('The Life of John the Recluse',author,john+'. '+journal+', 1874, part I, pp. 310–331 and 397–419. '+press+', about 33 MB. The two instalments begin on file pages 350 and 445.','https://azbyka.ru/otechnik/assets/uploads/dushepoleznoe-chtenie/%D0%94%D0%A7_1874_1.pdf'),
    ioJohnB:source('Житие преподобного Иоанна Затворника',house,'A Life of the recluse with a collection of later reports. The name Ioannikios also belongs to John before he took the great schema.','https://svlavra.church.ua/ru/zhitie-prepodobnogo-ioanna-zatvornika/'),
    ioJohnC:source('Иоанн · Крюков','Д. Б. К.','Orthodox Encyclopedia 23, pp. 258–260, published online 20 February 2015. The biographical section includes the visits of Bishop Philaret. The sources name several editions of a Life by Kovalevsky.','https://www.pravenc.ru/text/469023.html?mode=reader&reader=1'),
    ioCyprian:source('Киприан · Манько','Orthodox Encyclopedia','Vol. 33, p. 657, published online 9 August 2018. Paragraph beginning with the appointment in 1846. Compare the passage about the waiting penitents with the one in the Life of Ioannikios.','https://www.pravenc.ru/text/1684706.html'),
    ioYear:source('Летопись обители 1844–1922 гг.',house,'History of the monastery from its reopening. See Некрополь обители for the four confessors buried near the church in the caves.','https://svlavra.church.ua/ru/istoriya/letopis-obiteli-1844-1922-gg/3/'),
    ioMemoIntro:source('Архимандрит Товия (Цынбалов). Воспоминания моего прошедшего','Svetlana Merenkova','Paper at the third Sviatohirsk readings, 24 December 2021. A guide to the manuscript, '+archive+'. For the number of leaves and the pencilled note on the title page see the opening paragraph and notes 1–2.','https://svlavra.church.ua/ru/istoriya/publikacii/materialy-konferencij/arximandrit-toviya-cynbalov-vospominaniya-moego-proshedshego/'),
    ioPatRecord:source('Книжкові джерела української біографістики у фондах Національної бібліотеки України імені В. І. Вернадського','Vernadsky National Library of Ukraine, Institute of Biographical Research','Kyiv, 2019, bibliography of 2004–10, p. 158, no. 658. Holdings for all three volumes of '+register+' with annotations. The link gives the library record. Ask about availability.','https://irbis-nbuv.gov.ua/E_LIB/PDF/er-0003966.pdf','Borrow','Ukrainian'),
    ioLocalBiblio:source('Православна перлина Донбасу · Свято-Успенська Святогірська Лавра','Т. М. Дрьомова and О. Г. Шостачук, compilers','Donetsk regional research library, 2004. The note on p. 4 identifies starred references as works absent from the collection and not checked in person. Entries 437–438, p. 57, concern Ioannikios.','https://library.donetsk.ua/ebd/texts/ob_slav.pdf','Free','Ukrainian')
  },
  books:{
    'sviatohirsk-tobias':{title:'Memories of my past · Воспоминания моего прошедшего',subtitleLang:'ru',by:'Archimandrite Tobias (Tsynbalov)',genre:'Testimony',scope:'Part I online · leaves 1–36 of a manuscript of 139 leaves',art:'ioRiver',
      note:'An hour before an early Liturgy with no bells Tobias used to go to the cell of a recluse. In his memoir the man who attended the recluse gets much less space. The disproportion matters. This is the testimony of a fellow monk with a life quite as interesting to him as either of theirs. Read the two portraits, numbered 14 and 15 in the notes, then go back to the preface to see why he kept a record at all.',
      editions:[
        ['ioTobias','Choose this for the sound of a monk remembering the community. In Russian, with headings, photographs and notes. The preface bears the date 22 April 1915. The first endnote identifies the span of the published text. No claim to have read the rest of the manuscript.'],
        ['ioMemoIntro','Merenkova introduces the author and the archive. Read the pencil inscription on the title page at second hand here, then notice whom he had in mind as readers.']
      ]},
    'sviatohirsk-herman':{title:'The superior of the Holy Mountains · '+herman,subtitleLang:'ru',by:author,genre:'Life',scope:'A serial Life of Archimandrite Herman · selections from 1893',art:'ioRiver',
      note:'What if you had lost the one person who could advise you, and your new confessor had very little experience? Kovalevsky tells two stories of this bereavement. Read this one in the company of the young man who inherited a wooden cross. In later years Herman would come to the younger man for confession himself.',
      editions:[
        ['ioHerman','Start with the signed instalment of the Life in Russian or the short passage in English here. Look for the year 1850 on p. 192 and the sentence which runs over the page.','page=224'],
        ['ioIndex','For other instalments look under the author’s name and архимандрита Германа. The article runs across several volumes, arranged by year.']
      ]},
    'sviatohirsk-john':{title:'The recluse John of the Holy Mountains · '+john,subtitleLang:'ru',by:author,genre:'Life',scope:'A biographical sketch in two instalments · 1874',art:'ioRiver',
      note:'Start with the gift of wax candles. A bishop comes to the priest for confession. The very next page will see the solitary leave his cave and go and stay with the men who looked after him. The elder whom young Timon waited on had borne the very name Timon later received. Read the footnote on the first page too. Among the sources for this remarkably intimate portrait of a solitary are men who looked after him. We cannot assign a particular detail to one of them.',
      editions:[
        ['ioJohnA','My choice for the note on the sources and the order in which the stories were first printed here. The title comes at the top of p. 310. The name changes at the foot of p. 400. The exceptionally harsh rule described earlier on that page belongs to one man in seclusion, under supervision. Please leave the numbers there.','page=350'],
        ['ioJohnB','The monastery offers another account in searchable Russian. Compare the paragraph just before his tonsure in 1852. It too speaks of older monks who chose him as their confessor.',webText('Отец Арсений и некоторые из старшей братии')],
        ['ioJohnC','Use the encyclopedia entry for the publishing history of the longer Life and the years when John was a priest. See Ист. immediately before the section on images.']
      ]},
    'sviatohirsk-paterikon':{title:'The fathers of the Holy Mountains · Святогорский патерик. Т. 1. Жизнеописания подвижников Святогорской пустыни XVII — XX веков',subtitleLang:'ru',by:house,genre:'Life',scope:'Volume I of three · 445 pages and one unnumbered page · illustrated',art:'ioRiver',
      note:'For a sustained Life in Russian, ask for the first volume of the monastery’s collection, a paterikon or book of the fathers. The editors of Tobias’s memoir point to pages 281–334 for Ioannikios. Try the last days beside the final paragraph of the short Life here. Is the story told from inside the sick room or from the place where somebody hears the news? I can identify the volume and the reference. I have not seen these pages.',
      editions:[['ioPatRecord','Donetsk, Holy Dormition Lavra, 2008. Ask for В350771/Т. 1 at the Vernadsky Library. ISBN 978-966-8832-11-6 for this volume, checked against the Book Chamber of Ukraine, 2008, issue 20, entry 13904. The second volume is about John the Recluse.','page=158']]
    }
  },
  extras:{
    'io-tuesday':{person,title:'An hour before the Liturgy',reading:{source:'ioTobias',span:'Старцы, братия и чин монастыря · portraits at notes 14 and 15',anchor:'_ednref14',minutes:3,
      cue:'Read in Russian from John the Recluse, at note 14 in the text, through Ioannikios. Stop before Dorotheos the blacksmith. Then try the two notes at the end. A small number in the text will take you down to its note.',
      references:[['ioTobias','Note 14 · John, once called Ioannikios','_edn14'],['ioTobias','Note 15 · Ioannikios, once called Timon','_edn15'],['ioJohnA','The bishop’s visit · p. 401','page=449']]},
      note:'An hour before the service Tobias reads aloud for a man other people come to consult. He can bring his own puzzles out into the open at the end. Why might it be a relief to be told exactly how far this particular man’s authority extends? Compare [the report of a visitor with candles](#/read/io-candles).'},
    'io-goodbye':{person,title:'A different kind of notebook',reading:{source:'ioTobias',span:'Preface and the first paragraph of Выезд с родины и поступление в Святые Горы',minutes:5,
      cue:'Begin at Предисловие and stop at the signature, 22 April 1915. Then go to the paragraph about the Christmas farewell meal, ending with the promise to remember the guests for life. Both passages are in Russian.',
      second:{source:'ioTobias',span:'The departure from home',anchor:webText('Дождавшись праздника Рождества Христова'),cue:'Stop before the family sets off with the horse and the trunk.'}},
      note:'Every morning he means to make a beginning. In the evening he finds he is worse than he was yesterday. Now listen for the request the guests make as he leaves home. Can you think of a way to answer it which would take him quite out of the business of measuring himself? In English try [a plea to remember three people](#/read/io-nikita).'},
    'io-pencil':{person,title:'Three hundred copies',reading:{source:'ioMemoIntro',span:'Вступительное слово · opening paragraph and notes 1–2',minutes:3,
      cue:'After the short epigraph, take the long paragraph on the archive as far as the intended publication in instalments. Follow notes 1 and 2 to see which leaf carries the inscription. In Russian.',
      references:[['ioTobias','First note · extent of the instalment on the monastery site','_edn1']]},
      note:'Would an elderly monk really want the people of his home district to know those things about him? The pencilled note is in someone else’s hand. See what Tobias himself says about his reasons for writing in [the preface](#/read/io-goodbye).'},
    'io-grief':{person,title:'Who could take his place?',reading:{source:'ioHerman',span:'1893 I · pp. 192–193',anchor:'page=224',minutes:2,local:['sviatohirsk',4,4],
      cue:'The last paragraph of p. 192 ends on the first line of p. 193. Two men are weeping for the same teacher. One will have to become a teacher to the other.',
      references:[['ioSonA','Timon and the wooden cross · p. 467','page=467'],['ioSonB','The superior’s choice · p. 48','page=48']]},
      note:'The man who will succeed to the office is only a few words away. Where does the grieving man expect to find judgement he can trust? Compare [the other account of the same death](#/read/io-attendant) and then [the soldier at the edge of the wood](#/read/holy-mountains-7). For the soldier it was precisely this new confessor who could be trusted.'},
    'io-candles':{person,title:'What the bishop brought',reading:{source:'ioJohnA',span:'Second instalment · pp. 400–401',anchor:'page=448',minutes:3,local:['sviatohirsk',2,2],
      cue:'From John’s monthly communion and the Tuesday Liturgy to the visitors who chose him as confessor. The man here is the elder whom Timon served. The account includes extreme cold and a coffin. His companions will eventually bring him some relief.',
      references:[['ioJohnA','A confessor for the pilgrims · p. 331','page=371'],['ioTobias','Tobias’s recollection · at note 14','_ednref14']]},
      note:'Keep the three intervals distinct. There is a weekly service. The solitary is said to receive communion once a month at first, then more often. Much later the memoir describes how often one particular deacon was able to be there. Continue to [the gift of a little stove](#/read/io-stove).'},
    'io-stove':{person,title:'A little stove',reading:{source:'ioJohnA',span:'Second instalment · pp. 401–402',anchor:'page=449',minutes:3,local:['sviatohirsk',3,3],
      cue:'From the mention of Tatiana Borisovna to the annual stay at the foot of the cliff. Hear what the brothers say for and against the solitary life. Here is what happens when he can no longer bear the cold.'},
      note:'What kind of failure would it be for a man in a cave to be unable to say his prayers for cold? The writer is quite capable of describing two different improvements. Someone makes his cell warmer. Someone makes his way of life less severe. Who takes the initiative the second time?'},
    'io-dream':{person,title:'Twelve years later',reading:{source:'ioJohnA',span:'First instalment · p. 331',anchor:'page=371',minutes:2,local:['sviatohirsk',1,1],
      cue:'Read to the signature at the close of the first instalment. At this stage John the Recluse is still called Ioannikios. He is a different man from the future confessor who waited on him.'},
      note:'Of the reasons there might be for making this monk a priest, which would the superior have been in a position to put in a petition? What can be said, with the writer’s confidence, only when the petition has been granted?'},
    'io-witnesses':{person,title:'At the foot of the page',reading:{source:'ioJohnA',span:'First instalment · p. 310, note to the title',anchor:'page=350',minutes:2,local:['sviatohirsk',0,0],
      cue:'Read the whole footnote at the opening of John’s Life. Separate what John could have told someone from what only the men who came to his deathbed could have related.'},
      note:'Someone wrote down bits of John’s conversation. Others had served him or prayed with him. How much can be known of solitude by keeping company with a man? See what it cost [the man who served him](#/read/io-attendant) to be without his own elder.'}
  }
} satisfies Batch
