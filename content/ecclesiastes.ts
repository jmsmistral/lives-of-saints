import {s,type Batch} from './batch.ts'
import {chapter,day} from './gregory-texts.ts'
import type {Citation,GuidePart,Reading} from './model.ts'

const preacher='Gregory of Nyssa'
const work='ecclesiastes-iv'
const title='Fourth Homily on Ecclesiastes'
const reader='gregory-nyssa'
const sources={
  ynSermon:s(title,preacher,'On Ecclesiastes 2.7–11. Greek with Latin in J. P. Migne, Patrologia Graeca 44, Paris, 1858, cols. 664–680. PDF pp. 348–356, about 58 MB. The Greek changes sides on each page.','https://archive.org/download/PatrologiaGraeca/Patrologia%20Graeca%20Vol.%2044.pdf','Free','Greek and Latin',day),
  ynRoom:s('Εἰς τὸν Ἐκκλησιαστήν · Homilies on Ecclesiastes',preacher,'Searchable Greek in Migne Reading Room. Check the letters against the scan. The fourth homily starts part of the way down column 664.','https://mignereadingroom.org/PG/44/in_ecclesiasten/616-754','Free','Greek',day),
  ynGno:s('In inscriptiones psalmorum · In sextum psalmum · In Ecclesiasten homiliae',preacher,'Gregorii Nysseni opera V, ed. Jacobus Mc Donough and Paulus Alexander. Brill, 1962. Greek with Latin introductions. CiNii Books catalogue.','https://ci.nii.ac.jp/ncid/BA72755568','Borrow','Greek',day),
  ynHall:s('Gregory of Nyssa, Homilies on Ecclesiastes · An English Version with Supporting Studies',preacher,'Ed. Stuart George Hall. Translation by Hall and Rachel Moriarty, pp. 31–144. Proceedings of the Seventh International Colloquium on Gregory of Nyssa. De Gruyter, 1993, viii + 440 pp. ISBN 3110135868. CiNii Books catalogue.','https://ci.nii.ac.jp/ncid/BA21171402.amp','Borrow','English',day),
  ynPreview:s('Gregory of Nyssa, Homilies on Ecclesiastes',preacher,'Ed. Stuart G. Hall. De Gruyter, digital issue listed in 2012. ISBN 9783110873184. Google Books record with contents and selected pages.','https://books.google.com/books/about/Gregory_of_Nyssa_Homilies_on_Ecclesiaste.html?id=wc8fAAAAQBAJ','Preview','English',day),
  ynContents:s('Contents · Gregory of Nyssa, Homilies on Ecclesiastes','Stuart George Hall, ed.','Contents only, pp. vii–viii. Translations and studies listed separately. PDF at the Hochschulbibliothekszentrum NRW.','https://digitale-objekte.hbz-nrw.de/storage2/2019/07/22/file_26/8573949.pdf','Free','English',day),
  ynMirrors:s('Mirrors of Death, Images of God: Likeness and Difference in Gregory of Nyssa’s Social Ethics','Thomas Breedlove and Alex Fogleman','New Blackfriars 105.3 (2024), pp. 265–280. Section 2 and notes 18–40. Cambridge University Press. DOI 10.1017/nbf.2024.12.','https://www.cambridge.org/core/journals/new-blackfriars/article/mirrors-of-death-images-of-god-likeness-and-difference-in-gregory-of-nyssas-social-ethics/90D1D13CE71F87526908098BE1B648A4','Free','English',day),
  ynFlint:s('Gregory of Nyssa and the Culture of Oppression','Kimberly Flint-Hamilton','Christian Reflection, Racism (2010), pp. 26–36. Center for Christian Ethics at Baylor University. PDF.','https://ifl.web.baylor.edu/sites/g/files/ecbvkj771/files/2022-11/RacismArticleFlintHamilton.pdf','Free','English',day),
  ynLxx:s('Ἐκκλησιαστής · Chapter 2','Septuagint','Greek text on The Septuagint. See verses 7–11, particularly the last two nouns of verse 8.','https://www.septuagint.bible/-/ekklesiastes-kephalaio-2','Free','Greek',day),
  ynEmpty:chapter('Ecclesiastes 1','ecclesiastes/1'),
  ynBirth:chapter('Psalm 7','psalms/7')
}

