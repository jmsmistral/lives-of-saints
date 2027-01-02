import {s,webText,type Batch} from './batch.ts'
import type {Citation,GuidePart,Reading,Sources} from './model.ts'

const day='2026-12-28'
const life='olympias-life'
const returnHome='sergia'
const vita='The Life of Olympias the Deaconess'
const account='The Return of Olympias'
const anonymous='Anonymous'
const abbess='Sergia, abbess in Constantinople'
const matrix='Monastic Matrix · University of St Andrews'
const pinakes='Pinakes · IRHT, CNRS'
const clark='Jerome, Chrysostom, and Friends · Essays and Translations'
const bible=(title:string,url:string)=>s(title,'New American Bible, Revised Edition','United States Conference of Catholic Bishops.','https://bible.usccb.org/bible/'+url,'Free','English',day)
const sources:Sources={
  zfLife:s(vita,anonymous,'Hippolyte Delehaye, ed., Analecta Bollandiana 15 (1896), pp. 409–423, with introduction on pp. 400–409. Add six to the printed number in this PDF of the volume, about 38 MB.','https://archive.org/download/AnalectaBollandiana1896/Analecta_Bollandiana_15.pdf','Free','Greek with notes in Latin',day),
  zfReturn:s('Narratio Sergiae de translatione sanctae Olympiadis',abbess,'Analecta Bollandiana 16 (1897), pp. 44–51. See the introduction in the preceding volume. Add eight to the printed number in this scan, about 24 MB.','https://archive.org/download/AnalectaBollandiana1897/Analecta_Bollandiana_16.pdf','Free','Greek with notes in Latin',day),
  zfVita:s('Olympias diaconissa CP. · Vita',pinakes,'BHG 1374–1375. Four witnesses listed. See also the page reference for the 1968 edition.','https://pinakes.irht.cnrs.fr/notices/oeuvre/17376/','Free','French',day),
  zfSergia:s('Narratio de translatione S. Olympiadis',pinakes,'CPG 7981, BHG 1376. Follow the name Sergia hegumena for the seventh-century date.','https://pinakes.irht.cnrs.fr/notices/oeuvre/9482/','Free','French',day),
  zfParis:s('Paris · Bibliothèque nationale de France, grec 1453',pinakes,'Contents of the manuscript. Look for folios 200v–214v. The account by Sergia follows a homily on the Maccabees.','https://pinakes.irht.cnrs.fr/notices/cote/51070/','Free','French',day),
  zfFlorence:s('Florence · Conventi Soppressi B.I.1214',pinakes,'Biblioteca Nazionale Centrale di Firenze, Olivieri 50. The catalogue gives the middle of the fourteenth century. The date in the digitisation record differs.','https://pinakes.irht.cnrs.fr/notices/cote/16927/','Free','French',day),
  zfPages:s('The Life in the Florence manuscript','Biblioteca Nazionale Centrale di Firenze','Conventi Soppressi B.I.1214. Photographs of the manuscript, PDF of about 73 MB. Start on the left at f. 202r. The last lines narrow to a point on f. 210r.','https://archive.org/download/b.-i.-1214/B.I.1214_text.pdf','Free','Greek',day),
  zfPrinted:s('The Lausiac History · chapter 144','Palladius, longer version','Patrologia Graeca 34, especially cols. 1249–1250. The long form of the chapter on Olympias. Wikimedia Commons scan, about 87 MB.','https://upload.wikimedia.org/wikipedia/commons/7/7a/Patrologia_Graeca_Vol._034.pdf','Free','Greek and Latin',day),
  zfBousquet:s('Vie d’Olympias la diaconesse','Joseph Bousquet, tr.','Revue de l’Orient chrétien 11 (1906), pp. 225–250. Translation from p. 234. Add eight to the page number. PDF, about 26 MB.','https://archive.org/download/revue-de-orient-chretien_1906_11/revue-de-orient-chretien_1906_11.pdf','Free','French',day),
  zfRecit:s('Récit de Sergia sur Olympias','Joseph Bousquet, tr.','Revue de l’Orient chrétien 12 (1907), pp. 255–268. Translation from p. 258. Add sixteen to the page number. PDF, about 27 MB.','https://archive.org/download/revue-de-orient-chretien_1907_12/revue-de-orient-chretien_1907_12.pdf','Free','French',day),
  zfBorrow:s(clark,'Elizabeth A. Clark','Second edition, Edwin Mellen Press, New York, [1982], copyright 1979, xi + 254 pp. Library of Congress, 82020829. Both translations are named under Contents/Summary.','https://lccn.loc.gov/82020829','Borrow','English',day),
  zfClark:s(clark,'Elizabeth A. Clark','Edwin Mellen Press. Publisher listing dated 1982, 254 pp. ISBN 9780889465480. The publisher may restrict shipping by country.','https://mellenpress.com/book/Jerome-Chrysostom-and-Friends-Essays-and-Translations/2120/','Purchase','English',day),
  zfClb:s('The Life of Olympias · English translation',matrix,'Bibliographic entry for the Life in Clark, pp. 129–142.','https://arts.st-andrews.ac.uk/monasticmatrix/bibliographia/life-olympias','Borrow','English',day),
  zfSerb:s('Narration Concerning St. Olympias · English translation',matrix,'Entry for Sergia in the same volume, listed here under 1979.','https://arts.st-andrews.ac.uk/monasticmatrix/bibliographia/narration-concerning-st-olympias','Borrow','English',day),
  zfRiehle:s('The Pen and the Veil: Who Wrote the Life of St. Olympias?','Alexander Riehle','Byzantinische Zeitschrift 119 (2026), pp. 129–172. DOI 10.1515/bz-2026-0008. Abstract and manuscript references at Pinakes.','https://pinakes.irht.cnrs.fr/notices/bibliographie/RFU6ZDJT/','Preview','English',day),
  zfChurch:s('Justinian’s church of St Sophia, Istanbul','Rowland J. Mainstone','Architectural History 12 (1969), pp. 39–49. Opening extract at Cambridge University Press. See the dates of the fire and the dedication.','https://www.cambridge.org/core/journals/architectural-history/article/abs/justinians-church-of-st-sophia-istanbul-recent-studies-of-its-construction-and-first-partial-reconstruction1/7ECDB43F75B831C64AD32D91D98C3AB3','Preview','English',day),
  zfCth:s('Theodosian Code · Book XV','The Latin Library','Section 2, on aqueducts. In 15.2.3 compare the allocations of water by the uncia for houses with baths.','https://www.thelatinlibrary.com/theodosius/theod15.shtml','Free','Latin',day),
  zfLaw:bible('1 Timothy 1','1timothy/1'),
  zfWomen:bible('Luke 8','luke/8'),
  zfPersis:bible('Romans 16','romans/16'),
  zfTrad:bible('2 Thessalonians 2','2thessalonians/2'),
  zfIsa:bible('Isaiah 8','isaiah/8'),
  zfServe:bible('Acts 6','acts/6'),
}

