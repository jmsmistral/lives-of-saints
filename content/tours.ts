import {s,pdfDownload,webText,type Batch} from './batch.ts'
import type {Citation,GuidePart,Reading,Source,Special} from './model.ts'

const severus='Sulpicius Severus'
const ref=(...args:Parameters<typeof s>):Source=>({...s(...args),checked:'2026-12-28'})
const print='Tr. Alexander Roberts. Nicene and Post-Nicene Fathers, second series, XI, 1894.'
const ancient=(title:string,part:string,url:string)=>ref(title,severus,'Karl Halm, CSEL 1, Vienna, 1866. '+part+' University of Leipzig, 2014. Digitisation by Jouve. Open Greek and Latin, TEI XML, CC BY-SA 4.0.',url,'Free','Latin')
const dialogue=(n:string,url:string)=>ref('Dialogues · '+n,severus,print+' Revised for New Advent.',url)
const goodrich: Citation=['mtGoodrich','Richard J. Goodrich translates the works together. A good reason to borrow one volume if you want to move between the Life, the letters and the conversations.']
const burton:Citation=['mtBurton','Philip Burton for close study. Latin and a new English translation, with detailed commentary on the language. Look for it in a university library by ISBN. The bookseller lists the hardback.']
const pages=(a:number,b=a)=>a===b?'p. '+a:'pp. '+a+'–'+b
export const roberts=(a:number,b=a):Citation=>['mtRoberts','Roberts · '+pages(a,b),'page='+(a+14)]
// In this scan 158 and 159 occur twice. The Life follows a break after the Chronicle.
export const halm=(a:number,b=a):Citation=>['mtHalm','Halm · '+pages(a,b),'page='+(a+(a<109||a>=160?13:11))]
const clavis=Object.fromEntries(Array.from({length:27},(_,i)=>{
  const n=i+1
  return ['mtLatin'+n,ref('Vita Martini · '+n,'Christopher Francese, Dickinson College Commentaries','Latin after Halm and Fontaine. Notes and vocabulary in English.','https://dcc.dickinson.edu/sulpicius-severus/section-'+n,'Free','Latin and English')]
}))