const limits='The limits of dominion'
const colour='A world turned to gold'
const birth='The children of money'
const joint='The way in'
const portion='My portion'
function lines(a:number,b:number,columns:string,minutes:number,lead:string,cue:string,...references:Citation[]):Reading{
  return {source:'ynSermon',work,anchor:'page='+(Math.ceil(parseInt(columns)/2)+16),local:[work,a-1,b-1],minutes,lead,cue,references,
    span:'Homily IV · '+(a===b?'Section '+a:'Sections '+a+'–'+b)+(columns.includes('–')?' · cols. ':' · col. ')+columns}
}
const guide:GuidePart[]=[
  {movement:limits,title:'The king’s pools',
    reading:lines(1,2,'664–665',3,
      'A king remembers his gardens. They needed water and he built pools. Now listen for the direct address. Somewhere in this list of acquisitions the preacher turns to a person who might be in the room.',
      'Begin at Confession. Stop when Gregory has split human nature in two. The numbers here and throughout are for this reading copy. In the scan look for ΟΜΙΛΙΑ Δʹ in the right column.',
      ['ncGardens','The list before it becomes an accusation · Ecclesiastes 2.4–7','25002004'],['ynLxx','The same list in Greek']),
    pause:'He could have counted the house, the vines and the people as so many instances of excess. Why does he have to stop here and ask where people come from?'},
  {movement:limits,title:'The price of a person',
    reading:lines(3,5,'665',3,
      'There is a buyer and a seller. Gregory wants to know what each thinks he is doing. Start with a pair of scales. By the time the auctioneer has finished, he will have put up the sea for sale.',
      'Read from the repeated claim to have acquired slaves to the two questions about the contract. Look for the moment when he changes his mind about what God can do.',
      ['taImage','The terms of the gift · Genesis 1.26–28','01001026'],['ynRoom','The Greek of the sale · col. 665','PG44-665']),
    pause:'If the last trace of the agreement vanished, what would have changed for the person sold? Must that person wait for the paper to disappear to be free in the sense Gregory means?'},
  {movement:limits,title:'One dust',
    reading:lines(6,7,'665–668',3,
      'Master is a name. Gregory asks what the name adds to the person who has it. When you come to the dust in which the two bodies are indistinguishable, keep reading. He has a question about the gold mixed up with the soil.',
      'Read the two lists, what happens to a body and what a king can exact. Stop at the collection of taxes.',
      ['ncGardens','The move from people and cattle to precious metals · Ecclesiastes 2.7–8','25002007'],['taImage','What the earth yields · Genesis 1.29','01001029']),
    pause:'The two men must both eat. One of them may have the power to decide how much the other has to live on. What does the word “gather” conceal in the king’s account of himself?'},
  {movement:colour,title:'Even the sand',
    reading:lines(8,10,'668–669',3,
      'For argument’s sake grant the lover of money everything he could wish for. It is worth trying to picture the result. What becomes of a valley when all of it is gold?',
      'Follow the gold from the mountains into someone’s keeping. Stop at the oath. Gregory has been careful to say who keeps some of the richest people alive.',
      ['ynSermon','The landscape at the foot of col. 668','page=350']),
    pause:'Try the argument from the other side of the exchange. The one who received bread is alive to tell the story. What has happened to the person who parted with the loaf?'},
  {movement:colour,title:'Gold in the dark',
    reading:lines(11,13,'669–672',3,
      'Someone objects. What about the colour? The answer begins delightfully and has a cruel turn. Gregory invites his hearers to look hard at a face marked by an injury.',
      'Stay with the exchange about light and jewellery until he asks the owners if they would like to change places with their gold.',
      ['ynSermon','The description of the face crosses to the right column of the next page','page=351']),
    pause:'Imagine that the person with the scar has been listening all this time. How far has Gregory followed his own argument about what is visible in another person?'},
  {movement:birth,title:'Hatred as midwife',
    reading:lines(14,15,'672',2,
      'One word will do a great deal of work. In Greek τόκος can mean a birth, the child born or the interest on a loan. Gregory is going to take the language of the money market literally.',
      'Begin with the curse and the comparison with murder. Read through the psalm and meet the three figures he brings to the birth.',
      ['ynBirth','Conception and birth · Psalm 7.15','23007015'],['taImage','What can multiply? Genesis 1.28','01001028']),
    pause:'Does anything in this family come into being by itself? What human acts disappear when a sum of money is said to grow?'},
  {movement:birth,title:'A loan with witnesses',
    reading:lines(16,18,'672–673',3,
      'The money had been put away. The owner swore he had none. Now Gregory catches him in the very act of bringing it out. What has changed his mind?',
      'Watch which way the hand moves. Read until the travellers can pass in safety. Between the loan and the robbers he will name the person the creditor has stripped.',
      ['matt25','Someone to clothe · Matthew 25.36–40','48025036'],['ynRoom','The contract and Christ · col. 673','PG44-673']),
    pause:'[At Amiens](#/read/martin) Christ wears a piece of a soldier’s cloak. Here somebody takes his clothes away in public. Which of the two acts is easier to mistake for a kindness?'},
  {movement:joint,title:'An argument he breaks off',
    reading:lines(19,21,'673–676',3,
      'The Apostle has supplied a root. Gregory gives us an abscess, a siege and a drinking party. Young people are dressed up to please the guests. Attend to the moment the preacher thinks he may be doing harm by describing it.',
      'From the praise of the Apostle to the bait laid by silver. Read the note on the people serving wine if you cannot find them in the English Bible.',
      ['scilKing','A root · 1 Timothy 6.10','62006010'],['ynLxx','The people who pour wine · end of Ecclesiastes 2.8']),
    pause:'For whose sake does he stop? Who at the feast might most have needed him to ask another question?'},
  {movement:joint,title:'Where a head can fit',
    reading:lines(22,23,'676',2,
      'No one was wrong to want a roof. Now a serpent has got into a joint in the wall. For a moment the whole sermon is a single picture.',
      'Follow the snake from head to tail. Read back to the house before deciding where the head first came in.',
      ['perEve','Where to look · Genesis 3.15','01003015']),
    pause:'When you made a home for someone, which pains did you take over what was beautiful? Can the person who came to live there help you judge what those efforts were for?'},
  {movement:portion,title:'The labour of enjoyment',
    reading:lines(24,25,'676–677',3,
      'Someone had to think up all these pleasures. The king tells us what his wisdom was busy doing. Listen for the change from the work to the man who did it.',
      'Begin with the two uses of “great”. Follow the word “portion” to the opening verdict of Ecclesiastes.',
      ['ncGardens','The king on his wisdom and his share · Ecclesiastes 2.9–10','25002009'],['ynEmpty','Back to Ecclesiastes 1.2','25001002']),
    pause:'Why call a pleasure a possession? If you remember an evening of delight, in what sense is it still yours?'},
  {movement:portion,title:'Writing on water',
    reading:lines(26,27,'677–680',2,
      'The preacher has given the king the very fullest possible enjoyment of what he chose. Now all he asks is what was left over. Follow the movement of a hand.',
      'Read from the king’s inspection of his work to the Amen. The next large heading in Greek is Homily V.',
      ['ncGardens','The last verse expounded · Ecclesiastes 2.11','25002011'],['ynSermon','The end, just above ΟΜΙΛΙΑ Εʹ','page=356']),
    pause:'One drop of water could erase the contract. Here a whole surface closes over the letters. The pleasure of owning someone might disappear without a trace. What of the marks it left on the other person?'}
]