const greek=(n:number,label:string):Citation=>[n>400?'zfLife':'zfReturn',label+' · p. '+n,'page='+(n>400?n+6:n+8)]
const fr=(n:number,label:string):Citation=>[n<255?'zfBousquet':'zfRecit',label+' · p. '+n,'page='+(n<255?n+8:n+16)]
const florence=(f:string,p:number,label:string):Citation=>['zfPages',label+' · f. '+f,'page='+p]
const lausiac:Citation=['laus','Clarke · the shorter account, chapter 56','C56']
const longForm:Citation=['zfPrinted','The long chapter · col. 1249, especially the foot of the column','page=663']
const hypothesis:Citation=['zfRiehle','Riehle’s proposal · abstract']
const both:Citation=['zfParis','Paris, grec 1453 · the contents at ff. 200v–214v']
const shortLife:Citation=['olyO','The account read on 25 July · OCA']
const first:Citation=['olyPal','Palladius · Dialogue XVII, pp. 150–151','p150']
const second:Citation=['olyPal','The emperor’s proposal · p. 151','p151']
const provision:Citation=['olyPal','Palladius · the question and the bread, p. 152','p152']
const ordination:Citation=['olyHist','Sozomen · who ordained her, VIII.9',webText('Nectarius had ordained her')]
const fire:Citation=['olyHist','Sozomen · her two hearings, VIII.24',webText('Great fortitude was evinced')]
const widow:Citation=['zcGr','John to Olympias · Letter 8.4, p. 12','page=12']
const reversal:Citation=['zcPress','The means of cure · Letter II section 4, pp. 295–296','page=307']
const reign:Citation=['zdSocPers','Socrates · the death of Arcadius, VII.1',webText('After the death of Arcadius on the first of May')]
const death:Citation=['zdSocChr','Socrates · John dies in exile, VI.21',webText('John taken into exile died')]
const three:Citation=['zfCth','Water in the Theodosian Code · 15.2.3',webText('binas non amplius aquae uncias')]
const sourceBook:Citation=['zfVita','The witnesses to the Life · Pinakes']
const loan:Citation=['zfBorrow','Borrow Clark’s second edition for both accounts. Check Contents/Summary in this record. The translations offered here are our own.']
const word:Citation=['nvSow','Bearing burdens · Galatians 6.1–2','56006001']
const children:Citation=['nzTested','The children · Hebrews 2.13','66002013']
const harbour:Citation=greek(417,'The first harbour')
type Notes=Record<number,[string,string,Citation[]]>


