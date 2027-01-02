import {cGregory,cBasil} from './caesarius-letters.ts'
import {npnfCredit} from './gregory-texts.ts'
import {lentNotes,nazianzenNotes,nightNotes,pontusNotes} from './letter-notes.ts'
import {theologyNotes} from './oration-notes.ts'
import {silenceNotes} from './silence-notes.ts'
import {januaryNotes} from './january.ts'
import {flightNotes} from './flight.ts'
import {cledoniusNotes} from './cledonius-notes.ts'
import {affairsNotes} from './affairs-notes.ts'
import {ownLifeNotes} from './own-life-notes.ts'
import {farewellNotes} from './farewell-notes.ts'
import {antiochNotes,meletiusLicence} from './antioch.ts'
import {matthewNotes} from './matthew-50.ts'
import {lifeOfOlympiasNotes,sergiaNotes} from './olympias-life.ts'
import {eutropiusNotes,eutropiusLicence} from './eutropius.ts'
import {harmNotes} from './harm-notes.ts'
import {olympiaNotes} from './olympia-notes.ts'
import {licence as olympiaLicence,olympiaSources} from './olympia-texts.ts'
import {macNotes,eveningNotes,riverNotes} from './macrina-notes.ts'
import {mosesNotes} from './nyssa-moses.ts'
import {ogle,homeNotes,caseNotes,pilgrimNotes,womenNotes} from './nyssa-letters.ts'
import {resurrectionNotes} from './resurrection-notes.ts'
import {meletiusNotes} from './meletius.ts'
import {fifthEdition,makingEdition} from './nyssa-texts.ts'
import {saleNotes} from './ecclesiastes.ts'
import {lawNotes} from './nazianzen-law.ts'
import {sisterNotes} from './sister-notes.ts'
import {testamentNotes,giftsNotes} from './testament.ts'
import {familyNotes} from './family-notes.ts'
import {nonnaNotes} from './nonna-notes.ts'
import {brotherNotes} from './caesarius.ts'
import {parentsNotes} from './parents-notes.ts'
import {praiseNotes} from './praise-notes.ts'
import {kindredNotes} from './basil-kindred.ts'
import {jackson,lightNotes,makerNotes,eliasNotes,clothingNotes} from './basil.ts'
import {septemberNotes} from './pillar.ts'
import {torreyNotes,eudociaNotes} from './stone.ts'
import {panirNotes} from './panir-notes.ts'
import {mandraNotes,mandraLatin,mandraVatican} from './mandra-notes.ts'
import {pitraNotes} from './column.ts'
import {evagriusNotes} from './evagrius.ts'
import {telnesheNotes} from './telneshe-notes.ts'
import {teledaNotes} from './teleda.ts'
import {kartliNotes,kartliIntroductions,socratesNotes,rufinusNotes,sozomenNotes,cyrrhusNotes,moktsevaiNotes,nuneNotes,nouniNotes} from './kartli-notes.ts'
import {brigitNotes,cogNotes,firstNotes} from './kildare-notes.ts'
import {laudNotes} from './laud-notes.ts'
import {aldhelmNotes,boddekenNotes,rhymeNotes,sermonNotes} from './scholastica-notes.ts'
import {alexandrianNotes,menologionNotes,metaphrastesNotes} from './alexandrian-notes.ts'
import {gazaNotes,correspondenceNotes,twoEldersNotes} from './gaza-notes.ts'
import {sonIntroductions,sonNotes} from './spiritual-son-notes.ts'
import {taborNotes,crowdNotes} from './tabor-notes.ts'
import {peaceNotes,heartNotes} from './palamas-notes.ts'
import {summaNotes,commissionNotes,caseNotes as marburgCases} from './lahn.ts'
import {beataNotes,reviewNotes,orderNotes} from './cassiciacum.ts'
import {martinNotes,toursLetters,gallusNotes} from './tours-notes.ts'
import {lazarevoNotes} from './lazarevo-notes.ts'
import {diveyevoNotes} from './diveyevo-notes.ts'
import {feastNotes,erfurtNotes} from './carthage-notes.ts'
import {lyonNotes} from './lyon-notes.ts'
import {avilaNotes} from './avila-notes.ts'
import {castleNotes} from './castle-notes.ts'
import {letterIntroductions,letterNotes} from './antony-letters.ts'
import {webText} from './batch.ts'
import type {Reading, Citation} from './model.ts'

// Licensing of specific modern editions used as the basis for a translation.
const leipzigLicence='https://creativecommons.org/licenses/by-sa/4.0/'
const beataCredit='Augustine, ed. Pius Knöll. Latin, CSEL 63 (1922). Digitised by Jouve for the University of Leipzig, 2014, via Open Greek and Latin. Corrected against print and redivided here, with a new AI-assisted English working translation. Latin and English under CC BY-SA 4.0. XML in the first note.'
const marburgByline='Working translation from Latin · Huyskens, 1908'
const marburgCredit='New AI-assisted English working translation with the Latin of Albert Huyskens, ed., Quellenstudien zur Geschichte der hl. Elisabeth, Landgräfin von Thüringen, Marburg, 1908. Public domain edition. Reading divisions and notes are editorial. '
const beataByline='Working translation from Latin · Knöll, 1922'
const toursEdition='Translated by Alexander Roberts · 1894'
const toursCredit='Sulpicius Severus. English tr. Alexander Roberts, NPNF II, XI (1894), via Wikisource. Public domain. Latin ed. Karl Halm, CSEL 1 (1866), digitised by Jouve for the University of Leipzig (2014), via Open Greek and Latin. Both texts corrected and redivided. Latin under CC BY-SA 4.0. Original XML in the first note.'
export const licences: Record<string,string>={ordo:leipzigLicence,beata:leipzigLicence,'beata-later':leipzigLicence,mart:leipzigLicence,martEp:leipzigLicence,gallus:leipzigLicence,lviv:'https://creativecommons.org/licenses/by/4.0/',olympia:olympiaLicence,eutropius:eutropiusLicence,'on-harm':olympiaSources.zcHarm.url+'#page=1','meletius-antioch':meletiusLicence}

// A third field on a section is a transcription aligned with the translation.
export const originals:Record<string,[tag:string,language:string,unit:string|string[],sections?:number[]]>={
  'antony-letters':['la','Latin','column'],
  rufinus:['la','Latin','page'],
  cogitosus:['la','Latin','page'],
  'vita-prima':['la','Latin','page'],
  brigit:['mga','Middle Irish','page',[7,8,9,10,13,24,31,32,34,35]],
  laud:['enm','Middle English','line'],
  cassino:['la','Latin','line'],
  boddeken:['la','Latin','page'],
  aldhelm:['la','Latin','page'],
  bertarius:['la','Latin','column'],
  feast:['la','Latin','column'],
  eudocia:['grc','Greek',['folio','folio','page','column']],
  'naz-caesarius':['grc','Greek','column',[1]],
  'basil-caesarius':['grc','Greek','column',[0]],
  'naz-letters':['grc','Greek','column',[0,18,22,23,24,27]],
  'naz-lent':['grc','Greek','column'],
  'naz-night':['grc','Greek','column',[0]],
  'basil-pontus':['grc','Greek','column',[2,3,8]],
  'naz-flight':['grc','Greek','column',[1,4,5,10,22,23]],
  cledonius:['grc','Greek','column',[3,4,8,15,21,24,29,35,36]],
  theology:['grc','Greek','page',[4,11,14,25,32,33,55,57,58,59,65,67,75,85,90,94,96,108,110,115]],
  silence:['grc','Greek','column'],
  'own-life':['grc','Greek','column'],affairs:['grc','Greek','column'],
  farewell:['grc','Greek','column',[14,19,22,23,25,26]],
  'nyssa-home':['grc','Greek','column'],'nyssa-case':['grc','Greek','column'],
  'nyssa-pilgrim':['grc','Greek','column'],'nyssa-women':['grc','Greek','column'],
  mac:['grc','Greek','column'],
  'basil-lamp':['grc','Greek','column'],
  'naz-nets':['grc','Greek','page'],
  resurrection:['grc','Greek','column',[0,1,2,3,4,5,6,24,25,26,27,36,42,43,70,72,73,74,81,83,88,93,99,108,115,116,121,122,123,125,126,127,128,129,130,131,158,159,163,164,165,166,167,168,169,171,172,175,183,184,185,186,192,193,194,196,198,204,205,206,207,208,209,210,211,212,213,214]],
  'nyssa-moses':['grc','Greek','column'],
  eutropius:['grc','Greek','column'],
  'on-harm':['grc','Greek','page'],
  olympia:['grc','Greek','page'],
  'olympias-life':['grc','Greek','page'],
  sergia:['grc','Greek','page'],
  'matthew-50':['grc','Greek','column'],
  'meletius-antioch':['grc','Greek','column'],
  meletius:['grc','Greek','column'],
  'ecclesiastes-iv':['grc','Greek','column'],
  'naz-law':['grc','Greek','column'],
  'naz-siblings':['grc','Greek','page'],
  'naz-epigrams':['grc','Greek','page'],
  'naz-will':['grc','Greek','column'],
  'naz-gifts':['grc','Greek','column'],
  'naz-sister':['grc','Greek','column'],
  'naz-brother':['grc','Greek','column',[7,8,14,19,20,22]],
  'naz-father':['grc','Greek','column',[8,20,28,29,30,39,42]],
  praise:['grc','Greek','column',[18,19,34,58,81]],
  'basil-light':['grc','Greek','column'],
  'basil-kindred':['grc','Greek','column'],
  'basil-elias':['grc','Greek','column'],
  panir:['de','German','page'],
  mandra:['grc','Greek','page',[0,1,12,13,14,20,21,26]],
  'mandra-latin':['la','Latin','page'],
  'mandra-vatican':['grc','Greek','page'],
  pitra:['grc','Greek','page'],
  evagrius:['grc','Greek','page'],
  teleda:['grc','Greek','page',[9,22,23,25]],
  january:['grc','Greek','page'],
  september:['grc','Greek','page'],
  menologion:['grc','Greek','page'],
  metaphrastes:['grc','Greek','column'],
  judgement:['grc','Greek','column'],
  'gaza-sayings':['grc','Greek','column'],
  'gaza-letters':['cu','Church Slavonic','page'],
  erfurt:['la','Latin','folio'],
  'spiritual-son':['ru','Russian','page'],
  sviatohirsk:['ru','Russian','page'],
  'pal-tabor':['grc','Greek','column'],
  'pal-crowd':['grc','Greek','column'],
  'pal-heart':['grc','Greek','column'],
  'pal-peace':['grc','Greek','column'],
  summa:['la','Latin','page'],'marburg-cases':['la','Latin','page'],'marburg-letter':['la','Latin','page'],
  ostia:['la','Latin','page'],beata:['la','Latin','page'],ordo:['la','Latin','page'],'beata-later':['la','Latin','page'],
  mart:['la','Latin','page'],martEp:['la','Latin','page'],gallus:['la','Latin','page'],
  lazarevo:['ru','Russian','page'],
  diveyevo:['ru','Russian','page']
}

// A short attribution at the start of the reading. Longer credits and
// transcription notes travel with the edition and are also printed.
export const bylines:Record<string,string>={
  'pal-tabor':'Working translation from Greek · PG 151 and Jerusalem, 1857',
  'pal-crowd':'Philotheos · working translation from Greek',
  'pal-heart':'Working translation from Greek · PG 150, 1865',
  'pal-peace':'Working translation from Greek · PG 151, 1865',
  ostia:'Working translation from Latin · Riese 670, with a different ending',
  summa:marburgByline,'marburg-cases':marburgByline,'marburg-letter':marburgByline,
  ordo:beataByline,beata:beataByline,'beata-later':beataByline,
  mart:toursEdition,martEp:toursEdition,gallus:toursEdition,
  'spiritual-son':'Andrei Kovalevsky · new working translation from the Russian · 1882–83',
  sviatohirsk:'Andrei Kovalevsky · working translation from the Russian journal',
  lazarevo:'Working translation from Russian with AI assistance · St Petersburg, 1860',
  diveyevo:'Chronicle of Diveyevo · translated here from the Russian printing of 1896',
  moktsevai:'The Conversion of Georgia · a shorter Georgian account',
  nune:'History of the Armenians · attributed to Moses of Chorene',
  nouni:'Armenian adaptation of the Georgian chronicles · translated by F. C. Conybeare',
  torrey:'Disputed letters · translated from Syriac by Charles C. Torrey',
  eudocia:'Cyril and two later tellings · working translations from Greek',
  'naz-caesarius':'Gregory of Nazianzus · translated by Charles Gordon Browne and James Edward Swallow · 1894',
  'basil-caesarius':'Basil of Caesarea · translated by Blomfield Jackson · 1895',
  'naz-letters':'Selected letters · translated by Charles Gordon Browne and James Edward Swallow · 1894',
  'naz-lent':'Letters from the fast · working translation from Greek for this collection, with AI assistance',
  'naz-night':'Letter 80 · a new working translation from the Greek',
  'basil-pontus':'To Gregory · John Henry Newman’s translation with the additions in Blomfield Jackson’s edition · 1895',
  'naz-flight':'Translated by Charles Gordon Browne and James Edward Swallow · 1894',
  cledonius:'Translated by Charles Gordon Browne and James Edward Swallow · 1894',
  theology:'Translated by Charles Gordon Browne and James Edward Swallow · 1894',
  silence:'Poems II.1.34–38 · Working translation from Greek for this collection, with AI assistance',
  affairs:'Poem II.1.1 · Working translation from Greek for this collection, with AI assistance',
  'own-life':'Poem II.1.11 · Working translation from Greek for this collection, with AI assistance',
  farewell:'Oration 42 · Translated by Charles Gordon Browne and James Edward Swallow · 1894',
  mac:'Translated by W. K. Lowther Clarke · 1916',
  'basil-lamp':'Basil of Caesarea · translated by Blomfield Jackson · 1895',
  'naz-nets':'Epigrams on Naucratius · English prose by W. R. Paton, 1917',
  'nyssa-home':'Translated by H. C. Ogle · 1893, reprinted 1917',
  'nyssa-case':'Translated by H. C. Ogle · 1893, reprinted 1917',
  'nyssa-pilgrim':'Translated by William Moore · 1893, reprinted 1917',
  'nyssa-women':'Translated by William Moore · 1893, reprinted 1917',
  resurrection:'Translated by William Moore · 1893, reprinted 1917',
  'human-image':'Translated by Henry Austin Wilson · 1893, reprinted 1917',
  'nyssa-moses':'Working translation from Greek for this collection, with AI assistance',
  eutropius:'Translated by W. R. W. Stephens · 1889',
  'on-harm':'Translated by W. R. W. Stephens · 1889',
  olympia:'Working translation from Greek for this collection, with AI assistance',
  'olympias-life':'Working translation from Greek for this collection, with AI assistance',
  sergia:'Working translation from Greek for this collection, with AI assistance',
  'matthew-50':'Translated by George Prevost, revised by M. B. Riddle · 1888',
  'meletius-antioch':'Working translation from Greek for this collection, with AI assistance',
  meletius:'Translated by William Moore · 1893, reprinted 1917',
  'ecclesiastes-iv':'Homily IV · Working translation from Greek for this collection, with AI assistance',
  'naz-law':'Oration 37 · Translated by Charles Gordon Browne and James Edward Swallow · 1894',
  'naz-siblings':'Family poems · Greek Anthology VIII · English prose by W. R. Paton, 1917',
  'naz-epigrams':'Epigrams on Nonna · Greek Anthology VIII · English prose by W. R. Paton, 1917',
  'naz-will':'The will · working translation from Greek for this collection, with AI assistance',
  'naz-gifts':'Letters to Pansophius · working translation from Greek for this collection, with AI assistance',
  'naz-sister':'Oration 8 · Translated by Charles Gordon Browne and James Edward Swallow · 1894',
  'naz-brother':'Oration 7 · Translated by Charles Gordon Browne and James Edward Swallow · 1894',
  'naz-father':'Oration 18 · Translated by Charles Gordon Browne and James Edward Swallow · 1894',
  praise:'Oration 43 · Translated by Charles Gordon Browne and James Edward Swallow · 1894',
  'basil-maker':'Basil of Caesarea · translated by Blomfield Jackson · 1895',
  'basil-light':'Basil of Caesarea · translated by Blomfield Jackson · 1895',
  'basil-cloak':'Basil of Caesarea · translated by Blomfield Jackson · 1895',
  'basil-kindred':'Basil of Caesarea · translated by Blomfield Jackson · 1895',
  'basil-elias':'Basil of Caesarea · translated by Blomfield Jackson · 1895',
  panir:'The instructions and the answer · working translation through German',
  mandra:'Antony · the Paris text A · working translation from Greek',
  'mandra-latin':'The Latin Life · working translation from L',
  'mandra-vatican':'Antony · the Vatican text X · working translation from Greek',
  pitra:'A hymn for Symeon · working translation from Greek',
  evagrius:'Evagrius Scholasticus · translated by Edward Walford',
  telneshe:'Syriac Life of Simeon · translated by Frederick Lent',
  teleda:'Theodoret of Cyrrhus · working translation from Greek',
  kartli:'A Georgian Life · translated by Marjory Wardrop and J. O. Wardrop',
  socrates:'Socrates Scholasticus · English revised by A. C. Zenos',
  rufinus:'Rufinus of Aquileia · working translation from Latin',
  sozomen:'Sozomen · English revised by Chester D. Hartranft',
  cyrrhus:'Theodoret of Cyrrhus · translated by Blomfield Jackson',
  cogitosus:'Cogitosus · working translation from the Latin of the Bollandists',
  'vita-prima':'Anonymous · working translation from the Latin of the Bollandists',
  brigit:'Anonymous preacher · Whitley Stokes’s translation of 1877, with his corrections',
  laud:'South English Legendary · from the Middle English of Laud Misc. 108',
  cassino:'Two poems from Monte Cassino · working translations from the Latin',
  boddeken:'Anonymous · working translation from the Latin in Acta Sanctorum',
  aldhelm:'Aldhelm of Sherborne · working translation from Ehwald’s Latin, 1919',
  bertarius:'Attributed to Bertarius · working translation from the Basel Latin, 1563',
  alexandrian:'Anonymous · working translation from the Greek of Wessely’s first text, 1889',
  january:'Translated here from the Greek of the manuscript',
  september:'Translated here from the Greek on p. 2',
  menologion:'Translated here from the Greek on p. 29',
  metaphrastes:'Attributed to Symeon Metaphrastes · working translation from the Greek of PG 115',
  judgement:'Dorotheos of Gaza · working translation from the Greek in PG 88',
  'gaza-sayings':'The Greek alphabetical collection · translated here from PG 65',
  'gaza-letters':'Dorotheos, John and Barsanuphius · translated here through Church Slavonic, 1852',
  feast:'Augustine · working translation from the Latin in PL 38',
  erfurt:'Augustine · working translation from the Latin manuscript in Erfurt',
  lyon:'Translated by Kirsopp Lake · Eusebius I, 1926',
  way:'Translated by the Benedictines of Stanbrook · revised by Benedict Zimmerman, 1919',
  foundations:'Translated by David Lewis · revised edition with introduction by Benedict Zimmerman, 1913',
  toledo:'Translated by the Benedictines of Stanbrook · volume II, 1921',
  seville:'Translated by the Benedictines of Stanbrook · volume III, 1922',
  castle:'Translated by the Benedictines of Stanbrook · revised by Benedict Zimmerman, 1921',
  'antony-letters':'Working English translation · Latin of PG 40 (1858)',
  confessions:'Translated by J. G. Pilkington · 1886 edition',
  aug8:'Translated by J. G. Pilkington · 1886 edition',
  'holy-mountains':'Translated here from the Russian in Nikodim’s February collection',
  canticle:'Francis of Assisi · new translation from Umbrian',
  carthage:'At the gate · translated here from the Latin in Robinson, 1891',
  pass:'R. E. Wallis, translator · Ante-Nicene Fathers III',
  scilli:'Translated here from the Latin · Robinson, 1891',
  marburg:'The testimony at Marburg · translated here from Latin',
  assisi:'From the longer Mirror of Perfection · translated here from Latin',
  infirmary:'Anonymous Life · translated here through the Latin of Balthasar Corderius',
  fleur:'Translated here from the edited French text of 1912',
  kyamtha:'From the Sunday prayer book · translated here from Malayalam, 1902',
  vattasseril:'Geevarghese of Vattasseril · translated here from the Malayalam of 1908',
  parumala:'Mar Gregorios · translated here from the Malayalam of his 1895 journey',
  nisibis:'From the Greek Life and Martyrdom · translated here from the Venice printing of 1744',
  serugh:'Jacob of Serugh · English selections by Dom Hugh Connolly, 1908',
  batnan:'From the panegyric ascribed to George · translated here through Latin',
  tovma:'Tovma of Metsop · translated here from Classical Armenian · Paris, 1860',
  narek:'Selected prayers · translated here from Classical Armenian · Venice, 1827',
  debre:'E. A. Wallis Budge, tr. · 1906',
  waldebba:'E. A. Wallis Budge, tr. · 1906',
  walatta:'Translated here from the Geʿez · Conti Rossini, 1912',
  abraam:'From the Arabic · translator unnamed in Leeder, 1918',
  antonysay:'Antony · translated here from Greek, 1864 printing',
  mosessay:'Moses · translated here from Greek, 1864 printing',
  poemensay:'Poemen · translated here from Greek, 1864 printing',
  synlife:'New translation from the Greek · Migne, Paris, 1857',
  syncletica:'From the Greek alphabetical collection · translated here from the printing of 1864',
  sayings:'Translated here from Greek · Patrologia Graeca 65',
  polotsk:'Translated here from Slavonic · Sapunov, 1888',
  lviv:'Translated here from Yulia Zhurina’s edition, 2020 · CC BY 4.0',
  enclosure:'Translated here from the Greek · Warren, 1882',
  peking:'Translated here from Russian · 1912',
  shizijie:'Translated here from Russian · 1917. Dates as printed.',
  blondina:'Two fragments translated here from Romanian · Egumenița',
  veniamin:'Indirect speech translated here from Romanian',
  ketevan:'Prose reading here from the Georgian verse',
  tamar:'Translated here from Georgian · Javakhishvili, 1944',
  thomais:'Translated here from Greek · Delehaye, 1925',
  arta:'Translated here from Greek · Moustoxydes, 1843',
  korisa:'Translated here from Slavonic · Novaković, 1871 and 1884',
  studenica:'Translated here from Slavonic · Šafařík, 1873',
  stefan:'Translated here from Slavonic · Šafařík, 1873',
  retord:'Translated here from the French of 1844',
  berneux:'Translated here from the French of 1843',
  leocadie:'One sentence translated here from the French letter, 1882',
  kolbe:'One clause translated here from German · 1941',
  laura:'Brief excerpts translated here from Spanish',
  ashe:'Two Kings of Uganda, 1890 · hymn omitted',
  kateri:'Translated here from French · 1887',
  kip:'William Ingraham Kip, tr. · 1847',
  crossing:'Translated here from Charles Dallet’s French · 1874',
  han:'Translated here from Charles Dallet’s French · 1874',
  tokyo:'Translated here from Russian · Julian, then Gregorian dates',
  atka:'Translated here from the Russian column · 1840'
}

