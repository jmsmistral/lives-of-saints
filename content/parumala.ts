import {s, sequence, webText, type Batch} from './batch.ts'

const id='gregorios-parumala', name='Gregorios of Parumala', church='Malankara Orthodox Syrian Church'
const j='parumalaOriginal', english='parumalaEnglish', letter='parumalaLetters', speech='parumalaSpeech', poem='parumalaVerse'
const n='parumalaNiranam', f='parumalaFeast', bishop='parumalaBishop', contrast='parumalaRoads', sm='parumalaSmruthi'
const title='Oorslem Yathra Vivaranam · Journey to Jerusalem', writings='Ezhuthukal · Writings of Parumala Thirumeni', biography='The Sacred Lamps of India', centenary='Parumala Smruthi'
const nab='New American Bible, Revised Edition · USCCB', author='Geevarghese Mar Gregorios', archive='Malankara Syriac Christian Resources'
const eye=webText('By the grace of God, we are back'), road=webText('Now let us think about our duties as Christians')

export default {
  art:{
    parumala:{file:'kerVarma.jpg',size:[322,478],title:'Geevarghese Mar Gregorios of Parumala',maker:'Attributed to Raja Ravi Varma',date:'1905',collection:'St John’s Jacobite Syrian Church, Attamangalam, Kumarakom, Kerala',licence:'Public domain · Wikimedia Commons',url:'https://commons.wikimedia.org/wiki/File:Raja_Ravi_Varma%2C_Gheevarghese_Mar_Gregorios_of_Parumala_%281905%29.jpg',checked:'2026-12-26',alt:'A bearded bishop with a white crook. A gold cross hangs from his neck against his red robe.'}
  },
  sources:{
    [j]:s(title,author,'First printed at the Mar Thomas Press, Kottayam, 1895. Sophia Books, Kottayam, web edition, October 2005. Notes by M. Kurian Thomas. Two pages to a sheet. Read the right page of sheet 5 after the reproduction of the opening.','https://archive.org/download/OorslemYathraVivaranam/Oorslem_Yathra_Vivaranam.pdf','Free','Malayalam'),
    parumalaViewer:s('ഊര്‍ശ്ലേം യാത്രാ വിവരണം',author,'The same edition in the Archive reader. Use the scanned pages, as the extracted text loses the script.','https://archive.org/details/OorslemYathraVivaranam','Free','Malayalam'),
    [letter]:s(writings,author,'Joice Thottackad, comp., study by John Thomas Karingattil, notes by M. Kurian Thomas. Sophia Books, Kottayam, 2010. PDF with page images, 192 pp.','https://archive.org/download/EzhuthukalStGregorios/Ezhuthukal_st_gregorios.pdf','Free','Malayalam'),
    [speech]:s('Pilgrimage to the Holy Land · 1895',archive,'Includes an English translation of the address on returning to Parumala. Translator uncredited. Look below “The group returns”. Read against the Malayalam at p. 89 of Ezhuthukal.','https://www.syriacchristianity.in/StGG/pilgrimage.htm'),
    parumalaMalayalam:s('Address on returning from Jerusalem',author,archive+' reproduces the Malayalam from P. N. Chacko’s biography, pp. 35–38. Four images, no transcription.','https://www.syriacchristianity.in/StGG/Centenary/Speech_in_Malayalam.htm','Free','Malayalam'),
    [english]:s(biography+' · Mar Gregorios of Parumala and Sadhu Sundar Singh','A. K. Cherian','Jose K. Philip, tr. Sophia Books, Kottayam, 2016. English text from the title page on sheet 3. The publication block on sheet 2 says Malayalam. PDF, 128 pp.','https://archive.org/download/SadhuSundarsingStGregorios/Sadhu_Sundarsing_st_gregorios.pdf'),
    [sm]:s(centenary+' · Biography and Studies on Saint Gregorios of Parumala','Jacob Kurian, chief editor','Malankara Saba, Devalokam, Kottayam, 2 November 2002. Start one sheet before the printed number. Listed as Parumala Smrithi in the Archive.','https://archive.org/download/ParumalaSmrithi/Parumala_Smrithi.pdf','Free','Malayalam'),
    parumalaFestival:s('120th Memorial Feast of Saint Geevarghese Mar Gregorios',church,'Programme at Parumala, 26 October to 2 November 2022. See the front cover. PDF in the Malayalam Heritage collection.','https://archive.org/download/parumala-perunal-2022-notice/Parumala%20Perunal-2022-Notice.pdf','Free','Malayalam'),
    [n]:s('Geevarghese Mar Gregorios, Chathuruthil','Diocese of Niranam',church+' · former metropolitans. Especially the sections on his work, disciples and death.','https://dioceseofniranam.org/menu/diocese/former-metropolitans/geevarghese-mar-gregorios-chathuruthil-parumala-thirumeni'),
    [f]:s('St. Gregorios of Parumala',church,'Church account. Follow the section on the new priest to Vettickal, then the new bishops back there.','https://mosc.in/saints/st-gregorios-of-parumala-metropolitan-geevarghese-mar-gregorios/'),
    [bishop]:s('Mar Gregorios of Parumala · Saint, Pioneer and Trailblazer','Jacob Kurian Onattu','Malankara Sabha English Quarterly, October–December 2025, pp. 14–16. PDF at Saints Basilios-Gregorios Orthodox Church, New Jersey.','https://sbgocnj.org/wp-content/uploads/2025/12/048bf-malankara-sabha-english-quarterly-oct-dec-2025.pdf'),
    [poem]:s('A Syriac Poetic Eulogy for St. Gregorios of Parumala','Meledath Kurian Thomas','Five pages. Note the photographs and the translations of the two notices accompanying MS Syr. KL 269 at Pampakkuda. Malankara Orthodox TV.','https://malankaraorthodox.tv/wp-content/uploads/2015/07/St.-Gregorius.pdf'),
    [contrast]:s('Empowerment of Dalits and the Role of Dalit Movements in Kerala · A Study of Kottayam District','Tomy Joseph','PhD thesis, Mahatma Gandhi University, 2010. Chapter III, “Dalit Awakening in Pre-Independent Kerala”. Mappila Heritage Library. Add 15 to the printed page.','https://www.mappilaheritagelibrary.com/wp-content/uploads/2018/10/empowerment-of-dalits-and-the-role-of-dalit-movements-in-kerala-a-study-of-kottayam-district.pdf'),
    parumalaIcon:s('The portrait at Attamangalam',archive,'Details of the commission and location. The portrait was made after the bishop’s death.','https://www.syriacchristianity.in/StGG/PhotobyRaviVarma.htm'),
    parumalaJohn:s('John 4','Gospel according to John',nab,'https://bible.usccb.org/bible/john/4')
  },
  books:{
    [id]:{title,by:author,genre:'Own words',scope:'A journey in 1895, from the long wish to go to the blessing after the return. Pp. 10–56. Twelve sittings in Malayalam. Three short selections in English here.',
      note:'Keep an eye out for the things a bishop thinks the people who paid for the journey deserve to know. How do you keep your baggage together at Joppa? What does a canal look like by electric light? How do you tell them what happened at the tomb?',
      editions:[[j,'The Malayalam book. At the left you will see a leaf from the first printing. Begin at the heading on the right. Editorial notes start on p. 58.','page=5'],['parumalaViewer','Use the Archive viewer to enlarge one spread at a time. The thumbnail marked 5 is the opening of the account.'],[english,'For some of it in English see Cherian, pp. 94–96. Compare the two things he chooses, a description of the ground and a description of prayer.','page=94']]},
    'parumala-writings':{title:writings,by:author,genre:'Own words',scope:'Sayings, personal letters, pastoral letters, a public address and two registers. With a chronology.',
      note:'Begin on p. 89 with the question about seeing. Then go back to p. 37 to hear him address one person. The speech and the close of the journey share a good deal. Only one goes on to the public road.',
      editions:[[letter,'The collected writings. See pp. 89–91 for Bhakthavachanam, the address.','page=89'],[speech,'The address in English. Stop at the blessing. Do not take its sums or every turn of phrase as exact.',eye],['parumalaMalayalam','Compare the text printed by P. N. Chacko, especially the second image.']]},
    'sacred-lamps':{title:biography,by:'A. K. Cherian',genre:'Life',scope:'A double biography of the bishop and Sadhu Sundar Singh. The author follows one, then the other, through the stages of their lives.',
      note:'Read the preface about the stories a mother told. Cherian sets out the very different senses in which he calls each man a saint. This book is good company for the days of training and for its glimpses of the choices an admirer makes.',
      editions:[[english,'Use the English translation by Jose K. Philip. Begin on p. 5, then pp. 38–41 for Vettickal, pp. 94–96 on the journey and pp. 125–126 for the dates.','page=5']]},
    'parumala-centenary':{title:centenary,by:'Jacob Kurian, ed.',genre:'Testimony',scope:'Centenary volume, 2002. Lives and studies, memories, documents and verse.',
      note:'A particularly good reason to open this book is the pair of Syriac documents in Malayalam. Turn from the bishop writing to the Patriarch about the difficulty of selling books to a long poem mourning the bishop, itself still awaiting publication almost a century after it was sent.',
      editions:[[sm,'Life from p. 15. For the two documents see pp. 383–405. The letter of 1899 starts on p. 386 and the poem in translation on p. 399.','page=382'],[poem,'First read pp. 2–3 in English for what became of the manuscript. Thomas distinguishes his guesses about the delay from the facts.','page=2']]}
  },
  guides:{
    [id]:[
      ...sequence(j,'Getting away',[
        ['The parishes that went with him','pp. 10–12',10,'Begin on the right, with the long desire. Read the names of the churches aloud if you can. Follow the gifts and the travellers as far as the railway. On p. 12 read to the foot of the page.','What could it mean to undertake a pilgrimage on someone else’s behalf?','page=5'],
        ['A room in Bombay','pp. 13–16',12,'On p. 13 find the house they stayed in. Keep it in mind through the account of the harbour and the buildings. On p. 16 the Armenian priest explains why a request for lodging met with refusal. Go on to the passports.','What would the bishop have missed about the priest if he had left the city a week earlier?','page=7'],
        ['A document for each of them','pp. 17–20',12,'Follow the work of getting the travellers recognised on paper. Notice who can speak to whom and how that changes when they finally board. Carry on past Aden to the rough sea.','Which kinds of dependence is he willing to record?','page=9']
      ]),
      ...sequence(j,'Coming ashore',[
        ['Reading by the ship’s light','pp. 21–24',13,'Watch the men point out a peak among the mountains of Sinai. Then look for the great lamp brought on board, and the book he uses as a measure of its brightness. Read on through Port Said to the boats at Joppa.','How does he put the things that have astonished him within the reach of a reader in Kerala?','page=11'],
        ['Whose boat?','pp. 25–28',12,'The luggage is going in different directions and the men in the boats are all shouting. Do not resolve this too quickly. Let him explain on p. 27 what he came to understand on shore. Finish with the reception at Jerusalem.','What had he been most afraid of losing? What had he misjudged?','page=13'],
        ['A house in the city','pp. 29–32',12,'Enter St Mark’s with the songs of the welcome still in your ears. Read the claims made for the holy place beside the arrangements for drawing and keeping water. Continue through the description of the bishop to the view of the roofs.','How many people does the monastery have to make room for?','page=15']
      ]),
      ...sequence(j,'The ground beneath the story',[
        ['An entrance held in common','pp. 33–36',14,'Begin outside, at the walls. Make a small plan of the place of the tomb if that helps. Mark the people he says hold the key, the communities at prayer, then the little chamber. Continue down and up the steps to the foot of p. 36.','What does it cost to use a building which nobody in it can call entirely their own?','page=17'],
        ['Coming down for water','pp. 37–40',12,'From the Churches sharing the holy places carry on to the water on p. 39. He identifies the pool with Bethesda. Read what he and his companions do there, then follow their descent to the tomb of Mary.','Where does the evidence of his own senses end and the story passed to him begin?','page=19'],
        ['Words at home on the wall','pp. 41–44',12,'Look closely at the writing in stone on the Mount of Olives. Go on past the places associated with Martha and Mary, then the road and Rachel’s tomb to Bethlehem. Stop at the page turn.','Whom do you say “our” with when you pray far from home?','page=21']
      ]),
      ...sequence(j,'The feast and the return',[
        ['Making way for one another','pp. 45–48',13,'Begin just after the description of the Nativity church. On p. 46, trace the order of service and procession. On p. 48 listen for an account of fire coming out to the poor left outside. Hear it as a story he was told.','To whom does the bishop understand the light to belong?','page=23'],
        ['What he forgot to bring','pp. 49–52',12,'Notice the missing cross of Kerala workmanship. Put the bishop’s regret beside the farewell speech on p. 51. End with the actual crossing to the ship, all hands needed on the ladder.','What did his host value about this party of travellers which they could not have sent by post?','page=25'],
        ['A last word after the blessing','pp. 53–56',11,'Follow the mail steamer back towards Bombay and the journey home to Parumala. Read past “Amen” to the invisible hand. Stop at the ornament. P. 57 gives corrections and p. 58 begins the modern notes.','What does he want for the people who have stayed at home? How have the last few lines changed the meaning of his travels?','page=27']
      ])
    ]
  },
  extras:{
    'parumala-wall':{person:id,title:'Under the wrong heading',note:'On the Mount of Olives, a visitor from Kerala takes a second look at the word Sanskrit.',reading:{source:j,span:'p. 41 · two sentences',anchor:'page=21',minutes:1,local:['parumala',0,0],cue:'Read the label, then follow the letters one at a time. What has he recognised?'}},
    'parumala-boat':{person:id,title:'On the ladder',note:'They have already managed the passage once in the other direction, in calmer water, with considerable confusion over the luggage.',reading:{source:j,span:'p. 52 · last paragraph, from the sea at Joppa',anchor:'page=26',minutes:2,local:['parumala',1,1],cue:'Keep count of the hands. How many are free to take hold of a ladder? Read as far as the fare.'}},
    'parumala-address':{person:id,title:'From Jerusalem to the public road',note:'At his reception in Kerala the bishop speaks of Pulaya people with both urgency and condescension. The language can wound. The second witness here is a historian writing about a struggle led by Pulayas themselves.',reading:{source:speech,span:'The address · first three paragraphs',anchor:eye,minutes:7,cue:'Begin with the return from Jerusalem. At the advice to travel, keep reading. Stop just before his general defence of English schools. What must happen before the people he names can worship with him?',
      second:{source:contrast,span:'Chapter III · pp. 80–81',anchor:'page=95',cue:'From Ayyankali’s first step through the school at Vengannoor on the next page. Who has decided that children will go to school?'}}},
    'parumala-priest':{person:id,title:'A visitor arrives at the wrong time',note:'A priest looks back on a priest. Cherian values a discipline that can also put a man out of reach. The neglect of illness he goes on to describe is dangerous.',reading:{source:english,span:'pp. 39–40 · from the visit to Paliyekkara',anchor:'page=39',minutes:4,cue:'Read through to midnight prayer, before the paragraph on the cloth band. Set the visits he misses beside the work of making copies. Who can use the time he spends alone?'}},
    'parumala-mother':{person:id,title:'A boy’s visits to Parumala',note:'The first voice in this biography is that of a child grown up. Cherian is reporting a story that circulated, not an observation he made.',reading:{source:english,span:'p. 5 · the first account of the fire',anchor:'page=5',minutes:2,cue:'Read the opening of the preface through the visits with his mother. Stop before the second story. How far can you follow the report back?'}},
    'parumala-assembly':{person:id,title:'Where shall I sit?',note:'Hear two invitations. In the Gospel a Samaritan woman draws Jesus into a discussion about the right place for worship. James looks inside the gathering.',reading:{source:'parumalaJohn',span:'John 4.20–26',anchor:'51004020'+webText('Our ancestors worshiped on this mountain'),minutes:3,cue:'Begin with the claim of her ancestors. Continue until Jesus tells her who is speaking to her.',
      second:{source:'neoJames',span:'James 2.1–9',anchor:'67002001'+webText('show no partiality as you adhere'),cue:'Read as far as the judgement on partiality. Who in this room has the power to tell another person where to sit?'}}}
  },
  people:[{
    id,name,dates:'1848–1902',century:20,setting:'Oriental Orthodox',community:church,region:'South Asia',place:'Vettickal and Parumala · Kerala, India',
    aliases:['Geevarghese Mar Gregorios','Parumala Thirumeni','Kochu Thirumeni','Chathuruthil','Mor Gregorios','Mar Gregorios of Niranam','പരുമല തിരുമേനി'],art:'parumala',
    recognition:[['Oriental Orthodox',n,church+' · commemorated at Parumala on 2 November. His diocese records the declaration by Catholicos Baselios Geevarghese II in 1947. See also the synodal decision in the account of the Syriac eulogy, pp. 1–2.']],
    states:['Bishop','Monk','Teacher','Translator'],themes:['Pilgrimage','Prayer','Scripture','The Lord’s Prayer','Justice','Poverty','Work','Repentance','Fasting','Intercession'],
    extended:true,discovery:'A pilgrim from Kerala tells people who cannot travel how it felt to pray at the tomb of Jesus. In his speech at home another journey intrudes, a walk on a public road.',
    title:'The fare to Jerusalem',
    scene:'The boat rises high above the water, then drops. The passengers are holding one another with one hand and the boat with the other. Somehow they must climb the ladder to the ship. The bishop is on his way home from Jerusalem. When he writes up the journey for his people in Kerala, he takes care to tell them why he paid the boatmen extra.',
    question:'What did the people who stayed at home receive?',
    reading:{source:j,span:'pp. 55–56 · after the Amen',anchor:'page=28',minutes:4,local:['parumala',2,4],cue:'He has got home safely and pronounced a blessing. Now he begins again. Count how many times he says it seemed. Stay for the second blessing.'},
    sections:[
      ['What a hand can do',
        'Where all the seeing ends, a hand you cannot see. The bishop asks that it reach all the way to the people reading him, most of whom will never go to Jerusalem.',
        'A few pages back, [the boatmen at Joppa](#/read/parumala-boat) jumped on to the ladder and pulled the passengers up, one at a time. They got more than the agreed fare. Back at the beginning is a quite extraordinary list of parishes. Money had been coming the other way, towards the bishop, in offerings brought or sent from one church after another. He could travel because others helped to pay.',
        'It is worth taking his sums seriously. He doubts whether even fifty thousand rupees could procure what happened at the tomb. Yet without a ticket he would never have been there. Anyone who has paid the fare to sit for an hour at a bedside knows something of the difficulty.'],
      ['Visits missed',
        'His name was Geevarghese. Born in 1848 at Mulamthuruthy, he was made a reader at ten and was still in his teens when he became a priest. His diocese gives 1865 for the priesthood. Meledath Kurian Thomas puts it a year earlier. Both place his profession as a monk in 1872.',
        'At Vettickal he kept hours of prayer so closely, A. K. Cherian tells us, that people sometimes came and went without seeing him. After his meal he copied Syriac books. The same man would interpret for the Patriarch of Antioch, teach men preparing for the priesthood and, in 1876, become Metropolitan of Niranam. One can see a use for the long hours alone with a pen. It is harder to account for the visitor sent away.',
        'Fasting runs through these accounts. An admirer writing in the Church’s own quarterly thinks the severity of his observance aggravated his illness in later life. There is no reason to measure fidelity by how little care a body can survive on. Try instead to imagine being expected back at a particular hour every day, as surely as if someone were waiting for you.'],
      ['A place the Gospel seems to take away',
        'In 1895 he got to kneel before the tomb. When he came to describe it, he had to reckon with the Samaritan woman. Jesus tells her that the hour is coming when the worship of the Father will depend on neither her mountain nor Jerusalem. The very place the pilgrim has saved up to see has lost its monopoly.',
        'Listen to how he speaks about the eye. The claim that we learn more by seeing sounds very confident. When he comes to the Passion he is careful. It seemed as though he had seen it. His eyes have given the Gospel somewhere to happen. What has become easier to see in that place is his own sin.',
        'One can miss the daring of writing this down. If only sight could do it, there would be little point in sending a book back to the parishes. The reader has to take it on the word of another person. So, in the end, did the man at the tomb.'],
      ['A shorter journey',
        'At the reception back at Parumala he develops almost the same argument. Travelling would be good for those who can afford it. Then he speaks of the Pulayas. There are people in his own country, he tells his hearers, who cannot so much as walk along the public road.',
        'Read [the turn in the speech](#/read/parumala-address) before deciding what to make of him. He demands action from the Church. He wants people baptised, hardships relieved, schools opened. And he speaks as if the people kept apart by caste must rise to a condition in which they can be admitted to the parish. For the time being he proposes separate churches and separate schooling. Jacob Kurian Onattu names two places where churches were founded on this understanding.',
        'The words “for the time being” fall differently on either side of a door. There is no Pulaya parent speaking in this account.'],
      ['A cart on the road',
        'Turn now to Vengannoor in Travancore. In Tomy Joseph’s history, two years before the bishop’s pilgrimage, Ayyankali and young men of his own community take a bullock cart along a road forbidden to Pulayas. In the struggle for education Ayyankali brings children to the schools and demands their admission. When there is a school of their own it is attacked. The question of a separate school looks quite different depending on who has the power to open it, to bar entry elsewhere, or to destroy it.',
        'James imagines people coming to worship. One is told where to sit. The other must stand, or sit down by somebody’s feet. When [James and the woman at the well](#/read/parumala-assembly) are heard together, can a people worship the Father everywhere and still decide which of his children will have to wait? Does the bishop’s final prayer leave him any room for the delay he allows in his speech?'],
      ['Travelling in the other direction',
        'When Gregorios died in November 1902 he was buried at Parumala. The place became a destination. The programme for the 120th feast shows the crowd at the church. Cherian remembers his mother taking him there as a boy. His account begins with a story she passed on about what labourers in the fields had seen in the sky. We can follow a child to the church with greater certainty than we can follow that light.',
        'A lament in Syriac travelled to India after his death. A note with it asks for it to be printed. For nearly a century the manuscript waited. The man who had copied books by hand found another company of readers when a Malayalam version appeared in 2002.']
    ],
    response:'Go back to the last sentence of the journey. Try saying it slowly with the name of someone for whom getting to worship is difficult. If it is in your power to offer a lift or pay a fare, let the traveller decide.',
    books:[id,'parumala-writings','sacred-lamps','parumala-centenary'],
    deeper:[id,'Look more closely at one of the inscriptions he saw in Jerusalem. Does the name above the prayer tell you whose prayer it is?','parumala-wall'],
    next:['mariam','Another household in Kerala, a generation younger. Watch where Mariam Thresia goes when the desire for a place apart becomes urgent.'],
    evidence:[
      [j,'The parishes and offerings, pp. 10–12.','page=5'],
      [j,'Boarding at Joppa, p. 52. Return and two blessings, pp. 55–56.','page=26'],
      [english,'Distribution and the purpose Cherian ascribes to the book, p. 94. For his childhood and his mother see p. 5.','page=94'],
      [n,'Birth, reader, ordination and responsibilities in Niranam.'],
      [bishop,'Onattu, pp. 15–16, especially the two columns on p. 16. On fasting, his is a retrospective judgement.','page=16'],
      [english,'The summons to teach and the hours at Vettickal, pp. 39–40.','page=39'],
      [j,'How he describes the Passion and its effect on him. Read from the last large paragraph of p. 55.','page=28'],
      ['parumalaJohn','The Samaritan woman, John 4.19–26.','51004019'+webText('Sir, I can see that you are a prophet')],
      [letter,'The Malayalam text. Compare the sums on p. 89 and read the first paragraph of p. 90.','page=89'],
      [speech,'English version of the address, immediately after the invitation to travel. It retains the five thousand rupees and omits the fifty thousand. The Malayalam names fellow creatures where this version speaks of people of high caste.',road],
      ['parumalaMalayalam','The passage in the second of the four images, from Chacko’s account.'],
      [contrast,'Chapter III, pp. 79–82, especially 80–81 and nn. 58–63. The chronology here follows Joseph.','page=94'],
      ['neoJames','James 2.1–9. The letter’s own example concerns inequalities of wealth.','67002001'+webText('show no partiality as you adhere')],
      [poem,'Early life and date of ordination, pp. 1–2. The manuscript and the translation made for the centenary, pp. 2–3.','page=1'],
      [sm,'The lament in Malayalam, pp. 399–405.','page=398'],
      [f,'The return to Vettickal after his consecration and the founding of the seminary at Parumala.'],
      ['parumalaIcon','The portrait in Kumarakom, dated 1905 in the account of its commission.'],
      ['parumalaFestival','Dates on the front cover. See the visit to the shrine on the next spread.','page=1']
    ]
  }]
} satisfies Batch
