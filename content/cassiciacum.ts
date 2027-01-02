import {s,type Batch} from './batch.ts'
import type {Citation,GuidePart,Reading,Special} from './model.ts'

const date='2026-12-28'
const author='Augustine of Hippo'
const book='happy-life'
const witness='moKnoll'
const folios=[89,89,90,91,92,93,93,95,96,96,97,98,99,100,100,101,102,103,104,104,105,106,106,107,107,108,109,110,110,111,112,113,113,114,115,115]
const page=(p:number)=>'page='+(p+40)
const passage=(a:number,b:number,minutes:number,cue:string):Reading=>({
  source:witness,work:book,local:['beata',a-1,b-1],span:'De beata vita · '+(a===b?'Section '+a:'Sections '+a+'–'+b),
  anchor:page(folios[a-1]),minutes,cue
})
const atTable='First day · The baths'
const seeking='Second day · Still looking'
const meadow='Third day · The little meadow'
const letter='A dedication to Theodorus'
type Sitting=[number,number,number,string,string,string,string]
const days:Sitting[]=[
  [1,3,7,letter,'A light just outside the harbour',
    'Read the three ways of coming home and the danger waiting for all three at the entrance. Stop when the rock gives way.',
    'The mountain can call people back out of safety. What new pleasure in being good becomes possible as soon as I notice who is still at sea?'],
  [4,5,6,letter,'Give me your right hand',
    'Look for the moment he abandons his profession. Stop at the invitation to listen, before the birthday.',
    'He can tell you which star to sail by. He cannot tell you where to land. Listen to how little a man who can read Plotinus is ashamed to ask of his friend.'],
  [6,8,8,atTable,'Which dish?',
    'Take the roll call slowly. Follow Navigius’ uncertainty, Trygetius’ appetite and their hostess’s question about lunch. Stop at the two kinds of food.',
    'What has the state of your plate been able to tell you about the whereabouts of your mind? Monica has allowed for the possibility that it was very well fed elsewhere.'],
  [9,10,4,atTable,'The first objection',
    'Read from the second lunch to the two things they agree about wanting. Leave Licentius waiting for a menu.',
    'Augustine compares his mother to Cicero. Try the experiment the other way round. What will several sentences of Cicero add to the distinction she has just made?'],
  [11,13,6,atTable,'Take away the risk',
    'Follow the fortunate person, the three answers about God and the promise of something sweet. Stop before the proof.',
    'Safeguard every good thing I possess. Monica still has two questions for me. Can I ever have enough? And if I can, to what do I owe it?'],
  [14,16,7,atTable,'Some of the guests are not laughing',
    'Start with the argument about the sceptics of the Academy. Read to the end of the day. Watch the faces around the table.',
    'The host has noticed how little of his feast has been shared. Monica demands a plain explanation. Does her own last word leave anyone outside the circle?'],
  [17,18,5,seeking,'The youngest person present',
    'Return after lunch. Hear the three answers again and listen for what the boy makes of the word chaste. Stop at the apparent agreement.',
    'Augustine gives two alternatives. Does Adeodatus choose either of them? Keep his own verb for the last afternoon.'],
  [19,20,4,seeking,'The man nobody planned for',
    'Read the three short questions and stay for the objection from Navigius. Go as far as the aftertaste of the sweets.',
    'If God wants someone to look for him, can a person be doing exactly what God wants and still be without the very thing that makes for happiness?'],
  [21,22,4,seeking,'Can I be without him?',
    'Follow each small revision until they get up from the table. There is a gap in the Latin. The note at section 22 shows what one might have expected to hear.',
    'Monica separates having God from being without God. Augustine makes a further distinction. Which of their words for the seeker would you want someone to say of you?'],
  [23,25,6,meadow,'The buried man',
    'Begin under a clear sky. Work out why the date of a burial matters. Stop with the wise man’s unassailable will. Open the note on the body.',
    'Where has the body gone in the course of this argument? The older Augustine will be dissatisfied with the use to which he has put a perfectly sensible precaution.'],
  [26,27,5,meadow,'An unnecessary fear?',
    'Grant Orata everything he wants. Even let him keep it. Read to the outburst from Licentius.',
    'The woman who speaks last but one makes a discovery with the help of a question. What would we have called a need straight away if the man had been poor?'],
  [28,30,7,meadow,'Where does the darkness go?',
    'Notice what becomes of fear when the man is less intelligent. Follow the play of words until Licentius tries out a new one.',
    'Can a lack be quite real, enough to darken a whole room, without being another thing in the room? What kind of help would then be possible?'],
  [31,32,4,meadow,'Too much can be a need',
    'Begin with a joke about schoolmasters. Stop at the short line from a play. Keep an ear on the family of words around measure.',
    'A surplus of one thing can leave us desperately short of another. Where, in a day that was too full, was there too little?'],
  [33,34,4,meadow,'Hold to wisdom',
    'Listen for Adeodatus’ verb. Read on to the distinction between God having creatures and creatures having God.',
    'At first a mind seems to be holding itself in balance. What changes when Wisdom turns out to be someone it can hold to, someone begotten?'],
  [35,36,4,meadow,'A guest feeds the host',
    'Stay with the movement of the three questions, the line of a hymn and the joke about tomorrow. Stop when the company parts.',
    'Trygetius wants the meal repeated every day. What is the last gift the host can offer? When you like, [hear him reread his own book](#/read/beata-later).']
]
const guide:GuidePart[]=days.map(([a,b,m,movement,title,cue,pause])=>({movement,title,pause,reading:passage(a,b,m,cue)}))

