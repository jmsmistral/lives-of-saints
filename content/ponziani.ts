import {s,sequence,type Batch} from './batch.ts'
const by='Georgiana Fullerton'
const life='The Life of St. Frances of Rome'
const main='fullerton'
const text='francesBook'
const mattiotti='Tractati della vita et delli visioni di santa Francesca Romana'
const panels={maker:'Italian painter, Rome',date:'c. 1445',licence:'CC0 · The Met Open Access',licenceUrl:'https://creativecommons.org/publicdomain/zero/1.0/',checked:'2026-12-26'}
export default {
  sources:{
    francesBook:s(life,by,'First narrative in The Life of St. Frances of Rome, and Others. Project Gutenberg no. 8495. Transcribed by Juliet Sutherland, David Widger and the Online Distributed Proofreading Team. Introductory essay by J. M. Capes.','https://www.gutenberg.org/cache/epub/8495/pg8495-images.html'),
    francesEd:s(life,by,'New York and Montreal, D. & J. Sadlier. Catalogued as 1855. Page images, Internet Archive. Add 68 to the printed page number. The local paragraph follows p. 76 with two reading breaks.','https://archive.org/download/lifeofstfranceso00full/lifeofstfranceso00full.pdf'),
    francesEpub:s('The Life of St. Frances of Rome, and Others',by,'Project Gutenberg no. 8495. Select a reading format. This book also contains three shorter lives.','https://www.gutenberg.org/ebooks/8495'),
    francesConf:s(mattiotti,'Ianni Mattiotti','Vol. I, Testo. Edizione critica, ed. Rossella Incarbone Giornetti. Aracne, 2014. 468 pp. ISBN 9788854874404. Fifteenth-century Roman vernacular.','https://www.aracne-editrice.it/index.php/pubblicazione.html?item=9788854874404','Purchase','Italian'),
    francesTor:s('Santa Francesca Romana','Oblates of Tor de’ Specchi, Rome','The community’s account of the Ponziani household, the foundation, the visions and the sources for her life.','https://www.tordespecchi.it/public/index.php?Storia:Santa_Francesca_Romana','Free','Italian'),
    francesAb:s('Giovanni Mattiotti','Alessandra Bartolomei Romagnoli','Dizionario Biografico degli Italiani, vol. 72 (2008), Treccani. On the confessor’s formation and work with Frances.','https://www.treccani.it/enciclopedia/giovanni-mattiotti_%28Dizionario-Biografico%29/','Free','Italian'),
    francesVat:s('Saint Frances of Rome · Advocata Urbis','Vatican City State','9 March. For the family’s losses, hospitals and oblates.','https://www.vaticanstate.va/en/component/content/article/9-march-saint-frances-of-rome-advocata-urbis.html?Itemid=216&catid=51'),
    francesPaint:s('Santa Francesca Romana Clothed by the Virgin','Metropolitan Museum of Art','Robert Lehman Collection. Catalogue entry on the narrative series.','https://www.metmuseum.org/art/collection/search/459042')
  },
  art:{
    romanHabit:{...panels,file:'459042.jpg',size:[1097,1600],title:'Santa Francesca Romana Clothed by the Virgin',collection:'Metropolitan Museum of Art · Robert Lehman Collection, 1975 · 1975.1.100',alt:'A white-robed figure kneels under a blue mantle in a vision full of angels and long flowing scrolls.',url:'https://www.metmuseum.org/art/collection/search/459042'},
    romanChild:{...panels,file:'459043.jpg',size:[1091,1600],title:'Santa Francesca Romana Holding the Christ Child',collection:'Metropolitan Museum of Art · Robert Lehman Collection, 1975 · 1975.1.101',alt:'At the top of the panel Frances holds the child up towards Mary. Below, an angel stands by a grate in front of a crowd of women.',url:'https://www.metmuseum.org/art/collection/search/459043'}
  },
  books:{
    [main]:{title:life,by,genre:'Life',art:'romanChild',scope:'All 15 chapters · about 48,000 words · a Victorian telling',
      note:'Give as much attention to Vannozza as the story allows. She is a witness to an extraordinary prayer book and also the woman beside Frances on days when the poor knock and the keys to the stores have been taken away. Fullerton admires an obedience that can put a child or an adult at risk. Pause to question it.',
      editions:[[text,'For the guide. Each link opens the relevant chapter of the electronic text. Some words and a heading have gone astray in transcription. The guide also gives starting pages in Sadlier.','id00115'],['francesEd','For the printed pages. The editors name their sources on file page 13. Start the narrative at 69. The essay by Capes and the other Lives are separate.','page=13'],['francesEpub','For EPUB, Kindle or plain text.'],['francesVat','For a short modern introduction to the family and the community.']]},
    'frances-visions':{title:mattiotti,by:'Giovanni Mattiotti',genre:'Testimony',scope:'An early confessor’s account · critical edition of the vernacular text',art:'romanHabit',
      note:'Mattiotti heard Frances describe what she saw in prayer. His writing stands between her speech and anyone now trying to understand it. Read the portraits of the confessor offered by Fullerton and by Bartolomei Romagnoli before tackling his Roman dialect.',
      editions:[['francesConf','Publisher’s entry for the text volume. Look for the form Ianni in this edition.'],['francesAb','Historical introduction to the priest, his writings and his involvement with the community.'],[text,'For Fullerton’s estimate of him read the first paragraph of the authorities near the title page.','id00017']]}
  },
  guides:{[main]:[
    ...sequence(text,'The households',[
      ['A house in Rome','I · Sadlier p. 1',14,'Begin with General Character of the Saint’s Life after the contents. Read through her childhood, stopping at II.','Who is teaching Frances where to go in Rome? Remember the church her mother loves.','id00115'],
      ['Two young wives','II · p. 8',23,'Read from the early wish for the cloister to the end of the account of the cure. Find the first conversation with Vannozza.','What is the difference between the wishes of a child, the plan made for her and the friendship she finds?','id00127'],
      ['Cecilia’s fear','III · p. 18',20,'Read through the chapter on charity and temptation. The accounts of penance and punishment can be distressing.','The narrator can make a person’s concern for a relative into an instrument of temptation. What might Cecilia say about that?','id00145'],
      ['The key of the granary','IV · p. 28',20,'Read through the famine and its aftermath. Follow the transfer of authority after the death of Cecilia.','What precisely does it mean to have charge of a house if someone else can withdraw the key?','id00158']
    ]),
    ...sequence(text,'A city at war',[
      ['The injured man','V · p. 37',21,'From the birth of the second son to the final trial in this chapter. Keep track of how allegiance divides Rome.','Fullerton gives the wife an almost instantaneous response to the attack. What could a witness actually have seen?','id00172'],
      ['Two cities','VI · p. 47',25,'Read to the comment on her spiritual proficiency at twenty-nine. The VII heading runs into that last paragraph.','In the middle of a chapter about invasion and bereavement the author turns to the city of her own day. Who has she been writing for?','id00186'],
      ['A child returns','VII · p. 59',12,'Start at the words Evangelista Appears to his Mother. Finish with the question of veracity before VIII.','What about the reported appearance gives pleasure to the mother? What matters to the man directing her prayer?','id00209'],
      ['When Lorenzo comes back','VIII · p. 64',22,'From her illness through the author’s introduction of the future oblates. Includes a disturbing account of hell.','What has become of Lorenzo’s public ambitions? Whose judgement does Frances still seek?','id00218'],
      ['Four beginnings','IX · p. 74',23,'Read from the two stories of obedience through the end of the chapter, including the marriage of her son.','Turn back from the new daughter-in-law to Vannozza. Who could have described what the angel said?','id00231']
    ]),
    ...sequence(text,'The oblates',[
      ['The silken cord','X · p. 85',19,'From the plans for a congregation to the end of the journey to Assisi. Stay a moment at the image of the pearls.','How much must the women be told before they can take the first step together?','id00241'],
      ['The loss of two companions','XI · p. 94',24,'Read through the formation of the rule. Listen for the changes of spiritual director and the loss of Vannozza.','Who can carry on asking the sort of question her sister-in-law might have asked?','id00256'],
      ['Which sort of protection?','XII · p. 105',18,'Read Progress and Trials through the closing comment on the Church. Observe what the papal confirmation can secure.','Which problems in the house persist after its place in the Church is established?','id00269'],
      ['In charge of the food','XIII · p. 114',26,'Read from the death of Lorenzo through Don Ippolito watching her go. Mark Perna’s objection in the vineyard.','Frances admits her oversight to Jesus. What does she tell the youngest worker? Can you hear the incident as Perna might?','id00280'],
      ['Called back to the palace','XIV · p. 126',12,'Begin with the condition of her health. Read through her last words and death. Do not hurry past the shepherds.','What business of the household still calls for a word from her?','id00301'],
      ['Where her body lay','XV · p. 131',11,'Read through the finding of the tomb and the monument beneath the altar on 136. Stop at the repeated title Blessed Lucy of Narni.','In which house did she die? Who can visit her now? Compare the place of burial with her mother’s route in the first chapter.','id00311']
    ])
  ]},
  extras:{
    'rome-grain':{person:'frances',title:'What remains in the straw',note:'The father-in-law has thought through the possibility that someone might persuade him to hand over the key. See what the women find to do even after he sells the grain. Remember the name of the servant beside them.',
      reading:{source:text,span:'IV · the famine',minutes:7,anchor:'id00166',cue:'Begin with her first year in charge of the household. Read through the response of her father-in-law and the spread of the news, stopping before the account of Lorenzo’s religious awe.'}},
    'perna':{person:'frances',title:'Perna would rather go home',note:'Whose fault is it that these women are hungry? Fullerton offers both a miracle and an admission by the superior. What, if anything, does the first do to the second?',
      reading:{source:text,span:'XIII · six paragraphs in the vineyard',minutes:4,anchor:'id00285',cue:'Begin on the January day in the vineyards. Stop when the women eat the fruit on the grass, before the turn to the virtue of obedience in that same paragraph.'}}
  },
  people:[
    {id:'frances',name:'Frances of Rome',aliases:['Francesca Romana','Francesca Bussa','Francesca Ponziani','Francesca Ponziano','Ceccolella'],dates:'1384–1440',century:15,place:'Trastevere and Tor de’ Specchi, Rome',region:'Italy',setting:'Catholic',states:['Wife','Mother','Widow','Carer','Founder','Benedictine oblate'],themes:['Household','Interruption','Prayer','Hours','Work','Hunger','Hospitality','Authority','Discernment','Bereavement','Angels'],art:'romanHabit',extended:true,
      recognition:[['Catholic','us26','Latin Church in the US · 9 March, file page 22','page=22']],
      discovery:'A Roman householder whose confessor left a record of her visions, and whose sisters still tell of her impatience with the weight of daily work.',
      title:'The line she could not finish',
      scene:'Lorenzo sends for his wife. Frances gets up from her prayers, sees to what he wants and goes back to her book. By the time she has answered the fourth summons she has begun the same line four times. Her sister-in-law Vannozza is there.',
      question:'Who could say whether these few words were ever properly prayed?',
      reading:{source:'francesEd',span:'IX · middle paragraph of p. 76',minutes:2,anchor:'page=144',local:['fullerton',0,0],cue:'Read the second of two stories about obedience. The office here is a set of prayers in honour of Mary. An antiphon is a short text often used to frame a psalm. Read to the last mention of the letters.'},
      sections:[
        ['Where the gold appears','Frances would have liked to enter a convent. Her family married her off at about twelve to a man from a wealthy household in Trastevere. In Fullerton’s account the young wife finds an ally in the wife of Lorenzo’s brother. Together the two women go out begging during a famine. Their father-in-law has already taken the key of the granary away from them.',
          'The novelist and biographer Georgiana Fullerton wrote four centuries later. At the beginning of her book she refers readers to the work of Frances’s confessor Giovanni Mattiotti among other sources. Here she names Vannozza as witness. There are limits even to what a woman in the room could have known. She might have seen the gold. Could she have heard the archangel’s whisper?'],
        ['A different story about an angel','The community Frances founded also tells of times when, exasperated by too much work, she slipped away to read and pray. In that account she lost sight of the angel who guided her. A glimpse of frustration makes those four fresh beginnings seem a considerable achievement.',
          'An antiphon helps to tell you how to hear a psalm. Suppose a line in a book could acquire some of its meaning from a person’s getting up from her knees. The gold appears on the unfinished line itself. Is it possible that for God there has been no interruption? The tale gives Lorenzo no authority to decide that for her. Fullerton’s delight in submission is hardest to share when we remember how little choice the girl had about the marriage.'],
        ['Answering to other women','Two of her children died in an epidemic. Lorenzo lived with the effects of a serious wound. Frances tended him and worked among the sick in Rome. In 1425 she and nine companions made an offering of their lives to God in association with the Olivetan Benedictines of Santa Maria Nova. For years these oblates lived in their own homes. A house for common life followed in 1433. Frances joined it only after Lorenzo’s death in 1436.',
          'Read on to the day when she is the one who keeps somebody else waiting. Perna is thirsty, the women have been working in the vineyards for hours, and their superior has forgotten to provide for them. She prays. Perna has another suggestion. Fullerton lets us hear it, if only as an unspoken thought.']
      ],
      response:'Think about the last time you interrupted someone. Would it have made a difference to ask whether it could wait?',
      evidence:[['francesTor','Il matrimonio, the account of work and the guardian angel, and the community’s history of the foundation and its early sources.'],['francesVat','The losses during the years of occupation, the hospitals and the dates of the oblation and common life.'],['francesAb','Mattiotti became her confessor in about 1429–30. He was in a position to give a particularly close account of the last decade.'],[text,'II, the friendship between the two wives. Fullerton’s conversations should be read as narrative reconstructions.','id00136'],[text,'IV, the key, the sale of the grain and the help of Clara.','id00167'],[text,'IX, the book. I have not traced the golden lettering to an individual deposition.','id00234'],[text,'XIII, the January grapes and the younger woman’s thought.','id00285'],['francesPaint','The two panels in this guide belong to a much earlier cycle of images of her life. Neither illustrates the antiphon.']],
      books:[main,'frances-visions'],deeper:[main,'Read the vineyard scene in XIII, then go back to II for the first conversation with Vannozza. Could anyone in the new community speak to Frances as freely as another young wife had done?','perna'],next:['juliana','Another woman has responsibility for a household in a famine. Her son remembers a time when the people who ate her bread were better judges of it than anyone else.']}
  ]
} satisfies Batch
