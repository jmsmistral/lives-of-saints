import {s,oca,webText,sequence,type Batch} from './batch.ts'

const tc='Theodosius of the Caves'
const ic='Isaac of the Caves'
const pat='The Paterik of the Kievan Caves Monastery'
const title='The Russian Primary Chronicle'
const chronicler='Monastic chronicler of Rus’'
const life='The Life of Our Venerable Father Feodosij'
const cave='Kyiv, Rus’'
const text='The tale of Isaac'
const caveBook='isaac-tale'
const care='A violent story of spiritual deception and prolonged illness. The care described is historical and at points deeply troubling. It must never serve as a pattern of treatment.'
const pages='In the scan add ten to a printed page number.'
export default {
  sources:{
    isaO:s('Venerable Isaac the Recluse of the Kiev Near Caves',oca,'Life for 14 February. Notes a different version in the Paterikon and the placement in the Chronicle.','https://www.oca.org/saints/lives/2026/02/14/100520-venerable-isaac-the-recluse-of-the-kiev-near-caves'),
    isaK:s('Rev. Isaac The-Fool-For Christ','Kyiv Caves Lavra','English Life. On spiritual deception, the shift in the care of Isaac and two men of the same name in the kitchen. The monastery gives 27 February on its English page.','https://lavra.ua/en/svyatie/isaac-the-fool-for-christ/'),
    theoK:s('Venerable Theodosius, Abbot of the Kiev Far Caves Monastery',oca,'Life for 3 May. The page uses the traditional English spelling Kiev and calls him the founder of communal monasticism in the Russian lands.','https://www.oca.org/saints/lives/2026/05/03/101280-venerable-theodosius-abbot-of-the-kiev-far-caves-monastery-and-f'),
    rusChron:s(title+' · Laurentian Text',chronicler,'Tr. and ed. Samuel Hazzard Cross and Olgerd P. Sherbowitz-Wetzor. Mediaeval Academy of America, 1953. University of Warwick scan. '+pages+' About 15 MB.','https://warwick.ac.uk/fac/arts/history/students/modules/hi3t4/topics/sourcesi/mythsandfolktales/the_russian_primary_chronicle.pdf'),
    cavesHarvard:s(pat,'Monks of the Caves','Tr. Muriel Heppell. Harvard Library of Early Ukrainian Literature. Paperback, 1989, 316 pp. ISBN 9780916458270. Use this record to request the volume at a library.','https://www.hup.harvard.edu/books/9780916458270','Uncertain'),
    cavesPaterik:s(pat,'Monks of the Caves','Tr. Muriel Heppell. Harvard Ukrainian Research Institute, 1989. Complete translation of the collection. Ukraïnica catalogue.','https://ukrainica.huri.harvard.edu/materials/the-paterik-of-the-kievan-caves-monastery','Uncertain'),
    hollingsworth:s('The Hagiography of Kievan Rus’','Paul Hollingsworth, ed. and tr.','Harvard Library of Early Ukrainian Literature, English Translations 2, 1992, 267 pp. ISBN 9780916458379. Google Books bibliographical entry.','https://books.google.com/books/about/The_Hagiography_of_Kievan_Rus%CA%B9.html?id=tbJwNAEACAAJ','Uncertain'),
    nPrologue:s('Life of St Theodosius of the Caves','Nestor','Katholikon, after Abramovich, 1911. Opens at the prologue.','https://katholikon.org/nestor-the-chronicler/life-of-st-theodosius-of-the-caves/pr','Free','Church Slavonic'),
    cavesStudy:s('Saints in the Slavic Christian World','Emil Hilton Saggau, Wawrzyniec Kowalski and Mihai Dragnea, eds.','Peter Lang, 2025. Open PDF via DiVA. ISBN 9781636677828, DOI 10.3726/b21476. Chapters 7 and 8, especially pp. 147–148 on the Paterik and 168–170 on the authorship and witnesses of the Life.','https://www.diva-portal.org/smash/get/diva2:2025658/FULLTEXT01.pdf')
  },
  art:{
    lavra:{file:'isaArt.jpg',size:[1277,1600],title:'A crowd at a monastery entrance in Kyiv',maker:'Photographer unrecorded here',date:'c. 1918',collection:'Library of Congress · 3c02697 · identified on Wikimedia Commons as the Caves Monastery',licence:'Public domain in the US',url:'https://commons.wikimedia.org/wiki/File:Pechersk_Lavra_1918_LOC_3c02697u.jpg',checked:'2026-12-26',alt:'Groups of people stand at a gate between two tall trees, the buildings of the monastery behind them.'},
    foundersKyiv:{file:'kyivBoth.jpg',size:[842,1024],title:'Theodosius and Anthony of the Caves',maker:'Unidentified icon painter',date:'17th or 18th century',collection:'Kyiv Caves Lavra · via Wikimedia Commons',licence:'Public domain',url:'https://commons.wikimedia.org/wiki/File:Sviati_Feodosiy_ta_Antoniy_Pecherski.jpg',checked:'2026-12-26',alt:'Above a church with many domes, two monks stand on either side of the Mother of God and the child Jesus.'}
  },
  books:{
    [caveBook]:{title:text,by:chronicler,genre:'Life',art:'lavra',scope:'The complete episode in the entry for 1074 · four pages of a much longer chronicle',
      note:'Follow the movement of food through this story. An arm comes through a window. Later a man is asked to reach out his own hand. Later still he works among the cooks. '+care,
      editions:[['rusChron','Use printed pp. 161–164, from the introduction of another monk to the Amen before 1075. Read the editors’ introduction, pp. 6–9, on the attribution to Nestor.','page=171'],['eoTexts','For larger type, see section 22.3, Father Isaac and the Devils, pp. 600–604. The ellipsis on p. 602 cuts the flight of Anthony and the move to Theodosius’s cell.','page=620']]},
    'caves':{title:pat,by:'Monks of the Caves',genre:'Life',scope:'A thirteenth-century compilation with earlier material',
      note:'A paterik is a collection of stories of the fathers. Enter this one through the Life of Theodosius. Then look for names you recognise in other lives. The same monastery looks quite different from another cell.',
      editions:[['cavesHarvard','Choose Heppell for the full collection with its introduction and map. Ask for the volume under Kievan.'],['cavesPaterik','The Harvard Ukrainian Research Institute’s entry in Ukraïnica.'],['cavesStudy','Susana Torres Prieto on the formation of the collection. Printed pp. 147–148, with note 428.','page=157']]},
    'theodosius-life':{title:life,by:'Nestor',genre:'Life',scope:'A sustained Life · two English translations in collections',art:'foundersKyiv',
      note:'A man writes about a teacher he knows through the memories of others. Keep track of the informants Nestor names. Towards the end he has something to say about his own place in the monastery.',
      editions:[['hollingsworth','My first choice for the Life alongside other early narratives from Rus’. Look for Feodosij, pp. 33–95, as identified by Syroyid.'],['cavesPaterik','Heppell, pp. 24–88 in the Paterik version. Prefer this for the community itself.'],['cavesStudy','Dariya Syroyid, The Life of Saint Theodosius of the Cave and the Genre Tradition, from p. 159. Extracts in English. See p. 173 for both translations.','page=169'],['nPrologue','The opening in Church Slavonic, with links onwards.']]}
  },
  guides:{
    [caveBook]:[
      ...sequence('rusChron','The man behind the wall',[
        ['At the little window','1074 · p. 161',4,'File page 171. Begin at the first new paragraph about Isaac, the merchant. Read through the evening in the cave. Stop just before dawn, three lines from the foot of the page. '+care,'The first person whose arm crosses the threshold is bringing something. What do the next visitors ask for?','page=171'],
        ['Whose cell?','pp. 161–162',4,'Begin at dawn, three lines from the bottom of 161. Read through the discovery, the political interruption and the meal, stopping before the sentence about renewed abstinence.','Theodosius wants Isaac to act freely. Set beside it the sentence about getting him to church. What would you want to ask the brothers?','page=171']
      ]),
      ...sequence('rusChron','In company',[
        ['The two Isaacs','pp. 162–163',4,'Begin at the last paragraph of 162. Continue through the incident of the stove on 163. Stop at the claim to have seen some of these things.','A reputation follows the incident with the crow. How does Isaac try to shake it off? What might it be like to share a kitchen with him?','page=172'],
        ['The claim on him','pp. 163–164',4,'Begin in the lower half of 163, with the comparison to flies. Read to the final Amen on 164. Stop at the date 6583 (1075).','Two claims are made on the man who bowed in error. Whose prayers does he count on now? Who may count on his?','page=173']
      ])
    ]
  },
  extras:{
    'false-light':{person:'isaac',title:'Two radiant visitors',note:'There is plenty of light, but the visitors ask for immediate compliance. Why might the most apparently devout response be unsafe?',
      reading:{source:'rusChron',span:'Under 1074 · p. 161',anchor:'page=171',minutes:2,cue:'On file page 171 read the paragraph beginning at evening, when Isaac has been singing psalms. Stop before the next day at dawn. The paragraph includes violence.'}},
    'wine':{person:'theodosius',title:'Three wagons from a household',note:'From within the Life, provision arrives in answer to trust. Read the name of the household and the job of the woman who sent the wine. Has learning of her part changed the meaning of providence?',
      reading:{source:'cavesStudy',work:'theodosius-life',span:'Chapter 8 · printed pp. 168–169',minutes:4,anchor:'page=178',cue:'Start near the foot of 168 at the paragraph on everyday miracles, with the wine for the Liturgy. Turn to 169 and read both quotations and the paragraph between them. Stop at Nestor as an Author.'}}
  },
  people:[
    {id:'isaac',name:ic,aliases:['Isaac the Recluse','Isaac of the Kiev Near Caves','Isaac the Fool for Christ','Isaakii','Isakii','Isaac of Kyiv','Chern','Ісакій Печерський'],dates:'11th century · died 1090 (according to the Lives)',century:11,region:'Eastern Europe',place:cave,setting:'Eastern Orthodox',states:['Merchant','Monk','Hermit','Cook','Fool for Christ'],themes:['Illness','Care','Manual labour','Discernment','Visions','Spiritual warfare','Humility','Holy folly'],art:'lavra',extended:true,
      recognition:[['Eastern Orthodox','isaO','Orthodox Church in America · 14 February']],
      discovery:'A recluse who got a vision disastrously wrong went to work in a kitchen. The story preserves the names of two of the men who nursed him.',
      title:'An arm through the window',
      scene:'At the Caves Monastery in Kyiv a man has been accustomed to passing food in through a little window. One morning he speaks a blessing as usual. Isaac makes no reply. The entrance to his cell has been walled up.',
      question:'What can reach the man inside, once his own judgement has failed him?',
      reading:{source:'rusChron',span:'Under 1074 · pp. 161–163',minutes:5,anchor:'page=171',cue:'Start at dawn in the last three lines of file page 171. Read all of printed p. 162, then to the arrival of the other cooks on p. 163. The passage includes an explicit account of bodily care.'},
      sections:[
        ['Two quite different mornings','Isaac, once a prosperous merchant in Toropets, had given away his fortune. For years, says the chronicler, he lived in the dark with a little food brought by Anthony. One night two radiant figures announced that Christ was coming. Isaac bowed. The chronicler identifies his visitors as demons who mocked him, made him dance and beat him.',
          'The next morning the brothers must dig to get in. Anthony starts nursing him. A political quarrel forces Anthony to flee and the abbot Theodosius takes Isaac into his own cell. For two years, the text says, this man who had chosen to sleep sitting up could neither sit nor turn over unaided. The narrative lingers over washing him. It claims as a wonder that he lived without food or water. That claim belongs to the story, with no independent means here of testing it.'],
        ['A frightening freedom','The same men who carry him to church by force hold back from putting bread into his hand so that he will learn to take it for himself. The chronicler sees a recovery of freedom at the table. We may also see the appalling risks of such authority over a sick man. No one should infer permission to compel worship or withhold food or assistance.',
          'Later, under a new abbot, Isaac decides to fight his enemy among people. He gets to the kitchen before his fellow cooks and lays in water and fuel. He will go back to the cave. He will play tricks to escape admiration. This is one form of what the later Life calls foolishness for Christ. Some people hit him. Their blows do not become good because he is willing to endure them.'],
        ['Who owns a mistake?','The final assault on Isaac’s hope is an argument. Since he has already worshipped a counterfeit Christ, the demons say, he belongs to them. Isaac answers by naming the real Christ and the prayers of Theodosius, by then dead. This time he makes the sign of the cross. The text understands the struggle as real spiritual warfare. It gives us no means of explaining another person’s illness.',
          'The chronicler says he witnessed some of the things told of Isaac. He never puts himself in the cell that first night. Much depends on a distinction which the story takes for granted. Even an act of worship given in error cannot confer on another the right to possess a person.']
      ],
      response:'Read the first sentence about the kitchen again. It might be enough, for one sitting, to notice who now makes the fire ready for whom.',
      evidence:[['rusChron','The continuous episode, pp. 161–164. The point at which the narrator claims personal knowledge is on p. 163. See pp. 6–9 on authorship.','page=171'],['isaK','The Lavra’s account names spiritual delusion, prelest, at the outset. It commemorates him on 27 February in its listing.'],['isaO','Name, death year, relics and traditional attribution to Nestor. The entry under 1074 gathers stories of many monks. It does not fix the date of Isaac’s death.']],
      books:[caveBook,'caves','theodosius-life','holy-fools'],deeper:[caveBook,'Begin with the merchant in Toropets and take the four short sittings through to the prayers for those outside the monastery.'],next:['symeon','Another man sees light in a room. Could either of these accounts be judged on the brightness of the light alone?']},
    {id:'theodosius',name:tc,aliases:['Theodosius of Kyiv','Theodosius of Kiev','Theodosius of Pechersk','Feodosij','Feodosii','Feodosy','Феодосій Печерський'],dates:'Died 1074',century:11,region:'Eastern Europe',place:cave,setting:'Eastern Orthodox',states:['Abbot','Priest','Monk','Carer'],themes:['Manual labour','Humility','Hospitality','Justice','Providence','Care','Liturgy'],art:'foundersKyiv',extended:true,
      recognition:[['Eastern Orthodox','theoK','Orthodox Church in America · 3 May. Its entry dates his glorification to 1108.']],
      discovery:'The medieval abbot who taught a community how to share its work was once taken to task by a driver who doubted that monks did any.',
      title:'At the reins',
      scene:'On the way back from a visit to Prince Izyaslav the driver tells a poorly dressed monk how easy monks have it. He would like to ride for a change. Theodosius takes the reins.',
      question:'At what point does an act of service become an embarrassment to the man who asked for it?',
      reading:{source:'theoK',span:'The journey and the courtyard · two paragraphs',minutes:3,anchor:webText('Once, Saint Theodosius was returning'),cue:'Start with the journey back from the prince. Read through the food supply, the judges and the courtyard. Stop with the burial in the cave, before the paragraph on relics.'},
      sections:[
        ['A seat and a meal','The people bowing beside the road have recognised the man driving the horses. Now the driver is afraid. How much power does his passenger have? The next paragraph gives some idea. Even a judge might reopen a case at the abbot’s request.',
          'Theodosius gives the man a meal. The story of the journey might have made a very good joke at a servant’s expense. The meal changes the ending. Can there be any real sharing of a table if one person is still afraid of what the other might do to him?'],
        ['A life held in common','After his father’s death Theodosius and his mother were at odds over the life he wanted. He left secretly to become a monk at Kyiv. When she found him years later he urged her to enter a convent herself. The devotional Life is much more interested in the fulfilment of her son’s calling than in what she had hoped would happen.',
          'Work at the Caves meant grinding grain and carrying water. As abbot he helped shape a common life under a rule from Stoudios in Constantinople. The Chronicle and Nestor’s Life disagree about how the rule reached Kyiv. Both accounts think it worth telling how a community of men drawn to solitude learnt to live together.'],
        ['Who sent the wine?','The short Life celebrates a refusal to keep large reserves and says that the brothers went short. For the cost of such confidence I would like to hear the monk in charge of the stores. In another story Theodosius gives away even the wine needed to celebrate the Liturgy. By evening three wagons arrive with more. The person who sent it was a woman responsible for a prince’s household.',
          'Dariya Syroyid calls attention to the way Nestor records the people from whom he learnt these things. Read the end of his Life in her article. Nestor’s own superior was Stephen, who succeeded Theodosius. Asking questions and committing the answers to writing could itself be an act of discipleship. And in a story about God providing, somebody still had to see that the wagons went out.']
      ],
      response:'Think of a gathering where everybody was fed. Who estimated the quantities? Who made good a shortfall? If you can ask one of them, listen to the part of the story you did not see.',
      evidence:[['theoK','Family conflict, service, carriage, patronage, lack of stores and death.'],['cavesStudy','Syroyid, pp. 168–170. The quoted Life names Stephen as the man who received Nestor. See p. 173 for the editions.','page=178'],['rusChron','Editors’ comparison, pp. 8–9, on the rule and on the writers’ different accounts of joining. Compare pp. 161–162 on nursing Isaac.','page=18']],
      books:['theodosius-life','caves',caveBook],deeper:['theodosius-life','Read the story about the wine and the writer’s account of his own beginnings. Then try Hollingsworth for the whole Life.','wine'],next:['zita','In Lucca it is a servant, responsible for the interests of another household, who must decide what she may give away.']}
  ]
} satisfies Batch
