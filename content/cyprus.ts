import {s, sequence, webText, type Batch} from './batch.ts'

const k='neophytos', name='Neophytos the Recluse', b='enclosure', book='The Making of a Saint'
const t='neoTranslation', gr='enclosureOriginal', f='frankika', d='neoDepartment', life='neoMonastery', cy='neoCyprus'
const tr='Catia Galatariotou', monastery='Monastery of St Neophytos, Paphos', nab='New American Bible, Revised Edition · USCCB'
const page=(p:number)=>'page='+(p+52)
const at='67002014'+webText('What good is it, my brothers')
const hear='51005025'+webText('when the dead will hear the voice of the Son of God')

export default {
  sources:{
    [cy]:s('Ο Άγιος Νεόφυτος, ο Σεφέρης και η ελληνορθόδοξη παράδοση της Κύπρου','Konstantinos Cholevas','Apostolos Varnavas, official periodical of the Church of Cyprus, 85, January–February 2024. See the first paragraph, PDF p. 121.','https://churchofcyprus.org.cy/wp-content/uploads/2024/03/1.-%CE%91%CE%A0.-%CE%92%CE%91%CE%A1%CE%9D.-%CE%99%CE%91%CE%9D.-%CE%A6%CE%95%CE%92%CE%A1.-2024.pdf','Free','Greek'),
    [life]:s('Ο Ἁγίος Νεόφυτος',monastery,'The monastery’s own account, from his birth in Lefkara to the history of the community.','https://www.stneophytos.org.cy/index.php/agios-neofytos','Free','Greek'),
    neoChronology:s('Σταθμοί ιστορικής διαδρομής',monastery,'Dates in the history of the monastery. See 1183 and 1750.','https://stneophytos.org.cy/index.php/iera-moni/stathmoi-istorikis-diadromis','Free','Greek'),
    [d]:s('Tala, Engleistra of Saint Neophytos, sanctuary, ceiling of cave, wall painting','Department of Antiquities, Republic of Cyprus','Theodore Apsevdis, 1183. Saint Neophytos with Michael and Gabriel. Open University of Cyprus, BYZART, via the University of Bologna. Record 20.500.14008/27972.','https://historica.unibo.it/entities/publication/c422550d-9c8f-484e-ae97-f533f54c99d8','Free','English','2026-12-28'),
    [gr]:s('The “Ritual Ordinance” of Neophytus','F. E. Warren, ed.','Archaeologia 47, 1882, pp. 1–40, DOI 10.1017/S0261340900011802. Large scan of the volume, about 116 MB. Add ten to a printed page for the file page.','https://archive.org/download/sim_archaeologia-tracts-relating-to-antiquity_1882_47/sim_archaeologia-tracts-relating-to-antiquity_1882_47.pdf','Free','Greek'),
    [t]:s('Testamentary Rule of Neophytos for the Hermitage of the Holy Cross near Ktima in Cyprus',name,tr+', tr., in John Thomas and Angela Constantinides Hero, eds., Byzantine Monastic Foundation Documents IV, Dumbarton Oaks, 2000, no. 45, pp. 1338–73. PDF on the Internet Archive, 22 MB. Add 52 to a printed page.','https://archive.org/download/thomas-hero-byzantine-monastic-foundation-documents/Thomas_Hero_Byzantine%20Monastic%20Foundation%20Documents.pdf'),
    neoCoureas:s('The Foundation Rules of Medieval Cypriot Monasteries','Nicholas Coureas','Makhairas and St Neophytos. Cyprus Research Centre, Nicosia, 2003, ISBN 9963080804. Listed by Moufflon Bookshop.','https://moufflon.com.cy/product/the-foundation-rules-of-medieval-cypriot-monasteries-makhairas-and-st-neophytos/','Purchase'),
    neoCollected:s('Συγγράμματα Αγίου Νεοφύτου',monastery,'List of the volumes. The Rule, edited by I. E. Stephanis, shares volume II (1998) with the catecheses, edited by V. K. Katsaros.','https://stneophytos.org.cy/index.php/ekdoseis/syggrammata-agiou-neofytou','Uncertain','Greek'),
    neoRevised:s('Αγίου Νεοφύτου Συγγράμματα',name,'The monastery’s page for the revised electronic edition by I. E. Stephanis. Choose ΕΡΓΟ for the text, part I.3, pp. 12–37 of the 980-page PDF on Google Drive.','https://www.stneophytos.org.cy/index.php/ekdoseis/13-ekdoseis/121-agiou-neofytou-syggrammata-tomoi-a-st','Free','Greek'),
    [f]:s('Τυπικὴ Διαθήκη','École française d’Athènes · Frankika','Manuscript, editions, translations and scholarship.','https://frankika.efa.gr/index.php/en/node/17955','Free','French'),
    neoMS:s('The Typicon of St Neophytos the Recluse','A. G. Leventis Foundation','On the conservation of the small volume at Edinburgh and the signatures in the hand of the founder.','https://www.leventisfoundation.org/heritage-conservation/the-typicon-of-st-neophytos-the-recluse'),
    neoMaking:s(book,tr,'The Life, Times and Sanctification of Neophytos the Recluse. Cambridge University Press, 1991, ISBN 9780521390354. Preview of the later printing at the beginning of chapter 1. Availability varies by location.','https://books.google.com/books?id=QUDFu-JTIPMC&pg=PA13','Preview'),
    neoEducation:s('Education · The Making of a Saint',tr,'Cambridge University Press. Google Books preview at p. 153 in the later printing.','https://books.google.com/books?id=QUDFu-JTIPMC&pg=PA153','Preview'),
    neoBibliography:s(book,tr,'1991 edition. Contents and bibliographical record on Google Books. Try Find in a library.','https://books.google.com/books/about/The_Making_of_a_Saint.html?id=jeWG1nk0Gf8C','Borrow'),
    neoJames:s('James 2','Letter of James',nab,'https://bible.usccb.org/bible/james/2'),
    neoJohn:s('John 5','Gospel according to John',nab,'https://bible.usccb.org/bible/john/5')
  },
  art:{
    [k]:{file:'neoS.jpg',size:[531,767],title:'Neophytos between the archangels',maker:'Theodoros Apsevdis',date:'1183',collection:'Detail, sanctuary ceiling, Enkleistra of St Neophytos, Tala, Cyprus',licence:'Public domain · reproduction by Tzim78 on Wikimedia Commons',url:'https://commons.wikimedia.org/wiki/File:Theodore_Apsevdis_Fresco.png',checked:'2026-12-26',alt:'Neophytos faces us with his hands crossed over his breast. A hand comes to rest on each shoulder. Behind him, two wings open against blue.'}
  },
  books:{
    [b]:{title:'The Testamentary Rule',by:name,genre:'Own words',art:k,scope:'A life told to the brothers who will inherit a cave, a church and a difficult garden',
      note:'Read the adventure in chapters 3–5 before you consult the introduction. Then try to picture who had to get up in the night or go hungry for the life he wanted to be possible. The guide follows the whole surviving Rule in Galatariotou’s English, including the canons, verses and the scribe’s last word. The gaps belong to the transmission of the text.',
      editions:[
        [t,'Start at the table on printed p. 1348, file p. 1400. This translation uses the 1969 Greek text of Ioannes Tsiknopoullos with corrections. For the introduction go back ten pages. The notes begin on p. 1370.',page(1348)],
        [gr,'The five short readings here are newly translated from this older printing. Start at the fourth chapter, printed p. 12. Expect differences in wording and divisions.', 'page=22'],
        ['neoCoureas','A second English version to order if you want to read the Rule alongside another Cypriot foundation. Use the ISBN. Catalogues vary on pagination and series number.'],
        ['neoRevised','For readers of Greek. In Τυπικὴ Διαθήκη the table is on p. 13, the hunt for bees on p. 16, the garden on p. 26, the signal on p. 30 and the tomb on pp. 36–37. The volume of critical notes is separate.'],
        ['neoCollected','For the printed Greek volume, look under ΤΟΜΟΣ Β΄. The page identifies the editors. Enquire about availability.'],
        ['neoMS','To see how little space his last will occupies. There is a link to a digital version of the manuscript.'],
        [f,'For the Edinburgh shelfmark and the history of the printed editions.']
      ]},
    'making-neophytos':{title:book,by:tr,genre:'Life',art:k,scope:'A full historical study of the recluse, his world and how his sanctity came to be recognised',
      note:'Begin with the short account on pp. 13–18, then turn to p. 153. The adult who had to learn his letters is by now an author who knows how to tell that story. What can a historian learn by listening to him tell it several times?',
      borrow:'For a rare chance to read a medieval recluse’s own interpretation of his life and see what a scholar can ask even when almost all the evidence comes from him.',
      editions:[['neoMaking','Try the opening on p. 13. Notice where the historian says the material comes from.'],['neoEducation','Compare the start of the discussion of his education.'],['neoBibliography','For the full study, request the Cambridge volume under Catia Galatariotou. The catalogue has two spellings of her name.']]}
  },
  guides:{
    [b]:[
      ...sequence(t,'A place of rest',[
        ['Another testament','pp. 1348–49 · table, opening and chapters 1–2',6,'Start under Translation. He has already made a rule once. Count the years that made the earlier one inadequate. Stop at the heading of chapter 3.','He wants to remember death and still asks to be allowed to die gently. What difference does it make that he asks this of someone who has died?',page(1348)],
        ['A stranger at home','pp. 1349–50 · chapter 3',4,'Attend to the man at his father’s door. Stop after the marriage arrangements are undone.','We have his own memory of wanting to follow a beggar. Whose memories of the broken engagement have we lost?',page(1349)],
        ['Following the bees','pp. 1350–51 · chapter 4',6,'Read the whole search from the vineyard to the birds in Cyprus. The local versions of two passages are in the study.','Whose small intervention makes the last part of his journey possible?',page(1350)],
        ['The voice and the bishop','pp. 1351–52 · chapter 5',5,'Keep apart the two accounts of hearing a voice. Beside the time spent in cutting out the tomb and setting up the altar, put the years the bishop spends on him.','Which summons is he still unable to interpret? What did it cost to answer the other man?',page(1351)]
      ]),
      ...sequence(t,'Who else can live here?',[
        ['The cost of quiet','pp. 1352–53 · chapters 6–10',6,'Only the title survives for chapter 6. Listen for the people who think the little community should be bigger. Go through the concession on land and animals in the wake of the Latin conquest.','Who bears the cost if the founder holds to the first arrangement?',page(1352)],
        ['Make sure everybody is there','pp. 1354–56 · chapters 11–13',8,'Find the three days on which the Rule is to be read aloud. Hear the small request tucked into the much firmer language about prayer. Go on past the list of books to the end of the exhortation.','Why read the very words you are reading when no brother is absent? Think of the person who arrived last.',page(1354)],
        ['A vacancy for a solitary','pp. 1356–58 · chapters 14–16',8,'Read the prayer for the man chosen. Set the warning about hearing confessions before one is ready beside the offer to Isaiah in chapter 16.','How much liberty does the founder give his nephew to decline?',page(1356)],
        ['A river and a boundary','pp. 1358–60 · chapters 17–20',6,'The text of 17 and the start of 18 are lost. From the flood, go on to the exclusion of women, then to the account of a gate built twice. Return to the gate later, in canon 18.','The first version of the gate had seats. Who can sit down now?',page(1358)],
        ['No alterations','pp. 1360–61 · chapters 21–22',5,'Read from the question of whom to confess to through the bishops’ confirmations and the warning to those who might strike things out.','Compare his own freedom to change the first Rule in chapter 1 with the position of the brothers after his death.',page(1360)]
      ]),
      ...sequence(t,'The colours of a face',[
        ['What the varnish does','pp. 1362–64 · chapter 23, opening, list and C1–7',6,'Read how a painter works. Then listen for the board calling to prayer or to table. Leave the severe rule about sleep and food within the history of this community.','If Christ restores the image, what does Neophytos think a set of instructions can do?',page(1362)],
        ['The cell door opens','pp. 1364–66 · C8–16',7,'The conquest comes back into view. Mark the allowances for illness or age, the search for private stores of food and the account of a small group drinking together. There is a break in C14.','Who needs protection from a clique? Who needs protection from inspection?',page(1364)],
        ['A key of gold','pp. 1366–67 · C17–20 and summary in verse',6,'Try to hear the echo of chapter 19 in C18. Pass from the limits on alms to the account of love in C20. Read his own short version of all twenty.','What would the person refused at the gate hear in his account of the love that took flesh?',page(1366)],
        ['Receiving a letter','pp. 1367–69 · selection from Basil, CB1–12 and the broken memorandum',4,'Begin under the heading after the verses. Read the dozen canons he draws from a collection ascribed to Basil, then the fragment about release. Stop at chapter 24.','Read CB5 as someone waiting for a letter. How much power has been entrusted to one man?',page(1367)],
        ['Keep the little body still','pp. 1369–70 · chapter 24 to the end',6,'Follow the work on the wall. Read through the last prayer and both names at the foot of the document. Stop before the notes, which run to p. 1373.','The man who wanted to be left alone asks to be remembered in the liturgy and his grave to disappear. How well do those two wishes go together?',page(1369)]
      ])
    ]
  },
  extras:{
    'neo-coins':{person:k,title:'They searched the seams',note:'The answer to a vision is followed by a return home, a refusal and a night in prison.',reading:{source:gr,span:'Chapter 4, printed p. 12 · from the six months away to the question of rest',anchor:'page=22',local:[b,1,1],minutes:2,cue:'Follow the money. At what point does he stop being able to choose his next destination?'}},
    'neo-river':{person:k,title:'The river comes back',note:'The word providence occurs twice in a few lines about a garden repeatedly washed out.',reading:{source:gr,span:'Chapter 18 · printed p. 21, from the overflow to the end of the chapter',anchor:'page=31',local:[b,2,2],minutes:1,cue:'Listen to the question he asks before he speaks of providence.'}},
    'neo-wood':{person:k,title:'One signal for two hungers',note:'A plank is struck. Is there a dish you particularly like today?',reading:{source:gr,span:'Chapter 23, canon 3 · printed p. 26',anchor:'page=36',local:[b,3,3],minutes:1,cue:'At which of the two meals could your neighbour eat your share? Read through the last line about missing church.'}},
    'neo-gate':{person:k,title:'Who goes away empty?',note:'Hear the canon about beggars in full. Then read the Letter of James with an ear for a single noun.',reading:{source:t,span:'Chapter 23, C18 · p. 1366',anchor:page(1366),minutes:3,cue:'Stay for his reason for refusing. With whose danger is he concerned?',second:{source:'neoJames',span:'James 2.14–17',anchor:at,cue:'What is added when James specifies a sister?'}}},
    'neo-voice':{person:k,title:'Until we hear him',note:'The last orders for a wall open into a reading of John’s Gospel.',reading:{source:gr,span:'Chapter 24 · printed p. 35, on closing the tomb',anchor:'page=45',local:[b,4,4],minutes:3,cue:'Who might need consoling about the wall? Stay with the future tense.',second:{source:'neoJohn',anchor:hear,span:'John 5.25–29',cue:'Read both verses 25 and 28. When does the hearing begin?'}}}
  },
  people:[{
    id:k,name,aliases:['Neophytus of Cyprus','Neophytos Enkleistos','Neophytos of Paphos','Neofytos','Νεόφυτος ο Έγκλειστος'],dates:'1134–after 1214',place:'Lefkara and Paphos, Cyprus',region:'Cyprus',century:12,setting:'Eastern Orthodox',states:['Hermit','Priest','Monk','Writer','Founder'],themes:['Silence','Scripture','Psalms','Prayer','Discernment','Visions','Manual labour','Creation','Almsgiving','Death','Resurrection'],art:k,extended:true,
    recognition:[['Eastern Orthodox',cy,'The official journal of the Church of Cyprus gives his two commemorations, 28 September and 24 January (PDF p. 121). The monastery records the finding of his tomb and the transfer of his body to its main church in 1750.','page=121']],
    discovery:'A recluse who left instructions for his own disappearance also left a remarkably exact account of the sounds, appetites and disputes of his household.',
    title:'Hunting for bees',
    scene:'He peers into holes in the rock all the way to the Jordan. What he wants is to find a man who has learnt to be still. He is prepared to stay and serve him. He comes back to Cyprus disappointed.',
    question:'How much of stillness depends on finding the right place?',
    reading:{source:gr,span:'Chapter 4, printed p. 12 · from his first letters to the end of the search by the Jordan',anchor:'page=22',local:[b,0,0],minutes:2,cue:'What has he learnt to carry with him while he is still tending the vines?'},
    sections:[
      ['Letters in a vineyard',
        'A boy from Lefkara envies the man who comes to his father’s door for bread. He longs to go off with him. By the time his family has arranged his marriage, he knows where he can hide. He makes for the monastery of St John Chrysostom. His family find him even there. When he is finally clear of the contract, the superior puts him to work on the vines.',
        'It takes the old man very little space to describe an immense change. At eighteen he could not read. By the time he left the vineyard he could pray his way through the whole book of Psalms without opening a book. He slips the news in between two jobs.',
        'This is how Neophytos wants his brothers to hear the story. He tells it long afterwards, in the Rule that disposes of his monastery. Among the possessions he lists for them are books he has written himself. When they read the Rule aloud together, a man who may have come in without a letter to his name will hear what happened to the founder.'],
      ['The price of a passage',
        'The word for the stillness he seeks is hesychia. One way of learning it would be to live with a man of prayer. At close quarters you can see what someone does with a restless hour, or how he answers an interruption. These are things even a diligent reader might miss.',
        'He finds nobody to follow. He reports a vision directing him elsewhere, to a place where the King will stamp the bread. His first guess at the place is refused. His second costs him his fare. At Paphos the guards arrest him as a runaway, take both his coins and feel along the seams of his clothes for more. In his account God directs the journey and the guards commit an injustice. He gives the theft its proper name.',
        'In 1159 he settles in a cave used by birds. He cuts a tomb and sets up an altar. He wants to be sure of communion in the body and blood of Christ. Now the bread in the vision begins to have a possible meaning for a reader. Neophytos also tells of a voice giving him two different lengths of time. He still has no idea what those words meant.'],
      ['The sound of wood',
        'For four years the bishop of Paphos presses him to become a priest and to take a disciple. Both things come to pass. More cells are cut into the cliff. Years later Neophytos makes another retreat higher up and calls it New Sion. Consider what the reader of the Rule can hear going on below.',
        'The same sort of board sounds for worship and for dinner. Everybody understands the haste of the man who might miss a favourite dish. Neophytos would like him to know the other hunger as intimately. He can even name the food. It is the act of giving glory to God.',
        'At the head of these canons he pictures a painter applying varnish. With the colours held together, the image can be seen in its beauty. All the words he has spent on his brothers will have been worth something if, by the grace of Christ, the likeness to God in a human face can shine through again.'],
      ['Outside the gate',
        'Then there is the face of the woman asking for necessities. He wants alms given at the outer gate. He expressly refuses them to her. Chapter 19 defends the enclosure as a safe harbour. Canon 18 goes further. He fears the looks a woman might cast inside. The brothers’ safety from temptation has become a claim on a hungry stranger.',
        'His last canon makes the love by which God became human the golden key to the rest. Try that key here. James names the sister as well as the brother who lacks food and clothing. Could a community have kept its solitude and made provision for her? We have the recluse’s estimate of the danger. What danger did she run going away empty?'],
      ['How to close a tomb',
        'On the ceiling of the sanctuary, two hands rest on his shoulders. The wings of angels rise on either side of him. He was alive when the work was done. Later he will ask the brothers to paint over the last opening into his tomb. Many visitors, he hopes, will pass without suspecting that anyone lies there.',
        'He insists that his little body likes quiet. It is a tender way to speak of the flesh after death, still in some sense able to enjoy the gift it enjoyed in life. Then he gathers words from John and Paul. The tombs are within earshot of the Son of God. The dead will get up to meet him.',
        'At the Jordan he went looking for somebody in a hole in the rock. Now he is content to be the one inside, waiting to be found.']
    ],
    response:'Think of a place in which you have managed to pray. Who made it possible for you to be undisturbed? If the same person is always at the gate, there may be a conversation to have about taking turns.',
    evidence:[
      [life,'Lefkara, the monastery at Koutzovendis and the date of the final Rule. The monastery reports no further activity after 1220. The firm date here is the colophon of 1214.'],
      [t,'Chapters 3–4, pp. 1349–51, and chapters 11–12, pp. 1354–55, on the public readings and the books.',page(1349)],
      ['neoEducation','On the recurrence of this memory in his own works, p. 153.'],
      [gr,'The search and the arrest, chapter 4, p. 12.','page=22'],
      [t,'Chapters 4–5, pp. 1350–52, on the visions, the birds, the altar and what remains obscure.',page(1350)],
      [t,'Chapter 15, p. 1357. His counsel for the next recluse includes psalmody, prayer and reading.',page(1357)],
      [t,'Chapter 5 on Bishop Basil Kinnamos, p. 1352. Compare the painter and the two meals in chapter 23, C1–3, pp. 1362–63.',page(1362)],
      [life,'Under 1197, the upper enclosure and its name.'],
      [t,'Chapter 19, p. 1359, and the account of the gates on p. 1360.',page(1359)],
      [t,'C18 and C20, pp. 1366–67. The questions about an alternative are ours.',page(1366)],
      ['neoJames','James 2.14–17.',at],
      [d,'For the position of the painting, its date and the two archangels. The photograph in this record shows the sanctuary ceiling. The detail here comes from a separate reproduction.'],
      ['neoChronology','See 1183 for the painter and 1750 for the later opening of the tomb.'],
      [t,'Chapter 24, pp. 1369–70. Read through the prayer and the note of Basil the scribe, 9 May 1214.',page(1369)],
      ['neoJohn','John 5.25–29. Compare 1 Thessalonians 4.16–17.',hear],
      ['ketPaul','1 Thessalonians 4.13–18.','60004013'+webText('We do not want you to be unaware')],
      [cy,'The feast days and the traditional date of death, 1220.','page=121']
    ],
    books:[b,'making-neophytos'],deeper:[b,'Read all of chapter 4, from the vines to the birds. In chapter 5 notice how many different ways another person can reach him.','neo-coins'],
    next:['antony','For Athanasius it is Antony himself who is the bee. He has found the neighbours he needs. See how the neighbours in their turn regard him.']
  }]
} satisfies Batch
