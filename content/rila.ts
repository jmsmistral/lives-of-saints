import {s, sequence, oca, webText, type Batch} from './batch.ts'

const k='john-rila', b='rila-life', f='rila-folk', m='rila-methodius', w='rila-testament'
const r='rilaMonastery', n='rilaAnthology', l='rilaLeszka', i='rilaIliev'
const life='The Life of St John of Rila', group='Rila Monastery', novelist='Archimandrite Metodiy (Zherev)'
const foot='Public domain · Wikimedia Commons'
const peas='Shepherds were grazing their flocks nearby'
const king='The blessed John accepted the food'
const hunters='At that time pious King Peter held'
const work='Living together for the Lord’s sake'
const roman='The Testament of John of Rila'
const by='Attributed to John of Rila'
const p=(no:number)=>'page='+no

export default {
  sources:{
    [r]:s(life,group,'Bulgarian Orthodox Church. English narrative, translator uncredited. Closely parallels Euthymius, with additions. Several misprints.','https://rilskimanastir.org/en/st-john-of-rila/zhitie-na-sv-ioan-rilski/'),
    [n]:s('Златна христоматия на България · Golden Chrestomathy of Bulgaria I','Bulgarian anthology, various authors','Anthology 2025. In both Lives the translator is credited as Кл. Иванова, pp. 413 and 615. National Library PDF, about 13 MB.','https://www.nationallibrary.bg/www/wp-content/uploads/2025/10/ZLATNA-HRISTOMATIJA-2025-Kn-1-Antholog.pdf','Free','Bulgarian'),
    [l]:s('The Portrayal of Peter in Mediaeval Sources','Mirosław J. Leszka','Part three, chapter I, section 2.3, especially pp. 421–424. University of Łódź Press. DOI 10.18778/8142-115-7.19. Includes an English passage from the Folk Life.','https://www.press.uni.lodz.pl/index.php/wul/pl/catalog/download/1057/5323/3008?inline=1'),
    rilaO:s('Repose of Venerable John, Abbot of Rila',oca,'Lives of the Saints · 18 August','https://www.oca.org/saints/lives/2026/08/18/102336-repose-of-venerable-john-abbot-of-rila'),
    rilaBg:s('България чества празника на своя небесен покровител','Bulgarian Patriarchate','Feast announcement for 19 October, issued 18 October 2016.','https://bg-patriarshia.bg/news/bulgaria-chestva-praznika-na-svoya-nebesen-pokrovitel','Free','Bulgarian'),
    rilaFall:s('Св. патриарх Евтимий Търновски','Bulgarian Patriarchate','Life of Patriarch Euthymius. On the siege and the fall of the city, find 1393.','https://bg-patriarshia.bg/sv-patriarh-evtimii','Free','Bulgarian'),
    rilaDuj:s('Св. Йоан Рилски · Завет',by,'Text from Ivan Dujčev, Рилският светец и неговата обител, III B, on the site of the Bulgarian Patriarchate.','https://bg-patriarshia.bg/heritage-named-covenant','Free','Bulgarian'),
    [i]:s(roman,by,'Ilija Iliev, tr., Byzantine Monastic Foundation Documents, ed. John Thomas and Angela Constantinides Hero, Dumbarton Oaks, 2000, no. 6. Extract on Pravoslavieto, with the introduction after the text.','https://pravoslavieto.com/docs/eng/Testament_of_John_of_Rila.htm'),
    rilaDumb:s('Byzantine Monastic Foundation Documents','John Thomas and Angela Constantinides Hero, eds.','Dumbarton Oaks Studies 35, 2000. Five-volume set. National Humanities Center book notice.','https://nationalhumanitiescenter.org/fellows-books/byzantine-monastic-foundation-documents-a-complete-translation-of-the-surviving-founders-typika-and-testaments-5-vols/','Uncertain'),
    rilaNikolova:s('The Testament of St. John of Rila · About the Myths and the Realia','Bistra Nikolova','Старобългарска литература 35–36 (2006), pp. 144–166. Summary in English on the last page.','https://www.starobulglit.eu/issues/35/144-Nikolova.pdf','Free','Bulgarian with English summary'),
    rilaZherev:s('Преподобни Йоан Рилски',novelist,'Bulgarian Patriarchate notice, August 2012. Written during the author’s years as abbot, 1972–77. No current offer verified.','https://bg-patriarshia.bg/church-publication-9','Uncertain','Bulgarian')
  },
  art:{
    rilaJohn:{file:'rilaC.jpg',size:[1187,1600],title:'John of Rila the Wonderworker',maker:'Nikola Obrazopisov',date:'1887',collection:'Samokov History Museum · scan from its 2009 publication',licence:foot,url:'https://commons.wikimedia.org/wiki/File:Nikola-Obrazopisov-St.Ivan-Rilski-1887.jpg',checked:'2026-12-26',alt:'A monk with an immense white beard stands against clouds in a blue circle. Small scenes at the corners show the paths by which others came to him.'},
    rilaGold:{file:'rilaD.jpg',size:[782,1152],title:'John of Rila',maker:'Icon painter unknown',date:'Listed as 14th century',collection:'Rila Monastery museum · identification and date from the file record',licence:foot,url:'https://commons.wikimedia.org/wiki/File:Saint_John_of_Rila._Icon._National_Museum_of_Rila_Monastery._Bulgaria.jpg',checked:'2026-12-26',alt:'A monk with a dark beard holds a small cross against his black mantle, one red sleeve catching the light.'}
  },
  books:{
    [f]:{title:'The Folk Life of John of Rila',by:'Anonymous Bulgarian writer',genre:'Life',art:'rilaGold',scope:'The early anonymous Life · complete in Bulgarian, a scene in English',
      note:'Read even if you already know the later Life. What crosses the distance from the king to the hermit is different here. Look for the gift kept in remembrance and then for the return of the king’s search party after the death.',
      editions:[[n,'Народно житие на Свети Иван Рилски, translation by Kl. Ivanova, pp. 408–412. Commentary and notes continue on pp. 413–414.',p(408)],[l,'For an English account with a translated passage go to p. 423.',p(19)]]},
    [b]:{title:'The Long Life of John of Rila',by:'Euthymius of Tarnovo',genre:'Life',art:'rilaJohn',scope:'A fourteenth-century Life · the monastery’s expanded English telling',
      note:'Use Ivanova for the text by the patriarch. The free English story shares his extraordinary account of the meeting on the mountain, with the correspondence. Its ending takes us well beyond his time. Allow for rough English and an error of date at the very end.',
      editions:[[r,'Read all of the monastery’s version from the opening appeal to the final Amen. It does not name an author or translator.'],[n,'Пространно житие на Свети Иван Рилски, Bulgarian by Kl. Ivanova, pp. 608–615 with notes to p. 617. For the letters go to pp. 612–613.',p(608)]]},
    [w]:{title:roman,by,genre:'Commentary',scope:'Spiritual instructions in the voice of the founder · date and authorship disputed',
      note:'For the place of solitary prayer within the common life, choose Iliev, sections 10–17. Read his historical introduction, particularly the note about the chain of copies, before turning to Nikolova. A signature in a copy cannot tell us whose hand wrote an original.',
      editions:[[i,'Read from the note before section 1 to the signature after the date. Then turn to note 1 on the introduction.'],['rilaDuj','For Bulgarian, read through the date and the next line.'],['rilaDumb','If borrowing, ask for volume I, no. 6. The link describes the set.'],['rilaNikolova','Read the last page for the case against authenticity.',p(23)]]},
    [m]:{title:'Преподобни Йоан Рилски',by:novelist,genre:'Life',scope:'A modern Bulgarian narrative by an abbot of Rila',
      note:'The Patriarchate describes this as a literary Life with a particular interest in the obligations of a monk. For a library request use the author and title in the announcement. I have seen the announcement only.',
      editions:[['rilaZherev','Published by decision of the Holy Synod. The notice identifies a short biography of the author at the end.']]}
  },
  guides:{[b]:[
    ...sequence(r,'Away from home',[
      ['What the writer owes','Opening through the cave',6,'Read from the first sentence through the first account of life in the dark cave. Stop before Luke arrives.','List the things the writer thinks John left behind. What does learning to read have to do with the journey?',webText('We would be rightly reproached')],
      ['A nephew','Luke’s visit through the burial',5,'From the arrival of his brother’s son through the father’s return. This episode includes violence and a child’s death. Stop before the twelve years.','The child has a will of his own. When does the narrator last let him exercise it? The interpretation of his death belongs to the story. Never use it to tell a bereaved parent why a child died.',webText("his brother's son Luke came secretly")],
      ['Supper for the shepherds','Twelve years in the cave through the rock',8,'From the twelve years to the last attack on the rock. Stop before the introduction of King Peter.','It takes the sheep to discover their shepherd. What can their keepers take away with them? The people who bring a suffering man want to stay. How much of what they ask for does he give them? Notice the disturbing use of force against the man they want to help.',webText('John lived in his cave for twelve years')]
    ]),
    ...sequence(r,'The two mountains',[
      ['A king sets out','The hunters, the smoke and the tent',4,'Begin at the name of King Peter. Read until the two men bow. Stop before the gifts are sent.','Why are the hunters still looking after five days? Why compare feeding them with feeding the five thousand? Look at the size of the piece left over.',webText(hunters)],
      ['The king has a sea to cross','The two letters',5,'Begin with the king going away sad. Finish when he has found a use for the reply.','Read Peter’s description of life at sea. What could an anchorite know about the things that toss a king about? Look at what Peter eventually carries close to his heart.',webText('The king went away, but was saddened')]
    ]),
    ...sequence(r,'A new way of being present',[
      ['The wooden coffin','From the seven years to Sardica',5,'From the seven years and four months to the church of Luke the Evangelist. Stop before Groudas. The story includes two dreams.','What did he promise before the last kiss and Communion? Watch the narrator try to describe what to do with a body whose owner is still giving instructions.',webText('John lived at that place for seven years')],
      ['The bishop’s list','Groudas through the Amen',7,'From the builder named Groudas to the end. The last paragraph compresses two events. Tarnovo fell in 1393. The return to Rila was in 1469.','The bishop thinks he knows every saint. Whose claim on him is he unable to recognise? Return to the nameless shepherds’ first question. Which of the two scenes leaves more room for another name?',webText('pious man of the Pirin mountains')]
    ])
  ]},
  extras:{
    'rila-peas':{person:k,title:'An empty pod',note:'A gift that can be eaten only in the place where it grows. What exactly have these men received?',reading:{source:r,span:'The arrival and departure of the shepherds',minutes:3,anchor:webText(peas),cue:'Read from the shepherds grazing their flocks through the spread of the news to the villages. Stop at the end of the second paragraph.'}},
    'rila-gold':{person:k,title:'What a king needs gold for',note:'Read the advice to make himself accessible. Would it be good advice for the man sending the letter?',reading:{source:r,span:'The reply to Peter',minutes:3,anchor:webText(king),cue:'Read the paragraph from the acceptance of the food through the king’s habit of rereading the letter. Stop before the account of seven years.'}},
    'rila-hands':{person:k,title:'Keeping the hermits fed',note:'These instructions come down under John’s name. Their date is disputed. Read for the sort of life they imagine, keeping track of who must work to make it possible.',reading:{source:i,span:'Testament · Sections 15–17',minutes:4,anchor:webText(work),cue:'In the English translation begin at section 15 and go through the quotation about angels at the end of section 17. Then return to the passage on prayer. Who eats as a result of this work?'}}
  },
  people:[{
    id:k,name:'John of Rila',aliases:['Ivan Rilski','Ioan Rilski','Ivan of Rila','Йоан Рилски','Иван Рилски'],setting:'Eastern Orthodox',dates:'c. 876–c. 946',century:10,place:'Rila Mountains, Bulgaria',region:'Balkans',states:['Monk','Hermit','Abbot','Founder'],themes:['Solitude','Hospitality','Work','Jesus Prayer','Power','Poverty','Discernment','Food'],art:'rilaJohn',extended:true,
    recognition:[['Eastern Orthodox','rilaBg','The Bulgarian Orthodox Church honours its patron on 19 October.'],['Eastern Orthodox','rilaO','The OCA keeps his repose on 18 August.']],
    discovery:'A little Bulgarian book of wonders makes a tsar and a hermit visible to one another without allowing them to meet. Its many tellers disagree about what passed between them.',
    title:'Two men bow',scene:'A king has set out to see a hermit. A wall of rock stops him. Two of his men can go on with a message. The king himself will have to find another way to see John.',
    question:'What would it take to let the king know he had been received?',
    reading:{source:l,span:'The Folk Life · the meeting on p. 423',anchor:p(18),minutes:3,cue:'Begin on file p. 18 at the nine messengers in the last paragraph above the notes. Continue through the indented passage on p. 423 and the first two sentences below it. Stop when the king leaves. The words set in are from the Life. The account on either side is Leszka’s.'},
    sections:[
      ['The danger of coming back empty-handed','Consider the nine men sent ahead. In the anonymous Bulgarian Life, one reason John allows himself to be found is that these men cannot go home without having seen him. Their safety depends on the outcome of somebody else’s pilgrimage.',
        'The story survives in several forms. In the version at the monastery the men are hunters. They have been out five days. More frightening to them than their hunger is the thought of going back to the king. John gives them a loaf. The storyteller has been reading the Gospel of the feeding of the multitude. When all nine have eaten, there is half a loaf left.',
        'It matters that the man who comes after them is pious. Ordinary devotion in a powerful person can put other people in danger. What does the hermit see when he looks out on those two mountains? A man who needs a blessing and nine men who need to go home.'],
      ['The boy who left home','About John’s own origins we know very little. His Lives give him a village, Skrino, an early inclination to solitude and a great many reasons to change his address. Robbers drive him out of one shelter. His growing reputation costs him another. A community grows up around him and the hermit becomes its abbot. The tradition of Rila places his death in 946.',
        'Then there is the child who wants to come with him. Luke is John’s nephew. His father comes after him, attacks John and takes the boy away. In the monastery’s telling a snake bites Luke on the road. The storyteller hears Christ telling the father to let the children come to him. The boy has died.',
        'This is a terrible reading of the Gospel to give a father. I can see why the writer thinks the boy who chose the hermit’s company must be allowed his choice, even beyond death. I wish he had stopped to tell us what became of the man who went home without him. No one can deduce a reason for a child’s death from a story like this.'],
      ['The cup','Peter has seen the smoke. John has seen the tent. The last act in the passage is perfectly reciprocal. Each man can bow to the other. And now, in the anonymous Life, the king sends a cup full of gold and we get to see how different their needs are.',
        'The king must have money. The hermit has no use for it. He does have a use for a cup. In the Bulgarian account he explains that he will keep it in memory of Peter. Of all the possible endings to the story, I think I like this one best. Each time he drinks he will have the means of remembering someone whose great desire was to be in his company.'],
      ['A king who has to be easy to find','The fourteenth-century patriarch Euthymius has fruit arrive with the gold. With the gifts comes a letter. The hermit accepts the food and writes back. The English account now on the monastery’s site has a wonderful detail at this point. A man practically inaccessible on a mountain tells a king to make himself accessible.',
        'He names the people who have to be able to get at him. Among them are people without clothes or shelter. The gold that can buy nothing on John’s mountain could keep someone warm in a city. Peter’s subjects may need the use of it tonight. How much time can he afford to spend looking for a holy man?',
        'These letters tell us how a Christian writer centuries later understood the obligations of two very different callings. There is a reason for the way the king keeps his reply. It becomes a book he reads repeatedly, as if he had found someone who could go on talking to him in a storm.'],
      ['Who feeds a hermit?','There is a third voice in this conversation. A Testament in John’s name, dated 941, has him remember refusing the king. Towards the end, the brothers are told to keep their hands busy and the prayer to Jesus on their lips. They must also take care that people living alone have something to live on.',
        'The note prefixed to this text describes a succession of copies. Bistra Nikolova, a historian, thinks the note gives the game away. She finds details of life at the monastery centuries too late for the supposed medieval copyist. She argues that the Testament itself may be a nineteenth-century composition. That is how late the oldest surviving copies are.',
        'I would hesitate to say on its authority which words accompanied John’s work. But read as the way a community wants to hear its founder, the Testament asks something unexpectedly demanding. A monastery might have to support a kind of life it could never supervise. In return it could ask to be remembered in prayer.']
    ],
    response:'Think of someone whose time you value. Is there a way of receiving what they can freely give you, even if all you can see of them is the smoke?',
    evidence:[
      [l,'Section 2.3, pp. 422–424. For the fear of the men read the judgement of the historian on p. 424. He calls attention to the severity of the ruler.',p(18)],
      [n,'The Folk Life, pp. 410–411. The bread here is called a prosphora, a loaf of offering. For the textual background see pp. 412–413.',p(410)],
      [r,'The nine hunters and the half loaf. The narrator makes the comparison with the five thousand.',webText(hunters)],
      [l,'pp. 419–421. Leszka tentatively dates the Folk Life to the eleventh century. Other scholars place it in the twelfth. For the latter view see the Bulgarian anthology, p. 412.',p(15)],
      [r,'From the parents at Skrino through Luke’s burial. Compare the robbers, the move to a rock and the community, later in the narrative.',webText('The parents of blessed John')],
      [n,'p. 411, the tent and smoke, then the reason for keeping the cup. Look for чашата and спомен.',p(411)],
      [l,'p. 423, the short extract ends with their bow. The cup is in the very next paragraph.',p(19)],
      [n,'Euthymius, pp. 612–613. The fruit, the letter and the reply. For the date see Leszka, p. 420.',p(612)],
      [r,'From Peter’s departure to the use he makes of the written reply. The king is to be accessible. Compare the attention to injustice and to the poor.',webText(king)],
      ['rilaFall','A correction to the ending of the English Life. Tarnovo fell on 17 July 1393. For the transfer to Rila in 1469 see Institutional History C in the English Testament edition.',webText('На 17 юли 1393 г. пада Търново')],
      [i,'The prefatory note, sections 7–8 on the king and sections 15–17 on work and prayer. For the manuscript claim see note 1 on the introduction.'],
      ['rilaDuj','For the Bulgarian formulation find Ръчната работа. The date and signature come after the instructions.'],
      ['rilaO','The unqualified attribution appears in the paragraph beginning five years before his end.',webText('Five years before his end he wrote')],
      ['rilaNikolova','pp. 144–166, especially the English summary on p. 166. Her argument concerns the details and chronology of the copyist’s note as well as the main text.',p(23)]
    ],
    books:[f,b,w,m],deeper:[b,'Take the letters in the monastery’s retelling. Which of the king’s gifts is the hermit willing to receive this time?','rila-gold'],
    next:['tamar','An actual ruler stands at the other end of the question about money. Her biographer tries to work out what she can call her own.']
  }]
} satisfies Batch
