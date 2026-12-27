import {journalViewer, pdfDownload, s,type Batch} from './batch.ts'
import {guide,visit} from './telneshe-guide.ts'

const book='telneshe'
const person='simeon-stylite'
const title='The Heroic Deeds of Mar Simeon, the Chief of the Anchorites'
const by='The Syriac Life · author uncertain'
const journal='Journal of the American Oriental Society 35 (1915), pp. 103–198'
const bedjan='Acta Martyrum et Sanctorum, IV'
const tok='Pilgrim Token from the Shrine of St. Symeon'
const art={
  syToken:{file:'symeon-token.jpg',size:[1031,1100],title:tok,maker:'Syrian · red clay or earthenware, 3.8 cm high',date:'6th century',collection:'The Walters Art Museum, Baltimore, 48.1939 · purchase with funds provided by the S. & A. P. Fund, 1946. Photograph by the museum via Wikimedia Commons, reduced in size.',licence:'Photograph CC BY-SA 3.0',licenceUrl:'https://creativecommons.org/licenses/by-sa/3.0/',url:'https://commons.wikimedia.org/wiki/File:Syrian_-_Pilgrim_Token_from_the_Shrine_of_St_Symeon_-_Walters_481939.jpg',checked:'2026-12-27',alt:'A crack runs across a little round of reddish earth. On top of a column, just clear of the crack, is the head and chest of a man. An angel approaches from either side.'}
} satisfies NonNullable<Batch['art']>