const study:Citation=['ynMirrors','Two readings of the argument, and where to find the passages in Hall and Moriarty · Section 2 and notes 18–40','sec2']
const contract:Citation=['ynSermon','Image, auction, document · col. 665','page=349']
export const saleNotes:Record<number,[string,string,Citation[]]>={
  0:['Who is confessing?','The book speaks in the voice of a king in Jerusalem. He reports what he tried. That these first-person verbs amount to a confession is the preacher’s reading of them. [Gregory of Nazianzus addressing his bereaved parents](#/read/brother-caesarius-9) has another use for the list.',
    [['ncGardens','The king’s project · Ecclesiastes 2.4–11','25002004'],['avPsalm','Everything serves God · Psalm 119.91','23119091'],['ncDeath','The other Gregory · Oration 7.19','page=310']]],
  1:['The right to rule','God gives humankind rule. Try to find another human being among the creatures placed under it. Gregory takes the psalm’s “all things” just as seriously as the list that follows it. He also hears an echo between the word for the creatures without reason, ἄλογα, and the word λόγος. This can mean reason or the Word of God.',
    [['taImage','The gift · Genesis 1.26','01001026'],['nzMoon','What is placed underfoot · Psalm 8.7–9','23008007'],['nzFish','Green shoots · Psalm 104.14. The Greek can be heard as service.','23104014']]],
  2:['He thinks again','An obol and a stater are units of money. The person being priced has received a gift. Can even the giver take it back? Hear the slight hesitation, σχεδόν, “almost”. Gregory has caught himself at the very point of reserving a right to enslave for God. He appeals to what God has done in Christ for people who have actually given up their freedom.\n\nRead Romans 11 too. Paul is speaking about God’s fidelity to Israel. The preacher has carried the words about gifts into an argument about creation.',
    [contract,['nnRom','The people beloved on account of their ancestors · Romans 11.28–29','53011028'],['ncPaul','Freed from sin · Romans 6.17–18','53006017']]],
  3:['Sale of an island','If the owner goes with the estate, what must go with the owner of the earth? The absurdity of the auction grows out of a very high estimate of what God gave in Genesis. Then comes a saying of Jesus which puts the auctioneer out of work.',
    [['syRock','What can you give in exchange? Matthew 16.26','48016026'],contract]],
  4:['What the contract can do','Gregory does not say that a slave who can destroy the paper has secured freedom. He turns to the buyer and asks him to produce his title. His objection would stand even if the document were safe and the purchaser kind. How a household would be changed, what a freed person would live on and who would guarantee their freedom are questions he leaves open.\n\nRead the names and the gaps in [the will of Gregory of Nazianzus](#/read/gregory-will-3). Look also at [the membership of Macrina’s household](#/read/life-of-macrina-2). Her brother is the preacher here. Sharing a table can change a life. It cannot by itself tell us someone’s legal status.',
    [contract,study,['ntDw','The two Gregories read together · PDF pp. 3–5','page=3'],['ntMan','The girls in the will · Section 7, col. 392','page=202']]],
  5:['A kingdom and a hell','Gehenna is a name for hell. Any listener who thinks of the judgement of God as the place where the two will finally be put in their separate classes is in for a shock. Both must answer there. It is the very name “master” which is under judgement already. Compare the other Gregory’s account of [how the names arose](#/read/gregory-affairs-3).',
    [['ynSermon','The last questions · col. 668','page=350'],study]],
  6:['Greater sins?','Gregory has called owning people an affront to God. Why does he speak as though he were now approaching something worse? Give the word “root” its force. As the king names his acquisitions the preacher tries to reach back to the desire that made him want them. There will be a second contract.',
    [['scilKing','The root and those drawn away · 1 Timothy 6.10','62006010'],study]],
  9:['An oath that comes back','What could a man do with a sealed store of gold? Compare the last two verbs with the opening of [the passage about the loan](#/read/ecclesiastes-iv-7). The timing of the creditor’s change of heart should give him away.',
    [['ynSermon','The seal · col. 669','page=351'],['ynSermon','The purse · col. 672','page=352']]],
  11:['Where he asks us to look','He wants his hearers to see that expensive jewellery makes no difference to the body in pain. He can imagine the pleasure of the spectator and the pain of the injured person. Why is it so easy for him to assume he knows what the spectator will find ugly?',
    [['ynSermon','The description of eye and cheek · cols. 669 and 672','page=351']]],
  14:['One word for two kinds of increase','The Greek goes from the harm of interest, τόκων, to the very word τόκος, offspring. To hear both senses, try reading “the interest on gold” for “the offspring of gold”. Then give each of his three figures the job he has assigned her. Even the midwife is there. Notice that in the version of the psalm he has just quoted, labour comes before conception.',
    [['ynRoom','The first change of meaning · col. 672','PG44-672'],['ynBirth','Compare the sequence in the English psalm · 7.15','23007015']]],
  16:['He names the victim','Christ has entered an account of stealing from a traveller and lending to a person in straits. The money may be handed over in the most respectable circumstances. Witnesses are there. Gregory even lets us hear the good name given to the transaction. What would have to be true of the borrower for Christ to be the person stripped bare?',
    [['ynSermon','Look just before B for Χριστόν · col. 673','page=353'],['matt25','The king’s identification · Matthew 25.40','48025040']]],
  18:['Look for the cupbearers','The end of Ecclesiastes 2.8 reads quite differently in different traditions. Follow the singers to the end of the Greek verse below. The words starting οἰνοχο- give Gregory his people at the wine jug. His picture of who was dressed up for whose pleasure is an interpretation, and he does not tell us how much choice those serving had.',
    [['ynLxx','Greek · 2.8'],['ncGardens','Compare the end of 2.8','25002008'],['ynSermon','Singers and wine-pourers · col. 673','page=353']]],
  21:['A joint in a wall','In Greek the word ἁρμονία can name a joining. It has just occurred in the music at the feast. Here the way stones fit together gives him a way of imagining a soul. The first opening comes with something natural and necessary, the need for shelter.',
    [['ynRoom','The loose harmony · col. 673','PG44-673'],['ynRoom','The two joints · col. 676','PG44-676']]],
  22:['The head of the serpent','In Genesis the enmity is between the serpent and the woman, between his offspring and hers. The image of watching the head becomes instruction in the first movements of desire. Gregory’s claim about pleasure is severe. When you read [his description of the garden](#/read/gregory-nyssa), see what pleasure there allows him to discover about another person.',
    [['perEve','Head and heel · Genesis 3.15','01003015'],['macOriginal','An arbour made ready · pp. 46–49','p46']]],
  25:['Choosing wind','Here προαίρεσις is a choice or act of will. The Greek of Ecclesiastes pairs it with πνεῦμα, which can mean wind, breath or spirit. Compare the different way the English Bible expresses the futility of the undertaking. Gregory’s account of the people labouring at pleasure has given some weight to the word “choosing”.',
    [['ynLxx','προαίρεσις πνεύματος · Ecclesiastes 2.11'],['ncGardens','Read the end of 2.11 in English','25002011']]],
  26:['What does a sermon establish?','The preacher questions the very possibility of owning someone who bears God’s image. Nothing in that sentence tells us what his hearers did when they got home. Read the dispute about the scale of his claim before taking his words as a history of the Church. The king in the biblical story is in Jerusalem. The bishop preaching on it lived in the Roman world. For the further question of how to bring the text to bear on the history of racism in the United States, read Flint-Hamilton.',
    [study,['ynFlint','A reading from the United States · pp. 26–36','page=1'],['ntDw','Different judgements in Cappadocia · read from the discussion of Basil','page=2']]]
}

