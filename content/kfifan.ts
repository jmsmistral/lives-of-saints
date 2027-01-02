import {s,webText,type Batch} from './batch.ts'
const order='Lebanese Maronite Order'
const mar='Maronite Eparchy of Australia, New Zealand and Oceania'
const marTitle='Our Saints · Inspiring Our Journey of Holiness'
const prayers='St Nimatullah Novena'
const monastery='Monastery of Sts Cyprian and Justina, Kfifan'
const kf='kfifan-novena'
const title='Heiliger Nimatullah Al-Hardini · Der Lehrer des heiligen Charbel'
const author='Albert Habib Assaf'
const german='assaf'
const breviary=webText('Comme responsable et malgré les honneurs de sa charge')
const brother=webText('During the two civil wars')
export default {
  sources:{
    nimOffice:s('Nimatullah Kassab Al-Hardini','Office for the Liturgical Celebrations of the Supreme Pontiff','For the canonisation, 16 May 2004. The brief English version and the longer French one differ on the year of ordination.','https://www.vatican.va/news_services/liturgy/saints/ns_lit_doc_20040516_al-hardini_en.html'),
    nimFr:s('Nimatullah Kassab Al-Hardini · biographie','Holy See','Parallel French text. Particularly valuable on the change to sewing, the teaching of moral theology and his work with liturgical books.','https://www.vatican.va/news_services/liturgy/saints/ns_lit_doc_20040516_al-hardini_fr.html','Free','French'),
    nimNov:s(prayers,monastery,'English translation revised by the Family of Saint Sharbel USA. 12 pages. Read the profession year on p. 2 as 1830, confirmed by both Vatican versions. The printed 1930 puts it long after his death.','https://www.familyofsaintsharbel.org/uploads/1/2/4/2/124289884/novena_to_st._nimatullah.pdf'),
    nimAus:s('St Nimatullah','St Charbel’s, Australia','English Maronite account. Gives Christmas 1833 and also describes the course of the cause.','https://saintcharbel.net.au/st-nimatullah/'),
    nimGer:s(title,author,'Hauteville, Parvis-Verlag, April 2026. 88 pp. and 16 of colour illustrations. ISBN 9782880229436.','https://www.parvis.ch/de/buecher-kleinschriften/heiliger-nimatullah-al-hardini','Purchase','German'),
    nimSample:s(title,author,'Publisher’s extract. Childhood and family in chapter 1, followed by the timeline, p. 83, and contents, p. 85.','https://www.parvis.ch/pdf/extraits_livres/D5417_Auszug.pdf','Preview','German'),
    relMar:s(marTitle,mar,'Golden Jubilee booklet, 2023. Foreword on the relics’ visit to Australia, then short illustrated accounts. The contents are on file page 3.','https://maronite.org.au/wp-content/uploads/2023/08/ReliquaryBooklet_2ndEditionsm.pdf')
  },
  art:{
    nimA:{file:'nimA.jpg',size:[1600,1200],title:'Kfifane, Lebanon',maker:'Evilscaught',date:'23 June 2012',collection:'Panoramio via Wikimedia Commons',licence:'CC BY 3.0 · resized',licenceUrl:'https://creativecommons.org/licenses/by/3.0/',url:'https://commons.wikimedia.org/wiki/File:Kfifane_-_panoramio.jpg',checked:'2026-12-26',alt:'Dark trees frame the view down a green valley at Kfifane. A cross stands in the garden in the foreground.'}
  },
  books:{
    [kf]:{title:prayers,by:monastery,genre:'Prayer',art:'nimA',scope:'Devotional prayers, a Life and a preface · 12 pages',
      note:'A novena is a prayer offered over nine days. Here the authors themselves loosen the expectation about consecutive days. Read the preface on p. 3 before deciding how to use the prayers. The headings are a little portrait gallery of one man. Compare the worker and the administrator on pp. 9 and 11. These are prayers addressed to him, composed after his death.',
      editions:[['nimNov','A whole copy in English. Page 2 gives the Life. A century has slipped in the date for his vows.','page=2'],['nimOffice','An independent short account with the profession date and the differences over gentleness.']]},
    [german]:{title,by:author,genre:'Life',scope:'A Lebanese priest on Charbel’s teacher · 88 pages',
      note:'Choose this if you read German and want a sustained Life. The sample on his family includes his sister’s memory of what he did with the bread he was given for school. See where the author ventures an explanation of his quietness. The contents move from the life to the virtues, then wonders.',
      editions:[['nimSample','Read pp. 9–11 before the chronological table. Look at the entry for 25 December.','page=8'],['nimGer','Whole work in German.']]},
    'australia-jubilee':{title:marTitle,by:mar,genre:'Life',scope:'Five short Lives, Mary in Maronite tradition and a prayer · 40 pages',
      note:'For the English reader, a way to read these lives in relation. Begin with the journey of the relics in the foreword. The same village, the same years of theological study, can look different depending on whose story the Church is telling. Read the two accounts on either side of Rafqa together. Leave time for the Australian schoolteacher at the end.',
      editions:[['relMar','From the foreword on p. 4 to the jubilee prayer on p. 39. The Lives begin on 12, 16, 22, 28 and 34.','page=4']]}
  },
  extras:{
    'kfifan-hours':{person:'nimatullah',title:'How many hours did he spend at prayer?',note:'The official account divides a day in two. Preparation for the Eucharist takes up one half, thanksgiving the other. Where then did he find time for an entire school? Does thanksgiving end when a person goes back to work?',
      reading:{source:'relMar',span:'Saint Nehmetallah · p. 30',minutes:2,anchor:'page=30',cue:'Read the first paragraph in the right column. Then read back to the sewing in the opposite column.',second:{source:'nimFr',span:'The school under the oak',cue:'French. Read from Au terme de ses études through the establishment of a school with free instruction.',anchor:webText('Au terme de ses études philosophiques')}}},
    'kfifan-brother':{person:'nimatullah',title:'An invitation from his brother',note:'For the hermit there are fewer chances to give scandal. That seems to be exactly why Nimatullah stays where he is. What does he think repeated exposure to another person’s judgement will do for him?',
      reading:{source:'nimOffice',span:'Love for the Blessed Sacrament',minutes:2,anchor:brother,cue:'Begin with the two wars and the suggestion of Elisha. Continue into the next section, through the words attributed to Nimatullah about a monk’s first concern.'}},
    'kfifan-admin':{person:'nimatullah',title:'A prayer for people in charge',note:'Observe the unequal standard he employed for himself and his brothers. For the monastic community addressing him in prayer this has become an example. The earlier account of correction in the Vatican profile makes it a question as well.',
      reading:{source:'nimNov',span:'Day 8 · The Administrator',minutes:1,anchor:'page=11',cue:'Read the single page of prayer. Pause where the typesetter has left room for a request.'}},
    'kfifan-hearing':{person:'nimatullah',title:'A cell near enough to hear',note:'The French account says he was still making journeys to teach and to bind books, especially manuscripts for worship. Near death he asked a brother to move him within earshot of the singing. Consider the difference between holding the book and still knowing what the others are doing.',
      reading:{source:'nimFr',span:'The last two paragraphs on his work and illness',minutes:3,anchor:breviary,cue:'In French. Begin at Comme responsable, look for the Syriac breviary, then read into the next paragraph as far as the date of death.'}}
  },
  people:[
    {id:'nimatullah',name:'Nimatullah al-Hardini',aliases:['Nehmetallah Kassab','Nimatullah Kassab Al-Hardini','Youssef Kassab','Neematallah Hardini','Hardini Nehemtallah','نعمة الله الحرديني'],dates:'1808–1858',century:19,region:'Lebanon',place:'Hardin, Qozhaya and Kfifan, Lebanon · Maronite Church',setting:'Catholic',states:['Monk','Priest','Teacher','Bookbinder','Tailor','Artisan'],themes:['Manual labour','Community','The Eucharist','Prayer','Authority','Teaching','Silence','Mercy','Work','Discernment'],art:'nimA',extended:true,
      recognition:[['Catholic','giaCanon',order+' · canonised on 16 May 2004, paragraph 5'],['Catholic','relMar','Venerated in the Maronite Eparchy of Australia · pp. 28–33','page=28']],
      discovery:'The man who taught Charbel also bound books. His monastery prays for the grace to do a job accurately.',
      title:'The breviary he bound himself',
      scene:'When Nimatullah was helping to govern his order, he still went back to Kfifan to work on the books. Some were manuscripts for use in worship. The Vatican’s French account singles out one example of his craft, the Syriac book from which he himself prayed the hours.',
      question:'How far into the details of a piece of work does his community dare to take a prayer?',
      reading:{source:'nimNov',span:'Day 6 · The Working Monk',anchor:'page=9',minutes:2,cue:'Read the prayer on p. 9 from the list of tasks to the final doxology, the words of praise. You can leave the suggested reading from Paul for later.'},
      sections:[
        ['A different assignment','At school in Houb, Youssef learned to read in Syriac and Arabic. At St Anthony’s in Qozhaya he learned to bind books. His years as a student of philosophy and theology after his vows in 1830 were also years of field work and communal prayer. According to the French profile, when he fell ill his superior took him off the land and gave him the monks’ clothes to look after. The bookbinder became a tailor.',
          'Notice how the prayer reaches for the life of Jesus at work in Nazareth. The community that uses it want even their standards of workmanship to be taken up into their life with God. There is also a question the prayer leaves to the story. Whose job is it to see when the work itself needs changing?'],
        ['The trouble with living together','As a priest he taught moral theology. He pressed for further education for his fellow monks. He also had to be told that he was too hard on himself and too easy on them. The pattern that drew a rebuke has been transposed, in the prayer for day eight, into one of the reasons for admiring him.',
          'His brother Elisha had chosen the hermitage. When he offered Nimatullah the same way out of community life, he met a refusal. The occasion for hurting another person was daily. For Nimatullah that made the monastery a place where the quality of one’s prayer was constantly being put to the test.'],
        ['Within earshot','He accepted three terms of office as assistant general and resisted becoming head of the order. Charbel was among his pupils. In December 1858 he was back in Kfifan. As his illness advanced he asked to be carried to a cell close enough to hear the brothers sing the Office.',
          'A breviary contains prayers appointed for particular hours. The brothers he had helped to equip for that daily round could now keep him company without leaving their places. If prayer belongs to the whole Church, how little might one member have to do to remain part of it?']
      ],
      response:'At one familiar task, take the time to do the small part that will make it easier for someone else to use the result.',
      evidence:[['nimFr','His studies, health and the reassignment to clothing. See also the last paragraphs for the breviary and the request to be moved.',webText('Après sa profession monastique')],['nimSample','See pp. 9–11 for the family, Elisha and the languages at school. The brief chronology at the end gives 1835 for ordination, as does the French profile.','page=8'],['nimOffice','The English profile gives 1833. Compare the invitation from Elisha and the report of a rebuke.'],['nimAus','The Australian account at St Charbel’s gives 1833.'],['relMar','The eparchial booklet gives 1835. I have left the year open. Turn to p. 31 for the proceeds of his bookbinding.','page=30'],['nimNov','The Life gives the periods in office. For the correction turned to praise see p. 11.','page=2'],['chaBook','The pupil’s biographer says that Nimatullah stood in for another teacher, p. 10. The accounts differ on when Charbel came to study.','page=6'],['giaCanon','Read paragraph 5 on adoration and how he received his brothers.']],
      books:[kf,'australia-jubilee',german],deeper:[kf,'Go from day six to day eight. Is there a cost to being gentle with everyone but yourself?','kfifan-admin'],next:['charbel','His pupil did leave the monastery for a hermitage. See what remained of community there.']}
  ]
} satisfies Batch
