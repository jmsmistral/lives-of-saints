import {s,webText,type Batch} from './batch.ts'
import type {Access,GuidePart,Reading} from './model.ts'

const history='Eusebius of Caesarea'
const letter='The letter of the churches of Vienne and Lyon'
const book='lyon-letter'
const colloquium='Les Martyrs de Lyon (177)'
const historians='Jean Rougé and Robert Turcan, eds.'
const article='Seeing, Embodying, and Proclaiming Christ'
const source=(title:string,by:string,edition:string,url:string,access:Access='Free',language='English')=>
  s(title,by,edition,url,access,language,'2026-12-27')
const bible=(title:string,url:string)=>source(title,'New American Bible, Revised Edition','United States Conference of Catholic Bishops. For the context of the words recalled in the letter and for comparison.',url)

const lyonSources={
  blLakePdf:source('The Ecclesiastical History, vol. I',history,'With an English translation by Kirsopp Lake. Loeb Classical Library. William Heinemann, London and G. P. Putnam’s Sons, New York, 1926. University of Toronto copy. In Book V add 62 to the printed page. Greek on the left, English on the right.','https://archive.org/download/ecclesiasticalhi01euseuoft/ecclesiasticalhi01euseuoft.pdf','Free','Greek and English'),
  blNPPdf:source('The Church History of Eusebius',history,'Arthur Cushman McGiffert, tr., with Prolegomena and notes. Nicene and Post-Nicene Fathers, second series, I. Parker and Co., Oxford and Christian Literature Company, New York, 1890. Add 14 to the printed number.','https://archive.org/download/selectlibraryof01scha/selectlibraryof01scha.pdf'),
  blBNF:source('Je suis chrétien ! Blandine et les martyrs de Lyon en 177','Christians of Vienne and Lyon','The letter as transmitted by Eusebius. Preface by Philippe Barbarin. Parole et Silence, 2016. 111 pp., illustrated in colour. ISBN 9782889182787. Bibliothèque nationale de France, FRBNF45142482.','https://catalogue.bnf.fr/ark%3A/12148/cb45142482x','Borrow','French'),
  blIU:source('The Acts of the Christian Martyrs','Herbert Musurillo, ed. and tr.','Oxford Early Christian Texts. Clarendon Press, Oxford, 1972. lxxiii and 379 pp. ISBN 0198268068. Library holdings at Indiana University.','https://iucat.iu.edu/iub/851279','Borrow','Greek or Latin with English'),
  blHist:source(colloquium,historians,'Lyon, 20–23 September 1977. Colloques internationaux du CNRS 575. Paris, 1978. ISBN 2222022231. Bibliothèque nationale de France, FRBNF34607650.','https://catalogue.bnf.fr/ark%3A/12148/cb34607650v.public','Borrow','French, English, German and Italian'),
  blCNRS:source(colloquium,historians,'Éditions du CNRS, 1978. EAN 9782222022237. Publisher’s record. Look for the volume in a library.','https://www.cnrseditions.fr/catalogue/histoire/les-martyrs-de-lyon-177/','Borrow','French, English, German and Italian'),
  blLieu:source('What did Women do for the Early Church? The Recent History of a Question','Judith M. Lieu','Studies in Church History 49 (2013), pp. 261–281. Cambridge University Press. DOI 10.1017/S0424208400002187. The article opens on file page 2.','https://www.cambridge.org/core/services/aop-cambridge-core/content/view/DC14E7686E2D9547FD932C4150528C9B/S0424208400002187a.pdf/div-class-title-what-did-women-do-for-the-early-church-the-recent-history-of-a-question-div.pdf'),
  blEmb:source(article,'John Behr','International Journal of Systematic Theology 25.3 (July 2023), pp. 413–424. DOI 10.1111/ijst.12623. Open access at Wiley. The site may check your browser before opening the file.','https://onlinelibrary.wiley.com/doi/pdfdirect/10.1111/ijst.12623'),
  blBehr:source(article,'John Behr','University of Aberdeen Research Portal. Publication details and DOI. The portal may also check your browser.','https://abdn.elsevierpure.com/en/publications/seeing-embodying-and-proclaiming-christ/'),
  blPil:source('On the Feastday of the Lyonnaise Martyrs','Diocese of Great Britain and Western Europe · Russian Orthodox Church Outside Russia','Report of the pilgrimage with Bishop Irenei in Lyon, 2/15 June 2026. The three languages follow one another.','https://orthodox-europe.org/content/lyon-martyrs-pilgrimage-2026/','Free','English, Russian and French'),
  blOR:source('2 juin · Saints martyrs de Lyon','Orthodoxie.com','Names, notice from the Synaxarion of Hieromonk Macarius of Simonos Petras, and hymns in French. See the troparion for the Lyon martyrs, tone 1.','https://orthodoxie.com/2-juin-2','Free','French'),
  blAlle:bible('1 Timothy 4','https://bible.usccb.org/bible/1timothy/4'),
  blClothed:bible('Romans 13','https://bible.usccb.org/bible/romans/13'),
  blWitness:bible('Revelation 1','https://bible.usccb.org/bible/revelation/1'),
  blEcho:bible('Luke 1','https://bible.usccb.org/bible/luke/1'),
  blPeace:bible('2 Corinthians 2','https://bible.usccb.org/bible/2corinthians/2'),
  blFestival:bible('John 16','https://bible.usccb.org/bible/john/16')
}