export default {
  sources,
  books:{[work]:{title,by:preacher,genre:'Own words',scope:'One complete sermon · 27 reading sections',art:'nyssa',
    note:'[Open the contract](#/read/price-of-a-person) and keep a finger there until you come to the second one. The first concerns the sale of a person. The other might be signed by someone with a reputation for being especially kind. Read the whole sermon for the connections between ownership, pleasure and the uses of money.',
    borrow:'For the rest of the series borrow Hall. The eight sermons come together before the essays. The fourth needs the list of royal possessions in Ecclesiastes 2 open beside it. Use the working English here to hear the argument with its insistent questions. For difficult turns of the Greek, especially the sudden changes of speaker, check against the published translation.',
    editions:[
      ['ynSermon','Greek opposite Latin. Start in the right column at the heading ΟΜΙΛΙΑ Δʹ. The section numbers in this reader are our own.','page=348'],
      ['ynHall','My choice for study. Look at pp. 73–76 on slavery, then compare the readings of the sermon by Lionel Wickham and Maria Mercedes Bergadá at pp. 177 and 185.'],
      ['ynContents','The translators and the two essays. Page 177 opens a study of the sermon. The translation is earlier.'],
      ['ynPreview','A second record to use for finding the book. The preview varies.'],
      ['ynGno','Look for GNO V in a research library. For the argument about ownership, ask for pp. 334–338.'],
      ['ynRoom','A search aid. Some readings are inaccurate, including the word for “voice” in the first paragraph.','PG44-664'],
      study,
      ['ynFlint','Read this essay alongside the sermon for what changed and what persisted in the history of racial oppression in the United States.']
    ]}},
  guides:{[work]:guide},
  extras:{
    'price-of-a-person':{person:reader,title:'A drop on the contract',reading:lines(3,5,'665',3,
      'In the account of his life in Ecclesiastes the king speaks of acquiring slaves. A bishop asks what price he paid. Listen for the moment when the preacher ventures to say what even God could hardly do.',
      'From “For I acquired” to the two questions about the contract. Keep the names of the coins in mind when you see them counted out.',
      ['ncGardens','The king’s claim · Ecclesiastes 2.7','25002007'],['nnRom','What God will not take back · Romans 11.29','53011029']),
      note:'The auction is imaginary. [Two unnamed girls in a will](#/read/gregory-will-3) are quite another matter. Their future is being decided by a friend of this preacher’s brother.'},
    'a-loan':{person:reader,title:'Quite suddenly, he has money',reading:lines(16,17,'672–673',2,
      'The lender had put his money away and sworn he had none. The word for interest in Greek can also mean offspring. That is how the preacher has arrived at an extraordinary picture of a man about to give birth.',
      'Read from the appearance of the purse to the name given to other people’s losses. What does the bait on the hook promise?',
      ['matt25','A person in need of clothes · Matthew 25.36–40','48025036']),
      note:'For a moment, see the man holding out his hand as a witness might see him. Then go back to [the oath he took](#/read/ecclesiastes-iv-4). What have you heard that his witnesses may have missed?'},
    'writing-on-water':{person:reader,title:'The letter that will not stay written',reading:lines(26,27,'677–680',2,
      'The king has enjoyed everything his eyes desired. The bishop thinks this is just the moment to ask the king what he has left.',
      'From the inspection of the work of his hands to the Amen. Watch how completely the hand does what it set out to do.',
      ['ynEmpty','The first verdict · Ecclesiastes 1.2','25001002']),
      note:'Listen to [the message in Macrina’s garden](#/read/gregory-nyssa). Something of what his sister did there has survived for Gregory to enjoy. Is his enjoyment there covered by what he says here?'}
  }
} satisfies Batch
