import {pdfDownload, s,webText,type Batch} from './batch.ts'
import type {Access, GuidePart, Reading, Special} from './model.ts'

const source=(title:string,by:string,edition:string,url:string,access:Access='Free',language='English')=>
  s(title,by,edition,url,access,language,'2026-12-27')
const bible=(title:string,path:string)=>source(title,'New American Bible, Revised Edition','United States Conference of Catholic Bishops.','https://bible.usccb.org/bible/'+path)
const latin='Latin'
const preacher='Anonymous · attributed to Bertarius of Monte Cassino'
const homily='On the Feast of St Scholastica'
const abbey='Lectionary of Monte Cassino · Vat. lat. 1202'
const leaf=(n:string,f:string,where:string)=>source(abbey+', '+f,'Vatican Library',
  'Codex Benedictus. '+where+' Viewer image '+n+'.','https://digi.vatlib.it/view/MSS_Vat.lat.1202/0'+n,'Free',latin)
const paris='Luc d’Achery and Jean Mabillon, eds.'
const study='L’incontro tra Benedetto e Scolastica · Tra preghiera, amore e visione di Dio'
const journal='Crkva u svijetu 58, supplement 1 (2023), pp. 427–443.'
const aldhelm='Aldhelm of Sherborne'
const latinWork='De virginitate'
const legend='Légendiers latins · IRHT'
const mgh='Monumenta Germaniae Historica'
const secondLife='Another Life of Scholastica'
const witness='Anonymous Benedictine · attribution uncertain'
const bod='boddeken'
const editors='Jean Bolland and Godefroid Henschen, eds.'
const dossier='Acta Sanctorum · February II, 10 February'
const evidence={
  scAA:source('Aldhelmi Opera',aldhelm,'Ed. Rudolf Ehwald, '+mgh+', Auctores antiquissimi 15, Weidmann, Berlin, 1919. The opening of chapter XLVII on p. 300 and verses 2024–2050 on pp. 436–437. In the viewer the page number goes in the box at the top.','https://www.dmgh.de/mgh_auct_ant_15/','Free',latin),
  scProse:source('Aldhelm · The Prose Works',aldhelm,'Tr. Michael Lapidge and Michael Herren, D. S. Brewer, 1979. 210 pp. ISBN 9780859910415. Google Books record.','https://books.google.com/books/about/Aldhelm_the_Prose_Works.html?id=guOijgEACAAJ','Borrow'),
  scJap:source('Aldhelm · The Poetic Works',aldhelm,'Tr. Michael Lapidge and James L. Rosier, appendix by Neil Wright. D. S. Brewer, Cambridge, 2009 paperback. ISBN 9781843841982. CiNii university library record, BB05858479.','https://ci.nii.ac.jp/ncid/BB05858479','Borrow','English · record in Japanese'),
  scBL:source('Add MS 50483K · Aldhelm, De virginitate (prose)','British Library','The catalogue identifies the author and the women of Barking. This early leaf preserves parts of chapters 28–29. For Scholastica see chapter 47 of the work itself.','https://searcharchives.bl.uk/catalog/032-003797684'),
  scBhlAld:source('Carmen auct. Aldhelmo · BHL 7518',legend,'The 27 verses on Scholastica, identified by first and last words.','https://legendiers-latins.irht.cnrs.fr/13228','Free','French and Latin'),
  scConsol:source('Aldelmo e Gregorio Magno · Prosa e versi su santa Scolastica nel De virginitate','Franca Ela Consolino','In Susan Irvine and others, eds., ἀγλαὰ δῶρα. Studi miscellanei in onore di Dora Faraci, Roma Tre Press, 2025, pp. 237–249. PDF. Compares the two passages line by line with Gregory. Latin, Italian translation and commentary.','https://romatrepress.uniroma3.it/wp-content/uploads/2025/04/15.-Franca-Ela-Consolino.pdf','Free','Italian and Latin'),
  scHerl:source('Alia vita · '+secondLife,witness,dossier+'. Antwerp, 1658, text at the Ökumenisches Heiligenlexikon. Find BHL Number: 7523. All nine sections, with the editors’ objections immediately below. The preceding Life is the story from Gregory.','https://www.heiligenlexikon.de/ActaSanctorum/10.Februar.html','Free',latin),
  scSS:source('Acta Sanctorum · Februarii tomus secundus',editors,'Antwerp, Jacob Meurs, 1658. Title and introduction to the volume at the Ökumenisches Heiligenlexikon.','https://www.heiligenlexikon.de/ActaSanctorum/Einleitung_Februar_II.html','Free',latin),
  scParis:source(dossier,editors,'Edition of Jean Carnandet, Victor Palmé, Paris and Rome, 1864, pp. 403–404. Internet Archive PDF, pp. 449–450. A large download and faint in places. Use the searchable Latin at the Heiligenlexikon for ease of reading.','https://archive.org/download/actasanctorum05unse/actasanctorum05unse.pdf','Free',latin),
  scBhlLife:source('Vita · BHL 7523',legend,'The words about the mountain open this version. Its final words come from a prayer. No author given here.','https://legendiers-latins.irht.cnrs.fr/13234','Free','French and Latin'),
  scBHL2:source('Sermo Alberici diac. Casin. · BHL 7522',legend,'The account which opens in the time of Justin. Compare both the beginning and end with the abbey book in Rome.','https://legendiers-latins.irht.cnrs.fr/13233','Free','French and Latin'),
  scAlbInit:leaf('466','f. CCXXXIv','The great T. Part of the word Tempore is in the lower frame. The rest of the phrase continues on the facing page.'),
  scAlbJustin:leaf('467','f. CCXXXIIr','The name of Justin at the top in gold. Find the name of Scholastica in red.'),
  scAlbEnd:leaf('492','f. CCXLIVv','His et huiusmodi just below the first two lines. The ending mentions many signs. After Amen see the next lesson from Matthew.'),
  scTrec:source('Scolastica, santa','Amalia Galdi','Dizionario Biografico degli Italiani 91, 2018. Treccani. See the paragraphs on the night office, the works of Alberic and the later tradition. Access to the full article can vary. The century of death in the second paragraph appears to be a slip.','https://www.treccani.it/enciclopedia/santa-scolastica_%28Dizionario-Biografico%29/','Free','Italian'),
  scEncy:source('Схоластика','Православная энциклопедия · Orthodox Encyclopedia','Vol. 67, pp. 210–212, posted 25 November 2026. The two poems and BHL 7522 and 7523 are discussed together. See also Почитание on the difference between Western and Eastern observance.','https://www.pravenc.ru/text/2903079.html?reader=1','Free','Russian'),
  scOp:source('Poesia e politica delle reliquie a Montecassino nell’XI sec. · Due carmi per santa Scolastica (BHL 7519–20)','Adriano Russo','Mélanges de l’École française de Rome, Moyen Âge 134.2 (2022), pp. 333–356. Online text with numbered paragraphs and notes. See sections 21 and 63–64 on the sermon, sections 68–78 on the poem in Vat. lat. 1202. OpenEdition may ask for a browser check.','https://journals.openedition.org/mefrm/11099','Free','Italian'),
  scPapers:source('Scholastica · BHL 7514 onwards',legend,'The list for the saint. See BHL 7519, 7520 and 7520a. The last number accounts for the six lines beginning Dulcis adesto.','https://legendiers-latins.irht.cnrs.fr/39059','Free','French and Latin'),
  scStrecker:source('Äbtissin Hathawiga von Essen · Epitaph for the abbess of Essen','Karl Strecker, ed., with Norbert Fickermann',mgh+', Poetae Latini medii aevi 5.1–2, Die Ottonenzeit (1937–1939), no. 42, pp. 303–304. See the Greek capitals at the end of line 14, then Unguibus at line 25 on the next page.','https://www.dmgh.de/mgh_poetae_5_12/','Free','Latin, Greek and German'),
  scMeter:source('S. Scholastica · Die Ottonenzeit','Gabriel Silagi, ed., with Bernhard Bischoff',mgh+', Poetae Latini medii aevi 5.3 (1979), pp. 596–600. Read the notes below the first seventeen lines for the argument that one man wrote both poems. Use the page box at the top.','https://www.dmgh.de/mgh_poetae_5_3/','Free','Latin and German'),
  scMGH:source('Poetae Latini medii aevi',mgh,'Publisher’s record. For the two poems about Scholastica see volume 5, part 3. ISBN 9783447174558.','https://mgh.de/en/mgh-publications/mgh-publication-series/poetae-latini-medii-aevi','Purchase','German'),
  scEcho:leaf('522','f. CCLIXv','Almost a whole page for the S of Sponsa. The first four words are repeated in a tiny hand below.'),
  scEcho1:leaf('523','f. CCLXr','First column in red, the name of Scholastica. Each couplet has its own square of gold.'),
  scEcho2:leaf('524','f. CCLXv','Lower left, the setting sun. On the right, all the food.'),
  scEcho3:leaf('525','f. CCLXIr','Look for the large gold square half way down the first column. Here she asks him to stay.'),
  scEcho4:leaf('526','f. CCLXIv','The burial and the first cures occupy most of the right column.'),
  scEcho5:leaf('527','f. CCLXIIr','The F of Firma at the top of the page. Two of the four occurrences of Hic have a square of gold.'),
  scBaselII:pdfDownload(source('In laudem beatissimae Scholasticae virginis','Anonymous · a pilgrim from Germany according to the heading','Opera Bedae Venerabilis VII, Basel, Johann Herwagen, 1563, cols. 488–489. The six lines before the title and the whole poem, from the University Library Basel. PDF, pp. 10–11.','https://www.e-rara.ch/download/pdf/27065278.pdf','Free',latin)),
  sc1563:pdfDownload(source(homily,preacher,'Ascribed in this edition to Bede. Opera Bedae Venerabilis, VII, Basel, Johann Herwagen, 1563, cols. 477–488. University Library Basel, UBH Aleph D II 3. Open the e-rara PDF on pp. 5–10. The second column on p. 9 is misnumbered 586.','https://www.e-rara.ch/download/pdf/27065278.pdf','Free',latin)),
  scBaselP:source('Opera Bedae Venerabilis presbyteri','Johann Herwagen, printer','University Library Basel. VD16 B 1418. See the seventh volume for the sermons. The record gives the press, date and public domain mark.','https://doi.org/10.3931/e-rara-95037','Free','German and Latin'),
  scBer:source('In die festo s. Scholasticae virginis','Geschichtsquellen des deutschen Mittelalters','Bavarian Academy of Sciences and Humanities, work 634. Bertarius, 856–883. Two forms, BHL 7516 and 7517. See the list of editions for the attribution, omissions and Anselmo Lentini’s study and edition in Benedictina 1 (1947).','https://geschichtsquellen.de/werk/634','Free','German'),
  scOrd:pdfDownload(source('Acta Sanctorum Ordinis S. Benedicti · Saeculum I',paris,'Paris, Louis Billaine, 1668. Section for Scholastica, Zentralbibliothek Zürich, e-rara. The shorter opening leads straight into the life. From p. 42 compare the two poems printed here under the name of Paul the Deacon.','https://www.e-rara.ch/download/pdf/27909311.pdf','Free',latin)),
  scBenedictine:source('Acta Sanctorum Ordinis S. Benedicti',paris,'Zentralbibliothek Zürich. Record of the series begun in Paris in 1668. Use the separate link to the Scholastica section of the first volume for the texts.','https://doi.org/10.3931/e-rara-100892','Free','German and Latin'),
  scVIt:source(abbey,'Vatican Library','Montecassino, 1058–1087. Written for Abbot Desiderius. Look in the list of contents for the homily on Matthew 13 listed under Bertarius and the following Life. Open the entry to see the leaves.','https://spotlight.vatlib.it/it/overview/catalog/Vat_lat_1202','Free','Italian and Latin'),
  scBertTV:leaf('418','f. CCVIIIv','Find the giant L of Lectio. The catalogue gives 209r for the beginning of the homily. In the viewer advance a single image for the words addressed to the brothers.'),
  scSister:leaf('432','f. CCXVIv','The first of two leaves numbered 216. Look in the right column for the name Scolastica in red.'),
  scPerm:leaf('463','f. CCXXXr','The jaw of the enemy. Read across the break between columns.'),
  scPlural:leaf('464','f. CCXXXv','The prayer for monks and women and for the flock.'),
  scAlbTV:leaf('465','f. CCXXXIr','Look in the right column for Amen, then a large space and an illuminated initial.'),
  scDys:source('Dialogues II · Benedict and Scholastica','Gregory the Great','Luke Dysinger OSB, workshop at Saint Andrew’s Abbey, Valyermo. Notes and translation in part, with Latin after Sources Chrétiennes 260. Some typing slips. See especially 33.2–5.','https://ldysinger.com/%40texts/0600_greg-1/03_dial-2_33-35.htm','Free','Latin and English'),
  scFrD:source(study,'Roberta Franchi',journal+' Full text. Take 426 from the printed page to find it in the PDF.','https://hrcak.srce.hr/en/file/447870','Free','Italian'),
  scFranchi:source(study,'Roberta Franchi',journal+' Journal record and English abstract.','https://hrcak.srce.hr/en/clanak/447871','Free','English and Italian'),
  scStan:source('St Scholastica','Stanbrook Abbey','English Benedictine nuns on their patron. Includes the prayer for her feast and some care over the tradition of twins.','https://www.stanbrookabbey.org.uk/st-scholastica/'),
  scPsAug:source('In Psalmum 70 · Sermo 1','Augustine of Hippo','Augustinus.it. The reading negotiationes at section 17, and at section 19 an alternative that might give a schoolteacher as much pause as a merchant.','https://www.augustinus.it/latino/esposizioni_salmi/esposizione_salmo_088_testo.htm','Free',latin),
  scPsEnglish:source('Exposition on Psalm 71','Augustine of Hippo','Tr. J. E. Tweed, Nicene and Post-Nicene Fathers I.8 (1888), revised for New Advent. See sections 15–17. The Latin numbers these paragraphs 17–19.','https://www.newadvent.org/fathers/1801071.htm'),
  scOne:source('Job 14','Septuagint','LXX2012, British and International English, eBible.org. Compare verses 4 and 5.','https://ebible.org/eng-uk-lxx2012/JOB14.htm'),
  scOriens:source('Zacharias 6','Latin Vulgate','DRBO. See the word Oriens in verse 12.','https://www.drbo.org/lvb/chapter/43006.htm','Free',latin),
  scMatt13:bible('Matthew 13','matthew/13'),
  scSi24:bible('Sirach 24','sirach/24'),
  scColoss:bible('Colossians 2','colossians/2'),
  scPr20:bible('Proverbs 20','proverbs/20'),
  scPs71:bible('Psalm 71','psalms/71'),
  scGn7:bible('Genesis 7','genesis/7'),
  scSong6:bible('Song of Songs 6','songofsongs/6'),
  scLuke19:bible('Luke 19','luke/19'),
  scRev21:bible('Revelation 21','revelation/21'),
  scGate:bible('Ezekiel 44','ezekiel/44'),
  scQueen:bible('Psalm 45','psalms/45'),
  scWater:bible('John 7','john/7'),
  scPr25:bible('Proverbs 25','proverbs/25'),
  scDeer:bible('Psalm 42','psalms/42'),
  scJob:bible('Job 25','job/25'),
  scM18:bible('Matthew 18','matthew/18'),
  scHead:bible('1 Corinthians 11','1corinthians/11'),
  scPs91:bible('Psalm 91','psalms/91'),
  scMatt15:bible('Matthew 15','matthew/15'),
  scPr9:bible('Proverbs 9','proverbs/9'),
  scPs105:bible('Psalm 105','psalms/105'),
  scDan1:bible('Daniel 1','daniel/1'),
  scActs13:bible('Acts 13','acts/13'),
  scLk23:bible('Luke 23','luke/23'),
  scRom5:bible('Romans 5','romans/5'),
  scIs60:bible('Isaiah 60','isaiah/60'),
  scGn8:bible('Genesis 8','genesis/8'),
  scLk3:bible('Luke 3','luke/3'),
  scRev14:bible('Revelation 14','revelation/14'),
  scJ40:bible('Job 40','job/40'),
  scSong1:bible('Song of Songs 1','songofsongs/1'),
  scZe6:bible('Zechariah 6','zechariah/6')
}

