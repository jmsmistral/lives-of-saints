import {s,oca,webText,type Batch} from './batch.ts'
const book='The Life and Miracles of Blessed Xenia of St. Petersburg'
const ru='Святая блаженная Ксения Петербургская'
const mark='Anna Markova, compiler'
const saints='Holy Trinity Monastery'
const entry='Ksenia Peterburgskaia'
const by='S. L. Firsov and S. E. Bolshakova'
export default {
  sources:{
    xeniaO:s('Blessed Xenia of St Petersburg',oca,'24 January. A devotional Life in eleven paragraphs with readings from St Paul in the third.','https://www.oca.org/saints/lives/2026/01/24/100297-blessed-xenia-of-st-petersburg'),
    xeniaSongs:s('Blessed Xenia of St Petersburg · the hymns',oca,'24 January. Troparion in Tone 5 and kontakion in Tone 4.','https://www.oca.org/saints/troparia/2026/01/24/100297-blessed-xenia-of-st-petersburg'),
    xeniaMos:s('The commemoration of the glorification of Blessed Xenia','Russian Orthodox Church, Moscow Patriarchate','Report from St Petersburg, 6 June 2026. The civil date of the celebration.','https://eparchia.patriarchia.ru/article/121525','Free','Russian'),
    xeniaCor:s('1 Corinthians 1','New American Bible, Revised Edition','USCCB. Read the end of Paul’s argument as well as the opening paradox, 1.18–31.','https://bible.usccb.org/bible/1corinthians/1'),
    xeniaHT:s(book,saints,'Jordanville, NY, 1997. English, 79 pp. ISBN 9780884650003. The publisher’s description and order page.','https://holytrinitypublications.com/product/the-life-and-miracles-of-blessed-xenia-of-st-petersburg/','Purchase'),
    xeniaM:s(ru,mark,'Azbyka Very. Russian text of the collection. Includes the Life, accounts of help attributed to her, material on the chapel, and prayers. I have not established which printing was used.','https://azbyka.ru/otechnik/Zhitija_svjatykh/svjataja-blazhennaja-ksenija-peterburgskaja/','Free','Russian'),
    xeniaPrint:s(ru,mark,'Blagovest, 2024, 208 pp. See the contents at Sretenie. The Life begins on p. 5 and the section on glorification on p. 27. Availability varies.','https://sretenie.ru/catalog-books/blazhennye/svyataya_blazhennaya_kseniya_peterburgskaya/','Uncertain','Russian'),
    xeniaF:s(entry,by,'Pravoslavnaia entsiklopediia, vol. 39, pp. 187–193. Online 18 February 2020. Historical entry by Firsov, iconography by Bolshakova.','https://www.pravenc.ru/text/2462129.html','Free','Russian')
  },
  books:{
    'xenia-life':{title:book,by:saints,genre:'Life',scope:'English Life and testimonies · an introduction to her veneration',
      note:'Begin here for a short book in English. Its two sorts of narrative matter. Someone describing help after the desertion of a spouse can bring us close to a reader of Xenia’s story without taking us any closer to the circumstances of Andrew’s death.',
      editions:[['xeniaHT','An English edition to look for by ISBN. The monastery takes corporate authorship.'],['xeniaO','For an immediate start, a distinct short Life in English.']]},
    'xenia-markova':{title:ru,by:mark,genre:'Testimony',scope:'The Russian collection · Blessed Xenia of Petersburg',art:'xenCh',
      note:'Alongside a popular narrative of the widow’s life, a great many accounts of intercession. The headings alone form a history of ordinary anxieties. Before reading a story of healing, look at the place given to finding a job and to the schooling of children.',
      editions:[['xeniaM','Begin with the preface. Proceed to the Life and then read across the two sections on glorification.','0_1'],['xeniaPrint','A paper edition for comparison.']]},
    'xenia-history':{title:entry,by,genre:'Commentary',scope:'Historical and visual study in the Orthodox Encyclopaedia',
      note:'A way of going behind the uniformity of later accounts. Firsov considers the 1797 petition of Dumashev and the two Petersburg newspaper pieces of 1847. The second essay traces how the icon painters came to recognise her.',
      editions:[['xeniaF','Russian. Begin immediately under the heading with the two uncertain dates.'],['xeniaF','Iconography. Look for the brick in the account of the 2008 image.','part_2']]}
  },
  art:{
    xenCh:{file:'xenCh.jpg',size:[1200,1600],title:'A window in the chapel of Blessed Xenia',maker:'GAlexandrova',date:'19 January 2018',collection:'Smolensk cemetery, St Petersburg · Wikimedia Commons',licence:'CC BY-SA 4.0 · resized',licenceUrl:'https://creativecommons.org/licenses/by-sa/4.0/',url:'https://commons.wikimedia.org/wiki/File:2360._St._Petersburg._Chapel_of_Xenia_the_Blessed.jpg',checked:'2026-12-26',alt:'Three golden lights behind black iron crosses and circles. Beneath the columns of the chapel a cross is set into a blue square.'}
  },
  extras:{
    'xenia-name':{person:'xenia',title:'By the name of the dead',note:'The biographer gives a spiritual interpretation almost immediately. Try to hear what Xenia says before the explanation comes. What can a relative, faced with the loss of two people in a sense, have understood?',
      reading:{source:'xeniaO',minutes:3,span:'The Life · paragraphs 2–5',anchor:webText('Xenia Grigorievna Petrova'),cue:'Begin with the marriage and read through the account of her husband’s uniform and the possible meeting with Theodore. Notice how the writer’s degree of certainty changes.'}},
    'xenia-hymn':{person:'xenia',title:'Foolishness and a stranger',note:'What does the hymn hear as deliberate? The word pretended can be uncomfortable here. Turn to the foolishness in Paul. What is the object of ridicule there?',
      reading:{source:'xeniaSongs',minutes:3,span:'24 January · both hymns',cue:'Read the two very short hymns, paying particular attention to the different verbs in the first lines.',second:{source:'xeniaCor',anchor:'54001018'+webText('The message of the cross is foolishness'),span:'1 Corinthians 1.18–31',cue:'Begin with the message of the cross. Read through the final line of the chapter on boasting.'}}},
    'xenia-bricks':{person:'xenia',title:'A mason stays behind',note:'For a reader without Russian, here is the course of this late retelling. The bricks are already stacked on the scaffolding when work begins. This happens several mornings running. A mason hides to find out who has done it. The workers ask their helper when she sleeps. They use her husband’s name.',
      reading:{source:'xeniaM',minutes:5,span:'Житие · moral influence and the building of the church',anchor:'0_6',cue:'Russian. Within this section begin with В 1796 году and end with the reply about sleep in the earth. Take care with the year. The history of the church in Appendix 1 of this very book puts the building in 1786–90.'}}
  },
  people:[
    {id:'xenia',name:'Xenia of St Petersburg',aliases:['Ksenia Grigorievna Petrova','Ksenia of Petersburg','Ксения Петербургская','Xenia of Saint Petersburg','Andrew Feodorovich'],dates:'18th century · exact dates unknown',century:18,place:'St Petersburg, Russia',setting:'Eastern Orthodox',region:'Eastern Europe',states:['Widow','Laywoman','Fool for Christ'],themes:['Bereavement','Prayer','Poverty','Intercession','Work','Judgement','The cross','Possessions','Holy folly'],art:'xenCh',extended:true,
      recognition:[['Eastern Orthodox','xeniaO','Orthodox Church in America · 24 January'],['Eastern Orthodox','xeniaF','Russian Church Abroad in 1978 and the Local Council of the Russian Orthodox Church in 1988'],['Eastern Orthodox','xeniaMos','St Petersburg · feast of her glorification']],
      title:'What she carried by night',
      scene:'A woman known to the poor of Petersburg as a beggar goes to the Smolensk cemetery after dark. The English Life gives her two sentences on the building site. She carries bricks. She wants to go unseen.',
      question:'How does a city come to depend on someone it has treated as a fool?',
      reading:{source:'xeniaO',span:'The Life · from her return to the city to the grave',anchor:webText('Saint Xenia eventually returned'),minutes:3,cue:'Begin with Xenia’s return to the poor district of Petersburg. Read through the work by night, the children and the visitors to her grave. Stop at the building of the chapel, one paragraph short of the end.'},
      sections:[
        ['Who died?','Her husband Andrew died suddenly. In the Church’s account she grieved especially that he had died without confession or communion. Xenia, remembered as about twenty-six at the time, began to wear his clothes. She asked to be called by his name. It was Xenia, she maintained, who had died.',
          'When she gave away the house, relatives appealed to the authorities. The officials in the story uphold her freedom to give. The story leaves me wanting to know more about the relatives. It is quite possible to love a person in terrible grief and be afraid of what she is doing. Neither this Life nor the praise of her apparent folly in the hymns tells us how to assess a bereaved person’s need for care.'],
        ['Who asks for a blessing?','Years of her life are missing. The account of a journey to seek instruction is tentative. Back in the city she accepted small coins and passed them on to people in need. Her visits were sought in shops. Mothers wanted her to pray over their babies. Someone who depended on the gifts of strangers had become a person from whom a favour could be asked.',
          'The Life calls this way of being poor foolishness for Christ’s sake. In the passage of Paul it cites, the thing the world finds absurd is a crucified deliverer. An eccentric act by itself has no such claim on us. But what if a person apparently destitute of power could really do something for us before God? Even a coin handed over with perfect kindness might leave us unprepared to ask for her blessing.'],
        ['Earth from the grave','The work with the bricks comes down as tradition. In one telling we even hear the masons speak. Be wary of the precision. That account starts with a year six years later than the consecration of the church. Some of the early printed stories about Xenia were appearing in a city newspaper in 1847, long after her death.',
          'The visitors at her grave prayed for her soul and asked for her prayers. Both directions of that traffic deserve a moment. People carried away so much earth, the Life says, that more had to be brought each year.']
      ],
      response:'Say the name of someone you still miss. Is there a prayer for that person you can make today?',
      evidence:[['xeniaO','Marriage, dispossession and the uncertain journey. A devotional account with no claim to be a contemporary deposition.'],['xeniaF','The church consecration in 1790, variant accounts of the couple, the testimony of 1847 and the chapel built in 1901–02.'],['xeniaM','The scaffolding and the workers’ question.','0_6'],['xeniaM','Appendix 1, the dates of construction.','0_93'],['xeniaSongs','The troparion speaks of assumed folly. The kontakion interprets her poverty.'],['xeniaCor','1 Corinthians 1.18–31.']],
      books:['xenia-life','xenia-markova','xenia-history','holy-fools'],deeper:['xenia-markova','Listen to the name the workmen use when at last they see who is helping. Read it beside the earlier account of her widowhood.','xenia-bricks'],next:['monica','A widow who once expected to be buried beside her husband changes her mind. What sort of remembrance does she ask of her sons?']}
  ]
} satisfies Batch
