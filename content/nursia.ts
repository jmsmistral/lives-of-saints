import {s,oca,type Batch} from './batch.ts'
import type {GuidePart} from './model.ts'

const route:[number,number,string,string][]=[
  [1,8,'A woman who would not let him go','Listen for the four informants in the prologue. When Benedict sets out alone, count the people without whom his solitude would have been impossible.'],
  [3,14,'Coming home to himself','The response to sexual temptation is a dangerous bodily ordeal. Leave it in this account. Stay with Peter’s difficulty in chapter 3. In what sense could staying in charge of the abbey have made Benedict absent?'],
  [6,6,'A hillside and a garden','The fourth chapter personifies temptation in a racialised image of a child and justifies a blow. Resist both identifications. Then compare how the teller handles two practical dangers to working men.'],
  [8,11,'Who walked on the water?','Maurus and Benedict disagree about whose obedience or command mattered. Hear the third voice. How does Benedict respond later to rejoicing over an enemy’s death?'],
  [11,5,'At the building site','Stone, fire, a child under a fallen wall. What can the brothers see and what does Gregory say only Benedict can perceive? What is expected of the boy afterwards?'],
  [13,5,'Eating on the road','Two stories of food taken outside. Notice how long a temptation may require the assistance of another person. What difference does admitting the act make?'],
  [15,5,'The king’s disguise','Costume is part of the test the king sets. At the end of 15 follow the chain of witnesses in the account about Rome. How many voices are between Gregory and Benedict?'],
  [17,8,'The reach of a prophet','Peter wonders about the range of a prophet’s knowledge. Read through the tears at the threatened fate of a house. What could prophecy reasonably be expected to prevent?'],
  [21,7,'The man holding the light','A concealed gift, a hidden thought, a shortage of food. What is the man at supper saying to himself about birth and service?'],
  [24,9,'What can a word do?','Peter asks about ordinary conversation at the end of 22. Read slowly through the unsettling stories of the two women and the boy. What does Gregory believe prayer at the Eucharist can still change after death?'],
  [27,4,'The anxious debtor','A dragon, a sick boy and a creditor appear in quick succession. Which need is so small that we might think it below the notice of God?'],
  [30,6,'The last of the oil','In the famine, who has to take the risk of giving away the oil? At the end, Peter and Gregory begin to distinguish two ways of working a wonder.'],
  [32,6,'The bound man and the dead son','Compare what happens at a look with what has to be begged for. What question can Peter still put to Gregory about the will of a saint?'],
  [34,5,'An evening with Scholastica','Begin with Paul’s unanswered petition. What has that to do with the length of an evening? Attend to where Benedict lays his sister’s body.'],
  [36,7,'The size of a soul','Peter cannot picture the world gathered into a single sight. Find what Gregory thinks changed size. What other way does he offer the reader to see the character of Benedict?'],
  [38,6,'Where is he now?','Compare the people who are present when Benedict dies with the ones who learn at a distance. Stay through Peter’s final difficulty about place and Gregory’s request for silence.']
]
let cursor=0
const guide:GuidePart[]=route.map(([end,minutes,title,pause])=>{
  const start=cursor
  cursor=end+1
  const span=start===0?'Prologue and chapter 1':'Chapters '+start+'–'+end
  return {title,pause,movement:end<=8?'Solitude and the first houses':end<=17?'Sight and foresight':end<=30?'Authority among the brothers':'What love can ask',
    reading:{source:'benOriginal',span,minutes,anchor:start?'C'+start:undefined,local:['ben',start,end],
      cue:'Book II of the Dialogues. '+span+'. '+(start===0?'Start after the contents. The “sieve” belongs to his nurse.':end===38?'Finish at the proposal to keep silence.':'Stop before chapter '+(end+1)+'.')}}
})

