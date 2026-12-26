import {s,oca,webText,type Batch} from './batch.ts'
const name='Theophan the Recluse'
const title='The Spiritual Life and How to Be Attuned to It'
const main='attuned'
const ru='Что есть духовная жизнь и как на нее настроиться'
const art='The Art of Prayer · An Orthodox Anthology'
const letters='Orthodox Life 32.4, July–August 1982, pp. 21–30. Fr Stefan Pavlenko, tr. Selections reprinted by the Orthodox Christian Information Center. Letter numbers are important. Several are given only in part.'
const th31=webText('Wandering Thoughts during Prayer')
const th49=webText('Worldly Cares (from Letter 49)')
const th40=webText('Spiritual Coldness')
const warmth=webText('The question now arises whether this warmth is spiritual')
const rus=(chapter:string,url:string)=>s(ru+' · '+chapter,name,'Russian text, Azbyka. The numbers here correspond to the letters, with headings explaining the subjects.',url,'Free','Russian')
export default {
  sources:{
    thO:s('Saint Theophan the Recluse, Bishop of Tambov',oca,'Life for 10 January. Read to the final paragraphs for particulars of his work and the role of the cell attendant.','https://www.oca.org/saints/lives/2026/01/10/100147-saint-theophan-the-recluse-bishop-of-tambov'),
    thHistory:s('Russia · Spiritual Renewal',oca,'The Orthodox Faith, vol. III, Church History, nineteenth century. See the paragraphs on Ignaty and Theophan for the circumstances of the letters and the Russian Philokalia.','https://www.oca.org/orthodoxy/the-orthodox-faith/church-history/nineteenth-century/russia-spiritual-renewal'),
    thPrayer:s('On Prayer · from the letters',name,letters,'https://www.orthodoxinfo.com/praxis/theoph_prayer'),
    thLetters:s(title,name,'St Paisius Orthodox Monastery, 320 pp. ISBN 9780972995610. Illustrated edition listed by St Vladimir’s Seminary Press bookstore.','https://svspress.com/the-spiritual-life-and-how-to-be-attuned-to-it-new-edition/','Purchase'),
    thStock:s(title,name,'HVC Bookstore listing of the St Paisius edition, with format and ISBN.','https://hvcbookstore.com/The-Spiritual-Life-and-How-to-be-Attuned-to-It','Purchase'),
    thRus1:rus('1','https://azbyka.ru/otechnik/Feofan_Zatvornik/chto-est-dukhovnaja-zhizn-i-kak-na-nee-nastroitsja/1'), thRus2:rus('2','https://azbyka.ru/otechnik/Feofan_Zatvornik/chto-est-dukhovnaja-zhizn-i-kak-na-nee-nastroitsja/2'), thRus31:rus('31','https://azbyka.ru/otechnik/Feofan_Zatvornik/chto-est-dukhovnaja-zhizn-i-kak-na-nee-nastroitsja/31'), thRus40:rus('40','https://azbyka.ru/otechnik/Feofan_Zatvornik/chto-est-dukhovnaja-zhizn-i-kak-na-nee-nastroitsja/40'), thRus49:rus('49','https://azbyka.ru/otechnik/Feofan_Zatvornik/chto-est-dukhovnaja-zhizn-i-kak-na-nee-nastroitsja/49'),
    thArtBook:s(art,'Igumen Chariton of Valamo, comp.','Kadloubovsky and Palmer, tr. Edited and introduced by Kallistos Ware. Ancient Faith Store, no. 009962. 288 pp.','https://store.ancientfaith.com/the-art-of-prayer/','Purchase'),
    thJesus:s('The Jesus Prayer · from The Art of Prayer',name,'Extracts reproduced at OrthodoxPrayer.org. Source given there as the Faber and Faber edition of 1966, pp. 92–101. The presentation joins some headings to the following paragraph.','https://www.orthodoxprayer.org/Articles_files/Theophan-Jesus%20Prayer.html')
  },
  art:{
    thArt:{file:'thArt.jpg',size:[741,998],title:'Theophan the Recluse',maker:'P. F. Borel',date:'1860',collection:'Wikimedia Commons · lithograph',licence:'Public domain',url:'https://commons.wikimedia.org/wiki/File:Theophan_the_Recluse.jpg',checked:'2026-12-26',alt:'In a softly shaded lithograph the bishop rests his forearm on a ledge. A large medallion hangs from his neck.'}
  },
  books:{
    [main]:{title,by:name,genre:'Own words',art:'thArt',scope:'Letters to a young woman living in the world',
      note:'For the whole book try the illustrated monastery edition. Begin before the lessons proper. At the start of the correspondence we hear the bishop wondering why the young woman has not written. Read his response to her explanation before going on to his advice about what to read each morning.',
      editions:[['thPrayer','For an immediate beginning in English, take the passages from 31, 40 and 49. Notice that the first of them begins well into his reply.',th31],['thLetters','Recommended edition for sustained reading in English. The listing does not identify the translator.'],['thStock','For the imprint and another way to obtain this edition.'],['thRus1','Begin here for the original. Follow the next chapter link for the grandmother.'],['thRus31','The full letter includes the notebook and the prescription for studying prayers outside the time of prayer.'],['thRus40','The fear of falling away and possible explanations for growing cold.'],['thRus49','Notice the visitor and the daily work.']]},
    'art-prayer':{title:art,by:'Igumen Chariton of Valamo, comp.',genre:'Own words',scope:'Praying in the heart · a collection from several writers',
      note:'For Theophan’s voice in this anthology turn first to the selections on the Jesus Prayer. His counsel is for people with a spiritual guide. He goes to some pains to distinguish sensations in the body from the gift of God. Read for what he means by standing in the presence of another.',
      editions:[['thJesus','Read the passage on the difference between warmth and grace, then the later paragraph on help from someone experienced.',warmth],['thArtBook','For the larger collection and Ware’s introduction. Check the heading rather than assuming identical pagination.']]}
  },
  extras:{
    'vysha-cold':{person:'theophan',title:'When fervour goes',note:'He is quite sure that warmth will come back soon. That assurance might have comforted the woman who received it. Can it explain the much longer experience of Thérèse of Lisieux? Notice how many causes of coldness he can imagine before he speaks of the will.',
      reading:{source:'thPrayer',span:'Letter 40 · Spiritual Coldness',minutes:2,anchor:th40,cue:'Read all three paragraphs, stopping before the extract from 42. This is particular counsel, including its encouragement to press on. Illness and exhaustion can require rest and care.'}},
    'vysha-door':{person:'theophan',title:'The person at the door',note:'In one example someone arrives at the house. In the next the correspondent has to leave it. What has become of the fear that the moment she steps into the street she will have left the presence of God?',
      reading:{source:'thPrayer',span:'Letter 49 · Worldly Cares',minutes:4,anchor:th49,cue:'Begin at the first of the two misconceptions. End before the heading from Letter 51. Keep the final test of the duties themselves in view.'}},
    'vysha-warmth':{person:'theophan',title:'The danger of a gratifying sensation',note:'Notice how close together the words warmth, attention and grace come. Theophan thinks it possible to want the warmth so much that one forgets the God one came to meet. Would its absence tell us anything certain about God?',
      reading:{source:'thJesus',span:'The Jesus Prayer · the question of warmth',minutes:3,anchor:warmth,cue:'From the question whether this warmth is spiritual through the paragraph about an outsider. Stop at the next heading about unceasing prayer. These observations on sensations are no guide to inducing them.'}}
  },
  people:[
    {id:'theophan',name,aliases:['George Govorov','Georgy Vasilyevich Govorov','Theophan of Vysha','Feofan Zatvornik','Феофан Затворник'],dates:'1815–1894',place:'Tambov, Vladimir and Vysha, Russia',region:'Russia',century:19,setting:'Eastern Orthodox',states:['Bishop','Monk','Hermit','Teacher','Writer','Translator'],themes:['Prayer','The Jesus Prayer','Spiritual reading','Distraction','Work','Spiritual dryness','Illness','Discernment','Silence','Watchfulness','Hospitality','Gratitude'],extended:true,art:'thArt',
      recognition:[['Eastern Orthodox','thO',oca+' · 10 January']],
      title:'Why hasn’t she written?',
      scene:'They had arranged to discuss the spiritual life by letter. She was going to Moscow. He expected to hear how she was getting on. By the opening of the first letter in the book the bishop is wondering if she is ill or has changed her mind. By the second he has the explanation. Her grandmother had been unwell.',
      question:'When he tells her what to do with a wandering thought, how long does he spend on the question of fault?',
      reading:{source:'thPrayer',span:'Letter 31 · Wandering Thoughts during Prayer',minutes:3,anchor:th31,cue:'Read the four paragraphs under this heading. Stop before Spiritual Coldness. Notice what she may do with the prayer book and the condition he attaches.'},
      sections:[
        ['Another teacher in the house','Theophan’s reaction to the news about the grandmother is to recommend her as a teacher. Listen carefully. She may let slip in ordinary talk something it would take a great deal of searching to find in a book.',
          'He knew his way around books. A priest’s son, George Govorov became a monk at the theological academy in Kyiv. Teaching, the Russian mission in Jerusalem, the embassy church in Constantinople and the government of two dioceses preceded his retirement. In Tambov he founded a school for girls. Later he brought a great body of Greek teaching about prayer, the Philokalia, to readers of Russian.'],
        ['His small church','In 1866 he obtained leave to go to Vysha. Only six years later did he withdraw from the monastery’s public worship. The Life says he broke off contact with almost everyone. It goes on to describe visitors on business, a considerable daily post and the knock on the wall by which, after serving the Liturgy in his own chapel, he asked for tea.',
          'The cell attendant prepared the chapel the evening before. That is a very particular way to be alone. In Letter 49 Theophan questions the assumption that the young woman too must leave society to pray. Her obligations to a visitor could actually bring her close to God. Read this beside his assumptions about a daughter’s duties. Who gets to name those obligations?'],
        ['What belongs to the will','In the paragraphs just before our English extract he suggests she keep a notebook. What has Christ said in the Gospel? In what circumstances could she do it? The last movement of the exercise is a request for help.',
          'Then comes the problem that even while asking for help she will lose the thread. He distinguishes the involuntary departure of a thought from the decision to go along with it. Much depends on the instant of noticing. It can be the beginning of a long internal prosecution or the moment she addresses God again. Look how far he is willing to go to help her speak. Even the book can be laid aside, if she can pray without it.']
      ],
      response:'Try the grandmother’s lesson. Remember a sentence you have learnt from someone whose teaching has never appeared in print.',
      evidence:[['thRus1','The opening of the exchange. We have his account of what she wrote.'],['thRus2','First two paragraphs. He considers a penance for the delay and settles on thanking her for writing.'],['thO','Service in the two sees, the stages of retirement, the pension, the small chapel and the post.'],['thHistory','On the Philokalia and the series of letters.'],['thRus31','See the paragraph with тетрадь for the notebook.'],['thPrayer','Compare the excerpts from letters 31 and 49.'],['thRus49','The work of the household and the two directions of travel.']],
      books:[main,'art-prayer'],deeper:[main,'Follow her out of doors with Letter 49. Pay attention to the things he thinks she might mistake for a duty.','vysha-door'],next:['teresa','In a different kind of enclosure Teresa watches the hourglass. What keeps a person in the room when the desire to be there has gone?']}
  ]
} satisfies Batch
