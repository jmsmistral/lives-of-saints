import {journalViewer, s, type Batch} from './batch.ts'
import type {Reading} from './model.ts'

const name='Sarah of the Desert', id='sarah', a='sayingsOriginal', m='The Greek alphabetical collection'
const f='sarahFast', c='sarahSynax', syn='Coptic Synaxarium', w='sarahStudy'
const h='sarahHansen', l='Laura Swan', swan='sarahSwan', book='forgotten-mothers', t='The Forgotten Desert Mothers'
const title='Sayings and Stories of the Desert Fathers and Mothers', vv='Tim Vivian, tr.'
const passage=(from:number,to:number,span:string,cue:string,minutes:number):Reading=>({source:a,span,cue,minutes,anchor:'page='+(from<5?215:216),local:['sayings',from,to]})
const fruit='sec3'
const greek='C18_10_SARAH'

export default {
  art:{sarahBasket:{file:'444378.jpg',size:[1051,1600],title:'Fragment from a Coptic Hanging',maker:'Linen and wool · attributed to Egypt',date:'5th century',collection:'The Metropolitan Museum of Art, New York · Gift of George F. Baker, 1890 · 90.5.905',licence:'Public domain · The Met Open Access',url:'https://www.metmuseum.org/art/collection/search/444378',checked:'2026-12-26',alt:'A woven basket piled with fruit below a row of riders. Little red flowers and a bird stand out against the undyed linen.'}},
  sources:{
    [f]:s('Fasting and Prayer Program for the Holy Great Fast','Coptic Orthodox Publication & Translation','Sydney, 2021, 15 Baramhat. PDF from the Coptic Orthodox Diocese of the Southern United States.','https://www.suscopts.org/pdf/readings/greatfast/2021Fasting%26PrayerProgram.pdf'),
    [c]:s('The Departure of St. Sarah the nun',syn,'15 Baramhat, first commemoration. English text on CopticChurch.net. No translator named on the entry.','https://copticchurch.net/synaxarium/7_15'),
    copticCommemoration:s('Introduction to the Coptic Church','Iris H. Elmasry','Dar El Alam El Arabi, Cairo, 1977. Part III, E, Commemorations. On the place of the book in the Liturgy.','https://copticchurch.net/books/introduction-to-the-coptic-church/15'),
    sarahMalaty:s('How did Amma Sarah become a spiritual guide?','Tadros Yacoub Malaty','Catechism of the Coptic Orthodox Church, vol. 1, first English edition, 2023, p. 460, question 572. Saint Peter & Saint Andrew Coptic Orthodox Church.','https://spsa.church/questions/fr-tadros-malaty/catechism/572/'),
    [h]:s('Bread in the Desert · The Politics and Practicalities of Food in Early Egyptian Monasticism','Benjamin Hansen','Church History 90.2 (2021), pp. 286–303. Introduction and discussion at note 70.','https://www.cambridge.org/core/journals/church-history/article/bread-in-the-desert-the-politics-and-practicalities-of-food-in-early-egyptian-monasticism/F726D103A3C43A7968BD345A755BAF34'),
    [w]:journalViewer(s('Spiritual message of the desert mothers · Syncletica, Sarah and Theodora','Paweł Wygralak','Poznań Theological Studies 44 (2023), pp. 123–35. Note the qualifications in the account on p. 125.','https://pressto.amu.edu.pl/index.php/pst/article/download/39387/33352/87495','Free','English','2026-12-27')),
    mothersVat:s('The Mothers of Egyptian monasticism','Maria Luciana Tartaglia OSB','Vatican News, 26 May 2022. A reading of all three mothers in the alphabetical collection.','https://www.vaticannews.va/en/church/news/2022-05/sisters-project-ancient-desert-mothers-egypt-monasticism.html'),
    sarahGreek:s('Sayings of the elders · Rho to Omega','Luke Dysinger OSB, study texts','Greek from Patrologia Graeca and English from Benedicta Ward. See Sigma 10 for the difference at the end.','https://www.ldysinger.com/%40texts/0400_apophth/greek_alph/05_rho-omegai.htm','Free','Greek and English'),
    [swan]:s(t,l,'Sayings, Lives, and Stories of Early Christian Women. Paulist Press, 2001, p. 39. Google Books preview. Pages can vary.','https://books.google.com/books?id=l2ZT2wJC92UC&pg=PA39','Preview'),
    swanSecond:s(t,l,'Paulist Press, second edition. ISBN 9780809155903. The pagination of the first edition may differ.','https://www.paulistpress.com/bookproduct/5590-3-the-forgotten-desert-mothers-second-edition/','Purchase'),
    apophVivian:s('The '+title,vv,'Two-volume set, Liturgical Press. Includes variant readings and historical notes.','https://litpress.org/Products/DFDMSET/The-Sayings-and-Stories-of-the-Desert-Fathers-and-Mothers-Set','Purchase'),
    apophSecond:s('The '+title+' · II',vv,'Cistercian Studies 292. Liturgical Press, 2023, eISBN 9780879074920.','https://litpress.org/Products/CS292E/The-Sayings-and-Stories-of-the-Desert-Fathers-and-Mothers','Purchase'),
    [a]:s('Sayings of the elders',m,'Apophthegmata Patrum. J.-P. Migne, Patrologia Graeca 65, Paris, 1864. Greek with Latin version. Scan of the whole volume on the Internet Archive, 70 MB. The translations here use the Greek.','https://archive.org/download/PatrologiaGraecaVolume65/Patrologia_Graeca_%28Volume%2065%29.pdf','Free','Greek and Latin'),
    sayingsIA:s('Patrologia Graeca 65','J.-P. Migne, ed.','Internet Archive viewer. For Sarah see the lower part of the right column, then turn the page.','https://archive.org/details/PatrologiaGraecaVolume65/page/n214/mode/1up','Free','Greek and Latin')
  },
  books:{
    [book]:{title:t,by:l,genre:'Commentary',art:'sarahBasket',scope:'Lives, sayings and interpretation · across communities of early Christian women',
      note:'Bring the women’s words with you. Swan gives you time to hear a saying and a modern reading of it before passing to the next. Notice how much depends on what she believes a man could mean by calling a woman manly.',
      editions:[['swanSecond','Choose the revised book to own. The publisher outlines the section on sayings and the alphabetical gathering of less familiar women.'],[swan,'Compare the two replies on p. 39 in the first edition with Sarah 4 and 5. Stop at the end of the page.']]}
  },
  extras:{
    'sarah-all':{person:id,title:'A war and a visit',note:'Here are all eight pieces under her name in this printing. Who tells her how important she is? Who wants to put her in her place?',
      reading:passage(0,7,'Sarah 1–8 · cols. 419–422','Begin where they tell the story of the long struggle. Stop with her judgement on her visitors, just before the name of Syncletica.',4)},
    'sarah-calendar':{person:id,title:'The reader of Lives',note:'The commemorative account gives the woman who does battle on the roof a childhood and a community of women to serve. The church listening to her story joins a chain of readers.',
      reading:{source:c,span:'15 Baramhat · first commemoration',minutes:2,cue:'Begin with the account of Sarah’s parents, follow her to the river and read to the first Amen. The second Life is of Helias.'}},
    'sarah-door':{person:id,title:'A purity that has company',note:'The same word for thought runs through the exchange with the elders. How much are they entitled to know about hers?',
      reading:passage(3,4,'Sarah 4–5 · col. 420','Follow the two men from Pelusium through to the prayer about going from door to door.',2)}
  },
  people:[{
    id,name,setting:'Oriental Orthodox',community:'Coptic Orthodox Church',dates:'usually placed in the 5th century',century:5,region:'Egypt',place:'Egypt',
    aliases:['Sarah of Scetis','Amma Sarah','Amma Sarra','Sara the Nun','Sarah the nun','Mother Sara','Σάρρα','سارة الراهبة'],
    art:'sarahBasket',states:['Monastic','Hermit','Teacher'],themes:['Almsgiving','Purity of heart','Discernment','Humility','Spiritual warfare','Remembrance of death','Hospitality'],
    recognition:[['Oriental Orthodox',c,'Coptic Orthodox Church · 15 Baramhat, the departure of Sarah the nun. See also the Lenten readings for 2021.']],
    discovery:'A desert teacher with no continuous early Life in this collection asks what can come of a gift made partly to win admiration. Her question can reach the giver before the gift leaves the hand.',
    extended:true,title:'What the visitors left',
    scene:'People from Scetis come to see an old woman. Sarah gives them a basket. It is only after they have taken what they want that she says where they are from.',
    question:'If I give out of a desire to be liked, what good can come of it, to the other person or to me?',
    reading:passage(4,7,'Sarah 5–8 · cols. 420–421','Begin at the door, pause at the ladder and read to the end of the visit. Compare the fifth and seventh sayings. Whom is she trying to please?',2),
    sections:[
      ['The same people twice',
        'Sarah imagines herself going from house to house, forever making amends. It is a comic picture of an impossible vocation. If universal approval is the thing I ask of God this morning, I shall have to spend all day on the road. She wants a heart pure in its dealings with every one of those people. Some of them might then have reason to be displeased.',
        'Two sayings on, she makes room for the very impulse she seemed to have put away. Go ahead and give, even if part of the pleasure is the praise. There is a person at the door who cannot wait for your motives to be unmixed. That last sentence is my inference. Sarah’s own reason concerns the future of the giver. What pleases one audience may in time come to please another.',
        'Can we take her at her word? Public generosity can buy the silence of someone who needs us. To hope for a change of heart is to consent to having a motive changed. That could mean giving up the pleasure of hearing one’s own name, or letting the recipient decide what will be useful. The saying leaves the interval before that change quite open.'],
      ['Who may judge a visitor?',
        'In the last scene Sarah recognises a community by what it leaves untouched. The little Greek story does not tell us the contents of the basket. The facing Latin has fruit. The historian Benjamin Hansen sees the monks’ choice as a public act by which they establish their standing with their host. Try holding his reading beside the one about giving alms. Is she pleased because they left her the best things or because they have shown what kind of men they are?',
        'Then go back to the elders who plan to humble her. Their journey begins near Pelusium. Her address is left blank. They know, or think they know, the flattering thought that a visit from two such men will give her. She throws back their word for thought. She is a woman by nature. They cannot read her mind from her sex.',
        'There is an edge to the answer that this way of hearing it nearly blunts. In Laura Swan’s reading the worth of a disciplined mind could be expressed by calling it masculine. Accepting the compliment would leave the insult to other women intact. The story gives a woman the last word in a language that has already put her at a disadvantage.'],
      ['Upstairs to pray',
        'The first speaker in these pages is an undifferentiated “they”. The Greek collectors were gathering and shaping tales of an earlier Egyptian world. Stories might change hands, lose a name or acquire one. There is no fine chronology to be made of the eight pieces. A modern study places Sarah in the fifth century. In the third story a whole sixty years go by in a line. She lives above a river and never leans out to look.',
        'A reader can find that economy of attention both impressive and bleak. What sort of freedom could be worth the loss of the sight of water? The first two stories speak of a long battle over sexual desire. She asks God for strength while the battle lasts. The spirit that torments her finally takes bodily form and makes her an offer. She can have the credit for winning.',
        'Sarah refuses it. If Christ has won, the story allows us to think of grace as active even in that stubbornly unanswered stretch of years. What looked like a solitary struggle turns out to have had another participant all along. This is a claim the story makes on faith. It gives us no means of identifying the cause of someone else’s distress. A person may ask for relief, seek help and look at the river.'],
      ['After the Acts of the Apostles',
        'Listen now to a different teller. In the Coptic Synaxarium Sarah is the only child of wealthy Christians in Upper Egypt. She reads about monks, goes to serve women in a convent, becomes a nun and leaves sayings for the women. Here the account of life by the river says that no one saw her. In the Greek saying it is Sarah who does not look. The difference matters when we try to picture who might have learnt from her.',
        'The Coptic writer Iris Elmasry explains where the listener encounters these stories. In the Liturgy, after the Acts of the Apostles, the reading of the saints’ lives continues the story of what God does in human beings. Here is a woman led to serve others by the books she read. The book the congregation now hears invites them to consider her own departure. Listen to the very last line. The reader asks for her prayers.']
    ],
    response:'If you know of a need and are embarrassed by your reasons for wanting to help, ask what the person would welcome. Is there a way of giving that leaves them free to decline, or to accept without owing you a performance of gratitude?',
    books:['sayings',book],deeper:['sayings','Read the eight together. Leave a little silence after the reply to the two elders before the next saying begins.','sarah-all'],
    next:['john-valamo','Another solitary loved to look at the creatures outside. In a letter about pies, John of Valamo takes a walk and thanks God for the gift of being able to see them.'],
    evidence:[
      [a,'Sarah 5–7. See the bottom of the right column and the beginning of the next page.','page=215'],
      ['sarahMalaty','A Coptic reading of the sayings about approval and alms. The English answer has three years of struggle where the Greek and the Synaxarium have thirteen.'],
      [w,'p. 130, near note 38. How far do the words about giving alms let us go?','page=8'],
      [a,'Sarah 8. Compare the Greek and the Latin in columns 421–422.','page=216'],
      [h,'Eating · Rigor and Relaxation. Search for Sarah or go to the paragraph with note 70. On the importance of the audience.',fruit],
      [swan,'p. 39. The categories in which a reply about being a woman could be heard.'],
      ['sarahGreek','Sarah 4, 5 and 8, and the additional ninth saying in English.',greek],
      [h,'Introduction on the part of Palestinian communities in the formation of the Greek collections.','sec1'],
      [w,'pp. 125 and 127. Separate the proposed sequence of communal and solitary life from the details the author takes from the sayings.','page=3'],
      [a,'Sarah 1–4. In the fourth piece Pelusium is given as the point of origin of the two men.','page=215'],
      ['sayingsIA','Viewer for the same page. The Greek begins part way down the right side, under Περὶ τῆς ἀμμᾶς Σάῤῥας.'],
      [c,'The first account, including the roof, the ladder and the parting prayer.'],
      [f,'File p. 50, Wednesday 24 March in that year.','page=50'],
      ['copticCommemoration','The opening paragraph on liturgical use.'],
      ['mothersVat','Under Sarah, Theodora, Syncletica, on freedom in relation to others.']
    ]
  }]
} satisfies Batch
