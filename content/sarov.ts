import {s,oca,webText,type Batch} from './batch.ts'
import type {Art} from './model.ts'

const name='Seraphim of Sarov'
const conv='St. Seraphim of Sarov’s Conversation with Nicholas Motovilov'
const witness='Attributed to N. A. Motovilov'
const step='Valentin Stepashkin'
const comp='Seraphim Chichagov, compiler'
const chron='Chronicles of Seraphim-Diveyevo Monastery'
const house='Holy Trinity Seraphim-Diveyevo Monastery'
const rus='Летопись Серафимо-Дивеевского монастыря'
const date='2026-12-26'
const plate=(n:number,title:string,alt:string):Art=>({
  file:`dive${n}.jpg`,size:({17:[684,906],74:[608,826],495:[594,802],571:[1002,666]} as Record<number,[number,number]>)[n]!,
  title,alt,maker:'Uncredited plate in Chichagov’s chronicle',date:'Published 1896',
  collection:`Russian edition · scan image ${n} · via Wikimedia Commons`,licence:'Public domain',checked:date,url:'https://commons.wikimedia.org/wiki/File:%D0%9B%D0%B5%D1%82%D0%BE%D0%BF%D0%B8%D1%81%D1%8C_%D0%A1%D0%B5%D1%80%D0%B0%D1%84%D0%B8%D0%BC%D0%BE-%D0%94%D0%B8%D0%B2%D0%B5%D0%B5%D0%B2%D1%81%D0%BA%D0%B0%D0%B3%D0%BE_%D0%BC%D0%BE%D0%BD%D0%B0%D1%81%D1%82%D1%8B%D1%80%D1%8F._%D0%A1%D1%89%D0%BC%D1%87._%D0%A1%D0%B5%D1%80%D0%B0%D1%84%D0%B8%D0%BC_%D0%A7%D0%B8%D1%87%D0%B0%D0%B3%D0%BE%D0%B2_%281896%29.pdf'
})
export default {
  sources:{
    serO:s('Repose of Venerable Seraphim, Wonderworker of Sarov',oca,'Life for 2 January. Includes the encounter with Motovilov in its traditional form.','https://www.oca.org/saints/lives/2026/01/02/100008-repose-of-venerable-seraphim-wonderworker-of-sarov'),
    serSch:s('Venerable Seraphim of Sarov',house,'The English Life on the site of the women’s monastery. It retains the birth year 1759.','https://diveevo-monastyr.ru/en/saints/prepodobnyj-serafim-sarovskij/'),
    serMot:s(conv,witness,'Orthodox Christian Information Center. English text from New Sarov Press. Translator uncredited here. Includes an introduction and notes.','https://www.orthodoxinfo.com/praxis/wonderful'),
    serInt:s('Жизнь и чудеса Серафима Саровского','Tikhon Sysoev interviews '+step,'Foma, 1 August 2019. See the question on Motovilov and the later section on the date of birth.','https://foma.ru/zhizn-i-chudesa-serafima-sarovskogo-chto-zdes-pravda-a-v-chem-est-somneniya.html','Free','Russian'),
    serZ:s('Saint Seraphim of Sarov','Valentine Zander','St Vladimir’s Seminary Press. 150 pp. ISBN 9780913836286.','https://svspress.com/saint-seraphim-of-sarov/','Purchase'),
    serM:s('St. Seraphim of Sarov · A Spiritual Biography','Lazarus Moore','New Sarov Press, 1994. 501 pp. ISBN 9781880364130. Google Books record of an Indiana University copy.','https://books.google.com/books/about/St_Seraphim_of_Sarov.html?id=-g8sAQAAMAAJ','Uncertain'),
    serL:s('Little Russian Philokalia · Vol. 1, St. Seraphim of Sarov',name,'Collection of texts attributed to the elder, including the Conversation. St Vladimir’s bookshop lists 158 pp. ISBN 9780938635307. Use the ISBN for a library request.','https://svspress.com/little-russian-philokalia-volume-1-st-seraphim-of-sarov/','Uncertain'),
    serV:s('Серафим Саровский',step,'Molodaya Gvardiya, Moscow, 2018. Lives of Remarkable People 1686. ISBN 9785235040502. Publisher’s record.','https://gvardiya.ru/books/zhizn-zamechatelnyh-lyudey/serafim-sarovskiy','Uncertain','Russian'),
    diveEn:s(chron,comp,'Tr. Ann Shukman, introduction by Metropolitan Kallistos Ware. Saints Alive Press, 2018. ISBN 9780956731319. Includes the foreword to the 1903 edition.','https://www.saintsalivepress.com/product/bookshop/books/chronicles-of-seraphim-diveyevo-monastery/','Purchase'),
    diveRu:s(rus,comp,'Azbyka Very. Searchable Russian text by chapter, with a list of manuscripts and printed sources.','https://azbyka.ru/otechnik/Serafim_Chichagov/letopis-serafimo-diveevskogo-monastyrja/','Free','Russian'),
    diveScan:s(rus,comp,'L. M. Chichagov on the title page. Issued by the monastery, Moscow, 1896. Wikimedia Commons scan, about 33 MB. See the portraits at file pages 17 and 495.','https://upload.wikimedia.org/wikipedia/commons/8/89/%D0%9B%D0%B5%D1%82%D0%BE%D0%BF%D0%B8%D1%81%D1%8C_%D0%A1%D0%B5%D1%80%D0%B0%D1%84%D0%B8%D0%BC%D0%BE-%D0%94%D0%B8%D0%B2%D0%B5%D0%B5%D0%B2%D1%81%D0%BA%D0%B0%D0%B3%D0%BE_%D0%BC%D0%BE%D0%BD%D0%B0%D1%81%D1%82%D1%8B%D1%80%D1%8F._%D0%A1%D1%89%D0%BC%D1%87._%D0%A1%D0%B5%D1%80%D0%B0%D1%84%D0%B8%D0%BC_%D0%A7%D0%B8%D1%87%D0%B0%D0%B3%D0%BE%D0%B2_%281896%29.pdf','Free','Russian'),
    diveFeast:s('Synaxis of the Saints of Diveyevo',oca,'14 June. Identifies Alexandra, Elena and Martha by family name.','https://www.oca.org/saints/lives/2026/06/14/100177-synaxis-of-the-saints-of-diveyevo')
  },
  art:{
    serPortrait:{file:'serArt2.jpg',size:[333,450],title:'Seraphim of Sarov',maker:'Artist unknown',date:'19th century',collection:'Wikimedia Commons · portrait, precise provenance uncertain',licence:'Public domain',url:'https://commons.wikimedia.org/wiki/File:Seraphim_of_Sarov_%28portrait%29.jpg',checked:date,alt:'The face of a bearded man high up in a dark field. Far below it the two hands almost meet.'},
    melgunova:plate(17,'Agatha Melgunova, in religion Alexandra','A woman in a dark head covering and a fur collar, with a string of prayer beads.'),
    rock:plate(74,'Seraphim at prayer','In a clearing in the woods a man in white kneels on a rock with both hands raised.'),
    motovilov:plate(495,'Nikolai Alexandrovich Motovilov','An oval portrait of a bearded man wearing decorations on his chest.'),
    sisters:plate(571,'Archpriest Vasily Sadovsky with women of the community','Dark veils frame a line of small faces, with a priest in a tall hat near the middle.')
  },
  books:{
    'diveyevo':{title:chron,by:comp,genre:'Testimony',scope:'A monastic chronicle with several Lives and a catalogue of its sources',art:'sisters',
      note:'Two men named Seraphim. The first lived at Sarov. Decades after his death the second, Chichagov, put the papers and memories of the community into order. Look up the notebooks at the front and then listen for a woman whose story you can recognise. When does she get to take over the telling?',
      editions:[['diveEn','Choose Shukman in English for the whole book and its chronology. I have checked the publisher’s description. Use the chapter numbers to find the women in the Russian text.'],['diveRu','Start at the list of sources before Chapter I. Then try II for Alexandra, VII for the Manturovs, XI for Martha, XII and XVII for Elena.'],['diveScan','The 1896 printing used for the new English selections. The first portrait is Alexandra’s. Numbering changes after unnumbered plates. Use the links in the readings.','page=17'],
        ['dvCL','A short sample from the monastery’s 2015 edition. Compare its description of the text on the first page and the opening of the first chapter on p. 18.','page=1']],
      partSources:['dive1','dive2','dive3','dive11','dive12','dive17']},
    'ser-conversation':{title:conv,by:witness,genre:'Testimony',scope:'A spiritual dialogue published in 1903 · the historical status of the exchange is disputed',art:'motovilov',
      note:'An old question follows a man into the forest. If all the advice he received in childhood about prayer and good works was sound, why does it leave him still asking what he is alive for? Watch the images of money and light cross one another.',
      editions:[['serMot','Begin with the short preface which vouches for the text. Continue from the Thursday in the snow to the ending and notes.'],['serL','For a printed text among other Russian teachings. Try an interlibrary request.'],['serInt','A historian’s substantial objection to the preface’s claim to exactness.']]},
    'ser-zander':{title:'Saint Seraphim of Sarov',by:'Valentine Zander',genre:'Life',scope:'Short book-length Life',art:'serPortrait',
      note:'Zander brings memories of her own pilgrimages to Sarov before 1917 to the accounts left by earlier visitors and the nuns. Keep the two periods in view. What did the people who came afterwards expect to find there?',
      editions:[['serZ','My first choice for a continuous Life in English. See the publisher’s account of her sources.']]},
    'ser-moore':{title:'St. Seraphim of Sarov · A Spiritual Biography',by:'Lazarus Moore',genre:'Life',scope:'A long devotional biography in English',art:'rock',
      note:'Give the opening time. The few pages on his mother and the road to the monastery precede a great deal of testimony about the elder. What would a person formed in that house already know about giving money away?',
      editions:[['serM','Use the 1994 ISBN to locate a copy. The catalogue shows Under his Mother’s Roof at p. 19 and On the Way to Sarov at p. 31.']]},
    'ser-step':{title:'Серафим Саровский',by:step,genre:'Life',scope:'Historical biography in Russian',
      note:'Read this beside the ecclesiastical Lives. In the interview below the Sarov historian distinguishes the evidence that a person prayed on a stone from the claim to know precisely how many nights he spent there.',
      editions:[['serV','Full bibliographical record of the 2018 biography.'],['serInt','Start with this free interview, especially the consecutive questions on the stone and on Motovilov.']]}
  },
  extras:{
    'sarov-trade':{person:'seraphim',title:'A business in Kursk',note:'What makes a good trade? Before settling for the example of the bank, read on to the candle. The two kinds of wealth obey different laws.',
      reading:{source:'serMot',span:'Conversation · from other good deeds to the woman at the well',minutes:5,anchor:webText('but what about other good deeds'),cue:'Begin with the objection that the elder has spoken only of prayer. Read through the passage on the family business and the lighting of other candles. Stop at the reference to John 4.13–14.'}},
    'sarov-light':{person:'seraphim',title:'I want to understand',note:'A report in the first person, long after the event it describes. Attend to the other pair of eyes. Which face does the speaker say has changed?',
      reading:{source:'serMot',span:'Conversation · five paragraphs from the touch on the shoulders',minutes:3,anchor:webText('Then Father Seraphim took me'),cue:'Begin with the elder’s hands on his visitor’s shoulders. Read to the end of the paragraph on the falling snow, just before the question about how he feels.'}}
  },
  people:[
    {id:'seraphim',name,aliases:['Prokhor Moshnin','Prochorus','Serafim Sarovsky','Séraphim de Sarov','Серафим Саровский'],dates:'1754–1833 · birth year disputed',century:19,place:'Kursk, Sarov and Diveyevo, Russia',region:'Eastern Europe',setting:'Eastern Orthodox',states:['Monk','Priest','Hermit','Spiritual guide'],themes:['Silence','Prayer','Theosis','Holy Spirit','Illness','Discernment','Spiritual friendship','Visions','Eucharist','Obedience'],art:'serPortrait',extended:true,
      recognition:[['Eastern Orthodox','serO','Orthodox Church in America · 2 January']],
      title:'The shorter walk',
      scene:'The older monks at Sarov give Seraphim a choice. He can walk in from his hermitage for the Sunday services, or he can move back into the monastery. Since a brutal beating he has walked bent over. In the spring of 1810 he moves back.',
      question:'When he opens his door, what remains of the silence he went to the forest to find?',
      reading:{source:'serO',span:'The return to Sarov · four paragraphs',minutes:3,anchor:webText('The new Superior of the monastery'),cue:'Start with the new superior, Father Niphon. Read through the child’s remark about the old man. Stop before the knapsack of stones.'},
      sections:[
        ['What the others bring','Prokhor had learnt something about the work of a church in Kursk. His father, a merchant, had started building one. His mother continued it after his father died. At Sarov, where he arrived in 1778, the elder Joseph taught him through such tasks as baking the bread for the Liturgy. Eight years as a novice, then the name Seraphim, then service at the altar and eventually priesthood. His life alone in the forest came quite late.',
          'He sang the Church’s hymns as he worked there. Even in the period of silence after the attack, one brother came with food. Back in his cell at Sarov he received Communion. The Life says he opened the door to his brothers after five years, still without speaking. A further opening to pilgrims it ascribes to a command of the Mother of God in 1825. He could still go to pray in the forest. This time his hut was closer.'],
        ['Two faces','His visitors included Nikolai Motovilov. In a conversation set in November 1831, Nikolai asks how anyone can tell whether the Holy Spirit is present. The practices everyone recommends, fasting, prayer and almsgiving, leave him with this problem. One can know to the penny what one has given.',
          'Here the son of a merchant proposes a kind of trade in which one acquires the Spirit. It sounds frighteningly like buying God until the image changes to one candle lighting others. And when the visitor sees the elder’s face blaze, he is told that his own has changed too. To recognise the life of God in another would, on this account, already be to share in that life. Even here the elder insists that such a sight cannot be had to order.'],
        ['The distance to the page','The Conversation appeared only in 1903. The Church Life tells of Sergei Nilus finding the manuscript. The preface of the English text guarantees the very words. The historian Valentin Stepashkin doubts the document can even establish that the exchange took place as related. He deliberately leaves the theological judgement open.',
          'For another way of testing the teaching, return to the silent years. How could anyone have seen the peace of God in that withdrawn man without someone else walking the path with food? Look next at the women at Diveyevo. They were among the people who sought his counsel and had to decide what it meant to live by it.']
      ],
      response:'If a conversation comes to mind, remember the practical arrangements that made it possible. Was there someone else in the house whose work neither of you noticed?',
      evidence:[['serO','The childhood, Joseph’s guidance, priesthood, forest and attack. Further down, the Diveyevo community and the traditional account of the manuscript.'],['serSch','The monastery gives 1759. The date here follows the OCA and Stepashkin.'],['serInt','Stepashkin on the birth year, the number of days on the stone and, separately, the historical weight of the Conversation.'],['serMot','Read the opening claim to accuracy alongside the passages on gain, grace and the changed faces.']],
      books:['ser-zander','ser-conversation','diveyevo','ser-moore','ser-step'],deeper:['ser-conversation','Begin with what the son of a merchant says about profit. Read the whole encounter and ask whether the question about recognising the Spirit has been answered.','sarov-trade'],next:['martha','A young woman comes to the elder with her older sister. Years later it is the sister who needs him to tell her what has happened.']}
  ]
} satisfies Batch
