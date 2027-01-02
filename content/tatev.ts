import {s, webText as at, type Batch} from './batch.ts'

const name='Gregory of Tatev', id='gregory-tatev', church='Armenian Apostolic Church', city='Mother See of Holy Etchmiadzin'
const v='tatevSummer', q='tatevQuestions', t='tovmaOriginal', z='tatevMetsop', j='tatevJob'
const summer='Homilies · Summer Volume', ask='Book of Questions', history='History of Tamerlane and His Successors', job='Commentary on the Book of Job'
const write='Tovma of Metsop', fore='tovmaFirst', read='tovmaEnglish', road='tovmaFurther'
const reading='Robert Bedrosian, tr. New York, 1987. Attalus, Armenian Historical Sources. '
const original='https://books.google.com/books?id=ut0zAAAAMAAJ&pg=RA1-PA'
const pub='National Academy of Sciences of Armenia · Pan-Armenian Digital Library', churchus='Eastern Diocese of the Armenian Church of America'
const ed='New American Bible, Revised Edition. United States Conference of Catholic Bishops.'
const page=(n:number)=>'page='+n
const feast='tatevDay', datev='tatevChurch', first='tatevOriginal', away='tatevJourney'
const look=at('For an entire year'),sons=at('His orphaned students departed'), rivals=at('then secretly took him')
const job42='tatevPrayer', grain='tatevStore', spire='tatevTower', fish='tatevWaters', credit='tatevLend'
export default {
  art:{
    tatevClass:{file:'gt1449.jpg',size:[1244,1600],title:'Gregory among his students',maker:'Armenian illuminator',date:'in a manuscript of 1449, possibly an earlier leaf',collection:'Commentary on the Psalms · Kaffa, Crimea · Matenadaran, Yerevan, MS 1203 · via Wikimedia Commons',licence:'Public domain',url:'https://commons.wikimedia.org/wiki/File:Commentary_to_David%27s_psalms_-_portrait_of_Grigor_Tatevatsi_1449.jpg',checked:'2026-12-26',
      alt:'A teacher with a long white beard rests both hands on a staff. Smaller figures crowd under his elbows between two buildings with blue arches. One sits at his feet, chin in hand, with a red book in his lap.'},
    tatevTwo:{file:'gtArt.jpg',size:[350,567],title:'John of Vorotan and Gregory of Tatev',maker:'Armenian manuscript painter',date:'Fifteenth century',collection:'Via Hayazg and Wikimedia Commons · collection unidentified',licence:'Public domain',url:'https://commons.wikimedia.org/wiki/File:Hovhan_Vorotnetsi_and_Grigor_Tatevatsi.jpg',checked:'2026-12-26',
      alt:'An older teacher, seated above a younger man, raises his hand. The younger holds his cap by his shoulder and an open book in his lap. Golden domes rise over their heads.'}
  },
  sources:{
    [feast]:s('Commemoration of John of Odzun and Gregory of Tatev',city,'Notice accompanying the film. The date refers to a particular celebration.','https://www.armenianchurch.org/en/videos/commemoration-day-for-sts-john-of-odzun-and-gregory-of-tatev/3476'),
    [away]:s('Feast of St. Gregory of Tatev',city,'The pilgrimage to Tatev in Syunik.','https://www.armenianchurch.org/en/videos/feast-of-st-gregory-of-tatev2011/507'),
    [datev]:s('John of Jerusalem, John of Otzoon, John of Orotni and Gregory of Datev',churchus,'See the first and last lives. Here Gregory’s year of birth is 1346.','https://armenianchurch.us/the-saints/john-of-jerusalem-john-of-otzoon-john-of-orotni-and-gregory-of-datev/'),
    [t]:s(history,write,'Պատմութիւն Լանկ-Թամուրայ եւ յաջորդաց իւրոց. Karapet Shahnazarean, ed. Paris, 1860, pp. 34–35, second sequence of pages in this Google Books volume.',original+34,'Free','Classical Armenian'),
    [first]:s(history+' · at school',write,'Paris, 1860, pp. 50–52. The last page ends in the middle of the account of the assembly.',original+50,'Free','Classical Armenian'),
    [road]:s(history+' · the journey',write,'Paris, 1860, p. 53. Read from just after the date 868 in Armenian reckoning.',original+53,'Free','Classical Armenian'),
    [fore]:s(history+' · translator’s preface',write,reading+'On the author, the disorder of the narrative and the printed text.','https://www.attalus.org/armenian/tm1.htm'),
    [read]:s(history,write,reading+'See the passages numbered [23]–[25] and [39]–[41]. References beginning with g follow the Armenian. Graphic violence and starvation elsewhere on this page.','https://www.attalus.org/armenian/tm3.htm'),
    [z]:s(history+' · two deaths',write,reading+'At the very top of the page, through [42].','https://www.attalus.org/armenian/tm4.htm'),
    [v]:s(summer,name,'Seventy homilies from the Book of Homilies which Is Called Summer Volume. Vatche Ghazarian, tr. Introduction by Sergio La Porta. Mayreni, 2018. ISBN 9781931834131. '+pub+'.','https://arar.sci.am/Content/370031/2018.pdf'),
    tatevSummerRecord:s('Homilies',name,pub+'. Library record for the 2018 selection, supplied by Ghazarian.','https://arar.sci.am/dlibra/docmetadata?id=370031&showContent=true'),
    [q]:s(ask,name,'Volumes I–III. Dajad Davidian and Vatche Ghazarian, tr. Introduction by Sergio La Porta. Mayreni, 2019. ISBN 9781931834148. '+pub+'.','https://arar.sci.am/Content/370026/2019.pdf'),
    tatevQuestionRecord:s(ask,name,pub+'. Library record for the 2019 translation, supplied by Ghazarian.','https://arar.sci.am/dlibra/publication/399839/edition/370026/content'),
    [j]:s('Լուծմունք Յոբայ · '+job,name,'Elya Saribekyan, ed. Matenadaran, Yerevan, 2023. ISBN 9789939897288. '+pub+'.','https://arar.sci.am/Content/426226/GrigorTatevatsi.pdf','Free','Armenian'),
    [grain]:s('Genesis 41','Joseph in Egypt',ed,'https://bible.usccb.org/bible/genesis/41'),
    [fish]:s('Ecclesiastes 11','Qoheleth',ed,'https://bible.usccb.org/bible/ecclesiastes/11'),
    [credit]:s('Proverbs 19','Book of Proverbs',ed,'https://bible.usccb.org/bible/proverbs/19'),
    [spire]:s('Luke 13','Gospel according to Luke',ed,'https://bible.usccb.org/bible/luke/13'),
    [job42]:s('Job 42','Book of Job',ed,'https://bible.usccb.org/bible/job/42'),
    tatevViolence:s('Violence in the Monastery','David Zakarian','An Episode in the Relations between the Catholic and Apostolic Armenian Clergy in the Fourteenth Century. Journal of Eastern Christian Studies 73 (2021), 79–113. DOI 10.2143/JECS.73.1.3289367. Oxford University Research Archive. Use the section titles and appendices to follow the open manuscript. Its pagination differs.','https://ora.ox.ac.uk/objects/uuid%3A72f45d7d-3441-4759-80ba-1d27ca296a72'),
    tatevCatalogue:s('A Catalogue of the Armenian Manuscripts in the British Museum','F. C. Conybeare','London, 1913. No. 138, Or. 6798, pp. 329 and 338–340. University of Michigan copy via Google and Internet Archive.','https://archive.org/download/CatalogConybeare1913BritishMuseum/Catalog_Conybeare_1913_British_Museum.pdf','Free','English and Armenian'),
    tatevMet:s('Armenia · Art, Religion, and Trade in the Middle Ages','Helen C. Evans, ed.','Metropolitan Museum of Art, 2018. Catalogue entry 74, Commentary on the Psalms. In the museum PDF see file page 174.','https://www.metmuseum.org/met-publications/armenia-art-religion-and-trade-in-the-middle-ages')
  },
  books:{
    'tatev-history':{title:history,by:write,genre:'Testimony',art:'tatevTwo',
      editions:[[read,'An English translation by a historian. Begin with the failed intercession, then move down to the students arriving from another school.',look],[z,'The account continues here. Two teachers die on the same day.'],[fore,'The preface leads to the start of the history. Read Bedrosian on memory and the strange jumps in time first.'],[t,'The 1860 printing in Armenian. In this copy two different pages are numbered 34. Use the second.']],
      scope:'A student’s memories of his teacher within a history of invasion. Two selections and the journey are here in English. The longer pages contain descriptions of extreme violence.',
      note:'A terrible history in which we suddenly find ourselves in a classroom. The writer tells us when he is stepping out of sequence, and why. Follow him out and back, and find which detail about the end of his teacher’s life he had to tell twice.'},
    'tatev-summer':{title:summer,by:name,genre:'Own words',art:'tatevClass',scope:'The first 70 out of 184 summer homilies. Some, including XVI and XVII, are expressly by someone else.',
      editions:[[v,'Start with the complete sermon on dreams. Keep p. 70 to hand when you turn to the homily on farming at p. 177.',page(97)],['tatevSummerRecord','Library entry for the volume with the institutional call number.']],
      note:'Read as a teacher of preachers. How does he move from a biblical text to something the speaker could actually ask of a congregation? Notice both how hard he presses the poor and how much he expects of those who have enough to eat.',
      borrow:'For a glimpse of a medieval Armenian school, choose the Ghazarian. The preface explains the use of the sermons. The introduction follows both teacher and pupils from one place of refuge to the next.'},
    'tatev-questions':{title:ask,by:name,genre:'Own words',
      editions:[[q,'Start near the foot of p. 8. Keep the table of all ten volumes on p. xxviii and La Porta’s essay at p. xxxi within reach.',page(53)],['tatevQuestionRecord','Catalogue and imprint. The printed numbering begins afresh after the introduction.']],
      scope:'The first three volumes of ten in English. Includes harsh polemics, particularly against Muslims and Jews, and a substantial section on the theology of Dionysius.',
      note:'Begin where a pupil interrupts his teacher. Then try the bare question of how much God can be known on p. 42. Notice how much of the argument turns on the two words in this life.'},
    'tatev-job':{title:job,by:name,genre:'Own words',
      editions:[[j,'The 2023 edition with introduction and textual notes. For the comparison of Job with Christ turn to p. 220, file page 273.',page(273)]],
      scope:'An edition for readers of Armenian. For the biblical passage in English see Job 42 in the study.',
      note:'The second comparison on this page fits a lifetime of teaching into a few words. Job prays for his friends. Christ prays for those who crucify him. Read what God actually asks of the friends at the end of the book.'}
  },
  extras:{
    'tatev-witnesses':{person:id,title:'When pupils wanted to leave',note:'Accounts of religious coercion including violence. Tovma, a pupil of Gregory writing long afterwards, gives one account. Hear also a Catholic Armenian, and Gregory himself. The three tellings differ.',
      reading:{source:read,span:'The assembly at Aprakunik · between [g39] and [30]',minutes:8,anchor:at('He summoned all clerics and laymen'),cue:'In the paragraph after [g39] read what follows the summons to the square. Stop before [30]. Who is speaking for the accused?',
        second:{source:'tatevViolence',span:'Appendices I and II of the article',cue:'On the Oxford record, open the accepted manuscript. Read the English column in Appendix I. In II follow the account of the capture and flight of the students. Consult section 6 for the historian’s judgement.'}}},
    'tatev-school':{person:id,title:'The last name on the list',note:'The witness gives Gregory two comparisons. At first, an orator. Now the saint associated with the conversion of Armenia. Read the list as far as the name of the author himself.',
      reading:{source:first,span:'pp. 50 and 51 · two excerpts',minutes:2,local:['tovma',2,3],cue:'Who is being taught here? Listen to the way Tovma refers to the teacher they have lost. For the rest of the school, read the longer English version.',
        second:{source:read,span:'From the arrival of the orphaned students to [41]',anchor:sons,cue:'Read through the final paragraph, in particular the subjects of the last classes at Metsop. The first pages of this History contain graphic accounts of violence.'}}},
    'tatev-taken':{person:id,title:'The teacher they took away',note:'Several groups wanted Gregory. Remember the story comes from a group who did not get to keep him.',
      reading:{source:road,span:'p. 53 · from the arrival of the students to the blessing',local:['tovma',4,4],minutes:2,cue:'See how many different people move the teacher from place to place. Listen for anything we learn of his wishes.'}},
    'tatev-dream':{person:id,title:'A dream that comes true',note:'At the beginning of the sermon Gregory has five ways in which God might help us. Start before there is anything as exciting as a dream. The natural philosophy, including a theory of the elements, is medieval.',
      reading:{source:v,span:'VI · pp. 64–65',minutes:6,anchor:page(97),cue:'Stop at the foot of p. 65. First count four kinds of dreams. Then find the three uses of having advance notice of the future. What can a deceiver know?',
        second:{source:grain,span:'Genesis 41:33–40',anchor:'01041033'+at('let Pharaoh seek out'),cue:'Read from Joseph’s advice about a wise man to his appointment. How does the risk of an empty granary change the meaning of the dream?'}}},
    'tatev-wheat':{person:id,title:'When the rain stops',note:'The middle of this sermon can be very hard to hear. Gregory sees punishment in the coming of famine. Stay with the question of what a preacher can responsibly say to the people who are hungry.',
      reading:{source:v,span:'VI · pp. 66–68',minutes:7,anchor:page(99),cue:'Take up Joseph’s explanation again. Listen for the cloud which stands for a teacher. At the foot of p. 68, what kind of loss can only happen after death?',
        second:{source:spire,span:'Luke 13:1–5',anchor:'50013001'+at('A Call to Repentance'),cue:'Read the answer about those killed when a tower fell. Which listeners have something to do with their lives now?'}}},
    'tatev-fish':{person:id,title:'If the fish eat it',note:'After years in which hardly anyone had enough to eat, why even think of throwing bread into water? See how Gregory gets from Joseph’s stores to the sea.',
      reading:{source:v,span:'VI · pp. 69–70',minutes:5,anchor:page(102),cue:'Read right to the prayer invoking all the saints. Keep track of the places a person might store something in safety. What if the receiver cannot return a thing?',
        second:{source:fish,span:'Ecclesiastes 11:1–2 and note',anchor:'25011001'+at('Send forth your bread'),cue:'Read the footnote on risk. How would you expect a commercial venture to pay you back?'}}},
    'tatev-atom':{person:id,title:'The fourth pillar',note:'Atom was a pupil who kept bringing hard things to the master for explanation. Here his name is spelt Adom. Gregory knows more words will only make the work imperfect in new ways.',
      reading:{source:q,span:'Preface to the work · pp. 8–9',minutes:3,anchor:page(53),cue:'Begin on p. 8 where he finally mentions his own hand, after listing the ten parts. Read to his admission of disorder in the book. Find the four things keeping the building up. Which one could still fail?'}},
    'tatev-air':{person:id,title:'How much of God can be known?',note:'Gregory names several ways of knowing. If you reach the second question sure of your answer, try to see without any air in the way. The example rests on an older account of sight.',
      reading:{source:q,span:'Vol. I · section VI, questions 1–2 · pp. 42–43',minutes:4,anchor:page(87),cue:'Read up to the third question. Which kinds of knowledge can be given now? What does the life to come make possible, and where does love come into it?'}},
    'tatev-ill':{person:id,title:'Does God will the injury?',note:'One of the most difficult arguments in the collection. Gregory first distinguishes the evil we do from an evil we suffer. Then he distinguishes what God knows from what we are compelled to do.',
      reading:{source:q,span:'Vol. I · section III, ninth and tenth objections · pp. 31–32',minutes:5,anchor:page(76),cue:'Read down from the top of p. 31 and finish with the reply about the sick person over the page. Does Gregory think a person’s use of ordinary means of care can matter to the outcome?',
        second:{source:job42,span:'Job 42:7–11',anchor:'22042007'+at('Job’s Restoration'),cue:'Who is corrected, who prays for whom, and who brings something to the house? Read right through to the meal.'}}}
  },
  people:[{
    id,name,setting:'Oriental Orthodox',community:church,dates:'c. 1345–1409',century:15,place:'Tatev and Metsop · Syunik and the country north of Lake Van',region:'Armenia',
    aliases:['Grigor Tat‘ewac‘i','Gregory of Datev','Krikor Datevatzi','Grigor Tatevatsi','Xut‘lušah','Գրիգոր Տաթևացի','Գրիգոր Տաթեւացի','Teacher of the Armenians','Second Illuminator','Vardapet','Tovma of Metsop'],
    art:'tatevClass',states:['Monastic','Priest','Teacher','Writer'],themes:['Dreams','Discernment','Spiritual reading','Almsgiving','Freedom','Creation','Intercession','Visions','Providence'],
    recognition:[['Oriental Orthodox',feast,church+' · with John of Vorotan and fellow teachers on the third Saturday of Great Lent. See La Porta, p. xxx, for the movable observance.']],
    title:'Sometimes bread, sometimes apples',extended:true,
    discovery:'Put a pupil’s memory of an old man in the classroom beside the teacher’s account of what makes a dream worth having. Keep a little bread in mind for the fish.',
    scene:'A teacher has died. Writing about his eloquence, one of his pupils suddenly remembers the sight of another man beside him. In the next sentence someone is handing out apples.',
    question:'How much of what we receive from a teacher can we see?',
    reading:{source:t,span:'pp. 34–35 · the stay at Metsop',minutes:3,local:['tovma',0,1],cue:'Listen first to what happens when Gregory speaks on someone else’s behalf. Then sort what the young men saw from what they heard other people say.'},
    sections:[
      ['A name at the end of a list',
        'The first man in the story to whom Gregory speaks will have none of it. Qara Yusuf has taken a province from an Armenian prince. Despite the intervention of the most eloquent speaker his student has ever heard, he means to keep it. Turn the page and there is the same voice in a school in exile. Tovma thinks the proper comparison is with John Chrysostom, the preacher with the golden mouth.',
        'Tovma knew the sound of a voice you would go a long way to hear. When his own teacher Sargis died he went with a group of friends to put himself under Gregory. Read [the account of their arrival](#/read/tatev-school). He describes them as orphans. At the end of a list, after a second Karapet, he includes himself. For two years, he says, Gregory gave them comfort from the Scriptures.',
        'What was the comfort? We have the subjects of some of the lessons. There was philosophy. There were the letters of Paul. Under threat the teacher moved again and took the students with him. At Metsop, in the country his father came from, he was teaching the Gospel of John and the book of Job. A man who wanted a reason for the disasters that had befallen his country might have had quite a difficult time in that class.'],
      ['What is being passed from hand to hand?',
        'In 1397, at the insistence of a student named Atom, Gregory finished a Book of Questions. Another student copied it under his eye ten years later. That student was Tovma. We have heard his estimate of his teacher’s powers. For a more chastened assessment see [the writer’s own preface](#/read/tatev-atom). He knows exactly which bits he should have left out.',
        'He fears a peculiar form of dishonesty. A teacher could eat very well on the things of God, then hide the food from other hungry people. To speak in class will feed the people who are present. It takes a book to reach someone who will be hungry long after he has died.',
        'Look at the boy with his chin resting in his hand in the painting. I call him a boy because of the difference in size. Many of Gregory’s students were already teachers, and the painter has a way of making everyone look small beside this man. It would be easy to suppose that all they have to do is sit there. Of the four pillars on which Gregory builds his book the last is the reader’s consent and love for truth. Even now, his work depends a little on what happens as someone looks up from the page.'],
      ['When a pupil says no',
        'Once Gregory had been a student called Khutlushah. His family had been displaced in the violence that followed the break-up of Mongol power in Iran. John of Vorotan took charge of him when he was about fourteen. He went as far as Jerusalem with him and was ordained priest. There were examinations, grades of teaching, at last the right to head a school. A vardapet was a monk equipped to teach the faith. At Tatev students could learn chant, painting and the interpretation of books, both sacred and secular.',
        'Read the report [about other pupils](#/read/tatev-witnesses) who took a teacher’s words seriously enough to want to change their allegiance. In the monasteries of the region there was a movement towards union with Rome, encouraged by the Dominicans. Around 1380 at Aprakunik, students favouring this course faced a fierce reaction. Tovma tells of John assembling clergy and laypeople. His account includes a prison, fetters and beatings. A Catholic Armenian, Mkhitarich, tells of some students escaping to his people. Neither author gives much quarter to the other side.',
        'Gregory writes of copying a work of Cyril of Alexandria on the Incarnation. In the note attached to the work, he takes us with him as he and his companions carry it into the dispute. There is the language of striking an enemy. Sergio La Porta takes seriously the possibility of physical force. David Zakarian reads the blow in this passage as delivered in argument. He finds evidence of actual violence at Aprakunik in the other accounts. A story told against a convert named Jacob, preserved in a much later manuscript, makes the Armenian rulers responsible for a terrible death. It cannot tell us that Gregory ordered a killing.',
        'We can hold the limit on what we know and still face what was at stake for the students. Gregory himself made use of Latin books. A pupil might have encountered fine argument in the writings of people with whom his teacher disagreed. What is left of the reader’s part in the search for truth if he has reason to fear what the teacher might do with his answer?'],
      ['The dream of a hungry country',
        'Tovma wrote in old age, sometimes in a terrible hurry across the decades. Almost alongside his account of Gregory he remembers an invasion and a famine. He sees in the disaster a judgement on his people, particularly the clergy. It is hard to read about the things he saw. It is also hard to imagine teaching a class how to preach about famine to people who have witnessed such a thing.',
        'Try [the summer homily on dreams](#/read/tatev-dream). We begin with Pharaoh. The very first remedy God has given human beings for going astray is the ordinary power to think. When Gregory gets to dreams, a great deal can be accounted for by the unfinished business of the day or the state of one’s stomach. And, disconcertingly, even a demon can predict correctly. Gregory believes that the unseen world contains very intelligent beings.',
        'Suppose a dream really is given by God. It might be meant for somebody else. And an advance warning of disaster could have its intended effect precisely if you took steps to avert it. Pharaoh needs a man to organise food stores. A vision at night may call for excellent administration in the morning.',
        'There follows [an appalling suggestion](#/read/tatev-wheat). A people who have sinned when the table is full can be corrected by having it emptied. Gregory thinks there is also a hunger of the mind, a world in which God stops sending teachers. The same sense of providence which makes the teacher an answer to prayer can turn the teacher into someone ready with an explanation of another person’s hunger.',
        'In the Gospel, when a tower falls, Jesus refuses the comparison of guilt that seems so obvious to his listeners. They have their own lives to attend to. At the end of Job, God asks the man who has been robbed of almost everything to pray for his friends. Gregory himself, commenting on that prayer, sees in it the likeness of Christ praying for those who crucified him. What would it mean to look for that likeness in a person whom one was about to correct?'],
      ['The bread goes into the water',
        'At last, [at the end of the homily](#/read/tatev-fish), someone throws bread away. The words come from Ecclesiastes. A modern note suggests thinking of the hazards of trade. You send something out by sea. Perhaps some day there is a return.',
        'Gregory has the delightful thought that a fish might eat it. That is enough. A creature of God has been fed. If even that piece of bread has a place in God’s memory, what an extraordinary thing must happen when we give food to a person who is a member of the body of Christ. We come to the door thinking we have things to spare. Christ himself receives a loan from us.',
        'We are back with the old man at the teacher’s side. Tovma does not tell us his name. Even the sentence about the apples leaves us to guess which man gave them out. The little scene has a bearing on the reputation of a teacher. It could also have something to tell us about an apple changing hands.',
        'Tovma remembers Gregory promising to go to Jerusalem and lay down the business of teaching. The last journey his pupils record for him was one on which they could scarcely bear to let him go. Read [what they did to keep him](#/read/tatev-taken). And listen for the destination which Tovma has already given him in the passage about the old man.']
    ],
    response:'Recall someone from whom you were able to learn, perhaps at a difficult time. What made it safe to ask a real question? Is there someone waiting for the same freedom from you?',
    books:['tatev-history','tatev-summer','tatev-questions','tatev-job'],
    deeper:['tatev-summer','Follow the seven pages of the sixth sermon. There is a break after the dreams on p. 65 and another after the night of death on p. 68.','tatev-dream'],
    next:['martin','Another difficult identification. A man at a gate receives a piece of a cloak, and another man wears it in a dream. How much depends on a third person telling the story?'],
    evidence:[
      [read,'[24]–[25] · the unsuccessful appeal, the old man, the food and the vision concerning Aghtamar. This page includes descriptions of atrocities.',look],
      [read,'[39]–[41] · put the arrival of the students beside their departure. For who taught what, follow the move to Metsop.',sons],
      [v,'La Porta, pp. xxii–xxv, especially the two embassies and the family’s stake in the lifting of excommunication.',page(23)],
      [fore,'The translator on the witness, his earlier schooling, the unreliability of the dates and the strange ordering of episodes. Compare the dates on either side of the account of Gregory.'],
      [q,'Preface, p. xxvi, the 1407 copy by Tovma, MS 9247. See La Porta, p. xxxi, on the date and the request of Atom.',page(27)],
      [q,'Gregory’s preface, pp. 8–9. Adom, his teacher’s debts, the reader’s part and the imperfections that Gregory sees in the work.',page(53)],
      ['tatevMet','Catalogue no. 74 for the miniature in MS 1203. The manuscript is dated 1449. There is a question about whether this single leaf comes from an earlier book.'],
      [v,'La Porta, pp. xix–xxiii. The first name, the route to Jerusalem, the degrees and the account of the three classrooms, with a note on portraiture.',page(20)],
      [datev,'Final two paragraphs on Gregory and first two on his teacher. The birth year differs by two years from La Porta’s 1344.',at('St. Gregory of Datev')],
      [v,'pp. xxv–xxvi, xxviii–xxix, especially notes 26 and 35. La Porta on union with Rome, the fate of converts, and the use of Latin sources.',page(26)],
      [read,'After [g39], up to [30]. The summons, imprisonment and punishments. Tovma’s next paragraph makes claims about divine vengeance.',at('He summoned all clerics and laymen')],
      ['tatevViolence','Section 3 on three witnesses, the discussion of boiling as a recurring story, and section 6. Appendices I–III print Gregory’s note, the Catholic Armenian account by Mkhitarich of Aparan and Tovma’s account with English translations.'],
      ['tatevCatalogue','p. 340, left. Jacob of Kolb and the rulers. The preceding Armenian starts on p. 339. See p. 329, no. 138, for the seventeenth or early eighteenth century hands.',page(356)],
      [v,'Ghazarian, pp. xiv–xvi on the sermonary as training for preachers, with the notices of other authors. The reference to famine just before Tovma’s description of the schools is graphic.',page(15)],
      [v,'VI · pp. 64–65 for the kinds of dreams and the uses of a prophecy, pp. 66–68 for the different kinds of famine.',page(97)],
      [grain,'Joseph’s advice in 33–36 and what actually happened in 47–49.','01041033'+at('let Pharaoh seek out')],
      [spire,'Luke 13:1–5. The comparison with Gregory’s sermon is an editorial question.','50013001'+at('A Call to Repentance')],
      [job42,'Job 42:7–11. Read the Lord’s rebuke and then the prayer and the meal.','22042007'+at('Job’s Restoration')],
      [j,'p. 220. Second comparison under Բաղդատութիւն Յոբայ եւ Տեառն. The prayer for his friends.',page(273)],
      [v,'VI · pp. 69–70. What happens to the bread and who receives a gift. For the wording at the end, compare Proverbs 19:17 as well as the reference given here to 14:21.',page(102)],
      [fish,'Ecclesiastes 11:1–2. See the first note for the possible commercial sense.','25011001'+at('Send forth your bread')],
      [credit,'Proverbs 19:17, including the reference back to 14:21.','24019017'+at('Whoever cares for the poor')],
      [z,'First paragraph. Notice the different referents of the prayers for the dead.',rivals],
      [v,'La Porta on another telling of the departure in a colophon of 1410, p. xxiv, n. 20. For the feast see p. xxx.',page(25)],
      [away,'The present memory of the teacher at Tatev itself, in the account of pilgrims from two dioceses.']
    ]
  }]
} satisfies Batch