export const lifeOfOlympiasNotes:Notes={
  0:['Who asks for a blessing?','The second line makes sense in a room where someone is going to read aloud. Look also at the head of the first column in the Florence copy. That title promises us her contests. It can introduce her without naming her office.',[florence('202r',409,'The opening'),greek(409,'The title and the variants')]],
  1:['Who comes before the martyrs?','The first place of honour goes to receiving people. In Genesis, notice all the people it takes to make Abraham a hospitable man. When we come to a famous household in Constantinople we shall have to wait quite a while to meet anyone who works there.',[['nzGuests','Abraham, Sarah and the servant · Genesis 18.1–8','01018001'],['paulRace','The course and the crown · 2 Timothy 4.7–8','63004007']]],
  2:['Walking behind a woman','Read the first line of Palladius on Olympias too. His chapter in the shorter form of the Lausiac History has her following Melania. In this opening she follows a martyr who had herself followed Paul. Think of the difference it makes to the next few pages to have already seen one woman turn down a marriage.',[lausiac,['nzHome','A citizen’s place · Philippians 3.20','58003020']]],
  3:['Who could have known?','Mark the little qualifications in these first sentences. The account comes very close to the bed. Palladius’s speaker calls this common report. In [a letter to the woman herself](#/read/olympia-16), John has his own reasons for using the word virgin. What can the letter actually tell us about the marriage?',[first,widow,shortLife]],
  4:['Where are the children?','The writer quotes a verse from the First Letter to Timothy, leaving out the bearing of children. Read it in full. Then look at the tasks by which a widow might be known in the same chapter. Which of them will Olympias be praised for doing? The last line draws on another chapter of the letter.',[['abraamHands','The list · 1 Timothy 5.9–10','62005009'],['abraamHands','The younger widows · 1 Timothy 5.14','62005014'],['zfLaw','For whom is the law laid down? · 1 Timothy 1.9','62001009']]],
  5:['The other man','Here and in the Dialogue the emperor is trying to arrange a marriage within his own family. The English of the Dialogue calls Elpidius a Spaniard. Delehaye takes σπανῷ to mean a beardless young man. He admits the other reading is possible. Nobody has supplied us with Elpidius’s answer.',[second,greek(412,'Delehaye · note 1')]],
  6:['A reason to be sad','The aim ascribed to a public official is chillingly precise. The removal of her freedom to see people and to go to church is meant to bring about a change of mind by way of ἀκηδία, a wearing down of the will. The governor would profit by her despondency. Years later a friend will [ask her to account for it](#/read/olympia-health).',[greek(412,'The order given to Clementinus'),second]],
  7:['The danger in getting her way','A woman who takes pleasure in distributing her money might retain an audience for a very long time. Her proposal could remove the audience in one stroke. See how much of the real danger she can disclose in a joke. This is a speech transmitted by others. We have no copy of an imperial reply.',[second,['anMatt','The audience for a gift · Matthew 6.1–4','48006001']]],
  8:['Two readings of the road','The Samaritan leaves before the man is well. We know that because he promises to come back. Here the writer has him treating the swellings himself. Look at what the oil and wine have come to mean. How would anyone know when the next woman had done more than he did?',[['gregoryTravel','The innkeeper’s part · Luke 10.33–35','50010033'],greek(413,'The treatment')]],
  9:['Twenty thousand or a hundred thousand?','The Greek has δισμυρίας, twice ten thousand, for the silver. In the Florence copy find the word broken across lines near the foot of the second column. Bousquet gives a hundred thousand in French. This settles what we translate here. The size of the actual gift is another question.\n\nTwo names in the inventory remain in Greek dress. Bousquet connects the first with a tribunal and wonders if the second has to do with fine flour or bread. His notes are unusually candid about how little we know of either room.',[greek(413,'The printed sums'),florence('203v',412,'Gold and silver'),fr(238,'Bousquet · the other figure'),fr(239,'The rooms · notes 1–2'),['nzActs','At the apostles’ feet · Acts 4.32–35','52004032']]],
  10:['An active verb','Olympias encloses her own chamber attendants. The sentence praises the purity of the fifty women. It gives no account of their consent. Listen to the verbs given to the sisters in the next paragraph. Later, at section 15, we shall hear of the freeing of a large household. There are no names there by which to identify these fifty.',[florence('204r',413,'The first company'),greek(421,'The release of the household')]],
  11:['Two very similar names','Elisanthia, Martyria and Palladia are sisters to one another before they become sisters to the other women. Olympia is the niece of Olympias. Keep the two names separate here even if you have met the aunt under either spelling elsewhere. It takes just a few lines to get to two hundred and fifty. What could a woman coming in bring with her?',[greek(414,'The list in Greek'),['vatTimothy','Whom God wants to save · 1 Timothy 2.4','62002004']]],
  12:['Four ministries','For Olympias and her three kinswomen the word for the women is διάκονος in the singular and διακόνους here in the plural. Then the writer changes to διακονίας, ministries. Something is meant to last longer than the lives of these four. The Greek does not list the duties. For the name of the bishop who ordained Olympias herself turn to Sozomen. The order in which this Life tells things can mislead.',[greek(415,'At the head of the page'),ordination,['zfServe','Two kinds of service · Acts 6.1–4','52006001']]],
  13:['An astonishing stillness','At the heart of the list is love, called a bond in the Letter to the Colossians. Read the two lines before it there. At a distance one can see a company of women keeping vigil. How close would one have to come to see any one of them bearing with someone else?',[['avCol','What holds together · Colossians 3.12–15','59003012'],greek(415,'The company of women')]],
  14:['The price of the barley','The writer sets the household beside the women travelling with Jesus. Palladius stages an argument about the extent of the help. The deacon reports that Olympias met all John’s needs. The bishop will go so far as to say that she took the worry about daily barley bread off his mind. What could John do with the time she gave him?',[['zfWomen','Joanna and Susanna · Luke 8.1–3','50008001'],provision]],
  15:['Who is doing the judging?','The preacher has impartiality. His critics have grudges. Before taking sides compare the account given by the historian Socrates, who could admire John and think that even the good in him sometimes made life more difficult for other people. Read the paragraph just after the notice of his death.',[death,greek(416,'The charge and the victor')]],
  16:['An unusually quiet hearing','The historian Sozomen slows this moment down. He has her turn a question about arson into an examination of the man in charge of the hearing. Try [the two appearances](#/read/olympias) before going on to the sentence here.',[fire]],
  17:['Where did they send her?','Sozomen leaves her on the way to Cyzicus. Here we are taken to Nicomedia. Do we have enough evidence to describe the journey between the two? The writer is much more concerned to tell us what travelled intact. Her κανών, her rule of life, has survived the loss of the building.',[fire,greek(416,'The city in Bithynia'),shortLife]],
  18:['A handover in two parts','At the font she once received Marina. It is Marina who must now receive the women. Distinguish what Olympias asks of her while she is away from what she puts in writing before dying. The instructions are reported. We cannot turn over a page here and read the document.',[greek(416,'The goddaughter'),harbour,['avPhil','To depart and be with Christ · Philippians 1.23','58001023']]],
  19:['The traveller takes command','The emperor once arranged for the safekeeping of what was hers. Now even the bishop who has her body is to let it go. That comparison belongs to a reader of the story. The account expressly locates the instruction to the bishop in a dream.',[greek(412,'Something to be kept under guard'),harbour,shortLife]],
  20:['They fasten the doors','The keepers’ first response to a church standing open in the night is to secure it. The narrative could have made these men instantly obedient. Take a moment over their suspicion of their own imaginations. How many people does this story finally require to go out and see?',[greek(417,'The return of the messenger')]],
  21:['Carrying the Gospel outside','It is easy to miss the liturgical action while watching the boat. Books, light, incense, the entire neighbourhood of men and women in monasteries. What public act does the writer want us to recognise as the answer to a dream? For the place of this chapter in the Life see Bousquet’s argument for a later addition.',[greek(418,'Thomas’s church'),fr(255,'The question about chapter 11'),fr(258,'What Bousquet allows')]],
  22:['The day is easier than the year','The story has already taken us past John’s death in September 407. If Arcadius died on 1 May 408, as the dates in Socrates imply, there is no 25 July left in his reign. Delehaye reports another reckoning, in August. The OCA gives 409 for Olympias, Nominis about 410. The day of commemoration need not secure a year.',[greek(418,'Chronology · note 1'),death,reign,shortLife,['olyN','Nominis · a date with room on either side']]],
  23:['Whose death?','First we read of the death of Olympias. Now we hear of “the death of the holy woman”. Does Marina die before Elisanthia becomes superior? Bousquet thinks so. Delehaye considers a temporary care of the house without the title, and admits he is stuck. Even the two pages of the note are worth reading together.',[greek(418,'Delehaye · note 2, continued overleaf'),greek(419,'The last lines of the note'),fr(244,'Bousquet · note 2')]],

  24:['A beginning after the ending','Here is an entire second portrait after a burial and a succession. Try the long chapter of the Lausiac History. On the left in col. 1249 one can follow the same list from a city to the furthest corner. Here, with Bousquet, I have taken the difficult word after “poor” to concern the people in prison. Compare φυλακαῖς, prisons, in that column.',[longForm,greek(419,'The editor on sources and the prisons, note 4'),fr(245,'The French list')]],
  25:['A body without matter','A cascade of Greek words beginning with a sound of negation. There is no vanity, no artifice, no sleep. Even matter disappears. Three lines later we are with a woman with chronic stomach trouble. Read with [the urgent advice about her health](#/read/olympia-health). Praise cannot tell another sick person what to eat, how long to stay up or when to wash.',[greek(419,'An alphabet of praise'),provision,reversal]],
  26:['Greetings to three women','Try reading Romans with the names here in mind. A man in exile can do his work because a woman is at work on his behalf. To whom does Paul actually address a greeting, and who is being added to his list centuries afterwards?',[['zfPersis','Three labourers · Romans 16.12','53016012'],['anPhil','Whose concerns? · Philippians 2.21','58002021'],provision]],
  27:['Her own hands','There is such a rush of names that the verb can slip by. With Optimus dying in a city away from his own, Olympias closed his eyes. Try saying the list aloud again, this time keeping him there. In [another death chamber](#/read/macrina) it matters very much whose hands they were.',[greek(420,'At line 13'),provision]],
  28:['What to give a sinner','The sick get a visit and the lost a guide. For a sinner, the verb is συμπενθεῖν, to grieve with someone. Try putting the person who grieves in the other chair. What would have to change in a conversation about something one of them had done?',[greek(421,'The verbs at lines 8–11'),['anCor12','When one member suffers · 1 Corinthians 12.26','54012026']]],
  29:['The limits of a change of clothes','Here at last is a claim that she freed the people she owned. The writer then asks us to judge their standing by the look of their clothes. Does this tell us whether the fifty women of section 6 could decline the invitation? What could only the women tell us?',[greek(414,'The chamber attendants'),longForm]],
  30:['How old is this “I”?','Find αὐτόπτην, an eyewitness, near the bottom of the left column in the long Lausiac chapter. An almost identical “I” is speaking there too. The form διηγούμενος is masculine here. Look at the variants at the foot of p. 421. Delehaye even prints part of the clause about friendship from that parallel text. One must first ask whose words are being reused before turning this into the signature of a male contemporary.',[longForm,greek(421,'In particular, variant 16'),greek(409,'What the editor means by L'),hypothesis]],
  31:['The women counted in a city','The Greek ὁμολογήτριαι makes the women audible. In the Life, the voice counting her among them belongs to a whole city of believers. Compare the much shorter ending of Palladius in Clarke’s English. It leaves out the dance.',[lausiac,greek(422,'After the snow of accusations')]],
  32:['What she says to us','A writer who could put speeches in her mouth now asks us to listen to her through someone else’s letters. Compare the wording of the first command with both letters below. Then listen for the exchange of blood and flesh, the very things a reader might have imagined to be the enemy after section 13.',[['scHead','What was handed on · 1 Corinthians 11.2','54011002'],['zfTrad','What was taught · 2 Thessalonians 2.15','61002015'],['doDays','How to walk · Ephesians 5.15–16','57005015'],['doPower','The struggle · Ephesians 6.12–13','57006012']]],
  33:['The last person in the sentence','The work of correction would be much simpler if the sentence stopped at “rebuke”. It runs on until the person speaking is the one in danger. The writer has stitched two letters together. Open the second one a line further to find [what Sergia asks her sisters to do](#/read/sergia-burdens).',[['paulRace','The rebuke · 2 Timothy 4.2','63004002'],word,['vatPeace','What is forbidden · 1 Thessalonians 5.15','60005015'],['nvSow','The household · Galatians 6.10','56006010']]],
  34:['The prayer that follows the threat','The warning uses a woman’s exposure to punishment to make a point about a person promised to Christ. A person in danger from a spouse needs protection. It would be a cruelty to use this image to keep anyone there. Notice the change from the third person to the first when the author comes to pray.',[greek(423,'The last appeal of section 17'),fr(250,'An alternative construction, note 5')]],
  35:['Who lives at the end of the page?','Of the two manuscripts used for this printing only Florence carries this prayer here. The writer asks to be remembered in the masculine. Find the Amen in the narrowing column before deciding whether that settles the authorship of all that precedes it. In Paris a reader was sent on to a woman who calls herself a sinner in the feminine.',[florence('210r',425,'The end on the left'),greek(423,'See the note to section 18'),greek(405,'The direction to the reader in Paris'),both]]
}

