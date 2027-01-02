import {s,type Batch} from './batch.ts'
import type {Access} from './model.ts'

const teresa='Teresa of Ávila'
const maria='María de San José Salazar'
const title='The Collected Letters of St. Teresa of Avila'
const source=(title:string,by:string,edition:string,url:string,access:Access='Free',language='English')=>
  s(title,by,edition,url,access,language,'2026-12-27')
const letter=(name:string,number:number,note:string,url:string)=>source(
  'Carta '+number+' · '+name,teresa,'Monte Carmelo, Grupo Editorial Fonte. '+note,url,'Free','Spanish')
const leaf=(title:string,note:string,url:string)=>source(
  title,teresa,'Manuscript image at Monte Carmelo. '+note,url,'Free','Spanish')
const bible=(title:string,url:string)=>source(title,'New American Bible, Revised Edition','United States Conference of Catholic Bishops. Compare with the references and numbering in the Stanbrook notes.',url)
const viewer='Transcription with manuscript and introduction. Monte Carmelo, Grupo Editorial Fonte. Choose Ver libro hoja por hoja. The menu begins at zero.'
const glossary='Diccionario Teresiano · Monte Carmelo, Grupo Editorial Fonte.'
const stanbrook='Tr. and annotated by the Benedictines of Stanbrook. Introduction by Cardinal Gasquet. Thomas Baker, London, '
const diego='Don Diego de Guzmán y Cepeda'
const city='María de San José in Seville'

