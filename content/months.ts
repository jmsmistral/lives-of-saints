import type {Art, Citation, Month} from './model.ts'

export const yearIcon:Art={
  file:'yIcon.jpg',size:[1306,1600],title:'The liturgical year',maker:'Russian calendar icon, tempera on wood',date:'late nineteenth century',
  collection:'Private collection · auctions-fischer.de, via Wikimedia Commons',licence:'Public domain · PD-Art',
  url:'https://commons.wikimedia.org/wiki/File:Menalogical_icon_for_year_%28c._1900%2C_Russia._Priv._coll.%29.jpg',checked:'2026-12-26',
  alt:'Three columns within a painted border of interlocking diamonds. Closely spaced rows of saints in red, green and blue alternate with small scenes of the feasts.'
}

export const seasons:{title:string, intro:string, question:string, scripture:Citation}[]=[
  {
    title:'Attention and conversion',
    intro:'Long before I thought of seeking God, he loved me. When a knock at the door interrupts my prayer, how easily I forget that he has loved the person on the other side just as long. These first three Lives take us to a neighbour’s house, a sick man’s bed and a cave where a brother hears his sister’s voice.',
    question:'As I turn towards God, do I see my neighbour’s face more clearly?',
    scripture:['geLove','1 John 4:19–21','70004019']
  },
  {
    title:'Prayer and discernment',
    intro:'Before a word reaches my lips, God knows it. Yet he desires the friendship in which I can say it to him. Teresa tells us how she watched the hourglass, longing for her prayer to end. Later, when words come to her in silence, she needs someone to help her listen. Even the confessor of the Holy Mountains seeks a confessor of his own.',
    question:'Who can help me distinguish the voice of Christ from the echo of my own longing?',
    scripture:['taNight','Psalm 139:1–4','23139001']
  },
  {
    title:'Life with others',
    intro:'Christ bids us shut the door and pray in secret. And there, where no one else can hear us, he teaches us to say ‘Our Father’. Even if I kneel alone, I cannot say that first word without making room for you. See how much room it asks of Juliana in her household, of Elizabeth in her hospital and of Peter To Rot in his parish.',
    question:'Whose hands have made it possible for me to pray today, and when will those hands be free?',
    scripture:['anMatt','Matthew 6:6–13','48006006']
  },
  {
    title:'Suffering, death and hope',
    intro:'Before he called Lazarus out of the tomb, Jesus wept. In his company we may grieve for the very person we hope to see again. Listen as Alphonsa discovers that she can pray for a cure. Linger over one name among the martyrs of Beijing. Watch Gregory fulfil a request his sister Macrina made while she could still speak.',
    question:'If the one I mourn is alive to God, how may I go on loving them?',
    scripture:['avJohn11','John 11:32–44','51011032']
  }
]