function visit(a:number,b:number,m:number,title:string,cue:string,note:string):Special{
  return {person:'monica',title,note,reading:passage(a,b,m,cue)}
}
const after:Reading={
  source:witness,work:book,local:['beata-later',0,0],anchor:page(117),span:'Reconsiderations I.2 · on the birthday dialogue',minutes:3,
  cue:'Read the entry on De beata vita down to the opening words he quotes. It is printed immediately after the dialogue. Notice three regrets, then a problem with the copy on his desk.',
  references:[['moKnoll','The earlier position · Section 25','page=147'],['geGain','Face to face · 1 Corinthians 13.12','54013012'],['anCor15','The body raised · 1 Corinthians 15.42–44','54015042']]
}
function order(a:number,b:number,p:number,minutes:number,span:string,title:string,cue:string,note:string):Special{
  return {person:'monica',title,note,reading:{source:witness,work:'on-order',span,local:['ordo',a,b],minutes,cue,anchor:page(p)}}
}
const atHome:Citation=['moKnoll','The Latin behind the reading here. Printed pp. 89–116, with Augustine’s later notice on p. 117. The file opens at the dedication.',page(89)]
export default {
  sources:{
    moKnoll:s('De beata vita and De ordine',author,'Ed. Pius Knöll. CSEL 63. Vienna and Leipzig, Hölder-Pichler-Tempsky, 1922. Johnson reprint. University of Toronto scan. The file page is forty ahead of the printed number.','https://archive.org/download/sanctiaureliaugu00auguuoft/sanctiaureliaugu00auguuoft.pdf','Free','Latin',date),
    moDigit:s('De beata vita · encoded Latin',author,'Ed. Pius Knöll, CSEL 63. Text recognition and encoding by Jouve for the University of Leipzig, 2014. Open Greek and Latin, stoa0040.stoa034.opp-lat1. CC BY-SA 4.0. Raw XML.','https://raw.githubusercontent.com/OpenGreekAndLatin/csel-dev/master/data/stoa0040/stoa034/stoa0040.stoa034.opp-lat1.xml','Free','Latin',date),
    moOrder:s('On Order',author,'Tr. Michael P. Foley. St. Augustine’s Cassiciacum Dialogues 3. Yale University Press, 2020. 352 pp. Hardcover ISBN 9780300238532.','https://yalebooks.yale.edu/book/9780300238532/on-order/','Purchase','English',date),
    moOrder1:s('De ordine · Book I',author,'Augustinus.it. Latin with chapter divisions and headings.','https://www.augustinus.it/latino/ordine/ordine_1_testo.htm','Free','Latin',date),
    moOrder2:s('De ordine · Book II',author,'Augustinus.it. Compare especially the speaker change in II.23.','https://www.augustinus.it/latino/ordine/ordine_2_testo.htm','Free','Latin',date),
    moOrdDigit:s('De ordine · encoded Latin',author,'Ed. Pius Knöll, CSEL 63. Jouve for the University of Leipzig, 2014. Open Greek and Latin, stoa0040.stoa056.opp-lat1, CC BY-SA 4.0. Raw XML.','https://raw.githubusercontent.com/OpenGreekAndLatin/csel-dev/master/data/stoa0040/stoa056/stoa0040.stoa056.opp-lat1.xml','Free','Latin',date),
    moPilate:s('John 18','Gospel according to John','New American Bible, Revised Edition. USCCB. Jesus before Pilate.','https://bible.usccb.org/bible/john/18','Free','English',date),
    moAugust:s('De beata vita',author,'Augustinus.it, Latin in four chapters. A second text to compare in particular at the break in III.22.','https://www.augustinus.it/latino/felicita/felicita_testo.htm','Free','Latin',date),
    moFoley:s('On the Happy Life',author,'Tr. Michael P. Foley. St. Augustine’s Cassiciacum Dialogues 2. Yale University Press, 2019. 232 pp. Hardcover ISBN 9780300238525, paperback 9780300238587.','https://yalebooks.yale.edu/book/9780300238525/on-the-happy-life/','Purchase','English',date),
    moCUA:s('The Happy Life and three other early works',author,'Catholic University of America Press, Fathers of the Church. See the publisher’s list of contents. Ludwig Schopp is the translator named in the listing. E-book ISBN 9780813211053.','https://www.cuapress.org/9780813211053/the-happy-life-answer-to-sceptics-divine-providence-and-the-problem-of-evil-soliloquies/','Purchase','English',date),
    moStaat:s('Gillian Clark, Monica · An Ordinary Saint','Klazina Staat','Review in L’Antiquité classique 85 (2016), pp. 361–363. Copy at Ghent University.','https://backoffice.biblio.ugent.be/download/8511445/01JCG9AV1MMJASN7X87QMG0KRA','Free','English',date),
    moHymn:s('Deus creator omnium','Ambrose of Milan','Evening hymn. Thesaurus Precum Latinarum. Latin from the Liturgia Horarum, with an English version that leaves some verses untranslated. Look at the last Latin line.','https://preces-latinae.org/thesaurus/Hymni/TempusPerAnnum/DeusCreator.html','Free','Latin and English',date)
  },
  books:{
    'on-order':{title:'On Order',by:author,genre:'Testimony',scope:'Two books · De ordine · selected exchanges here',art:'monica',
      note:'Begin near the end of the first book. A mother comes into a conversation already in progress and the record of the conversation itself becomes the subject of a dispute. Why should her entrance be written down? In Book II there is a more dangerous question. If there is order in the government of the world, how can there be evil? Try holding on to what Monica says at II.23 while her son changes the subject to education. Read his own explanation for that change in the retrospective entry printed after the dialogue.',
      editions:[['moOrder','For a complete English reading choose Foley, the companion to his volume on the birthday party.'],['moKnoll','Latin of both books, pp. 121–185, followed by the author’s review on pp. 186–187. This is the text used for the five readings here.',page(121)],['moOrder1','First book in Latin. Start at the last chapter.','O_001_011_031'],['moOrder2','Second book in Latin. Begin with a backward glance at the birthday.','O_002_001_001'],['moCUA','A second English option in the four-work collection. The publisher lists it as Divine Providence and the Problem of Evil.']]},
    [book]:{title:'On the Happy Life',by:author,genre:'Testimony',scope:'A dialogue in three days · De beata vita',art:'monica',
      note:'A good book for two people to read aloud. Give one the host’s questions and the other every interruption. In November 386 the company at Cassiciacum near Milan included Augustine’s mother, his brother and his boy. The host is so pleased by a short argument against the sceptics that for some time he fails to notice the faces at the far end of the table. Try sections 14–16 first. Then see in section 27 who gives away his best answer.',
      editions:[atHome,['moFoley','For a sustained reading in English I would borrow Foley’s separate volume. Keep an eye on how he gives the word modus a place in the final joke. The English here is an independent working translation.'],['moCUA','For the same circle of friends in several conversations. Includes On Order, Against the Academics and Soliloquies.'],['moAugust','Compare the bracketed Latin at the end of day two.','BV_001_003_022'],['augNotes9','O’Donnell on the setting. Find Cassiciaco in the note to Confessions IX.5.','CB9C3S5']]}
  },
  guides:{[book]:guide},
  extras:{
    'beata-dish':visit(6,8,8,'A little dish at lunch','Begin when the family go to sit in the baths. Read through the distinction between two kinds of food.','A teacher invites two cousins who never learnt grammar. His mother can tell him something about the life of the mind from watching a pair of hands.'),
    'beata-want':visit(10,11,6,'Suppose he could keep everything','Start with the one thing everyone wants. Read through the first conclusion about having God. Listen for Monica twice.','See how far her son has to go to imagine a person of whom his mother will allow that he is happy.'),
    'beata-seeker':visit(19,22,7,'God and the one still looking','Read from the first question about what God wants to the end of the afternoon. A break in the text falls just before the day’s last question.','On the previous afternoon it seemed enough to say that the person who has God is happy. Try the formula on somebody who has given their life to looking for him.'),
    'beata-orata':visit(26,27,5,'The man with a good head','Follow the history of the fortunate Orata until the cry of Licentius. Look for someone who agrees with an argument and still asks a question.','At issue is a suggestion of Monica’s. Can we think of one instance of a person who is miserable but in no need at all?'),
    'beata-hymn':visit(34,36,6,'A line from an evening hymn','Take your time with the Son and the Father. When you come to the light, wait to hear what Monica calls upon the Trinity to do. Read until they part.','An argument about just measure has reached the measure that answers to no other. The party is still sitting outdoors. One of the guests knows a line by heart.'),
    'order-mother':order(0,3,142,8,'De ordine · I.31–33 and II.1','A woman in a book',
      'Begin when his mother walks in. Go on across the division between the books to the next meeting in the meadow. Stop before he addresses his students.',
      'The young men have been reproved for their rivalry. The record may make them blush even if only their friends see it. Now someone else would like to know what can go into a book.'),
    'order-justice':order(4,8,160,12,'De ordine · II.20–24','Was there ever a time when God was unjust?',
      'Follow Augustine and Licentius from a memory of the birthday to the schoolmaster and his pupil. Read Monica at the end of section 23 twice. The note explains a passage in brackets.',
      'If justice means giving everyone their due, did God have to wait for the first wrongdoer in order to be just? One student tries an example from Roman politics. Another finds that he may have made God responsible for evil.'),
    'order-sounds':order(9,9,178,3,'De ordine · II.45','How an African sounds in Italy',
      'Read the one paragraph addressed to his mother about learning to speak correctly. Stay for what the eloquent can keep.',
      'He has been leading his listeners through a formidable course of study. There is one subject about which he can speak with particular feeling.'),
    'order-ask':order(10,10,183,3,'De ordine · II.52','What he asks her to ask for',
      'Read from the need to live well through the address to Alypius. Then follow the qualification in the note.',
      'Augustine has been describing the beauty which he hopes the company will be able to see. He needs someone to pray for him. He will later regret one of the reasons he gives here.'),
    'order-heard':order(11,11,186,5,'Reconsiderations I.3 · on the two books of De ordine','Does God hear sinners?',
      'Read the whole notice on the dialogue. Near the end, pause when he recognises the speaker in the Gospel. Finish with the words addressed to Zenobius.',
      'The older man is suspicious of the weight he once gave the liberal arts. Watch him put one of the arts to use. He notices who it was who actually said something in a text he knows well.'),
    'beata-later':{person:'monica',title:'The body too',note:'Many years later, looking back over what he has written, Augustine discovers a break in the text. There is also something he wishes he could change in a part of the book he can read perfectly well.',reading:after}
  }
} satisfies Batch