const pearl='I · The price of a pearl'
const way='II · A visit once a year'
const weather='III · Rain in a clear sky'
const grave='IV · The way home'
const sermon='bertarius'
// Sections here are editorial. Columns are those of Herwagen’s seventh volume.
const columns=['477','477–478','478','478–479','479','479–480','480–481','481','481','481–482','482','482–483','483–484','484','484','484–485','485','485','486','486','486–487','487','487–488','488']
function preach(first:number,last:number,minutes:number,cue:string,lead:string):Reading{
  const start=Number(columns[first-1].slice(0,3)), end=Number(columns[last-1].slice(-3))
  const section=first===last?'Section '+first:'Sections '+first+'–'+last
  return {source:'sc1563',work:sermon,minutes,span:section+(start===end?' · col. '+start:' · cols. '+start+'–'+end),
    anchor:'page='+(5+Math.floor((start-477)/2)),local:[sermon,first-1,last-1],cue,lead}
}
const sermonGuide:GuidePart[]=[
  {movement:pearl,title:'What business has God in the market?',
    reading:preach(1,3,6,'Begin with the heading, the first line of the Gospel and the printer’s attribution to Bede. Follow the merchant until the sermon stops in disbelief at the things his trade gets up to.',
      'In a sermon read at Monte Cassino a preacher takes up the story of a woman to whom [Gregory](#/read/scholastica) gave barely two chapters. First he will have to persuade himself of something Jesus said about buying and selling. Give him a little time. His hearers already know the story of the visit.'),
    pause:'We might think of selling everything we own to get hold of something good. Which way is the money passing here?'},
  {movement:pearl,title:'Who is worth everything?',
    reading:preach(4,6,7,'Begin with three more words from Matthew in Latin. Read as far as the last glint from the queen’s dress.',
      'Someone in the parable wants good pearls. The difficulty for a preacher is that no congregation known to him consists entirely of good people. As his answer develops he moves very quickly from one page of the Bible to another. Try following just the colour white.'),
    pause:'The queen wears all those colours at once. Can you picture a community containing all the people who furnish them?'},
  {movement:way,title:'A present for a brother',
    reading:preach(7,9,6,'From the first mention of Scholastica since the heading to the end of the discussion about the gate. Listen for a question addressed to the woman herself.',
      'A new start and a second prayer for help. Another version of the sermon begins very near here. The preacher is about to tell us what gifts a good sister should keep at home.'),
    pause:'Which of the three questions he asks her about the length of the interval between visits would you most like her to answer?'},
  {movement:way,title:'Four feet or two wings',
    reading:preach(10,11,5,'Come down the road with her and stay through the first request for a longer evening.',
      'The preacher has spent a long time considering the difference between the thirst of a deer and the thirst of a dove. Here is how a psalm can give us a fresh ear for the sound of footsteps.'),
    pause:'In the account of the meal how many mouths are there? Try to think of a conversation you have had of which this might be true.'},
  {movement:weather,title:'A question and a pair of hands',
    reading:preach(12,13,6,'Read from the brother’s reply to the thought of the same woman praying with her hands held open.',
      'The preacher asks permission to disagree with Benedict. Then he begins on Scholastica. How many of the directions Jesus gives about prayer can she be breaking at once? Hold out for the change in his voice.'),
    pause:'Put one hand where she put hers. Where in the Bible would you have gone for a defence of the left hand?'},
  {movement:weather,title:'Which of them brought a present?',
    reading:preach(14,15,4,'From the lifting of her head to the fruit of the shoot from heaven. Notice how many times a refusal comes up.',
      'The listener is being asked to enjoy the noise. Listen for a second kind of downpour that only her brother can supply.'),
    pause:'The preacher keeps saying “Look”. What can he see Benedict holding? Does Benedict know he has it?'},
  {movement:weather,title:'Forgive which one of us?',
    reading:preach(16,18,5,'Begin with the complaint and follow the preacher right through the list of men who did good against their will.',
      'Scholastica and Benedict have each been given a very small number of words. Listen for the place where the preacher asks us to hear something underneath them.'),
    pause:'Go back to the two cradles. Can you put into words the claim that the brothers he lives with have on Benedict? Which brothers might find the speech about blood difficult to hear?'},
  {movement:weather,title:'Two people in perfect agreement',
    reading:preach(19,20,4,'Spend the rest of the night with them. Read on to Paul’s account of how love enters the heart.',
      'In the print the column is numbered 586, between 485 and 487. There are two pairs of friends to consider. One pair has just come together over what to do with Jesus.'),
    pause:'Can the presence of God be inferred from the pleasure two people take in one another’s company? What else would you have to ask?'},
  {movement:grave,title:'A dove flies through a window',
    reading:preach(21,22,4,'Begin with the two journeys home. Read as far as the victory over the enemy.',
      'Three days are about to pass in a sentence. There is another ark and a second use for the word that named the first.'),
    pause:'Look for the last mention of the children’s mother. What is she said to have given?'},
  {movement:grave,title:'The man who preached the sermon',
    reading:preach(23,24,5,'From the address to the enemy to the final Amen. In the concluding prayer listen for the moment the speaker asks something on his own behalf.',
      'The first of these speeches is to the devil and ends with a violent picture of rescue from his jaws. It is possible to [go straight to the closing prayer](#/read/scholastica-flock). The speaker asks the saints to pray for the people in their care.'),
    pause:'How many people could the merchant have bought with the price he paid for one pearl? Look back at his first appearance in the Gospel.'}
]

