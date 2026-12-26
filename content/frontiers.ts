import {s,oca,webText,type Batch} from './batch.ts'

export default {
  sources:{
    ephO:s('Venerable Ephraim the Syrian',oca,'Lives of the Saints, 28 January. Includes the famine at Edessa.','https://www.oca.org/saints/lives/2026/01/28/100328-venerable-ephraim-the-syrian'),
    ephV:s('Saint Ephrem','Benedict XVI','General audience, 28 November 2007. Syriac Christianity, the deacon’s service and examples of his theology in verse.','https://www.vatican.va/content/benedict-xvi/en/audiences/2007/documents/hf_ben-xvi_aud_20071128.html'),
    ephMc:s('Ephrem the Syrian · Hymns','Ephrem the Syrian','Tr. and introduced by Kathleen E. McVey, preface by John Meyendorff. Paulist Press, 1989. xiii + 474 pp. Paperback ISBN 9780809130931. Indiana University Libraries record.','https://iucat.iu.edu/iub/7164','Borrow'),
    ephH:s('Hymns on the Nativity','Ephrem the Syrian','Tr. J. B. Morris (1–13) and A. Edward Johnston (14–19). Nicene and Post-Nicene Fathers, second series, vol. 13, 1898. Revised by Kevin Knight for New Advent.','https://www.newadvent.org/fathers/3703.htm'),
    ephB:s('Hymns on Paradise','Ephrem the Syrian','Tr. Sebastian Brock. St Vladimir’s Seminary Press, Popular Patristics 10. 240 pp. ISBN 9780881410761.','https://svspress.com/hymns-on-paradise-st-ephrem-the-syrian/','Purchase'),
    ninoH:s('Church History · Book I','Socrates Scholasticus','Tr. A. C. Zenos, Nicene and Post-Nicene Fathers, second series, vol. 2, 1890. Revised for New Advent by Kevin Knight.','https://www.newadvent.org/fathers/26011.htm'),
    ninoO:s('Saint Nino (Nina), Equal of the Apostles, Enlightener of Georgia',oca,'Lives of the Saints, 14 January.','https://www.oca.org/saints/lives/2026/01/14/100191-saint-nino-nina-equal-of-the-apostles-enlightener-of-georgia'),
    ninoN:s('Sainte Nino','Nominis, Catholic Church in France','Notice quoting the Roman Martyrology for 14 January, under Ninon. Also notes 15 December.','https://nominis.cef.fr/contenus/saint/260/Sainte-Nino.html','Free','French'),
    ninoAm:s('The Church History of Rufinus of Aquileia, Books 10 and 11','Rufinus of Aquileia','Tr. Philip R. Amidon. Oxford University Press, 1997, 132 pp. ISBN 9780195110319. Google Books record.','https://books.google.com/books/about/The_Church_History_of_Rufinus_of_Aquilei.html?id=b4-KmAEACAAJ','Borrow'),
    ninoLife:s('Lives and Legends of the Georgian Saints','David Marshall Lang','Routledge reissue of the 1956 collection. Hardback ISBN 9781032146720. Contents and description.','https://www.routledge.com/link/link/p/book/9781032146720','Purchase'),
    simeO:s('Saint Simeon Stylites, the Elder',oca,'Lives of the Saints, 1 September. Distinguish Simeon the Younger, commemorated in May.','https://www.oca.org/saints/lives/2026/09/01/102448-saint-simeon-stylites-the-elder'),
    simeB:s('The Lives of Simeon Stylites','Three early accounts','Tr. Robert Doran, foreword by Susan Ashbrook Harvey. Cistercian Publications, Cistercian Studies 112, 1992. 248 pp. ISBN 9780879075125.','https://litpress.org/Products/CS112/The-Lives-Of-Simeon-Stylites','Purchase'),
    simePrice:s('A History of the Monks of Syria','Theodoret of Cyrrhus','Tr. R. M. Price. Cistercian Publications, Cistercian Studies 88, 1985. 264 pp. ISBN 9780879079888.','https://litpress.org/Products/CS088/A-History-of-the-Monks-of-Syria','Purchase')
  },
  art:{
    ephrem:{file:'ephA.jpg',size:[1263,1600],title:'Saint Ephrem the Syrian',maker:'Giannis Diamantakis (Krisellin), acrylic on wood',date:'2000',collection:'Artist’s photograph via Wikimedia Commons · resized',licence:'CC BY-SA 4.0',licenceUrl:'https://creativecommons.org/licenses/by-sa/4.0/',url:'https://commons.wikimedia.org/wiki/File:%CE%86%CE%B3%CE%B9%CE%BF%CF%82_%CE%95%CF%86%CF%81%CE%B1%CE%AF%CE%BC_%CE%BF_%CE%A3%CF%8D%CF%81%CE%BF%CF%82_Saint_Ephrem_the_Syrian.jpg',checked:'2026-12-26',alt:'A contemporary Greek folk painting. Deep folds of brown cloth frame the upturned eyes of the poet.'},
    nino:{file:'ninoArt.jpg',size:[600,1109],title:'Saint Nino, Shiomgvime, Kartli',maker:'Georgian artist, tempera on wood according to the description',date:'seventeenth or eighteenth century',collection:'National Museum of Georgia via Wikimedia Commons',licence:'Public domain',url:'https://commons.wikimedia.org/wiki/File:St._Nino._Georgian_fresco%2C_17th-18th_centuries.jpg',checked:'2026-12-26',alt:'Nino in a brilliant red robe holds a slender cross upright in her right hand.'},
    simeon:{file:'simeA.jpg',size:[920,625],title:'Simeon Stylites, Menologion of Basil II',maker:'Attributed to Pantoleon',date:'around 1000',collection:'Vatican Library, Vat. gr. 1613 · via Wikimedia Commons',licence:'Public domain',url:'https://commons.wikimedia.org/wiki/File:Menologion_of_Basil_005.jpg',checked:'2026-12-26',alt:'People approach from either side. One person is bent low at the foot of the pillar with the saint high above.'}
  },
  books:{
    'nativity':{title:'Hymns on the Nativity',by:'Ephrem the Syrian',genre:'Own words',art:'ephrem',scope:'Nineteen hymns in the older online collection',
      note:'Begin with the hungry infant in Hymn 8, then go back to the shepherds’ gifts in 5. Read a whole hymn aloud, giving each shift of voice a little space. The older version moves swiftly through biblical stories and sometimes turns harshly against Jewish readers. Attend to how argument enters the praise.',
      editions:[['ephH','Free older English version. In Hymn 8 find the weight of the child carried by Mary.',webText('If she carried You')],['ephMc','For sustained reading take McVey’s selection from the Syriac. It also includes hymns against Julian and on virginity. Use the numbering in the edition in hand.']]},
    'paradise':{title:'Hymns on Paradise',by:'Ephrem the Syrian',genre:'Own words',scope:'Fifteen hymns · 240 pages',
      note:'For a reader who suspects that poetry can do serious work in theology. Have Genesis 2 and 3 open beside these hymns and keep track of the things found in a garden. Where does an ordinary created thing first become a way of speaking about God?',
      borrow:'For learning to read creation alongside Scripture in a Syriac voice. The Nativity hymns offer a shorter free beginning.',
      editions:[['ephB','Brock’s translation. Read the cycle in order, allowing one hymn to occupy a sitting.']]},
    'georgian':{title:'Lives and Legends of the Georgian Saints',by:'David Marshall Lang',genre:'Life',art:'nino',scope:'Ten chapters · a selection of Georgian narratives',
      note:'Take the opening chapter on Nino and the conversion of Georgia first. Set it beside the much shorter account in Socrates. Then choose a particular trade. In the sixth and seventh chapters a cobbler and a perfumer enter the story of the Georgian Church. Lang’s English collection is itself a product of the mid twentieth century.',
      borrow:'For a journey through the Caucasus, from the conversion story to the Passion of Queen Ketevan.',
      editions:[['ninoLife','Use the Routledge contents to choose the chapters. This is a collection, with different sources for the lives.']]},
    'rufinus':{title:'The Church History of Rufinus of Aquileia, Books 10 and 11',by:'Rufinus of Aquileia',genre:'Testimony',scope:'Two books of history · 132 pages',
      note:'Choose Amidon to get closer to the writer Socrates names at the end of the Iberian story. Read for what can be learnt of the people from whom news of a conversion reached a historian. The identity of the woman in later accounts requires further evidence.',
      editions:[['ninoAm','Oxford edition for library use. For an open first encounter with the story read Socrates I.20 on Nino’s page.']]},
    'stylite':{title:'The Lives of Simeon Stylites',by:'Three early accounts · translated by Robert Doran',genre:'Life',scope:'Three narratives · 248 pages',art:'simeon',
      note:'Choose the three accounts together if you can. Follow the people bringing disputes to Simeon across the different narratives. A reader preoccupied with his physical endurance could miss a whole society seeking a judgement it can trust.',
      editions:[['simeB','Doran’s collection. Use the free OCA narrative as a map of the episodes, without expecting identical details.']]},
    'syrian-monks':{title:'A History of the Monks of Syria',by:'Theodoret of Cyrrhus',genre:'Testimony',scope:'A regional history in portraits · 264 pages',
      note:'The bishop is fascinated by the variety of forms a life of prayer can take. Begin with the man on the pillar. Ask when the bishop is describing something he has seen, when he cites a witness, and when he turns to defending the whole enterprise. Includes distressing accounts of physical austerity.',
      editions:[['simePrice','Price’s translation of the Religious History. In the account of Symeon read §§10–12 on the chain and pillar, then §§25–26 about petitioners.']]}
  },
  extras:{
    edessa:{person:'ephrem',title:'Someone the donors can trust',note:'Palladius gets almost to the last word of this short chapter before he mentions anything the poet wrote.',
      reading:{source:'laus',span:'The Lausiac History · XL, §§1–4',minutes:3,anchor:'C40',cue:'Read the whole chapter headed Ephraim. Stop before Holy Women. Where does shelter for the sick come from?'}}
  },
  people:[
    {id:'ephrem',name:'Ephrem the Syrian',aliases:['Ephraim','Ephraem Syrus','Ephrem of Nisibis','Ephrem of Edessa','Mar Aprem','Ephrem Syrus'],dates:'c. 306–373',century:4,region:'Middle East',place:'Nisibis and Edessa, Mesopotamia',setting:'Early',states:['Deacon','Poet','Teacher','Displaced'],themes:['Creation','Hunger','Prayer','Gratitude','Incarnation','Worship','Mercy','Hospitality','Displacement'],art:'ephrem',extended:true,
      recognition:[['Catholic','mci','Byzantine Ruthenian calendar · 28 January. Its year 378 differs from the 373 followed here.'],['Eastern Orthodox','ephO','OCA · 28 January']],
      discovery:'An entry into Syriac Christian thought by way of a mother’s arms and a deacon’s arrangements for feeding a city.',
      title:'The weight of a child',
      scene:'Ephrem asks what it was like for Mary to carry her son. Even a look from the child can lighten the burden. Then she gives him something to eat. Here the poet’s explanation is disarmingly simple.',
      question:'What does it mean for the one who feeds every creature to feel hunger?',
      reading:{source:'ephH',span:'Hymn 8 · five short paragraphs',minutes:2,anchor:webText('Mary gained in You'),cue:'Start with the honours of married women. Read through the child coming naked from the womb. Stop before the daughters of the Hebrews. Listen for what goes in and what comes out.'},
      sections:[
        ['A language of its own','Nisibis was a border city. Ephrem grew up there alongside the teaching of its bishop James. When the city passed to Persian rule in 363, the poet left for Edessa. He worked as a deacon, a preacher and a teacher. Whether the familiar image of him as a monk gives quite the right account of his way of life is less certain.',
          'His language was Syriac. Read in the old English translation, the insistence on going in and coming out can sound almost clumsy. Try saying the words. The repeated movement carries a congregation back through a single human body. In the middle of a hymn on the birth of Christ, it is impossible to speak of God’s coming into the world without speaking of Mary.'],
        ['Two true statements','A shepherd enters and a lamb comes out. A voice like thunder falls silent. With each pair the poet brings two statements about Jesus close enough to make their conjunction startling. A reader could misunderstand this as a succession of disguises. The child has to be fed for the same reason other children do. He is hungry.',
          'If the giver of life can receive his food from a woman, dependence belongs among the things the Son of God has made his own. How far does that change our instinct to measure dignity by the ability to do without help?'],
        ['A space between columns','Palladius, writing in the next century, tells how famine brought the deacon out of retirement. The wealthy have an objection to giving. They can find nobody honest to administer the money. Ephrem asks them for an opinion of his own character. On the strength of the reply he makes himself responsible for the work. Partitions go up in the porticoes. There are beds to make and people to bury.',
          'Palladius has him return to his cell and die soon afterwards. Benedict XVI recounts a tradition that he contracted disease while nursing others. The hymn can help us read the story of the beds. It cannot tell us which words were in Ephrem’s mind as he made them.']
      ],
      response:'When sitting down to eat, consider how many people have made the food available. Would the thought that God once needed to be fed find a place in your grace?',
      evidence:[['ephH','Hymns 5 and 8'],['ephV','On Nisibis, the move to Edessa, his death, poetry and the place of Mary'],['laus','XL, the whole famine story','C40'],['ephO','The closing account of relief for the hungry']],
      books:['nativity','paradise','lausiac-history'],deeper:['nativity','Read the shepherds bringing milk to a child in Hymn 5. See how often those who arrive with gifts are surprised by what they receive.'],next:['olga','In an Alaskan household the memory of food offered is also a memory of the hands that prepared it.']},
    {id:'nino',name:'Nino of Georgia',aliases:['Nina of Georgia','Ninon','Nino of Cappadocia','Nino of Bodbe','Nino the Enlightener','Saint Chrétienne','წმინდა ნინო'],dates:'4th century',century:4,region:'Caucasus',place:'Mtskheta and Bodbe, Georgia',setting:'Early',states:['Missionary','Teacher'],themes:['Prayer','Healing','Freedom','Captivity','Conversion','Intercession','Dreams'],art:'nino',
      recognition:[['Catholic','ninoN','Roman Martyrology · 14 January under Ninon'],['Eastern Orthodox','ninoO','OCA · 14 January, Equal of the Apostles']],
      discovery:'Two accounts of the conversion of Iberia preserve very different memories of how a woman came to be there.',
      title:'The queen is carried to her',
      scene:'A nurse has taken a sick child from one woman to the next. She comes at last to a Christian captive, who lays the child on her rough bedding. Soon the queen herself will be brought to the same place.',
      question:'Whose God can a king call upon when he is alone?',
      reading:{source:'ninoH',span:'chapter 20 in full',minutes:8,anchor:webText('In what Manner the Iberians were converted'),cue:'Read the chapter on the Iberians, through the reference to Constantine. These are the people of ancient Iberia in the Caucasus, in present-day Georgia. Look for the source of the story near the end.'},
      sections:[
        ['The name the reader supplies','The church historian Socrates is writing in the fifth century about events set in the fourth. He names Rufinus, who in turn named a man of the country, Bacurius. He never gives the captive a name. His language about the people to whom she was taken bears the prejudices of a Roman observer.',
          'The woman remembered as Nino in Georgia has a much fuller story in the Church’s tradition. In the OCA Life she travels with a commission received in a vision, carrying a cross of vine branches bound with her hair. At Mtskheta her first disciples include a gardener and his wife. Her burial place is Bodbe. The journey of a missionary and the taking of a captive are different beginnings. We cannot recover her itinerary by joining them up.'],
        ['The gift sent back','In Socrates the woman attributes the recoveries of child and queen to Christ. Healing gives her no claim to the king’s reward. She would like him to know the giver. The change comes when he can no longer see his way on a hunt and calls on the God of his prisoner.',
          'That description of God still carries the mark of an injustice. The king’s power to hold a woman captive gives him no advantage in approaching the one she worships. What would it mean for him to be taught by her? The historian carries the story on into a building project and a request for clergy. A people’s long history of conversion is compressed into a few encounters.']
      ],
      response:'Read the last lines about Bacurius once more. How many people had a part in bringing this story to you?',
      evidence:[['ninoH','I.20, the captive, the building and the chain of report'],['ninoO','Vision, cross, gardener’s family, hunt and Bodbe'],['ninoN','The Roman commemoration of the captive']],
      books:['georgian','rufinus'],deeper:['georgian','Read the opening Georgian narrative alongside the chapter you have just read. Give special attention to the people who welcome Nino.'],next:['bakhita','Here we can hear something of an enslaved woman’s own account of recovering the freedom to determine where she will live.']},
    {id:'simeon-stylite',name:'Simeon Stylites the Elder',aliases:['Symeon Stylites the Elder','Simeon the Pillar Saint','Simeon the Stylite','Symeon of Syria'],dates:'died 459',century:5,region:'Middle East',place:'Northern Syria, near Antioch',setting:'Early',states:['Hermit','Monastic'],themes:['Discernment','Silence','Prayer','Obedience','Solitude','Asceticism','Intercession'],art:'simeon',
      recognition:[['Catholic','mci','Byzantine Ruthenian calendar · 1 September with his mother'],['Eastern Orthodox','simeO','OCA · 1 September']],
      title:'An instruction to come down',
      scene:'Men carrying a message from the desert have a second set of instructions. What they do next will depend on how the monk on the pillar answers them.',
      question:'Could the freedom to leave a place be the best reason for staying there?',
      reading:{source:'simeO',span:'From the arrival of the crowds through the elders’ test',minutes:2,anchor:webText('A whole crowd of people'),cue:'Start when the crowd comes for healing. Read four paragraphs, including the visit of the patriarch. Stop when the messengers ask God to help Simeon.'},
      sections:[
        ['A piece of iron','The young shepherd of the Life hears the blessings Jesus pronounces in the Gospel and asks an elder what they mean. Years of radical experiments in solitude follow. Theodoret, a bishop writing while Simeon was alive, describes him fastening himself to a rock by a chain. A visitor, Meletius, argues that the will can do the work of the iron. A smith is summoned to cut it.',
          'The later church reading draws out a similar question about the pillar. A stylite is someone who lives on a column. If this unprecedented discipline has become indispensable to Simeon’s sense of himself, the elders have reason to fear for him. Their proposed use of force is troubling even if the story never has to enact it.'],
        ['Within earshot','A distance from the people trying to touch him gives the ascetic room for prayer. It still allows him to hear an artisan or a beggar and to settle disputes. Theodoret defends the spectacle by comparing it with the startling acts of biblical prophets. People turn up to look. They go home having heard a word about God.',
          'The OCA Life places his mother outside the wall, refused a meeting with her son. Her loss deserves as much attention as the crowds’ gain. No reader is asked to reproduce the physical dangers of these stories or to give anyone coercive power over a vocation.']
      ],
      response:'What is the difference between being free to reconsider a practice and being forced to abandon it? Leave the question with the two visits.',
      evidence:[['simeO','Beatitudes, messengers, Communion and Martha'],['simePrice','Symeon, §§10, 12, 25–26, in Price’s translation. Chain, prophetic signs and the time given to petitioners.']],
      books:['stylite','syrian-monks'],deeper:['stylite','Read the three accounts asking who could still get close enough to be heard.'],next:['porphyrios','A monk leaves a mountain because he is ill. In a hospital people will be able to come very close indeed.']}
  ]
} satisfies Batch