export const plates:Record<string,Record<number,string>>={
  summa:{3:'etTableLeaf'},'marburg-letter':{0:'etReportLeaf'},
  ostia:{0:'ostia'},
  resurrection:{36:'waterBird'},
  'naz-nets':{0:'epigrams-347'},
  'naz-siblings':{4:'epigrams-336',13:'epigrams-338',28:'epigrams-340'},
  'naz-epigrams':{18:'epigrams-332',52:'epigrams-335'},
  telneshe:{24:'syToken'},
  kartli:{0:'nnPlate'},
  january:{0:'syncletica',1:'naz'},
  september:{0:'simeon'},
  menologion:{0:'theodora'},
  'spiritual-son':{11:'fedCave',21:'fedSkete',46:'akhtyrka',51:'foundersKyiv',58:'fedDoor'},
  sviatohirsk:{4:'fedHerman'},
  erfurt:{0:'erfurt-132v',1:'erfurt-133r',2:'erfurt-133v',3:'erfurt-134r',4:'erfurt-134v',5:'erfurt-135r'},
  lyon:{8:'lyon-confession'},
  castle:{274:'avila-print',450:'avila-kitchen'},
  ter:{347:'mtOpen'},
  confessions:{13:'ben285',54:'ben287',115:'ben288',122:'ben290',128:'ben301',208:'ben302',222:'ben303',240:'benDeath',411:'ben304'},
  kyamtha:{2:'twoNames'},
  tovma:{2:'tatevTwo'},
  narek:{0:'gregoryCross',2:'gregoryChrist',7:'gregoryDesk'},
  debre:{0:'tekleField',3:'tekleBirds'}
}