function visit(title:string,note:string,reading:Reading):Special{return {person:'scholastica',title,note,reading}}

const mountain='I · A place apart'
const vigil='II · To whom are you leaving us?'
const entry='In monte Cassino celeberrime'
const companion='Cumque die altero eadem venerabilis fæmina ad cellam propriam reuersa'
function later(first:number,last:number,address:string,minutes:number,cue:string,lead:string):Reading{
  const section=first===last?'Section '+first:'Sections '+first+'–'+last
  return {source:'scHerl',work:bod,minutes,span:'Alia vita · '+section,anchor:webText(address),cue,lead,local:[bod,first-1,last-1],
    references:[['scParis',first<7?'The later printing, p. 403':'The later printing, p. 404',first<7?'page=449':'page=450']]}
}
const houseGuide:GuidePart[]=[
  {movement:mountain,title:'The children of childless parents',
    reading:later(1,2,entry,2,'Begin at the feast on the mountain. Stop at the second mention of begetting children.',
      'Another Life in the old collection for 10 February. An author writing from much later in the Benedictine tradition supplies a family history for the children. The editors have objections from the very first line. The page numbers beside the Latin refer to the Paris printing.'),
    pause:'Which child have the first two paragraphs been about? Where would you expect to find the parents’ story if it were known to Gregory?'},
  {movement:mountain,title:'The brother who keeps the gate',
    reading:later(3,4,'Vnde factum est, vt dum montem Casinum',4,'From the destruction of the idols to the written instructions for women. Pay attention to the words about where people can go.',
      'First there is a monastery full of men. Then a woman who cannot enter it comes up the hill. The storyteller tells us about the practice of his own time. We have no assurance that the custom is as old as he thinks.'),
    pause:'What can the author see or hear about in his own day? Where has he crossed over into an account of the beginnings of those customs?'},
  {movement:vigil,title:'A mother in need of comfort',
    reading:later(5,6,'In hoc ergo loco dum beatissima',5,'Read the whole account of her life in the house and the last conversation through to the judgement about love.',
      'We hear that God sends her illness to test her. That explanation belongs to this writer. It would be a cruelty to impose it on anyone facing illness. Listen for what Scholastica actually seeks out in another person.'),
    pause:'Try reading the exchange again, leaving out everything the author has told you about her illness. Would you still hear urgency in the request?'},
  {movement:vigil,title:'A step recalled in a lament',
    reading:later(7,9,companion,5,'From the two journeys home to the Amen at the end of section 9, just before the Annotata.',
      'Listen for when the hands of the sisters enter the story. Watch for two different directions in which prayer can move between this woman and the people who love her.'),
    pause:'At the start of this Life a brother had the title of teacher. At the end it belongs to his sister. When did each need the other’s prayers?'}
]

