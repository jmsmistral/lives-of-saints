import {s,webText,type Batch} from './batch.ts'
import {day,chapter,speaker} from './gregory-texts.ts'
import {nyssen,pg46} from './nyssa-texts.ts'
import {basilGreek} from './basil.ts'
import {paton,leaf,facsimile} from './nonna-epigrams.ts'
import type {Citation,Special} from './model.ts'

const work='life-of-macrina'
const sources={
  ymClarke:s('The Life of St. Macrina',nyssen,'Tr. W. K. Lowther Clarke. Early Church Classics. SPCK, London, 1916. Internet Archive scan hosted by Grandview Christian. PDF, add four to the printed page number.','https://grandviewchristian.org/wp-content/uploads/2023/08/The-Life-of-St.-Macrina.pdf','Free','English',day),
  ymLife:pg46('Vita S. Macrinae virginis sororis Basilii Magni · Life of Macrina','Cols. 959–1000. The letter begins in col. 960. Latin translation by Francesco Zini.'),
  ymGreek:s('Vita Macrinae',nyssen,'Migne Reading Room. Transcription of Patrologia Graeca 46, cols. 959–1000, with some misreadings. Compare with the scan.','https://mignereadingroom.org/PG/46/vita_macrinae/959-1000','Free','Greek',day),
  ymCallahan:s('Ascetical Works',nyssen,'Tr. Virginia Woods Callahan. The Fathers of the Church 58. Catholic University of America Press, 1967. Paperback listed for 2000, 288 pp. ISBN 9780813209692. Publisher’s description.','https://www.cuapress.org/9780813211589/ascetical-works/','Purchase','English',day),
  ymContents:s('Ascetical Works',nyssen,'Tr. Virginia Woods Callahan. Catholic University of America Press, 1967. BiblioVault contents. The name Macrina is misprinted in this list.','https://www.bibliovault.org/BV.book.epl?ISBN=9780813209692','Borrow','English',day),
  ymFrench:s('Vie de sainte Macrine',nyssen,'Ed. and tr. Pierre Maraval. Sources Chrétiennes 178. Paris, Cerf, 1971. ISBN 9782204039116. Publisher’s catalogue.','https://www.editionsducerf.fr/librairie/sc-178-vie-de-sainte-macrine/','Purchase','Greek and French',day),
  ymAscetic:s('Gregorii Nysseni Opera ascetica',nyssen,'Eds. Werner Jaeger, Johannes P. Cavarnos and Virginia Woods Callahan. Gregorii Nysseni Opera VIII.1. Brill, Leiden, 1952. Life of Macrina, ed. Callahan, pp. 370–414. CiNii catalogue.','https://ci.nii.ac.jp/ncid/BA7666875X','Borrow','Greek',day),
  ymAlex:s('Critique de texte et interprétation d’ouvrages de Grégoire de Nysse','Bengt Alexanderson','Acta Regiae Societatis Scientiarum et Litterarum Gothoburgensis, Humaniora 55, Göteborg, 2025. See pp. 128–130 on the Life. PDF at the University of Gothenburg.','https://gupea.ub.gu.se/server/api/core/bitstreams/31130db3-68a5-4720-b06f-28b0487f3f31/content','Free','French and Greek',day),
  ymVos:s('“Teach us to pray” · Self-Understanding in Macrina’s Final Prayer','Nienke Vos','Studia Patristica 95. Peeters, 2017, pp. 165–174. Published article at Vrije Universiteit Amsterdam, PDF pp. 8–17.','https://research.vu.nl/ws/portalfiles/portal/266854789/SP95_Vos_Teach_us_to_pray.pdf','Free','English',day),
  ymPitts:s('The Entrance and Readings of Vespers','Metropolitan Cantor Institute, Pittsburgh','Byzantine Catholic. See “The Hymn of the Evening” with its introduction.','https://mci.archpitt.org/liturgy/Vespers_Entrance_and_Readings.html','Free','English',day),
  ymVesp:s('Vespers','Thomas Hopko','The Orthodox Faith, II, Worship. The Daily Cycles of Prayer. Orthodox Church in America.','https://www.oca.org/orthodoxy/the-orthodox-faith/worship/the-daily-cycles-of-prayer/vespers','Free','English',day),
  ymCorrigan:s('The Life of Saint Macrina',nyssen,'Tr. Kevin Corrigan. Wipf and Stock, reprint of 2005, 74 pp. ISBN 9781597523899. Google Books bibliographical record. The publisher’s date of death in the description is unreliable.','https://books.google.com/books/about/The_Life_of_Saint_Macrina.html?id=BXFLAwAAQBAJ','Borrow','English',day),
  ymHouse:s('Macrina · Gregory of Nyssa’s Paragon of the Living Human Being','St George’s House, Windsor','Session 5, lecture slides, October 2025. See PDF p. 26 for a second English rendering of the gesture. No translator named there.','https://www.stgeorgeshouse.org/wp-content/uploads/2025/10/Session-5-Macrina-Gregory-of-Nyssas-Paragon-of-the-Living-Human-Being.pdf','Free','English',day),
  ymBurial:s('Christian Burial According to the Byzantine Rite Tradition','Byzantine Catholic Archeparchy of Pittsburgh','Part 1. A shorter account of the last offices. A negative has fallen out of the sentence on Gregory’s hand.','https://archpitt.org/christian-burial/','Free','English',day),
  ymJosephHands:s('Γένεσις · Genesis 46','Septuagint','The Septuagint online. Greek Orthodox Archdiocese of America. Find the promise at the end of verse 4.','https://www.septuagint.bible/-/genesis-46','Free','Greek',day),
  ymJacobEyes:chapter('Genesis 46','genesis/46'),
  ymBasil:basilGreek('On the Holy Spirit · XXIX.73','The last two words of col. 204 and the first lines of col. 205. See note 4 on Athenogenes.'),
  ymNets:s('On Naucratius, the Brother of Basil the Great',speaker,paton+' Book VIII.156–158, pp. 468–469. Warburg Institute. PDF, 19 MB.','https://resources.warburg.sas.ac.uk/pdf/ekh112b2445785v2.pdf','Free','Greek and English',day),
  ym156:s('Epigram 8.156',speaker,'Anthologia Graeca. Select GRC, ENG or FRA. The last couplet in Paton has a separate heading in the manuscript.','https://anthologiagraeca.org/passages/urn%3Acts%3AgreekLit%3Atlg7000.tlg001.ag%3A8.156/','Free','Greek, French and English',day),
  ym157:s('Epigram 8.157',speaker,'Anthologia Graeca. See GRC for the lines about the eddy.','https://anthologiagraeca.org/passages/urn%3Acts%3AgreekLit%3Atlg7000.tlg001.ag%3A8.157/','Free','Greek, French and English',day),
  ym158:s('Epigram 8.158',speaker,'Anthologia Graeca. See GRC for the play on two kinds of bonds.','https://anthologiagraeca.org/passages/urn%3Acts%3AgreekLit%3Atlg7000.tlg001.ag%3A8.158/','Free','Greek, French and English',day),
  ym347:facsimile(347,'The fishing net comes just over halfway down. Look for four lines beginning with iota, Ι, and then a succession of verses beginning with the name Naucratius.','https://digi.ub.uni-heidelberg.de/iiif/2/cpgraec23%3A347.jpg/full/1200,/0/default.jpg')
}