export const martinSources={
  ...clavis,
  mtRoberts:pdfDownload(ref('Selected writings of Sulpitius Severus',severus,print+' Ed. Philip Schaff and Henry Wace. Scan of the volume at the University of North Carolina. Large file.','https://archive.org/download/selectlibraryofn11schaff/selectlibraryofn11schaff.pdf')),
  mtHalm:pdfDownload(ref('Sulpicii Severi libri qui supersunt',severus,'Ed. Karl Halm. Corpus Scriptorum Ecclesiasticorum Latinorum 1. Vienna, 1866. Scan at the Internet Archive.','https://archive.org/download/sulpiciiseveril00halmgoog/sulpiciiseveril00halmgoog.pdf','Free','Latin')),
  mtVita:ancient('Vita sancti Martini','pp. 109–137.','https://raw.githubusercontent.com/OpenGreekAndLatin/csel-dev/master/data/stoa0270/stoa002/stoa0270.stoa002.opp-lat2.xml'),
  mtEp:ancient('Epistulae','pp. 138–151.','https://raw.githubusercontent.com/OpenGreekAndLatin/csel-dev/master/data/stoa0270/stoa005/stoa0270.stoa005.opp-lat1.xml'),
  mtGallus:ancient('Dialogi','pp. 152–216.','https://raw.githubusercontent.com/OpenGreekAndLatin/csel-dev/master/data/stoa0270/stoa003/stoa0270.stoa003.opp-lat2.xml'),
  mtDcc:ref('Reading the Life of Martin in Latin','Christopher Francese, Dickinson College Commentaries','Introduction to the annotated text for students. Includes audio.','https://dcc.dickinson.edu/sulpicius-severus/introduction','Free','Latin and English'),
  mtGoodrich:ref('Sulpicius Severus · Complete Works',severus,'Tr. Richard J. Goodrich with introduction and notes. Ancient Christian Writers 70. Paulist Press, ISBN 9780809106202.','https://www.paulistpress.com/bookproduct/0620-2-70-sulpicius-severus/','Purchase'),
  mtWhite:ref('Early Christian Lives','Athanasius, Jerome, Sulpicius Severus and Gregory the Great','Tr. Carolinne White. Penguin Classics paperback, 2004. ISBN 9780140435269.','https://www.penguin.co.uk/books/34315/early-christian-lives-by-athanasius-et-al-translatededited-with-intros-by-carolinne-white/9780140435269','Purchase'),
  mtBurton:ref('Sulpicius Severus’ Vita Martini',severus,'Ed. and tr. Philip Burton. Oxford University Press, 2017. ISBN 9780199676224. University of Massachusetts Amherst Online Bookstore.','https://umass.ecampus.com/sulpicius-severus-vita-martini-burton/bk/9780199676224','Purchase','Latin and English'),
  mtReview:ref('Sulpicius Severus’ Vita Martini','Raymond Van Dam','On Burton’s edition. Bryn Mawr Classical Review 2018.05.29. See especially the discussion of dates and the length of service.','https://bmcr.brynmawr.edu/2018/2018.05.29/'),
  mtReview2:pdfDownload(ref('Sulpicius Severus’ Vita Martini','Michael Stuart Williams','Review of Philip Burton’s edition. Plekos 20 (2018), pp. 173–177.','https://www.plekos.uni-muenchen.de/2018/r-burton.pdf')),
  martEpOriginal:ref('Letters',severus,print+' Wikisource, with the translator’s notes.','https://en.wikisource.org/wiki/Nicene_and_Post-Nicene_Fathers%3A_Series_II/Volume_XI/Sulpitius_Severus/Letters'),
  gallusOriginal:ref('Dialogues',severus,print+' Wikisource, with the translator’s notes. Some slips corrected here against the print.','https://en.wikisource.org/wiki/Nicene_and_Post-Nicene_Fathers%3A_Series_II/Volume_XI/Sulpitius_Severus/Dialogues'),
  mtD1:dialogue('I','https://www.newadvent.org/fathers/35031.htm'),mtD2:dialogue('II','https://www.newadvent.org/fathers/35032.htm'),mtD3:dialogue('III','https://www.newadvent.org/fathers/35033.htm'),
  mtPernoud:ref('Martin of Tours · Soldier, Bishop, and Saint','Régine Pernoud','Ignatius Press, 2006, 199 pp. ISBN 9781586170318. Record and contents at Google Books. Try Find in a library.','https://books.google.com/books/about/Martin_of_Tours.html?id=4MliUSVrRg0C','Borrow'),
  mtStan:ref('St. Martin and His Hagiographer · History and Miracle in Sulpicius Severus','Clare Stancliffe','Clarendon Press, 1983. ISBN 9780198218951. Google Books record for the University of Michigan copy.','https://books.google.com/books/about/St_Martin_and_His_Hagiographer.html?id=8b7YAAAAMAAJ','Borrow'),
  mtVan:ref('Saints and Their Miracles in Late Antique Gaul','Raymond Van Dam','Princeton University Press, 1993. Digital edition, 2011, ISBN 9781400821143. Includes translations of the miracle collections.','https://press.princeton.edu/books/ebook/9781400821143/saints-and-their-miracles-in-late-antique-gaul-pdf','Purchase'),
  mtGreg:ref('History of the Franks','Gregory of Tours','Selections, tr. Ernest Brehaut, Columbia University Press, 1916. Medieval Sourcebook, hosted by Christian Iconography. Go to I.48.','https://christianiconography.info/gregoryHistoryFranks.htm'),
  mtPictures:ref('Letter 32 to Sulpicius Severus','Paulinus of Nola','The Presbyters Project, ER 2108. Excerpts in Latin and English with a summary of the discussion of the two portraits.','https://presbytersproject.ihuw.pl/index.php?SourceID=2108&id=6','Free','Latin and English'),
  mtChronicle:ref('Sacred History · Book II',severus,print+' Revised for New Advent. For the length of the reprieve in chapter 50, compare the Latin at p. 103.','https://www.newadvent.org/fathers/35052.htm'),
  mtBurrus:ref('The Making of a Heretic · Gender, Authority, and the Priscillianist Controversy','Virginia Burrus','University of California Press, 1995. Open edition at the California Digital Library.','https://publishing.cdlib.org/ucpressebooks/public/book/the-making-of-a-heretic-gender-authority-and-the-priscillianist-controversy.html'),
  mtBurrusPaper:ref('The Making of a Heretic','Virginia Burrus','University of California Press. Paperback reprint, ISBN 9780520301047.','https://www.ucpress.edu/books/the-making-of-a-heretic/paper','Purchase')
}