const favourites={
  'scholastica-lament':visit('The sound of a missing step','By the end brothers and sisters are speaking as one. Compare the single instruction to the brothers at [the end of Gregory’s story](#/read/scholastica).',
    later(8,8,'Igitur sorores sanctimoniales',3,'The whole vigil, from the sisters falling on their faces to the request that the mourners stand firm.',
      'Better read aloud. A later writer gives a community of women to a sister for whom Gregory names no companions. No one records the women’s names. The writer imagines what they would miss.')),
  'scholastica-bride':visit('The heart in love burns','She can eat more and more without touching the part of her that is hungry. A poet allows six lines for the trouble this gives her at the table.',{
    source:'scOrd',work:'cassino',span:'I · Sponsa decora Dei · all 80 lines, pp. 42–44',minutes:7,anchor:'page=9',local:['cassino',0,6],
    cue:'Begin at Sponsa. Read each pair of lines together. Stop at the little prayer for protection, with the word for God still in your ear.',
    lead:'A poem for the feast of Scholastica, probably by Alberic of Monte Cassino in the eleventh century. At first you might like to give the second line of each pair to someone else. The opening words come back, a little changed at times. The English tries for the echo, leaving the metre to the Latin.',
    references:[['scEcho','Start with the first letter at Monte Cassino'],['scMeter','Silagi, poem I, pp. 596–598','page/596/mode/1up']]}),
  'scholastica-pilgrim':visit('While your nails were soft','The hands of the woman at the table are very small indeed when a visitor from the north first sees them in his mind’s eye. No table in this poem. There is something to eat.',{
    source:'scBaselII',work:'cassino',span:'II · O benedicta soror · invocation and all 44 lines, cols. 488–489',minutes:5,anchor:'page=10',local:['cassino',7,11],
    cue:'Read the six lines under the long heading before turning to the praise of Scholastica. End with the wish just before the sermon on Simon and Jude.',
    lead:'The earlier of the two poems if Adriano Russo’s argument holds. The heading in Basel calls the writer a visitor to Benedict’s shrine from Germany. A reader of this volume would have met him just after [the sermon on the pearl](#/books/bertarius).',
    references:[['scMeter','Silagi, poem II and the six lines after it, pp. 598–600','page/598/mode/1up']]}),
  'scholastica-rule':visit('When the superior gives the signal','A short prayer followed by a very long conversation. Read two chapters of the Rule beside [the visit](#/read/scholastica). There is a reason a community might object to lengthening either prayer or talk.',{
    source:'rbD',work:'rule',span:'Chapter 20 · On Reverence in Prayer',minutes:3,anchor:'chapter-20',
    cue:'Read the short chapter through the signal to rise. Find the two different things that might bring a prayer to its end.',
    second:{source:'rbD',span:'Chapter 42 · That No One Speak After Compline',anchor:'chapter-42',cue:'Read this one through to the exceptions in the last paragraph. See who benefits first from the rule of silence.'},
    lead:'Compline is the last common prayer of the evening. These are instructions for monks. Gregory does not cite a chapter of the Rule as Benedict’s reason for going home.'}),
  'scholastica-aldhelm':visit('The name he leaves out','Try recalling what Scholastica wanted. Now see what an English writer says she wanted. Read to the end of the poem and hear whom he consoles.',{
    source:'scAA',work:'aldhelm',span:'Prose XLVII, opening · p. 300, and poem, lines 2024–2050 · pp. 436–437',minutes:3,
    local:['aldhelm',0,1],anchor:'page/300/mode/1up',references:[['scAA','The poem begins at the foot of p. 436','page/436/mode/1up']],
    cue:'In the prose begin with the three women and stop before the second woman’s story. In the poem read from the time of the Goths to the words of comfort.',
    lead:'Two tellings of the same miracle by the same author, about a century after [Gregory](#/read/scholastica). Both appear among examples of lives dedicated to virginity. A woman’s pain enters one of the two.'}),
  'scholastica-hands':visit('The left hand under her head','Before turning to the Song of Songs the preacher makes a case against her way of joining her hands. Come back to the gesture in [Gregory](#/read/scholastica).',
    preach(13,13,4,'Begin as she hears her brother’s refusal and stop when the preacher asks about her palms.','A sermon known at the monastery itself. The preacher reads a sentence about Benedict’s sister a word at a time. Let him get through his own objections.')),
  'scholastica-forgive':visit('A brother’s first words in a storm','The preacher goes so far as to suggest a change in what Benedict ought to have said. Then he lets Scholastica speak at length.',
    preach(16,17,5,'Begin with the thunder. End as the preacher invites Benedict to wait for the sun.','Read [the visit](#/read/scholastica) first. Everything about the children’s infancy is the preacher’s own contribution. He gives notice of the change of voice.')),
  'scholastica-flock':visit('A place for one more sheep','At the end of a feast for Scholastica the preacher asks the brother and sister for something together. Remember what it cost to get them to agree.',
    preach(24,24,3,'The whole prayer from the invitation to rejoice to the Amen.','The preacher is speaking to Scholastica and Benedict. When he comes to the talents, remember the story Jesus tells of a master settling his accounts.'))
}

