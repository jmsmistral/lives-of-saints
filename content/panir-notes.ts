import {webText} from './batch.ts'
import type {Citation} from './model.ts'

const page=(n:number):Citation=>[n<=184?'syPre':'syCos','German · p. '+n,'page='+(622+n)]
const editor=(n:number):Citation=>['syAnKey','Lietzmann · p. '+n,'page='+(622+n)]
const ms:Citation=['syBLpanir','The catalogue · item 2 on 130b',webText('Fol. 130b')]
const interest:Citation=['syGv','Amit Gvaryahu · near notes 60–67 · access varies']
export const panirNotes:Record<number,[string,string,Citation[]]>={
  0:['Who is speaking?','A London book opens the precepts with the title Mar, “lord”, and the sound of a lion. The speaker gives his name. The warning reaches us through a sixth-century copy, followed here through Heinrich Hilgenfeld’s German. Later in Amos the prophet is himself under compulsion to speak. Does the lion frighten only the listeners?',
    [ms,['syLion','Amos 3.8','38003008'],['gregoryTravel','The command to love · Luke 10.27','50010027'],page(180)]],
  1:['Even a trifling word','Try hearing two sayings in Matthew, one about what we fear and one about what we say. The letter moves from the prospect of answering for a word to the very solid thing you put on the pan of a scale.',
    [['towns','Matthew 10.28','48010028'],['perMother','Matthew 12.36','48012036']]],
  2:['Who is to blame?','There is no date or place here. An earthquake is a conjecture made in the 1908 edition. When Jesus speaks of a tower that killed eighteen people, he refuses the inference that they were more guilty than the survivors. The people still alive have a question to ask of themselves.',
    [editor(214),['syPCanon','The first text under Подлинные','part_19'],['tatevTower','Luke 13.1–5','50013004']]],
  4:['A whole town cries','The Nineveh of Jonah covers even the animals in sackcloth. The king asks people to give up the violence in their hands. Here the town has become one body capable of washing itself with its own tears. When you reach the letter of [a village writing in the first person plural](#/read/panir-7), ask who gets to speak for the body.',
    [['syNine','Jonah 3.8–10','40003008'],page(181)]],
  5:['The next line in Job','The king turns to a wall. Mercy turns towards a man who has turned his face away from the room. Then comes the tree. Read one more verse in Job than the preacher gives us. Job can imagine the tree living again. About a human being he has a question.',
    [['syKing','Isaiah 38.1–5','29038002'],['syTree','Job 14.7–14','22014007']]],
  6:['A question in the footnote','The 1908 volume asks where this saying comes from. Try the words spoken to Jeremiah at the potter’s house. A threat of destruction can have a different ending if the hearers change their ways. In the next breath even a promise to build can be withdrawn. What would fidelity on the potter’s part look like if the clay could answer?',
    [page(182),['syClay','A close parallel · Jeremiah 18.7–10','30018007']]],
  8:['A day’s pay and a difficult word','Leviticus brings wages and weights into the same chapter. Hilgenfeld puts a question mark by “just” and wonders whether the strange “vessels” has something to do with Paul’s language in 1 Thessalonians. See the translators’ note on verse 4 there. It would be unsafe to turn that guess into a charge against any group of people.',
    [['syLe19','Leviticus 19.13','03019013'],['syLe19','Leviticus 19.35–36','03019035'],page(182),['ketPaul','1 Thessalonians 4.4 and note','60004004']]],
  9:['How much is a yes worth?','The prohibition here is against using God’s name for a lie. In Matthew the demand goes further. [Another account of Symeon](#/read/stylite-5) puts the saint’s own name at people’s disposal when pressed for an oath. Read that one with some caution.',
    [['philMatthew','Matthew 5.33–37','48005034'],editor(252)]],
  11:['Half a hundredth','Half of one per cent each month. Six on a hundred over twelve months without compounding. It matters that God’s blessing is promised to someone charging interest. For the force of that surprise read Deuteronomy, then the last sentence about a loan in [the Syriac Life](#/read/telneshe-20). Amit Gvaryahu draws attention to what has happened to the blessing.\n\nThe letter is evidence of pressure to change terms in one setting. It cannot tell us how often the terms held. Attend too to the person who cannot repay. In the psalm, the line about default has a second half.',
    [page(183),editor(252),interest,['syKin','Deuteronomy 23.20–21','05023020'],['syNeighbour','Sirach 29.1–3','28029001'],['philPsalm','Psalm 37.21','23037021'],['doBeam','Luke 6.34–35','50006034']]],
  12:['Where would you end the letter?','The two short commands about strength and love reach the end of Paul’s long letter to Corinth together. Read the last one over what precedes it here. Then try it over what follows.',
    [['syWatch','1 Corinthians 16.13–14','54016013'],page(184)]],
  13:['His dead','The German has a possessive and a plural. The sanction reaches a household. A person who has never borrowed or lent anything might be denied burial. Notice the small difference when [the priest writes back](#/read/panir-8). The words there refer to accompanying the dead.',
    [page(184),page(187),['syTobit','Tobit 1.17–20','17001017']]],
  14:['The head of God','In Matthew it is your own head you must not swear by. Here one danger is speaking of the three as though divided. The words in angle brackets are supplied in the German edition. The village will carefully name all three in a single oath.',
    [['philMatthew','Matthew 5.36–37','48005036'],page(184),editor(252)]],
  15:['A change of handwriting','In London the words asking the brothers’ prayer after the doxology are smaller. This last voice need not be the man whose name we heard at the beginning. To hear one answer to the instructions we have to change libraries.',
    [ms,['syPeace','Compare Philippians 4.7','58004007'],['syPanir','In the other book · 77r']]],
  16:['The weight of our conscience','The copy of the Life in Rome has the village’s answer in place of the instructions. Read it as evidence of what the writers believed they had been asked to do. We cannot be sure that they had the precise words in London. The greeting makes the holy man into the stone that holds him up. Listen for the order of Paul’s three enduring things.',
    [['syPanir','The start of the address · 77r'],['syHV','Boero on the making of this book · p. 324','page=6'],editor(214),['geGain','1 Corinthians 13.13','54013013']]],
  17:['What a farmer can do','Paul can plant, and Apollos can water. To whom does Paul give the growth? Cosmas calls Symeon a priest and speaks of pain persuading God. A greeting like this tells us little about formal ordination. It would be cruel to use it to urge a sick person to suffer more. We can ask a different question about intercession. How much of another person’s distress can I carry in my body, even in an hour spent sitting beside them?',
    [page(185),['taPay','1 Corinthians 3.5–7','54003005'],['dvMatt','A house on rock · Matthew 7.24–25','48007024']]],
  19:['The other Simeon','John has Jesus give Simon the name Cephas. In Matthew he speaks of building a church on rock. Now hear which of these images the village has chosen to put into a letter to another Simon standing on stone. The first person in the village we can actually name is very near the end of this sentence.',
    [['syKepha','John 1.42','51001042'],['syRock','Matthew 16.18','48016018'],page(186)]],
  20:['Friday comes first','The instructions put the day of resurrection first and the day of crucifixion second. Here the order changes. Each pair stands beside a demand for fair dealing. What belongs to the keeping of a holy day if the people who gather for it go straight back to using two sets of scales?',
    [page(183),page(186),['syHolloway','The village economy · p. 159','page=159']]],
  21:['One small qualification','Hilgenfeld supplies “debt” in brackets. “Old and new” is there. Gvaryahu points to the first column on the back of leaf 78. Bedjan’s printed page puts the return of bonds very near its foot. There is no report of an actual repayment here. The distinction between a promise and a receipt matters most to the person whose debt it is.',
    [['syPanir2','Folio 78v · first column'],['syBedjanPdf','Bedjan · p. 646','page=25'],page(186),interest]],
  22:['A sentence left hanging','The 1908 translators consider a break in the text possible. The footnote reports a proposal to fill it with a curse. The one that follows in the oath is alarming enough without silently putting a second one here.',
    [page(186),['syBedjanPdf','Bedjan · p. 647','page=24']]],
  23:['What the priest swears','He names Father, Son and Spirit together with the emperors’ victory. Does his oath answer the specific warning in [the last instructions](#/read/panir-5)? Does it leave any room for Matthew’s plain yes and no? The two questions may have different answers.',
    [page(186),page(187),editor(252),['philMatthew','Matthew 5.37','48005037']]],
  25:['An unsettled account','The German “in Schuld geraten” can carry the weight of guilt as well as that of debt. In this translation through a translation I would hesitate to rest an argument on just that word. But read the whole petition. What sort of justice lets a face be seen?',
    [page(187),['syVat79','The end of the answer · 79r']]],
  27:['Within reach','Paraclete is the name rendered “Advocate” in John. The praise after the letter joins an almost breathless refusal of every claim to comprehend God to a daring affirmation that God has made himself available to human touch. Read the opening of the First Letter of John. Imagine the hands that held the pen, passed the bond across the table or accompanied the dead. What kind of knowledge of God could those hands have?',
    [page(187),['avStJohn','John 14.26','51014026'],['sy1Jn','1 John 1.1–3','70001001'],['syHV','After the praise · pp. 325–326','page=7']]]
}