function part(from:number,to:number,where:string,pages:string,minutes:number,cue:string,lead?:string):Reading{
  const span='Book V · '+where+' · '+(pages.includes('–')?'pp. ':'p. ')+pages
  return {source:'blLakePdf',work:book,local:['lyon',from,to],span,anchor:'page='+(62+Number(pages.split('–')[0])),minutes,cue,lead}
}

const gift='I · From Gaul to Asia'
const contest='I · In the city'
const end='II–IV · Further selections'
const past:[string,string]=['lyon-letter-10','Leave the violence here and read about a meal in prison']
const letterGuide:GuidePart[]=[
  {movement:gift,title:'From one bank of the river',
    reading:part(0,3,'Preface to I.6','405–409',6,'Begin with the change of bishop in Rome. Find the words of greeting and read to the comparison of suffering and glory.',
      'We have the passages Eusebius chose from a longer account. Read them all here in his setting, from the Preface of Book V to the end of chapter IV. Look out for his little acknowledgements of what he has left out. Later sittings describe torture in detail.'),
    pause:'The river is useful if you want to locate two cities. Keep it in mind. What might it mean to be forbidden even to be seen? Think of buying something you need for a meal.'},
  {movement:gift,title:'A man asks to be heard',
    reading:part(4,6,'I.7–13','409–413',5,'From the first attacks through the intervention of Vettius Epagathus to the account of the men and women on whom the two churches depended.',
      'The writer calls the ancient opponent of God the adversary. Watch for the title given to someone who takes the other side. There are assaults in the opening lines.'),
    pause:'Would you expect a man renowned for keeping the commandments to get quite so angry? When the letter comes to those who could not stand firm, listen for a change in the pronouns.'},
  {movement:gift,title:'What did the men confess?',
    reading:part(7,8,'I.14–19','413–415',5,'From the arrest of enslaved members of Christian households to Blandina’s reply. Stay with the last two words of her answer.',
      'There are allegations of cannibalism and incest, followed by an account of torture. At first everyone in the church is afraid. Later other people find themselves testifying in spite of themselves.'),
    pause:'The owner of a woman is in distress. The men taking turns to hurt her are quite unable to go on. Who has the strength left to speak on behalf of everyone else?',skip:past},
  {movement:contest,title:'A question from Biblis',
    reading:part(9,12,'I.20–31','415–423',9,'Follow Sanctus, then Biblis and the prisoners who cared for others, as far as the death of the bishop.',
      'These pages include graphic accounts of torture, the deaths of young prisoners and the beating of an old man. The letter hears a very different kind of answer to the charges from the woman it had already given up for lost.'),
    pause:'Biblis has already denied her faith. Listen to the detail of ordinary religious practice she brings up. How could anyone have known what she still carried with her?',skip:past},
  {movement:contest,title:'The two faces of the prisoners',
    reading:part(13,14,'I.32–37','423–425',4,'Read the unexpected result of a denial, through the two descriptions of the prisoners as they come out and on to the names of the first four called into the arena.',
      'The writers take us outside to look at two groups of people as they are led out in chains. They are sure they can see the difference between them.'),
    pause:'Try to hear the letter now from a cell among those who gave way. What hope do you have of belonging in the single wreath of flowers?',skip:past},
  {movement:contest,title:'An interval in the proceedings',
    reading:part(15,18,'I.38–46','425–429',6,'From Maturus and Sanctus to the very end of the paragraph about the Virgin Mother. Stop before the reply comes from the emperor.',
      'The first paragraph contains severe violence. Blandina is led back to prison. So is Attalus, for quite a different reason. In the account of the delay there is a painful image of the loss of a child.'),
    pause:'Two ways of giving back a name. A placard tells everyone in the theatre who Attalus is. What does it take to be able to say your own name again after a denial?',skip:past},
  {movement:contest,title:'What the crowd could see',
    reading:part(19,22,'I.47–56','429–435',7,'Begin at the imperial reply. Read through the signs of Alexander and the words of Attalus to the final judgement on Blandina by the spectators.',
      'This is the account of the executions, including the torture and death of a boy of about fifteen. You can leave it and go on to the story of the prisoners looking after one another.'),
    pause:'Compare the encouragement Alexander gives the prisoners with the help Blandina gives Ponticus. Who can see that something is happening between them? What divides the spectators from the people in the arena?',skip:['lyon-letter-9','Go to the second chapter, on those who had fallen away']},
  {movement:contest,title:'Six days and a river',
    reading:part(23,24,'I.57–63','435–437',4,'From the further cruelties to the last words attributed to those who hoped to abolish the resurrection. Stop before the numeral II.',
      'The people who write this cannot get permission to bury their dead. There is a description of what was done to the bodies.'),
    pause:'The Rhône is back. At the beginning it ran through two cities. Now it has carried away what the Christians would most like to have kept. Why would anyone think this a way to put God to the test?',skip:past},
  {movement:end,title:'The name the prisoners refused',
    reading:part(25,28,'II.1–8','437–441',5,'Read the second chapter, from the historian’s return to the letter through the question about Stephen to his own reason for making this selection.',
      'We are back among the living. There is brief mention of injuries. The prisoners are distressed at how people address them. Watch for the moment when keeping a name for Christ becomes a way of dealing with their friends.'),
    pause:'The letter dares to say which contest mattered most. What was threatening the life of the church? Turn back to the two groups of people led out in chains.'},
  {movement:end,title:'What Alcibiades ate',
    reading:part(29,29,'III.1–3','441–443',2,'The opening of III. Stop with the Holy Spirit as counsellor and the historian closing the subject, before the mention of Montanus.',
      'Two prisoners have a difference to resolve about the use a Christian should make of the good things of the earth. The revelation in this story comes to the other man.'),
    pause:'You could treat Alcibiades as a rule for yourself either before or after this incident and still miss the reason why his way of eating mattered. Who else is affected?'},
  {movement:end,title:'A letter of introduction',
    reading:part(30,31,'III.4 to IV.3','443–445',4,'From the controversy in Phrygia to the end of IV. Stop at the return to the name of the emperor.',
      'In the closing pages we hear about other letters. One was addressed to the very man whose name we read on the first page, the new bishop of Rome. Its bearer was a priest named Irenaeus.'),
    pause:'What might you have said first in recommending this man? In the final lines a list is within easy reach of the historian. Try hearing that confident invitation from our distance.'}
]