const books:Batch['books']={
  cassino:{title:'Two Poems for the Feast of Scholastica',by:'Probably Alberic of Monte Cassino and an unnamed pilgrim',genre:'Prayer',
    scope:'Both poems and the invocation · BHL 7519, 7520 and 7520a',
    note:'For an evening when you can read aloud. The pleasure is in the return of a sound. It will take a little while to notice how seldom the poet who tells the story uses the word “here”. Then try to stop him. What is he trying to persuade us of?',
    borrow:'For the Latin take Silagi. For an account of how two poems can tell us something about who was coming to an abbey, whose bodies its inhabitants believed they had in their keeping and the books they needed for worship, take Russo. He makes a strong case for two different poets. In the reading order here we meet the storyteller first.',
    editions:[
      ['scOrd','I. From p. 42, in the old edition used here. The second poem follows on p. 44. Read the name of Paul the Deacon as the survival of an attribution questioned by Mabillon himself.','page=9'],
      ['scBaselII','II. In the Basel printing used here you have all the lines, including a little Greek.','page=10'],
      ['scMeter','Compare the Latin here. Use pages 596 and 598 as your starting points.','page/596/mode/1up'],
      ['scMGH','For a print copy of the volume, part 3.'],
      ['scEcho','Read the first poem in an eleventh-century book. Advance five images, to reach the last word.'],
      ['scOp','A new account of the two poems, and a reason why one might replace the other in a costly new book. See especially sections 14–19 and 72–78.'],
      ['scPapers','Look beside the numbers for the name Alberic and for six extra lines.']
    ]},
  [bod]:{title:secondLife,by:witness,genre:'Life',scope:'Complete in nine sections · Latin BHL 7523',
    note:'For a reader who wonders who took care of Scholastica after she died. In Gregory two lines would do for a burial. Here we have time to grieve. The value of this much later account lies in what a house of religious men and women could imagine about the life they had inherited.',
    borrow:'The editors of the Acta received the Life in a copy made by Johannes Gamans from a manuscript of the canons at Böddeken near Paderborn. They distinguish their anonymous author from Alberic. The Orthodox Encyclopedia names Alberic for BHL 7523 too. Keep the question open and check the first sentence of any book you are offered.',
    editions:[
      ['scHerl','Start here for the Latin. The Life begins with In monte Cassino celeberrime. The notes marked with letters come after it.',webText(entry)],
      ['scParis','In the later printing see pp. 403–404. Advance one page for the vigil.','page=449'],
      ['scSS','The title of the Antwerp volume and the names of its editors.'],
      ['scBhlLife','The repertory entry for this Life. Compare the other opening below.'],
      ['scEncy','An attribution to Alberic. Look for the references to BHL in the account of the literature.'],
      ['scBHL2','A separate text in the repertory, under Alberic’s name. It begins with Justin and ends with wonders at the tomb.'],
      ['scAlbInit','In the abbey book, under the title Life and Death of Scholastica, the first word is Tempore.'],
      ['scAlbJustin','The next page gives the emperor’s name in gold.'],
      ['scAlbEnd','At the end of this text, in the left column, look for the same words as the repertory gives for BHL 7522.']
    ]},
  [sermon]:{title:homily,by:preacher,genre:'Prayer',art:'scholastica',scope:'Complete homily · twenty-four short sections, with Latin',
    note:'For anyone who has ever been tempted to answer a book back. Someone argues with Benedict, mistrusts the entire merchant class and makes a case for the sanctity of a left hand. Between arguments one of the loveliest readings of a friendship takes shape. Begin at the beginning, when a buyer sets out to find something worth parting with his life for.',
    borrow:'The story begins again at section 7 in this reading. If your copy starts with the feast and the sister, you may have a shorter form. For work on the Latin look for Lentini’s 1947 edition in Benedictina, listed by the Bavarian Academy. The text here follows the much older printing in Bede.',
    editions:[
      ['sc1563','The text used here. Begin at col. 477 with In natale sanctae Scolasticae. Finish with Amen in col. 488, just before the verses of a pilgrim.','page=5'],
      ['scBaselP','The Basel volume and the other books in the set.'],
      ['scOp','Against the conventional attribution to Bertarius. See sections 21, 63–64 and notes 24, 66 and 69. Russo places the preacher in a German setting. Where the sermon was written is a separate question.',webText('Per giunta, un altro elemento potrebbe concorrere')],
      ['scBer','The attribution to Bertarius and a guide to the editions. The print in Patrologia Latina 126 by itself will cost you the opening.'],
      ['scBertTV','A whole opening letter from Monte Cassino. For the first sentence advance to the following image.'],
      ['scVIt','What else was read in the same book? Look for the leaves after the end on 231r.'],
      ['scOrd','The shorter form begins here. Read the footnote on twins at the end of p. 39.','page=2'],
      ['scBenedictine','The series in which the shorter text appears.']
    ]},
  aldhelm:{title:'On Virginity in Prose and Verse',subtitleLang:latinWork,by:aldhelm,genre:'Testimony',
    scope:'A paired Latin work · both passages about Scholastica in full',
    note:'A good next step after the two chapters in Gregory. The women who received the prose work at Barking had to supply quite a lot for themselves. Let the little poem make up the omissions it chooses to. How differently a word can sound once it has to fit a line of verse.',
    borrow:'Start with The Poetic Works if you can get one volume. There the meal is something a reader can join. For a close comparison Consolino prints the two Latin passages and an Italian translation. The English here is new. The page and line references belong to Ehwald.',
    editions:[
      ['scAA','The prose. Begin at XLVII about a third of the way down the page. Use the link from the reading for the poem.','page/300/mode/1up'],
      ['scProse','Look for the translation by Lapidge and Herren for the prose catalogue of examples.'],
      ['scJap','For the poem look for Lapidge and Rosier, with the additional material in the paperback.'],
      ['scConsol','Why leave the brother unnamed twice? Read from the treatment of the prose passage on p. 241 through to the end of the comparison.','page=5']
    ]}
}

export default {
  sources:evidence,
  books,
  guides:{[sermon]:sermonGuide,[bod]:houseGuide},
  extras:favourites
} satisfies Batch
