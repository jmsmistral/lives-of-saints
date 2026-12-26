import {s,webText,type Batch} from './batch.ts'
const name='Iakovos of Evia'
const title='The Garden of the Holy Spirit · Saint Iakovos of Evia'
const bio='garden-spirit'
const author='Stylianos Papadopoulos'
const pauls='tsalikis'
const met='Metropolitan Paul of Sisanion and Siatista'
const first=webText('During my first encounter with Elder Iakovos')
const liturgy='Greek Orthodox Archdiocese of America'
const hand=webText('What do we say in the Divine Liturgy')
const trees=webText('Over the night, someone had cut down thirty olive trees')
const shoe=webText('A young man from a family that Elder Iakovos knew')
const book='Elder Iakovos (Tsalikis)'
const edition='Jesse Dominick, tr. OrthoChristian, '
export default {
  sources:{
    ikoChurch:s('Στο αγιολόγιο της Ορθοδόξου Εκκλησίας ο Γέρων Ιάκωβος Τσαλίκης','Holy Metropolis of Chalkis, Istiaia and the Northern Sporades','Announcement of the decision of the synod at the Phanar on 27 November 2017. Gives the years 1920–1991.','https://www.imchalkidos.gr/Site/wSite/PagePost.asp?Rec=2566','Free','Greek'),
    ikoMatins:s('Matins · Memory of St Iakovos, Abbot of the Monastery of Hosios Davíd',liturgy,'Digital Chant Stand. Sunday 22 November 2026. Synaxarion and verses on p. 19, left column near the foot, file page 21.','https://digitalchantstand.goarch.org/goa/dcs/p/s/2026/11/22/ma6/en/se.m11.d22.ma6.pdf'),
    ikoLit:s('Divine Liturgy of St John Chrysostom',liturgy,'Digital Chant Stand, English service for 22 November 2026. At the elevation of the Gifts, p. 14, left column. See the file’s second page for the list of sources.','https://digitalchantstand.goarch.org/goa/dcs/p/s/2026/11/22/li6/en/se.m11.d22.li6.pdf'),
    ikoLife:s('And You, My Child, Will Become Holy · On Elder Iakovos of Evia','Archimandrite Kirill (Gerandoni)',edition+'21 December 2017. Gives an outline, then retells the Life around incidents. Use A promise and A monk for the condition of the house.','https://orthochristian.com/109373.html'),
    ikoLove:s('The Elder of Love, Forgiveness and Discernment','Alexandros Christodoulou','Pemptousia, November 2016. A theological reading written before the synodal decision. Includes the dates, an account of the early years and the practice of confession.','https://pemptousia.com/2016/11/the-elder-of-love-forgiveness-and-discernment/'),
    ikoBook:s(title,author,'Dimitri Kagaris and Anthony Hatzidakis, tr. 29 August 2025 paperback, 208 pp. ISBN 9798990859319. Publication record and print order via Lulu.','https://www.lulu.com/shop/stylianos-papadopoulos-and-dimitri-kagaris-and-anthony-hatzidakis/the-garden-of-the-holy-spirit/paperback/product-yvg8evk.html','Purchase'),
    ikoTrade:s('The Garden of the Holy Spirit · Elder Iakovos of Evia',author,'Apostle Paul Bookstore. Also 208 pp. The shop gives a different day for the decision to recognise him. Use the Metropolis announcement for the date.','https://www.apostlepaulbookstore.org.au/product/the-garden-of-the-holy-spirit-elder-iakovos-of-evia/','Purchase'),
    paul1:s(book+' · I',met,edition+'31 July 2024. The first meeting and the liturgical question, then incidents including the loss of the trees.','https://orthochristian.com/161975.html'),
    paul2:s(book+' · II',met,edition+'9 August 2024. For the money sent to a family look for the heading about ten drachmas.','https://orthochristian.com/162724.html'),
    paul3:s(book+' · III',met,edition+'10 August 2024. Includes his manner of hearing confession, his reputation for healing and Paul’s caution about hasty judgements.','https://orthochristian.com/162732.html')
  },
  art:{
    ikoA2:{file:'ikoA2.jpg',size:[1600,900],title:'St David’s Monastery, Evia',maker:'Glinard',date:'26 May 2023',collection:'Wikimedia Commons · video still',licence:'CC BY-SA 4.0 · resized',licenceUrl:'https://creativecommons.org/licenses/by-sa/4.0/',url:'https://commons.wikimedia.org/wiki/File:%CE%8C%CF%83%CE%B9%CE%BF%CF%82_%CE%94%CE%B1%CF%85%CE%AF%CE%B4_05.mp4_snapshot_00.26.679.jpg',checked:'2026-12-26',alt:'Red roofs gather round a small courtyard between winding roads and a wooded hillside.'}
  },
  books:{
    [bio]:{title,by:author,genre:'Life',art:'ikoA2',scope:'A book-length account by a professor who knew him',
      note:'The catalogue title can vary between Elder and Saint. Use the ISBN for the edition with both translators named. While waiting for a copy, read Kirill from the beginning through the early report of the funeral. The return to the nearly empty house later in the account changes the scale of that scene.',
      editions:[['ikoBook','For the entire book in English. The listing credits both translators in Details.'],['ikoTrade','An alternative supplier using the older form of the subtitle.'],['ikoLife','A separate free English account. Continue beyond the funeral into the sequence beginning with A promise.']]},
    [pauls]:{title:book,by:met,genre:'Testimony',scope:'A friend looks back on twenty years · three parts',
      note:'Keep track of the pronouns. Paul is at times a participant, at times passing along a story told by somebody else, at times addressing a gathering about their own children. His strongest claims of first-hand experience may surprise you.',
      editions:[['paul1','From the drive to Evia to a meeting with teachers. Concentrate on the moment he gives the elder his hand.'],['paul2','Notice where he explicitly introduces two things that happened to him personally.',shoe],['paul3','Read from the beginning to his description of confession, then on to the final prayer. Some of Paul’s more sweeping judgements deserve questioning, especially about parents.']]}
  },
  extras:{
    'evia-oil':{person:'iakovos',title:'The owner of the olive trees',note:'First Iakovos threatens to stop offering incense at David’s icon. Then, face to face with the man responsible, he explains to whom the oil would have gone. What kind of relationship with a departed saint makes such a quarrel possible?',
      reading:{source:'paul1',span:'Part I · the trees in the monastery garden',minutes:2,anchor:trees,cue:'Begin with the news of the loss of thirty trees and stop before the heading on the experience of grace.'}},
    'evia-shoes':{person:'iakovos',title:'Ten days later',note:'In this case we know how Paul came by the story. He was the messenger. Imagine being asked for a second time to go to this family’s house. What objection, precisely, does he raise?',
      reading:{source:'paul2',span:'Part II · money for shoes',minutes:2,anchor:shoe,cue:'From the death of the young man through the first reply about ten drachmas. Stop before Paul introduces another recipient.'}},
    'evia-communion':{person:'iakovos',title:'To whom are the holy gifts given?',note:'The priest addresses a holy people and immediately the choir sings of a single Holy One. Does the answer correct the priest? Or is this the moment at which the people name the source of their own life?',
      reading:{source:'ikoLit',span:'Elevation · p. 14',anchor:'page=16',minutes:1,cue:'In the left column read from the deacon’s call to attention through the response of the choir. Stop before the prayers of Communion.',second:{source:'paul1',span:'Paul’s question',anchor:hand,cue:'Read the two paragraphs from the question about the Liturgy through the work of the Holy Spirit.'}}},
    'evia-coins':{person:'iakovos',title:'What fits in the Synaxarion',note:'At Matins the reader reaches the announcement of the day’s commemorations. This particular remembrance of the abbot measures the value of a hymn by the offering of a widow. How much is it worth?',
      reading:{source:'ikoMatins',span:'Synaxarion · p. 19',anchor:'page=21',minutes:1,cue:'Near the bottom of the left column start with the date and end with the little verse about two coins. Look at the other column to see who else is remembered.'}}
  },
  people:[
    {id:'iakovos',name,aliases:['Iakovos Tsalikis','James of Evia','Iakovos of Euboea','Iakovos the Forgiving','Ιάκωβος Τσαλίκης'],dates:'1920–1991',place:'Livisi, Asia Minor and northern Evia, Greece',century:20,region:'Greece',setting:'Eastern Orthodox',states:['Abbot','Monk','Priest','Spiritual elder','Refugee','Soldier'],themes:['The Eucharist','Theosis','Humility','Obedience','Confession','Hospitality','Mercy','Forgiveness','Communion of saints','Displacement','Almsgiving','Prayer'],art:'ikoA2',extended:true,
      recognition:[['Eastern Orthodox','ikoChurch','Ecumenical Patriarchate, 27 November 2017 · announced by the local Metropolis of Chalkis']],
      discovery:'An abbot remembered by a young deacon who arrived expecting to pay his respects and found a much stronger hand than his own.',
      title:'Which of them would go first?',
      scene:'At St David’s Monastery on Evia the young deacon went to kiss the elder’s hand. Iakovos had the same idea. Many years afterwards, by then a bishop, Paul could still remember how firmly the older man had taken hold of him.',
      question:'How does Paul get from a matter of etiquette to the question of whether a human being can share the life of God?',
      reading:{source:'paul1',span:'Part I · the misunderstanding',minutes:3,anchor:first,cue:'Begin when Paul describes their first encounter, after the story of the journey. Read past his question about a saint to the end of the paragraph on the Holy Spirit. Stop at the next heading on asking forgiveness.',second:{source:'ikoLit',span:'The Liturgy · p. 14',anchor:'page=16',cue:'Find the deacon’s line in the left column. Read the priest’s words and the choir’s response in a slightly different English translation.'}},
      sections:[
        ['The house he stayed in','Iakovos’s family fled Asia Minor when he was small. Reunited with his father, they settled at Farakla. School ended early for lack of money. Iakovos helped his father, chanted in church and lived through the occupation of Greece. His mother died in 1942. After military service he lost his father too. The care of a sister came before his hope of a solitary life in the Holy Land.',
          'He went to St David’s in 1952. Kirill’s account tells of a promise to David himself, centuries dead, to stay in his nearly ruined monastery. It describes a cell open to the snow. Ordained priest in December, Iakovos eventually became abbot in 1975. The years of prayer and privation left him in poor health. In Paul’s telling he still remembered to pray for the doctor who had operated on him.'],
        ['The reply of the choir','The elder tells Paul he has shown obedience by letting the elder honour him. Then he remembers the moment in the Liturgy when the people are called holy. At once the choir answers that Christ alone is holy.',
          'If holiness were a personal achievement, one of these statements would have to go. For Paul the order matters. Christ first shares our nature. Through the Holy Spirit we may receive as a gift the life which belongs to Christ by nature. This is what the Church means here by deification, or theosis. In the Eucharist the people receive the very One they have just declared holy.'],
        ['Which way does honour go?','Paul offers his twenty years of knowing Iakovos as evidence that this is possible. What we can see for ourselves is more limited. We can ask what else the elder did with the authority that allowed him to insist on kissing that hand.',
          'Paul says that when people came to confess, the priest knelt to listen. An outsider could reproduce the gesture. Only the person who came with a burden of shame could tell us what happened to that burden.']
      ],
      response:'Think of someone who once made it possible for you to admit a fault. How did you know you could begin?',
      evidence:[['ikoChurch','For the years of his life and the date of the synodal decision.'],['ikoMatins','The commemoration is on 22 November. For the places in his childhood see also file page 29, left column.','page=21'],['ikoLife','On flight and family life, the return to the monastery, ordination, the cell and the abbacy.'],['ikoLove','The opening on grace, participation and the Eucharist. Christodoulou gives 21 November as the day of death.'],['paul1','Paul’s recollection, his comments on the Liturgy and further down the page his memory of the doctor.'],['ikoLit','For the priest and choir.','page=16'],['paul3','On kneeling to listen. A witness speaks about other people’s experience.',webText('When Elder Iakovos heard confessions')]],
      books:[bio,pauls],deeper:[pauls,'Test the picture of gentleness against Paul’s story about missing olive trees and a threat addressed to an icon.','evia-oil'],next:['castello','An Italian writer addresses a pupil who has become a teacher. Look for the moment the direction of authority changes in that household.']}
  ]
} satisfies Batch
