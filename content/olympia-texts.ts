import {s} from './batch.ts'
import type {Citation,Reading,Sources} from './model.ts'

// Letter numbers follow the order in the University of the Aegean file.
// Migne and Stephens each have their own order. Use the incipits to compare.
const numbers:[pg:number,columns:string,date:string,url:string][]=[
  [11,'609','June 404','https://www.fourthcentury.com/to-olympias/'],
  [10,'608–609','3 July 404','https://www.fourthcentury.com/to-olympias-2/'],
  [9,'608','early August 404','https://www.fourthcentury.com/to-olympias-3/'],
  [12,'609–610','mid August 404','https://www.fourthcentury.com/to-olympias-4/'],
  [8,'607–608','mid August 404','https://www.fourthcentury.com/to-olympias-5/'],
  [13,'610–612','mid September 404','https://www.fourthcentury.com/to-olympias-6/'],
  [1,'549–556','late September or early October 404 in Delmaire, late 404 in Malingrey','https://www.fourthcentury.com/john-chrysostom-to-olympias-7/'],
  [2,'556–572','October 404 in Delmaire, late 404 in Malingrey','https://www.fourthcentury.com/to-olympias-8/'],
  [14,'612–619','late November 404','https://www.fourthcentury.com/to-olympias-9/'],
  [3,'572–590','October 404 in Delmaire, late 404 in Malingrey','https://www.fourthcentury.com/to-olympias-10/'],
  [5,'596–598','early 405','https://www.fourthcentury.com/to-olympias-11/'],
  [6,'598–601','spring 405','https://www.fourthcentury.com/to-olympias-12/'],
  [7,'601–607','summer 405','https://www.fourthcentury.com/to-olympias-13/'],
  [16,'620–621','405','https://www.fourthcentury.com/to-olympias-14/'],
  [15,'619–620','spring 406','https://www.fourthcentury.com/to-olympias-15/'],
  [17,'621–623','late 406','https://www.fourthcentury.com/to-olympias-16/'],
  [4,'590–596','spring 407','https://www.fourthcentury.com/john-chrysostom-to-olympias/']
]

const day='2026-12-28'
const author='John Chrysostom'
export const licence='https://www.matia.gr/pisth/pdf/pg_migne/John_Chrysostom_PG_47-64/Epistulae_ad_Olympiadem.pdf#page=1'
const text='Letters to Olympias'
const old='Tr. W. R. W. Stephens. Nicene and Post-Nicene Fathers, first series, IX, 1889.'
const older:Record<number,[string,string]>={
  7:['I','https://en.wikisource.org/wiki/Nicene_and_Post-Nicene_Fathers%3A_Series_I/Volume_IX/Letters_to_Olympias/Letter_I'],9:['IV','https://en.wikisource.org/wiki/Nicene_and_Post-Nicene_Fathers%3A_Series_I/Volume_IX/Letters_to_Olympias/Letter_IV'],12:['III','https://en.wikisource.org/wiki/Nicene_and_Post-Nicene_Fathers%3A_Series_I/Volume_IX/Letters_to_Olympias/Letter_III'],16:['V','https://en.wikisource.org/wiki/Nicene_and_Post-Nicene_Fathers%3A_Series_I/Volume_IX/Letters_to_Olympias/Letter_V'],17:['II','https://en.wikisource.org/wiki/Nicene_and_Post-Nicene_Fathers%3A_Series_I/Volume_IX/Letters_to_Olympias/Letter_II']
}
const zenos='Tr. A. C. Zenos. Nicene and Post-Nicene Fathers, second series, II, 1890. Revised for New Advent by Kevin Knight.'
const bible=(label:string,path:string)=>s(label,'New American Bible, Revised Edition','United States Conference of Catholic Bishops.','https://bible.usccb.org/bible/'+path,'Free','English',day)

