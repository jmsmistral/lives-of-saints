import {s,webText,pdfDownload,type Batch} from './batch.ts'
import type {GuidePart,Reading,Source} from './model.ts'

const ref=(...args:Parameters<typeof s>):Source=>({...s(...args),checked:'2026-12-28'})
const by='Gregory Palamas'
const documents='Gregory Palamas: The Hesychast Controversy and the Debate with Islam'
const monograph='Gregory Palamas and the Making of Palamism in the Modern Age'
const pulpit='Dal pulpito al codice: la genesi dell’omiliario di Gregorio Palamas'
const prayer='Three Chapters on Prayer and Purity of Heart'
const homily='On Peace with One Another'
const initial=(i:number,last:number,span:string,cue:string,minutes:number):Reading=>({
  source:'pg151',work:'peace',local:['pal-peace',i,last],anchor:'page='+[5,5,6,6,7,7,7,8,8,8,8,9,9][i],span,cue,minutes
})
const heartRead=(i:number,cue:string,minutes:number):Reading=>({
  source:'pg150',work:'pal-heart',local:['pal-heart',i,i],anchor:i===2?'page=588':'page=587',
  span:'On Prayer · chapter '+(i+1)+' of 3',cue,minutes
})
const heartThird=heartRead(2,'Read the third chapter from the two uses of the word mind through to the last three lines at the top of the next page.',3)
const heart:GuidePart[]=[
  {title:'Deeper than the depths',movement:'The work of prayer',reading:heartRead(0,'Read chapter 1, pausing where Gregory moves from the virtues to prayer. Stop before the threefold mind.',3),
    pause:'What will likeness to God prepare a person for? What does it leave undone?'},
  {title:'Who is keeping watch?',movement:'The work of prayer',reading:heartRead(1,'The second chapter begins at the foot of the first page. Stop after the words of Isaiah on the next page. Read the language of struggle as a monk’s account of his vocation.',4),
    pause:'Look again for the moment when the person who has striven so hard to stay with God is carried.'},
  {title:'The door left open',movement:'The work of prayer',reading:heartThird,
    pause:'He has used three different words for the sources of healing. Is there something that only an action can put right?'}
]
const peace:GuidePart[]=[
  {title:'How many kinds of brother?',movement:'A city at odds',reading:initial(0,1,'Homily I · Sections 1–2','Read from the first reason for kinship through to the words of Paul about baptism. Pause before Gregory returns to the font in his own words.',3),
    pause:'Christ has taken hold of us. In which direction would you have expected the movement to go?'},
  {title:'The riddle of the houses',movement:'A city at odds',reading:initial(2,4,'Homily I · Sections 3–4','From the one bath of new birth to the two men carrying their beds. The middle of section 3, including its brutal detail of violence within the city, drops out of a later form of the sermon.',4),
    pause:'He began with one Father. How many different things does he mean by a house?'},
  {title:'The cold lamp',movement:'A bishop arrives',reading:initial(5,7,'Homily I · Sections 5–7','Read through the appeal to come back. Gregory uses a disturbing analogy between sin and paralysis. Take a moment at the note on the two pools.',4),
    pause:'When he speaks of a church with no shepherd, where has he put himself in the story?'},
  {title:'A request for help',movement:'A bishop arrives',reading:initial(8,9,'Homily I · Sections 8–9','Begin when he announces that he is at last among them. Read until the end of the psalm about what the Lord will say.',3),
    pause:'Find the first verb for what the people can do for their bishop. Does it fit the way he has spoken to them so far?'},
  {title:'What Christ leaves in his will',movement:'An inheritance',reading:initial(10,12,'Homily I · Sections 10–12','From the song of the angels through the warning about judgement and the last question about seeing God. Finish at Amen.',4),
    pause:'At the end of the sermon, go back to his riddle. Can the answer be the very condition for seeing God?'}
]