const article='The Life of St. Simeon Stylites: A Translation of the Syriac Text in Bedjan’s Acta Martyrum et Sanctorum, Vol. IV'
const tr='Frederick Lent'
const origin='Vatican Library · Vat.sir.160'
const day='2026-12-27'
const bible=(title:string,ref:string)=>s(title,'New American Bible, Revised Edition','United States Conference of Catholic Bishops.','https://bible.usccb.org/bible/'+ref,'Free','English',day)
const sources={
  syLentPdf:s(title,by,'Tr. '+tr+' in '+article+'. '+journal+'. Introduction, pp. 103–111. Life, pp. 111–198. JSTOR Early Journal Content via Internet Archive. PDF, 11 MB. Subtract 101 from the printed page.','https://archive.org/download/jstor-592644/592644.pdf','Free','English',day),
  syLentB:s(article,tr,journal+'. Catalogue record from A Comprehensive Bibliography on Syriac Studies, Syriaca.org.','https://syriaca.org/cbss/R7HYM6TS','Free','English',day),
  syText:s('The Life of Simeon Stylites',by,'Tr. '+tr+'. '+journal+'. Transcribed by Roger Pearse in 2007. Narrative and notes on one page. Some slips. Use the scan to check wording.','https://www.tertullian.org/fathers/simeon_stylites_vita_01_trans.htm','Free','English',day),
  syLent:s(article,tr,'Introduction to the translation, pp. 103–111. '+journal+'. Transcribed by Roger Pearse in 2007.','https://www.tertullian.org/fathers/simeon_stylites_vita_00_intro.htm','Free','English',day),
  syBedjanPdf:s(bedjan,'Paul Bedjan, ed.','Paris and Leipzig, Otto Harrassowitz, 1894. Life on pp. 507–644. Internet Archive scan, 81 MB, in reverse order. Begin with file page 164 and move towards 27. Title at 689. Preface at 680–677.','https://archive.org/download/ActaMartyrumEtSanctorumvolume4Ed.PaulBedjan_807/BedjanActaMartyrumEtSanctorumV4.pdf','Free','Syriac and French',day),
  syms4:s('Šemʿōn d-ʾEsṭōnēh · ܫܡܥܘܢ ܕܐܣܛܘܢܗ','Syriaca.org','Work 351, BHS 131, BHO 1121. Titles, traditional attribution, manuscript and editions. Read beside Boero’s discussion of the names.','https://syriaca.org/work/351','Free','English and Syriac',day),
  syHV:s('The Context of Production of the Vatican Manuscript of the Syriac Life of Symeon the Stylite','Dina Boero','Hugoye, Journal of Syriac Studies 18.2 (2015), pp. 319–359. Translations and editions at p. 320, note 2. Text, translation and discussion of the closing inscription on pp. 324–327. PDF. Subtract 318 from the printed page.','https://hugoye.bethmardutho.org/pdf/vol18/HV18N2Boero.pdf','Free','English and Syriac',day),
  syVat160:s('Syriac Life of Symeon · first leaves',origin,'Fols. 1–79. Vatican version dated 473. The viewer repeats the number 1. This link is to image 6, labelled 1v. For personal study.','https://digi.vatlib.it/view/MSS_Vat.sir.160/0006','Free','Syriac',day),
  syVat79:s('The closing inscription · folio 79',origin,'Images 163 and 164. In the two-page view advance once to see the verso at the right. Use Boero, pp. 325–326, for English. For personal study.','https://digi.vatlib.it/view/MSS_Vat.sir.160/0163','Free','Syriac',day),
  syClaim:pdfDownload(s('Claiming the Holy: The Legacy of Jesus as a Folk Hero in Rabbinic and Ecclesiastic Literature after the First Council of Nicaea','Gal Sela','Review of Ecumenical Studies 17.2 (2025), pp. 226–252. DOI 10.2478/ress-2025-0014. For Doran’s translation of the praise of the servant see p. 250.','https://reference-global.com/download/article/10.2478/ress-2025-0014.pdf','Free','English',day)),
  syHarrak:s('The Acts of Mār Mārī the Apostle','Amir Harrak, tr.','Society of Biblical Literature, 2005. Introduction, first note on file page 11. On the title Mār.','https://www.sbl-site.org/wp-content/uploads/2024/11/Harrak_Acts.pdf','Free','English and Syriac',day),
  syHebdom:s('Hebdomadary','Encyclopaedia Britannica','Fourth edition, 1810. Historical Editions transcription. See the last sentence on duties in a monastery.','https://jimclifford.ca/early_encyclopedia_britannica/articles/1810/eb_4th_1810_006214.html','Free','English',day),
  syPeriod:journalViewer(s('New Christian Inscriptions from Southeast Cappadocia','Ferit Baz, Paweł Nowakowski and Emre Macit','Philia 10 (2024), pp. 24–32. DOI 10.36991/PHILIA.202403. For two Greek terms for offices in the countryside see the top of p. 30.','https://philiajournal.com/index.php/phl/en/article/download/224/228/1104','Free','English',day),'hypothesis/pdf.js/viewer'),
  sySight:s('Vision loss','NHS','See the paragraph about immediate help for a sudden loss of sight. UK service information.','https://www.nhs.uk/conditions/vision-loss/','Free','English',day),
  syTokSide:s(tok+' · another view','The Walters Art Museum','Baltimore, 48.1939. Museum photograph and object details at Wikimedia Commons. See the place of creation and the scale of the object.','https://commons.wikimedia.org/wiki/File:Syrian_-_Pilgrim_Token_from_the_Shrine_of_St_Symeon_-_Walters_481939_-_Three_Quarter.jpg','Free','English',day),
  syTokenPage:s(tok,'The Walters Art Museum','Baltimore, object 48.1939. Late antique object from Syria. See the description of the two shrines and the attribution to the Elder. The museum sometimes asks for browser verification.','https://art.thewalters.org/object/48.1939/','Uncertain','English',day),
  syMt20:bible('Matthew 20','matthew/20'),syJn21:bible('John 21','john/21'),syEx3:bible('Exodus 3','exodus/3'),
  syLe19:bible('Leviticus 19','leviticus/19'),syRu2:bible('Ruth 2','ruth/2'),syCor9:bible('2 Corinthians 9','2corinthians/9'),
  sySir38:bible('Sirach 38','sirach/38'),syPs63:bible('Psalm 63','psalms/63'),syEx17:bible('Exodus 17','exodus/17'),
  syE17:bible('Ezekiel 17','ezekiel/17'),syRo10:bible('Romans 10','romans/10'),
  syIs58:bible('Isaiah 58','isaiah/58'),syLk4:bible('Luke 4','luke/4'),syJob:bible('Job 2','job/2'),
  syIs35:bible('Isaiah 35','isaiah/35'),syK5:bible('2 Kings 5','2kings/5'),syPs34:bible('Psalm 34','psalms/34'),
  syMt8:bible('Matthew 8','matthew/8'),syDeut:bible('Deuteronomy 6','deuteronomy/6'),syMk2:bible('Mark 2','mark/2'),

  syNaboth:bible('1 Kings 21','1kings/21'),syJosh:bible('Joshua 1','joshua/1'),syChariot:bible('2 Kings 2','2kings/2'),
  syIs1:bible('Isaiah 1','isaiah/1'),syPs147:bible('Psalm 147','psalms/147'),syRom14:bible('Romans 14','romans/14'),
  syMk3:bible('Mark 3','mark/3'),syActs19:bible('Acts 19','acts/19'),sy1Jn:bible('1 John 1','1john/1'),
  syPs107:bible('Psalm 107','psalms/107'),syActs8:bible('Acts 8','acts/8'),syPrison:bible('Acts 16','acts/16'),
  syPrisonLight:bible('Acts 12','acts/12'),syActs27:bible('Acts 27','acts/27'),syMk4:bible('Mark 4','mark/4'),
  syZBook:s('Zoroastrianism','Silk Road Seattle, University of Washington','An introduction for the online exhibition. Read from the paragraph on ancient coins to the three fires.','https://depts.washington.edu/silkroad/exhibit/religion/zoroastrianism/essay.html','Free','English',day),
  syFire:s('Ātaš','Mary Boyce','Encyclopaedia Iranica III.1 (1987), pp. 1–5. History and religious meanings of fire. A browser check can interrupt access.','https://www.iranicaonline.org/articles/atas-fire/','Uncertain','English',day),
  syEth:s('Ethiopianising the Devil: ὁ μέλας in Barnabas 4','Clare K. Rothschild','New Testament Studies 65.2 (2019), pp. 223–245. DOI 10.1017/S0028688518000395. Abstract at Cambridge University Press. Concerns a different text and the wider history of this imagery.','https://www.cambridge.org/core/journals/new-testament-studies/article/abs/ethiopianising-the-devil-in-barnabas-4/AECD3599D43C72396BEC5477286B8F41','Preview','English',day),
  sySamuel:bible('1 Samuel 12','1samuel/12'),syElijah:bible('1 Kings 19','1kings/19'),sySinai:bible('Exodus 19','exodus/19'),
  syD9:bible('Deuteronomy 9','deuteronomy/9'),syDan:bible('Daniel 10','daniel/10'),syHeb:bible('Hebrews 4','hebrews/4'),
  syPs96:bible('Psalm 96','psalms/96'),syJonah:bible('Jonah 2','jonah/2'),syJer:bible('Jeremiah 27','jeremiah/27'),
  syD34:bible('Deuteronomy 34','deuteronomy/34'),syPs90:bible('Psalm 90','psalms/90'),
  syMt28:bible('Matthew 28','matthew/28'),syPs27:bible('Psalm 27','psalms/27'),syPs111:bible('Psalm 111','psalms/111'),
  syNoldekeFull:s('Some Syrian Saints','Theodor Nöldeke','In Sketches from Eastern History, tr. John Sutherland Black, revised by the author. London and Edinburgh, Adam and Charles Black, 1892, chapter VII. See pp. 210–224 on Simeon. Cornell copy at Internet Archive, PDF, 17 MB. Add 14 to printed pages.','https://archive.org/download/cu31924027985088/cu31924027985088.pdf','Free','English',day),
  syRoman:s('Roman Imperial Laws concerning Jews','Council of Centers on Jewish-Christian Relations','Selections adapted from Amon Linder, The Jews in Roman Imperial Legislation, Wayne State University Press, 1987. Read nos. 27–29 together.','https://www.ccjr.us/dialogika-resources/primary-texts-from-the-history-of-the-relationship/roman-laws','Free','English',day),
  sySchDoi:s('Asclépiodotus et Théodose II','Francesco Massa','In Religions et interactions religieuses dans l’empire romain tardo-antique. Outils et documents. Schwabe, 2025, pp. 265–273. DOI of the volume 10.24894/978-3-7965-5311-0. Choose Download PDF. See in particular the end of p. 271 and the beginning of p. 272.','https://doi.org/10.24894/978-3-7965-5311-0','Free','French',day),
  syTorPdf:s('The Letters of Simeon the Stylite','Charles C. Torrey','Journal of the American Oriental Society 20 (1899), pp. 253–276. Texts, translations and an argument about attribution. JSTOR Early Journal Content at Internet Archive. PDF. Subtract 251 from the printed page.','https://archive.org/download/jstor-592334/592334.pdf','Free','English, Syriac and Greek',day),
  syEvWPdf:s('A History of the Church in Six Books, from A.D. 431 to A.D. 594','Evagrius Scholasticus','Tr. Edward Walford. London, Samuel Bagster and Sons, 1846. See I.13–14 and II.10. Internet Archive, Claremont copy. PDF, 15 MB. In these chapters add 22 to the printed page.','https://archive.org/download/ecclesiasticalhi0000evag/ecclesiasticalhi0000evag.pdf','Free','English',day)
}