export default {
  sources:{
    avWay:source('The Way of Perfection',teresa,'Tr. the Benedictines of Stanbrook. Revised with notes and introduction by Benedict Zimmerman, OCD. Thomas Baker, London. Second edition with additional notes, 1919. Wellesley College copy. Add 42 to a printed page.','https://archive.org/download/wayofperfection00tere/wayofperfection00tere.pdf'),
    avFound:source('The Book of the Foundations of S. Teresa of Jesus',teresa,'Tr. David Lewis. New and revised edition with introduction by Benedict Zimmerman, OCD. Thomas Baker, London, 1913. University of Toronto copy. Add 80 to a printed page.','https://archive.org/download/bookoffoundation00tereuoft/bookoffoundation00tereuoft.pdf'),
    avIcsF:source('The Collected Works of St. Teresa of Avila, vol. 3',teresa,'Tr. Kieran Kavanaugh and Otilio Rodriguez, OCD. ICS Publications. The Book of Her Foundations and Minor Works. Paperback, 504 pp. ISBN 9780935216066.','https://www.icspublications.org/products/the-collected-works-of-st-teresa-of-avila-vol-3','Purchase'),
    avEsE:source('Camino de perfección · El Escorial',teresa,viewer,'https://teresavila.com/escrito/camino-de-perfeccion-escorial/','Free','Spanish'),
    avEsW:source('Camino de perfección · Valladolid',teresa,viewer+' Near chapter 18 [B 16] the photographs and text are out of step. Use the separate links for the handwriting.','https://teresavila.com/escrito/camino-de-perfeccion-valladolid/','Free','Spanish'),
    avEsF:source('Las Fundaciones',teresa,viewer,'https://teresavila.com/escrito/las-fundaciones/','Free','Spanish'),
    avCamino:source('Camino de Perfección','T. Álvarez',glossary+' See the discussion of the two autographs and of the audience for the book.','https://teresavila.com/entrada/camino-de-perfeccion/','Free','Spanish'),
    avChess:source('Ajedrez','Ismael Bengoechea',glossary+' A note on the chess game, with the passage in Spanish.','https://teresavila.com/entrada/ajedrez/','Free','Spanish'),
    avE98:leaf('Camino · El Escorial · the chessboard','Image 098, no. 97 in the viewer. The game begins in the lower half.','https://teresavila.com/paginas/098-camino.jpg'),
    avE99:leaf('Camino · El Escorial · the queen','Image 099, no. 98 in the viewer. Look for La dama near the middle of the upper half.','https://teresavila.com/paginas/099-camino.jpg'),
    avW122:leaf('Camino · Valladolid · the turn to contemplation','Image 122. The large C below the middle of the page opens chapter 18 [B 16]. Compare no. 119 in the transcription.','https://teresavila.com/paginas/122CaminoVALLADOLID.jpg'),
    avW123:leaf('Camino · Valladolid · the first lines','Image 123. The continuation of the heading and the address to the daughters. Compare no. 120 in the transcription.','https://teresavila.com/paginas/123CaminoVALLADOLID.jpg'),
    avGen37:bible('Genesis 37','https://bible.usccb.org/bible/genesis/37'),
    avSong4:bible('Song of Songs 4','https://bible.usccb.org/bible/songofsongs/4'),
    avSong7:bible('Song of Songs 7','https://bible.usccb.org/bible/songofsongs/7'),
    avL2:source('The Letters of Saint Teresa, vol. II',teresa,stanbrook+'1921. University of California copy. Add twelve to the printed page.','https://archive.org/download/lettersofsaintte02tere/lettersofsaintte02tere.pdf'),
    avL3:source('The Letters of Saint Teresa, vol. III',teresa,stanbrook+'1922 on the title page. University of California copy. Add twelve to the printed page.','https://archive.org/download/lettersofsaintte03tere/lettersofsaintte03tere.pdf'),
    avLetters1:source(title+', vol. 1',teresa,'Tr. Kieran Kavanaugh, OCD. ICS Publications. Letters from 1546 to 1577. Paperback, 704 pp. ISBN 9780935216271.','https://www.icspublications.org/products/the-collected-letters-of-st-teresa-of-avila-volume-1','Purchase'),
    avLetters2:source(title+', vol. 2',teresa,'Tr. Kieran Kavanaugh, OCD. ICS Publications. Letters from 1578 to 1582. Paperback, 661 pp. ISBN 9780935216431.','https://www.icspublications.org/collections/teresa-of-avila/products/the-collected-letters-of-st-teresa-of-avila-vol2','Purchase'),
    avEsL:source('Cartas',teresa,'Monte Carmelo, Grupo Editorial Fonte. Introduction and access to the Spanish letters with notes. Use the name, place and date to compare editions.','https://teresavila.com/cartas/','Free','Spanish'),
    av120:letter(city,120,'Toledo, 7 September 1576. The exchange with Figueredo.','https://teresavila.com/carta/120/'),
    av156:letter(diego,156,'Toledo, late November 1576 in this edition. On the death of Jerónima de Tapia.','https://teresavila.com/carta/156/'),
    av168:letter(diego,168,'Toledo, December 1576. A second death. The notes identify the family.','https://teresavila.com/carta/168/'),
    av237:letter(city,237,'Ávila, 28 March 1578. See the introduction and notes on the hands at work.','https://teresavila.com/carta/237/'),
    av248:letter(city,248,'Ávila, 4 June 1578. Use the transcription on the page.','https://teresavila.com/carta/248/'),
    av326:letter('The Discalced Carmelites of Seville',326,'Malagón, 13 January 1580. Personal messages, including one for Gabriela.','https://teresavila.com/carta/326/'),
    avIsabelA:leaf('Carta 237 · second image','Writing in the body of the letter. Compare the last page.','https://teresavila.com/paginas/cta-237-2.jpg'),
    avIsabelB:source('Carta 237 · last image','Teresa of Ávila and Isabel de San Pablo','Manuscript at Monte Carmelo. The closing and signature of Teresa, the secretary’s name and the request for a picture of Paul. See notes 15–17 in the Spanish edition.','https://teresavila.com/paginas/cta-237-3.jpg','Free','Spanish'),
    avGuzman:source('Guzmán y Cepeda, Diego de','Diccionario Teresiano','Monte Carmelo, Grupo Editorial Fonte. Family relationships and the two surviving letters to Diego.','https://teresavila.com/entrada/guzman-y-cepeda-diego-de/','Free','Spanish'),
    avPostal:source('El sistema postal de la Madre Teresa de Jesús','Teófanes Egido','Revista de Espiritualidad 73 (2014), pp. 465–496. See especially pp. 472 and 476 ff.','https://www.revistadeespiritualidad.com/upload/pdf/2324articulo.pdf','Free','Spanish'),
    avMariaEn:source('Her writings · Anthology',maria,'Site supporting the cause of María de San José Salazar. Two extracts from the Second Recreation in an uncredited English rendering. The site indicates omissions. For an English edition use Powell.','https://mariadesanjosesalazar.com/en/sus-escritos/'),
    avMariaOrig:source('Sus escritos · Antología',maria,'Site supporting the cause of María de San José Salazar. Selections transcribed from Escritos espirituales, Rome, 1979, according to the editors.','https://mariadesanjosesalazar.com/es/sus-escritos/','Free','Spanish'),
    avSuav:source('El convento como comunidad emocional · La suavidad de María de San José (Salazar)','Alison Weber','Revista de Espiritualidad 79 (2020), pp. 477–502. The garden conversation and recreation on pp. 484–485. English abstract.','https://www.revistadeespiritualidad.com/upload/pdf/2737articulo.pdf','Free','Spanish'),
    avChicago:source('Book for the Hour of Recreation',maria,'Tr. Amanda Powell. Edited with introduction and notes by Alison Weber. University of Chicago Press, The Other Voice in Early Modern Europe, 2002. 203 pp. Paperback ISBN 9780226734552. Contents on the publisher’s page.','https://press.uchicago.edu/ucp/books/book/chicago/B/bo3645094.html','Purchase'),
    avMed:source('Teresa of Avila: The Progress of a Soul','Cathleen Medwick','Image paperback, 2001. 304 pp. ISBN 9780385501293. Penguin Random House.','https://www.penguinrandomhouse.com/books/112873/teresa-of-avila-by-cathleen-medwick/','Purchase'),
    avMedRev:source('Review of The Progress of a Soul','Publishers Weekly','1 November 1999. On the Knopf edition of Medwick’s book, ISBN 9780394547947.','https://www.publishersweekly.com/9780394547947'),
    avWilliams:source('Teresa of Avila','Rowan Williams','Continuum, Outstanding Christian Thinkers. Paperback, 2004. 240 pp. ISBN 9780826473417. Bloomsbury.','https://www.bloomsbury.com/us/teresa-of-avila-9780826473417/','Purchase'),
    avEire:source('The Life of Saint Teresa of Avila: A Biography','Carlos Eire','Princeton University Press, Lives of Great Religious Books. Hardcover, 2019. 280 pp. ISBN 9780691164939.','https://press.princeton.edu/books/hardcover/9780691164939/the-life-of-saint-teresa-of-avila','Purchase')
  },
  books:{
    'way-of-perfection':{title:'The Way of Perfection',by:teresa,genre:'Own words',scope:'Counsel to a small community · two Spanish versions',
      note:'The women wanted to hear about prayer. They got a long discussion of the risks of being friends in a house of thirteen. Stay with the apparent delay. By the time Teresa takes up the Our Father, it will matter a good deal who can bring herself to say “our”.',
      borrow:'If you have the second volume of the ICS set for The Interior Castle you have the Way already. Keep the Stanbrook version open for the queen on the chessboard.',
      editions:[
        ['avWritings','Use this for reading on through the whole work in English, with the Castle beside it. Look for the Our Father.'],
        ['avWay','Free in English. Try IV, XVI, XVII and XXVI first. The editors bring material from the two manuscripts into one book. Use the small print to disentangle them.','page=65'],
        ['avEsE','Earlier version. Go straight to nos. 97 and 98 for the game, in chapter 24 here.'],
        ['avEsW','Second version. Compare nos. 119–120, where the reader passes straight into the conditions for contemplation.']
      ]},
    'teresa-foundations':{title:'The Book of Her Foundations',by:teresa,genre:'Own words',scope:'The making of the new Carmels · written in stages, 1573–1582',
      note:'Take Teresa on the road. If a house is about to be bought, try to remember the price, who has seen it, and who already lives inside. Then ask how much Teresa can really be said to have known, on rising from prayer, about the bargain she was about to strike.',
      borrow:'Read the first foundation in the Life, chapters XXXII–XXXVI. Then borrow the third volume of the Collected Works to find out what happened when there was more than one house to think about.',
      editions:[
        ['avIcsF','My first choice. The other writings in this volume put the story of starting a house alongside the question of how to run it.'],
        ['avFound','The free 1913 translation. For Seville read XXIV–XXVI. Read Teresa above the notes, then come back for the editor’s account of María in note 9, pp. 232–233.','page=294'],
        ['avEsF','The Spanish introduction is especially useful on when she took up the pen again. Open the transcription for the text.']
      ]},
    'teresa-letters':{title,by:teresa,genre:'Own words',scope:'Family, friendship and the reform · two volumes in Kavanaugh',
      partSources:['av120','av156','av168','av237','av248','av326'],
      note:'Start with a single address, the prioress at Seville. First a plan to get news nearly every week, then a worry about a very small consignment of scented water. In one letter a second voice breaks in before Teresa has put down her name. Turn the page before you decide which of them you have been listening to.',
      borrow:'Volume I for Toledo and the two short letters of condolence. For companionship over the long distances between houses, take II. Find María de San José under Seville, and keep an eye out for the secretary.',
      editions:[
        ['avLetters2','My first choice for 1578–1582. Locate the two letters of 28 March and 4 June 1578 by day and recipient. Letter numbers travel poorly between editions.'],
        ['avLetters1','For 1546–1577. Read the two notes to Diego near the end of 1576 together, with some time between.'],
        ['avL2','Selected volume of the older translation, free. Start with CXI, then CLIX and CLX. Read the dates against the Spanish.','page=41'],
        ['avL3','For CCXXI and CCXXXIII. The note at the foot of p. 67 changes who gets to speak in the letter.','page=79'],
        ['avEsL','For the Spanish, the notes and, in some cases, photographs of the pages sent. Read nos. 120, 237, 248 and 326 as a short sequence.']
      ]},
    'hour-of-recreation':{title:'Book for the Hour of Recreation',by:maria,genre:'Testimony',scope:'A portrait by the prioress of Seville · a literary dialogue',
      note:'The nun who cannot get started on an account of her own prayer might tell the others about their founder. They will write it down and have their say. The women talking in the garden are characters in a book. Through them María gives us an early portrait of Teresa and a defence of the time the sisters were allowed together.',
      borrow:'For another view of the foundation at Seville, borrow Powell. Begin with Justa and Gracia in the Second Recreation, then try the Seventh on prayer and the Eighth for a life of Teresa. Watch for her under the name of Angela.',
      editions:[
        ['avChicago','The whole work in English. The chronology and introduction will help you place the writer, who had been one of Teresa’s closest collaborators.'],
        ['avMariaEn','A short way in. Read selections 1 and 2 from the Second Recreation. The site gives no translator’s name here.','texto-1'],
        ['avMariaOrig','The same passages in Spanish. Follow the movement from looking through a doorway to living in the community.','texto-1']
      ]},
    'medwick-teresa':{title:'Teresa of Avila: The Progress of a Soul',by:'Cathleen Medwick',genre:'Life',scope:'A full narrative biography',
      note:'A way of following the course of one life through the founding of many houses. Keep one of Teresa’s difficult letters to a friend beside the narrative. What do you learn from a sentence she would have had very little reason to write in a book?',
      borrow:'Choose this if you would like the events in sequence. For her account of how we know God, take Williams and one of her own books.',
      editions:[['avMed','The Image paperback. I would read it with a pencil. Mark each place where you have a question about who is doing the interpreting, Teresa or her biographer.']]},
    'williams-teresa':{title:'Teresa of Avila',by:'Rowan Williams',genre:'Commentary',scope:'A theological introduction across the major works',
      note:'For the reader who would like to ask a theologian about another theologian. Try Williams after a chapter in which Teresa says what God is like on the strength of what happened to her. How could another person come to know whether she was right?',
      editions:[['avWilliams','For a sustained reading of Teresa in her world. Keep the account of Christ’s humanity in the Life, XXII, close at hand.']]},
    'eire-teresa':{title:'The Life of Saint Teresa of Avila: A Biography',by:'Carlos Eire',genre:'Commentary',scope:'A biography of the book',
      note:'The author died in 1582. The story told here goes on for centuries. Read her prologue and closing letter first, while the question of what will become of this manuscript is still an open one.',
      editions:[['avEire','For the fate of the Life and the widely differing uses readers have found for it. Look for what happens when the reader with authority to judge the book is an inquisitor.']]}
  },
  extras:{
    'teresa-thirteen':{person:'teresa',title:'If there are only thirteen of you',reading:{
      source:'avWay',span:'IV · Paragraphs 4–5 · pp. 25–26',anchor:'page=67',minutes:4,local:['way',0,1],
      cue:'Begin with the objection that it could hardly be wrong to love someone too much. Stop just before paragraph 6. Her chief example of the harm done in a family comes from the first book of the Bible.'},
      note:'Imagine twelve other people in the room as you read. Who would be very glad for Teresa to be as severe as she is? Who would have reason to fear her severity? Read what she tells [a woman she loves](#/read/teresa-jugs).'},
    'teresa-chess':{person:'teresa',title:'A king who wants to lose',reading:{
      source:'avWay',span:'XVI · Paragraph 1 · pp. 88–89',anchor:'page=130',minutes:4,local:['way',2,2],
      cue:'Read the first paragraph only, ending with detachment. The opening of chapter XVI in this edition comes from the earlier of the two versions.',
      references:[['avCamino','The two versions and the women for whom Teresa wrote.'],['avChess','The Spanish of the game, under Ajedrez.']]},
      note:'Put a finger over the word “would” after “neither could”. What kind of God could I hope to capture by being sufficiently humble? Now put back the little word. Whose wish have I been trying to fulfil?'},
    'teresa-pause':{person:'teresa',title:'Pausing in the middle of a Hail Mary',reading:{
      source:'avWay',span:'XVII · Paragraph 3 · p. 98',anchor:'page=140',minutes:2,local:['way',3,3],
      cue:'One paragraph. The Ave Maria is the Hail Mary and the Paternoster the Our Father. Find the wish in brackets before looking at Teresa’s explanation.'},
      note:'This nun has spent years saying her prayers. What would have to be true about the listener for Teresa to be able to say that nothing essential has been withheld from her?'},
    'teresa-glance':{person:'teresa',title:'Which of the two is waiting?',reading:{
      source:'avWay',span:'XXVI · Paragraphs 1–4 · pp. 148–151',anchor:'page=190',minutes:7,local:['way',4,7],
      cue:'Read to the end of paragraph 4, before the prayer addressed to the Prince. The last paragraph contains a painful marriage custom and a graphic description of the Passion. There is a good place to rest at the end of paragraph 3.'},
      note:'Look for a place where a person who is glad could begin. Now look for a place for someone so sad that it would be hard even to smile for another person. Which of the friends is to do the adjusting? Try [the garden again](#/read/teresa-garden) in the book she wrote much later.'},
    'teresa-pans':{person:'teresa',title:'A blessing on the interruption',reading:{
      source:'avFound',span:'V · Paragraphs 7–8 · pp. 42–43',anchor:'page=122',minutes:4,local:['foundations',0,1],
      cue:'Read from the man Teresa has just been talking to until the end of the sentence about the kitchen. The subject is the obedience of a religious. Leave his long hours in the story.'},
      note:'A person who could remember no day of his own found time each day to pray. Who is free to move about the kitchen in the last sentence? Look from the table at the front of [this much later painting](#/art/avila-kitchen) to the scene at the back. Where might the cook expect some help?'},
    'teresa-deeds':{person:'teresa',title:'Two ways to be glad about a contract',reading:{
      source:'avFound',span:'XXV · Paragraphs 4–6 · pp. 230–233',anchor:'page=310',minutes:6,local:['foundations',2,4],
      cue:'In Seville the sisters need a house. Begin at the prayer in paragraph 4. Follow the two purchases all the way to the frightened walk in the dark. Stop before Mass.'},
      note:'In one business transaction the difficulty in getting a signature is a mercy. In the other it is the impossibility of going back on a signature. Could I have told those two mercies apart in advance? Meet [the prioress in her own book](#/books/hour-of-recreation).'},
    'teresa-post':{person:'teresa',title:'How should I address the postmaster?',reading:{
      source:'avL2',span:'CXI · 7 September 1576 · pp. 30–31',anchor:'page=42',minutes:3,local:['toledo',0,0],
      cue:'Toledo to Seville. Read from the request to keep writing when their Father cannot, down to the question of Figueredo’s dignity. The letter continues.',
      references:[['av120','Paragraph 3 into paragraph 4. Note 3 identifies Father Gracián. See note 6 for the form of address.']]},
      note:'Count the occasions in two paragraphs on which love for an absent person is going to make work for somebody else. How much does María have to do for Teresa to be able to write that it is she who longs for María?'},
    'teresa-melons':{person:'teresa',title:'Two melons for Diego',reading:{
      source:'avL2',span:'CLIX · late 1576 · pp. 188–189',anchor:'page=200',minutes:3,local:['toledo',1,1],
      cue:'The whole letter after the death of Jerónima de Tapia, wife of Teresa’s nephew Diego. Her certainty about the timing of a death may be painful to hear. No one owes her that certainty.'},
      note:'She still prays for the woman she believes can already help the family. How many directions can love travel after a death? There is [another letter](#/read/teresa-rent) for Diego. It concerns the death of a child. You may wish to leave it here.'},
    'teresa-rent':{person:'teresa',title:'Something he might forget',reading:{
      source:'avL2',span:'CLX · end of 1576 · pp. 189–190',anchor:'page=201',minutes:3,local:['toledo',2,2],
      cue:'The whole of the second letter. Diego has now lost a daughter as well as his wife. The request from Señor Ahumada is in an enclosure. What survives here is Teresa’s account of it.'},
      note:'Teresa has words about heaven that I would hesitate to use at the door of a grieving house. She has also thought of the deadline. Which tasks could someone else remember for a time, with the family’s leave?'},
    'teresa-account':{person:'teresa',title:'Should the sisters keep a record?',reading:{
      source:'avL3',span:'CCXXI · 28 March 1578 · p. 66',anchor:'page=78',minutes:3,local:['seville',0,0],
      cue:'One paragraph beginning with her own fear of forgetting. She is advising María in Seville about particular sisters. It ends before the remarks on the Assyrians.'},
      note:'In the time before prayer, what might a person begin looking for who knows there must be something to write down afterwards? Ask the same question of the woman who wrote [the Life](#/books/life-of-teresa) under orders.'},
    'teresa-isabel':{person:'teresa',title:'The secretary would like a picture',reading:{
      source:'avL3',span:'CCXXI · Good Friday, 1578 · pp. 67–69',anchor:'page=79',minutes:5,local:['seville',1,2],
      cue:'Begin at the injured arm. Teresa is dictating now. Go past the signature and finish at the very top of p. 69. Look back for an earlier interruption by the other woman.',
      references:[['av237','28 March. Compare paragraphs 5–9, especially the change of person in paragraph 6 and notes 12–17.'],['avIsabelA','The second manuscript image.']]},
      note:'The sister who writes down what Teresa wants is free to say exactly how good a picture she wants for herself. What does she expect to happen the second or the twentieth time she looks at it? For the fate of the flask see [the letter in June](#/read/teresa-jugs).'},
    'teresa-jugs':{person:'teresa',title:'No more little jugs, thank you',reading:{
      source:'avL3',span:'CCXXXIII · 4 June 1578 · pp. 104–105',anchor:'page=116',minutes:4,local:['seville',3,3],
      cue:'From the salutation through the first three sentences about María’s health. Stop with the short admission that nature suffers. Teresa will go on to the difficulties in the community.',
      references:[['av248','From the greeting into paragraph 4. See the opening note on Teresa writing in her own hand again.']]},
      note:'Keep track of the things she especially wants to be given and the things she hopes María will keep. Something sweet can go on quite a journey through a house of women who have taken a vow of poverty.'},
    'teresa-doorway':{person:'teresa',title:'What made the girl follow?',reading:{
      source:'avMariaEn',span:'Second Recreation · first two extracts',anchor:'texto-1',action:'Read María’s account',minutes:4,
      cue:'Read A Girl Spies on Mother Teresa and The Day of the Habit. Stop before the advice on governing. In this dialogue Gracia speaks for María de San José, looking back on her own youth. There are omissions in the first selection.',
      references:[['avMariaOrig','Una niña espía a la Madre Teresa and El día del hábito.','texto-1'],['avSuav','Alison Weber on why these women are talking in a garden.','page=8']]},
      note:'Gracia says she saw Teresa in rapture. Does she give that as the reason for following her? Keep the laughter at the end beside the argument about making the life of virtue look hard. She even gives us the feast day of [an old friend](#/lives/gregory-nazianzus).'}
  }
} satisfies Batch