const nyssaLetters=' English via Wikisource, without editorial notes. Greek from Migne, PG 46 (1863), via Migne Reading Room. Public domain. AI-assisted transcription checked against print. New headings and paragraph breaks.'
export const credits: Record<string,string>={
  moktsevai:'Passage relating to Nino in the MS. entitled ‘The Conversion of Georgia’, in the Wardrops’ Life of St. Nino, Oxford, 1900, pp. 61–64. Public domain. AI-assisted transcription of their whole extract. Brackets, variant names and gaps as in print. Fresh headings and some changes to punctuation and paragraphs. See the scan for notes.',
  nune:'Passage relating to Nino in the Armenian History of Moses of Chorene, in the Wardrops’ Life of St. Nino, Oxford, 1900, pp. 65–66. Public domain. AI-assisted transcription of this English extract, with new headings and paragraphing. Read the note on a discrepancy in the promise on p. 65.',
  nouni:'The Armenian Version of Djouansher, tr. F. C. Conybeare, printed with the Wardrops’ Life of St. Nino, Oxford, 1900. Public domain. AI-assisted transcription of separate extracts from VIII, X and XI. New headings and paragraph breaks. Parentheses, brackets and variant spellings in the text as printed. See the scan for notes.',
  torrey:'Public domain. Charles C. Torrey, The Letters of Simeon the Stylite, Journal of the American Oriental Society 20 (1899), pp. 264–267 and 272. Transcription by Roger Pearse, compared with print. Supplied headings and some paragraph breaks. Diacritics normalised. Notes omitted.',
  eudocia:'New AI-assisted working translations and reading texts from Greek. Cyril of Scythopolis, Life of Euthymius 30, Vatican Library, Ott.gr.373, 87v–88r, compared with Vat.gr.1589, 110r. Later versions in Cotelier II, p. 271 and Patrologia Graeca 147, cols. 40–41. Spelling and accents normalised. See the edition notes.',
  'naz-caesarius':npnfCredit+' Division III, Letters 7, 20 and 29, pp. 457–459 and 465. Headings shortened. Greek at 20 from Patrologia Graeca 37 (1862), cols. 53 and 56. Public domain. Transcribed with AI assistance. Some changes to punctuation and accents.',
  'basil-caesarius':jackson+' Letters 26, 32 and 33, pp. 131 and 134–135. The opening dash of 32 is given as a hyphen. Greek for 26 from Patrologia Graeca 32 (1857), cols. 301 and 304. Public domain. Transcribed with AI assistance. Headings shortened, some changes to punctuation and accents.',
  'naz-letters':npnfCredit+' Letters, Division II, pp. 446–456, and five from Division III, pp. 460–461, 467 and 472. Letter 40 transcribed here from the print. Recipient labels supplied. Greek for 1, 25, 49, 60, 76 and 115 transcribed here with AI assistance from Patrologia Graeca 37 (1862), cols. 21, 60–61, 101, 120, 140–141 and 212. Public domain. Some changes to punctuation and accents.',
  'naz-lent':'Gregory of Nazianzus, Letters 107–114 and 116–119, J. P. Migne, Patrologia Graeca 37 (1862), cols. 207–214. Greek from this public domain printing. Some changes to punctuation and accents. Headings follow the printing. See the differences at 111 and 114. New working English translation with AI assistance. Letter 115 is in the separate group translated by Browne and Swallow.',
  'naz-night':'Letter 80. New AI-assisted working translation for this guide, from the Greek in J. P. Migne, Patrologia Graeca 37 (1862), col. 153. Greek transcribed here from the same public-domain printing. Some changes to punctuation and accents. See note 84 in the scan on the different addressees.',
  'basil-pontus':'Basil, Letters 2, 14 and 71. John Henry Newman, with passages supplied in brackets in Blomfield Jackson’s Nicene and Post-Nicene Fathers, second series, VIII (1895), pp. 110–112, 124–125 and 167. Wikisource transcriptions compared with the Brigham Young University scan. Corrected “tone of mind”. Greek from Patrologia Graeca 32 (1857), cols. 228–229, 437 and 440. Both editions public domain. AI assistance with transcription and comparison. Paragraphs, accents and punctuation adjusted in places.',
  'naz-flight':npnfCredit+' Oration II, sections 6–8, 29–34 and 102–117, pp. 206–207, 211–212 and 224–227. Greek at six places from Migne, Patrologia Graeca 35 (1857), cols. 413–416, 437–440, 501–504, 512–513, with the help of the Migne Reading Room. Regularised accents and punctuation.',
  cledonius:npnfCredit+' Letters 101, 102 and 202. Division I, pp. 438–445. Numbers after the point follow the sections of the Greek. Greek selections from Migne, Patrologia Graeca 37 (Paris, 1862), cols. 177–184, 188–189, 193, 197, 201, 333. Accents and punctuation lightly regularised. See the notes at 101.34–36 and 55 for two different English readings.',
  theology:npnfCredit+' Orations XXVII–XXXI, pp. 284–328. Section number 29.18 supplied. The end of 30.6 is given a second time in a new AI-assisted working translation to include lines missing in English. Greek transcribed here with AI assistance from A. J. Mason’s edition (Cambridge, 1899). Public domain. The numbers alongside the Greek refer to Mason’s pages.',
  silence:'Gregory of Nazianzus, Poems II.1.34–38. Migne, Patrologia Graeca 37 (Paris, 1862), cols. 1307–1329. Greek with the help of Δρόμοι της Πίστης, Ψηφιακή Πατρολογία, Cultural Heritage Management Lab, University of the Aegean, © 2006. Free use with attribution. AI-assisted collation and working translation from Greek. Editorial grouping, headings, English verse breaks and minor changes to punctuation and accents.',
  affairs:'Gregory of Nazianzus, On His Own Affairs, II.1.1. Greek from Migne, Patrologia Graeca 37 (Paris, 1862), cols. 969–1017. Public domain. Working translation and transcription with AI assistance. Line numbers follow the Greek. English line breaks, grouping, titles and minor changes to Greek punctuation and accents are editorial.',
  'own-life':'Gregory of Nazianzus, On His Own Life, II.1.11. Greek from Migne, Patrologia Graeca 37 (Paris, 1862), cols. 1029–1166. Public domain. Working translation and transcription with AI assistance. Lines refer to this Greek printing. English line breaks, groupings, titles and minor changes to Greek punctuation and accents are editorial.',
  farewell:npnfCredit+' Oration XLII, pp. 385–395. The notes flag the wording at sections 15 and 20. Greek at sections 15, 20, 23, 24, 26–27 from Patrologia Graeca 36 (1858), cols. 476, 481, 485, 488–492. Public domain. Transcribed and collated with AI assistance. Minor changes to punctuation and accents.',
  'nyssa-home':ogle+' III, pp. 529–530. PG 46, VI, cols. 1033–1036.'+nyssaLetters,
  'nyssa-case':ogle+' IV, p. 530. PG 46, VII, cols. 1036–1037.'+nyssaLetters,
  'nyssa-pilgrim':fifthEdition+' On Pilgrimages, pp. 382–383. PG 46, II, cols. 1009–1016.'+nyssaLetters,
  'nyssa-women':fifthEdition+' XVII, pp. 542–545. PG 46, III, cols. 1016–1024.'+nyssaLetters,
  resurrection:fifthEdition+' Dialogue, pp. 430–468, via Wikisource. Shorter paragraphs. Without the editorial outline or printed notes. Greek at selected passages from Migne, Patrologia Graeca 46 (1863), cols. 12–160, with the help of Migne Reading Room. The English and Greek sometimes differ. Both public domain. AI-assisted transcription. Numbers for this guide.',
  'human-image':makingEdition+' On the Making of Man, XXVIII and XXIX, pp. 419–422, via Wikisource. Complete chapters without footnotes. Public domain.',
  'nyssa-moses':'Gregory of Nyssa, Life of Moses, selections from I and II. Greek from the public-domain printing, PG 44 (1858), with the help of Migne Reading Room. AI-assisted transcription and working English checked against the scan. New headings and paragraph breaks. See the notes at II.96, 98, 235 and 321 for other readings. For a published English translation see Malherbe and Ferguson.',
  eutropius:'John Chrysostom on Eutropius, CPG 4392. Tr. W. R. W. Stephens, NPNF I, IX (1889), pp. 249–252, via Wikisource, public domain. See the print for the notes. Greek from Δρόμοι της Πίστης, Ψηφιακή Πατρολογία, Cultural Heritage Management Lab, University of the Aegean, © 2006. Free use with attribution. Small letters mark our subdivisions. The columns are those of J. P. Migne, Patrologia Graeca 52 (1862), cols. 391–396.',
  'on-harm':'John Chrysostom on harm, CPG 4400. Tr. W. R. W. Stephens, NPNF I, IX (1889), pp. 271–284, via Wikisource, public domain. See the print for the notes. Greek from Δρόμοι της Πίστης, Ψηφιακή Πατρολογία, Cultural Heritage Management Lab, University of the Aegean, © 2006. Free use with attribution. At the ends of sections 6 and 17 we supplement it from J. P. Migne, Patrologia Graeca 52 (1862), cols. 467 and 480. Small letters mark our subdivisions.',
  'olympias-life':'Anonymous, Life of Olympias, BHG 1374–1375. Greek from H. Delehaye, Analecta Bollandiana 15 (1896), pp. 409–423, public domain. English made for this collection with AI assistance, checked against the print and compared with J. Bousquet’s French of 1906. A working translation without independent scholarly review. See editions/olympias.md.',
  sergia:'Sergia, Narration concerning St Olympias, BHG 1376. Greek from Analecta Bollandiana 16 (1897), pp. 44–51, public domain. English made for this collection with AI assistance, checked against the print and compared with J. Bousquet’s French of 1907. A working translation without independent scholarly review. See editions/olympias.md.',
  olympia:'John Chrysostom, Letters to Olympias, CPG 4405. Greek and order from Δρόμοι της Πίστης, Ψηφιακή Πατρολογία, Cultural Heritage Management Lab, University of the Aegean, © 2006. Free use with attribution. Repeated lines on pp. 43–44 given once. Letters 7, 9, 12, 16 and 17 translated by W. R. W. Stephens, NPNF I, IX (1889), pp. 289–303, via Wikisource, public domain. Compare the print for notes and the placement of the greeting. Other English and two supplements in brackets are AI-assisted working translations from Greek. Small letters mark our subdivisions.',
  'matthew-50':'John Chrysostom. Tr. George Prevost, revised by M. B. Riddle. NPNF I, X (1888), pp. 310–314 via Wikisource. See the print for the notes. Greek from Migne, Patrologia Graeca 58 (1862), cols. 503–510 with the help of Migne Reading Room. Public domain. AI-assisted transcription. Adjustments to paragraphing, punctuation and the capital in “hold of him”. Section numbers follow the English edition. Further divisions for this guide.',
  'meletius-antioch':'John Chrysostom, In praise of Meletius, CPG 4345. Migne, Patrologia Graeca 50 (Paris, 1862), cols. 515–520. Public domain. Greek with the help of Δρόμοι της Πίστης, Ψηφιακή Πατρολογία, Cultural Heritage Management Lab, University of the Aegean, © 2006. Free use with attribution. See section 8 for a correction. New English version with AI assistance. Local numbering.',
  meletius:fifthEdition+' Pp. 513–517 via Wikisource. New paragraphs and punctuation adjustments, without the printed notes. Greek from Migne, Patrologia Graeca 46 (1863), cols. 852–864, with the help of Migne Reading Room. Some differences from the English. Both public domain. AI-assisted transcription. Numbers for this guide.',
  'ecclesiastes-iv':'Gregory of Nyssa, Fourth Homily on Ecclesiastes. Public-domain Greek, J. P. Migne, Patrologia Graeca 44 (Paris, 1858), cols. 664–680. Greek with the help of Migne Reading Room, checked against the print. Working translation and transcription with AI assistance. Numbers and paragraph breaks are for this guide. Some spellings, accents and punctuation have been regularised.',
  'naz-law':npnfCredit+' Oration XXXVII.6–7, pp. 339–340. Greek in Patrologia Graeca 36 (1858), cols. 289 and 292, via Migne Reading Room. Public domain. AI-assisted transcription and working translation of the omitted Greek in the note.',
  'naz-siblings':'Gregory of Nazianzus, Greek Anthology VIII.75–103, including 85b. From The Greek Anthology II, tr. W. R. Paton (1917, reprinted 1919), pp. 432–445. Public domain. English prose and Greek verse transcribed with AI assistance. The numbers follow Paton. Headings shortened. Some punctuation and capitalisation adjusted. See the scan for footnotes.',
  'naz-epigrams':'Gregory of Nazianzus, Greek Anthology VIII.24–74. From The Greek Anthology II, tr. W. R. Paton (1917, reprinted 1919), pp. 410–431. Public domain. English prose and Greek verse transcribed with AI assistance. Headings reduced to numbers. Some punctuation and capitalisation adjusted. See the scan for footnotes and the break in 26.',
  'naz-gifts':'Gregory of Nazianzus, Letters 228 and 229 to Pansophius. J. P. Migne, Patrologia Graeca 37 (1862), col. 372. Public domain. Greek from the printing, working English translation with AI assistance. For the image of the corn in 228 see the original note 49.',
  'naz-will':'Gregory of Nazianzus, Will, CPG 3033. Greek of J. P. Migne, Patrologia Graeca 37 (1862), cols. 389–396. Public domain. With the help of the Catholic Library transcription. Case, accents, spacing, punctuation and numerals lightly regularised. Fresh working English translation with AI assistance. Seventeen numbered clauses for comparison with Barnes. The heading, the shorter text at section 3 and the abbreviated declarations follow this printing. Other readings and copies are linked in the notes.',
  'naz-sister':npnfCredit+' Oration VIII, pp. 238–245. Greek of all 23 sections from Migne, Patrologia Graeca 35 (1857), cols. 789–817, with the help of the Migne Reading Room. Public domain. Accents and punctuation lightly adjusted, two Greek misprints corrected at sections 3 and 22. New English readings in the notes are AI-assisted. For points of translation, see especially sections 5, 8, 18 and 22.',
  'naz-brother':npnfCredit+' Oration VII, pp. 230–238. See the notes at sections 8, 20 and 21 for readings from the Greek, with new AI-assisted translations in the notes. Greek at sections 8–9, 15, 20–21 and 23 from Migne, Patrologia Graeca 35 (1857), cols. 764–785, with the help of the Migne Reading Room. Public domain. Some changes to punctuation and accents.',
  'naz-father':npnfCredit+' Oration XVIII, pp. 255–269. Seven Greek passages from Migne, Patrologia Graeca 35 (1857), cols. 996–1044, with the help of the Migne Reading Room. Public domain. Some changes to punctuation and accents.',
  praise:npnfCredit+' Oration XLIII, pp. 395–422. Greek at sections 19, 20, 35, 59 and 82 transcribed here with AI assistance from Patrologia Graeca 36 (1858), cols. 520–524, 544–545, 572–573 and 604–605. Public domain. Some changes to punctuation and accents.',
  'basil-maker':jackson+' Hexaemeron I.7, pp. 55–56.',
  'basil-light':jackson+' On the Holy Spirit IX.22–23, pp. 15–16. Greek transcribed here with AI assistance from Patrologia Graeca 32 (1857), cols. 108–109, through the end of Jackson’s chapter. Public domain. Punctuation and accents adjusted in places.',
  'basil-cloak':jackson+' Letter CCXXIII.2–3, pp. 263–264.',
  'basil-kindred':jackson+' Letters LVIII–LX and CCXXV, pp. 159–161 and 267. The section titles here are editorial. Greek transcribed from PG 32 (1857), cols. 408–416 and 840–841 with AI assistance. Punctuation, accents and spelling adjusted in places. See the notes on Letter 59 for the bracketed word and Letter 60 for a difference in the last sentence.',
  'basil-elias':jackson+' Letter XCIV, pp. 179–180. Spelling of “harass” corrected. Greek transcribed here with AI assistance from Patrologia Graeca 32 (1857), cols. 485–489. Public domain. Punctuation and accents adjusted in places.',
  panir:'New AI-assisted working translation through Heinrich Hilgenfeld’s German version from Syriac, in Hans Lietzmann and colleagues, Das Leben des heiligen Symeon Stylites, Leipzig, J. C. Hinrichs, 1908, texts 4–5, pp. 180–187. Parallel German from the public-domain edition. Roman and paragraph numbers supplied here. The book’s closing inscription is a separate reading.',
  mandra:'New AI-assisted working translation from the Greek text marked A in Hans Lietzmann and colleagues, Das Leben des heiligen Symeon Stylites, Leipzig, J. C. Hinrichs, 1908. Public domain. Complete in the form printed from Paris, BnF grec 1468, sections 1–21 and 28–33. Follow the even pages 20–54 and 64–78. Selected paragraphs have the Greek alongside. Letter forms, capitals, breaks and punctuation adjusted. Angle brackets indicate a supplied letter.',
  'mandra-latin':'New AI-assisted working translation from the Latin text marked L in Hans Lietzmann and colleagues, Das Leben des heiligen Symeon Stylites, Leipzig, J. C. Hinrichs, 1908. Public domain. Three consecutive sections from the text printed from Paris, BnF lat. 2289. New punctuation, capitals and paragraph breaks.',
  'mandra-vatican':'New AI-assisted working translation of selections from the Greek marked X in Hans Lietzmann and colleagues, Das Leben des heiligen Symeon Stylites, Leipzig, J. C. Hinrichs, 1908. Public domain. Greek from the text printed from Vatican gr. 797, with adjustments to letter forms, capitals, breaks and punctuation. The manuscript links are to a relative of this text, Ott.gr.1, marked Y in the printed notes.',
  pitra:'De sancto Simeone Stylita, under the name of Romanos. New AI-assisted working translation from the Greek of J. B. Pitra, Analecta sacra I, Paris, 1876, XXVII.20–24, pp. 215–216, with recourse to his Latin. Public domain. New punctuation and line breaks. Dots for a gap before 21 and abbreviated endings. The English supplies “for us” from the first refrain. An uncertain Greek reading is in brackets. The full translation in the journal follows another edition.',
  evagrius:'Ecclesiastical History. I.13–14 and the end of II.10. Edward Walford, tr., 1846, pp. 24–30 and 78–79. Public-domain transcription by Roger Pearse, 2002, checked against the scan. Greek transcribed here from J. Bidez and L. Parmentier, eds., 1898, pp. 20–25 and 61–62. AI-assisted collation. Public domain. New paragraphs, adjustments to capitals and punctuation. Chapter headings, apparatus and notes in the scans.',
  telneshe:'The Heroic Deeds of Mar Simeon. Frederick Lent, tr. Journal of the American Oriental Society 35 (1915), pp. 111–198. Public domain. Roger Pearse’s 2007 public-domain transcription, checked with AI assistance against the printed pages. Complete narrative through the closing line. Paragraphs divided, punctuation and some accents regularised, obvious slips corrected. See the scan for the translator’s notes and original spellings. The second set of page numbers refers to Paul Bedjan’s Syriac text, vol. IV, 1894.',
  teleda:'Historia religiosa XXVI. New AI-assisted working translation of the complete chapter from the Greek text in H. Lietzmann and others, Das Leben des heiligen Symeon Stylites, Leipzig, J. C. Hinrichs, 1908, pp. 1–18. Public domain original. Greek alongside sections 10, 23, 24 and 26. Punctuation, word division and letter forms regularised. Headings and paragraph divisions added here. The printed apparatus includes an alternative ending.',
  kartli:'Life of St. Nino, translated from Georgian by Marjory Wardrop and J. O. Wardrop. Oxford, Studia Biblica et Ecclesiastica V, part I, 1900, pp. 7–58. Public domain. The full continuous narrative from the heading The Conversion of King Mirian through the accession of Bakar. AI-assisted transcription from the Cornell and Princeton copies. Fresh headings, paragraphing and occasional changes to punctuation. Square brackets, dots and variant spellings in names follow the translation. See the scans for notes, preface and separate comparative texts.',
  rufinus:'Historia ecclesiastica X.11. New AI-assisted English working translation. Latin from Theodor Mommsen’s edition in Eusebius Werke II.2, Leipzig, 1908, pp. 973–976. Public domain. Punctuation and capitals regularised. No apparatus. The first-person plural at the close is Rufinus’s own.',
  socrates:'The Ecclesiastical History of Socrates Scholasticus I.20. Revised with notes by A. C. Zenos, Nicene and Post-Nicene Fathers, second series, vol. 2, New York, 1890, pp. 24–25. Public domain. AI-assisted transcription of the chapter from the print, omitting title and notes, with new divisions and punctuation.',
  sozomen:'The Ecclesiastical History of Sozomen II.7. Revised by Chester D. Hartranft, Nicene and Post-Nicene Fathers, second series, vol. 2, New York, 1890, pp. 263–264. Public domain. AI-assisted transcription of the chapter from the print, omitting title and notes, with new divisions and punctuation.',
  cyrrhus:'The Ecclesiastical History of Theodoret I.23. Tr. Blomfield Jackson, Nicene and Post-Nicene Fathers, second series, vol. 3, New York, 1906 printing, pp. 58–59. Public domain. AI-assisted transcription of the chapter from the print, omitting title and notes, with new divisions and punctuation.',
  cogitosus:'Vita II, BHL 1457. New AI-assisted English working translation of all 40 sections of the Life in Acta Sanctorum, February I (1658). Latin from the transcription at the Ökumenisches Heiligenlexikon compared with the Paris printing, pp. 135–141. Spelling and punctuation lightly regularised, abbreviations expanded. Without the editors’ titles, marginal references and note letters. In section 37 read paries with Cambrai 865, f. 122r.',
  'vita-prima':'Vita I S. Brigidæ, BHL 1455. Fourteen sections of an anonymous Latin Life in Acta Sanctorum, February I (1658), sections 1–5, 13–16, 100, 104, 106, 113–114. AI-assisted working translation with the Latin from the transcription at the Ökumenisches Heiligenlexikon checked against the Paris printing, pp. 119–121 and 133–135. Spelling and punctuation lightly regularised, abbreviations expanded, marginal references and note letters omitted. Follow the page links for variant readings.',
  brigit:'On the Life of Saint Brigit, Three Middle-Irish Homilies on the Lives of Saints Patrick, Brigit and Columba, ed. Whitley Stokes, Calcutta, 1877, pp. 50–87. The whole English sermon with his Corrections and Additions, pp. 138–140. Public domain. AI-assisted transcription from the print with new headings and paragraph breaks, punctuation tidied and footnotes omitted. […] on p. 53 marks what Stokes says he could not translate. Other dots and brackets follow his text. Ten sections include the Irish, with 7 for the sign meaning “and”. See the edition for expanded letters in italics and for all the notes.',
  laud:'New AI-assisted working versions in modern English prose. The Middle English is from Carl Horstmann, The Early South-English Legendary I, Early English Text Society (1887), no. 34, pp. 197–199, and no. 32, pp. 192–193. Public domain, Internet Archive. Editorial breaks. The midpoint of each line has a raised dot. Some punctuation and capitals adjusted. The brackets are Horstmann’s. Marginal references and footnotes omitted.',
  cassino:'New AI-assisted English working versions in pairs of lines, with the echoes varied and some lines turned round to make room for them. I. Sponsa decora Dei, Latin from d’Achery and Mabillon, Acta Sanctorum Ordinis S. Benedicti I, Paris, 1668, pp. 42–44, compared with Vat. lat. 1202. II. Invocation and O benedicta soror, Latin from Opera Bedae Venerabilis VII, Basel, 1563, cols. 488–489. Both from e-rara. Spelling, capitalisation, stops and accents normalised. Abbreviations expanded. For two changes in translation see the notes on I.76 and II.13. Compare Gabriel Silagi’s edition of 1979 and Adriano Russo’s study of 2022.',
  boddeken:'Alia vita, BHL 7523. New AI-assisted English working translation. Latin as printed in Acta Sanctorum, February II (1658), from the transcription at the Ökumenisches Heiligenlexikon, compared with the 1864 printing, pp. 403–404. Spelling and punctuation lightly regularised. Abbreviations expanded, marginalia and footnote letters omitted. Read naturaliter and pertransire in sections 4 and 7. The editors dispute some of the information in this Life. See the notes alongside it.',
  aldhelm:'De virginitate. Both passages on Scholastica. New AI-assisted English working translation in prose. Latin from Rudolf Ehwald, Aldhelmi Opera, Monumenta Germaniae Historica, 1919, p. 300 and pp. 436–437. Angle brackets mark the letters the editor supplies. The breaks between groups of verses are ours. See Consolino in the notes for the readings of the heart and the fleeces.',
  bertarius:'In natale sanctae Scolasticae virginis. Complete sermon, here in 24 divisions. New AI-assisted English working translation. Latin transcribed from Opera Bedae Venerabilis VII, Basel, 1563, cols. 477–488, e-rara, University Library Basel, UBH Aleph D II 3. Abbreviations expanded, spelling, capitals and punctuation lightly regularised. The attribution to Bede belongs to this printing. The alternative attribution to Bertarius has been challenged. See the first note. The words from Scripture and Gregory follow the sermon, with occasional corrections explained in the notes. For older and later readings see the links to Vat. lat. 1202 and the 1668 printing.',
  alexandrian:'The Life of Theodora of Alexandria. New AI-assisted English working translation of the ancient Greek text, Paris, grec 1454, as printed by K. Wessely in 1889. Consulted through Julie Van Pelt’s reproduction of his first text, Ghent, 2019, pp. 414–438. The numbers are hers. Titles are ours. The appendix, punctuation and apparatus are not reproduced.',
  january:'Menologion of Basil II · Vat. gr. 1613, pp. 297 and 349. AI-assisted reading of the manuscript and working translations with help from the Greek printed at Urbino in 1727, II, pp. 84 and 136. Abbreviations expanded. Spelling, accents and punctuation lightly regularised. On p. 297 the print helps with a stain across lines 5–6. I take ἀστίων in line 2 to mean of good standing. The miniature reproductions are from Wikimedia Commons.',
  september:'Menologion of Basil II · Vat. gr. 1613, p. 2. AI-assisted working translation and reading of the manuscript, with help from the Greek printed at Urbino in 1727, p. 4, especially in the faded last lines. Abbreviations expanded, spelling, punctuation and accents regularised. See the Vatican viewer for the leaf. The separate reproduction of the painting comes from Wikimedia Commons.',
  menologion:'Menologion of Basil II · Vat. gr. 1613, p. 29. AI-assisted transcription and working translation of the Greek of the notice. Accents and punctuation supplied, abbreviations expanded. See the Vatican Library for the whole leaf.',
  metaphrastes:'Selections from the Life ascribed to Symeon Metaphrastes, PG 115, Paris, 1899. AI-assisted transcription and English. Section 1 opening, section 17 and section 21 complete. In the English two readings follow Vatican Library, Pal. gr. 1, ff. 87r and 101r. See the notes on nobility and pay. Punctuation and paragraphing adjusted.',
  judgement:'Dorotheos of Gaza, Instructions. VI in full and four recollections from V, IX, X and XI. Greek from the 1864 copy of Migne, Patrologia Graeca 88. AI-assisted working English and transcription for this guide. The numbering follows the printing. Punctuation, word division and some spellings regularised. Section headings supplied. The Latin and some uncertain readings are discussed in the notes.',
  'gaza-letters':'Ten questions of Dorotheos and the replies of John and Barsanuphius. New AI-assisted working English through the Optina Church Slavonic version, Moscow, 1852, pp. 240–243, 247–249, 251–252. Spellings and punctuation lightly regularised. Editorial headings and paragraphs. The printed footnotes are omitted. For a translation directly from Greek see John Chryssavgis, Letters, volume 1.',
  'gaza-sayings':'Isaac of Thebes 1 and Ammonas 10, Greek alphabetical collection. AI-assisted English and transcription from the Greek of PG 65, Paris, 1864, cols. 240 and 121–124. Word divisions, punctuation and accents normalised. Printed note numbers omitted.',
  'spiritual-son':'Andrei Kovalevsky (1840–1901), Духовник Святогорской Успенской пустыни иеромонах Иоанникий. Душеполезное чтение, 1882 III, pp. 452–483 and 1883 I, pp. 37–68. Both instalments, including the printed notes. Russian transcribed from the public-domain printings. Spacing, paragraph breaks and some punctuation adjusted. Section titles supplied here. New AI-assisted English working translation. Check a difficult reading against the scan.',
  sviatohirsk:'Andrei Kovalevsky, two biographical sketches in Душеполезное чтение. John the Recluse, 1874 I, pp. 310, 331, 400–402. Archimandrite Herman, 1893 I, pp. 192–193. Selected passages from the public-domain printings. Transcribed here, with line breaks, spacing and some punctuation adjusted. New AI-assisted working translation for this reader. The headings give the subject of the sketch.',
  lazarevo:'Повесть об Ульянии Муромской. Attributed to Druzhina Osoryin. In Памятники старинной русской литературы I, ed. N. Kostomarov, St Petersburg, 1860, pp. 63–67. Public domain. Russian in modern letters with punctuation, paragraphs and numbering supplied. New AI-assisted English working translation. The notes indicate readings taken with the help of M. O. Skripil’s comparison of the copies.',
  diveyevo:'L. M. Chichagov (later Metropolitan Seraphim), compiler. Летопись Серафимо-Дивеевского монастыря. Moscow, 1896, selections from II, III, XI, XII and XVII. Public Domain Mark on the scan at Wikimedia Commons. Russian in modern spelling, punctuation and paragraphs supplied. New AI-assisted English working translation. For the whole Chronicle in English look for Ann Shukman’s translation.',
  feast:'Augustine of Hippo. Sermons 280, 281 and the short form of 282 on the feast of Perpetua and Felicity. Latin from J.-P. Migne, Patrologia Latina 38 (1845), cols. 1281–1286. Public domain. Running titles, summaries, references and notes omitted. Paragraphs supplied. New AI-assisted working translation. Compare Hill for a published English translation.',
  erfurt:'Augustine of Hippo. Erfurt 1, longer form of Sermon 282, from UB Erfurt, Dep. Erf., CA 12° 11, ff. 132v–135r. Public domain. Abbreviations expanded, spelling lightly regularised, punctuation and paragraph breaks supplied. Section numbers and comparison with Clemens Weidmann’s edition of 2008. AI-assisted reading text and working translation. A published English version is available in Cobb, chapter 5.',
  lyon:'The letter from Gaul and its setting in Eusebius, The Ecclesiastical History, Book V, Preface to the end of chapter IV. Tr. Kirsopp Lake, Loeb Classical Library, I, 1926, pp. 405–445. Public domain. Punctuation and paragraphing lightly adjusted, section numbers grouped, notes and running heads omitted. The historian himself made the selections. The letters do not survive here in full.',
  way:'Teresa of Ávila, The Way of Perfection. Translated by the Benedictines of Stanbrook, revised by Benedict Zimmerman, OCD. Thomas Baker, London, second edition, 1919. Public domain. Selected paragraphs transcribed from the Wellesley copy. Combined chapter and paragraph numbers supplied for navigation. Spacing, small capitals, type and footnote marks simplified.',
  foundations:'Teresa of Ávila, The Book of the Foundations of S. Teresa of Jesus, translated by David Lewis. New and revised edition with introduction by Benedict Zimmerman, OCD. Thomas Baker, London, 1913. Public domain. Selected paragraphs transcribed from the Toronto copy. Spacing normalised and notes omitted. Chapter numbers added to the paragraph numbers.',
  toledo:'Teresa of Ávila, The Letters of Saint Teresa II, translated and annotated by the Benedictines of Stanbrook. Thomas Baker, London, 1921. Public domain. CXI in part, CLIX and CLX in full. Letter text transcribed from the California copy. Type, line breaks, capitals and spacing simplified. Editorial headings, notes and manuscript notices omitted.',
  seville:'Teresa of Ávila with Isabel de San Pablo in CCXXI. The Letters of Saint Teresa III, translated and annotated by the Benedictines of Stanbrook. Thomas Baker, London, 1922. Public domain. Selections transcribed from the California copy. Type, spacing, capitals and line breaks simplified. Notes and headings omitted. Postscript heading supplied for Isabel’s words.',
  castle:'Teresa of Ávila, The Interior Castle, or The Mansions. English translation by the Benedictines of Stanbrook, revised by Benedict Zimmerman, OCD. Thomas Baker, London, third edition, 1921, pp. 35–300. Public domain. Compared with the Wellesley copy and the electronic texts at the Catholic Library and CCEL. Includes the chapter headings and the Epilogue. Numbered outlines, editorial matter and footnotes omitted. Transcription slips corrected, paragraphs and punctuation lightly edited. VII.iii.6 in brackets from pp. 274–275 of the second edition. See the note there for the witnesses.',
  'antony-letters':'Seven letters attributed to Antony. AI-assisted working translation and reading transcription from the photographed Latin in J.-P. Migne, Patrologia Graeca 40 (1858), cols. 977–1000. Public domain. Ligatures expanded, punctuation and paragraphs editorial. Compare a published translation before citing. See the note at I.1 on the date of the Latin.',
  confessions:'Augustine, Confessions, tr. J. G. Pilkington in Nicene and Post-Nicene Fathers, first series, vol. 1, ed. Philip Schaff. Public-domain text via Wikisource, compared with the Buffalo printing of 1886, pp. 45–207. All thirteen books. Editorial headings, summaries and footnotes omitted. Transcription slips corrected, paragraphing and punctuation lightly edited. Reading titles, prompts and notes supplied here.',
  'holy-mountains':'The confessor of the Holy Mountains. New translation of the complete account in the Russian February volume compiled by Nikodim (Kononov), 10 February. Based on the 33 paragraphs of the Azbyka text. Public-domain work. Headings, Roman numbers, punctuation and shorter paragraphs supplied. The reading notes compare this abridgement with the longer Life by Andrei Kovalevsky in 1882–83 and the account on the OCA site.',
  canticle:'Francis of Assisi, Canticle of Brother Sun. Translated here from the Umbrian printed by Paul Sabatier in Speculum perfectionis, Paris, 1898, section 120, pp. 234–235. Stanza breaks supplied.',
  carthage:'The Passion of S. Perpetua XVIII. New English translation of Robinson’s Latin text, pp. 86 and 88, Cambridge University Press, 1891. His Greek text faces it. Public domain. Title and paragraphing supplied.',
  scilli:'Passio sanctorum Scillitanorum. The complete short Latin account on pp. 112, 114 and 116 in J. Armitage Robinson, ed., The Passion of S. Perpetua, Cambridge University Press, 1891. Public domain. New English translation. The three divisions, headings, paragraph breaks and punctuation are editorial.',
  marburg:'Dicta quatuor ancillarum. New English reading of the complete shorter narrative in Albert Huyskens, ed., Quellenstudien zur Geschichte der hl. Elisabeth, Marburg, 1908, pp. 112–140. Public domain. Paragraphs, headings, punctuation and some modern forms of names supplied here. The page numbers are those of the Latin edition. The longer medieval version and the editor’s notes are separate.',
  assisi:'Mirror of Perfection, longer version. Translated here from Speculum perfectionis, ed. Paul Sabatier, Paris, 1898, sections 121–124. Headings and paragraphing supplied. The date and age are those in the text.',
  infirmary:'Vita S. Dosithei, sections 1–19. New English translation of the complete narrative through the Latin of Balthasar Corderius in Acta Sanctorum, February III, 23 February, pp. 387–390, Victor Palmé, 1865. Villanova copy at Internet Archive. Public domain. Titles, paragraphing and names in Greek forms are editorial. The preliminary discussion, marginal summaries and editors’ notes are outside the translation.',
  fleur:'Thérèse of Lisieux, Histoire d’une âme écrite par elle-même, Cent vingt-cinquième mille, 1912. New translations of selections from V, IX, X and XI, made from the French printing. Facsimiles of the BnF pages at Wikisource. Paragraphs and headings here are editorial. For an English translation based on the separate manuscripts see John Clarke.',
  kyamtha:'Kyamtha Prarthanakramam with the order of Qurbana, Kottayam, 1902. Selections newly translated from the Malayalam. From the beginning of the notice by Vattasseril Geevarghese Kathanar and Konattu Mathan Kathanar, pp. i–ii, and eight petitions from the service, pp. 29–30. Paragraphs and subheadings added. The prayer belongs to the liturgy. Neither priest claims to be its author.',
  vattasseril:'Geevarghese of Vattasseril, Mathopadesa Sarangal, third edition, Kottayam, 1908. Three passages newly translated from Malayalam, main text only. Chapter XIV after the opening definition through point 2, p. 24. Chapter XIX on what the saints know, p. 31, and two sentences on the mediation of Christ near the end, p. 32. Subheadings and paragraph breaks supplied. See the book for two English editions with Scripture references.',
  parumala:'Mar Gregorios Geevarghese, Oorslem Yathra Vivaranam (1895). Selections translated from the Malayalam text, pp. 41, 52 and 55–56 as reprinted by Sophia Books, Kottayam, web edition, 2005. The last three sections form one continuous passage. Divisions and headings added. The bishop sometimes speaks of himself in the plural.',
  nisibis:'Greek Life and Martyrdom of Febronia, under the name of Thomais. New English selections from Acta Sanctorum Junii V, Venice, 1744, sections 4, 6–8, 20, 34, 38, 43. The section numbers are those printed beside the text. Headings and paragraph breaks supplied. For the omission in section 34 see the note there.',
  serugh:'Jacob of Serugh · trans. Dom Hugh Connolly, 1908, The Downside Review 27, pp. 278–287. Public domain transcription by Roger Pearse, 2005, checked against the printed pages. […] marks a row of points in print. Reading headings and some paragraph breaks supplied. Page markers and footnotes omitted, a few printing slips, punctuation and capitals regularised.',
  batnan:'Through Assemani’s Latin, preserved by Abbeloos in De vita et scriptis Sancti Jacobi, 1867, pp. 35–37. A free rendering of the Syriac. The first […] includes badly damaged verses. See the textual note on the word in brackets.',
  tovma:'Selections from the History of Tamerlane and His Successors · translated here from Tovma, Paris, 1860, pp. 34–35, 50–51 and 53. Headings and paragraphs supplied. Teacher generally renders vardapet. Names lightly simplified. Compare Robert Bedrosian’s version in the notes to the Life.',
  narek:'Gregory of Narek · from prayers 12, 14, 72 and 92. New English selections from the Armenian in the 1827 Venice printing, pp. 56–58, 64–65, 366–367 and 474. Paragraphing and headings supplied. The letters follow the divisions in Samuelian’s English edition. See the notes for the different division at 12.',
  debre:'The Life of Takla Hâymânôt · Dabra Lîbânôs, chapter CIV, the opening of CIX and CX. E. A. Wallis Budge, tr., London, 1906. Reading headings and paragraphs supplied, folio references omitted.',
  waldebba:'The Life of Takla Hâymânôt · Waldebbâ version, pp. 354–388. English by E. A. Wallis Budge, 1906. Reading divisions and headings supplied. Capitals, punctuation and paragraphing lightly regularised, references to pages of the Geʿez omitted. For the spellings of names check the scan, especially where the accents are faint.',
  walatta:'Galawdewos · from the prologue to the Gädl, p. 2, lines 16–33. English reading version here from the Geʿez, Conti Rossini, 1912. Headings supplied.',
  abraam:'M. A. El-Baramousi El-Saghir · translated from Arabic in S. H. Leeder, Modern Sons of the Pharaohs, pp. 301–304. No translator credited there. Headings supplied, spellings retained.',
  antonysay:'Apophthegmata Patrum, Greek alphabetical collection, trans. for this reader from PG 65, cols. 76–88. Antony 1–38. Headings, quotation marks and paragraphing supplied. The narrator and the voices heard by the elders are part of the account.',
  mosessay:'Apophthegmata Patrum, Greek alphabetical collection, trans. for this reader from PG 65, cols. 281–289. Moses 1–18. Headings, quotation marks and paragraphing supplied. In other witnesses the last few pieces form a separate group.',
  poemensay:'Apophthegmata Patrum, Greek alphabetical collection, trans. for this reader from PG 65, cols. 337–345. A selection, Poemen 63–101, in order. Headings, quotation marks and paragraphing supplied.',
  synlife:'Life and Conduct of Syncletica. Translated here from the Greek of Patrologia Graeca 28, cols. 1488–1557, including the first-person speeches the unnamed writer gives the women. Scripture is translated as heard in this work. Numbers follow the printed sections. Short headings, quotation marks and paragraph breaks added.',
  syncletica:'Sayings of the elders, the eighteen pieces under Syncletica in the Greek of Patrologia Graeca 65, cols. 421–428. Translated for this reader. Brief headings and paragraph breaks added. The numbers follow this printing. Other collections carry more in her name.',
  sayings:'Sayings of the elders · translated here from the Greek alphabetical collection in Patrologia Graeca 65. The titles of individual sayings are supplied.',
  polotsk:'Life and Praise of Euphrosyne · translated here from the Slavonic in A. Sapunov’s 1888 printing. Titles and reading breaks supplied.',
  lviv:'Short Life · Lviv Historical Museum, MS 108, ff. 133v–135v. Translated here from Yulia Zhurina’s edition, Slavistica Vilnensis 65.2 (2020), pp. 133–134, CC BY 4.0. Headings and paragraph breaks supplied.',
  enclosure:'Neophytos the Recluse · translated here from the Greek printed by F. E. Warren in 1882. The list of places follows Stephanis’s punctuation. Headings and paragraph breaks supplied.',
  peking:'Nikolai Adoratskii · report dated 16 May 1884. Translated here from the 1912 Russian printing. Headings and paragraphing supplied.',
  shizijie:'The Beijing account · translated here from the Russian of 1917, III, pp. 14–15, including the final “now”. Dates as given in the account, without calendar conversion.',
  blondina:'Blondina Gobjilă · two fragments translated here from the Romanian memoir extract at Egumenița. The ellipsis takes us past the words she attributes to Christ. Heading supplied.',
  veniamin:'Bishop Veniamin · one clause translated here from p. 246 of his biographical study. He is reporting what she said, in indirect speech. Heading supplied.',
  ketevan:'Teimuraz I · The Martyrdom of Queen Ketevan. Prose rendering here from the Georgian verse. The headings are supplied. On the first line of 25 see the variant at the foot of p. 28 of Kartvelishvili.',
  tamar:'From the second history of Tamar, attributed to Basili. Translated here from the Georgian of Javakhishvili, 1944, p. 35, lines 19–25. Heading and paragraph break supplied.',
  thomais:'Translated here from the Greek of Delehaye, 1925 · short selections from an anonymous Life. Headings and reading breaks supplied.',
  arta:'Attributed to Job the monk · translated here from the Greek of Moustoxydes, 1843. Headings supplied.',
  korisa:'Teodosije of Hilandar · Life of Peter of Koriša. English reading translation here from the Slavonic in Novaković, 1871 and 1884. Section numbers from 1871. English headings and paragraph breaks supplied.',
  studenica:'Sava of Serbia · Life of Simeon. Translated here from the Slavonic, Šafařík’s 1873 edition. Section headings and paragraph breaks supplied.',
  stefan:'Stefan the First-Crowned · Life of Simeon, end of chapter VI. Translated here from the Slavonic, Šafařík’s 1873 edition. Heading and paragraph breaks supplied.',
  retord:'Pierre Retord to the parish priest of Salles, 10 February 1843 · translated here from the French of 1844. Period language retained. Headings and paragraph breaks added.',
  berneux:'Siméon Berneux to Masson and Simonin, 25 August 1841 · translated here from the French of 1843. Headings added.',
  leocadie:'André Bessette to Léocadie · 31 January 1882. One sentence translated here from the French in the Oratory’s photograph. Heading supplied.',
  kolbe:'Maximilian Kolbe to Maria Kolbe, Auschwitz, 15 June 1941 · one clause translated here from the German. Heading supplied.',
  laura:'Laura Montoya · brief excerpts translated here from Spanish. Titles supplied. See the source for the surrounding passage.',
  ashe:'Robert P. Ashe · Two Kings of Uganda, London, 1890. Headings supplied. The ellipsis on pp. 219–20 marks the omission of two lines of a hymn and their translation.',
  kateri:'Claude Chauchetière · translated here from the French of the 1887 edition. Catherine is Kateri. Headings and paragraph breaks added.',
  kip:'Pierre Cholenec · letter of 27 August 1715. English by William Ingraham Kip, 1847. Period language retained, headings and reading breaks added.',
  crossing:'Andrew Kim · letters to Libois, 1845. Translated here from Charles Dallet’s French edition, 1874. Reading divisions and headings added.',
  han:'Translated here from the French in Charles Dallet, Histoire de l’église de Corée, volume II, Paris, 1874. Headings and reading breaks added.',
  tokyo:'Nicholas of Japan · from the diaries, volume V · translated here from Russian. Each entry gives the Julian date first, then the Gregorian.',
  atka:'From the prefaces to the 1840 catechism. Translated here from the Russian column alongside Unangam Tunuu. Headings and reading breaks added.',
  aminak:'Aminak recalls a massacre before the Orthodox mission. He has just described a ship he thought was Spanish. Translated here from Holmberg’s German, 1856.',
  rafqa:'Narine Fares Agle · two sentences translated here from the French in Cattaneo, p. 18',
  porres:'José Manuel Valdés · Lima, 1863 · translated here from Spanish, reading breaks added',
  valdizan:'Hermilio Valdizán · Rome, 1913 · translated here from Spanish',
  vannini:'Josephine Vannini · letter 58 · two sentences translated here from the Italian',
  camillus:'Cicatelli and Dolera · English edition of 1850 · reading breaks added',
  fullerton:'Georgiana Fullerton · Sadlier edition · reading breaks added',
  dijon:'Translated by the Benedictines of Stanbrook · 1914 · reading paragraphs added',
  juan:'David Lewis · 1897 · paragraph breaks added',
  ascent:'Translated by David Lewis · 1906 · reading paragraphs added',
  scudder:'Translated by Vida D. Scudder · 1905 · reading paragraphs added',
  gkc:'G. K. Chesterton · Hodder and Stoughton, 1923',
  aug8:'Augustine, Confessions VIII, tr. J. G. Pilkington. Public-domain text via Wikisource, compared with the 1886 printing. Chapters V, VI and XII without editorial headings and notes.',
  poss:'Translated by H. T. Weiskotten · 1919',
  ben:'Translated by P. W. · 1911 edition',
  ell:'Translated by H. Ellershaw · 1892',
  'pal-tabor':'Gregory Palamas, Homily XXXIV, On the Transfiguration, in Patrologia Graeca 151, Paris, 1865, cols. 424–436. AI-assisted working translation and Greek reading text from public-domain print, with broken lines at the top of col. 436 supplied from the Jerusalem printing of 1857, p. 194. The 19 divisions are editorial. Punctuation, spelling and paragraph breaks normalised. The wording of scriptural and patristic passages follows the preacher.',
  'pal-crowd':'Philotheos Kokkinos, Encomium of Gregory Palamas, Patrologia Graeca 151, Paris, 1865, cols. 617–618. Two adjacent extracts. New AI-assisted working translation of the public-domain Greek with reading text, using the Jerusalem edition of 1857, p. νεʹ, to supply words at the damaged left edge of the scan. Capitalisation, punctuation and paragraph breaks normalised. The hymns follow Philotheos.',
  'pal-heart':'Gregory Palamas, On Prayer and Purity of Heart, Patrologia Graeca 150, Paris, 1865, cols. 1117–1121. New AI-assisted working translation and reading transcription from the public-domain Greek. Spelling, word divisions, punctuation and paragraphs normalised. In chapter 2 the two readings of the psalm are preserved.',
  'pal-peace':'Gregory Palamas, Homily I, in Patrologia Graeca 151, Paris, 1865, cols. 9–18. New AI-assisted working translation of the public-domain Greek. Greek transcribed for this reader with normalised spelling, punctuation and paragraph breaks. The note on section 3 compares the later text edited by Antonio Rigo, pp. 176–186. Biblical speech follows the preacher’s wording.',
  ostia:'The epitaph for Monica at Ostia, attributed to Bassus. Public-domain Latin in A. Riese, Anthologia Latina I.2, Leipzig, 1870, no. 670, pp. 127–128. Line 6 reads subole here, following the reconstruction in the archaeological park’s guide, p. 101. Couplet spacing added. New AI-assisted English working translation. The fragment is pictured separately below the text.',
  summa:marburgCredit+'Conrad of Marburg, Summa vitae, printed pp. 155–160. Complete letter as transmitted in the report of 1233.',
  'marburg-letter':marburgCredit+'First commission, the covering letter to Gregory IX, p. 155.',
  'marburg-cases':marburgCredit+'Selections from the first commission, cases 1, 3, 14 and 28, pp. 161–162, 163–164, 174–175 and 183–184.',
  ordo:'De ordine and Reconsiderations I.3 · '+beataCredit,beata:'De beata vita · '+beataCredit,'beata-later':'Reconsiderations I.2 · '+beataCredit,
  mart:toursCredit,martEp:toursCredit,gallus:toursCredit,
  ter:'Translated by David Lewis · 1904 edition · transcription checked against the print',
  mac:'Tr. W. K. Lowther Clarke, SPCK, 1916, pp. 17–79, via Roger Pearse. Greek from Migne, PG 46 (1863), cols. 960–1000, via Migne Reading Room. Public domain. AI-assisted transcription checked against print.',
  'naz-nets':'Gregory of Nazianzus, Greek Anthology VIII.156–158. W. R. Paton, tr. The Greek Anthology II (1917, reprinted 1919), pp. 468–469. Public domain. AI-assisted transcription of the Greek and English. Headings shortened and punctuation adjusted. See the scan for Paton’s note.',
  'basil-lamp':'Tr. Blomfield Jackson. Nicene and Post-Nicene Fathers, second series, VIII (1895), p. 46. Greek from Patrologia Graeca 32 (1857), cols. 204–205. Last paragraph of XXIX.73, with punctuation adjusted. Both public domain. AI-assisted transcription. See the scans for notes.',
  pass:'The Passion of the Holy Martyrs Perpetua and Felicitas. Translated by R. E. Wallis, Ante-Nicene Fathers III, Wikisource transcription. Public domain. Here the ancient preface, six chapters and invocation. Printed summaries and editorial footnotes omitted. Paragraphs divided for reading. Compare the 1903 American printing, pp. 699–706.'
}