export default {
  sources,art,
  books:{
    [book]:{title,by,genre:'Life',art:'syToken',
      scope:'Complete narrative translated from Syriac · the London version in Bedjan’s edition',
      note:'In the middle of a book full of wonders, the most alarming thing that happens to Simeon is that he gives up writing letters. [Begin there](#/read/symeon-keys) if you have five minutes. For the whole Life, follow the scent of the incense from the fields to the road into Antioch. There is room on the way for villages in need of rain, an argument about working on Sunday and a father who is asked to unfasten his son’s chains. The visits give warning of passages about violence, self-injury, dangerous fasts and hostility towards Jews and other neighbours.',
      borrow:'For a second witness in English get Robert Doran’s The Lives of Simeon Stylites. His Syriac Life comes from a different manuscript. Keep a place in it by the people in the story, since the pages and even some of the stories will differ.',
      editions:[
        ['syLentPdf','Read the complete Life here or follow this scan, including the translator’s notes. Start on printed p. 111.','page=10'],
        ['syText','Lent in a single web page. The local reading copy has been checked against the journal.'],
        ['syLent','Lent’s introduction. Compare his account of the manuscripts with Boero’s note 2.'],
        ['syBedjanPdf','Bedjan’s Syriac text. Start at 507. For the next page of Syriac move back one page in the file.','page=164'],
        ['simeB','For the Vatican version in English, Doran, pp. 101–198. His volume also has two accounts translated from Greek.'],
        ['syVat160','An early copy of the Vatican version, in the hand of a scribe who asks the reader for prayer.'],
        ['syVat79','The last leaf of this Life in the Vatican copy. See Boero for the hands and the erasure.'],
        ['syHV','Why these books differ. Begin with p. 320 note 2. For the people who made one of them, read from p. 324.','page=2'],
        ['syms4','Names and traditional attribution. The letters on which one of the names depends are difficult to read.'],
        ['syLentB','Journal reference in the Syriaca.org bibliography.']
      ]}
  },
  guides:{[book]:guide},
  extras:{
    'symeon-keys':{person,title:'Both parties went away grieved',
      reading:visit(81,82,4,'Begin on p. 159 at the complaint about the letters. Stop with the promise of the second visitor on p. 160.',
        'The keys in Simeon’s keeping were entrusted to him [halfway up a ladder](#/read/telneshe-32). He has made a decision about what to do when the people who receive his letters tire of being asked for help.'),
      note:'Give the decision time to take effect. Three months go by. Who suffers for want of an answer? The man who has been writing in other people’s defence could use a word in his own favour. Look who is there to give it.'},
    'symeon-litter':{person,title:'A governor’s offering',
      reading:visit(54,54,5,'On p. 139 begin with a visitor from Palestine and stay until he goes home.',
        'The man at the centre of this story of illness and healing has spent a great deal of money already. At first all we know of the two men with him is the work they do.'),
      note:'Go back to the moment at which the governor lets go of Simeon’s feet. Who else ought to be free to move? What sort of gift could he offer God once he has taken his gold home?'},
    'symeon-harvest':{person,title:'What the gleaners may take',
      reading:visit(11,11,6,'From the division of an inheritance on p. 117 to the bishop’s parting words on p. 118.',
        'The account includes a dangerous fast. Leave that with the storyteller. Notice instead why it takes four months to give things away.'),
      note:'There are things a person can give by staying out of a field, and things that require him to come to work in it. What would still be missing if he had been content to let the gleaners have as much as they could carry?'},
    'symeon-rain':{person,title:'When everyone had gone home',
      reading:visit(104,104,3,'On p. 179 start after the dismissal. Read until the thanksgiving on p. 180.',
        'After a winter of drought the people have at last had rain. Two men want to know what Simeon said to God. There is a wish for death in his prayer. Read at another time if this is too close.'),
      note:'Where did the people in the prayer get the courage to come in the first place? [Hear the words of the children](#/read/telneshe-47) that the man who prayed could hardly bear to remember.'},
    'symeon-why':{person,title:'Could he have pleased God on the ground?',
      reading:visit(109,109,5,'Read the objection on p. 183 and the answer through the image of sleep on p. 185.',
        'The Life makes a case from the startling things the prophets were asked to do. An account of such a call, including Hosea’s marriage, gives no one the right to require extremes of another person.'),
      note:'Which half of the question does the writer answer by remembering Jonah? What has still to be established about this particular man? Look at [the proof the author offers](#/read/telneshe-53) in the story of the builders.'},
    'symeon-shoulder':{person,title:'Two hands over his eyes',
      reading:visit(117,117,3,'Read the account of the ninth hour on p. 190 until the people stand looking at him.',
        'The death of a friend. For the Syriac writer it matters who stood where, down to the question of which of two men is close enough to take the weight of his head.'),
      note:'It takes two men to hold him up. What does he do with their hands while he can still speak? For a different account of how the disciples learn that he has died read the [last paragraphs of the commemoration](#/read/simeon-stylite).'},
    'symeon-colophon':{person,title:'The last reader’s part',
      reading:{work:book,source:'syHV',span:'Vatican Syriac 160, fol. 79 · Boero, pp. 325–326',minutes:3,anchor:'page=7',
        lead:'A colophon is an inscription at the end of a manuscript or one of the works in it. The Life in this copy is dated 473. The brackets mark an erasure. You will meet two men called Simeon besides the man on the pillar.',
        cue:'On p. 325 go below the Syriac to the English beginning with a request for remembrance. Finish at the top of p. 326 with the writer’s request for himself.',
        references:[['syVat79','The leaf itself · 79r and 79v'],['syHV','Boero’s proposed reading of the name · pp. 326–327','page=8']]},
      note:'The hands and brows that made this book have had some share in the long labour it describes. Who is included in the first request? Who asks to be remembered last of all? With those few words the copyist has put the reader in a position to give him something.'}
  }
} satisfies Batch
