import {s,oca,webText,sequence,type Batch} from './batch.ts'
const name='Joseph of Damascus'
const writer='Archimandrite Thomas Bitar'
const life='Hieromartyr Joseph the Damascene'
const full='teacher-damascus'
const diocese='Diocese of Wichita and Mid-America, Antiochian Orthodox Christian Archdiocese of North America'
const awad='Ammar Awad'
const bio='Saint Hieromartyr Joseph of Damascus (†1860)'
const study='awad'
const nun='Mother Mariam (Zaka) of Douma'
const prayers='The Holy Hieromartyr Joseph of Damascus and his Companions'
const historian='Eugene Rogan'
const events='The Damascus Events'
const plate={maker:'Dick Osseman',date:'25 September 2010',licence:'CC BY-SA 4.0 · resized',licenceUrl:'https://creativecommons.org/licenses/by-sa/4.0/',checked:'2026-12-26',collection:'Wikimedia Commons'}
const press=webText('وكان يطمح بجعلها كجامعات أثينا وموسكو')
export default {
  sources:{
    josephAntioch:s('St Joseph of Damascus','Greek Orthodox Patriarchate of Antioch and all the East','The short commemoration. See the final paragraph for the Holy Synod. The last part includes an explicit account of violence.','https://antiochpatriarchate.org/en/saints/st-joseph-of-damascus/'),
    josephTro:s('Troparion · Tone 5',oca,'The hymn for 10 July in English. Compare the description of a baptism with the one in the longer service.','https://www.oca.org/saints/troparia/2026/07/10/169050-saint-joseph-and-his-companions-of-damascus'),
    josephOffice:s(prayers,nun,'Akolouthia, the service for the commemoration. Arabic original 1993, English translation 2008. Hosted by the '+diocese+'.','https://www.dowama.org/sites/docs/Akolouthia%20for%20St%20Joseph%20of%20Damascus%20ENGLISH.pdf'),
    josephDioc:s(life,writer,'Michel Najim, tr. Seven pages, hosted by the '+diocese+'. The author and translator are named on p. 7. Some misprints, including a word for roofs on p. 6.','https://www.dowama.org/sites/docs/LRPJoseph.pdf'),
    josephAwad:s(bio,awad,'19th-century Pioneer of the Revival of the Antiochian Church. Analele Ştiinţifice, Iaşi, Teologie Ortodoxă 28.1 (2023), 105–19. DOI 10.47743/ASTO.2023.28.1.7. English, with sources in Arabic.','https://analele-stiintifice-teologie-ortodoxa-iasi.ro/reviste/2023/nr1/Ammar%20AWAD%20-%20Saint%20Hieromartyr%20Joseph%20of%20Damascus%20%28%E2%80%A01860%29.pdf'),
    josephLetters:s('خواطر من رسائله إلى ديمتري شحادة','Bassam Nassif','Reflections on letters to Dimitry Shḥādah. Al-Nashrah 21, nos. 5–6 (2012). Bibliographical lead in Awad’s journal record. For the survival of 27 letters, see Awad p. 106. I could not verify an open edition of the correspondence.','https://anale.asto.uaic.ro/index.php?journal=asto&op=view&page=article&path%5B%5D=40','Uncertain','Arabic'),
    josephArabic:s('القدّيس يوسف الدمشقيّ','Joseph Zeitoun','Al-Nour, no. 4, 2014. See the paragraph on the proposed press after the reference to 1852.','https://alnour1942.org/index.php/issues/2010-2019/2014/693-04-2014/1223-09','Free','Arabic'),
    josephRogan:s(events,historian,'The 1860 Massacre and the Destruction of the Old Ottoman World. Allen Lane, 2024. UK publisher’s sample including the introduction. Printed p. 5 is file page 28.','https://cdn.penguin.co.uk/dam-assets/books/9780241646908/9780241646908-sample.pdf','Preview'),
    josephEvent:s(events,historian,'Allen Lane, 2 May 2024. Publisher’s entry for the ebook, ISBN 9780241646922, with other formats.','https://www.penguin.co.uk/books/457016/the-damascus-events-by-rogan-eugene/9780241646922','Purchase')
  },
  art:{
    damM:{...plate,file:'damM.jpg',size:[1600,1064],url:'https://commons.wikimedia.org/wiki/File:Damascus_Greek_Orthodox_Patriarchate_9799.jpg',title:'The Mariamite Cathedral, Damascus',alt:'A man walks up the centre aisle under chandeliers. An ornate staircase curves round a column to the pulpit.'},
    damM2:{...plate,file:'damM2.jpg',size:[1600,1064],url:'https://commons.wikimedia.org/wiki/File:Damascus_Greek_Orthodox_Patriarchate_9802.jpg',title:'The icon screen of the Mariamite Cathedral',alt:'The carved pale screen, with painted icons between its doors, runs the width of the church.'}
  },
  books:{
    [full]:{title:life,by:writer,genre:'Life',scope:'A Damascene household and the renewal of a Church · 7 pages',art:'damM',
      note:'Start with this complete short Life in English. Its author, an abbot at Douma, wants his reader to see what the martyrs of the Arab Christian world have handed down. Read his account of disagreement with Catholics and Protestants slowly. At several points he supplies the judgement of his own community on a dispute. Other participants might have told it quite differently.',
      editions:[['josephDioc','For the continuous Life use Najim. Watch for the first voice that hesitates over a claim, beginning on p. 1.','page=1'],['josephAwad','For a second English rendering of much of the material turn to pp. 107–15. There are omissions marked in brackets. It is followed by the diary and the synod’s declaration.','page=3']]},
    [study]:{title:bio,by:awad,genre:'Commentary',scope:'The sources, a Life in translation and the view of a visitor · 15 pages',
      note:'Take this article as a whole after Bitar. Compare a family letter, recollections gathered for an early biography and what a Russian visitor thought he had learned in one conversation. Awad gives the history of the first two on p. 106. For the third he prints the passage. Notice how many hands lie between the original and your reading.',
      editions:[['josephAwad','Start with the loss of the library. The 1910 Life by ʿĪsā Iskandar al-Maʿlūf is identified on pp. 106 and 118.','page=2'],['josephLetters','For an Arabic library search, the reference list under Nassif. This is a study of letters, not a collected edition.'],['josephArabic','A separate Arabic essay. Look for the inquiry in Istanbul after the year 1852.',press]]},
    'joseph-service':{title:prayers,by:nun,genre:'Prayer',art:'damM2',scope:'Great Vespers, Matins and the Liturgy · 16 pages',
      note:'For a first reading take just two hymns from the evening office. Begin on p. 3 with the weaver, then turn to p. 5 and the library that burned. Ask how each makes a claim about the Word. Later, at the Synaxarion, the service turns from speaking to these people to telling their story.',
      editions:[['josephOffice','Read from Verse 5 on p. 3 and the first of the Aposticha on p. 5. The Synaxarion begins on p. 11.','page=3'],['josephTro','A short alternative in a different English version. Read it aloud once, listening for the different meanings of baptism.']]},
    'damascus-events':{title:events,by:historian,genre:'Commentary',scope:'A history of the city and the destruction of 1860',
      note:'For anyone troubled by the speed with which the Life passes from the school to the attack on the cathedral. Begin with the whole introduction. Find out what a historian can learn from the dispatches of the American vice-consul, himself a Damascene Christian. For a longer reading continue through the chapters on restoring order and rebuilding the city.',
      editions:[['josephRogan','Start at Found in the Archives. For Mishaqa’s report alone, turn to file page 28. It describes an assault in his own home.','page=24'],['josephEvent','The full book. The contents in the sample put the major account of the assault in chapter 5.']]}
  },
  guides:{
    [full]:[
      ...sequence('josephDioc','I · The price of an education',[
        ['What his brother left','pp. 1–2 · home',5,'Begin with Joseph’s long name. Turn the page and read as far as the end of the paragraph on his wedding night.','If Joseph’s parents had written this part of the story, would the books have been an inheritance or a threat?','page=1'],
        ['The reach of a voice','pp. 2–3 · ordination',4,'Begin with the request by the parish. Read through the epidemic, the verses from Paul and the end of the sentence about a church destroyed by fire at the top of p. 3.','Bitar first gives us the opinions of people who heard him. What kind of authority is at issue by the end of the page?','page=2'],
        ['The salary from Jerusalem','p. 3 · the school',4,'Read from the uncertainty about who founded the school through the account of the small icons at the foot of the page.','Compare his concern for regular pay for his fellow teachers with his answer about pay for himself. Who else has a stake in his reply?','page=3']
      ]),
      ...sequence('josephDioc','II · What to hand on',[
        ['A seal at the end of a book','p. 4 · the scholar',4,'Start at the top. Read past the possible sizes of his library and the description of his editing. Stop before the discussion of the Melkites. A line about the Epistles is repeated.','Which matters more to Joseph, according to this portrait, that his name survive or that his name could be trusted?','page=4'],
        ['Under dispute','pp. 4–5 · a question in writing',4,'Take the passage on relations with Melkite Catholics through the missionary debates on p. 5. Stop after the mention of inquiry and debate.','Where does the narrator’s hope of bringing people over to his side outrun his evidence? Consider the refusal of coercion separately from the hope of conversion.','page=4'],
        ['A very large claim','pp. 5–6 · renewal',3,'Begin where Bitar calls him the greatest man of the renaissance in Antioch. Stop after the three stars of Damascus on p. 6.','Turn back to the bones in Ezekiel 37. What evidence of a return to life does a list of names offer? Which of the names have you heard before?','page=5'],
        ['What he had to tell them','pp. 6–7 · July 1860',3,'Read from the claim about a fitting end to the final Amen and credits. The end of the account describes severe violence.','The men and women at the cathedral are told stories of earlier martyrs. What does that make us, reading this one now?','page=6']
      ])
    ]
  },
  extras:{
    'damascus-salary':{person:'joseph-damascus',title:'An offer of rooms and a salary',note:'Joseph trusts that the One who has called him will meet his needs. The paragraph directly above describes the work of his sons. Are these different explanations of how the family lives?',
      reading:{source:'josephAwad',span:'Characteristics of the man of God · p. 111',minutes:2,anchor:'page=7',cue:'Begin at the heading on the priest’s character. Take the first two paragraphs through the reply to Cyril.'}},
    'damascus-loom':{person:'joseph-damascus',title:'The weaver asks to be clothed',note:'Put a finger beside each change in the meaning of weaving. What can the young man make for himself? What has to be given to him? The final sentence, about one of the three divine Persons becoming human, is a clue.',
      reading:{source:'josephOffice',span:'Great Vespers · verse 5 and hymn',anchor:'page=3',minutes:2,cue:'Find the red number 5 on p. 3. Read the verse and the hymn beneath it up to the next red number, then footnote 1.'}},
    'damascus-school':{person:'joseph-damascus',title:'A school as a kind of martyrdom',note:'The word martyr means a witness. Consider the force of putting the establishment of a place to study theology into this service. What sort of love does the hymn expect a student to have learned?',
      reading:{source:'josephOffice',span:'Aposticha · end of p. 5 to p. 6',anchor:'page=5',minutes:3,cue:'Start at The Aposticha in Tone 8, with the loss of the books. Stop at the little 3 after the sheep on the next page. Read the note on what became of another hymn.'}},
    'damascus-neighbour':{person:'joseph-damascus',title:'A house of refuge',note:'Dr Mishaqa, vice-consul for the United States, is named towards the end of the Life. Now read a report of his own. He takes pains to identify the man who rescued him. What could he know as he wrote that a memoir written over a decade later might obscure?',
      reading:{source:'josephRogan',span:'Introduction · pp. 4–5',anchor:'page=27',minutes:4,cue:'Read from the discovery of three notebooks through the report on the next page. It contains a description of an assault. Stop at the foot of p. 5.'}}
  },
  people:[
    {id:'joseph-damascus',name,aliases:['Joseph the Damascene','Joseph Muhanna al-Haddad','Yūsif al-Dimashqī','Yousef ibn Jirjis Mousa ibn Mouhana al-Haddad','يوسف مهنا الحداد','يوسف الدمشقي'],dates:'1793–1860',century:19,region:'Syria',place:'Damascus, Ottoman Syria · Church of Antioch',setting:'Eastern Orthodox',states:['Weaver','Artisan','Husband','Father','Teacher','Translator','Priest','Martyr'],themes:['Work','Learning','Teaching','Poverty','Family','Providence','Scripture','Intercession','The Eucharist','Persecution','Martyrdom'],art:'damM',extended:true,
      recognition:[['Eastern Orthodox','josephAntioch','Glorified with his companions by the Holy Synod of Antioch in 1993'],['Eastern Orthodox','josephAwad','Decision of 8 October at Balamand · commemoration on 10 July','page=13']],
      discovery:'A silk weaver learns Hebrew from one of his own pupils. Years later a Russian visitor describes the household economy behind a remarkable school.',
      title:'Who paid the teacher?',
      scene:'On 10 November 1843 a Russian churchman recorded a conversation in Damascus. The priest who was forever asking parents to send their children to school taught there himself. Porphyrius was struck by what Joseph earned for his trouble. He also took the time to tell us who kept him.',
      question:'Whose work becomes visible when the visitor tries to account for Joseph’s freedom to teach?',
      reading:{source:'josephAwad',span:'The diary · pp. 116–17',anchor:'page=12',minutes:2,cue:'Begin at the date in November above the indented passage on p. 116. Go over the page to the end of the quotation. Stay for a moment with the unfinished description of tears.'},
      sections:[
        ['What a family could afford','His father had taken Joseph out of school to weave silk. There were books in the house. They had belonged to his brother Musa, whose early death the family feared had something to do with how hard he studied. At fourteen Joseph found he could scarcely understand them. He persisted. A Muslim teacher taught him logic and Arabic until money ran short again. He compared the Psalms in Greek and Arabic by night. He learned Hebrew from a Jewish pupil.',
          'He married Mariam in 1812. Ordained priest, he became a preacher at the cathedral, taught at home and in 1836 brought his pupils into the patriarchal school. One improvement associated with him was regular salaries. Yet the visitor reports that he himself taught without pay. According to the Life, he declined a handsome offer from Jerusalem in the conviction that God would provide for him in Damascus.'],
        ['The hands of his sons','The Life tells us that his sons worked with their hands to support the family. The grace of God and their earnings belong in the same account. A Christian can take the labour of another person as a means through which God cares for him. That recognition ought to make the labour harder to take for granted. We have Joseph’s answer to the patriarch. What did his sons say?',
          'In the epidemic of 1848, he buried the dead and lost a child himself. He went on training a generation of teachers and clergy. In 1853 Porphyrius wanted the Arabic version of a service book given to Joseph for checking against the Greek. What countless people would hear in church depended on a comparison much like the one the boy had once made for himself.'],
        ['The books and the people','In July 1860 the violence against Christians in Mount Lebanon reached Damascus. People crowded into the cathedral. The Church remembers Joseph crossing the roofs with the Eucharist. His biographer says that he spent the night telling stories of martyrs. On 10 July the church was attacked and burned. He escaped into the streets, received Communion from what he was carrying and was killed.',
          'Much of the written record perished. Awad traces what remained through a nephew, letters kept by a pupil and, for our passage, a diary read in turn by a Ukrainian scholar. At Vespers there is a hymn about the loss of the library. A few lines later Mother Mariam’s service finds a form of martyrdom in the very founding of a school. Joseph had long been bearing witness.']
      ],
      response:'Recall a teacher who gave you more time than you could have afforded. To whom else might you owe a word of thanks?',
      evidence:[['josephAwad','The lost library, 27 letters and a nephew’s account, p. 106. Much of what follows translates the Synaxarion, not an independent second witness to Bitar.','page=2'],['josephDioc','Family and tutors, pp. 1–2. For the school and what he refused in Jerusalem, p. 3.'],['josephAwad','The epidemic and a child’s death, p. 109. This rendering says cholera, Najim’s says yellow fever. See pp. 110–12 for salaries and the books.','page=5'],['josephAwad','Porphyrius Uspensky, diary of 1843 and request in 1853, pp. 116–17, via Yulia Petrova. The article gives conflicting years for her publication. For the synod’s declaration continue to p. 118.','page=12'],['josephArabic','The Jerusalem offer and an inquiry about the cost of a printing press.',press],['josephAntioch','The patriarchate’s commemoration adds visits along the way to the cathedral.'],['josephRogan','Mishaqa’s dispatch on p. 5. Read pp. 6–9 for the background in trade, reform and fears about the future of the empire.','page=28'],['josephOffice','Aposticha on the library and the school, pp. 5–6.','page=5']],
      books:[full,study,'joseph-service','damascus-events'],deeper:[full,'Follow the journey from his brother’s books to a night of telling stories. In the service you can hear that first weaving again.','damascus-loom'],next:['nimatullah','In the same years a Lebanese Maronite teacher worked with manuscripts too. Some of the books he handed on were bound by his own hands.']}
  ]
} satisfies Batch