export const sergiaNotes:Notes={
  0:['Who has the floor?','The reader asks a father for a blessing. In the next line a woman takes responsibility for the book. In Paris there is a homily between these two works. The direction which sends the reader past it preserves this abbess’s title and name.',[greek(405,'Read the rubric across the page turn'),both,['zfSergia','The work and its author · Pinakes']]],
  1:['Readers with a job to do','The confidence of the opening is part of the document. In the Life we just read, a question remains about which woman actually succeeded Olympias. Here a successor writes to successors. Notice the scope of what she claims. Some things came from the mothers who taught her.',[greek(418,'The question of succession in the Life'),hypothesis]],
  2:['Enough to live on','The destruction of the Great Church in the Nika revolt of January 532 is independently known. For the six years, the house near Saint Menas and the way the women escaped, we are listening to Sergia. Her word for the bakery is related to the term for the bakers we shall meet at section 7. Bousquet translates it as a mill.',[['zfChurch','Mainstone · the fire and the new church'],greek(45,'Pistrinum · note 3'),fr(259,'The six years')]],
  3:['The end of a Gospel','Read the last verse of Matthew first and then the words Sergia gives to Olympias. How far does the promise extend in each? In a few lines the abbess will give us a different wording of her promise. She has already told us whose grace makes a return possible.',[['syMt28','All the days · Matthew 28.20','48028020'],greek(47,'What the sister heard, lines 7–8')]],
  4:['An ounce of water','Resist the measuring cup. The Theodosian Code uses the same unit for rights to a water supply. Its comparison is between houses with baths and includes an upper allowance of three. That earlier law offers a sense of scale, no proof of the terms of this particular grant. Mainstone dates the dedication of the church to December 537. The sequence around Christmas is Sergia’s.',[three,['zfChurch','The month of dedication · opening extract'],fr(260,'A different attempt at reckoning · note 2')]],
  5:['Two fires, two shores','Leave the women by the Great Church for a moment. The building on fire now is at Brochthoi. Read [how the body got there](#/read/olympias-doors) before following Sergia across. The word “godless” is hers, in a story told under the pressure of invasion. It tells us nothing reliable of the faith of an individual Persian.',[greek(46,'The editor’s notes on the raid and the water'),shortLife]],
  6:['The bones in the plural','In Sergia’s psalm the Lord guards their bones. The English psalm linked here speaks of his bones. John’s Gospel makes the line part of the account of the death of Jesus. Let the psalm keep its place here too. How does the woman trying to gather every bone understand the promise of God to guard them?',[['nrPot','Honour for honour · 1 Samuel 2.30','09002030'],['syPs34','Psalm 33 in the Greek numbering · Psalm 34.21','23034021'],['taJohn','In the Passion · John 19.36','51019036']]],
  7:['Who had the dream?','Sergia knows what she saw across the water. What a sister saw at home she had to learn on her return. Notice where the two reports meet. The account offers something more intimate than the custody of a relic. Συνδιαγωγή is the sharing of time, a life spent in someone’s company.',[greek(45,'A promise of presence'),['ps136','Who alone works wonders? · Psalm 136.4','23136004']]],
  8:['Sergia and Sergius','Sergius is the patriarch to whom the abbess applies. It is John who comes to the house. The nickname associates him with the bakers. Remember who had an allowance of the city’s bread in the Life, and who acquired it again from Justinian in this book.',[greek(415,'What Olympias gave away'),greek(47,'The dates and the nickname · notes 1–2'),fr(262,'Bousquet on the bakers · note 3')]],
  9:['A vessel for baptism','The rare verb ἀπομυρίσαι names a ritual treatment of the relics. “Bathe” is approximate. Bousquet speaks first of removing water and then of anointing. The writer’s concern is what everyone could see on hands and cloth. This is her claim for a wonder in the presence of witnesses. We cannot examine the materials ourselves.',[greek(47,'The vessel · line 21 and note 3'),fr(262,'At the arrival of the priest'),fr(263,'The second clergyman')]],
  10:['Where have we come ashore?','Go back to [the end of Olympias’s life](#/read/olympias-life-8). Here is her fair-weather harbour again. The expression εὔδιος λιμήν can travel from one writer to another as easily as a line of a psalm. Look also at the repeated description of the rule before you consider Riehle’s case for a single writer.',[harbour,greek(48,'The harbour, lines 14–15'),hypothesis]],
  11:['Thomas twice','The writer sends us to the apostle who wants to see. He is also the patron of the very church from which she has just taken the relics. The difficult last sentence seems to mention a woman’s ankles. Bousquet hazards a very different reconstruction and warns that he finds the text unintelligible. Keep the uncertainty with the report. Nothing here supplies a way to diagnose illness in another person.',[['avJohn20','The two sayings are close together · John 20.27–29','51020027'],greek(48,'The last lines of the page'),fr(264,'The translator’s reservation · note 1')]],

  12:['Time will run out','She worries that the sheer number of miracles will bore the listeners. The Life too has a narrator who fears running out of time to tell us everything. Compare the last lines on p. 421. There the storyteller speaks of an eyewitness. Here the verb “we see” asks us to imagine a room full of witnesses.',[greek(421,'The time to tell it, lines 23–29'),fr(264,'What she fears of her hearers')]],
  13:['A way under pressure','It is hard to carry into English the proximity of θλῖψις, affliction or pressure, to τεθλιμμένη, squeezed or constricted. Hold on to that sense as you read the next promise in the psalm. Can someone in a tight place count on having enough space to be heard?',[['dvMatt','The road · Matthew 7.14','48007014'],['taPs145','The Lord is near · Psalm 145.18–19','23145018']]],
  14:['Whose children?','The abbess calls the women her own children before reminding them that they are the children of someone else. The address takes in women who will first come through the door when Sergia is dead. Notice what is expected of the last arrival.',[['nzVeil','An unveiled face · 2 Corinthians 3.18','55003018'],['matt25','The lamps and the wait · Matthew 25.1–13','48025001']]],
  15:['A mother learning her line','The words beginning “Here am I” will come again in the last paragraph. In Isaiah a prophet stands with children whose very names are signs. In Hebrews it is Christ who speaks. What does the mother of this house want to be able to say when her work is done?',[['zfIsa','The signs · Isaiah 8.18','29008018'],children]],
  16:['An eye that stays put','The eyes in the portrait of Olympias are fixed on Christ at the moment when the narrator tells us they are full of tears. Here is something close to the same Greek adjective, ἀμετεώριστος. Can a person see steadily through tears? What might that mean for the woman watching someone else cry?',[greek(421,'The spring in summer, lines 20–23'),greek(50,'The mind and the gaze, line 15')]],
  17:['Whose burden?','Pause over the sound of ἀλλήλας, ἀλλήλας, ἀλλήλαις, ἀλλήλων. In English we can still hear four times “one another”. The Greek lets us hear the women in particular. Listen for the verb “carry” a second time with the yoke and a third with their lamps.',[['scilLove','Honour · Romans 12.10','53012010'],['doDays','Submission · Ephesians 5.21','57005021'],word,['avHumble','Rest · Matthew 11.28–30','48011028']]],
  18:['An invitation and a closed door','Sergia is free with her Gospel phrases. In Matthew the host puts a question about the garment to one man. Here ἔχουσαι puts it to a company of women. Compare the last refusal too with two different scenes in Matthew and Luke.',[['matt25','The kingdom · Matthew 25.34','48025034'],['yrMarriage','The guest · Matthew 22.12','48022012'],['matt25','The women outside · Matthew 25.10–13','48025010'],['tatevTower','Who are you? · Luke 13.25–27','50013025']]],
  19:['After the Amen','There is more to be said. The word for sharing a life in section 6 has come back, and so has the rule which survived the first fire. Listen to the change from the saint’s work of waking the community to the present work of waking themselves.',[greek(47,'Her company · line 3'),greek(44,'Her rule · line 16'),['blClothed','Time to wake · Romans 13.11','53013011']]],
  20:['What has she done?','The same root gives us both the distress she has caused and the distress of people in charge. She comes close to defending herself. For the short sentence before “Yet” I follow the printed Greek, which leaves us to supply the sense of “well”. Bousquet reports a different verb form in Paris and makes it a wish. The difficulty does not reach the words “forgive me”.',[greek(51,'The contested line, 24'),fr(267,'What Bousquet read · note 4'),['doPrison','An account to give · Hebrews 13.17','66013017']]],
  21:['If I can speak','The woman who has spoken with complete confidence of someone else’s prayers now uses a little “if” about her own freedom to speak. Compare the assurance with which the Life pictures Olympias asking for the reward of her good works. There is a question left for the women listening. Will they do for Sergia what she hopes to do for them?',[greek(422,'With freedom to speak · line 11'),children,['dvJames','For one another · James 5.16','67005016']]]
}

