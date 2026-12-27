import {s,webText,type Batch} from './batch.ts'
import {lietzmann} from './teleda.ts'
import type {Citation,GuidePart,Reading} from './model.ts'

const work='panir'
const first='Precepts and Admonitions of the Blessed Mar Simeon'
const other='Letter of the Presbyter Cosmas to the Lord Simeon the Stylite'
const day='2026-12-27'
const origin='Vatican Library · Vat.sir.160'
const syr='German translation from Syriac by Heinrich Hilgenfeld. '
const bible=(name:string,path:string)=>s(name,'New American Bible, Revised Edition','United States Conference of Catholic Bishops.','https://bible.usccb.org/bible/'+path,'Free','English',day)
const item=webText('Fol. 130b')
const sources={
  syPre:lietzmann(first,'Attributed to Symeon the Stylite',syr+'No. 4, pp. 180–184. From London, Add MS 14484.','German'),
  syCos:lietzmann(other,'Cosmas of Panir and his village',syr+'No. 5, pp. 184–187 and a note on the making of the book which runs on to p. 188.','German'),
  syBLpanir:s('London, BL, Add. 14484','David A. Michelson and colleagues','Syriaca.org, 21 April 2023, after William Wright. Find the sixth-century section, ff. 48–133, then item 2, fol. 130b. Title and opening in Syriac. See also Addition 1 on 133b.','https://bl.syriac.uk/ms/169','Free','English and Syriac',day),
  syPanir:s('The letter from Panir · first leaf',origin,'Fols. 77r–79r in the section dated 473. Look for the change of text on 77r. For personal study.','https://digi.vatlib.it/view/MSS_Vat.sir.160/0159','Free','Syriac',day),
  syPanir2:s('The letter from Panir · interest and the return of bonds',origin,'Image 162, fol. 78v. Find the number 78 on the recto if you lose your place, then turn once. For personal study.','https://digi.vatlib.it/view/MSS_Vat.sir.160/0162','Free','Syriac',day),
  syPCanon:s('Симеон Столпник (Старший)','Е. В. Ткачёв','Orthodox Encyclopedia 63, pp. 606–624. Online text dated 3 March 2026. See Подлинные for texts received here as authentic and Подложные for the others. The iconography is by М. И. Антыпко.','https://www.pravenc.ru/text/2663180.html','Free','Russian',day),
  syGv:s('“The Way It Is in the Church”: Late Roman Interest Rates and Syriac Christian Piety','Amit Gvaryahu','Studies in Late Antiquity 6.4 (2022), pp. 651–680. See the discussion around notes 60–67. The publisher may challenge the browser or require library access.','https://doi.org/10.1525/sla.2022.6.4.651','Uncertain','English',day),
  syHolloway:s('Society and economy in marginal zones: a study of the Levantine agricultural economy (1st–8th c. AD)','Andrea Zerbini','PhD thesis, Royal Holloway, University of London, 2013. For a reconstruction of relations between the villages and the shrine see p. 159. PDF.','https://pure.royalholloway.ac.uk/ws/portalfiles/portal/17115383/2013ZerbiniAPhD.pdf','Free','English',day),
  syLion:bible('Amos 3','amos/3'),syNine:bible('Jonah 3','jonah/3'),syKing:bible('Isaiah 38','isaiah/38'),
  syTree:bible('Job 14','job/14'),syClay:bible('Jeremiah 18','jeremiah/18'),syWatch:bible('1 Corinthians 16','1corinthians/16'),
  syTobit:bible('Tobit 1','tobit/1'),syKin:bible('Deuteronomy 23','deuteronomy/23'),syNeighbour:bible('Sirach 29','sirach/29'),
  syKepha:bible('John 1','john/1'),syPeace:bible('Philippians 4','philippians/4'),
  syRock:bible('Matthew 16','matthew/16')
}
const source=(n:number)=>n<16?'syPre':'syCos'
const names=['The precepts','The reply']
function section(i:number,j:number,pages:string,minutes:number,lead:string,cue:string,...references:Citation[]):Reading {
  const start=i<16?0:16
  return {source:source(i),work,minutes,lead,cue,local:[work,i,j],anchor:'page='+(622+parseInt(pages)),
    span:(pages.includes('–')?'pp. ':'p. ')+pages+' · '+(i<16?'I.':'II.')+(i-start+1)+'–'+(j-start+1)+' here',references}
}
const [pre,reply]=names
const guide:GuidePart[]=[
  {movement:pre,title:'Whom to run to',
    reading:section(0,3,'180–181',4,
      'We hear a circular letter ascribed to the man on the pillar. Something painful has happened. The writer takes it as a sign of God’s anger. We cannot identify the event or infer guilt from anyone’s suffering. Try listening as someone who buys food in the market. The writer has noticed the weights.',
      'From the title and the roar of a lion to the medicine that hurts. The small numbers here divide the two documents for reading.',
      ['syBLpanir','The title and the first words · 130b',item],['syPCanon','The problem of the date · first entry','part_19']),
    pause:'If the one who has frightened me is also the one I must run to, what would allow me to move? Try the paragraph about the will again. Who can put a false weight right?'},
  {movement:pre,title:'The scent of water',
    reading:section(4,6,'181–182',3,
      'A city has skin. A king turns his face to the wall. A felled tree can smell. Each story allows the author to risk a stronger verb when he comes to speak of God.',
      'Begin with Nineveh. Listen through the prophet’s promise and the sentence about shame.'),
    pause:'“Compels” is a hard word. If a person can bring about mercy by tears, what becomes of the freedom of God? If a person cannot move God at all, what becomes of praying for another? Keep both questions open for the answer from the village.'},
  {movement:pre,title:'One weight both ways',
    reading:section(7,10,'182–183',3,
      'The writer hopes for a neighbour who will correct another. Listen for the first person plural in the words he wants that neighbour to say.',
      'From the unruly horse to the promise of rest. Keep Friday and Sunday in mind. They will come back in the opposite order.'),
    pause:'“Let us walk.” The neighbour who speaks will have to use the same weight whether buying or selling. What becomes possible between two people if neither can change the terms when they change places?'},
  {movement:pre,title:'The man who decides not to lend',
    reading:section(11,12,'183–184',2,
      'On a hundred, half a unit a month. Whoever has something to lend might find that return too small. The letter has already heard his objection.',
      'Begin with the order to discipline. End at the first Amen, with a wish for times of joy.',
      ['syHolloway','The economy of the village · p. 159','page=159']),
    pause:'The borrower has to find the means to repay. The lender has to let the money out of his hands. Which of their two failures could take place without anyone else ever knowing?',
    skip:['panir-6','The next lines threaten a dissenter’s family with the loss of burial. You can go directly to the greeting from Panir.']},
  {movement:pre,title:'After the Amen',
    reading:section(13,15,'184',2,
      'What seemed to be the end gives way to sanctions. They include the refusal of burial. Read them in the company of Tobit, who took great risks to bury the abandoned dead. Nothing here warrants withholding care from a family.',
      'Begin with the dissenter. Read past the blessing to the prayer written in a smaller hand.',
      ['syTobit','Tobit 1.17–20 · a grave dug in secret','17001017']),
    pause:'The hand that added the final prayer asks the brothers in every place to remember one sinner. Where would you want that small prayer to be read aloud?'},
  {movement:reply,title:'To the farmer whose tongue sowed life',
    reading:section(16,19,'184–186',5,
      'A different book has kept the village’s answer. Follow a single salutation for almost two pages. Breath after breath the address grows longer. Keep one ear ready for the name of the writer.',
      'From the title to “greetings”. Try reading the words about the pillar aloud.',
      ['syPanir','Where the answer begins · 77r'],['syBedjanPdf','Syriac in print · bottom of p. 644, then back one image','page=27']),
    pause:'The man stands on the pillar, then he becomes the pillar. When he becomes a farmer, what does he put into the ground? What can the writers do for themselves that they seem to hope he can do for them?'},
  {movement:reply,title:'Old and new',
    reading:section(20,22,'186',3,
      'Cosmas and the people of Panir undertake to do what they have been told. For a moment try to hear the answer as someone who has already borrowed the money.',
      'Begin with the two forms of address, lowliness and eminence. Go as far as the promise to act in sincerity. One sentence breaks off.',
      ['syPanir2','Old and new · 78v, first column'],['syBedjanPdf','Syriac in print · foot of p. 646','page=25']),
    pause:'It takes only two adjectives to make room in the agreement for a household already in debt. What would the return of the written bond put into that household’s hands?'},
  {movement:reply,title:'They swear',
    reading:section(23,24,'186–187',2,
      'An oath by the Trinity and a promise to enforce exclusion, even at a funeral. The priest then has to find something persuasive to say to the reluctant lender.',
      'Read from the naming of God and the emperors through the words put in the mouth of someone still holding his money. End with the choice of a half or the whole.'),
    pause:'The answer calls upon Symeon to stand surety. What is the lender afraid of losing? What is the priest actually prepared to guarantee?'},
  {movement:reply,title:'A debt with your Lord',
    reading:section(25,27,'187',3,
      'Three times the village asks the man at the enclosure for prayer. The word for debt has found its way into the middle petition.',
      'Continue through the end of the letter and the praise of Father, Son and Holy Spirit. Look for the turn in the sentence about what hands can grasp.',
      ['syBedjanPdf','The close · p. 648','page=23'],['syVat79','The letter ends where the closing inscription begins · 79r']),
    pause:'How much of creation will the prayer for mercy cover? Read the curse again. Then hear the hymn to the God who can be grasped. Does the dissenter still have a place in that hymn? [Stay with the hands that made the book.](#/read/symeon-colophon)'}
]