export function print(p:number,where:string):Citation{
  return ['ymClarke',where+' · p. '+p,'page='+(p+4)]
}
export function col(n:number,where:string):Citation{
  return ['ymLife',where+' · col. '+n,'page='+(6+Math.ceil(n/2))]
}
const eye:Citation=['ymJacobEyes','God’s promise to Jacob · Genesis 46.3–4','01046003']
const joseph:Citation=['ymJosephHands','Joseph’s hands in the Greek · Genesis 46.4',webText('τὰς χεῖρας αὐτοῦ ἐπὶ τοὺς ὀφθαλμούς σου')]
const lamp:Citation=['nzSp','Basil on the evening thanksgiving · On the Holy Spirit XXIX.73',webText('the gift of the light at eventide')]
const vos:Citation=['ymVos','The prayer and its reader · Vos, pp. 171–173','page=14']
const print58=print(58,'Clarke prints “her hands” twice')
const touch=col(985,'My hands, then the hand · compare the facing Latin at C')
const windsor:Citation=['ymHouse','An English reading of the scene with Gregory’s own hand · slide 26','page=26']
const burial:Citation=['ymBurial','Compare the first half of the sentence in part 1',webText('my hand, deadened by grief')]
const lampadia=col(989,'What Lampadia knows of Macrina’s instructions')
const nets:Citation=['ymNets','Gregory of Nazianzus on the net · Greek Anthology VIII.156–158, pp. 468–469','page=480']
const fish:Citation=['ymAlex','The line about the fish · p. 128','page=128']
const manuscript:Citation=['ym347','The lines for Naucratius in the Palatine manuscript · p. 347']
export {eye,joseph,lamp,vos,print58,touch,windsor,burial,lampadia,nets,fish,manuscript}
export const atBed=[touch,print58,windsor,lampadia,eye,joseph]
export const macEvidence:Citation[]=[
  touch,print58,windsor,eye,lamp,col(965,'Basil’s homecoming and what Macrina asked her mother to change'),
  vos,lampadia,['ymAlex','The versions of the lament and the family tomb · pp. 128–129','page=128'],
  joseph,col(969,'The arrangements in the house'),['macOriginal','The complaint, the first evening and the call to prayer · pp. 49–52','p49'],
  ['macOriginal','Those who called her mother · p. 60','p60'],['macOriginal','Lampadia on the wishes of the dead · p. 64','p64']
]