type Work=typeof life|typeof returnHome
function part(work:Work,start:number,end:number,pages:string,span:string,minutes:number,lead:string,cue:string,...refs:Citation[]):Reading{
  const [source,,anchor]=greek(parseInt(pages),'')
  return {work,source,anchor,local:[work,start,end],minutes,lead,cue,
    span:span+' · '+(pages.includes('–')?'pp. ':'p. ')+pages,references:refs}
}
const before='A widow in the imperial city'
const here='The house by the church'
const absence='Places of exile'
const memory='Another portrait'
const last='To those who hear'

const guide:GuidePart[]=[

  {movement:before,title:'Whom will she follow?',
    reading:part(life,0,2,'409–410','Title and section 1',3,
      'Before you meet Olympias, imagine the person holding the book at the front of the room. The title declares what she became. There is one more line before we can begin.',
      'Read through the first mention of Olympias after the title. The opening gives us a choice of ancestors. Notice the distinction reserved for hospitality and the woman who is allowed a paragraph to herself.',
      florence('202r',409,'One opening in a different hand'),lausiac),
    pause:'Who taught you to do something that mattered to them without ever knowing you were watching? What has this writer done to make two women who never met into such a pair?'},
  {movement:before,title:'The man she did not marry',
    reading:part(life,3,5,'410–412','Sections 2–3',4,
      'The first arguments about the life of Olympias concern her marriage. They begin before she is allowed a word. The writer has an interest in placing her among the virgins. The emperor, meanwhile, has a candidate.',
      'Read until the end of her first message to Theodosius. Keep track of who is responsible for each claim about Nebridius. Then try to hear what changes when she addresses a king about another king.',
      first,shortLife,widow),
    pause:'There is a difference between declaring a man unworthy of his wife and finding words for a bereaved woman who will not be married again. Where do you hear it? Give the dead man a little time in the story too.'},
  {movement:before,title:'An opportunity for an emperor',
    reading:part(life,6,7,'412–413','Section 4',3,
      'Theodosius has a considerable weapon at his disposal. He can keep this young widow from touching the money with which she proposes to change the circumstances of a great many people.',
      'Begin with the writer’s curious reminder of a later crisis. Follow the prefect as far as the church door. In her reply ask at what point, if any, Olympias stops being funny.',
      second,['anMatt','Giving in secret · Matthew 6.1–4','48006001']),
    pause:'Could she have meant every word of her thanks? In her plan there would still be someone in danger of becoming vain at the sight of such generosity. Who would that be?'},
  {movement:here,title:'Where the things went',
    reading:part(life,8,9,'413–414','Section 5',4,
      'The imperial ban is lifted. A change of scene brings us abruptly to an inn, with a patient and two sorts of medicine. Then we are in a city with houses, land and a fortune to dispose of.',
      'Read the entire inventory. Listen for the two biblical stories it calls to witness. Then look at what Sozomen remembers of the advice she got from the bishop. The Life can put events years apart cheek by jowl.',
      ['gregoryTravel','On the Jericho road · Luke 10.33–35','50010033'],['nzActs','In Jerusalem · Acts 4.32–35','52004032'],ordination,florence('203v',412,'The inventory')),
    pause:'What does a house include? Keep a place for the people who worked in it, even while this list gives us the name of a building and the names of four provinces.'},
  {movement:here,title:'The first fifty',
    reading:part(life,10,12,'414–415','Sections 6–7',4,
      'If you were looking for the first women of the community on the south side of the Great Church, you might expect to recognise a few of the names. Look instead for a description of a job.',
      'Trace the way up into the church. Follow the first group, then the three sisters, then the girl who nearly shares a name with her aunt. Read as far as the provision for the future of the house. Come back to the first verb about the fifty.',
      ordination,florence('204r',413,'Women brought into the house'),greek(421,'The praise of emancipation, section 15')),
    pause:'Suppose a chamber attendant and a senator’s daughter found themselves next to each other in church. Which has been given most to say on this page? What would have been the first sign that power between them had changed?'},
  {movement:here,title:'A distance of one wall',
    reading:part(life,13,14,'415','Section 8',3,
      'No one can come in. The exception turns up in the same sentence. The household left on its own with the archbishop is keeping vigil, and the writer sees it as a choir.',
      'Listen first for what John gives and then for what goes in the other direction. Stay until the last sentence, where the distance across which food needs to travel has changed almost beyond recognition.',
      ['zfWomen','The women on the road · Luke 8.1–3','50008001'],provision),
    pause:'Recall a day on which someone else saw to it that you ate. What could you do on that day simply because you had been spared the need to think about food?'},
  {movement:absence,title:'They send her away too',
    reading:part(life,15,17,'415–416','Section 9 to the first part of section 10',4,
      'John’s supporters will remember the campaign against him as an assault on the truth. In these pages the reader is asked to see all the way into the hearts of the men behind it.',
      'Read through the first mention of Olympias’s rule in Nicomedia. Watch the time of the story. At what point have we gone ahead to John’s death and then come back to the fight to recall him?',
      death,fire,shortLife),
    pause:'What part of the community’s common life could go into exile in the person of one woman? Where must that account of its survival fall short?'},
  {movement:absence,title:'The letter to Marina',
    reading:part(life,18,18,'416–417','Section 10 · the last instructions',2,
      'The letters we still have are largely addressed to Olympias. Here is the trace of one she sent. Her choice of recipient takes us to the water of a baptism years before.',
      'From the crown of endurance to the harbour. Read it once for what happens in Nicomedia, a second time for what is happening at a distance. Look hard at the order in which God and a particular woman are asked to take care of the sisters.',
      ['avPhil','Paul’s wish · Philippians 1.23','58001023'],greek(418,'What Marina did, section 12')),
    pause:'Do you think it would have been easier for Marina to get the message the second time? What might she need to know, as the other women’s future is put into her hands?'},
  {movement:absence,title:'What woke the keepers',
    reading:part(life,19,22,'417–418','Section 11',5,
      'The harbour of the last sentence turns into a journey by water. Another voice may have entered the book here. See the curious ending on p. 418 and the extra words in the Florence copy.',
      'Follow the coffin to shore and stay with the two keepers of the church. What do they make of the evidence of their own eyes? Read past the procession to the date. Then see the note on the year.',
      shortLife,fr(258,'Bousquet on the place of this story'),hypothesis),
    pause:'In which direction did you expect the doors to open? How is the Christian understanding of a body after death being acted out in the preparations to go and meet it?'},
  {movement:memory,title:'Two women to follow one',
    reading:part(life,23,23,'418–419','Section 12',2,
      'We are back with the woman who received the letter. There has been no account of the journey of Marina herself or of the appearance of any new candidate to take her place.',
      'Read until Elisanthia is walking in someone’s virtues. Try to put a name to the holy woman each time the phrase occurs. If the order seems clear, try the alternative in the note.',
      greek(418,'The note crossing the page'),fr(244,'A reader who chose Marina')),
    pause:'The narrator can insist on an unbroken rule even while leaving the succession in doubt. What would it have meant to feel no loss? Whose care would make it possible to say that?'},
  {movement:memory,title:'A woman with no body?',
    reading:part(life,24,25,'419','Section 13',3,
      'For the second time a reader with a perfectly good ending in hand is asked to start again. It will take only a few lines to reach the ends of the earth.',
      'Read the praise in one breath if you can, until you come to a little tunic. The shift of scale is extraordinary. The letter in which John begs her to look after her health belongs beside this account of her abstinence.',
      longForm,provision,reversal),
    pause:'When did you begin to feel the weight of a real body? Consider a small kindness to your own body, especially if praise for doing without things has ever made it harder to accept help.'},
  {movement:memory,title:'A greeting meant for someone else',
    reading:part(life,26,27,'419–420','Section 14',3,
      'Here is the daily provision for John again. With Paul’s help the writer is going to give the person who made it possible a place in a letter that had been circulating for centuries before her birth.',
      'Read the three names from Romans. Continue through the much longer list of male guests. Look for a pair of hands in the middle of it and read through to the last women in the paragraph.',
      ['zfPersis','Women in Rome · Romans 16.12','53016012'],provision),
    pause:'One of the things a letter can do for someone far away is name them before their neighbours. What sort of welcome could that be for a person whose name is usually lost among all the others?'},
  {movement:memory,title:'Grieving with a sinner',
    reading:part(life,28,29,'421','Section 15 · a reputation for kindness',4,
      'This is the nearest we shall come to a second look at the household that provided the first women of the monastery. Before we get there is a nearly breathless sentence about the people who sought her out.',
      'Read from her sympathy to the spring in summer. If you meet a group of people who have already appeared, stop and see what has become of them. Pay attention to what the writer thinks people could tell from looking.',
      ['scilHonour','An exhortation to submit · 1 Peter 2.13','68002013'],greek(414,'The attendants in section 6'),longForm),
    pause:'People bent on honouring someone for being poor need a way of recognising poverty. What can they mistake for it? How far does a person have to be free to decide what to wear before clothes can say anything of the kind?'},
  {movement:memory,title:'I saw her',
    reading:part(life,30,31,'421–422','End of section 15 and section 16',3,
      'Someone suddenly leans across the page to introduce himself. He will vouch for the woman whose story he has been telling us. In a sentence or two an entire city is called to witness.',
      'From the question about time to the woman dancing in the kingdom. Then look down the left column of the long chapter of the Lausiac History, to the last few lines. Find the same claim and follow it into the next column.',
      longForm,lausiac,hypothesis),
    pause:'If I tell you in another person’s words that I saw something, where does their testimony end and mine begin? What part has a whole city in the recognition of a saint?'},
  {movement:last,title:'Who will pray for the writer?',
    reading:part(life,32,35,'422–423','Sections 17–18',5,
      'The last words we hear from Olympias will come almost entirely from the Bible. As you follow the change from a battle to a wedding, notice how the writer arranges for his own future with the people listening.',
      'Read from the appeal for her prayers to the appeal at the end in the Florence copy. In between, pick out the things Paul is understood to mean by armour. Notice how we are to handle a person who has lost a fight.',
      ['doPower','Paul’s list · Ephesians 6.12–14','57006012'],word,florence('210r',425,'The last prayer')),
    pause:'What would you want from a companion who could see you were about to fall? In the Paris copy we are directed on to [the account by Sergia](#/books/sergia). She will end with a request of her own.'}
]