export const martinBooks={
  'life-of-martin':{title:'On the Life of St Martin',by:severus,genre:'Life',art:'martin',scope:'Complete Life · preface and 27 chapters · about 80 minutes',note:'For the reader who knows the cloak already. Keep going until you meet the man who wrote the book. His embarrassment as Martin kneels to wash his feet may stay with you longer than the marvels. The attacks on pre-Christian places of worship are difficult to read. Allow the people defending them a place in your attention.',editions:[
    ['mart','The reference version for the opening evening. Begin with chapter 3 and read the preface on your return.'],
    ['martOriginal','Here we use the earlier form of Roberts’s English. The transcription includes his notes.'],
    ['mtWhite','A readable paperback to carry between the deserts of Egypt and the valley of the Loire. It also contains the Lives of Antony and Benedict.'],
    burton,goodrich,
    ['mtDcc','Learning Latin? Try the short exchange in chapter 4 with the aid of the vocabulary.'],
    roberts(3,17),halm(109,137)
  ]},
  'severus-letters':{title:'Genuine Letters',by:severus,genre:'Testimony',scope:'Three letters · about 35 minutes',note:'A sequel for anyone troubled by the ending of the Life. In I a reader has caught the biographer leaving something out. In II there is nobody in the room to whom he can tell his grief. In III somebody wants a much fuller account of the death than he is disposed to give. If you can read only one, choose the last.',editions:[
    ['martLetters','All three letters. Look for the address to Bassula to begin at III. The smaller divisions here follow Halm’s Latin.'],
    ['martEpOriginal','Roberts’s translation with his notes on the text.'],goodrich,roberts(18,23),halm(138,151)
  ]},
  'gallus':{title:'Dialogues',by:severus,genre:'Testimony',scope:'Three conversations · 59 chapters · about three hours',note:'Two friends and a visitor from Egypt sit down on their haircloths. Before long they are arguing over whether half a barley cake is breakfast for five men. Behind the teasing lies a serious difficulty for anyone who has read the Life of Antony and never seen a desert. Could the same life with God be lived in a town in Gaul? Begin with the second gift of clothing in II.1. Come back to I to understand the wager.',editions:[
    ['mtD1','The first conversation, including the stories from the East. Postumianus has read the Life. He wants what Sulpicius left out.'],
    ['mtD2','Gallus, a disciple of Martin, takes the floor. Roberts calls him the Gaul.'],
    ['mtD3','The last conversation. For the decision that cost Martin most, read chapters 11–13 in one sitting.'],
    ['gallusOriginal','All three in the earlier English version, with notes.'],goodrich,roberts(24,54),halm(152,216)
  ]},
  'pernoud-martin':{title:'Martin of Tours · Soldier, Bishop, and Saint',by:'Régine Pernoud',genre:'Life',scope:'Full biography · 199 pages',note:'My first choice for a modern life of Martin himself. Turn to the chapter on the community, p. 114. By this stage a reader of the Life has had to imagine a bishop who keeps looking for a place to be alone. How much company did it take to make such solitude possible? The Priscillian affair gets a chapter of its own at p. 133.',editions:[['mtPernoud','Use the contents to find the community and the troubled final years. The catalogue gives the opening page of each chapter.']]},
  'martin-stancliffe':{title:'St Martin and His Hagiographer',by:'Clare Stancliffe',genre:'Commentary',scope:'History and Miracle in Sulpicius Severus · 396 pages',note:'For the reader who wants to know how much a historian can do with a Life so full of wonders. Bring a troublesome pair of passages. Sulpicius presents his habit of checking reports in chapter 25. In the first letter he must explain why he left out a striking incident that Martin told him in person.',editions:[['mtStan','Ask for the Clarendon study by its subtitle. Hagiographer here means the man who wrote the saint’s Life.']]},
  'patrons-gaul':{title:'Saints and Their Miracles in Late Antique Gaul',by:'Raymond Van Dam',genre:'Commentary',scope:'Historical study with translated miracle collections',note:'Begin here if the more difficult question is what it might mean to live in the same town as a dead saint. Read Gregory of Tours on favours sought from Martin, then read Van Dam on the work of a bishop whose town has become a place of pilgrimage. Listen for the interests of the narrator and of the people who came to ask for help.',editions:[['mtVan','The Princeton edition includes both the study and English translations. Look for Martin among the collections.']]},
  'priscillian':{title:'The Making of a Heretic',by:'Virginia Burrus',genre:'Commentary',scope:'Gender, Authority, and the Priscillianist Controversy · historical study',note:'Read the section on Trier first. The emperor has bishops at his door demanding a prosecution, and a bishop asking him to desist. Burrus asks us to consider how a charge changes as it travels from a church meeting to a court with the power to kill. Return to the women implicated in the controversy, so readily lost in the quarrel between men.',editions:[['mtBurrus','Full book. Open at Trier. Begin a few paragraphs before the intervention by Martin.','d0e2644'],['mtBurrusPaper','The publisher’s paperback, if you want to follow the whole argument on paper.']]}
} satisfies NonNullable<Batch['books']>