type Note=[title:string,text:string,...witnesses:Citation[]]
const notes:Note[]=[
  ['A questionable beginning','The Latin begins with an if. The person writing this defence of philosophy is not at all sure that reason and a good strong will would have brought him here. Keep a finger on the list of possible causes. He will return to the name he gave one of them. See [his later notice](#/read/beata-later).',
    ['moDigit','Leipzig transcription · XML'],['moKnoll','The later notice in Latin',page(117)]],
  ['What one can wish for a friend','This is a startling use of the first person plural. Would we really ask for a storm in somebody else’s life? The writer is about to tell us what happened in his own. He has much better grounds for speaking of that.'],
  ['Good directions from an envious guide','Someone on the high ground can give excellent instructions to a new arrival for the wrong reason. The directions still work. So a book that helped me find the harbour need tell me very little about the spiritual state of its author.'],
  ['Three sorts of light','Watch the bright mountain, the light these men would worship and the sun in section 35. His objection to a bodily picture of God will cost Augustine some of his most familiar ways of thinking. For the earlier attractions of the Manichees go to Confessions III.10. For the chest pain read IX.4.',
    ['augNotes3','The invitation of the Manichees · III.10','CB3C6S10'],['augNotes9','His decision about teaching · IX.4','CB9C2S4']],
  ['Second place','Fortuna secunda is favourable fortune. He turns the compliment into a little joke about the place Fortune occupies in a good man’s life. In his review of this book he objects both to the frequency of her name and to the extent of his compliment.'],
  ['Who is in the room?','The Ides in November fall on the thirteenth. The company has gone out to Cassiciacum after Augustine gave up teaching in Milan and before his baptism. Listen to how he speaks of Adeodatus. In the later account at Confessions IX.14, he already knows how short a life the boy had.',
    ['moFoley','The occasion · Yale’s description'],['augNotes9','Cassiciaco · IX.5','CB9C3S5'],['augNotes9','Adeodatus · IX.14','CB9C6S14']],
  ['Leave a little room','They have established that Navigius is alive. Then watch how quickly his brother moves from life to soul. Navigius does him a service by insisting that a pair of things you know you have need not be the whole of what you are.'],
  ['Two accounts of lunch','Monica asks about attention. Her son goes on to ask what deserves attention. It matters to her answer that the mind actually takes something in. A crowded day of preoccupations might still be a fast.\n\nThe derivations are part of Augustine’s argument. Keep the sounds of frux and frugalitas together. The English “thrift” can suggest saving things up. He means something that bears fruit and will have to explain that difficulty even in Latin at section 31.'],
  ['Hungry or full?','The question whether they have room for more has a history of a few minutes. If Trygetius’ thoughts at lunch were nourishing, he has already eaten twice.'],
  ['A great man','Tullius is Cicero. The words here are part of the evidence for his lost Hortensius. Read the compliment that follows without smoothing it out. These men can admire a woman’s mind so much that they imagine a man sitting with them. Who is in a position to say what is missing from her speech?'],
  ['A necessary step to try for yourself','They need something they cannot lose. They agree that God abides. Does it follow yet that someone who has God is happy? What if a person is quite capable of letting go? The last day will take up the question from the other direction.'],
  ['The youngest speaker','The short answer comes from Adeodatus. Before asking what the boy means, notice what the narrator does. He goes back round the room for the two opinions that were never volunteered.'],
  ['The other conversation','The Academics in this book are philosophical sceptics. Can wisdom be found in going on looking for the truth even if one cannot be sure of finding it? Augustine says he wrote this dialogue in the midst of his books on that very dispute.',
    ['moKnoll','His account of the sequence · p. 117',page(117)]],
  ['Honey from Hymettus','Knöll marks a further debt to the Hortensius here. The taste that catches at the palate is also the sharp little conclusion of a proof. Licentius would like to share even his moment of assent with an absent friend.'],
  ['What the record can tell us','Augustine says both the denial and its retraction went down. He does not give us the notes. We have his finished book, in which a young man trying to keep an open mind can scarcely open his mouth in safety.'],
  ['A laugh at someone’s expense','Caducarii. The author himself explains the local term for people who fall in a seizure. The joke seems to play on the instability of the sceptics. Even Navigius will repeat it. We need not take up a word which turns another person’s illness into a joke.\n\nNotice too the one thing he has kept out of this very full story of a discussion. We never get the explanation he gave the people who did not know the subject. We know who made him give it.'],
  ['Who gives the food?','Somebody has been providing the meal even when they were too busy to sit down to it. If what is good can be given before I know to ask for it, what is a desire to know God evidence of?'],
  ['The boy’s word','Augustine describes two ancient uses of a religious term. This passage offers no way to diagnose an illness or judge another person’s state of soul. For the boy, chastity is about what has a claim on the whole attention. His father will borrow this language in section 33.'],
  ['A small addition','Propitium means favourable or well disposed. “On his side” is meant to catch how little, in the exchange, she needs him to add. Notice what she will and will not give up in section 21.'],
  ['A good objection from the wrong side','Their argument against the Academics depended on denying happiness to anyone who had yet to find what he sought. Navigius was especially pleased with it. He is also the first to notice what happens to it if a seeker has God’s favour.'],
  ['The order of the gifts','She tries out the possibility that we can seek God with God already present, even before we can count ourselves among his friends. He asks whether a person could seek at all without being favoured. At the end of this paragraph you can have the favour while still wanting the happiness.'],
  ['Six stars in the print','At p. 106 line 7 Knöll marks a gap. In the English, the words on either side are left unattached. The Latin at Augustinus.it supplies in brackets the sense “has God on his side, the one we said was not yet happy since he was still looking for God”. Compare the apparatus at the foot of the printed page.\n\nThat would make sense of the immediate problem. It would still leave us asking when Monica made the remark her son is about to attribute to her. Augustine reports damage to his own copy, without telling us exactly where.',
    ['moAugust','Compare the brackets in III.22','BV_001_003_022'],['moKnoll','His words about the copy · p. 117',page(117)]],
  ['Where did she say that?','Look back at section 11. There is a clear link there between always being in need and being miserable. It is quite a step from saying that about one person to saying the two things are identical. The broken text at section 22 gives us a reason to hesitate before we put that step into her mouth.',
    ['moKnoll','Monica’s earlier intervention · p. 98',page(98)]],
  ['Try yesterday instead','Imagine somebody buried yesterday. Not buried a year ago, certainly. Alive? To prove the converse they need more than the agreement that the two alternatives exhaust the field. One can still ask about that agreement itself.'],
  ['What about the body?','Read [the later Augustine](#/read/beata-later) before borrowing this argument in a sickroom. Even here the wise person accepts help and takes pains to avoid suffering. Later he objects to lodging happiness in the mind alone while the body is still vulnerable. The word he needs then is resurrection.\n\nThe two lines of advice come from comedies of Terence. Knöll identifies Eunuchus 761 and Andria 305–306 and notes differences in wording.',
    ['moKnoll','Terence in the lower margin · p. 108',page(108)],['anCor15','Corruptible and incorruptible · 1 Corinthians 15.53','54015053']],
  ['How to read the example','They do not know whether Orata wanted more. Augustine says so and asks them to suppose he did not. The point is to give the case against Monica as much strength as possible.'],
  ['The argument she nearly granted','Listen to the hesitation. It is possible to accept another person’s reasoning and still suspect that the thing itself is getting away from you. The move here is to ask what might be missing that would never turn up in an inventory of possessions.'],
  ['Remove even the fear','Licentius had left Orata vulnerable to the thought of loss. Take away even that. If he sleeps well because he has failed to notice what is happening, how much have we wanted for him in wishing him peace of mind?'],
  ['Nakedness has no legs','This is a way into what a theologian can mean by privation. Real harm can consist in the absence of something that ought to be there. No extra substance has to move in. Bringing a coat to someone cold makes the point about as well as a definition.'],
  ['A word short','It is quite possible to be rich in words for lack and poor in words for the good. Give the schoolboys their moment here. The term Licentius risks is one of the last words the host will need.'],
  ['A provision in the joke','He is prepared to listen to his friends as oracles when their minds are turned towards God. The people who might correct their choice of vocabulary include the teacher who has asked them the question.'],
  ['Fullness and overflow','A measure here is what makes fullness possible. It could ask for more or for less. The Latin joke about wealth depends on the sound of opulentia and a verb for giving help. The closing line comes from Terence’s Andria.'],
  ['One pair of arms','In section 18 a boy said that the chaste person holds to God alone. Here the mind can clasp deceptive images to itself with a weight that takes it straight to the bottom. The danger is very close to what was most promising about its love.',
    ['moKnoll','The boy’s sentence · p. 103, lines 24–25',page(103)]],
  ['Begotten and known','Wisdom has become a name for the Son. Follow the two verbs with care. Truth receives being from Measure. We come to know Measure by Truth. There is no interval in which the Father is waiting to have a Son.\n\nThe margin of p. 114 points to John 14.8 for “I am the truth”. The words are in verse 6. By verse 8 Philip is asking to see the Father.',
    ['xeniaCor','Paul on Christ the wisdom of God · 1 Corinthians 1.24','54001024'],['avStJohn','The way, the truth and the life · John 14.6','51014006']],
  ['Foue precantes, Trinitas','The end of the evening hymn Deus creator omnium. Fovere can mean to warm, to shelter or to cherish. The hymn has already asked that faith may know no darkness. Here a woman makes a petition out of the threefold movement her son has been describing.\n\nAfter her death Augustine will recall the beginning of this same hymn. It is the morning after a night’s sleep. [Read what he remembers](#/read/confessions-69) and consider what listening to the end of it here has added.',
    ['moHymn','The whole hymn in Latin · last line'],['augNotes9','O’Donnell on the opening verses · IX.32','CB9C12S32'],['geGain','Three things that remain · 1 Corinthians 13.13','54013013']],
  ['How often?','Hoc modo can simply mean “like this”. The wish is that Augustine should feed them like this every day. His reply turns modo back into the measure they have been speaking of all afternoon.\n\nHere the book ends. In [a later entry on this dialogue](#/read/beata-later) its author reopens the question of when we can be happy.']
]