export default {
  sources:{
    kings6:s('2 Kings 6','Second Book of Kings','New American Bible, Revised Edition. US Conference of Catholic Bishops.','https://bible.usccb.org/bible/2kings/6'),
    benOriginal:s('Dialogues II · Of the Life and Miracles of St. Benedict','Gregory the Great','Tr. P. W., 1608, ed. Edmund G. Gardner, London, 1911, pp. 51–101. Public-domain version by the St Pachomius Library and Roger Pearse. Book II complete here, without apparatus. Chapter numbers shortened and a few slips of punctuation or spelling tidied.','https://www.tertullian.org/fathers/gregory_02_dialogues_book2.htm'),
    benPref:s('Dialogues · Preface to the online edition','Roger Pearse','2004. Transcription and public-domain notice, with an explanation of the spelling changes.','https://www.tertullian.org/fathers/gregory_00_dialogues_eintro.htm'),
    benIntro:s('Dialogues · Introduction','Edmund G. Gardner','Title and introduction to the 1911 edition. On the circumstances of writing and the early English translation.','https://www.tertullian.org/fathers/gregory_00_dialogues_intro.htm'),
    benBio:s('The Life of St. Benedict by Gregory the Great · Translation and Commentary','Terrence G. Kardong OSB','Liturgical Press, 2009. 176 pp. ISBN 9780814632628.','https://litpress.org/Products/3262/The--Life-of-St-Benedict-by-Gregory-the-Great','Purchase'),
    benO:s('Venerable Benedict of Nursia',oca,'Lives of the Saints, 14 March. Ends with a notice of Scholastica.','https://www.oca.org/saints/lives/2026/03/14/100800-venerable-benedict-of-nursia'),
    benAud:s('Saint Benedict of Norcia','Benedict XVI','General audience of 9 April 2008. Reading Gregory from the perspective of the Rule.','https://www.vatican.va/content/benedict-xvi/en/audiences/2008/documents/hf_ben-xvi_aud_20080409.html'),
    schoN:s('Sainte Scholastique','Nominis, Catholic Church in France','French calendar notice and Roman Martyrology text.','https://nominis.cef.fr/contenus/saint/609/Sainte%2BScholastique.html','Free','French'),
    rbFry:s('RB 1980 · The Rule of St. Benedict in Latin and English with Notes','Benedict of Nursia','Timothy Fry OSB and others. Liturgical Press, 1981. 672 pp. ISBN 9780814612200.','https://litpress.org/Products/1220/RB-1980-The-Rule-of-St-Benedict','Purchase','Latin and English'),
    rbAb:s('The Rule of Saint Benedict','Benedict of Nursia','RB 1980, ed. Timothy Fry OSB, 1981. English text available from Saint John’s Abbey, Collegeville. Chapters open individually.','https://saintjohnsabbey.org/rule'),
    rbD:s('St. Benedict’s Rule for Monasteries','Benedict of Nursia','Tr. Leonard J. Doyle. Liturgical Press, 1948. Project Gutenberg 50040.','https://www.gutenberg.org/cache/epub/50040/pg50040-images.html'),
    rbList:s('Texts and Translations of the Rule of Saint Benedict','Benedictine Confederation','The English section distinguishes the Fry and Doyle translations.','https://osb.org/our-roots/the-rule/texts-and-translations-of-the-rule-of-saint-benedict/')
  },
  art:{
    bene:{file:'beneA.jpg',size:[1306,1600],title:'A leaf of the Rule in French',maker:'French manuscript',date:'fifteenth century',collection:'Boston Public Library, MS q Med.251 · via DPLA and Wikimedia Commons',licence:'Public domain',url:'https://commons.wikimedia.org/wiki/File:Rule_of_St._Benedict_fragment_in_French_-_DPLA_-_b3a581f6e4d4393da01d78ae3a78d7c9_%28page_3%29.jpg',checked:'2026-12-26',alt:'A dense, dark hand covers a small leaf of the Rule in French, with a blank margin at the foot.'},
    scholastica:{file:'schoA.jpg',size:[750,796],title:'Benedict and Scholastica',maker:'Beuron Art School',date:'1891–1917',collection:'St Gabriel Abbey Church, Prague · via Wikimedia Commons',licence:'Public domain',url:'https://commons.wikimedia.org/wiki/File:St._Benedict_and_St._Scholastica.jpg',checked:'2026-12-26',alt:'The brother with his book and the sister with a dove flank a slender palm in a painted arch.'}
  },
  guides:{'life-of-benedict':guide},
  books:{
    'life-of-benedict':{title:'Dialogues II · Of the Life and Miracles of St. Benedict',by:'Gregory the Great',genre:'Life',art:'scholastica',scope:'Complete second book · prologue and 38 chapters',
      note:'Read the whole conversation with Peter. If the miracles begin to seem interchangeable, ask what point Peter has made Gregory argue next. The book includes harsh penalties, a racial image of evil in 4 and a dangerous response to temptation in 2. Its most searching question may be why God sometimes fails to do what a very holy man wants.',
      editions:[['benOriginal','Complete free reading copy in older English. “Presently” often means immediately. Peter’s questions are part of the text.'],['benBio','Kardong interleaves his translation with commentary. Choose this book if you want a modern companion through the more puzzling episodes.']]},
    rule:{title:'The Rule of Saint Benedict',by:'Benedict of Nursia',genre:'Own words',art:'bene',scope:'Prologue and 73 chapters · try 31–32 before reading from the start',
      note:'A rule for a community under an abbot. Take its logic seriously enough to ask who has to provide the time for reading or the food for visitors. Begin among the tools. Move on to the sick in 36 and the demands of hospitality in 53. The disciplinary provisions belong to a very different household.',
      borrow:'For a sustained enquiry into the organisation of Christian life together, borrow the full Latin and English RB 1980. The apparatus is worth the extra weight.',
      editions:[['rbD','For direct links and reading straight through, use Doyle. Start at 31.','chapter-31'],['rbAb','To compare with a later rendering, open the corresponding chapter at Saint John’s Abbey.'],['rbFry','The full print edition, with Latin, English and notes.']]}
  },
  extras:{
    'daily-labour':{person:'benedict',title:'Time for reading',note:'A chapter to read when a book seems a luxury. Follow the changing distribution of hours through the seasons.',
      reading:{source:'rbD',span:'The Rule · chapter 48',minutes:5,anchor:'chapter-48',cue:'Read “On the Daily Manual Labor” to the closing provision for those whose strength is limited. Notice what the arrangements for Lent assume about a library.'}},
    'benedict-world':{person:'benedict',title:'What changed size?',note:'Peter asks a question about the geometry of a vision. Gregory answers with a claim about the human person.',
      reading:{source:'benOriginal',span:'Dialogues II · chapter 35',minutes:6,anchor:'C35',local:['ben',35,35],cue:'From the visits of Servandus to Peter’s request to return to the story. Watch the two different kinds of light.'}}
  },
  people:[
    {id:'benedict',name:'Benedict of Nursia',aliases:['Benedict of Norcia','Benedetto da Norcia','Benedict of Monte Cassino','Benedictus'],dates:'c. 480 – mid sixth century',century:6,region:'Italy',place:'Subiaco and Monte Cassino, Italy',setting:'Early',states:['Monastic','Hermit','Founder','Writer'],themes:['Work','Manual labour','Spiritual reading','Obedience','Hospitality','Prayer','Creation','Community'],art:'bene',extended:true,
      recognition:[['Catholic','us26','Latin Church in the US · 11 July, PDF p. 33'],['Eastern Orthodox','benO','OCA · 14 March']],
      title:'The handle left in his hand',scene:'A Goth clearing briars for a garden loses the iron head of his tool in a lake. He goes straight to Maurus to own up. By the time Benedict arrives the man is badly frightened.',
      question:'In a story about the recovery of an iron blade, what becomes of the workman’s fear?',
      reading:{source:'benOriginal',span:'Dialogues II · chapters 5–6',minutes:4,anchor:'C5',local:['ben',5,6],cue:'Read from the complaints of men living high on a hillside through the last words to the Goth. A bill here is a cutting tool for brushwood.',second:{source:'rbD',span:'The Rule · chapters 31–32',anchor:'chapter-31',cue:'Read the instructions to the cellarer, who looks after the stores, and the chapter on tools. Where does the Rule put the responsibility for keeping track of them?'}},
      sections:[
        ['The wrong end of the hill','Water is in the wrong place twice. In the first story it is a dangerous distance below three communities which Benedict himself has planted high on the rocks. His brothers tell him as much. The solution in Gregory’s telling is a spring at the top. Benedict prays. A spade is needed to complete the work.',
        'It has taken a long time to get from the cave at Subiaco to the point at which someone must answer for the water supply of several houses. Even at the cave, the young man who abandoned his studies at Rome had depended on a monk getting food down to him. Gregory’s prologue names four disciples as his informants. A community has remembered how much went into keeping its founder alive.'],
        ['What is in his keeping','The story of the iron has a scriptural relative. In 2 Kings 6 an axe head lost in the Jordan matters terribly to the man cutting wood. It was borrowed. Here the man responsible volunteers an admission of negligence. Benedict takes the handle, the iron rises to meet it, and the tool goes back to work in the very hand that lost it.',
        'At the end of the chapter there are two instructions. Try stopping after the one about work. What would be missing if the man went back to the briars still ashamed? In a world where the Creator can command iron, the other thing he wants restored, Gregory seems to suggest, is a man’s gladness in a task.'],
        ['A list of tools','Read chapter 31 of the Rule with its extraordinary comparison of household equipment to the vessels used at the altar. The next chapter calls for an inventory and correction for carelessness. Mercy has to find a place in a community where the next person’s livelihood may depend on getting the tool back.',
        'At Monte Cassino, the man to whom so many come for help will himself have to be carried into the place of prayer to die. Gregory tells the reader who wants to know more to look at the Rule. The confidence that a legislator always lived what he wrote is Gregory’s. Keep both accounts open, especially when a frightened man comes to the door.']
      ],
      response:'When someone reports a mistake, consider the sentence that will send them back to work. What might it cost them to tell you the next time?',
      evidence:[['benOriginal','Prologue and 1 for the witnesses and the cave. Chapters 5–6 for the spring and the iron.','C5'],['kings6','Verses 1–7 on the borrowed iron. Compare Elisha’s last words.'],['rbD','Chapters 31–32 on the cellarer and tools.','chapter-31'],['rbList','The Benedictine listing of translations.'],['benOriginal','Chapters 36–37 on the Rule, the oratory and death.','C36'],['benAud','Benedict XVI on Gregory’s purpose and the move from Subiaco to Monte Cassino.'],['benIntro','Gardner’s introduction dates the writing to 593, a year later than the audience does.'],['benPref','The online text, its spelling and the basis for this reading copy.']],
      books:['life-of-benedict','rule'],deeper:['life-of-benedict','Begin with the borrowed sieve that his nurse breaks. Follow the damage to ordinary things from the opening to the last drops of oil in the famine.'],next:['pachomius','A very different judgement on the use of tools. An Egyptian cook gives the community hundreds of mats it never asked for.']},
    {id:'scholastica',name:'Scholastica',aliases:['Scholastica of Nursia','Scolastica da Norcia','Scholastique','Benedict’s sister'],dates:'died in the sixth century',century:6,region:'Italy',place:'Near Monte Cassino, Italy',setting:'Early',states:['Monastic'],themes:['Family','Intercession','Obedience','Friendship','Death','Prayer','Grief'],art:'scholastica',discovery:'A woman who appears for barely two chapters is the answer Gregory has been saving for an objection to his entire book.',
      recognition:[['Catholic','us26','Latin Church in the US · 10 February, PDF p. 19'],['Eastern Orthodox','benO','OCA · the closing notice of her brother’s Life explicitly names her and gives 10 February']],
      title:'Her hands on the table',scene:'Once a year Scholastica comes to see her brother. They meet a little way outside his abbey. After supper she asks him to stay and talk about heaven until morning. Benedict says he cannot.',
      question:'When two people love God and want opposite things, what might an answer to prayer look like?',
      reading:{source:'benOriginal',span:'Dialogues II · chapters 33–34',minutes:5,anchor:'C33',local:['ben',33,34],cue:'Read from Gregory’s example of Paul to the grave prepared for Benedict. Peter has just asked whether saints obtain everything they desire.'},
      sections:[
        ['A question about power','Gregory has spent chapter after chapter describing the wonders a monk can work. He answers Peter by telling the story of the one thing Benedict cannot do. At the moment he means to leave, his sister folds her hands on the table and rests her head on them. The writer brings her tears and the rain so close together that lifting her head and bringing down the rain become a single movement.',
        'Scholastica was dedicated to God in childhood. We learn scarcely anything from Gregory about the intervening years or the life of her community. Even the familiar description of her as a twin belongs to the wider tradition. For the narrator the decisive thing to know about this woman is the strength of her desire to talk with her brother.'],
        ['Whose will?','Gregory goes to the first letter of John for his answer. If God is love, the one who loved more could do more on that occasion. It is a daring explanation. It cannot work backwards, as if anyone whose prayer goes unanswered must have loved too little. The chapter actually begins with Paul asking three times in vain.',
        'Three days later Benedict sees her soul rise like a dove. His instructions concern the ground. He wants her brought to the grave he has chosen for himself.']
      ],
      response:'Remember someone with whom a conversation always ended too soon. If there is still time, make room for another.',
      evidence:[['benOriginal','The end of chapter 32 gives Peter’s question. Chapters 33–34 contain the meeting and the burial.','C32'],['schoN','Compare the later tradition of twins and the dating to 543.'],['mci','The note for Benedictine communities on 10 February gives about 547.']],
      books:['life-of-benedict','rule'],deeper:['life-of-benedict','Follow Peter’s questions backwards through chapters 30–32. See how much it matters that Scholastica’s story comes just here.'],next:['macrina','A brother hears what his sister has to teach him about heaven. Then there is a last request about hands.']}
  ]
} satisfies Batch