// Indexed to the text, so a passage opened on its own gets the same care as a chapter in sequence.
export const introductions: Record<string,[index:number, note:string][]>={
  lazarevo:[
    [0,'The son to whom this Life is attributed was born long after these first events. In a household which owned other people, notice who gets to speak. The aunt’s alarm about the fasting of a child deserves a hearing.'],
    [4,'The household tells of long vigils and a visit from a saint. Its praise of endurance offers no timetable for prayer or sleep.'],
    [8,'Famine is followed by an epidemic. Read for the complicated loyalties of the carers. No one needs to go hungry or risk infection to pray for a neighbour.'],
    [11,'The account moves swiftly from two bereavements to bodily practices which can cause real harm. They belong to this Life. Grief deserves help, food, warmth and rest.'],
    [14,'An icon in church and a second frightening encounter at home. The teller will speak both of what she told him and of what he witnessed.'],
    [18,'This second famine includes a brief and distressing account of what people ate to stay alive.'],
    [23,'The woman giving her last instructions has just received Communion. She speaks of what she thinks God asks of the sick. Illness can make even a word impossible.'],
    [25,'What follows is a family account of the finding of relics and of visits to a grave. These reports promise no medical result.']
  ],
  moktsevai:[[0,'These few pages bring us from the deaths of women fleeing a king to the death of Nino.'],[2,'An official uses his sword to frighten the people. Force cannot bring about an act of faith.']],
  nune:[[0,'A word missing from the English changes the story. Read the promise near the end as a promise to worship the God of Nuné. The text printed in 1900 is left as it stands. Healing here belongs to the narrative. A sick person needs care whatever their faith.']],
  nouni:[[2,'This passage remembers a life of prayer, without giving us a timetable to follow.']],
  kartli:kartliIntroductions,
  socrates:[[0,'A sick child and a woman held in captivity. Socrates interprets the encounter as providential. We need neither approve the taking of captives nor expect a cure in order to receive his story. Keep the fasting in its historical setting.']],
  rufinus:[[0,'A Roman Christian writes about people he calls barbarians. His story of a captive’s night prayer, fasting and intercession is no rule of life or substitute for care of the sick.']],
  sozomen:[[0,'The historian imagines the inner delight of a prisoner. Her practice of prayer and fasting gives no instructions about eating or about treating a sick child.']],
  cyrrhus:[[0,'Let the writer tell us what he admires in her life of prayer. His praise of hunger and hard bedding gives no direction for our tables or beds. The account of healing is no reason to put off medical care.']],
  judgement:[
    [0,'Dorotheos addresses a community of monks. Listen for the point where a person who tells the truth does someone else an injury.'],
    [2,'The elder in this story is forgiven. His misery afterwards is no measure of anyone’s repentance.'],
    [3,'A story about slavery. Two children are sold. The speaker imagines what might become of them. He takes the right to buy another human being for granted.'],
    [4,'A talk to monks about the difference between recognising a wrong and claiming to know the state of a soul. It must be possible to name harm and protect people.'],
    [6,'A bishop hides a woman from a crowd. The story presumes to know what the man feels. We hear nothing of her safety. No one owes silence to an abuser.'],
    [7,'An image from the care of wounds. The Apostle is Paul. Read “members” first as the parts of a body, then as the people who belong to a community.'],
    [8,'In the final minutes of his talk Dorotheos asks his hearers to picture a drawing. Where is your neighbour when you begin?'],
    [9,'Dorotheos is speaking to monks about seeking advice. He interprets the thoughts he meets in himself very severely. No one has to abandon their judgement to a spiritual director.'],
    [10,'A lecture about lying begins with an accusation Dorotheos once made in his own mind about a stranger.'],
    [11,'A memory of student days in a talk about how people acquire habits. The teacher is speaking now to a community of monks.'],
    [12,'A recovering man trying to stay awake. His exhaustion belongs to the story. The old man’s account of how to review a day need not keep an ill or anxious person from rest.']
  ],
  'gaza-letters':[
    [1,'A young infirmarian, Dorotheos, is writing to John the Prophet at the monastery of Seridos. In stillness he hopes to give his undivided attention to God.'],
    [3,'John has told Dorotheos to steer a middle course between seclusion and the demands of caring for people. The austere words about friends are addressed to one monk.'],
    [6,'Dorotheos works in a monastic infirmary. His correspondent Barsanuphius lives in seclusion. Notice just how much authority the older man gives to the experienced practitioner.'],
    [8,'Dorotheos writes to John about the people he cares for. The answer can be hard to hear. Someone harmed by a carer is entitled to be heard and to seek help.'],
    [9,'John has already discouraged Dorotheos from handing over his work just to avoid meeting people. Now his colleagues know the patients.']
  ],
  'spiritual-son':sonIntroductions,
  sviatohirsk:[
    [0,'The footnote under the title of the Life runs right across the bottom of the first page. It tells us how a story could get out of a solitary’s cell.'],
    [1,'The man ordained here is John the Recluse, then still called Ioannikios. The young monk who looked after him would later bear the same name. The judgement on the dream is the biographer’s.'],
    [2,'John lived in a cave cut into the chalk. This account includes the effect of the cold on his body and a coffin kept for his use. The rule changed over the years.'],
    [3,'The solitary is John the Recluse. Arseny is his superior. The other monks have views about his life in the cave.'],
    [4,'Arseny is superior at the Holy Mountains. Theodosius had been a spiritual father to Herman and to the young monk Timon, later known as Ioannikios.']
  ],
  way:[
    [0,'Teresa is writing for the sisters of Saint Joseph’s in Ávila. See how long she can talk about friendship before mentioning how many of them there are.'],
    [2,'In the earlier version of the Way, the daughters who want to be taught to pray get a lesson in a game.'],
    [3,'The two prayers are the Hail Mary and the Our Father.'],
    [4,'The last paragraph describes the suffering of Christ in graphic detail. You can stop at the end of section 3 with the glance he longs for.']
  ],
  foundations:[
    [0,'He has had responsibility for others for fifteen years. The liberty Teresa admires in him may be easier to recognise if you leave his hours of work to him.'],
    [2,'Teresa and her brother Lorenzo are looking for a house for the sisters in Seville. There are two very different bargains.']
  ],
  toledo:[
    [0,'To María de San José, prioress in Seville. Their “Father” here is Jerónimo Gracián.'],
    [1,'Jerónima de Tapia has died. Teresa is writing to Diego, her nephew and Jerónima’s husband. Her certainty about the time of a death can be hard to hear.'],
    [2,'Diego has now lost a daughter as well as his wife. This letter went with a request from his uncle.']
  ],
  seville:[
    [0,'From Ávila to María in Seville. Near the end Teresa suggests keeping a note without a sister’s knowledge. A sister in need of help deserves to know who will hear her story.'],
    [1,'Teresa is dictating to Isabel de San Pablo. Watch for a little break in the voice before you get to the signature.'],
    [3,'Two letters from María in Seville have arrived. Teresa is writing with her own hand again.']
  ],
  aminak:[[0,'Aminak remembers a massacre and the taking of children as hostages before the arrival of the monks.']],
  ashe:[[1,'The pages of the original book around this passage describe killings. We enter with the capture of Walukaga.']],
  studenica:[[2,'A son remembers the last days of his father. His account of what a dying man could take is no instruction about how to fast.']],
  'antony-letters':letterIntroductions,
  confessions:[
    [0,'You will hear Augustine address God even when he seems to be talking to himself. Try reading a few sentences aloud. I.1 means Book I, paragraph 1.'],
    [12,'The small boy’s prayer concerns a punishment which is also shown in the fresco.'],
    [136,'This passage includes a bloody scene at the games.'],
    [148,'A girl still too young to marry is promised in marriage. A woman has to leave her son. Both appear here in a story told by the man at its centre.'],
    [225,'In this household even a child asking for water could be refused it. Read for the influence of the servants over the girl who would become Augustine’s mother. Leave the discipline in its historical setting.'],
    [227,'Augustine commends advice to women whose husbands beat them. He also reports the beating of servants. No one causes another person’s violence by speaking up, or owes anyone silence or continued exposure to danger.'],
    [284,'These paragraphs end with an account of sexual dreams and a question about responsibility in sleep.'],
    [288,'A searching account of the writer’s anxieties about pleasure in eating. It offers no rule for anyone else’s diet or fast.'],
  ],
  'holy-mountains':[
    [0,'The full entry for 10 February in a Russian collection. It shortens a Life written by one of the priest’s spiritual sons. Trofim will have two other names.'],
    [1,'In his sixteenth year means he has turned fifteen. The superior threatens the runaway boy with violence.'],
    [2,'His father will bind him by the feet.'],
    [3,'His new monastery is at Sviatohirsk, in present-day Ukraine. An obedience is a task given to a monk.'],
    [5,'The elder’s account of a struggle with demons reaches us through his novice. The men’s treatment of their bodies belongs to their history.'],
    [6,'Timon and Ioannikios are names given to Trofim as he takes on the commitments of a monk. A skete is a small settlement for a more solitary life.'],
    [9,'The monk has no idea who is living in the forest. The civil authorities require people to carry documents.'],
    [13,'Now a deacon, Ioannikios is ill in the infirmary. The icon is an image of Christ’s face. Read the promise in the story closely.'],
    [14,'The priest who hears confessions asks the advice of his own confessor. A penance here has a purpose. The question is whether it can achieve it.'],
    [16,'The Holy Mysteries here are the Body and Blood of Christ. The priest is called out at night to give communion to a dying man.'],
    [18,'The priest remembers what he said to a young woman and what she said to him. She dies after childbirth.'],
    [19,'This passage describes the effects of cancer in painful detail. The way this man received communion belongs to the story. Questions about care and the sacraments belong with the sick person, their medical team and their priest.'],
    [20,'The writer describes possession, violence and healing, with a brief account involving children. His interpretations are those of the Life. The Book of Needs contains prayers for a priest’s use. No one should be restrained or denied medical care on the strength of such a story.'],
    [24,'Two women have travelled a long way to church. The following paragraph uses demeaning language about adults with intellectual disabilities.'],
    [28,'The Holy Mysteries in this passage mean the Eucharist. These are words reported of a nineteenth-century priest. Bring questions of readiness and frequency to your own priest.'],
    [30,'Two accidents are described in detail.'],
    [31,'The people the monk calls his own are his parents. Notice the neighbours at his bedside.']
  ],
  scilli:[[0,'Carthage, 17 July 180. A proconsul governed the province. The genius of the emperor is the spirit associated with him from birth. The oath is a religious act. The hearing ends with a death sentence.']],
  summa:[
    [0,'In 1232 Elizabeth’s confessor writes to Gregory IX. E. is Elizabeth. Her late husband Ludwig was landgrave, the lord of a territory in Germany. The hours are counted from daybreak.'],
    [2,'Elizabeth is a widow with three children. A recluse would undertake to live apart, often in a room next to a church.'],
    [5,'The pages that follow recall a child’s illness and death and the severe punishment of Elizabeth by her confessor. Violence has no place in spiritual direction.'],
    [7,'These reports of prayer and of going for long periods without food offer no instruction about fasting.'],
    [9,'It is November 1231. Elizabeth has made her confession and asked to be buried in the clothes she has on.']
  ],
  'marburg-letter':[[0,'In February 1233 three men put their names to a report on Elizabeth’s life and on the claims of help at her tomb. One of them had already sent a letter of his own.']],
  'marburg-cases':[
    [0,'This is a report of testimony, with a close description of a child’s eyes. The mother’s use of earth from the grave should never be imitated.'],
    [1,'The commissioners describe Beatrix in the blunt language of their time. The note in brackets refers to the later inquiry.'],
    [2,'A court recording a cure also judges a widow’s beliefs. The ugly language about her appearance is part of the record. Illness gives us no warrant to find fault with someone’s faith.'],
    [3,'Notice who speaks for the man in the carriage and where the account seems to turn to the man himself.']
  ],
  marburg:[
    [0,'Four women gave evidence in Marburg in 1235, a little over three years after Elizabeth’s death. Someone has made their words into a life. A landgrave was a territorial lord. Here he is Ludwig of Thuringia. The psalter is a book of psalms.'],
    [4,'Isentrud remembers Elizabeth and her husband Ludwig at table. The women of the court go hungry in what they believe to be a matter of justice. No one should be deprived of food for another person’s conscience.'],
    [6,'The attendants have an unexpected part in Elizabeth’s private prayer. Loss of sleep is no measure of devotion.'],
    [7,'Elizabeth has others hurt her as a religious exercise. No one should be hurt for the sake of prayer. You can pass straight to the visitors.'],
    [9,'The Canon is the great prayer of the Mass. The host is the bread consecrated at the altar. Watch how Elizabeth honours the body of Christ there and on the road.'],
    [11,'Conrad, Elizabeth’s confessor, beats her and the women with her. This is an abuse of his authority. The next reading begins at the time of a famine.'],
    [12,'Isentrud looks back on a famine during the landgrave’s absence. Some descriptions of illness below are graphic. Notice what the children call Elizabeth.'],
    [15,'The landgrave has died on the way to a crusade. Listen for the change of voice when the account reaches the window.'],
    [17,'In Lent, the season before Easter, Isentrud sees Elizabeth at prayer. Compline is the last prayer of the day.'],
    [18,'This passage describes the fear of a forced marriage and includes a threat of self-injury. You can continue with the journey to Bamberg.'],
    [19,'Her uncle the bishop would like the widowed Elizabeth to marry again. What she is about to receive from him may come as a surprise.'],
    [21,'An account of separation from children and friends, enforced isolation and violence. The writer commends an intention. There is no duty to submit to abuse or to keep it secret.'],
    [23,'A new witness is called Elizabeth too. She and Irmgard worked with the widowed landgravine at Marburg. Listen for the moment when one of the women answers back.'],
    [26,'Irmgard remembers a particular patient. There is a close description of sores and their treatment.'],
    [27,'The testimony describes Elizabeth beating an elderly woman to compel a confession. This is violence against the woman and her conscience. You can go on to Irmgard’s account of spinning wool.'],
    [28,'Irmgard remembers a king’s daughter at work. A distaff holds the wool ready to be spun. Her father has sent a messenger.'],
    [30,'The witness is Elizabeth, who served in the hospital. There is an account of distress during prayer, including a plea that goes unheeded. The young man will join the Friars Minor, the brothers of St Francis.'],
    [31,'The punishment of a girl who broke no rule here may be hard to read. It is possible to go on to the evening of the same day.'],
    [32,'Five hundred marks have been distributed among a crowd of people. Look at the difference moonlight makes to the scene.'],
    [33,'A mother leaves her baby. There are now three people called Elizabeth. Keep an eye on what happens to the shoes and the cloak.'],
    [35,'What follows describes a betrayal of trust and physical violence. Conrad orders another man to strike the two women. You may go directly to the conversation over dinner.'],
    [37,'Irmgard is one of Elizabeth’s attendants. She remembers an objection of her own.'],
    [39,'A brief, painful account of a mother’s decision to send her child away. It offers no rule for family life.'],
    [40,'Irmgard admires something about the way Elizabeth cries. No one need justify their tears.'],
    [41,'Two women remember Elizabeth’s last illness. The first has the same name as the person in the bed. One of the things she recalls is an encounter with what seemed to be a demon.'],
    [42,'This is a graphic account of the cutting of a body for relics. You may pass straight to the abbess and the birds.'],
    [43,'Elizabeth has died in Marburg in November 1231. The friends of the dead have gathered to pray.']
  ],
  assisi:[
    [0,'The friars are with Francis in Assisi in 1226. Their story comes to us in a compilation from about ninety years later. Listen for the two quite different audiences for a song.'],
    [1,'In this later Life Francis asks his doctor how long he has to live. Another visitor has a strong idea of what a dying saint should be like. Whose example might the singers be able to follow?'],
    [3,'Francis died on the evening of 3 October 1226. We have left the unfamiliar date and age given at the end of this Life. See the note below.']
  ],
  infirmary:[
    [0,'Abba, father, is a form of address used for a monk. Two brothers here are related by birth. The others are brothers by their common life.'],
    [3,'A frightened boy is given a rule of fasting. This belongs to his story. It offers no guidance for the diet of a young person.'],
    [6,'This page describes extreme restriction of food in old units of weight. It is no pattern to follow. You can leave it unread and continue with the story of the beds.'],
    [7,'The young Dositheos works under Dorotheos in an infirmary near Gaza. His teacher’s rebukes can be painful to read.'],
    [10,'The teacher has first claim even on what the young man sews for himself. A story of monastic renunciation gives no one the right to control another person’s belongings.'],
    [12,'The belief about food belongs to the story of a man’s last illness. Tell those who care for you what you need. Notice the pains the teacher takes to find something else for him.'],
    [13,'Listen for the change in what Dorotheos asks of the sick man. The great elder is Barsanuphius. His blessing is part of a farewell.'],
    [15,'What follows includes severe fasting, loss of sleep and a joke made at the expense of a people. The stereotype of the Goths belongs to the story.'],
    [17,'Dorotheos arranges for the young man to be struck. This is abuse of authority. The narrator admires the boy’s obedience. There is no duty to submit to violence or keep it secret. You can pass straight to the last page.']
  ],
  fleur:[
    [0,'Thérèse was thirteen. Looking back, she tells of a change she calls conversion. Listen for the difference between being made to grow up and finding herself able to do so.'],
    [1,'The queen is Thérèse, so called by her father Louis. At fourteen she needs permission to try to enter the Carmelite convent.'],
    [2,'Thérèse writes about a fear of annihilation. Her language about sin and suffering belongs to the prayer she offers. She cannot speak for everyone who finds belief impossible, or decide how much another person can bear.'],
    [5,'A longer version of the winter walk. The printed text differs in small ways from the notebook quoted in the opening pair.'],
    [8,'She has just told her prioress how happy she was to give up ten minutes of prayer to help a sick sister. Now comes a sound she finds hard to bear while she prays.'],
    [9,'She speaks to Jesus. The military language and the desire for martyrdom belong to her imagination of a life in the Church. This selection stops before her catalogue of torments.'],
    [10,'Thérèse has been imagining other lives she might have led, from priest to missionary, and even the deaths of the martyrs. We leave out the details of those deaths. Now she opens Saint Paul.'],
    [12,'Thérèse is praying. A person who longs to love God wonders why she is so easy to distract. The words about deserving to suffer are hers. Leave the cold and the wet to the bird.']
  ],
  antonysay:[
    [0,'Acedia is the desolation in which even the things one cares for can seem intolerable. Listen for the movement in the answer given to Antony.'],
    [3,'The names here belong to a collection formed over time. It can bring two elders face to face without giving us a date or a witness for their meeting.'],
    [11,'A desert story about appearances, with its own interpretation of what the brothers see.'],
    [13,'In the first story a young man dies before the time he asked for is up. The teller gives no verdict on his fate.'],
    [18,'The saying about a blow is about retaliation. Seeking safety or protection for someone else is always possible.'],
    [19,'The first story describes an act of cruelty. This teacher’s demand would be dangerous to follow.'],
    [21,'The language of the blood and the movements of the body belongs to an old account of desire. The next two sayings shift the ground considerably.'],
    [32,'These are severe demands in a setting of vowed renunciation. The deprivation described here should not be imitated.'],
    [36,'The two closing sayings assume a relationship of trust. No one has the right to demand an account of every movement you make.']
  ],
  mosessay:[
    [2,'The following two stories describe racial humiliation, including dehumanising speech turned inward. The tellers present the abuse as a test. Read only if you wish. The next independent story, about the meal, is number 5.'],
    [8,'A prediction and a story about the killing of monks. Notice whose choice Moses leaves open. His account of his own past carries no judgement on victims of violence.'],
    [10,'Here dying to someone is the language of a moral struggle. Listen for the later explanation, given in saying 14.'],
    [13,'Death here names the end of judgement on a neighbour. The last story draws on the beating of an enslaved person and the death of children in Egypt. Its assumption that someone who is beaten can put a stop to the violence is untrue and dangerous.']
  ],
  poemensay:[
    [1,'These stories press a point about passing judgement and repeating rumours. A person who knows of harm may need to say so, seek protection and help to keep others safe.'],
    [8,'The teacher takes the loss of three members of a family as an image for his own life. Read with particular care if you have lost someone.'],
    [13,'This story about the cost of the monastic life is told of a group of brothers who close a door on their mother.'],
    [16,'Some of this counsel on having a low opinion of oneself can wound. Listen also to the limits the speaker sets on whom to trust.'],
    [27,'The question about leaving the thieves in prison concerns a particular hermit’s response to a theft. Nobody should hesitate to call for help when attacked.'],
    [30,'The visitor’s thought is deeply distressing to him. Notice how little importance Poemen gives to what he has not chosen.'],
    [34,'These words are about judgement of oneself. They cannot transfer responsibility for a killing away from a murderer, or make anyone else responsible for another’s actions.']
  ],
  synlife:[
    [0,'The writer speaks as one of a company. Keep track of we and I, and listen to what they say about their sources.'],
    [9,'The descriptions of eating, the working of the body and the loss of sight belong to a late antique Life. Leave its physiology and fasting practices in their own time.'],
    [16,'Here the concealment praised in section 15 gives way to a detailed account of extreme abstinence, even from water. These are dangerous privations. Please do not attempt them.'],
    [22,'Listen for the particular women being addressed. This is a defence of their chosen virginity. It can be harsh towards people who marry.'],
    [25,'Unwanted thoughts, including sexual images, can be distressing. A thought can arrive without our consent. In section 29 the speaker proposes a violent mental exercise. It is quite all right to leave it unread.'],
    [30,'This is training for a community which is considering giving away its means of support. Nobody should feel bound by the disciplines described here.'],
    [37,'Be wary of the tactics for avoiding praise. You need not claim a fault that is not yours.'],
    [40,'The account of a mother’s fears in section 42 can be painful, particularly for parents and disabled readers. The speaker draws a limit round her words in section 43.'],
    [49,'This is counsel against pride in a particular ascetic setting. No one is obliged to submit to humiliation.'],
    [51,'The extremes of penance here are dangerous. When Syncletica makes light of wrongs, she is trying to save someone from despair. Victims need to be heard and protected.'],
    [57,'She is describing a way in which some people have understood suffering already endured. There is no call here to seek injury or stay with an abuser.'],
    [64,'Listen for the kind of speech the teacher wants to stop. A refusal to pass on gossip must leave room to report harm and seek help.'],
    [83,'At section 84 she interprets illness and disaster through Isaiah. Her argument with astrologers gives us no warrant to tell sufferers why they are ill.'],
    [90,'The writer uses the loss of a baby in the womb as an image of spiritual death. It can hurt to read. The comparison makes no claim about the child’s fate.'],
    [93,'A teaching about stability can never oblige anyone to remain in danger. The advice about food was addressed to a community of ascetics.'],
    [97,'The writer’s account of fever and evil spirits belongs to an ancient understanding of the struggle against evil. It gives no diagnosis.'],
    [98,'When even praying aloud is too much, listen for the point at which the need for an exercise has passed.'],
    [99,'Do not attempt the fasts described here or ignore illness. The sayings address women living under a rule, and press in different directions.'],
    [103,'The writer interprets a grave illness as a contest with the devil. The account is graphic. You can join the women again in section 113.'],
    [109,'Graphic account of bodily decay and a refusal of care. The writer praises endurance. You can seek and accept treatment and relief of pain. There is another way into this room in section 113.']
  ],
  syncletica:[
    [1,'This teacher is addressing people committed to an ascetical life in common. Her sharp words about appetite address her own community.'],
    [5,'A word to those who find that the same difficulty follows them everywhere. There can be very good reasons to leave. Nobody is bound to stay in danger.'],
    [6,'Illness, judgement and the devil are closely linked in the teacher’s imagination. She can address the person who suffers as either sinful or just. Leave judgements about the cause of anyone’s illness out of it. The next two sayings about fasting go together.'],
    [8,'Any rule of fasting must make room for health, treatment and care. Do not use this story to press through illness or to question another person’s need.'],
    [14,'The long fast appears here as a warning. The language of obedience belongs to a particular relationship in a monastery. Abuse calls for protection and outside help.']
  ],
  nisibis:[
    [0,'The men on their way to the city are carrying orders against Christians.'],
    [5,'The body of Febronia has been returned to the convent after her execution. The women speak of her wounds.']
  ],
  serugh:[[0,'Connolly abridges the sermon in several places. Here and in the Holy Week fragment, brackets with dots mark the long breaks in the printing.']],
  waldebba:[
    [1,'The story of a family begins under threat of sexual violence in a raid.'],
    [3,'There are deaths in these stories of conversion. We hear the voice of a Christian community remembering its struggle. We lack the testimony of the people whose worship it opposed.'],
    [6,'A lethal ordeal follows. The people consumed in this fire have no second speech.'],
    [15,'The severe fasting in this account belongs to the story of a hermit. Watch what he asks God to provide for the people who find him.'],
    [19,'No one needs to take a risk with a wild animal to prove their trust in God. Fear can be an excellent warning.'],
    [20,'In the story by the water, notice when the narrator begins to speak of a young man. Leave the cause of anyone’s illness today out of this story.'],
    [22,'The writer pictures an innocence like a child’s. No one should be asked to share a bed or give up a safe boundary as a test of purity.'],
    [24,'This story of healing uses language for deafness and speech loss which can wound today. It gives us no grounds for attributing a disability to an evil power.'],
    [25,'The writer believes he knows the source of Abel’s exceptional vow. It would be dangerous to imitate his refusal of food. Bring concerns about fasting to someone qualified to help, including a doctor and a trusted pastor.'],
    [27,'The next page describes grave bodily injury in a sealed cell and a miraculous survival without water. No one can live this way by natural means. Skip to the second visit of Christ if the account would be painful.'],
    [33,'These accounts of healing at a tomb end in a promise. They belong to a community’s prayer. No one can guarantee a cure or ask you to forgo treatment.']
  ],
  walatta:[
    [0,'He has been watching a bee work. She has brought flowers and water home to the hive, the rock or the hollow tree.']
  ],
  abraam:[
    [3,'A word now often used as an insult means here that the woman could not speak. Keep the difference between a healing reported by the priest and a promise made to anyone who asks. The sequence of events in the next story cannot tell us why a man died.']
  ],
  polotsk:[
    [0,'The narrator addresses a gathering. A boyar is a nobleman. Listen for the first appearance of food.'],
    [3,'Here the habit of the angels means the clothing and the way of life of a nun.'],
    [5,'Holy Wisdom is the cathedral of St Sophia in Polotsk. Keep the severe fasting and long vigils in their monastic setting.'],
    [6,'In the Life the angel has a message for two people.'],
    [8,'The sister whose father is Boris will come to the monastery later. She is a cousin.'],
    [13,'The writer calls this maternal love. Attend to what it might be like to be taught with the threat of fire.'],
    [14,'Two men are called Luke here. One is the patriarch in Constantinople. The painter is traditionally identified with the Evangelist.'],
    [16,'The Life gives the girls words of their own. Their mother’s grief takes just one line.'],
    [17,'Eupraxia is the cousin we met as Zvenislava. The narrator calls her a sister.'],
    [20,'The holy mysteries here are the body and blood of Christ in the Eucharist.']
  ],
  lviv:[[0,'Holy Wisdom is the cathedral of St Sophia. Who can speak for herself in this telling?']],
  enclosure:[
    [0,'Neophytos has just been tonsured, his hair cut as he takes up the life of a monk. He is at the monastery of St John Chrysostom in Cyprus.'],
    [1,'A fruitless search among the caves has left him far from Cyprus. Latros is in Asia Minor.'],
    [2,'Part of the text is lost. A torrent has been diverted. Here it breaks back into the garden.'],
    [3,'The signal comes from a wooden board, the semantron.'],
    [4,'The recluse is telling his brothers what to do when he dies.']
  ],
  peking:[[0,'The Octoechos is a book of services arranged in eight musical modes. A priest-monk is a monk ordained to the priesthood. Nikolai, who tells the story, had a hand in the work.']],
  shizijie:[[0,'Beijing, 1900. Christian households are under attack during the Boxer Uprising. This story includes the death of a teacher and the flight of a family.']],
  blondina:[[0,'Kazan, in prison. She dreams of Jesus crucified at the little window of the cell. As he moves his head in pain more blood flows.']],
  veniamin:[[0,'The bishop relates how Blandina asked Metropolitan Iustin to publish the Akathist to St Parascheva at its full length. This was her reason.']],
  ketevan:[
    [0,'The queen’s grandsons have been taken from her. She longs for news of the children. Her son, the poet, is far away.'],
    [1,'The king’s poem now gives his mother a prayer to say in the face of a demand that she abandon her faith.'],
    [2,'This is the end of the prayer her son imagines, just before she receives Communion in the poem.']
  ],
  thomais:[
    [0,'Her parents have pressed her into a marriage. Her husband Stephen tries to stop her giving alms. Listen to the way she sings a psalm.'],
    [1,'Stephen beats his wife. At the turn to the last paragraph follow the change in whom the writer means by “him”.'],
    [2,'The author tells this as an appearance of Thomaïs to a convent of nuns after her death.'],
    [3,'Stephen abused Thomaïs for years. This story of deliverance at her grave is the last in the writer’s series of miracles.']
  ],
  arta:[
    [0,'The opening genealogy adds a generation. Read for the claim to power the author wants to make.'],
    [4,'The charge of sorcery comes from the narrator. The woman he accuses has no voice here.'],
    [5,'The opening describes torture. The writer goes on to report cures at Theodora’s tomb.']
  ],
  korisa:[
    [6,'Peter leaves his sister while she sleeps. In the lament the author gives her, she asks to die.'],
    [9,'The account of exposure and hunger is dangerous to imitate. What does Peter do when someone brings him bread?'],
    [11,'Listen for a voice the author has already let us hear. Who does he say is speaking this time?'],
    [20,'In the last scene by the river the storyteller describes a violent assault.']
  ],
  ell:[
    [3,'What does Antony learn by going from one person to another? Notice, too, where his sister goes.'],
    [6,'Athanasius gives the tempter the form of a black child. His association of skin colour with evil deserves resistance.'],
    [8,'The account of the beating in the tombs is severe. Follow the friend who comes with bread.'],
    [14,'Once the door opens, look for the people in sorrow and the people who have fallen out.']
  ],
  mac:[[20,'After the prayer, watch what her brother can still make out as the light changes.'],[22,'At the last offices, open “Whose hand?” for a word the translation changes.']],
  'pal-tabor':[
    [0,'A preacher addresses a congregation on the feast of the Transfiguration. He speaks harshly about other teachers. The first two images concern the mouths of mothers and the teeth of snakes.'],
    [1,'Gregory’s violent language about the danger of listening to other teachers belongs to a particular controversy.'],
    [5,'A thought can be distressing precisely because you do not want it. Leave the judgement of the disciples’ hearts with the preacher.'],
    [7,'Gregory thinks a gift made to three disciples can tell us about the world to come. This is no test for judging an unusual experience of our own.'],
    [12,'He is arguing against a view of the light as created. The people he criticises do not get to describe their position here.'],
    [18,'Gregory ends with a severe warning about exclusion and a prayer in which he includes himself.']
  ],
  'pal-crowd':[
    [0,'The archbishop has at last been able to enter Thessalonica. Philotheos, his supporter and biographer, takes up the story.'],
    [1,'In this speech of praise Philotheos describes a humiliating public submission. Take care over whose idea of peace we are being shown.']
  ],
  'pal-heart':[
    [0,'He is asking what it would mean to share in God’s own life. His hard words about the passions are no reason for a distracted person to stay away from prayer.'],
    [1,'Gregory is speaking as a monk. Read his description of great effort in that setting. Leave methods of prayer to the care of a spiritual guide.'],
    [2,'The last lines turn on a familiar word, the heart. Watch how he prepares for it.']
  ],
  'pal-peace':[
    [2,'Gregory describes the destruction of homes and the threat of murder. His comparison between a divided city and a paralysed body deserves to be questioned.'],
    [5,'The preacher connects paralysis and sin in two Gospel stories. His reading gives us no grounds for blaming anyone for a disability.'],
    [6,'The lamp leads straight to a bishop’s claim to obedience. People in the city had opposed his appointment.'],
    [11,'The warning about exclusion is severe. Peace cannot require anyone to return to danger or to give up a claim to justice.']
  ],
  mart:[
    [3,'Stay with the people watching Martin before you read the dream.'],
    [6,'Martin is beaten and later eats a poisonous plant. Leave the account of his diet in the story.'],
    [8,'Chapter 8 tells of the suicide of an enslaved man and of what Martin is said to have done next.'],
    [13,'The destruction of rural sanctuaries follows. Think of the neighbours who defended them.'],
    [17,'There is a distressing account of an exorcism in chapter 17. Leave the acts described with the teller.']
  ],
  martEp:[
    [0,'Sulpicius turns the words of a critic against the Jewish people. Question his treatment of both.'],
    [2,'The account of a fire includes a judgement Martin made about himself afterwards. The account gives no instruction about how to act in a fire.'],
    [4,'Sulpicius imagines the tortures Martin might have suffered in an earlier generation. You can continue at II.15 with the return of the writer’s tears.'],
    [8,'The account of Martin’s death includes his refusal of bodily comfort. It gives no direction for anyone else’s care.']
  ],
  gallus:[
    [0,'Gallus is the man Roberts calls the Gaul. Postumianus has just returned from the East. The writer takes part in the conversation himself.'],
    [9,'The two boys in chapter 10 are beaten. The abbot’s account of humility leaves much to question.'],
    [15,'A story about wild plants follows. Leave the experiment in the telling.'],
    [17,'The two orders given in chapters 18 and 19 are dangerous. Nobody owes a religious superior obedience to such commands.'],
    [19,'At issue is the cost of fame. One man asks for affliction and another is punished for thinking of his family. Neither story gives a rule of life.'],
    [28,'The second half of chapter 2 includes a graphic account of a snakebite. Do not imitate the treatment.'],
    [29,'The account of the journey is violent, both towards Martin and towards the animals.'],
    [31,'A prolonged fast without water is described here. Do not attempt it.'],
    [37,'The account of a soldier and his wife is hard on women. Stay for the story of a woman who makes her own decision about a visit.'],
    [40,'The speculations about the end of the world trade on fear of Jewish practice. They deserve a critical hearing.'],
    [46,'Chapter 6 describes the public distress of people thought to be possessed.'],
    [51,'An execution has taken place at Trier. The next three chapters concern the threat of further deaths.']
  ],
  ter:[
    [124,'Listen for the way Teresa speaks to God in the middle of telling you how hard it is to pray.'],
    [449,'The confessor speculates about the cause of Teresa’s illness. His words are no warrant for blaming a sick person.']
  ],
  carthage:[[0,'Carthage. Condemned Christians reach the gate of the arena. The editor calls their death a second baptism. The Egyptian is a figure in Perpetua’s dream of a struggle with the devil. This passage ends after the crowd demands a whipping.']],
  pass:[
    [1,'The catechumens are preparing for baptism. Listen for the moment the narrator gives way to the first person.'],
    [5,'A father is beaten before his daughter. Notice whose pain she says she feels.'],
    [6,'Perpetua remembers her little brother’s illness and death, with a distressing description of his face.'],
    [14,'This account of childbirth under sentence of death comes from the narrator. Felicity’s words reach us through that voice.'],
    [17,'Before anyone enters the arena there is one last decision to make about their clothes.'],
    [18,'The violence is explicit. You can leave the story as soon as the two women stand together in VI.3. The narrator’s praise of their deaths is no invitation to seek harm.']
  ],
  ben:[
    [2,'Gregory describes deliberate injury as a response to temptation. Do not imitate it.'],
    [4,'Gregory gives a demon the appearance of a black child. Question the association. And notice who actually receives the blow.']
  ],
  scudder:[
    [0,'Catherine is writing to one particular woman in the heat of summer. Leave the directions about food and drink with Agnese.'],
    [1,'Catherine describes severe difficulty with eating. Her letter asks for help. It gives no rule for a fast.'],
    [4,'The name Niccolò comes from the introduction in this edition. Watch for the moment he speaks.']
  ],
  kip:[[3,'A friend has noticed the effects of Kateri’s self-inflicted injuries. The priest telling the story is the man they consult.']],
  porres:[[1,'When Valdés writes of “the discipline”, he means physical punishment.']],
  retord:[
    [2,'The bishop describes torture and a forced act of desecration. Watch for the difference between what a body is made to do and what a person wills.'],
    [5,'The sisters are tortured and deceived. Their names are easy to confuse with the names of the other prisoners.']
  ],
  stefan:[[0,'Stefan, writing about his own father, praises the persecution of dissenters. His account includes mutilation.']],
  han:[[5,'Dallet recounts Joseph’s torture and violent death. The first words are Joseph’s as reported in this later account.']]
}