const stages:[string,string,string,...Citation[]][]=[
  ['17–23','960–964','Start with the letter to Olympius. As the psalms follow the little girl to bed, let the last word be “fellow-traveller”. Leave the suitors for next time.',col(960,'Address and reason for writing'),print(23,'With the Psalter at all hours')],
  ['23–29','964–965','Begin at “Her Betrothal”. Continue past Basil’s homecoming to the promise of a short digression. Leave Naucratius at the head of the next page of the story.',col(965,'A change of rank'),print(29,'The household in English')],
  ['29–36','965–972','Start with “The Story of Naucratius”. Go on through his mother’s sorrow and the new way of life at home. Stop before Peter.',print(30,'Food for the old men'),fish,nets,col(969,'What a household shares')],
  ['36–41','972–973','From “Peter, the Youngest Brother” to the testing of the gold after Basil’s death. Stop as Macrina stands her ground like an athlete.',print(39,'The blessing'),col(973,'Two deaths')],
  ['41–49','973–980','Start with Gregory’s reckoning of the months since Basil died. Stay with him in the garden. Stop at his admission that even the smallest details of his surroundings owe something to her care.',print(42,'What the dream means to Gregory before he sees her'),col(977,'A long conversation')],
  ['49–54','980–984','From “Gregory Returns to Macrina” through the following day. Stop when nothing can turn her attention away from God, just before the prayer itself.',col(981,'The sound of singing'),lamp],
  ['54–60','984–988','Begin at “Macrina’s Dying Prayer”. Continue through the last offices and the first cry of the sisters. Open “Whose hand?” at p. 58. Pause before the women who call her mother.',...atBed,lamp,vos],
  ['60–68','988–992','Pick up with “Saddest of all”. Let Vestiana finish her account of the mark and watch what happens to the dark covering. Leave the all-night vigil until next time.',lampadia,print(66,'The lamp in Vestiana’s hand')],
  ['68–73','992–996','From “The All-Night Vigil” through “The Family Grave Is Opened”. Stop when the two women lie side by side.',col(993,'Two choirs'),col(996,'One grave')],
  ['73–79','996–1000','Begin with Gregory on the ground at the grave. Follow him out of the settlement and listen to the soldier. Finish with the last sentence on the wonders Gregory has chosen to leave out.',print(78,'How much to tell'),col(1000,'The end of the letter')]
]
export function macGuide(i:number,span:string){
  const [pages,cols,cue,...references]=stages[i]
  return {span:span+' · pp. '+pages,cue:cue+' In the Greek, cols. '+cols+'.',references}
}