const walls='A house twice built'
const across='Across the water'
const read='Who will believe her?'
const after='To the women who will come after'
const sequel:GuidePart[]=[
  {movement:walls,title:'A book for my successors',
    reading:part(returnHome,0,1,'44','Title and section 1',2,
      'An abbess takes over the telling. In a Paris manuscript a few words at the foot of [the Life of Olympias](#/books/olympias-life) send the reader several leaves ahead to precisely this place.',
      'Take the opening as an address. Mark each person from whom Sergia says she has received something, and each person towards whom she has incurred an obligation as a result. Stay for the last two nouns describing what happened to the house.',
      greek(405,'The instruction to turn ahead'),both,hypothesis),
    pause:'There are people who have the job before you. There are the people who have it afterwards. When would an account written for the second group need to tell them what went wrong in the days of the first?'},
  {movement:walls,title:'The house near Saint Menas',
    reading:part(returnHome,2,4,'44–46','Sections 2–3',4,
      'In January 532 the Great Church of Constantinople burned in the Nika revolt. The building dedicated in December 537 is Justinian’s Hagia Sophia. Listen to a story of the same fire told from next door and at some distance in time.',
      'Begin with the unbroken rule. Follow the women out into the city and count the years until they return. Read to the second mention of a gift of water. The words given to Olympias in the middle reach forward to the next sitting.',
      ['zfChurch','Mainstone on the rebuilding'],three,['syMt28','The promise in Matthew · Matthew 28.20','48028020']),
    pause:'Where was the monastery in the years it had no building on this site? Try each answer against the list of things the emperor had to provide for its return.'},
  {movement:across,title:'An abbess in a hurry',
    reading:part(returnHome,5,7,'46–47','Sections 4–6',5,
      'There has been another fire. The city is threatened from across the water. In the first account of the burial, a coffin came to rest at the church of Saint Thomas. That is the place to which the writer must now go.',
      'Read until Sergia has heard what happened in the monastery while she was away. Attend to her feelings when she first gets the news and when she gathers what she came to find. What does she mean by the word “alone” near the end?',
      harbour,['syPs34','How a bone can be kept · Psalm 34.21','23034021'],['ps136','The maker of wonders · Psalm 136.4','23136004']),
    pause:'What sort of presence could be experienced as the return of a woman who had been absent for centuries? Hold on to the difference between the two places in the story as you think about that question.'},
  {movement:across,title:'The priest and the cloths',
    reading:part(returnHome,8,9,'47–48','Section 7',3,
      'The women have received the body. The abbess contacts the patriarch. The paragraphs that follow describe blood on the hands and faces of two men as they attend to the remains.',
      'Take a moment over the interruption after the decision to send a priest. Why does Sergia need her reader’s trust at this point? Follow the movement from hand to face twice, then wait for the first words spoken by the crowd.',
      fr(262,'At the vessel for baptism'),fr(263,'The second gesture')),
    pause:'For the second man there is already a precedent. What can someone who has stood by another person at a burial learn simply by watching their hands?'},
  {movement:read,title:'The reader and the doubter',
    reading:part(returnHome,10,11,'48','Section 8',4,
      'After telling us about the burial Sergia is going to argue that she is answerable for what she leaves out. We are about to hear of some remarkable healings and a very difficult sentence about a woman in distress.',
      'Read her case for reading the lives of the saints aloud. Which apostle does she choose to make it? Keep the words from his Gospel apart from what she reports of the people whose illnesses she attributes to demons.',
      ['avJohn20','What Thomas asked for · John 20.24–29','51020024'],fr(264,'A difficulty at the end')),
    pause:'The sister who had the dream was not there when Sergia found the bones. Who has to take someone else’s word for what happened? What do you make of the writer’s request for belief?'},
  {movement:read,title:'The limit of an audience',
    reading:part(returnHome,12,13,'49','Sections 9–10',3,
      'A woman who has just told us why she must go on will now explain why she must stop. See how she manages to bring the children in before she leaves the subject of cures.',
      'Read until the last word from the Psalms. Place the verse about the few who enter beside the promise that the Lord is near to all who call to him in truth. Listen for the name of the one who is said to act.',
      ['dvMatt','Who gets in? · Matthew 7.14','48007014'],['taPs145','Who can call? · Psalm 145.18–19','23145018']),
    pause:'It is possible to be quite near a person and to be wearying them with a story about a saint. What has the abbess noticed about the people to whom she owes an account?'},
  {movement:after,title:'Words to learn before dying',
    reading:part(returnHome,14,15,'49–50','Sections 11–12',3,
      'The room changes when the listeners become “my children and my sisters”. The abbess speaks to women she knows and to women whose names she can never learn.',
      'Read as far as the line the abbess hopes to speak before God. Keep track of which woman she calls mother. Then look for the much older words she wants to make her own.',
      ['matt25','The lamps · Matthew 25.1–13','48025001'],['zfIsa','A prophet’s family · Isaiah 8.18','29008018'],children),
    pause:'She wants to be able to look God in the face. What help must she have from the women who answer to her before that meeting can take place?'},
  {movement:after,title:'The things we agreed to carry',
    reading:part(returnHome,16,18,'50–51','Section 13',4,
      'In the Life it took a list of names to tell us whom the women in this house had served. In the next few lines, pronouns will do.',
      'Read to the first Amen. See where the words “one another” come in. Look back for the commandment called kindly, then for another thing that is described in just that way. Try hearing the different wedding scenes separately.',
      word,['avHumble','Yoke and burden · Matthew 11.28–30','48011028'],['yrMarriage','At the wedding · Matthew 22.12','48022012'],['matt25','A voice they long to hear · Matthew 25.34','48025034']),
    pause:'They left the world and its cares. Which things are they now bound to carry? Take a moment over the time before you can tell what somebody else is carrying.'},
  {movement:after,title:'If I have hurt you',
    reading:part(returnHome,19,21,'51','Sections 14–16',4,
      'The last three paragraphs come after what sounds very much like the end of the book. The abbess still needs something from the women beside her. Read her defence of her office as slowly as her request for pardon.',
      'From her trust in Christ to the second appearance of the line about the children. Notice what she asks of her hearers first and what she will promise them only on a condition.',
      ['blClothed','The time to wake · Romans 13.11','53013011'],['doPrison','Responsibility for people · Hebrews 13.17','66013017'],fr(267,'A difficult line · note 4'),children),
    pause:'If the freedom to speak that Sergia hopes for is granted her, what will she use it for first? What would someone under her authority need the freedom to say to her now?'}
]


