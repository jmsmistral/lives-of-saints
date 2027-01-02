import {s,webText,type Batch} from './batch.ts'

const work='Acts of the Scillitan Martyrs'
const who='Anonymous · the hearing of Speratus and his companions'
const context='Acta Martyrum Scillitanorum · A Literary Commentary'
const by='Vincent Hunink'
const scripture='New American Bible, revised edition'
const usccb='United States Conference of Catholic Bishops.'
const c='A poet, an actor and a box of rolls'
const study='scillitan-acts'

export default {
  sources:{
    scilOriginal:s('Passio sanctorum Scillitanorum',who,'J. Armitage Robinson, ed., The Passion of S. Perpetua, Cambridge University Press, 1891, appendix, pp. 112, 114 and 116. Latin facing Greek. The discussion begins on p. 106. Scan at Internet Archive.','https://archive.org/download/MN5140ucmf_2/MN5140ucmf_2.pdf','Free','Latin and Greek'),
    scilOther:s('The Passion of the Scillitan Martyrs',who,'Translated by J. Armitage Robinson, Ante-Nicene Fathers IX, ed. Allan Menzies, 1896. Revised by Kevin Knight for New Advent.','https://www.newadvent.org/fathers/1013.htm'),
    scilRecent:s(work,'Livius.org','Latin following Hunink except for section 17 where the site follows Jan Bremmer. The commentary link goes to a separate English version.','https://www.livius.org/sources/content/acts-of-the-scillitan-martyrs','Free','Latin'),
    scilParallel:s(work+' · Translation','Livius.org','English version with brief notes after each speech. The last sentence differs from the ending in Robinson.','https://www.livius.org/sources/content/acts-of-the-scillitan-martyrs/translation'),
    scilComment:s(context,by,'Brepols, Turnhout, 2021. Giornale Italiano di Filologia, Bibliotheca 24. ISBN 9782503590950. The author’s book page gives 138 pages. Follow Sample and order.','https://www.vincenthunink.nl/scilli.htm','Preview'),
    scilBox:s(context+' · Section 12',by,'The author’s four-page sample dated 2020. The book was published in 2021. Latin and Greek, translations and commentary in English.','https://www.vincenthunink.nl/documents/ScilliComm_sample.pdf','Preview'),
    scilJuly:s('17 Luglio · SS. Martiri Scillitani','Pontifical Academy Cultorum Martyrum','List of commemorations. Under 17 Luglio the first entry names Speratus as Sperato. The account of the trial has a different sequence from the short Latin Acts.','https://www.vatican.va/roman_curia/pontifical_academies/cult-martyrum/martiri/009.html','Free','Italian'),
    scilSite:s('Hadrumetum, Sousse','Theatrum','House of the Masks, room 6. The description identifies the case at the poet’s feet and the rolls inside it. Bibliography follows the entry.','https://www.theatrum.de/910.html','Free','German'),
    scilAfrica:s('Scillitani, martiri','Enciclopedia Italiana','Treccani, 1936. Early reference work, including the difficulty of locating Scilli and the date of the trial.','https://www.treccani.it/enciclopedia/martiri-scillitani_%28Enciclopedia-Italiana%29/','Free','Italian'),
    scilHonour:s('1 Peter 2',scripture,usccb+' See 2:13–17.','https://bible.usccb.org/bible/1peter/2'),
    scilKing:s('1 Timothy 6',scripture,usccb+' See 6:13–16.','https://bible.usccb.org/bible/1timothy/6'),
    scilLove:s('Romans 12',scripture,usccb+' See 12:14–21.','https://bible.usccb.org/bible/romans/12')
  },
  art:{
    scilli:{file:'scilCaps.jpg',size:[1600,1104],title:c,maker:'Roman mosaic from the House of the Masks, Sousse',date:'mid third century',collection:'Sousse Archaeological Museum, Tunisia · Photograph © Ad Meskens, 2012, Wikimedia Commons',url:'https://commons.wikimedia.org/wiki/File:Sousse_mosaic_theatre_scene.JPG',licence:'CC BY-SA 3.0 · resized, same licence',licenceUrl:'https://creativecommons.org/licenses/by-sa/3.0/',checked:'2026-12-26',
      alt:'Against a swirl of small lozenges a poet sits beside a theatre mask. Between his chair and the standing actor an open round case holds rolls upright.'}
  },
  books:{
    [study]:{title:work,by:who,genre:'Testimony',art:'scilli',scope:'The whole short Latin account in English · about 540 words',
      note:'The nearest we come to the life of Speratus. Try the whole dialogue at one sitting. On the first reading keep the governor’s question in mind until the prisoner has finished his answer. On the second, give all your attention to Secunda. How often is she named? She speaks once.',
      editions:[
        ['scilOriginal','The short account in this appendix, newly translated here. Read the Latin on the left, pp. 112, 114 and 116. The other pages give a Greek version. More Latin forms follow after these.','page=125'],
        ['scilOther','Robinson also translated the account. This revised English has the same ending as our copy. Try it with someone else. Divide the speaking parts.'],
        ['scilParallel','For the individual replies, try the notes interleaved with this translation. The last line tells of the manner of death where the older edition speaks of a crown.'],
        ['scilRecent','Check the differences against this recent Latin text. The introduction identifies its choice at section 17.']
      ]},
    'scilli-commentary':{title:context,by,genre:'Commentary',scope:'A book about one short hearing · English · 138 pages in the author’s listing',
      note:'For a reader who has found it strange how rarely one person in this conversation gives the answer the other is expecting. Hunink hears a deliberate strategy in the way the same word comes back with a new meaning. Try the pages about the box first. Is it perhaps because a Christian writer could have made much more of that moment that he thinks there may be a real exchange behind it?',
      editions:[
        ['scilBox','Start at section 12, the whole four-page sample. The commentary offers a way into the two ancient languages. The date printed here precedes publication.'],
        ['scilComment','Use the ISBN from this page to request the full book. The author describes his argument under Reactions. The publisher’s ordering page could not be checked.']
      ]}
  },
  extras:{
    'scilli-paul':{person:'speratus',title:'An answer to evil',reading:{source:'scilLove',span:'Romans 12:14–21',minutes:2,anchor:'53012014'+webText('Bless those who persecute'),cue:'Read from the blessing of persecutors to the end of the chapter. Then read verse 13 about hospitality into the opening of verse 14.'},
      note:'We do not know which letters the Christians at Carthage had in their box. Try these lines as a companion to their first reply. Which of the things Paul asks for might another person have to help me do?'}
  },
  people:[
    {id:'speratus',name:'Speratus of Scilli',aliases:['Sperato','Spérat','Speratus of Carthage','Scillitan martyrs','Speratus and companions','Scillitani'],dates:'Died 180',century:2,place:'Scilli and Carthage, Roman Africa',region:'North Africa',setting:'Early',
      states:['Martyr'],themes:['Freedom','Gratitude','Justice','Love of enemies','Spiritual reading'],art:'scilli',extended:true,
      recognition:[['Catholic','scilJuly','Latin Church · 17 July · under SS. Martiri Scillitani']],
      discovery:'He will talk to the governor about paying customs duty. What the governor wants to know is whether he will take an oath.',
      title:'The box in the room',scene:'The governor of Roman Africa offers the prisoners time to think. Speratus says there is nothing to think over. A question follows which seems to have very little to do with the trial. What do they keep in their box?',
      question:'How much of a man’s life could you recover from a single conversation?',
      reading:{source:'scilOriginal',span:'The whole hearing · pp. 112, 114 and 116',minutes:4,local:['scilli',0,2],anchor:'page=125',cue:'Read the short Latin form from the names of the consuls to the Amen. The Latin is on the even-numbered printed pages. The English here follows it throughout.'},
      sections:[
        ['A name and a date','We cannot point with confidence to Scilli on a map. We can place Speratus in a room in Carthage on 17 July 180. With him are two other men and three women. Saturninus is the governor. According to the account he speaks first and offers them a way out.',
          'The insistent rhythm of name, speech, name, speech could have come straight off a clerk’s tablet. When the last name has been read out we hear the thanksgiving of all twelve who have been sentenced to death. Then another voice tells us they reign with God. Someone has wanted Christians to hear this. We cannot measure the distance from the clerk to the storyteller.'],
        ['At the customs post','It is Speratus who brings up the question of what happens when he buys something. The duty is paid. If we had no other account of Christian life in North Africa, here we would have an extraordinary reason for a very ordinary piece of honesty. He knows the king of kings.',
          'The same man will refuse to swear by the spirit of the emperor. Where does he think one sovereign’s territory ends and the other’s begins? Listen to Donata. There is to be an honour paid to Caesar precisely as Caesar. If the man at the customs post is in the territory of God already, what difference does that make to the size of his claim?'],
        ['The just man','There is no saying whether the letters in the box were in Greek or Latin, whether these Christians had brought them specially to the hearing or needed them for quite another reason. The poet in the mosaic from Sousse has a case for rolls at his feet. It is another scene altogether, a generation or more later, but look how many texts could travel in a box like that.',
          'The letters belong to Paul. The word for the man who wrote them is the word Speratus has just used for the cause in which they stand. A just man, a just cause. The governor goes straight back to the time he is prepared to allow them. I should like to know whether the name meant anything to him.'],
        ['The first and the last words','Try hearing the opening as a promise the story will have to keep. If what Speratus says is true we shall hear these people give thanks when ill-treated. We do. Listen for the moment we discover whom they are thanking.',
          'What Christian could ask that of another person under threat? The men and women in this story ask no such thing. They do leave us a question about who has the power to decide what we shall become. One woman says what she is. The next says it is what she wants to be. There is room for a whole human life between the two answers.']
      ],
      response:'Before going on, you might bring to mind someone whom you find it easy to speak ill of. Is there something quite true you could leave unsaid without doing anyone an injustice?',
      evidence:[
        ['scilOriginal','Robinson’s Latin on pp. 112, 114 and 116. For the consuls see pp. 110–111.','page=123'],
        ['scilComment','For the hearing as a work of writing and the date of the trial.'],
        ['scilAfrica','The location of Scilli and the list of the twelve.'],
        ['scilRecent','Compare the opening names and the alternative ending at section 17.'],
        ['scilKing','The sovereign no one has seen, in 1 Timothy 6:13–16.','62006013'+webText('before God, who gives life')],
        ['scilHonour','Compare Donata with 1 Peter 2:16–17.','68002016'+webText('Be free, yet without using freedom')],
        ['scilBox','See especially the third and fourth pages on the purpose, language and contents of the box and the word iustus.','page=3'],
        ['scilSite','The mosaic from the House of the Masks, room 6. Look for capsa. The image is an illustration of the object.',webText('In der capsa vor dem Dichter')]
      ],
      books:[study,'scilli-commentary'],deeper:['scilli-commentary','Read the four pages about the box. Try to keep three questions apart. What did the official want to know? What answer did he get? What do you find yourself wanting to know instead?'],
      next:['perpetua','A young woman in the same city is asked to consider what she calls herself. Her answer begins with something else you could pick up in one hand.']}
  ]
} satisfies Batch