export const textualNotes:Record<string,Record<number,[string,string,Citation[]?]>>={
  ben:{
    32:['Whose hands?','The boy’s body has lain on the ground. Look for the moment at which Benedict puts his own body in the same place. The word “power” at the end is very carefully qualified. What part of the action can the man on the ground perform on his own? The question Peter asks next is the reason we hear about Scholastica.'],
    33:['What Paul heard','The first thing we are told is that a man very dear to God did not get what he wanted. Read the next line of Paul’s letter too. He has an answer. His trouble remains.\n\nThe older English here gives us mutual comfort over the course of the night. The Latin has the sense of filling each other up, taking turns. They have been at the table the whole time. See what a sermon read in the abbey makes of [the position of those hands](#/read/scholastica-hands).',
      [['io2Cor12','Paul’s request and the reply · 2 Corinthians 12.7–9','55012007'],['scDys','The last sentence of 33.4 · look for satiarent'],['geLove','1 John 4.7–12','70004008']]],
    34:['How large is a cell?','What the English calls a nunnery is her own cell or dwelling, cella propria, in Latin. A great deal has been built around those words. The women of Stanbrook tell the story with some reserve.\n\nFor a more certain piece of geography follow the instructions to the brothers. Where exactly was her brother proposing to lie when his time came?',
      [['scDys','The first sentence of 34'],['scStan','A patron of Benedictine women · read through to the prayer'],['scFranchi','Roberta Franchi on the two chapters · abstract and link to the Italian study']]]
  },
  moktsevai:moktsevaiNotes,
  nune:nuneNotes,
  nouni:nouniNotes,
  torrey:torreyNotes,
  eudocia:eudociaNotes,
  'naz-caesarius':cGregory,'basil-caesarius':cBasil,
  'naz-letters':nazianzenNotes,'naz-lent':lentNotes,'naz-night':nightNotes,'basil-pontus':pontusNotes,
  mac:macNotes,'basil-lamp':eveningNotes,'naz-nets':riverNotes,
  'nyssa-home':homeNotes,'nyssa-case':caseNotes,'nyssa-pilgrim':pilgrimNotes,'nyssa-women':womenNotes,
  resurrection:resurrectionNotes,
  'nyssa-moses':mosesNotes,
  'meletius-antioch':antiochNotes,
  'matthew-50':matthewNotes,
  eutropius:eutropiusNotes,
  'on-harm':harmNotes,
  olympia:olympiaNotes,
  'olympias-life':lifeOfOlympiasNotes,
  sergia:sergiaNotes,
  meletius:meletiusNotes,
  'ecclesiastes-iv':saleNotes,
  theology:theologyNotes,'naz-flight':flightNotes,cledonius:cledoniusNotes,'own-life':ownLifeNotes,affairs:affairsNotes,silence:silenceNotes,farewell:farewellNotes,'naz-father':parentsNotes,'naz-will':testamentNotes,'naz-gifts':giftsNotes,'naz-sister':sisterNotes,'naz-brother':brotherNotes,'naz-epigrams':nonnaNotes,'naz-siblings':familyNotes,'naz-law':lawNotes,praise:praiseNotes,
  'basil-light':lightNotes,
  'basil-maker':makerNotes,
  'basil-kindred':kindredNotes,
  'basil-elias':eliasNotes,
  'basil-cloak':clothingNotes,
  panir:panirNotes,
  mandra:mandraNotes,
  'mandra-latin':mandraLatin,
  'mandra-vatican':mandraVatican,
  pitra:pitraNotes,
  evagrius:evagriusNotes,
  telneshe:telnesheNotes,
  teleda:teledaNotes,
  kartli:kartliNotes,
  socrates:socratesNotes,
  rufinus:rufinusNotes,
  sozomen:sozomenNotes,
  cyrrhus:cyrrhusNotes,
  brigit:brigitNotes,
  cogitosus:cogNotes,
  'vita-prima':firstNotes,
  laud:laudNotes,
  cassino:rhymeNotes,
  boddeken:boddekenNotes,
  aldhelm:aldhelmNotes,
  bertarius:sermonNotes,
  alexandrian:alexandrianNotes,
  january:januaryNotes,
  september:septemberNotes,
  menologion:menologionNotes,
  metaphrastes:metaphrastesNotes,
  judgement:gazaNotes,
  'gaza-letters':correspondenceNotes,
  'gaza-sayings':twoEldersNotes,
  ter:{
    347:['A turn of the page','Look at the last four lines on the left. Teresa is writing here about growing tired. Which of the two will tire first, she of sinning or God of forgiving? On the right the number lxxxi marks leaf 81. The chapter on rapture begins at the very top, with scarcely a line of space between one thought and the next.',
      [['terVerso','The page on the left · 80v'],['terRecto','The page on the right · 81r'],['terVitrinas','The manuscript at El Escorial']]]
  },
  'spiritual-son':sonNotes,
  sviatohirsk:{
    0:['Who kept the notes?','The writer draws attention to a gap. John could speak of his life before seclusion but the man who took down what he said did so only in fragments. Look at the reach of that little word “every” in the intention at the end. Which part of John’s life does the writer have least prospect of recovering?'],
    1:['Before he entered the cave','John had an appointment to hear the confessions of pilgrims before his seclusion. The later bishop’s visit belongs to [another time in his life](#/read/io-candles). In the Orthodox Church an elder can also give counsel quite apart from the sacrament.',[['ioJohnC','The successive appointments · biography in Russian'],['ioConfess','Confession in the presence of the priest']]],
    2:['Why the two names?','The Forerunner is John the Baptist. When the monk receives his new name on the feast of the saint’s death, a small church dedicated to his patron is almost at his door. For the other Ioannikios, who looked after him, see [Timon’s return to the caves](#/read/io-attendant). Be careful with this account of what the solitary could bear. Keep reading to see what changed.',[['ioTobias','The church beside the cell · next to note 14','_ednref14']]],
    3:['Two Thursdays','On the first Thursday the Church remembers the Last Supper. On the Thursday after Pascha she rejoices in the Resurrection. The monk is absent from the cave for both. What does the last sentence add to our understanding of his way of keeping the feast? The Russian word for the danger his brothers fear is прелесть. A man could be deceived precisely in his hopes of becoming holy.',[['ioTh','The first Thursday · the supper'],['ioBright','The second · Bright Week'],['ioDirection','Asking for guidance · Orthodox Church in America']]],
    4:['Within a day','At the end of the preceding paragraph Kovalevsky writes 20 October 1850. The same writer in his Life of Ioannikios has the 21st. Compare the two men’s memories of what Arseny was able to give them.',[['ioHerman','20 October · the paragraph before this one','page=224'],['ioSonA','21 October · p. 467','page=467']]]
  },
  'pal-tabor':taborNotes,
  'pal-crowd':crowdNotes,
  'pal-heart':heartNotes,
  'pal-peace':peaceNotes,
  ostia:{0:['Where the stone breaks off',
    'In the photograph find AVGVSTINE. Then look at the short word VOS in the fifth line. With it, the poem turns from one of them to both. The broken stone preserves that word. What follows it in the reading above comes mostly from copies of the poem.\n\nRiese prints subolis in the last line. One could then hear the line as calling Monica the mother of the virtues of her child. With subole, the reading in the archaeological park’s guide, one can hear that she is happier for her child. The stone breaks off long before it can decide the matter. The English takes the second reading. In the second line the Latin has the singular tui … meriti, as in Riese.\n\nThe name Bassus comes from a heading in a manuscript. The park discusses two men of the same name. The discovery of the fragment in 1945 has yet to tell us precisely where her grave was.',
    [['moRiese','Riese · no. 670 and the readings of three manuscripts','page=569'],['moPasc','The six lines in 1912, before the find · p. 184','page=34'],['moGuide','The find and the reconstruction · pp. 100–101','page=100'],['moPhoto','Tineke Meinema · photograph and another transcription']]]},
  summa:summaNotes,'marburg-letter':commissionNotes,'marburg-cases':marburgCases,
  ordo:orderNotes,beata:beataNotes,'beata-later':reviewNotes,
  mart:martinNotes,martEp:toursLetters,gallus:gallusNotes,
  lazarevo:lazarevoNotes,
  diveyevo:diveyevoNotes,
  feast:feastNotes,
  erfurt:erfurtNotes,
  lyon:lyonNotes,
  ...avilaNotes,
  castle:castleNotes,
  'antony-letters':letterNotes,
  confessions:{
    0:['More than an admission','One act of speaking can acknowledge a sin, profess faith and give praise. Try to hear all three senses of confession in the title. There will be a remarkable test of them in Book X when Augustine turns to the man he is as he writes.',
      [['augNotes1','O’Donnell on the title']]],
    13:['The hand on the boy’s cheek','In the first scene of Gozzoli’s frescoes in San Gimignano a schoolmaster has a hand on either side of a small face. Look across the square. Another boy is being held over someone’s back to be beaten. Watch what becomes of that red gown when [the pupil has pupils of his own](#/read/confessions-33). The painter has given Roman Africa the school of his own time.',
      [['benInst','The school · scene 1','primary']]],
    16:['A little salt','The cross and the salt belong to the welcome of someone preparing for baptism. In Roman Africa even a child who might wait for years to be baptised could already have a position in the worshipping community. Listen to the insistence with which he asks to go further when he is sick.',
      [['augNotes1','The catechumenate in I.17','CB1C11S17']]],
    28:['The printer is innocent','The little shock at seeing a “uman being” on the page is the translator’s way of making us hear someone spoil the first sound of the Latin word for a human being, homo. How long did the offence against a person take to register?',
      [['augLatin1','Latin · I.29','TB1C18S29']]],
    54:['An examination in Carthage?','The eyes of the painter move from a speaker to a very conspicuous book. A fifteenth-century university has come to stand for education in rhetoric, the art of speaking well. Augustine never says he faced this panel. He has quite a different group of young judges in mind.',
      [['benInst','Gozzoli’s university · scene 2','orator']]],
    58:['A former hearer','The men in question follow Mani. Augustine spent years among the hearers, those who supported the more strictly disciplined elect. Even eating could be understood as a work of release for the divine light caught in matter. A former adherent, arguing against this teaching, has made the hunger of the human mind the test of what it can live on.',
      [['augNotes3','O’Donnell on the language of food','CB3C6S10'],['augHelp','Tornau · life and intellectual formation','Life']]],
    77:['What did his friend want?','Set this beside [the sick child who asked to be baptised](#/read/confessions-4). The friend is unable to speak at the moment of baptism. The first words Augustine gives him afterwards check a presumption about his will. We are never told what was known of his wishes beforehand. This story cannot answer a question about consent at a bedside today.',
      [['augNotes4','On baptism in sickness','CB4C4S8']]],
    101:['Heat or heart?','He has been speaking of a closed heart. Then the psalm takes over. The digital text at Wikisource has “heart” once more, where the print and the Latin, a calore tuo, give us the heat of the sun. The same psalm will appear with another number in older books.',
      [['pilkScan','The line in print','page=91'],['augLatin5','Latin · V.1','TB5C1S1'],['augPs19','Psalm 19:5–7, numbered 18 in the Latin Psalter','23019007'+webText('nothing escapes its heat')]]],
    115:['The woman he leaves behind','[Monica](#/read/monica) will have her own story in Book IX. Here her son’s interpretation of God’s dealings with her rests on a distinction only he can make for us. What did she ask God to prevent? What did she most want him to grant? Look for her twice in the surviving part of the fresco.',
      [['benInst','Monica in prayer · scene 3','Monnica-prays']]],
    122:['A class keeping very still','In the picture almost every pupil has someone to talk to. The dog looks like a model of attention. Where, in the picture or in the text, would you look for a sign that the teacher might go unpaid?',
      [['augGoz','The position of this scene in the cycle']]],
    128:['Did people ever read silently?','Augustine is watching a particular man with very little time, in a room that anybody seems free to enter. His guesses about the silence tell us as much about the demands of visitors as about habits of reading. It would take a great deal more evidence to show that other ancient readers could not read silently. The fresco brings the two men into conversation.',
      [['augNotes6','The silent reader','CB6C3S3'],['benInst','Ambrose and his visitors · scene 9','Ambrose']]],
    148:['Whose consent do we hear?','“Wanted two years” means lacked two years. The girl is still about two years below what counted as marriageable age. O’Donnell sets beside the sentence the legal reckoning of twelve for a girl. We do not hear her speak. Look at the things that are arranged in this paragraph without a name attached to the verb.',
      [['augNotes6','On the passives and the question of age','CB6C13S23']]],
    150:['A family before the proposed marriage','“Mistress” may suggest a brief affair. [The earlier account](#/read/confessions-19) stresses fidelity to one woman. They had lived together for about fourteen years and had a son, Adeodatus. Her decision about the rest of her life is reported here by the man who says he could not do the same. Neither her words nor her name have reached us in this book.',
      [['augNotes6','O’Donnell on the separation','CB6C15S25'],['augNotes4','Their earlier life · IV.2','CB4C2S2'],['augHelp','The mother of Adeodatus · Section 9','GendWomeSexu']]],
    164:['The books on the table','We have no list of precisely what Augustine read in Latin from the Greek tradition of Plato. He reads it back through John’s Gospel. Be careful about crediting the Christian sentences here to a Greek philosopher. Augustine will tell us how far the resemblance goes, and where he thinks it breaks down.',
      [['augHelp','Tornau · Augustine’s Platonism','PhilTradAuguPlat'],['augNotes7','O’Donnell on the books','CB7C9S13']]],
    207:['What did the voice say?','First there is a sound Augustine cannot place. Then a memory of Antony supplies a way to understand it. Compare [the first two chapters of Antony’s Life](#/read/life-of-antony-1). There a young man hears the Gospel read in church. Neither story is a rule for finding an answer by opening a book at random.',
      [['augNotes8','Antony and the words of Paul','CB8C12S29']]],
    208:['A second pair of hands','One hand follows the writing. Another reaches out for the book. Read the two decisions in the order in which Augustine gives them. How much turns on Alypius having the freedom to read a little further than his friend?',
      [['benInst','The reader and his friend · scene 10','Paul']]],
    222:['What are they singing?','The letters behind the baptism in the fresco begin the hymn Te Deum. An old story has Ambrose and Augustine improvising it together. Augustine tells us what listening to the hymns of the Church did to him. He gives us no title. He names his son and Alypius as his companions in baptism.',
      [['augGoz','The inscription and the legend'],['augNotes9','The group at the font','CB9C6S14']]],
    224:['The man has a name','Severus had earned a living as a butcher. Ambrose tells his sister that the people who supported him when he lost his sight could testify on his behalf. Some disputed the cure. Read sections 2 and 12 of that letter beside “uncorrupted” here. Ambrose describes the condition of bones and the place of a severed head. For the bishop the dead can defend a frightened church without injuring its enemies. His testimony gives the report a setting. It cannot settle what happened to the man’s eyes.',
      [['augAmbrose','The dispute and the witnesses · Section 17',webText('They deny that the blind man received sight')],['augAmbrose','The protection Ambrose asks for · Section 10',webText('what sort of champions I desire')],['augCity22','Augustine tells the story again · XXII.8',webText('The miracle which was wrought at Milan')],['augNotes9','June 386 and the accounts of the finding','CB9C7S16']]],
    228:['What brought about the peace?','The women who suffer the beating have no part in the written verdict on the new sweetness of the household. The next paragraph deserves to be read very slowly. What might change if Monica’s practice of sifting reports of other people’s faults were applied here?'],
    240:['Words that came back in the morning','The first two stanzas of an evening hymn. Here is a fresh translation. “God, creator of all and ruler of the sky, you clothe the day in the beauty of light, the night in the kindness of sleep, so that rest may give tired limbs back to their work, lift weary minds and loosen the grip of grief.” You will hear [the first line again](#/read/confessions-100).',
      [['augNotes9','On the hymn of Ambrose','CB9C12S32'],['augLatin9','The verses in IX.32','TB9C12S32']]],
    245:['The first time he names her','Only here, after her death and his long prayer for her, do we learn his mother’s name from Augustine. Look for Monnicae in the Latin. How much can the simple act of saying a name at the altar contain?',
      [['augLatin9','The final petition','TB9C13S37'],['augHelp','Tornau · the two women in the story','GendWomeSexu']]],
    279:['Is a negative missing?','The first question reads “as they are willing to be deceived” in the printed English. The Latin has falli nollent. Try reading it as “because they would not want to be deceived, they refuse to be shown that they are mistaken”. Then compare what he says a few lines later. Why might an attachment to the truth itself make the discovery of an error so painful?',
      [['pilkScan','Pilkington · p. 152','page=164'],['augLatin10','The Latin of the question','TB10C23S34']]],
    283:['Who went out looking?','Pass from the past tense to the present, from a cry he heard to a thirst he still has. At the start of the book [he put his questions to the sea and sky](#/read/confessions-73). If God is within, why is so much of this sentence about the senses?'],
    295:['A memory at second hand','He recounts a custom attributed to Athanasius on the authority of what he has heard. Against it he sets something of which we already have [his own account](#/read/confessions-64). Listen for the change between what he thinks about the Church’s singing and what he fears about his own listening.'],
    335:['A different question in the web text','At the point where he asks whether the long time we speak of might lie ahead of us, Wikisource has “Is it nature?” The print reads “Is it future?” The argument depends upon the second reading.',
      [['pilkScan','The question on p. 169','page=181'],['augLatin11','Latin · XI.20','TB11C15S20']]],
    350:['Before this was an example','Go back to [the morning after Monica’s burial](#/read/confessions-69). This is the line her son remembered in bed. To give us a unit of time he uses words which the reader, too, can now remember. When he falls silent, how much of the earlier sorrow can we still hear?',
      [['augNotes9','The hymn in IX.32','CB9C12S32'],['augNotes11','The return of the hymn','CB11C27S35']]],
    354:['Pulled in different directions','Augustine uses a family of Latin words for stretching and reaching. In the psalm our attention stretches between memory and expectation. Now the singer himself feels stretched almost to breaking point. Who can gather that life into one? Try paragraph 39 beside the appeal to the mediator [at the end of Book X](#/read/confessions-90).',
      [['augLatin11','Latin · XI.39','TB11C29S39'],['augHelp','Creation and time · Section 10','CreaTime']]],
    391:['What two readers can share','Suppose we could decide exactly what Moses had in mind. Would that tell us whether he was right? Augustine asks what it takes for a truth to become visible to two readers neither of whom can see inside the other. The answer will set a limit on what either reader can own.'],
    411:['A little hole beside the sea','In a medieval story the boy is trying to empty the sea into a hole on the shore. How much harder to fit the life of God into a human mind. The story is one way of picturing a difficulty. Augustine himself asks us to try an experiment. Can I pull my being, my knowing and my willing apart? Even if I could explain their unity, what right would I have to say I now understood the Trinity?',
      [['benInst','The scene on the left · 12','legends'],['augGoz','The encounter on the shore']]],
    446:['Who is made in God’s image?','The subordination of a wife to her husband has been made part of an account of the order of creation. Look again at [paragraph 33](#/read/confessions-123), where women and men share the spiritual judgement that Augustine calls dominion. What does he have to say about the mind here to hold both positions together? Where would you press the argument?',
      [['augHelp','Tornau · gender and the image of God','GendWomeSexu']]],
    451:['Our work, our rest','[The first prayer](#/read/confessions-1) belongs to a part of creation that wants to speak. What would it mean for the Creator to be able to work and rest through such creatures? Read aloud the last two paragraphs without trying to get to the end of that question.'],
  },
  'holy-mountains':{
    0:['Which account?', 'Here the first person we meet is Trofim. In [the story as it ran in a journal in 1882–83](#/read/spiritual-son-1) a grown man steps forward before the boy does. Andrei Kovalevsky says he was one of the priest’s spiritual sons. Were you to begin with his account of the man he knew, what sort of boy would you expect? Both versions give 1823. A note added to a memoir gives 1832.', [['ioSonA','How Kovalevsky knew him · p. 453','page=453'],['ioRus','Note 11 · Russian','note11'+webText('1882 г. Отечественные подвижники')],['ioPress','Publication of the series · Russian'],['ioTobias','Compare note 15 to the memoir · Russian'],['ioEng','The commemoration in English']]],
    4:['What the listener can do','The elder is a priest as well as a guide. Two things have happened by the end of the scene. One man has spoken in the presence of another, and a sin confessed to God has been forgiven. The account puts the two so close together that the authority of the man guiding the prayer could easily be misunderstood. Read the final paragraph in the Orthodox account of penance.', [['ioConfess','Penance · The Orthodox Faith']]],
    5:['The worm','The word on the site, насыпающего, makes little sense here. On line 13 of the 1882 page you can see неусыпающаго, sleepless. The old man feels a physical reminder of judgement. Neither man’s reported discipline is a proposal for how to treat yourself or someone in your care.', [['ioSonA','The bites · p. 464','page=464'],['ioEng','The kettle and the floorboards',webText('Noticing that there were bedbugs')]]],
    7:['The day, the name and the cross','Kovalevsky gives the same day here but the 20th in [his account of Herman](#/read/io-grief). A history of the monastery gives 20 October too. John too presents a small difficulty. At the time Timon first came to him the recluse was still called Ioannikios. Read [a fellow monk’s recollections](#/read/io-tuesday) and the notes to them. What can a man inherit from his elders?',[['ioSonA','21 October in the printed Life · p. 467','page=467'],['ioYear','20 October in the history · under Некрополь обители',webText('Из братии монастыря здесь были погребены')],['ioTobias','John · note 14','_edn14']]],
    10:['What the wax can do', 'A man beyond the protection of his papers dies in the care of a parish priest. In Russian the peasant says Leonty bade Ioannikios live long, a way of breaking the news that Leonty himself has died. Look back at [what he asked of Ioannikios](#/read/holy-mountains-7) the day they met.'],
    13:['The face on the cloth','The Life expects its readers to know the tradition that Christ once sent an image of his own face to a sick man. In the church story for 16 August you can read of the cloth, water, a messenger and a king. What does this particular image allow a sick man to recognise? See what [one of his spiritual children gave him](#/read/spiritual-son-15) in the printed note to the journal account.', [['ioCloth','The icon from Edessa · 16 August']]],
    14:['How severe?', '[The earlier account](#/read/spiritual-son-16) puts the ordination on 14 August, the day before the great feast on the 15th. Here we have the 24th. For the women’s verdict the Russian uses жестоким, which I have rendered “cruel”. The other English account has “rude”. A bow can be a profound inclination or a prostration. Read on to learn what the priest thinks a penance can do to a soul.', [['ioSonA','The date, and how many priests · p. 480 and footnote','page=480'],['ioSonA','What the women called him · p. 482','page=482'],['ioEng','Compare the recollection in English',webText('At first, Father Ioannikios admitted')]]],
    15:['An unexpected concession','The word ослабу can be understood as a relaxation of a requirement. If someone is already inclined to avoid receiving communion, a prohibition can make the avoidance easier. The other version in English understands the consequence as further weakness. Both versions end with the question of what a particular person can bear. In the journal a penitent asks about [the priest’s own conscience](#/read/spiritual-son-17).', [['ioEng','The words on deprivation of communion',webText('It is not beneficial to deprive a penitent')],['ioConfess','The place of communion in penance']]],
    18:['What was he putting away?', 'In the Russian, a дароносица is the case for carrying the consecrated Gifts on a visit. The other English version says chalice. The Russian transcription leaves some of the speech marks to the reader. I have given the last sentence to the narrator. The account of childbirth tells us something the mother herself is never heard to tell the priest.', [['ioEng','The final moments in the English version',webText('I began unwillingly')]]],
    20:['A verse missing in some Bibles','This text of Matthew includes a verse absent from many copies. In some English Bibles look below verse 20 for a note on 21. Mark 9.29 is a parallel. Do not draw a rule about fasting for someone ill from either text.', [['ioMatthew','The translators’ note on 17:21','48017021-1'+webText('But this kind does not come out')]]],
    21:['Hope and certainty', 'In the Russian he goes home in full hope of recovery. The English account for the feast makes him sure he has been cured. Notice the earlier point about communion. How far does the evidence about the man extend after he goes home?', [['ioEng','Compare the departure for the Kuban',webText('assured of his complete cure')]]],
    23:['Three voices','Try to separate what the young man experienced, what the priest thought explained it and what the narrator believes can be said of all who come to him. The Church’s prayer for the sick is a request, with room for a very different future from the one the writer gives this man.', [['ioAnoint','Holy Unction · The Orthodox Faith']]],
    24:['Where the abridgement begins again','There are [two baptisms in the journal](#/read/spiritual-son-25). In the first a Jewish woman who has run away from home approaches a priest. In the second a friend manages to get a woman in labour out of a crowd. Both women find help at the guesthouse. Here one woman’s story carries the full weight of showing us what hospitality can cost.',[['ioSonB','The point where the stories meet · p. 46','page=46']]],
    25:['Where did we meet Fedya?','We have lost several pages of the story. [In the first instalment of the longer Life](#/read/spiritual-son-10) we meet Feodor Sharonin, called Fedya, a novice with a particular gift for speaking his mind. Here we have only the backward glance in the second instalment. The other English version calls him Theophilos. In a note on p. 474 Kovalevsky tells us Feodor received that name when he was secretly clothed in the mantle. Read [the visit to the infirmary](#/read/spiritual-son-12) with its troublesome dates. How does the loss of that visit alter the balance of the friendship?', [['ioSonA','First mention · p. 469','page=469'],['ioSonA','The friendship and his name · p. 474 and note','page=474'],['ioSonB','The backward glance · p. 48','page=48'],['ioEng','Theophilos in the English Life',webText('Theophilos was not the only one')]]],
    28:['What else was beside the books?','The man who visited this room noticed the places Ioannikios kept in his books. One other detail of the room stopped him short. Put it back by reading [what he asked about the honey](#/read/io-honey). What is the cost of shortening an account like this?',[['ioSonB','The cell in the journal · p. 51','page=51']]],
    29:['A warning that takes a sentence','Have you read the book straight through? Compare this warning with [the first story in it](#/read/io-field) and the second one. Then see how much harder this question is for [a man whose dream came true](#/read/spiritual-son-30). Would you have counted the arrival of the visitor as evidence too?'],
    32:['Two kinds of prayer at a bedside', 'Anointing and the prayers for a departing soul come on different days and have different purposes. The description of the body covers a very short time. The burial closes this account. In the longer Life the scene changes. [A sick man receives a telegram](#/read/io-telegram). For the later history, including the recovery of the priest’s remains in 2008, read the closing paragraphs of the account at the monastery.', [['ioSonB','The telegram · p. 68','page=68'],['ioAnoint','The distinction in the last paragraph'],['ioThere','Closing notices · Russian',webText('7 июля 2008 г.')],['ioSong','What the singers ask of him now']]]
  },
  canticle:{
    0:['Who is doing the praising?', 'In the first invitation Francis sings with all the creatures. Then the word changes. The Umbrian per can suggest several things. We have used “through”. Try “for” at the first mention of water, then “by”. Does she have a voice? When someone forgives, is God praised by the very act of forgiving? For the distinction between the two deaths, hear the promise to the church in Smyrna.',[['frPoetics','Ardissino on cum and per · in Italian','page=46'],['frCantRead','The sun and the word for day · line 7','page=7'],['revTwo','Revelation 2:11 and note','74002011'+webText('The victor shall not be harmed')],['frCanticle','Another translation into English']]]
  },
  carthage:{
    0:['Whose eyes drop? Whose voice speaks?', 'In this Latin the vigour of Perpetua’s gaze makes everybody else look down. Manuscript B has her lower her own eyes. Compare Wallis in [the first paragraphs of VI](#/read/passion-7). His “assembly” is “heaven” in both texts printed by Robinson. His “that noble-minded woman” remains unnamed in the Latin. The Greek actually names Perpetua. We have followed the Latin even in the odd image of covering up their freedom as one might cover a body with a garment. The man with the net and the hunters are participants in the arena.',[['passLatin','Latin XVIII and the variant in B at the foot of the apparatus on p. 86','page=99'],['passLatin','The Greek on p. 89 names Perpetua','page=102'],['passPrint','Wallis, p. 704, right column','page=717']]]
  },
  pass:{
    1:['Who is named together?', 'The Latin places Felicity next to Revocatus and calls her his fellow slave. We meet Perpetua by a series of names for relationships within a free family. In this printing her name is Vivia. Robinson prints Vibia. Look out for the moment when someone else calls her sister.',[['passLatin','Chapter II of the Latin on p. 62','page=75'],['passPrint','Wallis, I.1 on p. 699','page=712']]],
    5:['A word missing two letters', 'The odd “no long” is in the 1903 printing too. Read “no longer”. In the Latin the child no longer asks for the breast and his mother is spared physical distress. The woman who tells the story calls this the will of God. For her grief when her father was struck she has a very different image of what it means to be in another’s body.',[['passPrint','End of II.2 in the left column of p. 701','page=714'],['passLatin','End of VI on p. 72','page=85']]],
    14:['Reading below a heading', 'On p. 703 a later heading promises a delivery without suffering. In the account itself another person hears the pain. The Cataractarii are people guarding the prisoners. This woman’s response to her guard comes through the final narrator. Notice the last word about her daughter.',[['passPrint','Title of chapter V in the right column and the answer overleaf','page=716'],['passLatin','Felicity answers in chapter XV','page=97']]],
    17:['A different account of the eyes', 'Does Perpetua lower her eyes or does everybody else lower theirs? [Compare the exchange at the gate](#/read/perpetua-gate) in a fresh translation from Robinson’s Latin. The reference to an Egyptian looks back to [a dream Perpetua has already interpreted](#/read/passion-4).', [['passLatin','Look at the very last variant under the Latin text on p. 86','page=99']]]
  },
  scilli:{
    0:['An emperor and two consuls', 'The opening gives the date by naming the consuls. Counting inclusively from the first day of August gives 17 July. Robinson knew the second name as Condianus but printed Claudianus, the reading of his witnesses. The first reply leaves it open for an instant who “our emperor” might be. Does the man who asks for the oath hear the same thing we hear by the end of this page?', [['scilOriginal','Robinson’s discussion, pp. 110–111','page=123'],['scilParallel','The date and the oath, sections 1–3']]],
    1:['In the box or beside it?', 'The grammar allows us to ask whether Paul wrote the books as well as the letters. Hunink explores the alternatives. A different question is whether we can hear any of Paul’s letters in the answers. Try [a few lines of Romans](#/read/scilli-paul) beside the first speech. Compare the claim about the invisible king in the First Letter to Timothy. Neither comparison can establish what was in the box.',[['scilBox','The problem of the books in Hunink’s sample','page=3'],['scilKing','1 Timothy 6:15–16','62006015'+webText('the blessed and only ruler')]]],
    2:['Six more names', 'We have no speeches here from the additional six. The notice for 17 July adds a night in prison and another appearance. Compare the last line in the two editions of the Acts. One ends in a report of an execution. Here the last verb about these twelve people is in the present tense.',[['scilJuly','The commemoration in Italian',':~:text=Martiri%20Scillitani'],['scilRecent','The short alternative ending at section 17'],['scilOriginal','The last words of this version on p. 116','page=129']]]
  },
  marburg:{
    0:['How close to the witnesses?', 'The women were heard in January 1235 in the inquiry into Elizabeth’s holiness. The court companions Guda and Isentrud come first, then Elizabeth and Irmgard from Marburg. The text is already a work of writing. The shorter account here is earlier than the raising of Elizabeth’s relics in May 1236. The longer Libellus adds a prologue, an ending and details along the way. We have no original set of minutes in front of us.',[['dictaVersions','The two versions · Bavarian Academy, in German'],['elizBook','Wolf on the editions, pp. xvii–xviii','page=18'],['dictaLatin','Huyskens introduces his text and manuscripts in German','page=134']]],
    2:['Whose vow?', 'Look at the shift back to Guda as the sentence turns. We take the earlier vow mentioned at the end to be hers. Isentrud, the next witness, has a separate account of Elizabeth’s promise.'],
    5:['Who told her?', 'In the Latin a masculine “who” turns us back to her husband. We understand him to have warned her about the dishes. Where Huyskens prints impiis, making the dishes themselves impious, other copies simply have “his”. The next journey is called a magna dieta. It might also mean a great assembly to which she was following him. The miles are left as the writer compares them.',[['dictaLatin','End of p. 115 and note 23, then p. 116','page=139']]],
    9:['Why a lamb?', 'The witness sees Mary in a woman coming to church with her child. Luke has the family at the Temple offering a pair of birds, what the law allowed a mother who could not afford a lamb. What does this mother give away when she gets home? At the Rogations the Church goes out in procession to ask God’s blessing on the land and on human labour. The Friars Minor are the brothers of St Francis.',[['dictaTemple','Luke 2:22–24','50002022'+webText('When the days were completed for their purification')],['dictaLamb','Leviticus 12:6–8','03012006'+webText('When the days of her purification')],['dictaRog','What the Church asks at the Rogations, paragraph 245',':~:text=the%20rogation%20processions']]],
    15:['What are they singing?', 'The Friars Minor are Franciscans, here at the night office, Matins. Te Deum is a hymn of praise. Before you decide how Elizabeth felt about the treatment she received, read the speech she makes on leaving the house. Later in the account she is able to stay with her brother-in-law if she will accept what is put on the table.',[['dictaLatin','Another account of the difficulty over property, p. 129','page=153']]],
    17:['“As mentioned above”', 'Earlier in this passage we were told only that she knelt for a long time looking at the altar. The host is the bread offered at Mass. The backward glance seems to take for granted something we have only now been told. It is worth going back to check. The compilers and the readers do not start with the same knowledge.',[['dictaLatin','The scene at the foot of p. 122, the question on p. 123','page=146']]],
    19:['“From overseas”', 'The words de partibus transmarinis belong to this account. They can mislead us about where Ludwig died. He died in 1227 at Otranto in southern Italy, on his way to the Holy Land.',[['elizBook','The chronology, pp. ix–x and note 5','page=10']]],
    21:['What has happened to the word “she”?', 'The writing suddenly gives us a first person. Isentrud twice tells us what her mistress felt. We know very little about what she herself felt as she left. Watch how soon the account returns to the intentions of Master Conrad.'],
    22:['The limits of obedience', 'On this account Conrad had agents watching for an occasion to accuse Elizabeth, cut her off from old friends and hurt her. He remains responsible for his actions. For a sense of the distance from here to Catholic practice at its best, consider the freedom concerning the direction of conscience which the Latin Church now requires superiors of religious institutes to respect.',[['dictaFreedom','Canon 630, especially paragraphs 1 and 5',':~:text=Superiors%20are%20to%20recognize']]],
    25:['Did she say “us” or “you”?', 'The Latin printed here has nobis, “for us”. Four manuscripts, A, B, C and E, have vobis, “for you”, and omit the word for “we do”. Try hearing the answer this way. “Things like that are good for you. I don’t know if it’s like that for other people.” A change of voice can make it a question again. The punctuation cannot tell us her tone, or whom she meant by other people.',[['dictaLatin','The middle of p. 128 and notes 28–29','page=152']]],
    27:['What the Latin says', 'Invitam compulit. She forced the woman against her will. Huyskens prints these words. His note 13 records an omission of the end of the sentence in other witnesses. The beating itself is there either way. The writer wants us to know how much Elizabeth wanted the sick to receive the Eucharist. The Church calls the sorrow of heart by which one turns away from sin contrition. It is a gift of God. The account can tell us nothing about that woman’s heart.',[['dictaLatin','See p. 129 and the variant in note 13','page=153'],['dictaActs','Contrition in present Catholic teaching, paragraphs 1451–1453']]],
    28:['Who took the distaff?', 'The sentence begins with Irmgard giving evidence. Then we have several verbs that could apply to either woman. We take it that Elizabeth was ill and Irmgard tried to get her to rest. The name is supplied in English. For the early difficulty with the landgrave’s family, compare [the first account of her departure](#/read/elizabeth-hearings-8).', [['dictaLatin','The two women on p. 129, notes 26–28','page=153']]],
    30:['Did anyone feel the fire?', 'There is testimony about the heat that met the women’s hands. There is a report too of what Berthold went on to do. The attribution to prayer belongs to the account. No physical effect of this kind can establish what another person has received from God. It is right to take a cry for help seriously.'],
    31:['Why keep the hair?', 'The story ends with the testimony of Hildegund herself and of others. The writers say they saw the hair. What the narrative makes of it is that an injustice delivered the very thing she wanted most. Yet her desire for religious life could never have given anyone the right to shame her.'],
    34:['The other woman’s story', 'The accusation of ingratitude runs right through the story. It has been made for us even before the account of the family’s departure begins. We hear that they could go no further. We never hear from either parent why they left the child.'],
    36:['Whose prayer?', 'The words which Conrad sings begin Psalm 51, numbered 50 in the Latin tradition. It is the person praying who asks to be cleansed of sin. Try hearing it that way while reading this account. The river is Elizabeth’s image, told to us by Irmgard. It can be a way of hoping after violence. It must never be a reason to stay in danger.',[['dictaPsalm','Pope Francis on the speaker in the Miserere']]],
    37:['The servant calls her “you”', 'The Latin has two ways of saying it. The lady wants her household to use tu, the familiar singular. In the very next exchange Irmgard addresses her respectfully as vos. She thinks Elizabeth may gain something in God’s sight from lowering herself. The Church speaks of merit because God gives human beings a real part in what he does in them. Who must make the first move, even in this matter of where to sit?', [['dictaLatin','Tu and Vos, p. 136','page=160'],['dictaMerit','Catechism paragraphs 2008–2010']]],
    39:['Have we heard this before?', 'In the account of her departure from the castle we were told the children went elsewhere for food. In the story of Conrad we are told what their mother asked of God. Here we hear about a single child of eighteen months. Before making one story out of all three, notice the different reasons given and the difficulty of knowing when this happened.',[['dictaLatin','The children and the cold, pp. 121–122','page=145'],['dictaLatin','The prayer ascribed to Elizabeth, p. 126','page=150']]],
    41:['Was it Christmas?', 'The time of night makes her think of the child at Bethlehem. Elizabeth died on 17 November 1231. There is the wonder of the infant in his weakness making a star. The friend who told the story had gone to sit beside a woman who was dying.',[['elizBook','Wolf’s preface, p. x','page=11']]]
  },
  assisi:{
    0:['Who tells us this?', 'Sabatier’s edition put the name of Brother Leo on its title page. There is good reason to read this as a later compilation, possibly made about 1317–18. We can hear how a community understood the last days of its founder. We cannot take down what Elias said from a witness in the room.',[['frAnon','Franciscan Authors · the anonymous compiler','SpeculumPerfectionis'],['frLecture','Noel Muscat on the two Mirrors','page=3']]],
    1:['What did he call the doctor?', 'The man’s name in Latin is Bonus Johannes. There are several readings for the word Francis uses instead. Here we leave the puzzling Bembegnate of Sabatier’s text in place. Compare his variants at the foot of p. 238 with Brother John in the version quoted by Tom Nairn. What difference would it make to this conversation if you could address a doctor as brother?', [['frSpec','The disputed word','page=469'],['frSister','The Franciscan comparison',':~:text=a%20doctor%20from%20the%20city%20of%20Arezzo']]],
    2:['A second audience','One brother has worried what the people outside might think of all this singing. Another wants everyone to hear how cheerful the dying man was. There is a difference between the joy Francis claims for himself and the example expected of him. A person who is dying owes nobody a display of joy. Look at the grief the two singers bring to the words.'],
    3:['The year and the age','The Mirror gives forty years and the year 1227, on the Roman date corresponding to 4 October. Sabatier questions the age and explains the year by a different way of reckoning when a year begins, the Pisan style. We have left the text as it stands. See Benedict XVI for the evening of 3 October 1226.',[['frSpec','The final lines and note 1','page=477'],['frAudience','The account of the transitus, or passing',':~:text=on%20the%20evening%20of%203%20October%201226']]]
  },
  infirmary:{
    0:['Who is the great elder?','The narrative begins with Dorotheos, still a pupil. Read [his own questions to the elders](#/read/gaza-books) about the care of the sick. The history of hospitals by Sung Hyun Nam puts the two kinds of evidence side by side.',[['dos388','Continue the Latin at the top of p. 388'],['doroJ','Read the discussion and notes, pp. 8–10','page=8']]],
    2:['Who brought him up?','The Latin calls him the officer’s favourite. Note d on the last page suggests a son and compares another rendering. The Orthodox Church in America calls the officer his grandfather. The boy’s account of himself is exceptionally short.',[['dos390','See note d on p. 390'],['doroO','Read the first paragraph of the calendar Life']]],
    3:['The woman has no name here','The Latin leaves her description at a woman in purple. The identification with the Mother of God comes explicitly in the calendar account.',[['doroO','Compare the account of Gethsemane']]],
    7:['A pledge at the turn of the page','The Latin gives two verbs in the plural. Let us begin. Let us take care. Then comes the word arrha, a pledge or first instalment. What might be the rest of the gift? Read the first few lines on the next page of the Latin.',[['dos389','The continuation on p. 389']]],
    8:['Who begins again?','Here the teacher speaks to one person. The second command to begin is singular. We have heard him include himself the first time. These differences belong to the telling of the story. We have no way of hearing the original conversations.'],
    11:['An excellent knife','I take the difficult sentence about beauty to mean that fitness for purpose set the limit on the elegance of the equipment. Note i on the last page compares two ways of describing the job the knife does.',[['dos390','Last note on p. 390']]],
    13:['One prayer or two?','The Latin has two appeals in succession. At first Dorotheos calls the whole practice prayer. When Dositheos is too ill for it, his teacher can still distinguish the words he had been saying from the remembrance of God. [Dorotheos himself once asked](#/read/gaza-city) how anyone could remember God while so busy at work.'],
    15:['Late at the vigil','Two offices renders duas sequentias, two successive parts of the worship of the night. Notice who is waking whom. Someone has decided to let him sleep. Compare the [two brothers his teacher needed](#/read/gaza-guest) at the same service.'],
    16:['The sense of a joke','The story counts on its hearers sharing a caricature of the Goths. It also depends on the fact that the person addressed cannot tell that he is being mocked. The incident begins at the foot of one page and runs on to the next.',[['dos390','Continue on p. 390']]],
    18:['Where was the visitor?','The Latin reports a sight granted in answer to prayer. The short calendar account calls it a dream. In both, another man’s recognition of the young monk helps answer the brothers’ objection.',[['doroO','Compare the ending of the short Life']]]
  },
  fleur:{
    0:['A shorter remark','In the notebook the father is tired after midnight Mass and expresses relief that it is the last year. The judgement about what is childish is part of the printed version. The last paragraph looks back to Luke 5.5. Who casts the net in the Gospel?', [['lisChristmas','A · 45r, the shoes']]],
    1:['Where did she put it?','On the handwritten page she cannot recall his words. She knows exactly what he did. She tells of putting the flower in her copy of the Imitation at a chapter on loving Jesus above everything. Here the flower is fixed to a picture. The Carmel shows the picture in question, with a dark stem across the figure. The two accounts could both be true. Neither supplies a sequence.', [['lisFlower','A · 50v, the book'],['lisPicture','The picture'],['lisPictures','The archive’s caption',':~:text=Th%C3%A9r%C3%A8se%20a%20coll%C3%A9%20cette%20fleur']]],
    2:['From them to us','See John 1.5 and Luke 18.13–14. In the Gospel a man in the Temple asks mercy for himself. Thérèse turns his prayer into a plural. At both mentions of her brothers the handwritten page has simply “frères”. This printing adds first “unbelieving”, then “guilty”. Keep an eye on the word “them” too. The distance has not gone away.', [['lisTable','C · 6r, the prayer']]],
    3:['What has gone missing','At the point where the comparison resumes, the notebook has an interruption. Near the bottom of C 6r Thérèse tells her prioress that the little tale has suddenly turned into a prayer. She wonders what interest her reader can find in these disordered thoughts. How differently would we read this neatly arranged chapter if the editor had left that in?', [['lisTable','C · 6r, last six lines'],['lisGen','The making of the book']]],
    4:['Inward or intense?','The printed page has intense where the notebook has intime, inward or private. The difference matters. Thérèse is thinking about a grief no one can see. Her question concerns the love for which she bears it. There is no warrant here for inflicting pain, concealing a need or measuring faith by the severity of distress.', [['lisFears','C · 7r, near the foot']]],
    5:['A practical reading of Matthew','The hidden service takes its language from Matthew 6.4 and 25.40. The hourglass belongs to the person who needs to go. Put it beside [Teresa’s hourglass](#/read/teresa), which tells her how much longer she must stay.'],
    6:['Whose hands?','Before the music on C 29v, Thérèse describes Saint-Pierre trying to manage her bread with damaged hands. A few lines later is the smile. Pay attention to the parenthesis in which she tells us when she found out what Saint-Pierre thought of it.', [['lisMusic','C · 29v, opening lines']]],
    7:['How many instruments?','In the notebook it is one instrument. In this printing it has become several. Even the remembered sound, before we get to the imagined room, comes to us through the hands of an editor.', [['lisMusic','C · 29v, lower half']]],
    8:['The noise of two shells','The printed book suggests a rosary. On C 30v, near the top, she compares the sound to two shells rubbing together. A simile tells us how the listener heard it. It cannot tell us what the other sister was doing. The joke about quiet works particularly well alongside [Teresa on the prayer of quiet](#/read/life-of-teresa-15), chapter XIV, section 1.', [['lisNoise','C · 30v, the noise']]],
    9:['Two desires','She imagines a priest at the Eucharist. She also imagines Francis declining ordination. Here we learn how Thérèse understood Francis. That is a separate question from what can be established about his life.'],
    10:['Bending down to look again','On p. 213 the line about lowering herself is set in quotation marks and attributed in a footnote to John of the Cross. Look at the foot of B 3r and the turn to 3v. It is Mary Magdalene bending down by the empty tomb who shows Thérèse how to keep looking. Compare John 20.11–16.', [['lisMagdalen','B · 3r, last lines'],['lisHeart','B · 3v, first lines']]],
    11:['What she supplied','Read 1 Corinthians 12.12–31 and the opening of chapter 13. The heart as an organ within the body is Thérèse’s way of crossing from one chapter to the other. Notice her correction of the word “joy” in her account of what happened next.', [['lisHeart','B · 3v, the heart']]],
    12:['When nothing is visible','In [the last notebook](#/read/therese-night) a country disappears in the fog. Here a little bird fixes its eyes on a sun it can no longer see. There is no argument in the letter that will make the clouds disperse. Watch for the one decision the bird can still make.',[['lisB','B · 4v–5r'],['ls5r','B · 5r, top of the page']]],
    13:['Is the bird still in the light?','Look halfway down B 5r. The bird has not changed its place. Thérèse adds, in parentheses, that it is still in the sun’s rays. It chases a worm, finds a puddle and gets wet. The edited French text of 1912 switches to the first person and reads “je m’éloigne de vous”, I draw away from you. The older English has the same change of direction. Read on down the handwritten page. After getting distracted the bird even falls asleep, quite sure that it is still looking. What, if anything, has gone on uninterrupted?',[
      ['ls5r','B · 5r, the parenthesis and the sleep'],['lis11','French printing · p. 218','218'],['soulOld','Older English · XI, the swallow','id00763']]]
  },
  kyamtha:{
    0:['Sunday', 'The compilers speak of each Sunday as a feast of the Resurrection. The book includes the order for the Eucharist, or Qurbana.'],
    2:['At the foot of the leaf', 'Suthara is the last office in the evening group. The notice goes on to say where to find the concluding prayers and which parts to leave out when lay people are praying without a priest. In the last two lines on the page the same word follows each name. Kathanar means priest.'],
    3:['Two worlds', 'This world and the next appear together again and again in the book. The company in which the prayer is said may be larger than it seems. Notice whom the last petition introduces.']
  },
  vattasseril:{
    1:['A distinction', 'The writer distinguishes a gift from a property of God. Between this sentence and the next selection he argues from the powers of Satan after the fall and insists that the prayers of the departed and the living are possible only through Christ.'],
    2:['One word twice', 'The Malayalam uses the same word for the mediation of Christ and the intercession of the saints. The question is whether one action must detract from the other.']
  },
  parumala:{
    0:['Reading the letters','“English letters” here means the Latin alphabet. The bishop tells us what he made out in 1895. The notes to the Malayalam edition place this on the Mount of Olives.'],
    4:['The hand he cannot see','Earlier in the book there are other hands he can see. Read the last paragraph on p. 52, where the pilgrims have to board a ship in rough water.']
  },
  nisibis:{
    0:['Two ages', 'The Greek calls the city Sibapolis. It also makes Febronia eighteen here. In section 7 she has lived eighteen years in the convent already and was two when she came. The Syriac account in English gives twenty. These are ages in a story set in the reign of Diocletian.'],
    1:['A door and a curtain', 'The women of the city are permitted to listen. Hieria asks to talk. The disparaging description of her religion belongs to a Christian storyteller imagining how she would plead for the meeting.'],
    3:['What is a sister?', 'In the preceding sentence Febronia recognised the woman as a stranger. Read the word sister from both sides of the conversation. A woman of the city has already used it of a nun she has yet to meet.'],
    5:['A voice in Syriac', 'The gap marks a few words of Syriac preserved in Greek letters. Brock and Harvey, note 29, warn that the transcription is corrupt. The English renders the Greek writer’s own explanation. Compare Mark 5.41. The preceding plural, holy bodies, is present in the Greek. The last speaker in that lament is Hieria here. Check note 27 in the Syriac translation for Etheria, also spelt Aitheria.'],
    6:['Until the third prayer', 'In their translation from Syriac, Brock and Harvey take us through to the prayers of the Third Hour. Here we have kept the more literal Greek. The act of worship begins at midnight in both.'],
    7:['A second informant', 'Lysimachos is the young official sent out with Selenos at the start. The first person at the close is the narrative’s claim about its authority. Compare the historical introduction in Holy Women of the Syrian Orient.']
  },
  batnan:{
    0:['What did the child receive?', 'At line 106 the Latin has aquam, water. On the facing page Abbeloos protests that the Syriac does not say it. Water occurs in the comparison immediately before this, which may explain the addition. Of the fifteen or sixteen lines that followed, he could scarcely make out two whole verses. The lines in the local reading are the part in square brackets in his Latin, taken over from Assemani.']
  },
  serugh:{
    1:['The doors of the bride', 'The bride is the Church. The sermon will return to the question of just where you are standing at these doors.'],
    2:['The women’s voices', 'The hymns, madhrâshê in Connolly’s spelling, are songs of teaching. Look at the chain of verbs addressed to a listener between this choir and the two Testaments.'],
    4:['Who is leaving?', 'A word for someone preparing for baptism is catechumen. Connolly pictures a baptised member slipping out of church as the catechumens are dismissed. The preacher is arguing from the particular gift of baptism. Ask your own Church about participation today.'],
    5:['A verb the translator cannot quite catch', 'At “lights down” Connolly hears a word for overshadowing and dwelling. Compare the coming of the Spirit upon Mary in Luke 1.35 and the Word dwelling among us in John 1.14. On p. 282 he offers “when they ask for him” as another possibility for “when they petition Him”.'],
    6:['One voice', 'The congregation speaks of my debts. Connolly points out on p. 283 that the verse did not oblige Jacob to use the singular. In “He forgives her who died for her”, the one who died is the Bridegroom.'],
    7:['Coming or going?', 'Connolly thinks these are the church doors. His first offender goes out with people under instruction. This one proposes to come in at that instant. The poet reports what the man might say.'],
    8:['What could be heard?', 'Connolly notes on p. 284 that the word for whisperings can also suggest an incantation. He thinks Jacob has in mind a solemn prayer that people can actually hear.'],
    10:['Bread and Body', 'In the second sentence, Connolly reads “but” after “it was not bread”. His note on p. 286 explains that he has dropped a single letter in the Syriac, a prefixed waw which he thought spoiled the sense.']
  },
  tovma:{
    0:['Who refused?', 'Yusuf refused Gregory’s plea. I have supplied Gregory’s name for clarity. In Tovma’s account another intercession has a different outcome. The last sentences refer to the lifting of an excommunication.'],
    1:['The change of subject', 'The old man is there in the Armenian. In the next sentence the verb for sharing out is singular and there is no new name. We have left it open who hands out the food. The word for teacher is also the title of a learned monastic preacher, a vardapet.'],
    3:['How many names?', 'The tally is Tovma’s. So is the second Karapet. This is a second telling, further into the History. Between the two extracts there is a longer list of Gregory’s earlier students, and a description of what he taught.'],
    4:['Two losses', 'The passage ends here with the prayer for mercy. The man named in the next sentence, who died the same day, is Yovhannes of Metsop. The words that follow about burial and mourning are easily assigned to the wrong teacher.']
  },
  narek:{
    0:['Which name was it?', 'Gregory is playing on the Greek sense of his own name. The two words for it here are Armenian. The first, Արթուն, means awake. The second, Հսկող, means someone who keeps watch. See also note 11 to the English prayer in Samuelian.'],
    1:['Why the jump?', 'These are selections. Between them the poet heaps up words for the shame of a public judgement. He asks that the words which he has written against himself may spare him from having to hear them from the mouth of God. There is one more petition between this and the close.'],
    4:['What comes next', 'The poet will ask about his eyes, prayers, bowed head, knees. See how many ways there are of asking for help. The passage here stops at the hands.'],
    5:['Where the selection ends','Read on in the full prayer to see what Gregory has to say about Aaron and the priesthood. Compare those polemical lines with what Jesus actually says of the priest in Luke 10:31.'],
    7:['The words for nightfall','On pp. 57–58 in the Venice edition the little heading and letter Դ begin well before the skylight, at the request for sweetness. The same lines fall under C in Samuelian. Here the selection crosses into his D up to the prayer of all the elect. The tracks at the door are difficult. Compare Samuelian, p. 37, who sees the outer surface of the door.'],
    9:['Two go-betweens','Միջնորդ can mean a mediator or intercessor. Samuelian understands the pair to be mallets. Listen to how the two pieces of wood act between heaven and earth. The sound must carry, and yet even here the poet can be frightened.']
  },
  debre:{
    2:['A saying about light','Budge gives John 1:5 for comparison. The evangelist speaks there of the light shining in darkness. The sentence given to Jesus in the Life has a different form and speaker.']
  },
  waldebba:{
    0:['Behind the translation','For the Geʿez and an Italian translation Budge points to Carlo Conti Rossini’s edition, Rome, 1896. The page numbers in the headings here are for the English.'],
    4:['The governor’s names','At baptism Ḳârâra Wedem becomes Gabra Wâḥad. The printing also has Kafar Wedem here and Gabra Wedem in the story of the basket. Watch the pair of prisoners. The story seems to require just one governor.'],
    6:['A psalm and a stick','Budge cites Psalm 68:1 and wonders if the victorious staff refers to the wood for the fire.'],
    8:['The growth of a pupil','For the branches and the cedars Budge gives Psalms 80:11 and 92:12.'],
    16:['The sound of a poem','Compare Psalm 27:1–3, the reference given at the foot of the printed page.'],
    18:['A prayer for help','The note in the printing points to Psalm 22:19. In the New American Bible the corresponding appeal is in verse 20.'],
    20:['Two uses of water','The English has baptize twice in quite different circumstances. A nun is washed with water over which Tekle has prayed. Later a young man is baptized and anointed. Be slow to infer a second sacramental baptism for the nun. Compare the Ethiopian Church on one baptism and on the uses of holy water. Both are linked from the study.'],
    24:['A missing word','On p. 377 the printed text reads that mayest. Supply thou after that.'],
    30:['An earlier name','Compare Fesḥâna Ṣĕyôn near the beginning on p. 356 with Feshḥâ Ṣĕyôn here.'],
    31:['Who followed him?','The gloss Elijah is printed on p. 384. For the successor compare Abba Elisha in chapter CX of the Dabra Lîbânôs version.'],
    32:['Three days, three months','Both intervals occur on pp. 385–386. The story of a deacon’s return also takes a different form in chapter CXI of the longer Life.'],
    33:['Translation','Here the word means the solemn removal of the saint’s remains to another resting place. The story includes more than one move.']
  },
  walatta:{
    1:['Reading the pronouns','The writer breaks into the first person, then addresses a group. A little further on he calls to both monks and nuns. In this printing his own name is missing from the beginning. See the note to p. 1.']
  },
  abraam:{
    2:['The date and a spelling','The year 1597 in the Coptic calendar corresponds here to 1881. The unusual plural nunnerys is in the printing.'],
    4:['A hand on a head','The reference is to 1 Timothy 5:22. Discernment about ordination is one way of hearing the warning. The priest puts it beside the need to listen to the people.']
  },
  antonysay:{
    0:['A verb that goes on','The final verb is an imperfect, esōzeto. The story leaves him in the course of being saved. What sort of thing has he learnt by seeing someone like himself?'],
    1:['The second question','An answer directed to a particular person. It tells us nothing about how the unjust acquired the wealth he has noticed.'],
    5:['The past','What would it take to accept responsibility for a wrong, as in 4, while giving up the work of going over it for ever?'],
    8:['Against Christ','Listen for 1 Corinthians 8.11–12, where the issue between Christians is food. Then read [Moses cooking for his visitors](#/read/moses-smoke).'],
    9:['The word for stillness','Hesychia is a quiet in which attention can be kept alive. The word for tautness will come alive in the conversation about the [hunter’s bow](#/read/antony-bow).'],
    10:['Two readings','The footnote to the printed Greek records an alternative in Latin, “of the heart”. Read with section 26 of the Life of Syncletica on what memory brings into a locked house.'],
    11:['A true report','He can name a fact of the journey. For these brothers a correct report had seemed to prove the trustworthiness of its source. Notice what their question becomes once he has named the donkey.'],
    12:['A word for coming down','Synkatabainein means to come down alongside. Antony has to adjust what he asks of the brothers. In the Greek printing there is no explicit sentence of disapproval from the hunter.'],
    13:['A space of time','We are not told what he did, or what he hoped to do during those ten days. The story draws a veil precisely where a curious listener might want it lifted.'],
    15:['Whose prayers?','The answer sounds hard beside the sayings on what God gives. Look for the change in who must address God, then listen to the end of [the encounter over the porridge](#/read/antony-porridge).'],
    18:['Three degrees','Matthew 5.39, followed by two lesser demands. In the end it is the elder’s disciple who is issued with an order he can fulfil at once.'],
    20:['A second chance','For a related image, with a different risk, see [the ship in calm weather](#/read/syncletica-calm). Here it is the people on shore who can sink the wreck.'],
    21:['Movement and consent','Compare Ephesians 5.18 and Luke 21.34. The elder distinguishes the body’s natural life from a decision of the will.'],
    23:['Thrice holy','Trisagion means “thrice holy”. Think of the angels’ song in Isaiah 6.3. The teller does not give the words the doctor was singing.'],
    25:['Which Moses?','The visitor has brought a sentence from the book of Leviticus. Think of the Moses of Sinai here. Ammonas testifies to hearing a voice and sets an exact limit to his evidence.'],
    28:['Who has to repent?','The expression translated “bowed down in repentance” is literally to make a metanoia. The body can say what a change of mind involves.'],
    30:['An emperor’s letter','Compare the correspondence in Athanasius’ Life, section 81. The exchange with Paul has its own point, which depends on keeping the two forms of address different.'],
    31:['Love and fear','Compare 1 John 4.18. The fear in that verse has to do with punishment. The compiler has set beside it the call to keep the fear of God always in view.'],
    33:['Walking distance','The ninth hour falls in the afternoon. The last line gives the distance in road markers. First the two men measure with their own bodies how far a monk can walk between eating and nightfall.'],
    36:['To whom could I go?','Deuteronomy 32.7 passes the question from father to elders. Compare [Poemen’s ninety-sixth saying](#/read/poemen-thought) on the limits of sitting in a cell.']
  },
  mosessay:{
    0:['More with us','Compare Elisha and his servant in 2 Kings 6.15–17. Both stories move the person who needs courage to a place from which he can see how much company he has.'],
    1:['What he carries','The Greek of this edition has a basket with holes and sand. Now hear [the answer about carrying sins](#/read/moses-peace) in number 16. The elder can carry something which, to judge by his words here, he cannot even see.'],
    2:['A question asked after the meeting','The story lets Moses say he was troubled. No one hearing it can use his silence as evidence that the treatment did no harm.'],
    3:['Whose judgement?','The word applied to him in both stories is Aithiops. In the second, the term of contempt about the skin is difficult even for the editor of this printing, who notes different forms. The Greek has the superior addressed as Pope. This is an Egyptian setting. The anonymous account is no record in Moses’ own hand.'],
    4:['Two stories about the clergy','It is worth reading the last sentence as slowly as the first. No explanation of the smoke by Moses is recorded. “From Egypt” marks the visitors as coming from the settled land into the desert.'],
    6:['Ripe or sour','The facing Latin makes the contrast explicit. The little saying about the value of withdrawal now has a narrative attached by its position. What becomes of the visitor who interrupts it?'],
    9:['What the survivor sees','Matthew 26.52 is addressed in the Gospel to someone who draws a sword to protect Jesus. The word for what concealed the survivor, seira, can mean a rope or cord. The teller needs a witness in the room after the killings.'],
    12:['Petra','The place name means rock. The account places this story in the cycle about Moses at Scetis. It gives no reason to locate it in the famous city in Jordan.'],
    13:['A second beginning','A note across the foot of the Greek and Latin pages records witnesses that set a separate heading here, introducing seven chapters sent by Moses to Poemen. The numbering in the body of this copy runs straight on to 18.'],
    16:['Agreement','In the compressed Greek the things prayed about are left unnamed. The sense seems to be that one cannot ask to be rid of a fault and keep choosing to commit it.'],
    17:['A bitter image','The exchange uses Psalms 46.1, 25.18 and 118.6, followed by Exodus 12.30. The admonition at the end binds two duties together. The listener must refuse to join in the wrong, and refuse to hate even the person speaking ill of the wrongdoer.']
  },
  poemensay:{
    6:['A source of alms','Compare the Greek form of Proverbs 15.27, where the line about mercy and faith occurs, and 16.6. What does the nameless brother have to do with his hands before he can act on the teaching?'],
    8:['Two women','Matthew 15.21–28 and 1 Samuel 25.23–35. Ask where the God of the second scene would be if one followed Poemen’s allegory. In the narrative Abigail in fact prevents David committing bloodshed.'],
    9:['Whose mourning?','The men stop and look and put their question to someone else. There are limits to what their comparison can tell us about the mourner. Compare [the men who witnessed their own mother’s grief](#/read/poemen-mother).'],
    13:['Just inside','In the Greek the subject of “standing on the inside” has to be supplied. The teller has just named Anoub as well as Poemen. Keep both men at the door as you listen.'],
    14:['A very short answer','Dikaiōmata can speak of requirements of justice or of righteous acts. The short exchange gives almost no clue to the point of the question. Then come visitors with an allegation about a bishop.'],
    15:['Dinner','It is the collector who calls the visitors heretics. The story reports their view of the ordination. Poemen’s reply gives us no decision about it.'],
    23:['The Lord’s own practice','See Matthew 18.21–22. The answer lets the question run back the other way. Could God ask of Peter what he will not do himself?'],
    24:['Comfort','The Greek and Latin printed here both ask about praying. The reply seems to come from a different conversation, citing Isaiah 40.1. Try pausing between the two before supplying a connection.'],
    27:['Two betrayals','He is a hesychast, someone dedicated to stillness. It would be possible to hear an outside noise as an intrusion into a peace still intact within. Poemen asks him to consider another order of events.'],
    29:['Staying awake','Synaxis is a gathering, here of people keeping vigil at worship. The request is for permission to use their hands. Poemen describes what he does with his.'],
    30:['Against his will','The story concerns the terror of being held responsible for a thought a person hates. Thoughts can recur in spite of a person’s best efforts. Duration is no test of consent.'],
    34:['A murderer every day','Titus 1.15, and compare 1 John 3.15 on hatred as murder. The elder is startling his questioner out of the habit of comparison. This is no measure of the wrong suffered by a victim.'],
    36:['When does it stop?','Notice the distinction between acknowledging the act and the endless charge brought by the thought. Help with the second can take time.'],
    37:['Vessels','See 2 Timothy 2.20–21. The writer asks how something can be useful to the master of a house. Compare the question the brother actually asked.']
  },
  synlife:{
    2:['A little about her childhood','The claim to have listened to her contemporaries is the writer’s. Compare the admission of ignorance in section 15. The name of Athanasius is attached to the work in one tradition. The editor discusses difficulties with it immediately above section 1.'],
    3:['A heavenly assembly','Synklētos is a senate or council. The word can be heard in her name. The writer turns a family’s move to the city of Alexander into a journey towards another citizenship.'],
    4:['A bird from the trap','Compare Psalm 124.7, or 123 in the Greek numbering. The account of the brother about to marry leaves the manner of his departure unclear.'],
    7:['Wedding music','Behind the contest with fire and beasts lies the story of Thecla, the hearer of Paul. For the dance see Exodus 15.20–21, for the taste of the Lord, Psalm 34.8, and for the wedding clothes, Galatians 3.27. The writer weaves words from different passages into one ceremony.'],
    10:['Two sisters','The sister had already been introduced in section 5. Here what has happened to her eyes comes to the fore. We are never given the conversation in which the two women decided to leave.'],
    14:['Doing good unseen','Matthew 6.3 speaks of giving alms. Notice how large a field the biographer has given those two hands.'],
    17:['The will to give','When you come to section 76 see what becomes of this small detail at the end of the inventory.'],
    20:['Who is the poor person?','Hear Proverbs 22.22 first in the context of the duties of the rich. Then listen to the visitors answer with Matthew 10.8 and the parable in Matthew 25.14–30. What they have come for is a share of an invisible fortune.'],
    22:['A crop and an account','Read the numbers beside Matthew 13.8 and the closing words beside Luke 17.10. The parable gives a size to the harvest. The use of those sizes to distinguish ways of life is the teacher’s.'],
    25:['At the door','Distinguish the coming of the face, which can be quite involuntary, from the consent she fears. She draws on Ecclesiastes 10.4. The figure in Job 40 is Behemoth, read here as an image of the devil.'],
    29:['The missing cloth','The person doing the washing is the same. Look for the difference in the cloth itself. Now read [the short saying](#/read/syncletica-wash) and see how much of the answer survives there.'],
    31:['Reading the Gospel aloud','Compare Luke 18.18–23. The exchange about the letters is an interpretation of the episode, in the form of a speech. It has no place in the text of Luke.'],
    35:['A mother and a root','First Timothy 6.10 has a root where the teacher gives us a mother. Her account of the birth of the viper belongs to the natural history she inherited.'],
    39:['Acedia','Here the word is used of a sorrow that works against the good one might do. This is an account of temptation, of limited use in trying to understand another person’s grief and of no use for diagnosing an illness.'],
    42:['Other food','The listener addressed in section 42 is tempted to give up a solitary calling. For a very different judgement on the time a mother spends with her child, listen to [Zélie Martin](#/read/zelie).'],
    46:['In the dark','The writer lets the word seem do some work here. Look at the supposed advantages of seeing clearly by day. Compare [the city and the mountain](#/read/syncletica-room).'],
    48:['Two medicines','The first combines Psalm 51.4 with the opening of the psalm. The second is thanksgiving, as in Psalms 9 and 138. The ambition to go up is heard in Isaiah 14.13. The psalm numbers in these notes generally follow English Bibles.'],
    49:['Two voices','Psalm 22.6 is followed by language that belongs to Abraham in Genesis 18.27, although both sayings seem to be put into David’s mouth. The last image is from Isaiah 64.6.'],
    51:['The right word for one person','Read Hebrews 11.31, Acts 9.13–15, Matthew 9.9–13 and Luke 23.39–43. The measure of an offence is different from the measure of the mercy open to someone who has committed it.'],
    54:['The limits of a comparison','The teacher’s picture of the different treatments a physician might give belongs to the medicine of her day. What matters for her is the danger of having just one remedy.'],
    59:['The fire','Read [the saying that begins with the smoke](#/read/syncletica-smoke). In the Life there is time for some of the people to leave.'],
    62:['Before sunset','The words about anger that she takes from the Lord are in Ephesians 4.26. The first half echoes Psalm 4 in Greek.'],
    67:['A bed at supper','The picture is of reclining to eat. Well or badly applied to the couch reappears as a judgement on a life. The teacher makes the person sitting in judgement try the couch.'],
    69:['A psalm turned round','Psalm 18.26, Psalm 17 in Greek. The speaker answering her opponents makes the act of turning into the work of bringing someone round.'],
    70:['Three neighbours','The person named third at first now comes first as a rescuer. Read each description afresh. At the end ask what happens when the next house along is carrying fuel.'],
    72:['Would it be better to give?','She is speaking to women who have given everything away. Turn to [Sarah of the Desert](#/read/sarah), number 7, for a defence of giving with mixed motives. What sort of purity can each woman afford to wait for?'],
    74:['Waiting at table','Read Genesis 18.1–8. This is an adventurous telling of it. Sarah makes the cakes. A young man prepares the calf. Is the speaker distinguishing the labour of preparation from the honour of standing by the guests?'],
    75:['The unwitnessed act','Compare Galatians 6.14 and Matthew 5.7, 28. She takes the extension of the law of adultery to desire as a precedent for extending the beatitude on mercy to a desire to give. The words “in soul” do not appear in the beatitude in Matthew.'],
    78:['Two endings','The shorter version in [the sayings](#/read/syncletica-house) has the collapsing house. Look here at the change of art, from perishable painting to carving.'],
    80:['Genesis','The Greek genesis can mean origin or birth. The writer is attacking the claim that the configuration of the heavens at one’s birth fixes one’s conduct. Listen for the same word at Matthew 1.18 in section 84.'],
    83:['Who creates evils?','Isaiah 45.7, then Hebrews 12.7 and Jeremiah 10.23. She distinguishes calamities, which she thinks can turn a person towards God, from the evil one can choose. A reader may well ask whether there is room enough here for the protest of Job.'],
    85:['Alpha','The same signs which make up words in Greek can also be used for numbers. Alpha is one. Next come the children of Psalm 8.2, Matthew 19.14 and Matthew 18.3.'],
    87:['A small experiment','The speaker does not name the man. What he observes has its limits. The question is what he can know in his cell, given the controversy over foreseeing an entire life.'],
    88:['The ninety-nine','In Luke 15.3–7 the lost thing is a sheep. Here the flock turns into a person’s deeds. Compare the hand at the end of Psalm 37.24 with the hand held out to a child in section 109.'],
    90:['Three births','The washing means baptism. What she calls the third birth continues to unfold in repentance. Listen for the present tense in the last sentence.'],
    91:['The wedding comes back','At section 8 it was Thecla standing beside Syncletica. Whose heads are crowned this time? For prayer with understanding, compare 1 Corinthians 14.15. For the lamps, Matthew 25.1–13.'],
    96:['Two cities','She is asking how a person may live the life of a solitary among others. Read this with [the person who saves the ship in the dark](#/read/syncletica-calm).'],
    97:['Words in a fever','Among the voices are Psalm 118.18, 2 Corinthians 12.7, Psalm 66.12 and Psalm 4.1. The words about the death of sin put an interpretation inside the quotation from Psalm 118.'],
    98:['A difficult consolation','The little word great now belongs to what a sick person can do. Some of the language about loss of sight or hearing will be painful. How little has the writer allowed us to hear from the sister introduced in section 11?'],
    99:['Testing the coin','Symmetria means a right proportion. The saying about money changers is attributed here to Jesus, cautiously. John Cassian too puts the command in a desert teacher’s mouth in the first Conference, chapter 20. “Greeks” here means pagans.'],
    101:['Two accounts of the same wind','This is the last of the long speeches. Read [the shorter collection](#/read/syncletica-illness), numbers 7–9, to see which sayings keep each other company there.'],
    105:['The reckoning','The writer treats Syncletica’s three and a half years as a tenth of Job’s thirty-five. The book of Job does not supply that duration for his illness. Read the arithmetic as a way of making a claim for this woman in the company of Job and the martyrs.'],
    109:['Who is speaking?','This is the biographer’s account of what the women received through their eyes. When the physician comes, the teacher will have words of her own again.'],
    110:['A burial','Compare John 19.39–40. The physician’s language belongs to care for the dead. In the writer’s telling it makes possible a small relief for living people. The narrative gives no secure modern diagnosis. See how differently this part of her life ends [in a calendar](#/read/syncletica-page).'],
    112:['After Amen','The printing adds a collector’s prayer for grace, invoking the Mother of God and the fathers whose Lives he gathered. A closing notice names Arsenius of Pegada in connection with the discourses. A note traces both paragraphs to the papers of Combefis and says they are absent in Cotelier. Here the Life ends with the doxology.']
  },
  syncletica:{
    0:['Hebrews 12.29', 'First the person draws near. At the end notice where the fire has to be kindled.'],
    1:['Two uses of a word', 'The Greek word rendered first as self-mastery and then as chastity can have both senses. She wants a discipline of the eyes as well. The dismissive generalisation about people outside the monastery is hers.'],
    3:['Honeycomb', 'Compare Proverbs 27.7. Her sting is in the verb for making fun of something. The full stomach can teach the senses contempt. These instructions about food belong to a monastic setting.'],
    4:['The second garment', 'Note 85 under the column sends us to section 30 of the longer Life. The clothes there are also whitened. Keep reading to see the damage the work can do.'],
    6:['Several voices', 'Among them are Psalm 118.18 on chastening, Paul on the thorn in his flesh in 2 Corinthians 12.7, Psalm 66.12 on fire and water, Psalm 69.30 on pain and Psalm 4 on room in a tight place. The psalm numbers here follow common English Bibles.'],
    8:['Wind or spirit?', 'Pneuma can mean either. The image gives the sailors a choice of waiting for the weather to change or struggling with the waves. Notice that the voyage can continue in either case.'],
    10:['Moses', 'Here it is the Moses of Scripture. Hear Luke 18.9–14 and the flint turned into a spring in Psalm 114.8.'],
    12:['Before sunset', 'Ephesians 4.26. The writer places the last responsibility for wrong with the devil. This is a word against hatred. No one can use it to excuse the wrongdoer or hurry the person hurt into a meeting.'],
    14:['Proportion', 'She calls this symmetria. She contrasts a discipline with an internal measure with one driven to extremes. Even the first has to anticipate the time when a person can do very little.'],
    17:['Matthew 10.16', 'In the Gospel Jesus is sending disciples out. Here she asks about their ability to recognise danger. The collection moves straight on to another teacher, Tithoes.']
  },
  sayings:{
    1:['Upstairs or outside?', 'The Greek has dōmation, a room, after the verb for going up. I have followed the facing Latin and the Coptic account in placing the prayer on the roof. The whole scene is told about Sarah. There is no account in her own hand here.'],
    3:['One word twice', 'Logismos is the word behind both the warning and the reply. It can mean a thought or a way of thinking. Hear the echo before deciding how much of the elders’ judgement of women Sarah shares.'],
    7:['Inside the basket', 'The Greek has a little basket and leaves us to supply what is good or spoilt. The Latin opposite gives fruit. This is the last saying under Sarah in this printing. The English collection translated by Benedicta Ward includes a ninth.']
  },
  lviv:{
    3:['Seven or seven hundred?', 'The short text on p. 134 looks like seven, with the next two words run together. The longer account on p. 14 has seven hundred. The unusual spelling of the day in the short version is read here in the light of the unambiguous Tuesday in the longer one.'],
    4:['Which sister?', 'Euphemia is named twice in this copy, first as the younger woman given the tonsure and then as the abbess’s sister. The longer telling gives the monasteries to Eudokia, the girl who came to learn her letters.'],
    5:['The river and the date', 'The word for the river breaks off in the printed text. Brackets mark the restoration. This version gives the 23rd for both feast and death. The longer one opens on the 23rd and ends on the 24th.']
  },
  polotsk:{
    14:['The icon in the two accounts','Compare the much smaller escort in the short account in Lviv. The number is difficult to read there. In the longer telling the messenger goes to Constantinople. It is the emperor’s men who travel on to Ephesus.'],
    16:['The girls’ names', 'The same girl is Kiraanna on p. 16 and Kiroanna on p. 17. We use the second spelling in both places. The short account has Kyriana.'],
    21:['Why two dates?', 'The heading on the first page gives the day for reading this Life as 23 May. The narrator dates her death to the 24th on p. 21. Both days are attested for her commemoration. Neither telling gives a year of death.']
  },
  enclosure:{
    0:['The stream in the desert', 'Warren places a comma after St Sabas. The revised Greek edition by Stephanis places it after Souka instead. Following that reading here gives the torrent its name.']
  }
}

// Some single works draw on more than one translator. Show the one being read.
export function readingByline(r:Reading){
  const file=r.local?.[0]
  if(!file)return ''
  if(file==='olympia'&&r.source==='zcPress')return 'Translated by W. R. W. Stephens · 1889'+
    ([184,498].some(n=>r.local![1]<=n&&n<=r.local![2])?' · AI-assisted supplement in brackets':'')
  return bylines[file]||credits[file]
}

export function beforeText(r:Reading){
  if(r.lead)return r.lead
  if(!r.local)return ''
  const [key,from,to]=r.local
  return (introductions[key]??[]).filter(([i])=>i>=from&&i<=to).map(([,s])=>s).join(' ')
}