export const olympiaSources:Sources={
  zcGr:s('Ἐπιστολαὶ πρὸς Ὀλυμπιάδα · '+text,author,'Δρόμοι της Πίστης, Ψηφιακή Πατρολογία, Cultural Heritage Management Lab, University of the Aegean, 2006. All seventeen, 56 pages. Greek and page numbers here follow this file. The letters within a subdivision are our way of finding a few lines again.','https://www.matia.gr/pisth/pdf/pg_migne/John_Chrysostom_PG_47-64/Epistulae_ad_Olympiadem.pdf','Free','Greek',day),
  zcPg:s('Patrologia Graeca 52 · John Chrysostom',author,'J. P. Migne, Paris, 1862. On Eutropius at cols. 391–396, On harm at 459–480 and Letters to Olympias at 549–623, in a different order. Greek and Latin on alternate openings, same column numbers. About 70 MB.','https://archive.org/download/PatrologiaGraeca/Patrologia%20Graeca%20Vol.%2052.pdf','Free','Greek and Latin',day),
  zcPress:s(text,author,old+' The five letters on pp. 289–303. Add 12 to the page number for this PDF. On p. 302 check note 1. The letter on p. 304 has other recipients. University of Toronto copy, about 56 MB.','https://archive.org/download/selectlibraryofn09auguuoft/selectlibraryofn09auguuoft.pdf','Free','English',day),
  zcSchool:s('John Chrysostom · List of works','Fourth Century Christianity','Wisconsin Lutheran College. Find CPG 4405 and compare the opening words. There are individual notes on dates and numbering at the entries for Olympias.','https://www.fourthcentury.com/John-Chrysostom/','Free','English',day),
  zcLife:s('Lettres à Olympias · Vie anonyme d’Olympias',author+' and an anonymous biographer','Anne-Marie Malingrey, ed. and tr. Second, enlarged edition. Sources chrétiennes 13 bis, Paris, Cerf, 1968. 489 pp. Bibliothèque nationale de France.','https://catalogue.bnf.fr/ark%3A/12148/cb37528691b','Borrow','Greek and French',day),
  zcWil:s('The Machinery of Consolation in John Chrysostom’s Letters to Olympias','Jonathan P. Wilcoxson','Studia Patristica 83 (2017), pp. 37–72. Peeters, open access. Add 15 to the printed page number. PDF of the volume, about 7 MB.','https://www.peeters-leuven.be/download_OA.php?id=9789042956384&name=Studia+Patristica.+Vol.+LXXXIII+-+Papers+presented+at+the+Seventeenth+International+Conference+on+Patristic+Studies+held+in+Oxford+2015','Free','English',day),
  zcWidow:bible('Luke 21','luke/21'),
  zcComfort:bible('Psalm 69','psalms/69'),
  zcCheek:bible('Isaiah 50','isaiah/50'),
  zcLonely:bible('Jeremiah 15','jeremiah/15'),
  zdSocChr:s('Church History · Book VI','Socrates Scholasticus',zenos,'https://www.newadvent.org/fathers/26016.htm','Free','English',day),
  zdSocPers:s('Church History · Book VII','Socrates Scholasticus',zenos,'https://www.newadvent.org/fathers/26017.htm','Free','English',day),
  zdTheog:s('Ecclesiastical History · Book V','Theodoret of Cyrrhus','Tr. Blomfield Jackson. Nicene and Post-Nicene Fathers, second series, III, 1892. Revised for New Advent by Kevin Knight.','https://www.newadvent.org/fathers/27025.htm','Free','English',day),
  zdMP:s('Review of Walter Stevenson, The Origins of Roman Christian Diplomacy','Richard Westall','Plekos 24 (2022), pp. 341–357. See pp. 343–344 and n. 3 for the Gothic and Persian questions in the letter of November 404.','https://www.plekos.uni-muenchen.de/2022/r-stevenson.pdf','Free','English',day),
  zdUn:s('The Early Christian History of the Black Sea Goths in the Light of New Gothic Inscriptions from Crimea','Andrey Yu. Vinogradov and Maksim I. Korobov','Byzantion 89 (2019), pp. 497–512. Peeters. The open abstract sets out the argument about John and the Goths of Bosporus.','https://poj.peeters-leuven.be/content.php?id=3287082&url=article','Preview','English',day),
  zcFinery:bible('Isaiah 3','isaiah/3'),
  zcSirach:bible('Sirach 19','sirach/19'),
  zcTim:bible('1 Thessalonians 3','1thessalonians/3'),
  zcAbraham:s('Homily 3 on Second Corinthians',author,'Tr. Talbot W. Chambers. Nicene and Post-Nicene Fathers, first series, XII, 1889. Revised for New Advent by Kevin Knight. Near the end of section 6, on the knife.','https://www.newadvent.org/fathers/220203.htm','Free','English',day),
  zcGrFall:s('Γένεσις · Genesis 3','Septuagint','H. B. Swete, ed., The Old Testament in Greek I. Cambridge University Press, 1901. First1KGreek, Perseus.','https://beta.perseus.tufts.edu/urn%3Acts%3AgreekLit%3Atlg0527.tlg001.1st1K-grc1%3A3/','Free','Greek',day),
  zcSister:bible('Genesis 20','genesis/20'),
  zcToil:bible('Exodus 6','exodus/6'),
  zcNations:bible('Deuteronomy 28','deuteronomy/28'),
  zcHeart:s('Δευτερονόμιον · Deuteronomy 28','Septuagint','H. B. Swete, ed., The Old Testament in Greek I. Cambridge University Press, 1901. First1KGreek, Perseus. Read the last few lines of the notes for 65.','https://beta.perseus.tufts.edu/urn%3Acts%3AgreekLit%3Atlg0527.tlg005.1st1K-grc1%3A28/','Free','Greek',day),
  zcGrass:s('How to Show Respect for a Synagogue','Tosefta · Megillah 2.18','Tr. Matthew Goldstone. Carol Bakhos, ed., The Posen Library of Jewish Culture and Civilization, II, Emerging Judaism, 332 BCE–600 CE. Yale University Press, 2025.','https://www.posenlibrary.com/entry/how-show-respect-synagogue','Free','English',day),
  zcPail:s('The Palestinian Talmud on Proper Use of a Synagogue','Jerusalem Talmud · Megillah 3.4, 74a','Tr. Heinrich W. Guggenheimer. In The Posen Library of Jewish Culture and Civilization, II, ed. Carol Bakhos. Yale University Press, 2025. Read through the short cut across the forecourt.','https://www.posenlibrary.com/entry/palestinian-talmud-proper-use-synagogue','Free','English',day),
  zcEnd:s('Ψαλμοί · Psalm 38','Septuagint','H. B. Swete, ed., The Old Testament in Greek II. Cambridge University Press, 1896. First1KGreek, Perseus.','https://beta.perseus.tufts.edu/urn%3Acts%3AgreekLit%3Atlg0527.tlg027.1st1K-grc1%3A38/','Free','Greek',day),
  zcWound:bible('Job 6','job/6'),
  zcScratch:bible('Job 7','job/7'),
  zcParting:bible('Acts 20','acts/20'),
  zcDream:bible('Daniel 4','daniel/4'),
  zcBenjamin:bible('Genesis 35','genesis/35'),
  zcEscape:bible('Genesis 39','genesis/39'),
  zcDreams:bible('Genesis 40','genesis/40'),
  zcHear:bible('Genesis 42','genesis/42'),
  zcNewKing:bible('Exodus 1','exodus/1'),
  zcGrCoat:s('Γένεσις · Genesis 37','Septuagint','H. B. Swete, ed., The Old Testament in Greek I. Cambridge University Press, 1901. First1KGreek, Perseus. At the beginning, κατήνεγκαν in the plural.','https://beta.perseus.tufts.edu/urn%3Acts%3AgreekLit%3Atlg0527.tlg001.1st1K-grc1%3A37/','Free','Greek',day),
  zcRep:s('Softening a Malicious Report · Genesis 37:2, a Grievous Censure, and the Old Greek’s Restraint','Magnus Rabel','Journal of Septuagint and Cognate Studies 57 (2024), pp. 47–58. DOI 10.2143/JSCS.57.0.3294333. Abstract at Peeters.','https://poj.peeters-leuven.be/content.php?id=3294333&url=article','Preview','English',day),
  zcNETS:s('Genesis · A New English Translation of the Septuagint','Tr. Robert J. V. Hiebert','Oxford University Press, 2007. File at the University of Pennsylvania. Chapter 37.2 runs across the columns of p. 31.','https://ccat.sas.upenn.edu/nets/edition/01-gen-nets.pdf','Free','English',day),
  zcGenesis:s('Homilies on Genesis · 61 and 62',author,'J. P. Migne, Patrologia Graeca 54, Paris, 1862. See 525–540. Greek and Latin, alternate openings. Scan, about 56 MB.','https://archive.org/download/PatrologiaGraeca/Patrologia%20Graeca%20Vol.%2054.pdf','Free','Greek and Latin',day),
  zcDuress:s('Catechism of the Catholic Church · Freedom and Responsibility','Catholic Church','Part III, section I, chapter I, article 3. See 1735 on fear and duress. Vatican text.','https://www.vatican.va/content/catechism/en/part_three/section_one/chapter_one/article_3/i_freedom_and_responsibility.html','Free','English',day),
  zcForce:s('Catechism of the Catholic Church · The Vocation to Chastity','Catholic Church','Part III, section II, chapter II, article 6. See 2356 on the violence done to a person and 2357–2359 on respect and unjust discrimination. Vatican text.','https://www.vatican.va/content/catechism/en/part_three/section_two/chapter_two/article_6/ii_the_vocation_to_chastity.html','Free','English',day),
  zcCaptive:s('The City of God · I.16','Augustine of Hippo','Tr. Marcus Dods. Nicene and Post-Nicene Fathers, first series, II, 1887. On sexual violence in captivity. Wikisource.','https://en.wikisource.org/wiki/Nicene_and_Post-Nicene_Fathers%3A_Series_I/Volume_II/City_of_God/Book_I/Chapter_16','Free','English',day),
  zcInviolate:s('The City of God · I.18','Augustine of Hippo','Tr. Marcus Dods. Nicene and Post-Nicene Fathers, first series, II, 1887. On the difference between being overpowered and consenting. Opening paragraph. Wikisource.','https://en.wikisource.org/wiki/Nicene_and_Post-Nicene_Fathers%3A_Series_I/Volume_II/City_of_God/Book_I/Chapter_18','Free','English',day),
  zcGrWell:s('Γένεσις · Genesis 40','Septuagint','H. B. Swete, ed., The Old Testament in Greek I. Cambridge University Press, 1901. First1KGreek, Perseus. Look for λάκκον at verse 15.','https://beta.perseus.tufts.edu/urn%3Acts%3AgreekLit%3Atlg0527.tlg001.1st1K-grc1%3A40/','Free','Greek',day),
  zcCup:bible('Genesis 44','genesis/44'),
  zcAg:s('Γένεσις · Genesis 44','Septuagint','H. B. Swete, ed., The Old Testament in Greek I. Cambridge University Press, 1901. First1KGreek, Perseus. See verse 2.','https://beta.perseus.tufts.edu/urn%3Acts%3AgreekLit%3Atlg0527.tlg001.1st1K-grc1%3A44/','Free','Greek',day),
  zcInward:bible('Romans 2','romans/2'),
  zcMercy:s('Catechism of the Catholic Church · Respect for Human Life','Catholic Church','Part III, section II, chapter II, article 5. See 2282–2283 on the hope of salvation and the prayer of the Church. Vatican text.','https://www.vatican.va/content/catechism/en/part_three/section_two/chapter_two/article_5/i_respect_for_human_life.html','Free','English',day),
  zcJudas:s('Homily 85 on Matthew',author,'Tr. George Prevost, revised by M. B. Riddle. Nicene and Post-Nicene Fathers, first series, X, 1888. Revised for New Advent by Kevin Knight. See the paragraphs on Matthew 27.3–5.','https://www.newadvent.org/fathers/200185.htm','Free','English',day),
  zcDogs:bible('Isaiah 56','isaiah/56'),
  zcBeast:bible('Psalm 49','psalms/49'),
  zcTears:bible('Ecclesiastes 4','ecclesiastes/4'),
  zcWatch:s('Ἠσαΐας · Isaiah 56','Septuagint','H. B. Swete, ed., The Old Testament in Greek III. Cambridge University Press, 1905. First1KGreek, Perseus. Near the end.','https://beta.perseus.tufts.edu/urn%3Acts%3AgreekLit%3Atlg0527.tlg048.1st1K-grc1%3A56/','Free','Greek',day),
  zcCrow:s('Ἰερεμίας · Jeremiah 3','Septuagint','H. B. Swete, ed., The Old Testament in Greek III. Cambridge University Press, 1905. First1KGreek, Perseus. Look for κορώνη in verse 2.','https://beta.perseus.tufts.edu/urn%3Acts%3AgreekLit%3Atlg0527.tlg049.1st1K-grc1%3A3/','Free','Greek',day),
  zcRoadway:bible('Jeremiah 3','jeremiah/3'),
  zcHonour:s('Ψαλμοί · Psalm 48','Septuagint','H. B. Swete, ed., The Old Testament in Greek II. Cambridge University Press, 1896. First1KGreek, Perseus. The refrain at verse 13 and at the end.','https://beta.perseus.tufts.edu/urn%3Acts%3AgreekLit%3Atlg0527.tlg027.1st1K-grc1%3A48/','Free','Greek',day),
  zcSlander:s('Ἐκκλησιαστής · Ecclesiastes 4','Septuagint','Greek text at Septuagint.bible. The first line, συκοφαντίας.','https://www.septuagint.bible/-/ekklesiastes-kephalaio-4','Free','Greek',day),
  zcPatrons:s('John Chrysostom and Women Revisited','Wendy Mayer','In Wendy Mayer and Ian J. Elmer, eds., Men and Women in the Early Christian Centuries, Early Christian Studies 18, St Pauls Publications, 2014, pp. 211–225. University of Divinity repository. For pp. 221–223 open PDF pp. 23–25.','https://repository.divinity.edu.au/divinityserver/api/core/bitstreams/be288967-d047-48d0-b77d-47cf981e4bb5/content','Free','English',day),
  zcJeer:bible('Job 30','job/30'),
  zcNemo:s('No One Can Harm the Man Who Does Not Injure Himself',author,old+' pp. 271–284. Wikisource transcription. Read especially sections 2–4 before quoting the title.','https://en.wikisource.org/wiki/Nicene_and_Post-Nicene_Fathers%3A_Series_I/Volume_IX/A_Treatise_on_Harm/No_One_Can_Harm_the_Man_Who_Does_Not_Injure_Himself','Free','English',day),
  zcHarm:s('Quod nemo laeditur nisi a se ipso',author,'Δρόμοι της Πίστης, Ψηφιακή Πατρολογία, Cultural Heritage Management Lab, University of the Aegean, 2006. 15 pages. See the addressees in the title.','https://www.matia.gr/pisth/pdf/pg_migne/John_Chrysostom_PG_47-64/Quod_nemo_laeditur_nisi_a_se_ipso.pdf','Free','Greek',day),
  zcNoOne:s('That No One Can Harm the Man Who Does Not Harm Himself','Fourth Century Christianity','Wisconsin Lutheran College. CPG 4400. PG 52, 459–480. The date 407 follows Kelly.','https://www.fourthcentury.com/that-no-one-can-harm-the-man-who-does-not-harm-himself/','Free','English',day),
  zcCerf:s('Lettre d’exil · À Olympias et à tous les fidèles',author,'Anne-Marie Malingrey, ed. Sources chrétiennes 103, Cerf, 1964. ISBN 9782204036078.','https://www.editionsducerf.fr/librairie/sc-103-lettre-dexil/','Purchase','Greek and French',day),
  zcCaravan:s('Luke 2.41–52','The Greek New Testament','Michael W. Holmes, ed. SBL Greek New Testament, 2010. Bible Gateway. Look for συνοδίᾳ in verse 44.','https://www.biblegateway.com/passage/?search=Luke+2%3A41-52&version=SBLGNT','Free','Greek',day),
  zcBody:bible('1 Corinthians 5','1corinthians/5')
}
for(const n of [1,2,3,6,7,19,29,30,31,40,42]){
  olympiaSources['zcJob'+n]=s('Ἰώβ · Job '+n,'Septuagint','H. B. Swete, ed., The Old Testament in Greek II. Cambridge University Press, 1896. First1KGreek, Perseus.','https://beta.perseus.tufts.edu/urn%3Acts%3AgreekLit%3Atlg0527.tlg032.1st1K-grc1%3A'+n+'/','Free','Greek',day)
}
for(const [i,[no,cols,date,url]] of numbers.entries()){
  olympiaSources['zcOrder'+(i+1)]=s('To Olympias · PG letter '+no,'Fourth Century Christianity','Wisconsin Lutheran College. Letter '+(i+1)+' here. PG 52, '+cols+'. Proposed date, '+date+'.',url,'Free','English',day)
  const edition=older[i+1]
  if(edition)olympiaSources['zcCopy'+(i+1)]=s(text+' · '+edition[0],author,old+' Transcription and notes at Wikisource. Letter '+(i+1)+' in this guide.',edition[1],'Free','English',day)
}

