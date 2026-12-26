import {s, sequence, oca, webText, type Batch} from './batch.ts'

const k='mitrofan', j='marina-xu', b='beijing-witnesses', v='beijing-mission', m='beijing-history', t='beijing-rites'
const d='beijingDimas', n='pekingOriginal', r='shizijieOriginal', rr='beijingSecond', a='beijingAkulich', u='beijingManchester'
const w='beijing1932', w2='beijing1932b', h='beijingNames', g='beijingPriest', l='beijingList', f='beijingCouncil', c='beijingFeast'
const cor='tongues', matt='towns'
const pa='Priest Mitrophan, his Chinese name being'
const teacher='MARINA Xu, 44 yrs'
const ed='Kitaiskii blagovestnik'
const set='Accounts of the Martyrs of the Chinese Orthodox Church'
const context='The activities of the Orthodox mission in China'
const ak='Anastasiia Akulich', priest='Archpriest Dionisy Pozdnyaev', journal='Pravoslavnaya entsiklopediya'
const af='Liubov A. Afonina', history='Восстание ихэтуаней и православные мученики в Китае'
const rites='Practicing Orthodoxy'
const decr='Moscow Patriarchate, Department for External Church Relations'
const nab='New American Bible, Revised Edition. US Conference of Catholic Bishops.'
const dynasty='Public domain · Wikimedia Commons', checked='2026-12-26'
const page=(i:number)=>'page='+i
const at=(start:string)=>webText(start)
const tr='sec3', after='sec4'
export default {
  sources:{
    [d]:s(set,'Chinese Orthodox mission accounts','Nina Tkachuk Dimas, tr., 2004. Parts I–IX on the site of the Missionary Centre of St Athanasius of Brest, 24 June 2020. Editorial introduction and two hymns frame the accounts.','https://en.afanasiy.net/articles/accounts-of-the-martyrs-of-the-chinese-orthodox-church-who-fell-victim-in-beijing-in-1900/'),
    [n]:s(context,'Hieromonk Nikolai Adoratskii',ed+' 3, 15 March 1912, pp. 8–20. Дѣятельность Православной Духовной Миссіи въ Китаѣ. Dated in Peking in 1884. Scan on Azbyka, 7 MB.','https://azbyka.ru/otechnik/assets/uploads/kitajskij-blagovestnik/1912.03.pdf','Free','Russian'),
    [r]:s('Сказание о мучениках Китайской Православной Церкви','Mission account, unsigned here',ed+' 12, 1917, pp. 8–15. Parts I–III, including the priest’s family and the two teachers. Scan on Azbyka, 5 MB.','https://azbyka.ru/otechnik/assets/uploads/kitajskij-blagovestnik/1917.12.pdf','Free','Russian'),
    [rr]:s('Сказание о мучениках, пострадавших в Пекине в 1900 году','Mission account, continuation',ed+' 13–14, 1917, pp. 5–8. From part IV. Scan on Azbyka, 5 MB.','https://azbyka.ru/otechnik/assets/uploads/kitajskij-blagovestnik/1917.13-14.pdf','Free','Russian'),
    [w]:s('The account and the praises · first instalment','Mission account with praises by Avraamii',ed+' 6, August 1932, pp. 6–17 (file pp. 8–19). The editors explain the two strands on p. 6. Azbyka, 22 MB.','https://azbyka.ru/otechnik/assets/uploads/kitajskij-blagovestnik/1932.06.pdf','Free','Russian'),
    [w2]:s('The account and the praises · conclusion','Mission account with praises by Avraamii',ed+' 7, September 1932, pp. 5–16 (file pp. 7–18). Azbyka, 23 MB.','https://azbyka.ru/otechnik/assets/uploads/kitajskij-blagovestnik/1932.07.pdf','Free','Russian'),
    beijingRu:s('Сказание о мучениках … и «похвала» им','Mission account with praises by Avraamii','Russian text on the site of the Missionary Centre of St Athanasius of Brest, with the 1932 references at the end.','https://afanasiy.net/skazanye-o-muchenykah-kytaiskoi-pravoslavnoi-cerkvy-postradavshyh-v-1900-m-godu-y-pohvala-ym','Free','Russian'),
    [a]:s('From Russia to China and Back',ak,'The Shifting Geographies of Russian Orthodox Translations into Chinese and the Changing Role of Chinese Translators. Itinerario, online 1 December 2026, DOI 10.1017/S0165115326101144.','https://www.cambridge.org/core/journals/itinerario/article/from-russia-to-china-and-back-the-shifting-geographies-of-russian-orthodox-translations-into-chinese-and-the-changing-role-of-chinese-translators/66F68727EE2B48DA6AE78A4626490FD6'),
    [u]:s(rites,ak,'Community Celebrations and Chinese Religious Professionals in the Age of Russian Orthodox Expansion in China (1900–1917). PhD thesis, University of Manchester, 2021. 17 MB.','https://pure.manchester.ac.uk/ws/portalfiles/portal/261213885/FULL_TEXT.PDF'),
    beijingNauka:s(history,af,'Nauka, Moscow, 2021. 224 pp., ISBN 9785020408623. Akademkniga lists it for advance order only.','https://www.naukabooks.ru/knigi/katalog/vosstanie-ikhetuaney-i-pravoslavnye-mucheniki-v-kitae/','Uncertain','Russian'),
    beijingCat:s(history,af,'Sretenie bookshop. Chapter list with opening pages under Содержание. No stock assumed.','https://sretenie.ru/catalog-books/istoriya_tserkvi_vizantologiya/istoriya_russkoy_tserkvi/vosstanie_ikhetuaney_i_pravoslavnye_mucheniki_v_kitae/','Uncertain','Russian'),
    [g]:s('Митрофан',priest,journal+' 45, pp. 470–471. The note on the different calendar entries follows the life.','https://pravenc.ru/text/2563416.html','Free','Russian'),
    [h]:s('Китайские мученики',journal,'Vol. 35, pp. 152–155, including a list by name and a section on the two services.','https://pravenc.ru/text/1841145.html?reader=1','Free','Russian'),
    [f]:s('DECR chairman meets with pilgrims from China',decr,'Report of 2 May 2016, on the Council of Bishops that February.','https://old.mospat.ru/en/2016/05/02/news131019/'),
    [c]:s('В Пекине и Москве отметили день памяти китайских мучеников',decr,'Report issued 24 June 2026 on the celebration on 23 June.','https://mospat.ru/ru/news/94395/','Free','Russian'),
    beijingOca:s('Hieromartyr Metrophanes and the martyrs of the Boxer Rebellion',oca,'Lives of the Saints · 11 June. Uses Chang Tzi-tzung.','https://www.oca.org/saints/lives/2026/06/11/205368-hieromartyr-metrophanes-chang-tzi-tzung-first-chinese-priest-and'),
    [cor]:s('1 Corinthians 14','Paul',nab,'https://bible.usccb.org/bible/1corinthians/14'),
    [matt]:s('Matthew 10','Gospel according to Matthew',nab,'https://bible.usccb.org/bible/matthew/10'),

    [l]:s('Список православных христиан, избиенных в Китае в 1900 году','From relatives, neighbours and witnesses','Известия Братства Православной Церкви в Китае I, 6–7, 1 July 1904, pp. 3–11. Azbyka scan, 3 MB. Turn the pages clockwise for the table.','https://azbyka.ru/otechnik/assets/uploads/izvestija-bratstva-pravoslavnoj-cerkvi-v-kitae-harbin/1904-6.pdf','Free','Russian'),
    beijingTranslation:s('List of Orthodox Christians massacred in China in 1900','From relatives, neighbours and witnesses','Fr John Bartholomew, tr. The table on Orthodox.cn differs in detail and alignment from the printing.','https://orthodox.cn/localchurch/izvestijabratstva/1904/19040701izvestijabratstva3-11_en.htm')
  },
  art:{
    beijingMission:{file:'chiPicB.jpg',size:[574,334],title:'Northern compound of the Russian mission, Beijing',maker:'Album of K. A. Skachkov',date:'1850',collection:'Reproduction of the view in the album',licence:dynasty,url:'https://commons.wikimedia.org/wiki/File:Russian_Orthodox_Mission_in_Beijing.jpg',checked,alt:'A drawing of buildings opening on to one another across successive courtyards behind the long wall of the mission.'},
    beijingStreet:{file:'chiView1.jpg',size:[976,649],title:'Peking streets',maker:'Thomas Child',date:'1870–89',collection:'Street and shopfronts, Beijing. The location of Marina’s shelter is unknown.',licence:dynasty,url:'https://commons.wikimedia.org/wiki/File:Thomas_Child%2C_Peking_Streets.jpg',checked,alt:'A row of shop fronts with tall posts and projecting signs. A cart and figures occupy the street to the left.'}
  },
  books:{
    [b]:{title:set,by:'Beijing Orthodox mission · several voices',genre:'Testimony',scope:'Nine parts, from a priest and his household to a newly baptised woman in a village',art:'beijingStreet',
      note:'Begin with Dimas, who gives us the accounts in one place. The story is told again and again from different houses. It is a hard book to read. Some entries describe the torture and killing of children. Read as little as you wish. For the names alone, choose the 1904 list. For the second voice addressing people who have died, go to the Russian printing of 1932.',
      editions:[
        [d,'The guide follows the entire English text of the nine parts, ending with Irina in IX. The editor mentions the praises. For those you need the Russian edition.'],
        [r,'For the early printing of I–III, start on p. 8. Compare the names and the verbs in the account of Marina on pp. 14–15.',page(8)],
        [rr,'The next instalment begins with the weather observer and goes through part VII, pp. 5–8.',page(5)],
        [w,'In the 1932 printing read the explanation of the praises first. By p. 9 the voice has changed. The dead have become the people addressed.',page(8)],
        [w2,'Through IX and the closing addresses. For the duplicated entries in the English text see printed p. 13.',page(15)],
        ['beijingRu','Use for searching the text with the praises. Compare the relevant page image if a word matters.'],
        [l,'An earlier witness. Numbered list compiled from testimony. For the priest, his wife and two children see p. 5, nos. 40–43.',page(5)],
        ['beijingTranslation','Convenient for names and ages. For the last columns compare the image, especially nos. 206–207.']
      ]},
    [m]:{title:history,by:af,genre:'Commentary',scope:'The Boxer Uprising and the Orthodox martyrs in China · Russian historical monograph, with chapters on father and son',
      note:'Choose this for the lives behind the list. The contents give an unusually clear route. Read chapter 2 on the first Chinese priest, chapter 8 on the differences between sources and chapter 12 on Sergei. For the question of recognition, take chapter 16 to Akulich, pp. 155–156, where she puts a different case. The page ranges here follow the bookshop contents. I have not inspected the chapters themselves.',
      editions:[['beijingNauka','For a library request use the author name Л. А. Афонина and ISBN.'],['beijingCat','Chapters 2, 8, 12 and 16 begin on pp. 26, 97, 143 and 171.']]},
    [t]:{title:rites,by:ak,genre:'Commentary',scope:'An English thesis on Chinese religious life in the Russian mission · free in full',
      note:'What did the mission need from its Chinese clergy? Open chapter 2 with that question, then turn to chapter 5 on how a community came to remember its dead. Read particularly closely where the historian lets the evidence disturb an attractive conclusion.',
      editions:[[u,'Begin at the first line of chapter 2 on p. 65. For chapter 5 go to p. 152.',page(65)],[a,'For a shorter study of the translation teams, in a separate article read the paragraph at notes 34–35 and the one following.',tr]]},
    [v]:{title:context,by:'Nikolai Adoratskii',genre:'Testimony',scope:'Inside report by one of the translators · signed from Beijing in 1884',
      note:'A chance to read about both schools and the Sunday services while the project is under way. Read the writer’s estimate of the security of the mission on the last page. How does knowing what happened sixteen years later affect the way we take the measure of his work?',
      editions:[[n,'Start at the heading on p. 8 and finish at the initials and date on p. 20. For the six collaborators turn to the foot of p. 12.',page(8)]]}
  },

  guides:{[b]:[
    ...sequence(d,'Near the mission',[
      ['The retirement of a priest','Editorial opening through the first paragraph of I',5,'Begin above part I, with the editor’s account of the rising. Stop at the end of the paragraph describing Mitrophan’s retirement and his dealings with money.','The dates for the fire differ on this very page. Use the notes in the life for the date of recognition. What had he already been doing for the mission before he became a priest?',at('The Boxer Rebellion is one of the little known')],
      ['How Maria uses a wall','I · In 1900 to the Amen',8,'Resume with the burning of the mission buildings. Finish with the prayer. There is a particularly distressing description of the injuries of a child in the paragraph headed IOANN.','Maria wanted to share the fate of her fiancé’s family. Watch her helping other people escape. How does the story distinguish between the wish to stay and the wish to be killed?',at('In 1900, on the evening of June 1')],
      ['A possible deacon','II · Pavel to the end of Innokenty’s story',6,'Read through the short last paragraph about the sons. Stop at III.','Notice who wants to make Innokenty a deacon. Return to the paragraph on Pavel. The account moves from the fate of the silver to a judgement about human gratitude. Do you find it just?',at('Wang Wenheng, aged 36')],
      ['The women from the school','III · Kliment to Anna Rui',6,'Read part III in full. Notice the teacher inside the first entry before looking for Marina further down.','Ia was the head teacher. What other work did she oversee? The notices preserve what we might call two curricula, one for school and one for church.',at('Kui Ling, 36 years')]
    ]),
    ...sequence(d,'A choir',[
      ['A weather observer and a borrower','IV and V · Pyotr Li to the end of Alexey Ying',6,'Read both parts up to VI. The death of Alexandra is described in violent detail.','The weather observer is also a singer. Notice where the writer says his body was seen. The next singer needs a loan. Look for what the author cannot tell us about his family.',at('Li Yongan, 27 yrs')],
      ['Two men called Afanasy','VI and VII',4,'Begin with Afanasy Yu, then read Afanasy Ah. Stop before the family of Myron. The translation uses painful language about disability.','The first man has come back from the village. The second cannot go fast enough. In which story are we actually given the name of a witness? What, precisely, can he attest?',at('Yu, 21 yrs., studied in the Mission school')]
    ]),
    ...sequence(d,'Where a name survives',[
      ['Copied music','VIII · Myron Rui through Lev Hai Ling',7,'Read from the first household in VIII down through LEV. Stop before Sampson.','Find the man who copied music. Where did he and his wife run? The author tells us which direction with confidence, then makes a guess about where they died.',at('MYRON Rui, 49 yrs')],
      ['A woman without a name','VIII · Sampson through Evfimy Pan',4,'Start with Sampson and stop before Akilina Shuang. This passage includes the killing of a woman by relatives.','There is an older daughter in the entry for Matrona Lian. We are told the name of her ten-year-old sister. How much has to go right for even a first name to reach us?',at('SAMPSON Nikolaev Pan')],
      ['In and out of the almshouse','VIII · Akilina Shuang through Akilina Guang',5,'Read between the two Akilinas, including both. Skip the second copies of Kapitolina Huai and Agafiya Rui. They appear only once each in the 1932 scan, printed p. 13 of the second issue linked here.','Consider the two Irinas separately. One corrects the name used of her, one has to get her children over a wall. The narrator confuses a name in the second entry. Look back to Anna Rui in III.',at('AKILINA Shuang, 25 yrs')],
      ['The shortest entries','VIII · Evgeni through Nikolai',4,'Start with EVGENI Vasilevich Ji. Continue through Nikon Quan’s nephew, the last person before IX.','Some lines give us a relation, some only an age. Imagine hearing that age read out in a church where you had once known the child.',at('EVGENI Vasilevich Ji')],
      ['The church in the village','IX · through the stepmother of Paul Zhang Yu',5,'Read from the village heading to the translation credit. Two short hymns follow the credit, outside the narrative.','The earlier date of the village fire in VI is difficult to reconcile with this account. Who was present? How long had Irina been baptised? Consider the distance between her experience of the Church and that of the caretaker.',at('ALEXEI Zhang, 48 yrs')]
    ])
  ]},

  extras:{
    'beijing-singers':{person:k,title:'Knowing how to read aloud',note:'A reader can say the words on the page and be unable to tell another person what they mean. When Paul asks who will be able to say Amen, whose responsibility is it to make that possible?',reading:{source:n,span:'p. 10 · the last two sentences of the first paragraph',minutes:3,anchor:page(10),local:['peking',1,1],cue:'Take the last observation on the schools to Paul’s question about what a visitor hears.',
      second:{source:cor,span:'14:15–19',anchor:'54014015'+at('So what is to be done'),cue:'From the two ways of singing to Paul’s preference for five words that can teach somebody.'}}},
    'beijing-judgement':{person:k,title:'A mistake in the appointment',note:'Which of these witnesses is in a position to judge how well he could lead the congregation in worship? What would you still want to know?',reading:{source:u,span:'pp. 65–67 · opening of chapter 2',minutes:6,anchor:page(65),cue:'Begin at the quotation from 1881. On p. 66 read particularly the note beneath the judgement made in 1896. Stop on p. 67 before the discussion of Sergii Chang.'}},
    'beijing-tea':{person:j,title:'The next house',note:'The writer can name the people who were there. Whose reasons for being afraid do we actually get to hear?',reading:{source:d,minutes:4,span:'III · Marina Xu to the end of Anna Rui',anchor:at(teacher),cue:'Read the two entries at the end of III. The translation slips once from Marina to Maria. The Russian text here has Marina. Anna’s death is described violently.',
      second:{source:matt,span:'10:16–23',anchor:'48010016'+at('I am sending you like sheep in the midst of wolves'),cue:'Start with the sheep among wolves. Read the instruction in verse 23 without leaving out the call to endurance just before it.'}}},
    'beijing-memory':{person:j,title:'Who would wear white?',note:'Think of the gap between the number of names on a list and the number of people left to mourn. When no relation survives, whose business is the funeral?',reading:{source:u,span:'pp. 157–158 · Mina Liang',anchor:page(157),minutes:3,cue:'Read from the account of the mission caretaker’s funeral on p. 157 over the page to the discussion of white mourning clothes. Treat this as an account of remembrance in the community. It describes a different funeral.'}}
  },
  people:[
    {id:k,name:'Mitrofan of Beijing',aliases:['Metrophanes Chang','Mitrophan Ji','Mitrofan Tzi','Mitrofan Ji','Chang Tzi-tzung','Ji Chun','Yang Ji','楊吉','杨吉','Митрофан Цзи','Митрофан Пекинский','Mitrophanes of Peking'],dates:'c. 1855–1900',place:'Beijing, China',region:'China',century:19,setting:'Eastern Orthodox',states:['Catechist','Teacher','Priest','Translator','Husband','Father','Martyr'],themes:['Prayer','Work','Liturgy','Language','Illness','Hospitality','Enemies','Persecution'],art:'beijingMission',extended:true,
      recognition:[['Eastern Orthodox','beijingOca','Orthodox Church in America, 11 June. Also commemorated by the Russian Orthodox Church with the martyrs of China, in Beijing on 23 June 2026.']],
      discovery:'A priest whose role in Chinese worship looks different depending on whether you ask a colleague, a superior or the people who came to his house.',
      title:'Six people for one prayer',
      scene:'In Beijing a Russian archimandrite dictates in ordinary spoken Chinese. A priest from the local congregation has to find a more literary form. Then a teacher goes over his sentences.',
      question:'When will these words be ready to put into someone else’s mouth?',
      reading:{source:n,span:'pp. 12–13 · the Sunday services',minutes:3,anchor:page(12),local:['peking',0,0],cue:'Begin with the dates at the foot of p. 12. Follow one Sunday text as far as the man who checks what the priest has understood.'},
      sections:[
        ['Whose Chinese?',
         'Nikolai can tell us exactly how this was meant to work. He was one of the two monks with the Greek book open. He also tells us something uncomfortably close to the heart of any translator. The man at the lectern may be perfectly capable of reading every word aloud in Slavonic and still have no idea what he is saying.',
         'Mitrofan knew that congregation from the inside. His father died when he was small. His grandmother Ekaterina and his mother Marina, a teacher, brought him up. He taught the faith before he was twenty. He and Osiia both taught in the boys’ school. By 1882 he had travelled to Japan, where Nicholas ordained him, the first Chinese Orthodox priest.',
         'There are two ambitions in the sentence about his Chinese. The words are to have the weight of educated speech. Most people should be able to understand them. I think of the person in the congregation who falls just outside that “most”. Paul, arguing about speaking in tongues at Corinth, asks how the other person is to say Amen. When I give thanks to the Father in public, the prayer in my mouth belongs already, in some measure, to the person who needs to make it their own.'],
        ['An unpromising appointment',
         'The old mission post had been vacant for years. The proposal to ordain Mitrofan dwells on his fitness and the time a Russian would need to learn the language. In the account printed after his death, Mitrofan objects that he has too little ability and too little virtue. It takes considerable pressure to get his agreement.',
         'His health gave way. By the middle of the 1890s he could no longer lead the services. He lived outside the mission compound, receiving half his former pay according to the account. We lack the evidence to diagnose him. The historian Anastasiia Akulich places two documents fifteen years apart before us. In the later one a different head of the mission regards the choice of this priest as a mistake.',
         'A witness who believes the man a saint can have a strong interest in making him seem to have foreseen all this. An administrator with a post to fill again can have an equally strong interest in making a failure of him. We learn something from each. Neither gives us the experience of the years at home.'],

        ['The house outside the wall',
         'Against the background of imperial intervention in China, the Boxer movement turned on foreigners and Chinese Christians. The Russian missionaries had the protection of the legation quarter. They said they had offered to take employees with them. Only two, in their telling, came. It is harder to learn what the offer meant to a Chinese family. Russian troops would take part in the international invasion.',
         'After the mission buildings were burnt, people sheltered with the retired priest. Among them, the account says, were people who had wished him ill. He let them stay. Several times a day he went back to look at the burnt church. He died when soldiers and Boxers surrounded his house. His wife Tatiana and two of their sons were also killed. Another son, Sergii, survived to serve as a priest.',
         'What took him back to the church so often? No one says. The people in his house were the people for whom he had spent years finding words for worship. The decision to receive them, even the difficult ones, helps me understand the labour of those years. Who is to be included when a priest says “we”?']
      ],
      response:'In a prayer you know, try to find the first word you would have difficulty explaining to a friend. You might begin by asking how your friend would say it.',
      evidence:[
        [n,'The 1884 perspective. On p. 9 look for 1882, then the two schools on p. 10. The method of translation is on pp. 12–13 and the conclusion dated on p. 20.',page(9)],
        [r,'I, pp. 8–10. The objections to ordination, his illness, the pension and the visits to the church. The text uses a period expression for mental disturbance.',page(8)],
        [a,'Localisation of the Translations, especially notes 34–35. Akulich gives 1856, the mission account gives the twelfth month of 1855. I leave the year approximate.',tr],
        [cor,'14:13–19. Paul is discussing a gift of the Spirit and the need for interpretation. The application to a translation team is ours.','54014013'+at('one who speaks in a tongue should pray')],
        [u,'Chapter 2, pp. 65–67, especially notes 219–228. The 1881 and 1896 assessments, ethnic identification left open, and another account of the discovery of his body.',page(65)],
        [d,'I, through the prayer. On the differing age given for John compare no. 43 in the list.',at(pa)],
        [l,'p. 5, nos. 40–43. The age column for John gives eleven. The narrative has seven.',page(5)],
        [a,'The Apex of the Orthodox Missionary Enterprise, notes 47–49, for relative safety, reports by missionaries, the killings and the expedition.',after],
        [g,'Biography and bibliography. For the dates of commemoration read the paragraph before the bibliography.'],
        [f,'The Council of Bishops in 2016.'],
        [c,'The liturgy in Beijing on 23 June. Earlier calendar notices may give 24 June.']
      ],
      books:[b,m,t,v],deeper:[m,'In English, listen to the two superiors in Akulich. If you can borrow Afonina in Russian, take that question of fitness into her chapter on the priest and then on to the life of his son.','beijing-judgement'],
      next:[j,'A teacher at the girls’ school is warned that gathering Christians in one place puts everyone at risk. That warning deserves to be heard beside the story of the open house.']
    },
    {id:j,name:'Marina Xu of Beijing',aliases:['Marina Hsü','Marina Siu','Xu Marina','Marina Hsu','Марина Сюй'],dates:'died 1900',place:'Shizijie, Beijing, China',region:'China',century:19,setting:'Eastern Orthodox',states:['Teacher','Widow','Laywoman','Martyr'],themes:['Family','Hospitality','Fear','Children','Prayer','Persecution','Discernment'],art:'beijingStreet',extended:true,
      recognition:[['Eastern Orthodox',h,'Marina Xu is named in the list of Chinese martyrs, under Марина Сюй. Russian Orthodox Church, Council of Bishops in 2016. See also the commemoration in Beijing.']],
      discovery:'The schoolteacher whose story makes it impossible to treat escape as a failure of faith. In a few lines she also leaves us the difficulty of offering someone a place to stay.',
      title:'Just long enough for tea',
      scene:'Marina has come with her sister-in-law and three children. Two men think it dangerous to gather in this house. Before they leave, the women wash and drink tea.',
      question:'What is the difference between being willing to die and being willing to leave?',
      reading:{source:r,span:'III · Marina, pp. 14–15',minutes:3,anchor:page(14),local:['shizijie',0,0],cue:'A complete entry. Begin five lines from the foot of p. 14 and read through the news of Vladimir. Notice each of the places where the two women make a decision.'},
      sections:[
        ['Her own account of the decision',
         'We know very little about this woman before the rising. She was forty-four, had long been a widow and taught in the Beijing mission’s girls’ school. There were about thirty pupils in the school when Nikolai Adoratskii described it in 1884. He says the boys studied the Chinese classics. For the girls, as he tells it, the books were Christian ones. He does not give us the women’s names. We cannot put Marina in that particular classroom sixteen years before her death.',
         'It is just as well to be careful about names here. Ia, another widow, is the principal teacher in the account of Kliment. The mother of the priest Mitrofan was also a teacher named Marina. Our Marina belongs to a different generation.',
         'What looks most like a piece of her own voice is her explanation for leaving the burning church. It reaches us as reported speech, printed in 1917. She says she would have offered her life to God there and then. The children made the difference.'],

        ['The space given to them',
         'A teacher who takes the children out of danger comes to the house of a man whose brother-in-law is afraid of the danger she brings. The next person mentioned agrees about the risk. The Russians had withdrawn to the legation quarter. The choices open to the families in these streets were different. By the time we read this entry we may already have read what happened where a great many took shelter together.',
         'The washing and the tea prevent me from making an easy judgement about this house. We do not know whose idea it was, or who stayed while they drank. There is time here in which something can be given to a person who cannot stay.',
         'In the Gospel according to Matthew the instruction to endure to the end and the instruction to run away are almost in the same breath. The life that belongs to God cannot be offered up on someone else’s behalf without asking what will become of them. I wonder if the journey away from the church, with the three children in her care, may itself have been an offering.'],
        ['The last change of tense',
         'At the rear window there is a torch. Someone looks in. The two women and the children are not seen. The story gives us their posture in prayer, then goes straight on to the separation of the women and the death of one of them. It allows us to give thanks for their escape that night. We would be on dangerous ground if we made a promise of safety from it.',
         'In the account Marina dies after going to her husband’s relations in the south-east of the city. A place near the mission appears against her name in the printing of the list of 1904. The online table aligns it differently. I would go no further than the city itself.',
         'Then that unexpected present tense. Vladimir, who once had to be hidden, serves as a deacon. The little word “now” in this account of the dead asks us to imagine a congregation in which one of the voices summoning the people to prayer belongs to the child.']
      ],
      response:'Think of a small kindness you can safely offer someone whose whole difficulty you cannot meet. Leave them room to ask for something different.',
      evidence:[
        [n,'The two schools in the report of 1884, p. 10. On the girls’ reading particularly, see the parenthesis in the first paragraph.',page(10)],
        [r,'III, pp. 14–15. A complete entry in the Russian printing. The connection between the walk away and an offering is my reading.',page(14)],
        [d,'III, first paragraph for Ia and the paragraph headed Marina for Xu. In the opening of I note the mother’s name.',at('Kui Ling, 36 years')],
        [h,'The list before the section on hymnography includes Marina Xu among the dead of Beijing.',at('Марина Сюй')],
        [a,'On imperial expansion, the anti-foreign rising and the missionaries’ account of the invitation to safety. See especially nn. 47–49.',after],
        [matt,'10:16–23, particularly the transition from verse 22 to verse 23.','48010016'+at('I am sending you like sheep in the midst of wolves')],
        [l,'p. 11, nos. 206–207. In the date column a brace spans both rows. In the place column the reference to Vit Hai’s house is level with Marina’s name.',page(11)],
        ['beijingTranslation','In this rendering the final column is blank at 206. The house of Vitt Hai appears at 207.',at('Marina Xu')],
        [f,'The church-wide decision concerned the priest and his companions. The encyclopaedia identifies the members of the group.'],
        [c,'The celebration in Beijing, June 2026.']
      ],
      books:[b,v,m,t],deeper:[b,'Try III again in the English series. Read through the next paragraph, on Anna Rui, and see how hard it is to know from the fate of one person who else got out.','beijing-tea'],
      next:['blandina-iasi','Blandina also had to leave a house. Listen for the prayer she offered for the people she had to leave.']
    }
  ]
} satisfies Batch
