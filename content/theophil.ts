import {s, webText, type Batch} from './batch.ts'

const person='theophil'
const checked='2026-12-27'
const lavra='Holy Dormition Lavra, Sviatohirsk'
const synod=webText('в лику Христа ради юродивих')
const friday=webText('Затворник, много слышавший о благодатном')
const hymns=webText('Тропарь Собору преподобных отцев Святогорских')
const feast=webText('У цей день святкуємо і пам’ять блаженного Феофіла')
const church=webText('У суботу, 12 липня, в Свято-Успенському соборі')
const ivanov='Sergey A. Ivanov'
const dedov='From V. Dedov, Святые Горы, Kyiv, 1995 · scanned by Butko, Wikimedia Commons'
const licence='Public domain'

export default {
  sources:{
    fedMinutes:s('Засідання 8 травня 2008 року','Holy Synod of the Ukrainian Orthodox Church','8 May 2008, journal no. 38. The motion and the decision have different orders of names. Theophil comes last in both. See the decision at 26, then 28 and 30 on the hymns and the date.','https://sinod.church.ua/2014/01/15/zasidannya-8-travnya-2008-roku/','Free','Ukrainian',checked),
    fedGlory:s('Прославлення отців Святогірських',lavra,'Account of the glorification at the monastery. Look for the Saturday Liturgy on 12 July 2008.','https://svlavra.church.ua/proslavlennya-otciv-svyatogirskix/71/','Free','Ukrainian',checked),
    fedRoll:s('Святі, прославлені Українською Православною Церквою','Commission for the canonisation of saints, Ukrainian Orthodox Church','See 121 under 2008. Search for Шаронін to distinguish this monk from his namesake of Kyiv.','https://canonization.church.ua/2013/12/14/svyati-proslavleni-ukrajinskoyu-pravoslavnoyu-cerkvoyu/','Free','Ukrainian',checked),
    fedLife:s('Преподобный Феофил, Христа ради юродивый, Святогорский (1868)',lavra,'The monastery’s account of the man called Fedya. The paragraph about John and the objection to his joke follows the story of the deacon. The two commemorations are at the foot.','https://svlavra.church.ua/ru/sobor-prepodobnyx-otcev-svyatogorskix/prp-feofil-xrista-radi-yurodivyj-svyatogorskij-1868/','Free','Russian',checked),
    fedLight:s('Світильники, на свічнику Святих Гір поставлені','Metropolitan Arseny of Sviatohirsk','Sermon for the first common feast, 24 September 2008, published from the archive by the Lavra, 23 September 2025. Read the passage after Longinus for the conversation with the bishop.','https://svlavra.church.ua/2025/09/23/svitilniki-na-svichniku-svyatix-gir-postavleni/6/','Free','Ukrainian',checked),
    fedCompany:s('Собор преподобных отцов Святогорских',lavra,'Names and short biographies in Russian. At the end of the page, a troparion, a kontakion and a prayer in Church Slavonic for the fathers of the Holy Mountains.','https://svlavra.church.ua/ru/sobor-prepodobnyx-otcev-svyatogorskix/','Free','Russian and Church Slavonic',checked),
    fedFriday:s('Holy Friday','Orthodox Church in America','The Orthodox Faith II, Worship, The Church Year. Matins and Hours.','https://www.oca.org/orthodoxy/the-orthodox-faith/worship/the-church-year/holy-friday','Free','English',checked),
    fedPaul:s('1 Corinthians 4','New American Bible, Revised Edition','US Conference of Catholic Bishops. The work of the apostles and their answer to abuse. See the note to verses 9–13 as well.','https://bible.usccb.org/bible/1corinthians/4','Free','English',checked),
    fedBook:s('Holy Fools in Byzantium and Beyond',ivanov,'Translated by Simon Franklin. Oxford Studies in Byzantium, Oxford University Press, 2006. ISBN 9780199272518. Bibliographic record at Google Books with a library search.','https://books.google.com/books/about/Holy_Fools_in_Byzantium_and_Beyond.html?id=_KJn1QeKrt0C','Borrow','English',checked),
    fedChapter:s('Precursors and Emergence',ivanov,'Oxford University Press. Abstract of chapter 1. Indexed text checked. The platform sometimes refuses the connection. Institutional access may be needed for the chapter.','https://academic.oup.com/book/32966/chapter-abstract/278345997','Uncertain','English',checked)
  },
  art:{
    fedGine:{file:'fedGine.jpg',size:[800,511],title:'The monastery of the Holy Mountains in Kharkiv province',maker:'Aleksandr Gine (1830–1880)',date:'1864',collection:'Collection unidentified · Cultobzor, 2013, via Wikimedia Commons',alt:'Two small figures beside a fence above a bend in the Donets. On the wooded slope to the left, three patches of white mark the buildings of the monastery.',licence,url:'https://commons.wikimedia.org/wiki/File:1864._%D0%90%D0%BB%D0%B5%D0%BA%D1%81%D0%B0%D0%BD%D0%B4%D1%80_%D0%93%D0%B8%D0%BD%D0%B5._%D0%A1%D0%B2%D1%8F%D1%82%D0%BE%D0%B3%D0%BE%D1%80%D1%81%D0%BA%D0%B8%D0%B9_%D0%BC%D0%BE%D0%BD%D0%B0%D1%81%D1%82%D1%8B%D1%80%D1%8C_%D0%B2_%D0%A5%D0%B0%D1%80%D1%8C%D0%BA%D0%BE%D0%B2%D1%81%D0%BA%D0%BE%D0%B9_%D0%B3%D1%83%D0%B1%D0%B5%D1%80%D0%BD%D0%B8%D0%B8.jpg',checked},
    fedCave:{file:'fedCave.jpg',size:[1448,2312],title:'The chalk cliff with the church of St Nicholas',maker:'Photographer unidentified',date:'19th century',collection:dedov,alt:'A church on a spur of white rock stands out against trees. Far below it a roof is reflected in the dark water.',licence,url:'https://commons.wikimedia.org/wiki/File:%D0%9C%D0%B5%D0%BB%D0%BE%D0%B2%D0%B0%D1%8F_%D1%81%D0%BA%D0%B0%D0%BB%D0%B0_%D1%81_%D0%9D%D0%B8%D0%BA%D0%BE%D0%BB%D0%B0%D0%B5%D0%B2%D1%81%D0%BA%D0%BE%D0%B9_%D1%86%D0%B5%D1%80%D0%BA%D0%BE%D0%B2%D1%8C%D1%8E.jpg',checked},
    fedSkete:{file:'fedSkete.jpg',size:[1464,2184],title:'The skete of St Arseny',maker:'Colour lithograph, artist unidentified',date:'19th century',collection:dedov,alt:'Tall pines rise far above the roofs of the little houses. Further back in the trees stands a pale church.',licence,url:'https://commons.wikimedia.org/wiki/File:%D0%A1%D0%BA%D0%B8%D1%82_%D0%A1%D0%B2%D1%8F%D1%82%D0%BE%D0%B3%D0%BE_%D0%90%D1%80%D1%81%D0%B5%D0%BD%D0%B8%D1%8F._%D0%9B%D0%B8%D1%82%D0%BE%D0%B3%D1%80%D0%B0%D1%84%D0%B8%D1%8F.jpg',checked},
    fedDoor:{file:'fedDoor.jpg',size:[1268,2148],title:'Entrance to the church of St Anthony and St Theodosius',maker:'Photographer unidentified',date:'19th century',collection:dedov,alt:'A path between crosses leads to a dark opening. Both doors stand wide. Images of saints flank the entrance.',licence,url:'https://commons.wikimedia.org/wiki/File:%D0%92%D1%85%D0%BE%D0%B4%D0%BD%D0%B0%D1%8F_%D1%87%D0%B0%D1%81%D1%82%D1%8C_%D1%86%D0%B5%D1%80%D0%BA%D0%B2%D0%B8_%D0%BF%D1%80%D0%B5%D0%BF%D0%BE%D0%B4%D0%BE%D0%B1%D0%BD%D1%8B%D1%85_%D0%90%D0%BD%D1%82%D0%BE%D0%BD%D0%B8%D1%8F_%D0%B8_%D0%A4%D0%B5%D0%BE%D0%B4%D0%BE%D1%81%D0%B8%D1%8F.jpg',checked},
    fedHerman:{file:'fedHerman.jpg',size:[396,660],title:'Archimandrite Herman, superior of the Holy Mountains',maker:'Maker unidentified',date:'late 19th century',collection:'From S. V. Gorokhov, Подвижник Святых Гор старец Софроний, St Petersburg, 2004 · Wikimedia Commons',alt:'In an oval a man in a dark monastic veil, two crosses hanging just below his white beard.',licence,url:'https://commons.wikimedia.org/wiki/File:%D0%9D%D0%B0%D1%81%D1%82%D0%BE%D1%8F%D1%82%D0%B5%D0%BB%D1%8C_%D0%A1%D0%B2%D1%8F%D1%82%D0%BE%D0%B3%D0%BE%D1%80%D1%81%D0%BA%D0%BE%D0%B9_%D0%A3%D1%81%D0%BF%D0%B5%D0%BD%D1%81%D0%BA%D0%BE%D0%B9_%D0%BF%D1%83%D1%81%D1%82%D1%8B%D0%BD%D0%B8_%D0%B0%D1%80%D1%85%D0%B8%D0%BC%D0%B0%D0%BD%D0%B4%D1%80%D0%B8%D1%82_%D0%93%D0%B5%D1%80%D0%BC%D0%B0%D0%BD_(%D0%9A%D0%BB%D0%B8%D1%86%D0%B0).jpg',checked}
  },
  books:{
    'holy-fools':{title:'Holy Fools in Byzantium and Beyond',by:ivanov,genre:'Commentary',scope:'A cultural history · Egypt, Byzantium and Russia',
      note:'How long was it before anyone thought Paul was describing a particular way of life? I would begin with Ivanov’s distinction between the words in the letter and the appearance of the holy fool as a character in a story. Keep a place for the people who tell the story. What do they think it possible to know about someone else’s intention to look a fool?',
      editions:[
        ['fedBook','Ask for Simon Franklin’s English translation, Oxford, 2006. The library link is a way to look for the work. I have checked the record and the argument of the first chapter’s abstract, without access to the whole book.'],
        ['fedChapter','For the distinction about Paul see the abstract of the opening chapter. Access varies.']
      ]}
  },
  extras:{
    'fed-tea':{person,title:'The bishop pours tea',reading:{source:'ioSonA',span:'1882 · pp. 469–470 and note',anchor:'page=469',minutes:4,local:['spiritual-son',14,14],
      cue:'Read from the introduction of Feodor Sharonin to the footnote about a monastery in Palestine. Watch for the change in the bishop’s understanding of what his guest can do.',
      references:[['fedLight','The story in a sermon · 24 September 2008',feast]]},
      note:'The two men can speak as equals, says the writer. Does the bishop have a way of finding out whether that is true?'},
    'fed-forge':{person,title:'First to arrive and last to leave',reading:{source:'ioTobias',span:'Старцы, братия и чин монастыря · at notes 16 and 17',anchor:'_ednref16',minutes:3,
      cue:'Start at Игумен Дорофей. Read two paragraphs, the smith and his assistant. Stop at the second death in old age. Then follow the little 17 to the editor’s note.',
      lead:'Tobias tells us what the men were called when he came to the monastery. The smith is still Dimitri. His assistant, who will become the monk Theophil, is Feodor. Even the superior would need to reckon with the smith if he wanted his assistant for another job.',
      references:[['ioTobias','How to find the account of Feodor in the Paterikon','_edn17'],['ioTobias','The next offices held by the blacksmith','_edn16']]},
      note:'Which part of the description could you have given if you yourself had been at the forge for a week? Where would you need to ask someone else?'},
    'fed-friday':{person,title:'The joke on Great Friday',reading:{source:'ioJohnLong',span:'V · from Затворник, много слышавший to глубокое уважение',anchor:friday,minutes:3,
      cue:'One paragraph from the meeting to the deep respect of John for Fedya. Then look at the first two sentences of the next paragraph. How long does the writer say Fedya survived John?',
      lead:'John the Recluse meets the blacksmith’s assistant on the way to his attendant’s cell. He knows which words the man hates. Fedya asks John to remember who died today and for whom.',
      second:{source:'fedFriday',span:'Holy Friday · Matins and the Hours',cue:'Read from the first of the twelve Gospels through the paragraph on the Hours. Whose voice will you hear several times?'}},
      note:'A day when John comes out of seclusion. The person he meets reminds him of something he ought to know better than anyone.'},
    'fed-january':{person,title:'The name that outlasted the visit',reading:{source:'ioJanuary',span:'30 January · Феофил Святогорский · entry marked 27',anchor:'0_32',minutes:12,
      cue:'Read the whole entry, from the family name Sharonin to the brothers’ remembrance. Stop before the next heading, Блаженный Федор Федорович. Who goes out to the farm to see Fedya?',
      lead:'A short Life in Russian, closely related to the sketch of Ioannikios. Includes violence, severe privation and a death. For a gentler way to meet the novice turn to the memoir of Tobias.',
      references:[['ioTobias','Tobias on Feodor at work','_ednref17'],['ioSonA','A different account of the visit · p. 474','page=474']]},
      note:'Who disappears from the story once it is a Life in a calendar? Look up the visit in the journal too.'},
    'fed-names':{person,title:'Gold in the furnace',reading:{source:'fedCompany',span:'Тропарь and Кондак · tones 4 and 1',anchor:hymns,minutes:3,
      cue:'Near the end of the account read the two hymns. Stop just before Молитва. Listen for the change from the heat of the furnace to the growth of lilies.',
      lead:'The troparion, a short hymn for the feast, places lamps on a stand. The second hymn, the kontakion, finds a place for both gold and flowers. Both end by asking something of the people they honour.',
      references:[['fedMinutes','The decision on the hymns · 28, below the list of names',synod]]},
      note:'See how much room there is in those few lines for men who hardly spoke and men who were daily asked to speak.'},
    'fed-corinth':{person,title:'The hands of the apostles',reading:{source:'fedPaul',span:'1 Corinthians 4.9–14',anchor:'54004009'+webText('God has exhibited us apostles'),minutes:2,
      cue:'From Paul’s account of a public spectacle to the first line about his beloved children. Set a finger on each use of the word “we”. When does he return to “I”?',
      references:[['fedPaul','The editors on Paul’s use of irony','54004009-1']]},
      note:'Both the one who jests and the one made to look ridiculous could take this passage to heart. What would it cost each of them?'}
  },
  people:[{
    id:person,name:'Theophil of Sviatohirsk',aliases:['Fedya','Feodor Sharonin','Fyodor Sharonin','Fedor Sharonin','Theophilus of Svyatogorsk','Theophilos of the Holy Mountains','Theophil the Fool for Christ','Feofil Svyatogorsky','Федя','Феодор Шаронин','Феофил Святогорский','Феофіл Святогірський','Феофіл Шаронін'],
    dates:'Died 1868 (according to the monastery)',century:19,region:'Eastern Europe',place:'Sviatohirsk on the Donets, Ukraine',setting:'Eastern Orthodox',states:['Monk','Fool for Christ','Blacksmith’s assistant'],art:'fedGine',extended:true,
    themes:['Holy folly','Manual labour','Obedience','Friendship','Silence','Discernment','Illness','The cross','Intercession'],
    recognition:[
      ['Eastern Orthodox','fedMinutes','Ukrainian Orthodox Church · local glorification authorised 8 May 2008, no. 38, decision 26, sixteenth name',synod],
      ['Eastern Orthodox','fedRoll','Commission for canonisation · no. 121, Theophil (Sharonin), monk and fool for Christ',webText('Шаронін')],
      ['Eastern Orthodox','fedLife','The Lavra · 30 January, observed on 12 February in the present civil calendar. Together with the other fathers on 11/24 September.']
    ],
    discovery:'At the monastery he works the bellows. In the two Lives of his friends he gives a priest the wrong name and brings a recluse to his knees.',
    title:'A name for his visitor',
    scene:'There is a man in the infirmary who can barely lift himself from the bed. At the sight of a priest bringing him treats his face changes. He still insists on calling his friend a deacon.',
    question:'Who can tell when it is a kindness to call a man by the wrong name?',
    reading:{source:'ioSonA',span:'1882 · p. 474 and footnote',anchor:'page=474',minutes:3,local:['spiritual-son',18,18],
      cue:'Read the visit and the long footnote to the end. Notice who claims to have seen the man smile. Keep the date in mind.'},
    sections:[
      ['Before either of them knew',
        'The odd thing about the name is that it was wrong twice. Long before Ioannikios became a priest, Fedya had called him the deacon of Novoselovka. He was a monk without much schooling. He had never set foot in the village. He asked Fedya what he meant. Fedya laughed and put the name into the future.',
        'In August 1857 a bishop needed a deacon. Read [the account of the appointment](#/read/spiritual-son-11) if you can spare a few minutes. A man comes to the door. Ioannikios, certain he is being teased, has to be persuaded to go and see the superior. When he is asked to stay on at the new church the name comes back to him.',
        'The author, Andrei Kovalevsky, understands this as a gift of seeing ahead. Perhaps the most interesting question to put to the story is why the name should have been of any use once it had come true. The village appointment was brief. At the bedside a title long out of date can still tell the priest something quite exact about his friend. Fedya knew Ioannikios when the monk could hardly believe he had been called.'
      ],
      ['What was heard in the forge',
        'Hieromonk, the title Ioannikios eventually bore, tells us that a man is both priest and monk. To find out what to call his friend we have to look under the line at the bottom of the page. Feodor Sharonin, from the townspeople of Sevsk in the province of Oryol, had received the monastic mantle in secret. His name was Theophil. We do not learn when.',
        'A young man who came to the Holy Mountains with his father in January 1852 remembered the two men at the forge. The smith, still called Dimitri when he arrived, would become Father Dorotheos and in time treasurer of the monastery. His assistant Feodor always came first to work and went home last. In his free time he could be found in church.',
        'In the memoir, written many years afterwards, [Tobias says what Feodor’s folly consisted in](#/read/fed-forge). He said nothing to anybody. Yet Kovalevsky has a bishop send for Fedya for the sheer pleasure of his sharp talk. Was the smith’s assistant silent for a time? Did Tobias know him less well than he supposed? Even to say that he was silent at work and talkative over tea is to supply an explanation which neither writer gives.'
      ],
      ['Tea and a bowl of wine',
        'Kovalevsky does agree with Tobias on one point. If you wanted Fedya for anything you had better ask the smith. [Philaret, bishop of Kharkiv](#/read/fed-tea), discovered this over a cup of tea. Fedya declined to drink it until Dorotheos gave his blessing. The bishop could have taken offence. Instead he was delighted to have discovered another Dositheos.',
        'It helps to know that the earlier Dositheos served in an infirmary in Palestine and that his elder too was named Dorotheos. This one, the teacher of Gaza, once suggested to his young assistant that he needed [a bowl of strong wine](#/read/dositheos-6). He was making fun of his way of shouting. Dositheos hurried off, came back with bread as well as wine and asked for a blessing. The teacher had to explain the joke.',
        'What a grave responsibility it would be to have a word taken as seriously as that. Turn back a page. This same teacher asks the dying young man about the prayer he has always on his lips. At last the answer comes that he can no longer manage it. [Then leave it](#/read/dositheos-5), Dorotheos tells him. He can remember God present with him.',
        'Kovalevsky thinks the trust Fedya placed in the smith reached even to handling red-hot iron and going days without food. A preacher at the monastery in 2008 says the iron did him no harm. Leave the marvel with the tellers. A blessing cannot make dangerous work safe. To take charge of someone who trusts you is to take care that they can eat, rest, refuse and ask for help.'
      ],
      ['A day for a joke',
        'Some brothers had discovered how quickly they could make Fedya angry by telling him he would die. Kovalevsky reports a reply that sounds like the beginning of a verse of Psalm 118. He is going to live. He also reports that Fedya hit them hard. There are injuries here in both directions. The little exercise of finding the rest of the verse is worth doing. What does the singer want his life for?',
        'On Great Friday, the Friday of the Passion, [John the Recluse tries the joke](#/read/fed-friday). In the longer Life of John, also by Kovalevsky, Fedya looks at him quite seriously. Does a man of prayer need reminding of the death their Saviour suffered on the cross for them, sinners as they are, today? John weeps, falls at Fedya’s feet and asks him to forgive him. Afterwards he puts Fedya above himself.',
        'At Orthodox Matins for this day there are twelve Gospel readings. The Passion is heard again at the Hours. The account does not say which service John has just left. But imagine hearing the death of Christ recounted so many times and then, outdoors between church and cell, being told the meaning of the word today.',
        'If Christ died for both men, the life of the one I want to make ridiculous has cost him as much as mine. The man now at Fedya’s feet must ask something of him that even the most attentive hearing of the Gospels cannot get for him. Will you forgive me? The narrator tells us no more of Fedya’s reply.'
      ],
      ['Who was at the bedside?',
        'We have a difficulty with the visit. Fedya had spent about a year in the infirmary with trouble in his legs and had begun to walk again. On 30 January 1868, according to the note on the page you have just read, he said goodbye to the brothers after prayers and disappeared. They found him dead under a pine in the forest. The monastery gives that January day as the date of his death.',
        'But [in the next instalment](#/read/io-meeting) Kovalevsky gives September 1868 for his own first meeting with the priest. And in the Life of John he says that Fedya outlived John by over a year, although he gives John’s death as 11 August 1867 and Fedya’s departure from the infirmary as the following January. These dates will not fit. There is no good reason to choose which one to change.',
        'Read the end of [the January account of Fedya](#/read/fed-january). The story is very close to Kovalevsky’s. The priest still goes to the farm with good things for his friend. The old name survives. The visitor who says he went with the priest has disappeared and so have the words of welcome. Much as I want to hear them, I could not offer them to you as the words of a dying man securely taken down by a witness.'
      ],
      ['One more than the list',
        'On 8 May 2008 the Holy Synod of the Ukrainian Orthodox Church authorised the local veneration of sixteen people from the Holy Mountains. Theophil stands last, the only one under the heading of fools for Christ. The service of glorification took place on 12 July. Look at the monastery’s list for their common feast in September and you will find seventeen. John the Recluse had been glorified in 1995. The men who met on Great Friday are remembered together.',
        'The words for a fool for Christ recall Paul writing to people who considered themselves wise. Look at [the next two verses](#/read/fed-corinth). Here is the manual work. But where we might expect Fedya’s answering blow there is a blessing. I find this a more difficult passage about the blacksmith’s assistant than any of the stories of what he could do with iron.',
        'When I read [the hymns for the seventeen](#/read/fed-names) I think of God at the forge. Men who followed Christ in very different ways have been tried like gold in a furnace. The men themselves are asked to pray for a monastery, a town and its people. Among those to whom you can now address such a request is the man whom Tobias could never remember speaking.'
      ]
    ],
    response:'Think of an old joke whose chief pleasure has been the certainty of someone’s response. If it was your joke, could you let it die? Is there someone whose forgiveness you could ask in private, leaving them free to answer in their own time?',
    evidence:[
      ['ioSonA','The name and the village · 1882, p. 470.','page=470'],
      ['ioSonA','The messenger, the ordination and who asked him to stay · pp. 473–474.','page=473'],
      ['ioSonA','The bedside, the farewell and the name in religion · p. 474 and footnote.','page=474'],
      ['ioSonA','Sevsk, the forge and the bishop · pp. 469–470.','page=469'],
      ['ioTobias','The journey and arrival on 4 January 1852.',webText('первый день нового 1852 года мы были в дороге')],
      ['ioTobias','Two portraits at notes 16 and 17. The preface is dated 22 April 1915.','_ednref16'],
      ['ioMemoIntro','Merenkova on the manuscript and the man who wrote it.'],
      ['doroO','Dositheos in Palestine and his teacher. The reference to 19 February in Kovalevsky’s footnote.'],
      ['dos389','The anonymous Life of Dositheos sections 14 and 17. The repeated question and the beginning of the joke.'],
      ['dos390','The explanation about shouting · end of section 17.'],
      ['fedLight','Metropolitan Arseny on the smith’s blessing and the hot iron, 24 September 2008. A much later telling.',feast],
      ['ioPs118','Psalm 118.17 · the end of the verse.','23118017'],
      ['ioJohnLong','V · Fedya’s answer on Great Friday. The next paragraph gives the interval between the two deaths.',friday],
      ['fedFriday','The readings at Matins and the Hours.'],
      ['ioSonB','September 1868 · the opening paragraph of the meeting, 1883, p. 50.','page=50'],
      ['ioJohnC','John’s date of death in the first line.'],
      ['ioJanuary','The entry for 30 January. Read the last two paragraphs. A related text, no second witness to the conversation.','0_32'],
      ['ioTobias','For the name, the date of death and the Paterikon see the modern note 17.','_edn17'],
      ['fedLife','The closing paragraphs give the two commemorations at the monastery.'],
      ['fedMinutes','The Synod’s decision · 26, 28 and 30.',synod],
      ['fedGlory','The rite at the Liturgy on Saturday 12 July.',church],
      ['fedCompany','John and the sixteen. See Theophil at no. 17.',webText('Помимо 16-ти подвижников благочестия')],
      ['fedPaul','1 Corinthians 4.9–14. Both manual work and the answer to ridicule occur in verse 12.','54004009'],
      ['fedCompany','Troparion and kontakion. The metal and the flowers are in the second hymn.',hymns]
    ],
    books:['spiritual-son','sviatohirsk-tobias','sviatohirsk-john','sviatohirsk-paterikon','dositheos','holy-fools'],
    deeper:['sviatohirsk-tobias','Read the few lines on the smith and his helper in the monastery memoir. Who besides the man at the bellows would have to be obedient if Tobias is right about the superior?','fed-forge'],
    next:['therese','Another walk with someone whose legs will scarcely carry her. At Lisieux we know just what the helper saw when she looked down. What could she have seen from the other side?']
  }]
} satisfies Batch
