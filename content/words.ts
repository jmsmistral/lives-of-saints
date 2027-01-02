import {webText} from './batch.ts'
import type {Term} from './model.ts'

export const words: Record<string,Term>={
  life:{
    term:'Life',aliases:['Vita','Vitae','Bios','Βίος','Lives of saints'],
    context:'A kind of book',
    definition:'A Life tells how a particular person came to live before God. The choice of a beginning, a witness and an ending tells us what the writer hopes the story will do.',
    text:[
      'Look for the first person you meet in the Life of Antony. Before you reach Egypt you have been introduced to a community of monks who want to know whether the stories about him are true. They want to imitate him. Athanasius says that the very act of remembering helps the writer himself.',
      'Now try the Life of Macrina. Her brother Gregory could hardly stand closer to his subject. Towards the end he interprets the movement of her lips by what he knows of their common prayer. Watch for the small shift from what he could see to what he thought she meant. A reader can trust him about the lamp without claiming to have heard her speak.',
      'Some writers stood centuries from their subject. Try putting a date to the telling as well as to the life. When one of the dates escapes you, you have the beginning of a question for the introduction to an edition.'
    ],
    readings:['antony','macrina','mary-of-egypt','antony-first'],
    sources:[['ell','Prologue. Before section 1, find the questions that came with the request for the book.'],['macOriginal','p. 57, the coming of the light.','p57'],['kouli','pp. 65–69, the attribution and possible sources of Mary’s story.','page=93']],
    related:['hagiography','synaxarion','spiritual-reading']
  },
  hagiography:{
    term:'Hagiography',aliases:['Hagiographer','Writing about saints','Acta Sanctorum'],
    context:'How to read a witness',
    definition:'The writing of saints’ stories, and the study of that writing. A passion recounts suffering and martyrdom. A translation of relics tells how a body or a part of it came to a new resting place.',
    text:[
      'At the close of the story of Febronia, a woman in the convent gives us her name and position. Here at last, it seems, is someone who can tell us exactly what happened. Now turn to the introduction by Sebastian Brock and Susan Ashbrook Harvey. Could there have been a convent of this kind in northern Mesopotamia at the time the story is set?',
      'One question has become two. How far back can we follow a memory of this particular woman? And why would a later writer want us to hear her story from inside that house? When the bishop and the sisters both want her body, the second question becomes urgent.',
      'It takes work to hear the voices separately. The Bollandists, scholars who study these texts across languages, include in their task the long history of what happened to a saint’s memory. The visit of a pilgrim to a shrine centuries later belongs to the story too.'
    ],
    readings:['nisibis-voice','febronia','nisibis-place','simeon-oil'],
    sources:[['prHag','On Lives, the movement of relics, miracles and the history of veneration.'],['nisibisEnglish','Brock and Harvey, the opening of the introduction to the story and note 3, then the last scene.'],['nisibisOriginal','Sections 38–43, pp. 33–35. From the place at prayer to the tooth.','page=221']],
    related:['life','relics','martyrology']
  },
  synaxarion:{
    term:'Synaxarion',aliases:['Synaxarium','Synaxaria','Synaxarist','Synaxaire','Συναξάριον','Synaxar'],
    context:'What the assembly hears',
    definition:'In the usage you meet here, a collection of notices or short Lives for the appointed days of the Church year. Sometimes the word means the reading itself.',
    text:[
      'Open the Coptic Synaxarium at 15 Baramhat. Sarah reads about monks and goes to work in a convent. At the end a voice asks for her prayers. Whose voice? The Coptic writer Iris Elmasry locates this reading just after the Acts of the Apostles in the Liturgy. The story of God at work in human lives has gone on.',
      'The Greek sayings about Sarah give us no such childhood. There is even a difference by the river. In one account nobody saw her. In another it was Sarah who never looked at the river. Let each detail do its own work before trying to join the two accounts.',
      'In Byzantine use the book has a history of its own. A notice can supply valuable evidence for an early commemoration. Finding Thomaïs in a manuscript dated 1063 still leaves us the question of the date of her much fuller Life.'
    ],
    readings:['sarah-calendar','sarah-all','thomais','polotsk-brief'],
    sources:[['copticCommemoration','Commemorations, opening paragraph.'],['prSynodic','p. 72, The Lives of the Saints, on the assembly and Matins.','page=88'],['prLit','Historical uses of the Greek name.'],['halsallDissertation','Appendix II, especially the correction on p. 397 about Thomaïs.','page=441']],
    related:['life','martyrology','troparion']
  },
  martyrology:{
    term:'Martyrology',aliases:['Roman Martyrology','Martyrologium Romanum','Martirologio','Dies natalis'],
    context:'How a Church remembers',
    definition:'A book of commemorations. Early lists kept the memory of martyrs and the places and days of their deaths. You will find many other saints in a martyrology.',
    text:[
      'The Acts place the hearing of Speratus in Carthage on 17 July. Find him under that day in the Pontifical Academy’s list. You will hear a different sequence of events, including a night in prison. A Christian anniversary can preserve the day of a death as a birthday, the beginning of life in heaven. Go to the Acts for the exchange with the governor.',
      'The Roman Martyrology also remembers people with the title Blessed. Even an entry in that book does not tell us which celebrations will be kept in every parish. The general calendar and the calendars proper to particular places and communities have their own work to do.',
      'There is a surprise in the English Lives of the Serbian Saints. The translators explain at the outset why they use the word martyrology for their source. Turn to the death of Simeon. His son was there. There is no execution. Compare the very different account of what happened at the tomb with the deathbed story Sava himself wrote.'
    ],
    readings:['speratus','simeon-serbia','simeon-oil'],
    sources:[['scilJuly','Under 17 Luglio, the Scillitan martyrs. This is the Pontifical Academy’s list for July.',webText('SS. Martiri Scillitani')],['dictaRog','Paragraphs 227–229, from the local lists to the general calendar.',webText('The martyrologies quickly evolved')],['prMartI','Medina Estévez, sections 2–4, on the birthday and the liturgical use of the book.'],['serbianSimeon','Introduction, pp. vii–viii, first paragraph. The translators on differences between monastery books.','page=13']],
    related:['synaxarion','martyrdom','veneration']
  },
  troparion:{
    term:'Troparion',aliases:['Troparia','Τροπάριον','Apolytikion','Kontakion','Kontakia','Tone','Tropar'],
    context:'A hymn in Byzantine worship',
    definition:'A short hymn. In the readings here a troparion gives voice to the day’s commemoration. A kontakion is a different hymn, often printed alongside it.',
    text:[
      'See how little of Ioannikios’s story has got into the hymn in Tone 8. The landscape could be that of any number of monks. There is a flood, a desert, a harvest. The moment to listen for is the turn from praise to petition. Who is being asked for help? Who can grant what is asked?',
      'The two hymns for a day have different places in the services. You can hear a troparion at the end of Vespers, the evening office. At the Divine Liturgy you may hear both hymns after the Little Entrance, the procession with the Gospel book. The tone indicates how a hymn is to be sung.',
      'Take the two hymns for Xenia back to the account of her nights carrying bricks. A Church can sing its judgement about the purpose of a life when a biographer would have great difficulty saying how to tell what she intended.'
    ],
    readings:['io-hymn','xenia-hymn','xenia','alexis-hymn'],
    sources:[['prSynodic','p. 65. Where to hear the two hymns. Compare notes 2 and 5.','page=81'],['nisibisHymns','A different voice. Who is speaking in the first person here?']],
    related:['hours','intercession','synaxarion']
  },
  theotokos:{
    term:'Theotokos',aliases:['Θεοτόκος','Mother of God','God-bearer','Bogoroditsa','Богородица','Virgin Mary'],
    context:'The name given to Mary',
    definition:'A Greek word for the woman who gave birth to God. This name for Mary makes a claim about the identity of her child.',
    text:[
      'Imagine being asked to bring the Mother of God into a room. Simeon’s son has no difficulty understanding what to do. Sava moves from the request to its fulfilment without pausing to describe the image.',
      'What could be seen in Mary’s arms? A child whose life as a human being began in her womb. The Church insists that the very person she bore is the eternal Son through whom she herself was made. That is what was at stake for Cyril of Alexandria at the Council of Ephesus in 431. The name says nothing about a beginning in time to the life of God.',
      'Look at the last words of Euphrosyne’s prayer when the icon arrives in Polotsk. Who is it she thanks for the sight of a mother?'
    ],
    readings:['simeon-serbia','polotsk-icon','cabasilas'],
    sources:[['prTheo','The opening explanation, then the paragraphs on Ephesus.',webText('In the fifth century a long and difficult controversy')],['catechism','Question 95, on the person of the Son.',webText('Why is Mary truly the Mother of God')]],
    related:['icons','veneration','theosis']
  },
  icons:{
    term:'Icons',aliases:['Icon','Eikon','Εἰκών','Iconostasis','Hodegetria'],
    context:'An image and the person shown',
    definition:'An icon is a sacred image. In venerating an icon a person offers honour to the one shown there. An iconostasis is the screen bearing icons before the altar in an Eastern church.',
    text:[
      'Euphrosyne has waited a long time for a single sight of the Mother of God. Once the icon is in her keeping she gives instructions that every Tuesday it is to go out among the churches. The Greek name Hodegetria means the one who shows the way. Mary points to her child.',
      'The Life says the painter was Luke the Evangelist. The shorter account of the Orthodox Church in America speaks of a copy. The story of a painter close to the events is a witness to the reverence in which the image was held. It can hardly establish the history of the wood.',
      'For the Orthodox teacher Thomas Hopko the very possibility of making an icon of Christ rests on the Incarnation. The Word could be seen. Look at the placing of the icons on either side of the royal doors in his account. What time is it for the person standing between the first coming of Christ and the second?'
    ],
    readings:['polotsk-icon','simeon-serbia','panel'],
    sources:[['polotskIcons','Opening three paragraphs. The arrangement of the screen and the two comings of Christ.'],['polotskHodegetria','The type of the image and the gesture of the hand.',webText('The Mother of God holds her Divine Child')],['polotskOca','The account of the gift from Constantinople.'],['dictaRog','Paragraphs 239–242, a Catholic account of the honour paid to images.',webText('The image is not venerated in itself')]],
    related:['theotokos','veneration','relics'],themes:['Icons']
  },
  veneration:{
    term:'Veneration',aliases:['Canonisation','Canonization','Glorification','Cult of the saints','Communion of saints'],
    context:'How a Church honours a person',
    definition:'The honour paid to a saint, in whom Christians recognise the work of God. Worship in the sense of adoration belongs to God alone. To pray to a saint is to ask for that person’s prayers.',
    text:[
      'A Life says that Xenia carried bricks for a church. A hymn asks for her help now. To pass from one of those sentences to the other, a reader would have to believe a great deal about the resurrection.',
      'What did the glorification of Xenia change? The Orthodox account prepared for the canonisation of Herman of Alaska makes a careful distinction. The Church acknowledges a holiness that precedes its decision. Its people can now remember the saint together by name in public worship. Look at the two dates in the account of Xenia. Different Church authorities can act at different times.',
      'In the Catholic Catechism communion extends to the sharing of material goods. It goes on to speak of the living asking the prayers of those in heaven and praying in turn for those who have died. Read the very end of the ninth book of Augustine’s Confessions. Which way does he want the prayer to travel?'
    ],
    readings:['xenia','xenia-hymn','herman','monica'],
    sources:[['prRelics','Opening on the list of names and the closing explanation of prayer.',webText('Canonization recognizes')],['xeniaF','See the two acts of 1978 and 1988.',webText('причислена к лику святых Архиерейским Синодом')],['prVenC','Paragraphs 949–958. The sharing of goods and the intercession of those already in heaven.',webText('The intercession of the saints.')],['catechism','Questions 194–198, in particular 198 on the veneration of Mary.',webText('What kind of devotion is directed to the holy Virgin')]],
    related:['intercession','relics','martyrology'],themes:['Communion of saints']
  },
  relics:{
    term:'Relics',aliases:['Incorruption','Translation of relics','Shrine','Incorrupt','Myrrh'],
    context:'Bodies, memory and the resurrection',
    definition:'The bodily remains of a saint, or objects closely associated with them, kept in honour. The transfer of relics to a new resting place is called a translation.',
    text:[
      'In 1956 the cemetery at Ugine was being moved. The Church’s account of the exhumation of Alexis reports his body still undecayed. What does the parish do with this story? Its hymn places the report beside the priest’s care for exiles. The voice the writers hope is still heard is the one that used to go on praying for the dead when others were ready to go home.',
      'Christians who expect the resurrection of the body can honour even a fragment of bone. The Catholic Directory on popular piety remembers the body as a dwelling of the Holy Spirit. It also asks for serious care about authenticity. Turn to the end of [Ketevan’s story](#/lives/ketevan) to see what a scientific study could and could not establish about a find in Goa.',
      'In the story of Febronia a bishop would like the whole body. He has to be content with a tooth. What might the women who had lived with her have wanted to keep?'
    ],
    readings:['alexis-cemetery','alexis-hymn','simeon-oil','nisibis-place'],
    sources:[['alexArch','The removal of the body of Alexis, and the later transfers.'],['dictaRog','Paragraphs 236–237. The body, the altar and the possibility of fraud.',webText('The term "relics of the Saints"')],['ketStudy','Ketevan. Abstract only. Evidence of origin cannot by itself give us a name.'],['ketIndia','For the reception of a fragment in 2021.',webText('Handing over the part of relics')],['nisibisOriginal','Sections 38–43, pp. 33–35, for the bishop, the women and the tooth.','page=221']],
    related:['hagiography','icons','dying'],themes:['Relics']
  },
  eucharist:{
    term:'The Eucharist',aliases:['Holy Communion','Mass','Divine Liturgy','Anaphora','Real presence','Transubstantiation'],
    context:'The Church gathered at the altar',
    definition:'In this sacrament the Church gives thanks to the Father and receives the Body and Blood of Christ. In these pages you will meet the celebration as the Mass and as the Divine Liturgy.',
    text:[
      'On a single visit to a Byzantine church a person might see pieces taken from loaves at the beginning of the service and bread handed out again at the very end. Nicholas Cabasilas is a good companion here. At the preparation, people are remembered by name. At the dismissal, the bread is blessed and a hand is kissed. Where in between did the people receive Christ himself?',
      'Read the Orthodox account of the gifts. When you meet the word symbol, listen for how much more it can mean than a reminder of somebody elsewhere. Christ truly gives his flesh and blood. The Catholic Catechism calls the change of the whole substance of bread and wine into his Body and Blood transubstantiation. What the senses perceive can remain the same.',
      'The bread Nicholas describes at the very end comes from the remainder of the loaf. This distinction matters to a visitor. Ask a priest of the church you are visiting about local practice. The invitation to receive blessed bread is quite distinct from admission to communion.'
    ],
    readings:['cabasilas','iakovos','last-bread'],
    sources:[['prEuch','The discussion of symbols in the second half.'],['prEuchC','Paragraphs 1374–1376, then 1381 on the senses.',webText('It is by the conversion of the bread and wine')],['prEuchC','Paragraph 1367. How many sacrifices are there?',webText('The sacrifice of Christ and the sacrifice of the Eucharist')],['prAnaphora','The prayer of offering and the meaning of thanksgiving.']],
    related:['gratitude','dying','theosis'],themes:['The Eucharist','Eucharist']
  },
  theosis:{
    term:'Theosis',aliases:['Θέωσις','Deification','Divinisation','Divinization','Essence and energies','Uncreated light'],
    context:'Sharing in the life of God',
    definition:'A Greek word for becoming by grace what Christ is by nature. The Son of God shares our humanity so that creatures, still creatures, may truly share his life.',
    text:[
      'The deacon Paul wants to kiss the hand of Iakovos. Paul remembers how firmly the elder took his own hand. It was Iakovos who kissed first. Years later Paul goes back to the words spoken just before Communion to say what he thinks happened. Christ alone is holy. Yet the gifts are offered to a people whom the priest has just called holy. The resolution of the difficulty is on the altar.',
      'Try the harder sentence in Athanasius after reading his account of a portrait. A spoilt panel can be painted again if the one whose likeness it bears will come and sit for it. The Image comes to us. This is the direction of the gift in section 54 too.',
      'How could we receive God himself? In the language of Gregory Palamas, God’s essence remains beyond the grasp of any creature. The divine energies, God as he acts and makes himself known, are themselves uncreated. A disciple can receive light without becoming its source. Read the sermon for what has to happen even to the eyes of the beholder.'
    ],
    readings:['iakovos','panel','mountain','palamas'],
    sources:[['palFaith','The account of the controversy, the distinction and its reception.',webText('Essence and Energies')],['ikoLit','p. 14, priest and choir before communion.','page=16'],['catechism','Question 85. Compare the reasons given for the Incarnation, including the last one.',webText('Why did the Son of God become man')]],
    related:['grace','eucharist','contemplation'],themes:['Theosis']
  },
  grace:{
    term:'Grace and adoption',aliases:['Grace','Adoption','Sanctifying grace','Divine filiation'],
    context:'A Catholic account of the gift',
    definition:'Grace is the free help God gives and, more intimately, the gift of his own life. Adoption names the relation to the Father that becomes ours in his Son.',
    text:[
      'Guite knows what it is to have a small daughter. Her sister, writing on a large sheet of paper from the Carmel of Dijon, would like her to try to imagine what it is to be one.',
      'Elizabeth has been reading Paul. She believes the Holy Spirit can make a human being like Christ, the Son. Does that leave any room for Marguerite? Notice the feminine form of address Elizabeth puts on the lips of the Father. It is just here, when God sees his Son in her, that Marguerite is called daughter.',
      'The Catholic Catechism traces this gift back to Baptism and forward to a life that needs both healing and our free response. Stay with the chapter until Joan of Arc is asked whether she knows she is in God’s grace. The writer of the letter speaks with great confidence about what God wants to give. What sort of certainty is Joan being asked to have about herself?'
    ],
    readings:['dijon','dijon-grace','dijon-prayer'],
    sources:[['cccGrace','Paragraphs 1996–2005. Baptism, the initiative of God, our freedom and the reply to the judges.'],['prVenC','Paragraphs 949–953, on what each person’s gifts can mean for everyone else.']],
    related:['theosis','baptism','dryness'],themes:['Adoption','Grace']
  },
  martyrdom:{
    term:'Martyrdom',aliases:['Martyr','Martyria','Martys','Bearing witness','Confessors','Passion of a martyr'],
    context:'The language of the early Church',
    definition:'A martyr bears witness to Christ with the gift of a life. Behind the word is a Greek word for a witness. You can hear the two senses coming together in a letter from Gaul.',
    text:[
      'Some prisoners in Gaul objected to being called witnesses. The churches of Lyon and Vienne remember them protesting even when the compliment came in a letter. They were quite prepared to concede the title to Christ and to those who had died. For themselves they preferred confessors, people who had openly professed their faith.',
      'Which name does the historian Eusebius give them? He is quoting the letter long afterwards. The feature he wants to draw out of it in this chapter is the tenderness of the prisoners towards people who had broken under pressure.',
      'Look back in the same letter to the moment when some of them see in Blandina the figure of Christ crucified. The Orthodox manual below recalls an early Christian conviction that the martyr bears witness to Christ and that Christ himself bears witness in the martyr. No Christian need seek out danger. The violence described in the first chapter is severe. The second chapter can be read on its own.'
    ],
    readings:['lyon-witnesses','blandina','speratus'],
    sources:[['prGreekMart','The first paragraph and note 1, quoting Origen on the change of usage.'],['prSynodic','p. 47, especially the passage from Alexander Schmemann at note 16.','page=63'],['prCMartyr','Paragraphs 2471–2474, from testimony before Pilate to the records of the martyrs.']],
    related:['martyrology','hagiography','intercession'],themes:['Martyrdom']
  },
  baptism:{
    term:'Baptism',aliases:['Catechumen','Baptismal name','Font','Baptise','Baptize'],
    context:'Entering the Church',
    definition:'The sacrament of new birth in water and the Holy Spirit. A catechumen is a person preparing for baptism. The hope is to die and rise with Christ and become a member of his body.',
    text:[
      'A boy in Uganda wants a date. He stays the night at the mission rather than go away without one. In Aylward Shorter’s account the priest thinks Kizito too young and insufficiently prepared. He will have to wait a month. Shorter goes on to describe his older friend Charles Lwanga baptising him before the month is out.',
      'Read the Catholic teaching on becoming members of one another with those two people in mind. The Archdiocese of Kampala gives a Christian name. Shorter thinks none was recorded. There is no doubt in the teaching about God knowing it.',
      'In the Orthodox description follow what happens to the body, from the blessing with oil to the passage through water, the white garment and the procession. Then listen to the voice given to Febronia on her feast. In the second hymn the singer has to speak of dying in the past tense, as something that happened to her in baptism.'
    ],
    readings:['uganda-month','uganda-name','nisibis-baptism'],
    sources:[['ugLife','pp. 10–11. Walsh is more cautious about the baptism with water.','page=10'],['ugCity','The name in the Ugandan account. If the pictures move the text, find ST. KIZITO in the body of the article.',webText('He was the youngest of all the Uganda Catholic Martyrs')],['ugK','Compare the first paragraph, which places the baptism on the night of 25 May 1886.'],['prCBapt','Paragraphs 1265–1267 on adoption and membership.'],['prBapt','From the blessing of the water to the white baptismal robe.']],
    related:['grace','eucharist','martyrdom'],themes:['Baptism']
  }
}