const letters:[string,number,string,string,string,string][]=[
  ['I.1–5',3,'A reader catches an omission','Letter 1. To Eusebius','Read the objection and the example of Paul and the viper. Stop before Peter comes into the argument.','A man reputed to have saved a house from fire has himself suffered burns. Put the objection as fairly as you can. At what point does the reply turn into an attack on the person who raised it?'],
  ['I.6–9',3,'Peter begins to sink','For acknowledge','Follow Peter out on the water. Read as far as the promise to tell the story in full.','Something has slipped. If the wound is part of the testimony to holiness, how did a book celebrating Martin’s holiness come to leave the wound out?'],
  ['I.10–15',4,'The room fills with smoke','Martin having, about the middle of winter','Begin on a winter visitation and read to the end of I.','The story starts with people trying to make a guest warm. Notice who tells Sulpicius the least flattering part of it. Martin’s retrospective judgement of himself has no claim on someone caught in a fire. Get out and get help.'],
  ['II.1–6',4,'A book in his hand','Letter 2. To the Deacon Aurelius','Read from the morning the deacon leaves until Sulpicius wants him to share his grief.','Martin holds out the little book. Presently the author feels a hand on his head. Where does the story move from the solitude of a dream to news that other people can confirm?'],
  ['II.7–14',5,'The death he did not die','Come then, I beg of you','From the plea to come at once to the writer’s memory of being specially loved. Includes imagined scenes of torture.','Sulpicius thinks of the martyrs of earlier generations. Then he considers what it cost Martin to live with people like himself. Which experience puts him in a position to judge?'],
  ['II.15–19',3,'The last of the paper','on the remembrance','Begin as the tears come again. Stop at the end of the letter to Aurelius.','A man is trying to shorten the letter so his friend will come sooner. He is trying to lengthen it so that the friend will have company. What might it mean for the dead to keep company with us too?'],
  ['III.1–5',4,'A letter reaches Trier','Letter 3. To Bassula','Begin at the address to Bassula. Read to the promise to share what he knows.','The threats of prosecution are part of a family joke. The joke works because she has got hold of the very letter you have just read. Who gets to decide whether loss belongs to a larger company?'],
  ['III.6–10',3,'The last parish visit','I have to state, then','Read from the prediction of death to the appeal of the disciples.','It takes only a few words to tell us peace was made. Almost all the space goes to the birds and the fish. How much do we actually know about the peacemaking?'],
  ['III.11–16',4,'If I am still needed','Then Martin, affected by these lamentations','Start with Martin’s tears. Read the prayers and the exchange at the bedside.','Try saying the first few words of the prayer slowly. To say “if” is to leave God free to keep these people safe without Martin. Which possibility is harder for the people standing there to bear?'],
  ['III.17–21',4,'The people in the procession','As he uttered these words','Read from the witnesses’ report to the end of III.','Look for the two people brought into view in the closing sentence. After so public a procession, it matters that the letter should come to rest in one reader’s hands.']
]
export const letterGuide:GuidePart[]=letters.map(([span,minutes,title,anchor,cue,pause],n)=>({
  movement:n<3?'I · To Eusebius':n<6?'II · To Aurelius':'III · To Bassula',title,pause,
  reading:{source:'martLetters',span:'Letter '+span,minutes,anchor:webText(anchor),cue,local:['martEp',n,n]}
}))