export const beataNotes:Record<number,[string,string,Citation[]]>={}
for(const [i,[title,copy,...links]] of notes.entries()){
  const p=folios[i]
  beataNotes[i]=[title,copy,[[witness,'Latin · p. '+p,page(p)],...links]]
}
export const reviewNotes:Record<number,[string,string,Citation[]]>={
  0:['What he keeps','He still thinks a happy life is perfect knowledge of God. Ask who will know God. The answer requires a human being with a body. When Monica said they could be led there, she left room for a journey. [Hear the end of the dialogue](#/read/beata-hymn).',
    [[witness,'Latin · p. 117',page(117)],['moDigit','Leipzig transcription · XML']]]
}


const orderEntries:[number,string,string,...Citation[]][]=[
  [142,'An ear for the genre','She has heard these books read. Her objection assumes a memory for who is allowed to speak in them. Listen too for Augustine’s opinions about rank. The cobblers come into the argument only after he has assured us of the good families of his friends. In reviewing this book he will regret what he said about the virtue of some philosophers.',
    ['moOrdDigit','Leipzig transcription · XML'],['moOrder1','Another Latin text · I.31','O_001_011_031'],['moKnoll','His earlier rebuke · I.30',page(141)]],
  [143,'One word too many?','He makes a great deal turn on “this” in the answer to Pilate. In [his later review](#/read/order-heard) he can see other ways of understanding the words. Set his claim about his mother’s freedom from fear beside [the account at Ostia](#/read/monica).',
    ['scColoss','A warning about philosophy · Colossians 2.8','59002008'],['moPilate','Pilate’s question · John 18.36','51018036']],
  [144,'A full set of tablets','Euomenda on line 19 suggests vomiting. The word keeps something of its physical force after the complaint about his stomach. Earlier one of the students would have been quite pleased to have some of the writing rubbed out. Compare the end of section 30.'],
  [145,'A place already earned','Read [the contribution he had not foreseen](#/read/beata-orata) in the birthday dialogue. Watch the small reservation about her time. What other demands on it might a day in the country have made?',
    ['moKnoll','The answer about Orata · De beata vita section 27',page(149)]],
  [160,'The question that travelled','In [the birthday discussion](#/read/beata-seeker) it was Monica who distinguished having God from being without him. In this exchange with Licentius, it is God who has the person. Does the change make room for a different answer?'],
  [160,'What did the writing save?','The point of a stylus can keep for a student the part of the discussion he was too absorbed to hear. Think back to the interruption over [writing down a woman’s entrance](#/read/order-mother). A different reason for keeping the record has just come to light.',
    ['moKnoll','The earlier answer of Trygetius · II.11',page(154)]],
  [161,'A comparison with limits','It is Trygetius who treats the executions as an example of justice. Try his distinction between possessing a virtue and having occasion to exercise it on a less contentious example. Would an honest person need somebody to offer a bribe?'],
  [162,'Two different claims','The square brackets follow Knöll. See the lower margin of p. 162 for the absence of the passage in several witnesses. Compare the different presentation at Augustinus.it. No name has been supplied here for the speaker of these lines.\n\nToward the end, Monica distinguishes the coming of evil from the justice that sets it in order. One can trust that God can set right what someone did to me without believing that the wrong was God’s doing. Her son still wants to know whether anything can fall outside divine order.',
    ['moOrder2','The disputed passage · II.23','O_002_007_023'],['moKnoll','Monica enters the argument again · p. 163',page(163)]],
  [163,'A change of question','His own disturbing example of a teacher who should be restrained is supposed to show the absurdity of trying to teach the advanced lesson first. He is about to embark on a programme of education. Hear him [account for the turn](#/read/order-heard) in the first paragraph of his review.'],
  [178,'Two sorts of confidence','One can be sure of the rules one has learnt and quite unsure how one will sound. And a native speaker can feel quite sure for a different reason. Ask what she might have known about the life of language from outside the profession that was once her son’s livelihood.'],
  [183,'A sentence he could not leave alone','If you have put off praying until your life is good enough, please read on. In [his later notice](#/read/order-heard) Augustine quotes his own words here and objects to their implication. The words he had heard in John’s Gospel belonged to someone who was still finding out who Jesus was.',
    ['arsJn','John 9.31 and 35–38 · the speaker and his question','51009031'],['moKnoll','The review · p. 187',page(187)]],
  [186,'The order of knowing','In John 9 the man can see long before he can identify the one who gave him sight. His confidence about whose prayer God hears belongs to the interval between the two. In the dialogue [Augustine asked his mother](#/read/order-ask) for something very like that first gift, a desire to see.\n\nThe last line of the Latin names the book and its recipient. Compare the opening in the same edition. There it begins Ordinem rerum, Zenobi.',
    ['arsJn','The question put to the man after he was cast out · John 9.35','51009035'],['scRev21','A new heaven and a new earth · Revelation 21.1','74021001'],['moKnoll','The opening · p. 121',page(121)]]]
export const orderNotes:typeof beataNotes={}
for(const [i,[p,title,copy,...links]] of orderEntries.entries()){
  orderNotes[i]=[title,copy,[[witness,'Latin · p. '+p,page(p)],...links]]
}