function visit(title:string,start:number,end:number,pages:string,minutes:number,cue:string,note:string,...references:Citation[]):Special{
  return {person:'macrina',title,note,reading:{source:'macOriginal',work,local:['mac',start,end],anchor:'p'+parseInt(pages),span:title+' · pp. '+pages,cue,minutes,references}}
}
export default {
  sources:{
    ...sources,
    ymDragons:chapter('Psalm 74','psalms/74'),
    ymNoah:chapter('Genesis 9','genesis/9'),
    ymShame:chapter('Leviticus 18','leviticus/18'),
    ymTithe:chapter('Leviticus 27','leviticus/27'),
    ymBasket:chapter('Deuteronomy 26','deuteronomy/26')
  },
  art:{
    'epigrams-347':leaf(347,1865,'https://digi.ub.uni-heidelberg.de/iiif/2/cpgraec23%3A347.jpg/full/1200,/0/default.jpg','A page of short Greek poems with titles in the margins. Just below the middle the name Naucratius keeps returning at the left of the column.')
  },
  extras:{
    'mac-school':visit('A psalm at the table',3,3,'21–23',2,'Read “Macrina’s Childhood” through the last line on the Psalter. Stop before the betrothal.',
      'First her mother considers what lines a girl should be allowed to learn. By the end of the page the question is what words will go with her when she gets up in the night. What has become of the boundary between study and prayer?',col(964,'A companion to the day'),print(22,'What her mother chose')),
    'mac-table':visit('The woman who used to be served',7,7,'27–29',3,'Begin with Basil’s homecoming. Stop at the promise of a digression just before Naucratius.',
      'How much room does this proud speaker take up on the page? Now try reading from the end. What would have had to change at the next meal for every woman there to be able to recognise the new life in the house? [Look at the sleeping arrangements.](#/read/life-of-macrina-3)',col(965,'What changed first'),col(969,'Table and bed')),
    'mac-river':visit('Two men go out for food',8,10,'29–33',7,'From “The Story of Naucratius” through the daughter’s care for her mother. Break before the pair make further progress.',
      'The story begins with a man who can draw a crowd by speaking. Very soon we are on a riverbank. What has become of his audience? Take his name and that of his companion to [the three poems about the net](#/read/three-nets).',nets,fish),
    'mac-blessing':visit('A mother between two children',12,13,'36–39',4,'Begin with Peter. At the end of their mother’s blessing listen for the instruction about her grave. Stop before Basil’s ordination.',
      'She has given birth for the last time and the child passes to her daughter. Years later one is on her left and one on her right. Try [the other deathbed](#/read/macrina). What does a hand manage to say in each room?',print(39,'Fruit of the womb'),col(972,'Her son and daughter')),
    'mac-complaint':visit('A bishop makes his complaint',18,18,'49–52',5,'Return with Gregory to the bedside. Follow their conversation until the choir calls and she sends him to church. Stop before the new day.',
      'Would you call what she gives him a consolation? The very demands that have so exhausted him are, on her account, one of the answers to their parents’ prayers. Listen to the words he uses for the summons to prayer. You can hear them again when [the light comes in](#/read/mac-hands).',col(981,'The singers'),print(51,'The limit of their father’s fame'),lamp),
    'mac-linen':visit('What the cloth is for',29,30,'71–73',4,'Begin on entering the church. Read until mother and daughter lie together. Stop before Gregory leaves the grave.',
      'His sister has told him her wish. To carry it out he will have to lift a lid. Something he has read about Noah stops him. How does a son who is himself growing older decide where he may look?',col(996,'The hands that stretch out the linen'),['ymNoah','How to cover a father · Genesis 9.20–23','01009021']),
    'mac-eye':visit('What the parents forgot to take home',31,33,'73–79',8,'From the journey home, beginning at the grave, through the soldier’s story to the end of the Life.',
      'A daughter passes from father to mother and back again. Ask which of them reports a change in the little girl, and which of them reports a change in his understanding of the Gospel. What was Gregory doing just before he heard this story?',col(997,'The mother’s explanation'),print(79,'A reason to end here')),
    'basil-lamp':{
      person:'basil',title:'Who wrote the words for evening?',
      reading:{work:'basil-spirit',source:'nzBSpirit',local:['basil-lamp',0,0],span:'On the Holy Spirit · XXIX.73, last paragraph · p. 46',minutes:2,anchor:'page=134',
        lead:'Basil has been accused of praying in a novel way when he gives glory to the Father with the Son and the Holy Spirit. Hear whose testimony he calls on when he has finished quoting the learned.',
        cue:'On the right of p. 46 begin “I will now adduce”. Stop at the end of the paragraph before section 74.',
        references:[lamp,['ymBasil','For the thanksgiving read down to the end of the first paragraph in col. 205','page=107'],col(985,'The same pair of words in the Life of his sister')]},
      note:'Imagine being asked to give the origin of a form of words you have known for as long as you can remember. Which can you speak of with greater confidence, who first put those words together, or who is entitled to be praised in them? Read what happens [on his sister’s last evening](#/read/mac-hands).'
    },
    'three-nets':{
      person:'gregory-nazianzus',title:'The fisherman caught',
      reading:{work:'epigrams-for-nonna',source:'ymNets',local:['naz-nets',0,2],span:'Three poems for Naucratius · Greek Anthology VIII.156–158 · pp. 468–469',minutes:2,anchor:'page=480',
        lead:'A friend of the family writes about the young man who died while finding food for others. In the first poem he turns to Christ and wants an answer.',
        cue:'At the top of p. 468 in Greek or 469 in English, read 156, 157 and 158. Stop before Maxentius.',
        references:[manuscript,['macOriginal','A brother remembers the river · pp. 29–32','p29'],fish]},
      note:'Six lines. Four. Two. Has he found a way to say what happened? In the last two lines try to keep hold of the first word for bonds as you read the second. Then hear [what the family was told](#/read/mac-river) and wait for the other name.'
    }
  }
} satisfies Batch