const conversations:[number,number,number,number,string,string][]=[
  [1,1,2,7,'A long way to come for a conversation','Three men arrange themselves on the floor. Which of them wants to hear about Egypt and which would much prefer to talk about the absent bishop of Tours?'],
  [1,3,5,8,'Breakfast for five','Try the calculations of Gallus. A traveller has come away from the African coast full of admiration. The man expected to take an example from the meal has several practical objections. Does the traveller know how hungry his hosts usually are?'],
  [1,6,7,6,'A library under suspicion','The books are Origen’s, the monks are alive and the question is what a bishop may do to them. Keep that in view for the quarrel at Trier in III.11.'],
  [1,8,9,6,'To be recognised in a book','Jerome has written so well about certain faults that people recognise themselves. How does a joke about Gallus’s appetite change the atmosphere as the friends begin to identify other people’s sins?'],
  [1,10,12,9,'The two boys with the bread','Follow the boys home. The man who depends on them has a decision to make. Then follow the change of place, from the dangers of the open desert to the endurance required to stay in one monastery.'],
  [1,13,14,8,'The well and the missing loaf','First reckon what depends on the daily work of an ox. Then look at the wolf on the doorstep. What makes Postumianus willing to speak of an animal’s shame?'],
  [1,15,17,9,'A cloak from another quarter','We began in Gaul with a man giving a stranger some clothing. In Egypt a man receives some. Why does the narrator distinguish between the creature that brought the gift and the one to whom thanks were due?'],
  [1,18,19,5,'What can a witness see?','A deadly command and a long labour. Leave the orders with the teller. Read closely for what he says he actually saw in the monastery courtyard, and for what he has to take on somebody else’s word.'],
  [1,20,22,10,'A holy reputation','After the account of fame in Egypt watch the storyteller turn on the clergy at home. When a man thinks of returning to his wife and child, whose judgement of the thought do we hear? Whose judgement is missing?'],
  [1,23,25,8,'A book goes further than its author','At Carthage somebody has already got a copy. Try to follow the route of the Life. It has made an extraordinary claim on its readers. What interest might they have in saying Martin was greater than any man in Egypt?'],
  [1,26,27,6,'Whose Latin will do?','The choice of a witness leads to a difficulty about the way he speaks. Which matters more to his friends, how Gallus tells a story or where he was standing when it happened?'],
  [2,1,2,7,'What the deacon could see','Do the arithmetic of the clothes. When are there two poor men? Listen for the change from what everybody would have seen to what only a few say they saw at the altar.'],
  [2,3,4,9,'A road and a field','Stay with the men who have beaten Martin, then with the mother who brings him her child. Who has the authority to decide whether either meeting is over?'],
  [2,5,7,11,'The empress at table','An emperor has to be induced to stand up. A woman entitled to be waited on wants the freedom to serve. Consider what the men make of that freedom when they start to draw rules for other women.'],
  [2,8,10,9,'Bedding, a hare and a meadow','Straw on which Martin has lain is treasured. A hunted animal finds safety at the sound of his voice. By the time we reach the three patches of grass, the friends want us to see a whole account of human relationships in a field. Which use of the visible world is hardest to follow?'],
  [2,11,12,8,'She declines a visit','The first woman is discussed in her absence. The second finds a way to answer the bishop without opening the door. Who is entitled to decide what either woman’s vocation costs?'],
  [2,13,14,7,'Voices through a door','Ask what can be known by listening outside a room. Then follow Gallus into a very different claim about the time left to the world. The arrival of visitors interrupts him.'],
  [3,1,3,10,'A larger audience','Keep track of who comes to listen and who is kept out. As the stories multiply, how far does the name of Martin travel without the man himself?'],
  [3,4,6,8,'An unwelcome caller','In the middle of the night an official sends his servants to the door. The fate of a number of prisoners depends on whether they look outside. Why does the conversation turn so sharply towards the reliability of witnesses?'],
  [3,7,10,9,'A place where he could do no harm','Avitianus is still capable of cruelty elsewhere. What might it mean for a town to be safe in the presence of one particular person? Look out for the brief return to Martin’s hands at the altar.'],
  [3,11,13,10,'A signature withheld','Watch the clock. It is already night when Martin goes back to the palace. A decision about communion has to be made by morning. Does the angel on the road home tell Martin he was right?'],
  [3,14,16,9,'The man he could not dismiss','The dispute with Brictio reaches back to Martin’s youth in the army. Even allowing for the narrator’s account of demonic influence, what might it cost a bishop to go on living with a man who despises him?'],
  [3,17,18,5,'A grave on the way to Jerusalem','What started as a commission to spread Martin’s fame turns into a request to visit a grave. Hear the grief with which these friends leave one another. Why should the book end here?']
]
function dialogueReading(part:number,a:number,b:number,minutes:number):Reading{
  const n=[0,0,27,41][part]
  const span='Dialogue '+'I'.repeat(part)+' · '+(a===b?'chapter '+a:'chapters '+a+'–'+b)
  return {source:'mtD'+part,span,minutes,local:['gallus',n+a-1,n+b-1],anchor:webText('Chapter '+a+'.'),
    cue:a===b?'Read chapter '+a+' in full.':'Read from the start of chapter '+a+' to the end of chapter '+b+'.'}
}
export const dialoguesGuide:GuidePart[]=conversations.map(([part,a,b,m,title,pause])=>({
  movement:['','I · News from the desert','II · A disciple remembers','III · The bishop and the emperor'][part],
  title,pause,reading:dialogueReading(part,a,b,m)
}))