export default {
  sources,
  guides:{[life]:guide,[returnHome]:sequel},
  books:{
    [life]:{title:vita,by:anonymous,art:'olympias',genre:'Life',scope:'Constantinople · date disputed · eighteen sections',
      note:'One wall separated the monastery from the bishop’s house. Advice went one way, the cost of a day’s living the other. In exile the arrangement was to hold across the width of Asia Minor. Begin with [the wall](#/read/olympias-wall) and try to account for everyone it would have taken to keep the two houses going.\n\nRead the whole Life for the women whose names scarcely surface in the accounts of John. Be prepared for it to end several times. It contains the words of a man who claims to have known her. They also turn up in a longer version of another book. The common dating to the fifth century has been challenged. Alexander Riehle makes a case for the seventh-century abbess [Sergia](#/books/sergia) having written both accounts. See his abstract and try tracing the word “rule” through the two books.',
      borrow:'For English I would borrow Elizabeth A. Clark. One volume puts the Life and the account by Sergia into your hands. For Greek and French with all seventeen letters to Olympias, ask for Malingrey’s enlarged edition, 13 bis. The working English here follows the older Greek printing linked below. Its small letters after section numbers are just finding aids.',
      editions:[
        ['zfLife','The Greek used here, with the readings of Paris and Florence in the lower margin. Begin in the lower half of p. 409.','page=415'],
        loan,
        ['zfClb','St Andrews locates the Life at pp. 129–142 in Clark.'],
        ['zfClark','Publisher’s record for the volume of essays and translations.'],
        ['zcLife','Anne-Marie Malingrey, Greek and French. See the Life on pp. 406–448.'],
        sourceBook,
        ['zfBousquet','An earlier French translation begins at the heading Traduction on p. 234. Compare the list of gifts on pp. 238–239.','page=242'],
        ['zfRiehle','The 2026 argument for reading the two accounts as the work of one abbess. Abstract only here.'],
        ['zfPages','Read the title on f. 202r. Return to the first column of f. 210r for the extra prayer.','page=409'],
        ['zfFlorence','The shelfmark, date and catalogue reference for this copy.'],
        ['zfParis','For the copy containing both works find Grec 1453, ff. 200v–214v.'],
        ['zfPrinted','Compare the eyewitness at the foot of col. 1249 with section 15 of this Life.','page=663'],
        ['laus','A very different length in Clarke. See how much is left of sections 13–16.','C56']
      ]},
    [returnHome]:{title:account,by:abbess,art:'olympias',genre:'Testimony',scope:'Narration Concerning St. Olympias · seventh century · sixteen sections',
      note:'The woman who went to fetch the body was away from home on the night of the dream. So the story has to come to her, from a woman who stayed behind. Start with [the crossing](#/read/sergia-crossing).\n\nRead all the way to [the plea for forgiveness](#/read/sergia-pardon) for a rare opportunity to hear a superior address the women in her care. The abbess makes very strong claims for what she and others have seen, including blood issuing from the relics in section 7. She can ask us to believe her about a miracle and still be unsure what sort of reception awaits her in heaven.',
      borrow:'Clark’s volume will give you this account in English beside the anonymous Life. In a catalogue look for Sergia’s Narration Concerning St. Olympias. The word “translation” in descriptions of the work can mean the carrying of a body from one place to another. Here you can read the complete Greek with a working English version.',
      editions:[
        ['zfReturn','Start at Διήγησις on p. 44. The whole text occupies eight pages.','page=52'],
        loan,
        ['zfSerb','St Andrews gives the English title in Clark.'],
        ['zfRecit','Bousquet’s French begins on p. 258. At the end turn the page for the last prayer.','page=274'],
        both,
        ['zfLife','In the introduction to the Life, see the instruction to a reader of the Paris copy at the foot of p. 405 and the head of p. 406.','page=411'],
        ['zfSergia','The catalogue entry for this work under Sergia, CPG 7981.'],
        hypothesis,
        ['zfChurch','The fire and the rebuilding in the sixth century. Read the opening paragraph.']
      ]}
  },
  extras:{
    'olympias-wall':{person:'olympias',title:'Just one wall',
      reading:part(life,13,14,'415','Section 8 · the two houses',3,
        'Imagine standing between the women’s monastery and the house of the bishop of Constantinople. Try to work out what can pass between the two. Then the bishop is sent away.',
        'Begin with the stillness of the women. Keep the last sentence in view while you read the account in Palladius. Find the question his deacon asks about Olympias and the very specific item in the reply.',
        provision,['zfWomen','The company of Jesus · Luke 8.1–3','50008001']),
      note:'Who has been set free for the service of the Gospel here? Consider what freedom to give and receive might have cost [the first women in the house](#/read/olympias-fifty).'},
    'olympias-fifty':{person:'olympias',title:'The women without names',
      reading:part(life,10,11,'414','Section 6 · the founding company',3,
        'The property adjoining the Great Church belongs to Olympias. Among the people about to appear are three sisters with means of their own. Others are already in her service.',
        'Read through to the total at the end of the section. Which women are given a decision to make? Try the same question with the later passage about the release of the household in front of you.',
        florence('204r',413,'In the Florence copy'),greek(421,'The later claim · Section 15')),
      note:'If you had only this account, how much could you say about the freedom of a woman who had made a rich widow’s bed? Continue with [the four ministries](#/read/olympias-life-5).'},
    'olympias-marina':{person:'olympias',title:'A woman she had received',
      reading:part(life,17,18,'416–417','Section 10 · a goddaughter',3,
        'Olympias has been trying to get her friend John recalled to Constantinople. Now she herself is forced to go. In her hands is the future of the community she founded beside the Great Church.',
        'Read until the harbour at the end of section 10. Trace the passage of responsibility from one woman to another. Count the occasions on which Marina is asked to stand in for someone.',
        greek(418,'Both women who looked after the house · Section 12'),fire),
      note:'At what point did Marina cease to be a temporary help to a woman away from home? See [how hard it is to tell](#/read/olympias-life-10).'},
    'olympias-doors':{person:'olympias',title:'Why the doors were shut a second time',
      reading:part(life,19,21,'417–418','Section 11 · a boat in the night',4,
        'In the Life, Olympias dies far from the women who have lived with her. This chapter relates how she is said to have come to be buried by a church of Saint Thomas. Readers have disagreed over when it became part of the book.',
        'Follow the journey from the bishop’s dream to the tomb at Brochthoi. Look for the change from things seen while asleep to things a whole company can be called to do.',
        shortLife,fr(258,'A proposed addition to the Life'),hypothesis),
      note:'What was the right thing to do when the doors swung open? Long afterwards [an abbess crosses the water](#/read/sergia-crossing) to find the place burnt.'},
    'sergia-crossing':{person:'olympias',title:'The night the abbess was away',
      reading:part(returnHome,5,7,'46–47','Sections 4–6 · at Brochthoi and at home',4,
        'The founder of the women’s monastery beside the Great Church in Constantinople has long been dead. Now there is news of a fire on the far shore, at the place of her burial. The abbess who tells this story goes herself to find what is left.',
        'Read until Sergia has learnt what happened in her absence. Notice the words Sergia turns to when she finds the remains in water, and the ones she reports on a sister’s authority. Compare the promise earlier in the same book.',
        greek(45,'The earlier promise · Section 2'),['syPs34','A line from a psalm · Psalm 34.21','23034021'],['taJohn','A line from the Gospel · John 19.36','51019036']),
      note:'The abbess tells us what it was like to have Olympias for company. What has she had to learn from someone else before she could say that? Try [her last promise to the community](#/read/sergia-pardon).'},
    'sergia-burdens':{person:'olympias',title:'Three things to carry',
      reading:part(returnHome,16,17,'50','Section 13 · instructions to the sisters',3,
        'An abbess is coming to the end of an account of the return of their founder’s body. She speaks now to the women beside her, and has already extended her appeal to those who will arrive after her death.',
        'Read from the renewed appeal to the women to the meeting with Christ. There are three objects for the verb “carry”. First count the times the women are asked to do something for one another.',
        word,['avHumble','The yoke · Matthew 11.28–30','48011028'],['matt25','The lamps · Matthew 25.1–13','48025001']),
      note:'Which of the three things can someone else carry for you? Ask the question again when [the mother of the house asks for help](#/read/sergia-pardon).'},
    'sergia-pardon':{person:'olympias',title:'A word, a manner, a deed',
      reading:part(returnHome,20,21,'51','Sections 15–16 · the abbess asks forgiveness',3,
        'Sergia has spent much of this little book telling the community why they may trust in the prayers of Olympias. She has reached the end of her instructions to the women who call her mother.',
        'Begin at the “if” with her own name in it. Read to the last Amen. There is a difficult sentence in the middle. Notice what she does with the word “all” immediately afterwards.',
        fr(267,'The difficult line, note 4'),['doPrison','An account to give · Hebrews 13.17','66013017'],children),
      note:'If I have caused you distress, does it help you to hear how much distress I was in myself? Would anything be lost if the abbess had let her first sentence stand quite alone?'}
  }
} satisfies Batch