const mount=(i:number,j:number,cue:string,minutes:number):Reading=>({
  source:'pg151',work:'tabor',local:['pal-tabor',i,j],minutes,cue,
  anchor:'page='+[212,212,212,213,213,214,214,215,215,215,216,216,216,217,217,217,217,218,218][i],
  span:'Homily XXXIV · '+(i===j?'section '+(i+1):'sections '+(i+1)+'–'+(j+1))
})
const mountain:GuidePart[]=[
  {title:'The mouth of a mother',movement:'Who may interpret?',
   reading:mount(0,1,'Begin with the visible world. Break off when the hearers have been told where to take refuge. The festival has yet to be named.',4),
   pause:'What does he think a child receives from the woman who feeds it besides the food?'},
  {title:'Six people on the mountain',movement:'Counting days',
   reading:mount(2,4,'From the naming of the feast to the conclusion about the history. Try both calculations before reading on.',5),
   pause:'If he can account for the number of days so easily, why take time over who was present?'},
  {title:'When the last day is over',movement:'Counting days',
   reading:mount(5,6,'From the appeal to the impatient listeners to the appearance above the mind. Listen for the sixth activity added to the five senses.',5),
   pause:'When the king is already present, what can it mean to say his kingdom is coming?'},
  {title:'A little while in a small place',movement:'The limits of sight',
   reading:mount(7,9,'Begin on the mountain top. Keep going through the two other occasions on which Jesus went off to pray. Stop at the question about a second light.',5),
   pause:'Can you think of a light that would let you see the sun? Which way round has he made you look at the question?'},
  {title:'A face that has been in the light',movement:'The limits of sight',
   reading:mount(10,11,'Begin with Jesus praying. Read the whole comparison with Moses, down to the second mention of the sun in section 12.',4),
   pause:'Moses speaks with God and comes away altered. Does that make him less like Christ or more like him?'},
  {title:'The child in Simeon’s arms',movement:'The human body',
   reading:mount(12,14,'Follow the argument from the preacher’s attack on the learned to the people who saw a baby in the Temple. He is going back in time.',5),
   pause:'Only three go up the mountain. How long before the climb does Gregory think the glory could be seen?'},
  {title:'A city which needs no sun',movement:'The human body',
   reading:mount(15,17,'Read from the questions about privacy through the city in the Apocalypse to the last question about recognising the two visitors.',4),
   pause:'If the city needs no lamp, why does it have one?'},
  {title:'The time of the liturgy',movement:'Before the next sermon',
   reading:mount(18,18,'Finish at the first Amen in col. 436. His warning about judgement recalls the parable of a guest at a wedding.',3),
   pause:'He ends with a prayer for everyone. Whom did he tell his hearers to run away from at the start?'}
]
const crowd=(i:number,cue:string):Reading=>({
  source:'pgPhil',work:'pal-documents',local:['pal-crowd',i,i],minutes:3,cue,anchor:'page=299',
  span:i?'The procession with icons · col. 618':'The entry into the city · cols. 617–618'
})
const sharing='On Divine and Deifying Participation'
const exchange=(title:string,movement:string,sections:string,start:number,end:number,minutes:number,cue:string,pause:string):GuidePart=>({
  title,movement,pause,reading:{source:'pgParticipation',span:'Sections '+sections+' · pp. '+start+'–'+end,minutes,cue,anchor:'page='+(start+1)}
})
const charge='Two charges'
const ways='Ways of sharing'
const pottery='An earthen bowl'
const one='Is God made of parts?'
const participation=[
  exchange('A bee and a fly',charge,'1–2',8,10,5,
    'Start at Translation on p. 8. A second Gregory, Akindynos, is the adversary here. His position reaches us through the voice of the man answering him. Finish at the second appeal to Maximus, just before section 3.',
    'The fly owes everything to its Maker. Does the bee owe more? Follow Gregory’s absurd ranking all the way to the human beings at the top.'),
  exchange('An unnecessary visit',charge,'3–4',10,11,6,
    'Read from what the saints receive to the last of the questions about a temple. Try following only the questions on a second reading. Let the strings of scriptural references wait.',
    'What difference could it make for Christ to come and stay in a place where, as God, he already was?'),
  exchange('How much room is there?',charge,'5–6',11,12,4,
    'The other speaker objects that Gregory cuts up the Spirit. Follow the verbs for measuring, through Paul’s encounter and the questions that close section 6.',
    'Suppose two people are given as much as they can hold. Must either have received a fraction of the giver?'),
  exchange('What has to be born?',ways,'7–8',12,13,7,
    'Begin with the definition attributed to Dionysius. Look for the newborn child and stay to the account of a soul coming to life. In section 8 Gregory distinguishes two deaths. The reference to Paul belongs to an argument for everlasting life. No one is asked to seek death.',
    'If you can imitate another person, how far can that take you towards being their child?'),
  exchange('A word everyone can use',ways,'9–11',13,15,6,
    'Read from the offer of a clearer explanation to the end of three passages from Maximus. “Participation” here can mean as little as depending on God for the sheer fact of existing.',
    'He can say in the same breath that everything shares in God and that only the saints do. Where does the meaning of the verb change?'),
  exchange('What could Adam lose?',ways,'12–14',15,17,7,
    'Begin with the anointing and the seal. Follow the account of Adam to the last sentences of section 14 and the faint echo of a maker’s intention. Distinguish the gift of a living soul from the gift of holiness.',
    'What could be taken away from me while leaving me alive? And if God stopped giving me my very existence, who would be left to notice?'),
  exchange('A colour that can be passed on',pottery,'15–17',17,18,6,
    'Follow the light through these three sections, stopping at the end of the passages from Basil. The language about something flowing out of God will trouble the other party at once.',
    'What does a brightly coloured thing do to the things next to it in strong light? At which point would the comparison begin to mislead?'),
  exchange('The furnace and the table',pottery,'18–19',18,19,5,
    'Begin near the bottom of p. 18 with the earthen bowl. Read through the distinction Gregory draws in the next section between what God does and the things that come into being as a result.',
    'How many traces of fire can you find on the cool bowl? Which property of the bowl still in the furnace could you discover simply by coming too close?'),
  exchange('From one to another',pottery,'20–22',19,21,7,
    'Read from the promise of light for the just through to the impression of a seal. Find the moment in section 20 when Gregory stops arguing and begins speaking to Christ.',
    'The bowl could communicate heat. In what sense could what I receive from God reach a person I shall never meet?'),
  exchange('The objection that will not go away',one,'23–25',21,23,7,
    'Take the objection in section 23 seriously. Christians say God is simple, meaning that nothing has to come together to make him God. Read the examples from the three persons of the Trinity through to the discussion of things that can be divided. A hypostasis here is a person.',
    'If two things can truly be said about the Father, does that mean that the Father can be divided in two?'),
  exchange('Defending simplicity',one,'26–27',23,24,6,
    'Watch how he changes the question to what God can gain or lose. Read as far as the sunbeam. Look down to note 79 on p. 23 for a difficulty the two men share.',
    'What does Gregory fear a person could do to their own hope of union with God by trying to protect the unity of God?'),
  exchange('Praying for the reader',one,'28–30',24,25,5,
    'Let Basil have the floor for sections 28–29. Anderson translates the word often rendered “energy” as “activity”. Finish with the prayer at section 30, through to Amen and the last notes.',
    'Who is the “you” at the end? Go back to see what the writer has called the person who disagrees with him. Can you bear to hear this prayer addressed to that person?')
]
export default {
  sources:{
    pgParticipation:ref(sharing,by,'Introduced and translated by Kirsten H. Anderson. Analogia 4, pp. 5–25. Full journal issue. The translation itself begins on p. 8 (PDF p. 9) and ends in section 30 on p. 25.','https://www.analogiajournal.com/wp-content/uploads/2025/11/Analogia_Vol04.pdf'),
    pgShareWeb:ref(sharing,by,'Kirsten H. Anderson, Analogia 4. The complete text on the journal website, with 84 notes. Find the heading Translation below the introduction.','https://www.analogiajournal.com/article/gregory-palamas-on-divine-and-deifying-participation-%CF%80%CE%B5%CF%81%E1%BD%B6-%CE%B8%CE%B5%CE%AF%CE%B1%CF%82-%CE%BA%CE%B1%E1%BD%B6-%CE%B8%CE%B5%CE%BF%CF%80%CE%BF%CE%B9%CE%BF%E1%BF%A6-%CE%BC%CE%B5/'),
    pgCanon:ref('Pascha · Matins','Greek Orthodox Archdiocese of America','Pentecostarion, Digital Chant Stand. Compare the Paschal Canon, Odes 1, 3 and 9. The wording of the three extracts in Philotheos differs from the service text.','https://dcs.goarch.org/goa/dcs/h/b/pe/d071/ma1/gr-en/index.html','Free','Greek and English'),
    pgPhil:ref('In praise of Gregory Palamas','Philotheos Kokkinos','Greek Life in Patrologia Graeca 151, Paris, J.-P. Migne, 1865. The two processions occupy cols. 617–618 on PDF p. 299. The beginnings of some lines in the left column are lost in this scan. Check them on p. νεʹ of the Jerusalem edition. Internet Archive, about 83 MB.','https://archive.org/download/PatrologiaGraeca/Patrologia%20Graeca%20Vol.%20151.pdf','Free','Greek'),
    pgJer:pdfDownload(ref('Ὁμιλίαι τεσσαράκοντα καὶ μία','Gregory Palamas, preceded by Philotheos Kokkinos and Neilos Kerameus','Ed. Dionysios Kleopas, Jerusalem, Press of the Holy Sepulchre, 1857. Life on PDF pp. 21–106, Homily XXXIV on PDF pp. 315–320. Academy of Athens, item 4727. File of about 183 MB.','https://digitallibrary.academyofathens.gr/archive/download/96247703-da80-08ea-938f-7252cea84179.pdf','Free','Greek')),
    pgJerRecord:ref('Forty-one homilies of Gregory Palamas','Academy of Athens','Digital library, item 4727. Catalogue and rights information for the 1857 volume. Use the viewer to reach PDF p. 75 for the processions, p. 320 for the lamp.','https://digitallibrary.academyofathens.gr/archive/item/4727','Free','Greek'),
    pg151:ref('Homilies I and XXXIV · Peace and the Transfiguration',by,'Patrologia Graeca 151, Paris, J.-P. Migne, 1865, cols. 9–18 and 424–436. Complete sermons in Greek with Latin version. Public-domain scan at the Internet Archive, about 83 MB. English here is a new working translation.','https://archive.org/download/PatrologiaGraeca/Patrologia%20Graeca%20Vol.%20151.pdf','Free','Greek and Latin'),
    pgMaximus:ref('Ambiguum 10','Maximus the Confessor','Patrologia Graeca 91, cols. 1125–1128. The passage about the change of the senses is just under the column heading 1128. Scan at the Internet Archive.','https://archive.org/download/PatrologiaGraeca/Patrologia%20Graeca%20Vol.%20091.pdf','Free','Greek and Latin'),
    pgNazEaster:ref('Orations XXXVIII and XLV','Gregory of Nazianzus','Patrologia Graeca 36, Petit-Montrouge, 1858. On the Theophany, section 11, col. 324 and On Holy Easter, section 11, col. 637. Internet Archive.','https://archive.org/download/PatrologiaGraeca/Patrologia%20Graeca%20Vol.%2036.pdf','Free','Greek and Latin'),
    pgBasilLight:ref('Homily on Psalm 29','Basil of Caesarea','Patrologia Graeca 29, col. 317B. Use the column numbers printed on the page. Psalm numbering follows the Greek. Scan at the Internet Archive.','https://archive.org/download/PatrologiaGraeca/Patrologia%20Graeca%20Vol.%2029.pdf','Free','Greek and Latin'),
    pgTanev:ref('Created and Uncreated Light in Augustine and Gregory Palamas: The Problem of Legitimacy in Attempts for Theological Reconciliation','Stoyan Tanev','Analogia 4, pp. 81–113. On pp. 107–108 compare notes 80–82. The article supplies references for finding the passages. Its wider proposal is a matter for debate.','https://www.analogiajournal.com/wp-content/uploads/2025/11/Analogia_Vol04.pdf','Free'),
    pgChrys:ref('Homily II on Eutropius','Attributed to John Chrysostom','Tr. W. R. W. Stephens, Nicene and Post-Nicene Fathers, first series, vol. 9, 1889. Revised for New Advent. For the attribution see CPG 4528.','https://www.newadvent.org/fathers/1915.htm'),
    pgAnna:ref('The Letter to Anna Palaiologina of Gregory Palamas','Mikonja Knežević and Jelica Stojanović','Zbornik radova Vizantološkog instituta 56, 2019. DOI 10.2298/ZRVI1956197K. Greek and Serbian Church Slavonic on facing columns. See p. 221 and the English summary at the end.','https://doiserbia.nb.rs/img/doi/0584-9888/2019/0584-98881956197K.pdf','Free','Serbian, Greek and Church Slavonic'),
    pgDamascus:ref('Homily on the Transfiguration of the Lord','John of Damascus','Catholic Library, screen 7. Use the Greek below the English, at the end of section 12, before the column mark 96.565.','https://catholiclibrary.org/library/view?chunk.id=00000015&docId=Fathers-Synchronized-EN%2FJohn_of_Damascus__Homilia_in_transfigurationem_domini.en.html','Free','Greek and English'),
    pgEx34:ref('Exodus 34','Book of Exodus','New American Bible, Revised Edition. United States Conference of Catholic Bishops.','https://bible.usccb.org/bible/exodus/34'),
    pgRev22:ref('Revelation 22','Book of Revelation','New American Bible, Revised Edition. United States Conference of Catholic Bishops.','https://bible.usccb.org/bible/revelation/22'),
    pgRigo:ref(pulpit,'Antonio Rigo','Byzantine Studies 1, Edizioni Ca’ Foscari, Venice, 2026. ISBN 978-88-6969-916-0. Open access, CC BY 4.0. Chapter 6, pp. 165–188, gives both the history and a critical text with the earlier readings below it. Printed page numbers are ten behind the PDF.','https://edizionicafoscari.unive.it/media/pdf/books/978-88-6969-916-0/978-88-6969-916-0_5KwCQzf.pdf','Free','Italian and Greek'),
    pgConflict:ref('War and Peace in the Hesychast Theology and Pastoral Practice of St Gregory Palamas','Stavros Yangazoglou','Analogia 24, from p. 127. Study of the sermon in relation to Gregory’s teaching on stillness. The account of his arrival here follows a different chronology from Rigo’s.','https://www.analogiajournal.com/wp-content/uploads/2025/12/Yangazoglou.pdf'),
    pgHebrew:ref('Hebrews 12.14','Letter to the Hebrews','Parallel Greek texts on Bible Hub. Compare Westcott and Hort (1881) and Nestle (1904) at the relative pronoun.','https://biblehub.com/texts/hebrews/12-14.htm','Free','Greek'),
    pgBerea:ref('Saint Gregory Palamas','Georgios Martzelos','Pemptousia, 14 November 2016. A portrait from the tradition of the Holy Mountain. Compare the chronology of his priesthood with the OCA Life.','https://pemptousia.com/2016/11/saint-gregory-palamas-the-monastery%E2%80%99s-saints/'),
    pgRussell:ref(monograph,'Norman Russell','Oxford University Press, 2019. ISBN 978-0-19-964464-3. Publisher’s sample via Pageplace, including the discussion of the date of his death on p. 4.','https://api.pageplace.de/preview/DT0400.9780191667497_A36483138/preview-9780191667497_A36483138.pdf','Preview'),
    pgDossier:ref(documents+': Documents Relating to Gregory Palamas','Philotheos Kokkinos, Gregory Palamas and others','Translated and introduced by Norman Russell. Translated Texts for Byzantinists 8, Liverpool University Press, 2020, xii + 488 pp. ISBN 978-1-78962-153-2. CiNii library record BC08251749.','https://ci.nii.ac.jp/ncid/BC08251749?l=en','Borrow'),
    pgSchneider:ref('Divine Energies','Christoph Schneider','St Andrews Encyclopaedia of Theology, ed. Brendan N. Wolfe and others, 2024. Sections 3.3 and 4.3 on the Transfiguration and Gregory’s theology. Section 7 compares several different modern readings.','https://www.saet.ac.uk/Christianity/DivineEnergies'),
    pgGreis:pdfDownload(ref('Gregory Palamas · review of Norman Russell’s edition','Ralph Greis','Byzantine Review 2 (2020), no. 22, pp. 131–142. The account of the Life is on pp. 134–135, the letter to Bessarion on p. 139 and the comparison of the captivity narratives on pp. 140–141. DOI 10.17879/byzrev-2020-3055. The PDF is openly available but the journal may challenge the browser.','https://ejournals.uni-muenster.de/byzrev/article/download/3055/2990/6770','Uncertain','German')),
    pgPino:ref('Palamas in English: New Translations from Norman Russell','Tikhon Pino','Pappas Patristic Institute, 30 August 2021. Survey of the texts Russell translated, with a paragraph on each of the four letters. Its account of translations then available predates some editions listed here.','https://www.pappaspatristicinstitute.com/post/palamas-in-english-translations-from-norman-russell-liverpool-up-2020'),
    pgStudy:ref('A Study of Gregory Palamas','John Meyendorff','Tr. George Lawrence. St Vladimir’s Seminary Press. ISBN 978-0-913-83614-9. A translation of the study first published in French in 1959.','https://svspress.com/a-study-of-gregory-palamas/','Purchase'),
    pgAthos:ref('St Gregory Palamas as a Hagiorite','Metropolitan Hierotheos Vlachos of Nafpaktos','Pelagia, Birth of the Theotokos Monastery. Third edition, revised translation. ISBN 978-618-5269-64-7. With the contents and extract on the publisher’s page.','https://pelagia.org/en/Product/st-gregory-palamas-as-a-hagiorite-10-30-006.aspx','Purchase'),
    pgAthosExtract:ref('The Importance of the Teaching of St Gregory Palamas','Metropolitan Hierotheos Vlachos of Nafpaktos','St Gregory Palamas as a Hagiorite. Extract from the opening chapter made available by Pelagia.','https://pelagia.org/images/extracts/stgregory-extract.pdf','Preview'),
    pgTitus:ref('The Triads',by,'Tr. Alexander R. Titus. St Vladimir’s Seminary Press, Popular Patristics Series, Longer Works 1, 818 pp. Greek alongside the English. ISBN 978-0-88141-726-5.','https://svspress.com/the-triads/','Purchase','English and Greek'),
    pgNew:ref('The Triads: In Defense of Those Who Practice Sacred Quietude',by,'Tr. Peter A. Chamberas. Newfound Publishing. All nine discourses. Paperback ISBN 978-1-7361167-1-5, hardback 978-1-7361167-6-0.','https://newfoundpublishing.com/product/the-triads/','Purchase'),
    pgHomilies:ref('The Homilies',by,'Ed. and tr. Christopher Veniamin with the assistance of the Monastery of St John the Baptist, Essex. Mount Thabor, 2009, corrected reprint 2022, xxxvii + 761 pp. ISBN 978-0-9774983-4-5. CiNii library record BD13797578.','https://ci.nii.ac.jp/ncid/BD13797578?l=en','Borrow'),
    pgPsalm:ref('Psalm 33','The Septuagint','The Septuagint, a joint project of the Greek Orthodox Archdiocese of America and the Hellenic Bible Society. See verse 9. The corresponding psalm in the New American Bible is 34.','https://www.septuagint.bible/-/psalmos-33','Free','Greek'),
    pg1893:ref('On Prayer and Purity of Heart',by,'Philokalia, Athens, 1893, volume II. Reading text at Katholikon, chapter 28. Compare the two forms of the sentence about the Lord in the middle chapter.','https://katholikon.org/philokalia/vol-2/c28','Free','Greek'),
    pg150:ref(prayer,by,'Patrologia Graeca 150, Paris, J.-P. Migne, 1865, cols. 1117–1121. Greek with Latin translation. Internet Archive, public-domain scan, about 87 MB.','https://archive.org/download/PatrologiaGraeca/Patrologia%20Graeca%20Vol.%20150.pdf','Free','Greek and Latin'),
    pgChapters:ref('The One Hundred and Fifty Chapters',by,'Critical edition, translation and study by Robert E. Sinkewicz. Pontifical Institute of Mediaeval Studies, Toronto, 1988. Studies and Texts 83. ISBN 0-88844-083-9. Bibliothèque nationale de France catalogue.','https://catalogue.bnf.fr/ark%3A/12148/cb349944263','Borrow','Greek and English'),
    pgIV:ref('The Philokalia, Volume IV','Nikodimos of the Holy Mountain and Makarios of Corinth, compilers','Tr. G. E. H. Palmer, Philip Sherrard and Kallistos Ware with others. Faber and Faber, ISBN 978-0-571-19382-0. St Vladimir’s Seminary bookstore.','https://svspress.com/the-philokalia-volume-iv/','Purchase'),
    pgCross:ref('Philokalia Editions and Contents','Bombaxo','Comparative index. The column headed Faber English Title supplies page ranges for the English volumes. Look for Gregory Palamas in volume IV.','https://www.bombaxo.com/philokalia-editions-and-contents/','Free','English and Greek'),
  },
  books:{
    peace:{title:homily,by,genre:'Own words',scope:'First sermon in Thessalonica · 12 sections',art:'palamas',
      note:'Keep one question for each half of the sermon. How can people who have killed one another possibly be brothers? What would they lose by ceasing to be brothers? Take special care at section 3. When the sermon passed from the pulpit into a book, something very local disappeared from it. [Read the riddle](#/read/pal-city) with the note on the two forms open.',
      editions:[['pg151','Start here for the earlier form, including the houses and the bloodshed. The divisions follow the printing, with a break in section 3 to give the riddle room of its own.','page=5'],['pgRigo','For the later form turn to pp. 176–186. Look below the dividing line on p. 178 for the words that have gone. The English here follows the older printing throughout.','page=186'],['pgHomilies','For a published English translation in its place at the head of the collection, borrow the Veniamin volume. The two sermons on the Transfiguration come later, at XXXIV and XXXV.']]},
    'pal-documents':{title:documents,by:'Philotheos Kokkinos, Gregory Palamas and others',genre:'Life',scope:'Life, letters, church councils and the captivity · xii + 488 pp.',
      note:'My first choice for the long Life. Philotheos has a cause to plead. Give him time to persuade you, then let the other documents complicate the story. Where did a monk find the authority to abandon his quiet in order to argue in public? Try the letter to Bessarion, pp. 285–288, before you read the judgements passed on him. [Tikhon Pino’s guide](#/read/pal-letters) identifies four quite different recipients.',
      editions:[['pgDossier','Ask for Translated Texts for Byzantinists 8. Russell’s volume brings the extensive Life by Gregory’s supporter together with letters by Gregory, documents for and against his position and accounts of his time as a captive among Muslims. For the chronology take pp. 37–51 first. Then follow one episode across the Life (sections 99–101, pp. 157–170) and the letters on pp. 398 and 412. The page references follow Greis’s review.'],['pgPhil','For the entry into Thessalonica in the Greek Life, look towards the foot of the left column and on into the right. The two episodes follow immediately upon one another.','page=299'],['pgJer','For the whole Life in Greek alone. The encomium by Philotheos occupies the first 86 pages after the preliminaries. The next speech, by Neilos, begins on PDF p. 107.','page=21']]},
    'pal-study':{title:'A Study of Gregory Palamas',by:'John Meyendorff',genre:'Commentary',scope:'Biography and a study of the theology',
      note:'For the reader who wants to follow Gregory through a long controversy and ask how his account of union with God fits together. This book helped to shape the picture of him familiar to English readers. Put it beside [Norman Russell’s account](#/books/pal-reception) of how that picture was made.',
      editions:[['pgStudy','Choose the Lawrence translation for the full study. The shorter St Gregory Palamas and Orthodox Spirituality ranges across many centuries of prayer.']]},
    'pal-athos':{title:'St Gregory Palamas as a Hagiorite',by:'Metropolitan Hierotheos of Nafpaktos',genre:'Life',scope:'The life and teaching of a monk of Athos',
      note:'A Hagiorite is a monk of the Holy Mountain. Here that word holds an entire interpretation of the man. Read the account of his early life in chapter 2 alongside the first chapter’s claims for his importance today. The writer has strong convictions about his opponents. Hear another voice in [the documents](#/books/pal-documents).',
      editions:[['pgAthos','Choose the third edition for the revised English translation. The monastery supplies a detailed table of contents.'],['pgAthosExtract','Read the opening pages for the author’s understanding of what is at stake. The extract reaches the dedication of the Mother of God in the Temple.']]},
    'pal-reception':{title:monograph,by:'Norman Russell',genre:'Commentary',scope:'A history of the modern arguments about Gregory',
      note:'How did the teaching of a fourteenth-century archbishop become an issue for readers of the last two centuries? Try the opening of the book when a tidy distinction between a mystical East and a rational West begins to sound persuasive. The dates in the footnotes are worth reading too.',
      editions:[['pgRussell','The free sample includes the introduction. At p. 4, note 13, Russell gives his reason for departing from the traditional year of death. Use the print ISBN for the whole book.']]},
    'pal-pulpit':{title:pulpit,by:'Antonio Rigo',genre:'Commentary',scope:'A history of the making of the book of sermons',
      note:'In a street of his own city Gregory can point to the very houses his listeners know. Who will know them when the book travels? Start with the page of the Greek text where the houses disappear, then go back to the account in Italian of the two processions. A fine introduction to the difference between an event and the text that survives it.',
      editions:[['pgRigo','Open at p. 178. The fuller account of this sermon begins on p. 165. For a way into the manuscript evidence try the description of Athens, National Library of Greece, 237, in chapter 3.','page=188']]},
    'pal-heart':{title:prayer,by,genre:'Own words',scope:'A short treatise in three parts · about a thousand words',
      note:'There is a little trap here. If you have just read the second chapter you may want to know how to achieve so intense a state of prayer. Read the last chapter at once. It makes a gift of quite another kind of knowledge. If you have five minutes, [begin with that chapter](#/read/pal-door).',
      editions:[['pg150','Turn to the bottom half of the page, after the short extract from the defence of the monks. The English here was made from these three chapters.','page=587'],['pgIV','For a published English translation, read Three Texts on Prayer and Purity of Heart on pp. 343–345 in the fourth volume of the Philokalia.'],['pg1893','For a second view of the Greek, try this transcription of the Athens edition. Use the older scan to check doubtful letters.']]},
    'pal-share':{title:sharing,by,genre:'Own words',scope:'Third of the Dogmatic Orations · 30 sections',
      note:'The book I would choose for a difficult question. If God is already at work in everything that exists, what is different about a saint? Try [the bowl in the furnace](#/read/pal-bowl) before you attempt the whole argument. Bring a pencil to mark when the man who disagrees with Gregory is allowed to speak. The translator will help you hear him.',
      editions:[['pgParticipation','Read the whole work in Kirsten H. Anderson’s translation. Take her introduction on pp. 5–8 for the history of the quarrel and the reasons for her English vocabulary. In this PDF add one to the printed page number.','page=6'],['pgShareWeb','For reading in a browser choose this version of the same translation. The section numbers are the same. Find 18) for the long example of the bowl.']]},
    'pal-chapters':{title:'The One Hundred and Fifty Chapters',by,genre:'Own words',scope:'Short theological texts on the created world, the human person and God',
      note:'A long argument in very small pieces. Resist the temptation to begin and end with the most famous distinction, between divine essence and energies. What kind of creature is able even to ask a question about the one who made it? Keep that question as you pass from the natural world to the human mind.',
      editions:[['pgChapters','For study choose Sinkewicz. The French library record gives the details of his edition of the Greek with an English translation. Use the ISBN to request it.'],['pgIV','If you already have the English Philokalia, look in volume IV, pp. 346–417. Precede it with the three short texts on prayer.']]},
  },
  guides:{peace,'pal-heart':heart,tabor:mountain,'pal-share':participation},
  extras:{
    'pal-bowl':{person:'palamas',title:'What the bowl could give',note:'Imagine the same bowl at two moments. It has come to the table. It is still in the furnace. In both places the bowl bears the marks of fire. When can it do to something else what fire does? And in what sense is it still earth? [The sermon on the mountain](#/read/pal-body) will give you a second way into the question.',reading:{source:'pgShareWeb',span:'Sections 18–19 · in the furnace',minutes:5,cue:'Find 18) under Translation. Read the example of a bowl and the following section through note 71, just before the return to the mountain.',anchor:webText('an earthen bowl participates of fire'),references:[['pgParticipation','Anderson · pp. 18–19 of the printed issue','page=19']]}},
    'pal-teeth':{person:'palamas',title:'Two uses for teeth',note:'When he praises the fathers of the Church the preacher needs an image of extreme tenderness. Stay with the physical detail through the end of the paragraph. Does it change the way you hear him describe an opponent?',reading:mount(1,1,'Start with the mothers and stop when he has said where to take refuge. Gregory’s comparison of rival teachers with snakes is severe.',3)},
    'pal-eight':{person:'palamas',title:'The two you cannot see',note:'Most of us finish counting too soon. When Gregory gets everyone on to the mountain, he has given an account of what it means for the Father, Son and Holy Spirit to be one God.',reading:mount(3,3,'Take Luke’s eight days. Before you read the last paragraph, try counting the people on the mountain.',2)},
    'pal-heights':{person:'palamas',title:'A light with no edges',note:'Try setting each limitation in the first sentence against the next one. Someone else had once written about these same eyes. The note takes you to his page.',reading:mount(7,7,'Begin with the small summit. Stop at Paul’s words about the depths of God.',3)},
    'pal-face':{person:'palamas',title:'Two men come down from a mountain',note:'The preacher calls what happened to Moses a transfiguration too. Listen for a very small verb, to undergo. Gregory needs the difference between what happened to the two men for the sake of everyone who hopes to see God.',reading:mount(10,11,'Begin with Christ in prayer. Stay with Moses through to the last comparison with the sun.',4)},
    'pal-body':{person:'palamas',title:'How old was the light?',note:'He seems to be leading you into a very technical dispute about Christ. Stay a moment. What work can the arms of an old man do in this argument?',reading:mount(13,14,'From the question about what Jesus took on to the thin sheets of glass. Notice the baby.',3)},
    'pal-lamb':{person:'palamas',title:'A lamp in a city without night',note:'Keep his distinction between a lamp and its light. Is there a place here for a human body once it is God himself who gives light?',reading:mount(16,16,'Read the two sentences John gives him and the question Gregory puts between them.',2)},
    'pal-singers':{person:'palamas',title:'Who began the singing?',note:'The wrong hymns for the day, at the top of their voices. Look for the point when the account of what everyone could hear becomes a claim about grace. [Keep following the bishop](#/read/pal-icons) on his next walk through the city.',reading:crowd(0,'Begin with the arrival of the archbishop. Read through the attempt to identify the first singer. This is a speech in honour of Gregory.')},
    'pal-icons':{person:'palamas',title:'What happened at his feet',note:'Gregory asked his hearers to treat other people as brothers. In this account whose feet do they kiss? Try to keep both scenes in view when you come to [his sermon](#/books/peace).',reading:crowd(1,'On the third day after his entry, the city comes out again. Stop after the biographer tells us how Gregory treated his former enemies.')},
    'pal-door':{person:'palamas',title:'How much has really changed?',note:'Try to imagine that the illumination in this story is quite real. What could go wrong precisely because the light was genuine?',reading:heartThird},
    'pal-city':{person:'palamas',title:'Who demolished the houses?',note:'Listen for the same answer to two different questions. Find it before opening the note on the two versions. The preacher describes killings and the destruction of homes.',reading:initial(2,3,'Homily I · Section 3','Read from the one baptism to the comparison between doing harm and doing nothing. Use the note on the first half of the paragraph to hear what a later audience would have heard.',3)},
    'pal-lamp':{person:'palamas',title:'What the flame needs',note:'Gregory has been speaking about the love of one citizen for another. The little word oil has a surprisingly exact meaning. Stay for the use he makes of the picture when he turns to his own office.',reading:initial(6,6,'Homily I · Section 6','Take the paragraph from the light in the lamp through to the question about obedience. The bishop is addressing people who have been killing one another.',2)},
    'pal-sight':{person:'palamas',title:'Peace and the sight of God',note:'A Greek pronoun makes a difference to the prospects of an entire city. Hold the last paragraph against the [sermon on the mountain](#/read/mountain). What, in either place, could make a human being capable of seeing God?',reading:initial(12,12,'Homily I · Section 12','Read the final paragraph through to Amen. Compare the line about peace with Hebrews in the margin.',2)},
    'pal-letters':{person:'palamas',title:'A letter in defence of leaving solitude',note:'Tikhon Pino introduces a set of letters. In which of the four would you expect to find Gregory having to answer for his own choice? The full letters are in [Norman Russell’s volume](#/books/pal-documents).',
      reading:{source:'pgPino',span:'Palamas in English · the four letters',cue:'Begin with the paragraph introducing the four letters. Read the four numbered descriptions, ending with the letter to Anna Palaiologina. This is an introduction to the letters.',minutes:3,anchor:webText('Russell also includes four'),references:[['pgGreis','A second reader on the letter to Bessarion · p. 139','page=9']]}},
  }
} satisfies Batch