// The four breaks in a month are suggestions. Sittings are numbered from one,
// as in the book. A return may stop inside a sitting, or use another witness.
export const months:Month[]=[
  {
    question:'How much can I learn from my neighbours?',
    main:'life-of-antony',
    opening:'There is a crowd at the door of the fort. Some of these people think they know what twenty years alone will have done to Antony. To find out why they are surprised, start with the neighbours he had before he went away.',
    edition:'H. Ellershaw, tr. · Nicene and Post-Nicene Fathers, second series, IV, 1892',
    plan:[
      [1,4,'Try to remember one gift belonging to each neighbour. Then put a finger on the place where the man who has gone furthest from home has to be carried.','Prologue and sections 1–15'],
      [5,10,'Hear the long address as if you were frightened. Which fears does the teacher share? Take a break at the river before the more personal stories.','Sections 16–43'],
      [11,16,'Follow the traffic to and from the mountain. Where does the bread come from? Take particular care over the case of two men who ran out of water.','Sections 44–67'],
      [17,22,'After the arguments about Christ, watch Antony receive people who have quarrels of their own. At the end return to the letter in a hurry at the beginning.','Sections 68–94']
    ],
    pairing:'Jacob makes room in a catechism for the words his neighbours use on Atka. Which gifts of Antony’s neighbours do you recognise in him when he leaves the fort?',
    companion:['jacob-atka','In an island parish in Alaska, Jacob Netsvetov works out what the people who already speak the language can teach a translator. Look below the line.'],
    revisit:['return','Let the people at the door tell you what they need. How many of the gifts of those early neighbours can one man pass on?'],
    forward:'Suppose I acquire a good habit. How will I know when I have begun to admire myself for it?'
  },
  {
    question:'What could be wrong with making a bed well?',
    main:'dositheos',art:'dorotheos',
    opening:'In a monastery near Gaza the other attendants know just when to send for Dorotheos, the monk responsible for the infirmary. It is his assistant who has gone missing. This very short Life asks how the person who wants to do good can bear to discover that he has done harm.',
    edition:'Translated here from the Latin of Balthasar Corderius · Acta Sanctorum, February III, 1865, pp. 387–390',
    plan:[
      [1,2,'Start at the interviews. The young man has had a fright. What question might the elder ask before receiving him? Leave the severe food discipline in this monastery.','Sections 1–7'],
      [3,4,'A word spoken in anger, a well-made bed, a fine knife. Where does the relief of a patient enter into each conversation?','Sections 8–12'],
      [5,5,'Stay for a little with the sheet in which they carry the attendant. What will happen to his prayer when he can no longer say the words?','Sections 13–15'],
      [6,8,'Hear the other monks’ objection to the praise of this young man. The writer also expects admiration for a story involving a blow. It is possible to question the teacher.','Sections 16–19']
    ],
    pairing:'Josephine asks what an exhausted nurse owes herself. Take her question back to the young attendant admiring a bed he has made.',
    companion:['vannini','Sister Gerarda has worked until she is quite worn out. In two sentences Josephine Vannini applies a principle of justice to the person doing the nursing.'],
    revisit:['dos-beds','Reconsider the pleasure Dositheos takes in his work. What would you want him to take pleasure in if you were the person lying in the bed?'],
    forward:'When I tell the story of a vocation, whom am I liable to leave out?'
  },
  {
    question:'Who pays for a solitary life?',
    main:'korisa-life',
    opening:'In a Serbian Life written for people who like reading Lives, the hero gets his ideas about solitude from books. One night he hears his sister calling outside his cave. Before you decide what you think of the voice, let her speak for herself.',
    edition:'Translated here from Church Slavonic · Stojan Novaković, ed., Glasnik 29, 1871, with the opening from Starine 16, 1884',
    plan:[
      [1,3,'Begin with the request for a book. Listen to the appeals Peter receives from the two women in his family. The account of their separation includes a wish to die.','I–VIII'],
      [4,7,'Give the description of hunger, the imitated voice and the struggle with the snake separate hearings. What kind of peace does he think the creatures once enjoyed?','IX–XVII'],
      [8,11,'The attackers find more than one way of persuading him to give up. Listen for the moment when he is most inclined to believe them.','XVIII–XXX'],
      [12,14,'Some monks ask Peter to teach them. What do they have to do before he will tell his story? Follow the writer back to the cave after the death.','XXXI–XLIII']
    ],
    pairing:'Peter seeks a life apart from his sister. In Korea, Teresa and another woman earn their living together for five years. What does each owe the other?',
    companion:['teresa-kim','Teresa Kim has been moving from house to house in Korea. The historian Charles Dallet gives a single sentence to five years in which two women made a living together.'],
    revisit:['peter-sister','His mother left the girl in Peter’s care. How far can he discharge that responsibility by entrusting her to the angels? The account includes his sister’s despair.'],
    forward:'Can wanting to be alone with God make one more available to another person?'
  },
  {
    question:'Is there any point in staying to pray?',
    main:'life-of-teresa',art:'mtOpen',
    opening:'A woman in Ávila keeps an eye on the hourglass. Years later she is asked to give an account of what happens when she prays. At the end of this first stretch she has to explain why, even at the height of contemplation, it matters that Christ has a body. Leave as much time as you need for this book.',
    edition:'David Lewis, tr. · 3rd edition, enlarged by Benedict Zimmerman, 1904 · first of two parts here',
    plan:[
      [1,7,'In the books at home there are certain kinds of people she could grow up to be. Which possibility attracts her most? Keep reading through the illness and the return.','Prologue and I–VI'],
      [8,11,'Her father learns from her about prayer. Ask how far she is following her own advice at the time. Read through the first account of what it is to be given more than she asked for.','VII–X'],
      [12,17,'You can keep your bearings in the garden by asking who has to move the water. What does the gardener have to do when the well is dry? Ask who might recognise a mistake by a guide.','XI–XVI'],
      [18,23,'Observe what becomes of the wandering mind. At the end of XIX you can see the page in her own hand. Stay with her as far as the argument about the humanity of Jesus.','XVII–XXII']
    ],
    pairing:'Teresa struggles to picture Christ. Syncletica speaks to someone too ill to sing a psalm. What remains of prayer when a familiar way of praying fails?',
    companion:['syncletica-song','When illness makes even the singing of a psalm too much, the Egyptian teacher Syncletica asks her hearers to consider what hands they have left.'],
    revisit:['loneliness','Teresa imagines arriving where Christ is alone. What allows her to think that her company might matter to him?'],
    forward:'If there is another person present in prayer, how can I tell whose voice I hear?'
  },
  {
    question:'Who should judge an experience of God?',
    main:'life-of-teresa',
    opening:'An adviser leaves. Teresa has to explain herself all over again. She will give some of her most exact descriptions of an inward life in the course of seeking help with a very public undertaking, the foundation of a small convent. Pick up the thread at chapter XXIII.',
    edition:'David Lewis, tr. · 3rd edition, enlarged by Benedict Zimmerman, 1904 · second of two parts here',
    plan:[
      [24,27,'Follow a change of confessor and then the attempt to put into words the difference between hearing a sentence and inventing one. What should she tell her new listener?','XXIII–XXVI'],
      [28,32,'Read each account of seeing Christ for what she is able to say about him. Be patient with her revisions. Some of the confrontations in XXXI are frightening.','XXVII–XXXI'],
      [33,37,'There is a severe description of hell at the beginning of XXXII. You can start again with the plans for St Joseph’s. Test those plans against the interests of the people who have to be paid.','XXXII–XXXVI'],
      [38,41,'Look beyond the range of the visions to the actual people who come into them. End with the letter that accompanied the manuscript. What would she like its recipient to do with it?','XXXVII–XL, covering letter and note']
    ],
    pairing:'Isaac’s visitors want him to obey at once. Teresa has time to ask for advice. What difference does a second listener make?',
    companion:['false-light','A monk at the Caves in Kyiv is told to do something a Christian might well want to do. What chance is Isaac given to take counsel? The episode ends in violence.'],
    revisit:['locutions','Listen again to Teresa’s description of trying to supply a word for herself. A distinction she finds exacting would be dangerous to use as a test of somebody else.'],
    forward:'What does the person asked to hear such a story need from a guide of their own?'
  },
  {
    question:'Who listens to the confessor?',
    main:'holy-mountains',
    opening:'Near the river Donets, in what is now Ukraine, a line of people wait to confess. One woman wants to tell the priest about her visions. The people behind her have no one to speak to until she has finished. Ioannikios is unsure what to do.',
    edition:'Translated here from the Russian · Nikodim’s collection, 10 February, no. 11, at Azbyka',
    plan:[
      [1,6,'Long before he hears anyone else, someone must listen to this boy trying to say the Jesus Prayer. The story also admires very harsh treatment of him.','Reading paragraphs 1–9'],
      [7,10,'A soldier looks for a place in the hermit’s life. After his story, take the difficulty at the front of the queue into the confessor’s own confession.','Paragraphs 10–16'],
      [11,14,'The accounts of calls to sick people include sudden death, a mother who dies after giving birth and frightening struggles. Attend to what each person can tell him about the urgency of the call.','Paragraphs 17–24'],
      [15,19,'From the guesthouse to the railway carriage, notice all the places in which someone has to decide how to approach this priest. End with his own request for prayer.','Paragraphs 25–33']
    ],
    pairing:'A community prays for those who guide it. At a sickbed, it is the woman waiting for Communion who has something to teach her confessor.',
    companion:['kfifan-admin','A community at prayer remembers the responsibilities of the Maronite monk Nimatullah in Lebanon. Why might someone with authority be particularly in need of intercession?'],
    revisit:['io-mirror','The woman at the mirror has a reason for the trouble she has taken with her appearance. This short account includes her death after childbirth. What would he have missed if she had let his rebuke go unanswered?'],
    forward:'Where is there room in a household for the kind of attention we hope for at the end of life?'
  },
  {
    question:'Whose work makes time for prayer?',
    main:'juliana-of-lazarevo',
    opening:'Juliana wants to enter a monastery. Her husband remembers something a priest said to them on their wedding day. The Russian collection makes us wait for this exchange. First it takes us to Egypt to meet two other married women.',
    edition:'Isaac E. Lambertsen, tr., 1991 · from The Lives of the Russian Saints, supplement II, 1916 · parish text in Santa Fe',
    plan:[
      [1,2,'Look for the person who makes a gift and the person who carries it. At the end of the night, try to work out how many people have had to stay awake.','Macarius to the eve of the famine of 1570'],
      [3,3,'Read the deaths of the children before listening to the conversation about a vocation. What has changed for each parent by the time they have finished speaking?','The first famine through the Saturday guests'],
      [4,4,'Widowed now, Juliana has to consider what people who depend on her might do if she cannot feed them. Who is free to go?','Death of her husband to the bread tasted by neighbours'],
      [5,6,'The narrative extends well beyond the grave. Choose one person who comes to the relics and think about how the family of someone who was ill might hear this story.','December 1603 through the last notice of the relics']
    ],
    pairing:'Chavara wants the servants to have time for prayer. In Juliana’s household, follow the work of feeding people through a famine. Who can stop to pray?',
    companion:['chavara-guest','In Kerala, Kuriakose Elias Chavara writes to families about the hour of prayer. Look at the place he gives servants and what he proposes to do about an important visitor.'],
    revisit:['juliana-village','There is bread in the village, after a fashion. Is there anything this household still needs that even the most generous neighbour cannot supply?'],
    forward:'What happens to the person who has to depend on another’s generosity?'
  },
  {
    question:'Can I refuse a kindness?',
    main:'elizabeth-hearings',
    opening:'A woman with leprosy refuses to let Elizabeth of Hungary take her shoes off. Look for her in the testimony of Irmgard, who helped with the work. Four women give us a life in which it is sometimes difficult to refuse even a favour.',
    edition:'Translated here from the shorter Latin record · Albert Huyskens, Quellenstudien, 1908, pp. 112–140',
    plan:[
      [1,7,'Start with Guda, who knew her as a girl. Compare the rules of a game with the rules about who gets to eat. At a missed sermon the cost of obedience falls on several people.','Guda and Isentrud · pp. 112–121'],
      [8,11,'After the death of her husband, Elizabeth wants to give everything away. Listen to the reasons Isentrud can give both for and against what her director did to her.','Widowhood and the parting · pp. 121–127'],
      [12,19,'Now a second Elizabeth takes the oath. Her fellow servant Irmgard tells a story about the same child. Give the people who ask for help their full share of attention, especially a girl in search of her sister. The testimony includes violence and coercion.','From the servant Elizabeth’s oath to the mother’s departure · pp. 127–135'],
      [20,26,'Irmgard remembers a beating. Keep her account in mind when she speaks about the care of people in the hospital. Listen for the voice at the wall and follow the abbess outside.','Irmgard through the end · pp. 135–140']
    ],
    pairing:'Thomaïs has to answer for what she gives away. The woman Elizabeth wants to help refuses a kindness. How free is each of them to choose?',
    companion:['thomais-accounts','In a Byzantine story, Thomaïs looks through the market for a man sleeping rough. The storyteller thinks he knows who she will find. Who has the power to call her gifts to account at home? Her husband is violent.'],
    revisit:['elizabeth-shoes','A pair of shoes comes between Elizabeth and the person she wants to help. Ask at what point in this short encounter the wishes of the woman herself become clear.'],
    forward:'Could the very respect we have for someone make a member of their family less free to speak?'
  },
  {
    question:'What can a parish do without its priest?',
    main:'rakunai',
    opening:'Under occupation in New Britain the priest is a prisoner. A Tolai catechist knows how to divide a large assembly into groups small enough to meet. To hear what keeps the parish together, listen also to his wife Paula. She has to speak about violence in their marriage.',
    edition:'Archdiocese of Rabaul · Vunapope, November 1993 · Life, inquiry and decree · 24 MB PDF, two printed pages per opening',
    plan:[
      [1,4,'Begin where the book begins, with the news reaching Ramale. Then go back to a message on a slate and the preparation of a teacher.','Map and foreword through III · pp. 5–16'],
      [5,8,'Let Paula finish her account before accepting anybody else’s explanation. The esteem of a parish can make seeking help harder. Go on to the change in the arrangements for prayer.','IV–VII · pp. 17–32'],
      [9,11,'The arrest, Paula’s visit, the finding of the body. If you choose to read these pages, distinguish the requests that passed between husband and wife from what others had to infer.','VIII–X · pp. 33–44'],
      [12,16,'Allow the story to start again, this time as a question for the Church. Try to find the points at which the two assessments have to use different kinds of evidence.','Chronology through decree, references and map · pp. 45–70 and endpaper']
    ],
    pairing:'In Beijing, six people help a parish pray in Chinese. In New Britain, with the priest in prison, watch how much depends on a visit from Paula.',
    companion:['mitrofan','In Beijing, a priest is present and at work. Even so, follow one Sunday service through all the hands needed to put its prayers into Chinese.'],
    revisit:['rakunai-priest','An earlier telling of the story in New Britain. Peter cannot get through to the priest. Follow Paula on a visit of her own. What would be missing if this were a story of two men?'],
    forward:'How do the people who do the caring describe their part in a life of suffering?'
  },
  {
    question:'Who can speak about another person’s pain?',
    main:'chacko',
    opening:'In a Syro-Malabar convent in Kerala a woman prepares water for a bath. By the time Sister Alphonsa gets there somebody else has used it. Alphonsa asks the woman preparing the water to say nothing. How different might the virtue of patience look to the two of them?',
    edition:'4th edition · St Joseph’s Press, Trivandrum, 1956 · 25 MB PDF at Kerala Digital Archive · add 34 to the printed page of the Life',
    plan:[
      [1,5,'Several people tell us what to think before we have met the girl. Remember their different voices. In II the author admires an act of self-harm under pressure to marry. Leave room for a judgement of your own.','Preface to III · file p. 11 through printed p. 25'],
      [6,10,'She fears keeping other people from their work. Ask what their presence might mean to her and what evidence they can give about her illness.','IV–VIII · pp. 26–53'],
      [11,16,'Stop at the objection raised by a servant. Ask who can make an offering of pain, and for whom. The desire to share the life of Christ gives no one permission to leave another person in pain.','IX–XIV · pp. 54–83'],
      [17,21,'The box of papers, the letters, the claims made by other people for her intercession. What more can we hear in a letter asking for guidance than in the description of a virtue?','Preamble and letters, pp. 87–103, then reports, pp. 107–111, and closing prayer']
    ],
    pairing:'Euphrosyne’s family bring her water from the Jordan. How much can those who care for her know of her suffering? Listen to Alphonsa speak for herself in a letter.',
    companion:['polotsk-water','Euphrosyne of Polotsk has come all the way to Jerusalem. When she cannot finish her pilgrimage, two members of the family go to the Jordan. Watch her receive the water they bring.'],
    revisit:['alphonsa-cure','Return to Alphonsa’s own letter of 10 May 1945. She finds she can pray for a cure. What did she need to be free to ask for it?'],
    forward:'When a life is reduced to a few lines, which details deserve to survive?'
  },
  {
    question:'What belongs beside a name?',
    main:'beijing-witnesses',
    opening:'In a collection of lives cut short in China in 1900, a teacher makes time for tea. A man copies music. These accounts of Orthodox Christians during the Boxer uprising include the torture and killing of children. Feel free to leave them closed and read only about the work of translation in [Mitrofan’s parish](#/read/mitrofan).',
    edition:'Nina Tkachuk Dimas, tr., 2004 · Missionary Centre of St Athanasius of Brest, 2020 · parts I–IX',
    plan:[
      [1,3,'Begin with a priest who wanted to retire. Look out for a woman helping others over a wall. Where can you tell who lived to relate what happened in the house?','Editorial opening, I and II'],
      [4,6,'Take the teachers separately. Keep a place for the work each did outside the school. The last two men here have the same Christian name.','III–VII'],
      [7,9,'At each change of household pause over a connection somebody has taken the trouble to preserve. There is a daughter whose name we never learn.','VIII · Myron Rui through Akilina Guang'],
      [10,11,'Read as few of the names as you wish before turning to the fire in the village. Does the account there fit what you were told in VI?','VIII from Evgeni, then IX to the end']
    ],
    pairing:'In Buganda a writer tells us why a husband stayed. What can he tell us about the woman who fled? In Beijing, Marina gives her own reason for leaving.',
    companion:['uganda-house','In Buganda an Anglican missionary retells an arrest. A woman runs with her household. Her husband stays. How much more can the writer tell us about one decision than the other?'],
    revisit:['marina-xu','The same time for tea, now in a translation of an earlier Russian printing. Follow Marina and Liudmila separately. How much of this account depends on the fact that there were survivors? This passage includes a killing.'],
    forward:'When all the witnesses have gone, who can keep the memory of a voice?'
  },
  {
    question:'What can I still do for someone who has died?',
    main:'life-of-macrina',
    opening:'Gregory remembers how his sister Macrina spoke about the man she was to marry. After his death he was a man away on a journey. By the end of the book Gregory will have to find a way of speaking about his sister.',
    edition:'W. K. Lowther Clarke, tr. · SPCK, 1916 · pp. 17–79',
    plan:[
      [1,3,'Watch what happens to the household when a marriage does not take place. At the river two men die. Count the people whose work, grief or presence the family story allows us to see.','Address to Olympius through the life of mother and daughter · pp. 17–36'],
      [4,6,'Follow the hands of the mother who blesses her children. When Gregory arrives at last, who is more in need of being looked after?','Peter through the last hours · pp. 36–54'],
      [7,8,'Listen for the place where words fail. Let the women who will dress the body tell you what remains to be done. A lamp comes close to Macrina twice.','Dying prayer to the account of the mark · pp. 54–68'],
      [9,10,'The singing, the grave, the father who tells a story about a little girl. Why does a book that begins with a concern about eyewitnesses end with this meeting?','The vigil to the end of the letter · pp. 68–79']
    ],
    pairing:'Simeon lays his hands on his son’s neck. After Macrina dies, her brother does as she asked and lays her hands over her eyes.',
    companion:['simeon-hands','On Mount Athos a dying man puts his hands on his son’s neck. The son is Sava, who once fled his father’s house. Here it is his turn to ask for something.'],
    revisit:['mac-hands','The last office takes very little time. Macrina has left a request which nobody can require Gregory to carry out. Where does the force of that request come from?'],
    forward:'Think of one thing you learnt to recognise in another person this year. Who might show you something of it close to home?'
  }
]
