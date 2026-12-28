import {s,oca,webText,type Batch} from './batch.ts'
import type {Citation,GuidePart,Source} from './model.ts'

const by='Porphyrios of Kavsokalivia'
const ref=(...args:Parameters<typeof s>):Source=>({...s(...args),checked:'2026-12-28'})
const life='A Short Biography of Elder Porphyrios'
const ioannidis='Elder Porphyrios: Testimonies and Experiences'
const first='With Elder Porphyrios: A Spiritual Child Remembers'
const pane='Father Porphyrios: The Discerning, the Foreseeing, the Healer'
const flame='The Divine Flame Elder Porphyrios Lit in My Heart'
const occurrence='Miraculous Occurences and Counsels of Elder Porphyrios'
const mon='Holy Convent of the Transfiguration of the Savior'
const house='The household and the hermitage'
const city='From Evia to Omonia'
const building='Two places to live'
const last='What the biography asks'
const photo=(id:string,label:string,p:number):Citation=>[id,label,'page='+p]
const step=(title:string,movement:string,span:string,anchor:string,minutes:number,cue:string,pause:string,references?:Citation[]):GuidePart=>({
  title,movement,pause,reading:{source:'poSketch',span,anchor:webText(anchor),minutes,cue,references}
})
const order=[
  step('His father’s vocation',house,'Family and childhood','His family',4,
    'Pass the three sayings and find the heading His family under the short biography. Read through the childhood, stopping before the account of monastic life. Allow the writer his uncertainty about the boy’s age when he finally makes it to Athos. The editors of Wounded by Love give twelve. In a late letter Porphyrios admits how hard it is to date this part of his childhood.',
    'A father who might have been a monk and a boy who can just about read. How much of this departure was learnt at home?',
    [['poLetter','What he can remember · June 1991',webText('My dear spiritual Children')],photo('poBeginning','The editors’ chronology · p. x',4),photo('poBeginning','His memory of reading John · p. 1',9)]),
  step('What would count as an education?',house,'The monastic life','The monastic life',4,
    'Read about Panteleimon and his brother through to the new name, Nikitas. The biographer admires the disappearance of the boy’s own will. Leave that ideal of obedience within this particular account of monastic life.',
    'The schoolteacher had been ill. Who teaches him now? What takes the place of a dictionary?'),
  step('An unseen witness',house,'The visitation and what followed','The visitation of divine grace',6,
    'Read the account of Dimas and the change the author attributes to the Holy Spirit. Stop at the heading about returning to the world. The writer makes strong claims about knowing hidden things.',
    'What does the writer think would be wrong with calling this a skill? In Porphyrios’s own recollection a second man enters the church. Look for him in the other account.',
    [photo('pGift','The other worshipper · pp. 28–29',2)]),
  step('A monk ordered to go away',city,'From illness to the village of Tsakayi','Return to the world',6,
    'From the return to the world through the notice about Tsakayi and St Nicholas. A child’s extreme efforts and the illness that follows belong to the story. Take the order to leave as seriously as the early desire to stay.',
    'When his elders tell him to live away from Athos, which of his old commitments does he have to keep in order to go?'),
  step('How long is temporary?',city,'The desert of the city and the departure','In the desert of the city',5,
    'Read the hospital story, including the single paragraph on leaving the Polyclinic. Stop before the heading about strength and weakness. The writer’s praise of refusing rest is severe. People who care for others need care themselves.',
    'Who wanted him at the hospital? Find two quite different answers in the first paragraph. Why does the author bring the hands of Paul into an account of the salary?',
    [['zcParting','The hands of Paul · Acts 20.34–35','52020034'],photo('poHoly','The chapel and the pay · Greek Life, pp. 23–25',23)]),
  step('An illness told twice',city,'My strength is made perfect in weakness','My strength is made perfect in weakness',5,
    'Take the account of illness through to the next heading, about a new convent. This is a religious interpretation of pain and healing. The delay over an operation is a danger in the story. No reader should delay treatment on its account.',
    'What might someone caring for the sick man have to say about his refusal to rest? Can you tell which parts of the story he could have known for himself?'),
  step('A charter without a site',building,'The new convent','He builds a new convent',5,
    'Read about the founding up to the separate heading for the church building. Keep the search for a place distinct from the work of establishing the community.',
    'Where in the sequence of events does a convent begin to exist? Is it when there is somewhere to live?'),
  step('While the concrete sets',building,'The church and the hut','The building of the Church of the Transfiguration',5,
    'Start with the name given to the church. Read on to the arrangement about a hut on Athos and the year given in the document. Stop before the heading about repentance.',
    'How far apart are the two building projects in his mind? What is each of them for?'),
  step('The man who heard confessions',building,'The return and two more journeys','Return to his Repentance',5,
    'Begin at the return to his place of repentance. Keep going through the further journeys before the section on his death. Read with particular care where he anticipates a conflict between his own wishes and those of people who love him.',
    'Who hears whose confession in Athens? Compare the last request in the letter dictated after the grave was dug.',
    [['poLetter','In English · the letter of June 1991',webText('My dear spiritual Children')],photo('poHoly','The dictated letter · Greek Life, pp. 42–44',42)]),
  step('The word after the prayer',last,'The death and the brief sketch','He sleeps in the Lord',4,
    'Read about the last hours, the burial and the short sketch just before the epilogue. The OCA Life ends the account of what he said one word sooner.',
    'He has prayed that people be one. What can the next word, addressed to Christ, add to that prayer?',
    [['avJohn17','John 17.21','51017021'],['pgRev22','Revelation 22.20','74022020']]),
  step('What meeting him cannot guarantee',last,'Epilogue · both parts','As an Epilogue',7,
    'Finish both parts of the epilogue, down to the initials above the translator’s name. The verse at the start has been given the wrong chapter number. It is in John 6.',
    'The author goes to some trouble to explain why a person who knew the elder well might be mistaken about him. What does that leave you free to ask about the account you have just read?',
    [['avBread','The welcome · John 6.37','51006037'],['avPhil','Standing together · Philippians 1.27','58001027']])
]
const farewell=webText('My dear spiritual Children')
export default {
  sources:{
    poSketch:ref(life,'In the collection by Klitos Ioannidis','Tr. Marina M. Robb. The biography follows three sayings and ends with an epilogue signed G. A. Posted on the translator’s site Cyberdesert by permission of the convent.','https://cyberdesert.wordpress.com/my-translations/st-porphyrios-of-kavsokalyvia/'),
    poHoly:ref('Βίος Αγίου Πορφυρίου','Adamantia Piperaki-Kavagia','Life from Βίος και Ασματική Ακολουθία του Οσίου Πατρός ημών Πορφυρίου του Καυσοκαλυβίτου. The convent’s 49-page file includes the farewell letter.','https://porphyrios.org/wp-content/uploads/2022/05/Vios-Agiou-Porfyriou-130.pdf','Free','Greek'),
    poLetter:ref('Farewell letter to his spiritual children',by,'Kavsokalyvia, 4/17 June 1991. English version in The humility and piety of St Porphyrios of Kavsokalyvia, St Vasilios Greek Orthodox Church, Brunswick, 5 December 2020. Translator unnamed.','https://stvasiliosbrunswick.com/2020/12/05/the-humility-and-piety-of-st-porphyrios-of-kavsokalyvia/'),
    poJohn:ref('Venerable John Calabytes “the Hut-Dweller”',oca,'Lives of the Saints, 15 January.','https://www.oca.org/saints/lives/2026/01/15/100197-venerable-john-calabytes-the-hut-dweller'),
    poMax:ref('Venerable Maximus Kavsokalyvites of Mount Athos',oca,'Lives of the Saints, 13 January. The burning of huts belongs to this story.','https://www.oca.org/saints/lives/2026/01/13/100171-venerable-maximus-kavsokalyvites-of-mount-athos'),
    poBeginning:ref('Wounded by Love · The Life and the Wisdom of Saint Porphyrios',by,'Edited by the Sisters of the Holy Convent of Chrysopigi. Tr. John Raffan. Denise Harvey. The convent bookshop’s sample includes the editors’ chronology and the opening recollections.','https://porphyriosbooks.gr/wp-content/uploads/2022/10/Wounded-by-Love-preview-compressed.pdf','Preview'),
    poGreek:ref('Βίος και Λόγοι Αγίου Πορφυρίου Καυσοκαλυβίτου',by,'Ι. Μ. Ζωοδόχου Πηγής Χρυσοπηγής Χανίων, 2003. ISBN 9608761700. Greek edition.','https://porphyriosbooks.gr/product/%CE%B2%CE%AF%CE%BF%CF%82-%CE%BA%CE%B1%CE%B9-%CE%BB%CF%8C%CE%B3%CE%BF%CE%B9-%CE%B1%CE%B3%CE%AF%CE%BF%CF%85-%CF%80%CE%BF%CF%81%CF%86%CF%85%CF%81%CE%AF%CE%BF%CF%85-%CE%BA%CE%B1%CF%85%CF%83%CE%BF%CE%BA/','Purchase','Greek'),
    poCollection:ref(ioannidis,'Klitos Ioannidis',mon+', 2007. The shop lists 367 pp. and marks the language as Greek, though the linked sample is in English. Confirm the language when ordering.','https://porphyriosbooks.gr/product/elder-porphyrios-testimonies-and-experiences/','Purchase'),
    poDealer:ref(ioannidis+' · distributor’s entry','Alexander Press','English listing in the 2022 catalogue, PDF p. 29. Athens, 2007. ISBN 9789608956933. On p. 28 see Wounded by Love, ISBN 9789607120199.','https://alexanderpress.com/theme_ap/static/src/catalogue/AP_MaxiCat_2022.pdf','Borrow'),
    poInterview:ref(ioannidis+' · contents and conversations','Klitos Ioannidis',mon+'. The English sample opens on printed p. 11. The first conversation begins on p. 67.','https://porphyriosbooks.gr/wp-content/uploads/2022/10/IOANNIDI-KL-Elder-Porfyrios-Cont.pdf','Preview'),
    poChild:ref(first,'Constantine Yannitsiotis','Tr. Marina Robb from the third Greek edition. Athens, '+mon+', 2001. 416 pp. ISBN 9603513881.','https://porphyriosbooks.gr/product/with-elder-porphyrios-a-spiritual-child/','Purchase'),
    poChildP:ref(first+' · opening chapters','Constantine Yannitsiotis','Tr. Marina Robb. Athens, 2001. Publisher’s sample includes the author’s prologue and the whole of First Encounter.','https://porphyriosbooks.gr/wp-content/uploads/2022/09/With-Elder-Porphirios-FR-1.pdf','Preview'),
    poPane:ref(pane,'Anargyros J. Kalliatsos','Tr. Kyriaki Shiakou-Pyrillou from the fifth Greek edition. Athens, Holy Convent of the Transfiguration of the Saviour, 2009. ISBN 9789606890017. English title and copyright pages in the publisher’s sample.','https://porphyriosbooks.gr/wp-content/uploads/2022/10/KALIATSOU-Father-Porphyrios-Cont.pdf','Preview'),
    poPaneShop:ref(pane+' · bookshop record','Anargyros J. Kalliatsos','The convent lists this under the English title with a Greek language tag. Marked out of stock. For a library request use the English sample and ISBN.','https://porphyriosbooks.gr/product/father-porphyrios-the-discerning/','Borrow'),
    poFire:ref(flame,'Monk Agapios','From the fifth Greek edition. Athens, '+mon+', 2005. 111 pp. ISBN 9608538254.','https://porphyriosbooks.gr/product/the-divine-flame/','Purchase'),
    poFireP:ref(flame+' · The First Meeting','Monk Agapios','Athens, 2005. The convent acknowledges Fr C. J. Simones and Fr Nick Pallis in the opening pages of the English sample.','https://porphyriosbooks.gr/wp-content/uploads/2022/10/AGAPIOU-The-Divine-Flame-ENG-Cont.pdf','Preview'),
    poCounsel:ref(occurrence,'Several of his spiritual children','Tr. Fr Constantine (Charles) J. Simones. Milessi, The Transfiguration of the Savior, 2013. 366 pp. ISBN 9789606890192. Title as printed.','https://porphyriosbooks.gr/product/miraculous-occurences-and-counsels/','Purchase'),
    poCounselP:ref(occurrence+' · the first contributor','G. P. A. and the editors','Milessi, 2013. The convent introduces the contributors in its prologue. Publisher’s sample.','https://porphyriosbooks.gr/wp-content/uploads/2022/09/Miraculous-Occurences-and-Counsels-FR.pdf','Preview')
  },
  guides:{'porphyrios-life':order},
  books:{
    'porphyrios-life':{title:life,by:'In the collection by Klitos Ioannidis',genre:'Life',scope:'Complete short Life within Testimonies and Experiences',
      note:'A boy on a ferry, an appointment at the Polyclinic, the matter of who will own a hut. Watch how often the biographer tells us what God wants, then turns to the decisions that different people had to make. The epilogue has its own argument about the danger of thinking one knows a holy person. This reading ends there. The book of testimonies goes on.',
      borrow:'Ask for Elder Porphyrios: Testimonies and Experiences. The interview on p. 67 was recorded only five days after his death. Listen for the moment when an answer about the last night gives way to a story about bad weather.',
      editions:[['poSketch','Read the entire short Life in English here. Pass the opening sayings to reach the heading below them.',webText('A Short Biography of Elder Porphyrios')],photo('poHoly','For comparison in Greek, a Life from the volume with the liturgical office. Turn to p. 41 for the introduction to the farewell letter.',1),['poLetter','The letter in English. The author of the Life has had the last word for long enough. Hear how Porphyrios wants to be remembered.',farewell],photo('poInterview','Contents of the larger collection. The biography begins on p. 33 and the farewell letter on p. 55. Also read a whole interview here, pp. 67–71.',1),['poCollection','The full volume in the convent shop. Check the language with the bookseller.'],photo('poDealer','Use the ISBN here to ask for the English edition.',29)]},
    'a-spiritual-child':{title:first,by:'Constantine Yannitsiotis',genre:'Testimony',scope:'Book of memories · 416 pp.',
      note:'My choice after Wounded by Love. A man asking for help is quite clear about the answer he cannot accept. His account of two conversations with two priests would be worth having even if we knew neither of their names. The question is how he came to want to do what he was so sure he couldn’t bear.',
      borrow:'A long acquaintance. Begin with the author’s qualms about putting it into print. Can what a confessor says to one person be given to another?',
      editions:[photo('poChildP','The author’s prologue and the whole first encounter, pp. 27–34. Go straight to p. 29 if you want to learn what happened before hearing what he thinks about writing it down.',17),['poChild','Look for Robb’s translation. The English title page is in the sample.']]},
    'chapel':{title:pane,by:'Anargyros J. Kalliatsos',genre:'Testimony',scope:'Personal recollections · English edition of 2009',
      note:'What did the young man actually see through the window? Try to keep the movement of a priest’s head distinct from the astonishing things the author comes to believe about it. There is a lovely piece of evidence about the witness himself in the choice of a fisherman’s tool to describe the movement.',
      editions:[photo('poPane','Read Our first acquaintance and turn the page to hear two priests making the same request of one another. You’ll find the exchange under Nineteen treatments of radiation on p. 22. These recollections cannot guide treatment.',14),['poPaneShop','To identify the volume. It was unavailable when checked.']]},
    'divine-flame':{title:flame,by:'Monk Agapios',genre:'Testimony',scope:'A short memoir · 111 pp.',
      note:'A man goes in search of someone who can tell him what it is like to be a monk. The first thing he sees is a passenger getting out of a car. In the opening pages notice the two kinds of attention, his own intense scrutiny of a stranger and the half-audible words of prayer that keep escaping the stranger as he greets people.',
      editions:[photo('poFireP','For two days at Milesi take pp. 19–29. On p. 29 find the account of making notes. Read it beside Yannitsiotis’s prologue.',11),['poFire','Look for the English translation of 2005.']]},
    'counsels-porphyrios':{title:occurrence,by:'Several of his spiritual children',genre:'Testimony',scope:'Collected accounts · 366 pp.',
      note:'A witness who admits almost immediately that he can’t remember the conversation. He does remember what he was sitting on, one sentence and what it cost him to hear it. Read the later story about an abbot on Athos as a clue to how difficult it could be to decide what to make of Porphyrios even for people who had met him.',
      editions:[photo('poCounselP','Read the convent’s account of the contributors and the first of the recollections. The heading Biography on p. 25 begins a different part of the introduction.',15),['poCounsel','The English edition. Search with a single r in the middle of Occurences as printed on the title page.']]}
  },
  extras:{
    'po-syllables':{person:'porphyrios',title:'How slowly can you read a Life?',note:'He could barely get through the words. Had he been able to read more quickly, he might have been less at the mercy of this one book.',reading:{
      source:'poBeginning',span:'The Path to the Holy Mountain · p. 1',anchor:'page=9',minutes:2,cue:'Take the first two paragraphs about the village and the sheep. Stop before his mother sends him to work at seven. How many monasteries has he seen?',
      references:[['poJohn','The story that caught him, in a modern church retelling'],['poLetter','He describes reading it again in his letter',farewell]]}},
    'po-bird':{person:'porphyrios',title:'A drink for the nightingale',note:'It is hard work to sing as loudly as that. Look for the point at which delight in another creature turns into a calculation about the volume of water in a tank.',reading:{
      source:'pNature',span:'On Creation · pp. 219–220',anchor:'page=2',minutes:5,cue:'On p. 219 find the nightingale singing on the Holy Mountain. Continue past the page turn. End with the fossil trees on Mytilene. Who else has been as unobservant as Maria?',
      references:[photo('poHoly','The same bird in a comparison with the chapel · Greek Life, p. 27',27)]}},
    'po-act':{person:'porphyrios',title:'The poorly paid chaplain',note:'The Pauline comparison could suggest a man free of family claims. To find out who still depended on this monk’s earnings, wait for the account of the salary.',reading:order[4]!.reading},
    'po-letter':{person:'porphyrios',title:'A letter kept with burial clothes',note:'He has heard more than enough praise. Notice the one thing he asks people to do for him because he too has done it for them.',reading:{
      source:'poLetter',span:'Farewell letter · June 1991',anchor:farewell,minutes:4,cue:'Read from the greeting to his spiritual children through the signature and the double date. Listen for the list of his own reading, very near the end.',
      references:[photo('poHoly','The letter in Greek · pp. 42–44',42)]}},
    'po-final':{person:'porphyrios',title:'Five days later',note:'How close can we come to the hour of someone’s death? A recorded interview very near the event. The first answer acknowledges a debt to men who were there.',reading:{
      source:'poInterview',span:'Conversation with Hieromonk Athanasios · pp. 67–71',anchor:'page=6',minutes:9,cue:'Read all five pages, down to the interviewer’s response to the story of the boat. Mark the changes between what Athanasios was told and what he saw for himself.',
      references:[['poSketch','Compare the account of the last words',webText('He sleeps in the Lord')]]}},
    'po-note':{person:'porphyrios',title:'An unwelcome notebook',note:'When can a man put into print words intended for him alone? A writer’s answer, haunted by the sound of his subject’s voice.',reading:{
      source:'poChildP',span:'Author’s prologue · pp. 27–28',anchor:'page=17',minutes:4,cue:'Take both pages of the author’s prologue. Stop at Chapter One. What does he take as his permission?',
      references:[['poLetter','See how far the request in the farewell letter goes',farewell],photo('poFireP','Another visitor takes notes · p. 29',21)]}},
    'po-change':{person:'porphyrios',title:'Twice the same advice',note:'A man in distress gets lost among the paths in the forest. Several weeks, telephone numbers and conversations later he reaches the door of the chapel. Watch him as he tries to leave it.',reading:{
      source:'poChildP',span:'First Encounter · pp. 29–34',anchor:'page=19',minutes:11,cue:'Read the whole first chapter. Keep an eye on the priest who first tried to help, all the way to the end of p. 34. The writer describes a free change of mind. No adviser can demand one.'}},
    'po-window':{person:'porphyrios',title:'The movement of a fisherman’s head',note:'A young man’s curiosity and an older man’s account of why it was frustrated. Like Porphyrios under the stair, the witness is supposed to be out of sight.',reading:{
      source:'poPane',span:'Our first acquaintance · pp. 19–21',anchor:'page=14',minutes:6,cue:'Read down to The first miracle. What is Kalliatsos careful to rule out when he brings up Elisha and the pool of Siloam?',
      references:[['bgKings','Elisha goes back up · 2 Kings 4.35','12004035'],['arsJn','The making of clay · John 9.6–7','51009006'],photo('pGift','Porphyrios’s own account of watching another pray',2)]}},
    'po-fathers':{person:'porphyrios',title:'Two priests and a son',note:'A go-between carries an identical request in both directions. Which of the two men is best placed to pray for the other?',reading:{
      source:'poPane',span:'Nineteen treatments of radiation · p. 22',anchor:'page=17',minutes:1,cue:'Find the heading halfway down the page. Read just the paragraph about the friendship between the writer’s father and Porphyrios. Stop before the account of illness in 1970.'}},
    'po-car':{person:'porphyrios',title:'In the passenger seat',note:'A few broken phrases overheard among people all trying to speak to the same man. What has the visitor already tried to do on his own?',reading:{
      source:'poFireP',span:'The First Meeting · pp. 19–21',anchor:'page=11',minutes:4,cue:'Begin with the visit to Milesi one afternoon. Read through the journey home. Stop on p. 21 just before the narrator goes back the next morning.'}},
    'po-home':{person:'porphyrios',title:'From Tabor to work',note:'At the end of a second day he compares the journey home with coming down the mountain of the Transfiguration. The next thing he has to do is go back to his job.',reading:{
      source:'poFireP',span:'After the encounter · p. 29',anchor:'page=21',minutes:2,cue:'Begin at the small heading on p. 29. Stop after the paragraph about writing things down, including what was said on the telephone. What does the written word give him now?'}},
    'po-bench':{person:'porphyrios',title:'On a bench off Omonia Square',note:'The story of a first meeting begins at someone else’s door. Why does this writer need the reader to know about Paisios?',reading:{
      source:'poCounselP',span:'My first introduction to him · pp. 23–25',anchor:'page=19',minutes:5,cue:'Read the account of the meeting with Paisios, the bench near the chapel in Athens and the visit to an abbot. End just above Biography on p. 25. What can the writer still not quite work out?'}}
  }
} satisfies Batch