function visit(title:string,note:string,reading:Reading):Special{return {person:'martin',title,note,reading}}
function life(n:number,minutes:number,cue:string):Reading{
  return {source:'mart',span:'Chapter '+n,minutes,cue,local:['mart',n,n],anchor:webText('Chapter '+n)}
}
function letter(a:number,b=a):Reading{
  const start=letterGuide[a].reading
  if(a===b)return {...start}
  return {...start,span:start.span.split('–')[0]+'–'+letters[b][0].split('–')[1],minutes:letters.slice(a,b+1).reduce((t,x)=>t+x[1],0),
    local:['martEp',a,b],cue:'Begin with the quarrel at the last parish. Continue through the prayers at the bedside to the end of the letter.'}
}
export const martinVisits={
  'martin-boots':visit('Boots off at the end of the day','Sulpicius can just about make us smile at a master serving his servant. Read the sentence a second time for the chains. How much freedom does either of these men have?',
    life(2,4,'Begin with the two towns of Martin’s childhood. Read to the end of the account of his time as a soldier before baptism.')),
  'martin-pay':visit('A hand held back on payday','To take the money would be to promise a particular kind of service tomorrow. Martin would rather go out ahead of the soldiers unarmed. Keep both his scruple about fighting and the accusation of cowardice in play until the envoys arrive.',
    life(4,3,'Follow the distribution of the gift from the emperor to the final question about the way a battle might be won.')),
  'martin-altar':visit('A missing name','The bishop will neither join in nor immediately put a stop to a devotion sanctioned by his predecessors. What could a careful historian ask the older members of the community here? At what point would the historian have to stop?',
    life(11,3,'Read from the uncertainty about a burial place to the removal of the altar. Notice what the people standing beside Martin can hear.')),
  'martin-letter':visit('An unread letter','Try to picture an entire letter being put to use without a word of it reaching our ears. If a piece of cloth can keep a stranger alive, what might a page of handwriting carry of the person who sent it? The girl who was ill has no say in the account of what her father does next.',
    life(19,3,'Begin with Arborius and his daughter. Continue to the wounds of Martin himself. These are reports of cures.')),
  'martin-devil':visit('A promise to the accuser','The argument begins with people who want to begin again. Then Martin turns it upon his opponent. Attend to the little word “if”. How far does he trust the mercy of Christ, and how far does the story allow us to follow him?',
    life(22,3,'Read the whole chapter. Listen first for the people the devil wants sent away and then for the change of addressee.')),
  'martin-purple':visit('What the purple hides','At Amiens a scrap of damaged clothing proved enough. Here the claimant has made an impeccable entrance and the bishop can barely speak. Why should the absence of wounds count against him?',
    life(24,4,'Begin with the reports of rival claimants and continue through the account which Sulpicius says he heard from Martin himself.')),
  'martin-water':visit('What the host did after dark','The man who told us about a soldier cleaning someone’s boots now has to describe what it was like to have his own feet washed. Why does he remember it almost as a confession?',
    life(25,4,'Read the biographer’s visit in full, including the conversation about what Paulinus did with his property.')),
  'martin-fire':visit('The fire under the floor','The man who gave away a cloak is in danger because of the bedding he would rather do without. Compare the relief of the people outside with his own account of those first seconds of panic.',
    letter(2)),
  'martin-dream':visit('The subject reads the book','The man who wrote the account of a dream about a garment has his own dream about a piece of writing. Look at the two things Martin does before he passes out of sight.',
    letter(3)),
  'martin-aurelius':visit('The deacon is still too far away','In theory Sulpicius could stop writing. In practice there is a page to be filled, and he has to reckon with the time it will take for his friend to get here. Look at his reasons for keeping the letter open.',
    letter(5)),
  'martin-bassula':visit('A promise of discretion','Imagine being the person who gets this letter. You have just been accused of having the writer’s secretaries in your debt. How seriously would you take the request at the end of the joke?',
    letter(6)),
  'martin-condate':visit('One more journey','A quarrel among the clergy sends an ageing bishop on a journey he knows he may not finish. When his friends plead with him to stay alive, he seems to think the question is worth passing on to God.',
    letter(7,9)),
  'martin-loaf':visit('How many would it feed?','The Gallic listener doubts that even the angels can manage on the meal his friend has just described. Read for the joke and for the account of an economy in which a priest can find a use for clothes more readily than for money.',
    dialogueReading(1,3,5,8)),
  'martin-lion':visit('Another giver of clothing','A man who has been asked for help receives a pelt. The narrator can tell us both who fetched it and whom the man thanked. Can you see a kinship with the dream of the cloak at Amiens?',
    dialogueReading(1,15,15,4)),
  'martin-tunic':visit('The second poor man','The deacon has been given a straightforward errand. It would help if the man he is to clothe were still there. Before you read the account of the light at the altar, ask what the bishop is trying to keep dark.',
    dialogueReading(2,1,2,7)),
  'martin-hare':visit('Where the hare stopped running','Look at the distance between the hunter and the quarry when Martin intervenes. What sort of authority could extend to animals in pursuit, and why would he use it now?',
    dialogueReading(2,9,9,3)),
  'martin-knock':visit('A man asleep behind bolts','What wakes a man with power over life and death when the visitor cannot reach him? How does Sulpicius let the fear of the people waiting for morning reach us without telling their stories?',
    dialogueReading(3,4,4,3)),
  'martin-trier':visit('An hour in communion','This is the hardest judgement the friends ask us to make. Martin has identified a use of Church authority that he cannot accept. To prevent further deaths he will have to stand with the very men responsible.',
    {...dialogueReading(3,11,13,10),references:[['mtChronicle','The earlier trial · book II, chapters 50–51',webText('For Martin, being then settled at Treves')],halm(103),['mtBurrus','Burrus · Trier','d0e2644']]}),
  'martin-candes':visit('Out through the window','Gregory, a much later bishop of Tours, knows why the body came to his town. Set his story beside the stately procession in the letter to Bassula. In which account can you most clearly hear the competing claims of those who loved Martin?',
    {source:'mtGreg',span:'Book I · chapter 48',minutes:4,cue:'In Brehaut’s selections find Candes. Read the dispute and the night journey to Tours. The account comes from the sixth century.',anchor:webText('Saint Martin, bishop of Tours, departed this life at Candes')})
} satisfies Record<string,Special>