export const wil=(p:number,note:string):Citation=>['zcWil',note+' · p. '+p,'page='+(p+15)]
export const pg=(col:number,note:string):Citation=>{
  // The scan has a Greek opening, a Latin opening, another Greek opening.
  const sheet=Math.floor((col-549)/2)
  return ['zcPg',note+' · col. '+col,'page='+(160+2*sheet+sheet%2)]
}
export const scan=(p:number,note:string):Citation=>['zcPress',note+' · p. '+p,'page='+(p+12)]
export const gr=(p:number,note:string):Citation=>['zcGr',note+' · p. '+p,'page='+p]
export function passage(n:number,a:number,b:number,page:number,span:string,minutes:number,lead:string,cue:string,...refs:Citation[]):Reading{
  const [no,cols]=numbers[n-1]
  const v=older[n]
  const p=v?12+page:page
  const primary=v?'zcPress':'zcGr'
  const order:Citation=['zcOrder'+n,'The date and the two orders · Letter '+n+' here, '+no+' in Migne']
  const reference=v?['zcCopy'+n,'Stephens · '+v[0]+', with notes'] as Citation:pg(parseInt(cols),'The opening in Migne, Letter '+no)
  return {source:primary,work:'olympia',local:['olympia',a,b],span,minutes,anchor:'page='+p,lead,cue,references:[order,reference,...refs]}
}