export default {
  sources,
  books:{panir:{title:'Symeon and the people of Panir',by:'Attributed to Symeon the Stylite · Reply by Cosmas and his village',
    genre:'Own words',scope:'Two documents after the Syriac Life · both complete',art:'syToken',
    note:'A village writes to the pillar. It will use one measure for buying and selling. It will pay its labourers and return the bonds when the debts are paid. There is a cost to disobedience which even the dead must bear. Begin with what Symeon is said to have asked. Or listen first for the villagers’ long greeting in the sixth reading.',
    borrow:'Both documents can be read here in a working translation through German. Open the 1908 volume to follow the printed text beside the English. Try the last page of the instructions and the first of the answer. The space between them stands for a journey from one manuscript to another.',
    editions:[
      ['syPre','The instructions in the London copy. Begin on p. 180, after the end of the Life.','page=802'],
      ['syCos','The answer in the Vatican copy. Begin below the closing prayer on p. 184.','page=806'],
      ['syBLpanir','Wright’s description. Look for the words of Amos in the opening copied from leaf 130b.',item],
      ['syPanir','See the change from the Life to the letter in the book itself. The relevant leaves are 77r to 79r.'],
      ['syBedjanPdf','Syriac of the reply. Read in the order 27, 26, 25, 24, 23 in this file, pp. 644–648 in print.','page=27'],
      ['syHV','How do we know when this part of the Vatican book was made? Read from p. 324.','page=6'],
      ['syAnKey','Lietzmann makes the case for reading the two texts together on p. 214. The earthquake he proposes is a conjecture.','page=836'],
      ['syPCanon','A modern account of the two witnesses and of the difficulties in dating the instructions. First item in the list of writings.','part_19'],
      ['syHolloway','A possible setting for the exchange. See p. 159 on labour, loans and protection.','page=159'],
      ['syGv','For the difference a blessing makes to a loan. See the discussion of Symeon and the letter from Panir. Access varies.']
    ]}},
  guides:{panir:guide}
} satisfies Batch