export default {
  sources:lyonSources,
  art:{
    'lyon-confession':{file:'lyon-confession.jpg',size:[1450,2282],title:'Blandina’s answer in Greek',maker:'Eusebius, Ecclesiastical History · Kirsopp Lake, ed.',date:'1926',collection:'Loeb Classical Library, vol. I, p. 414 · University of Toronto copy via Internet Archive · page rendered as JPEG',licence:'Public domain',url:'https://archive.org/download/ecclesiasticalhi01euseuoft/ecclesiasticalhi01euseuoft.pdf#page=476',checked:'2026-12-27',alt:'Greek type with a biblical reference in the margin. In the last few lines the word for a Christian woman begins with a large chi.'}
  },
  books:{
    [book]:{title:letter,by:'Christians of Vienne and Lyon, in Eusebius of Caesarea',art:'blandina',genre:'Testimony',scope:'The surviving account in its frame · Ecclesiastical History V, Preface to IV',
      note:'A community writes to tell another what happened to their friends. There are things they cannot bear to describe. There are things they find words for only by looking to the Scriptures. Our eleven readings take in the entire sequence Eusebius gives us here, including words from another letter. His fuller collection is lost.',
      borrow:'Choose Lake for a second look at a Greek word. For a short, separate volume in French, ask for Je suis chrétien ! The section numbers here follow Lake.',
      editions:[
        ['blLakePdf','Our text. Begin at p. 405. Read to the foot of p. 445. Open the preceding leaf for the Greek beside each English page.','page=467'],
        ['blNPPdf','For notes on the setting, including the attribution to Irenaeus, try McGiffert. V, Preface to IV is on pp. 211–219.','page=225'],
        ['blBNF','The letter in a volume of its own. Use this record to request the French edition.']]},
    'acts-of-the-martyrs':{title:'The Acts of the Christian Martyrs',by:'Herbert Musurillo, ed. and tr.',genre:'Testimony',scope:'Early accounts of martyrdom · Greek and Latin texts with translations',
      note:'Put the women of Lyon beside the two women in Carthage. Which of them do we get to hear in the first person? What do the writers know, or think they know, of the children in these stories?',
      borrow:'A useful single volume for comparing the texts. Ask for Musurillo in Oxford Early Christian Texts. For Lyon look on pp. 62–85. For the prison writing of Perpetua look on pp. 108–119. These are places to begin within a collection.',
      editions:[['blIU','Library record for the Clarendon edition. The notes in Judith Lieu’s article identify both passages.']]},
    'lyon-colloquium':{title:colloquium,by:historians,genre:'Commentary',scope:'Collected studies from the international meeting in Lyon in 1977',
      note:'If you want to stay in this one city for a while, look for the conference volume. Take along the question of what the opening and closing lines of the letter allow us to know about the people who wrote it.',
      borrow:'Request the 1978 proceedings, no. 575 in the conference series. The two links describe the same book. The papers are in several languages.',
      editions:[['blHist','The national library identifies the editors and the languages.'],['blCNRS','Publisher’s entry with the number for ordering.']]},
  },
  guides:{[book]:letterGuide},
  extras:{
    'lyon-advocate':{person:'blandina',title:'The interruption',
      note:'The governor has a much shorter question for Vettius Epagathus than the one Vettius would like to argue. Read the ending aloud. How many tenses does it take to say what has become of this man?',
      reading:part(5,5,'I.9–10','409–411',3,'Begin at the appearance before the governor. Stop when the writers tell us whom Vettius follows.',
        'Members of the church have been held for questioning. One young man, well thought of in the city, cannot endure the way the case is going.')},
    'lyon-biblis':{person:'blandina',title:'Biblis asks a question',
      note:'Only a few words of her argument survive. Where does Biblis get her evidence? Stay for a moment with the rule about blood, in which a woman keeps hold of the life she had been forced to disown.',
      reading:part(10,10,'I.25–26','419',2,'Just the paragraph about Biblis. Finish when she is counted among the martyrs.',
        'Among other things the Christians have been accused of eating children. Biblis has denied being a Christian. There is mention of torture and of the fear of hell.')},
    'lyon-physician':{person:'blandina',title:'The physician in the crowd',
      note:'A physician makes signs and to those who see him it looks like the labour of childbirth. Read the sentence about the Virgin Mother again. Where do you think the writers locate the moment of birth?',
      reading:part(18,19,'I.45–50','429–431',5,'Read the account of the delay before the emperor’s answer. End with the decision to send Attalus out again.',
        'Those who denied being Christians are to be examined again. The account includes an image of miscarriage, a severe judgement on some who stayed away and a description of executions.')},
    'lyon-alcibiades':{person:'blandina',title:'The bread and the water',
      note:'Consider [another difficulty with a fast](#/read/moses-smoke). For both men, discernment involves what another person can see. If there is any danger of harm from keeping a fast, seek care. No one has to wait for a revelation.',
      reading:{...letterGuide[9].reading,references:[['blPil','A fasting meal in Lyon today · end of the English account',webText('At the conclusion of the pilgrimage')]]}},
    'lyon-pilgrimage':{person:'blandina',title:'At the end of a pilgrimage',
      note:'What would we lose if the report stopped with the last prayer at the ancient sites? Someone has thought about what people will need afterwards. Whose name has this group of women taken?',
      reading:{source:'blPil',minutes:2,span:'Lyon · 2/15 June 2026',cue:'Read the four paragraphs under English. End with the return to the parish. Two other versions follow.',anchor:webText('On Monday, 2 / 15 June'),
        references:[['blOR','The French troparion · tone 1',webText('Tropaire des saints martyrs de Lyon')]]}},
    'lyon-sister':{person:'blandina',title:'Whose body do they see?',
      note:'Take the two essays back to the word “sister”. For Behr, the place from which the witnesses look matters. Lieu asks what the author can say about the strength of male bodies through the body of a woman. What in this one sentence resists being turned into a general statement about either sex?',
      reading:{source:'blLieu',minutes:9,span:'Blandina · p. 279',cue:'Read the middle paragraph on p. 279, beginning with the stake and continuing to the discussion of men writing about women. Includes torture.',anchor:'page=20',
        second:{source:'blEmb',span:'pp. 415–417',cue:'Start at Blandina on p. 415. Follow the comparison with the disciples on the road to Emmaus through p. 417. Wiley may check your browser. If the file will not open, take Lieu’s question back to I.41 in the letter.',anchor:'page=3'},
        references:[['blBehr','University record · publication details and DOI'],['blLieu','Notes 27 and 33 · the page numbers in Musurillo','page=12']]}}
  }
} satisfies Batch
