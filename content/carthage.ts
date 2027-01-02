import {s,oca,webText,type Batch} from './batch.ts'
import type {Access,Art,Reading} from './model.ts'

const augustine='Augustine of Hippo'
const group='augustine-saints'
const cobb='L. Stephanie Cobb'
const shelf='UB Erfurt, Dep. Erf., CA 12° 11'
const source=(title:string,by:string,edition:string,url:string,access:Access='Free',language='English')=>
  s(title,by,edition,url,access,language,'2026-12-27')
const bible=(title:string,path:string)=>source(title,'New American Bible, Revised Edition','United States Conference of Catholic Bishops. Compare the wording with the Latin Augustine preached from.','https://bible.usccb.org/bible/'+path)
const sermon=(no:string,url:string)=>source('Sermo '+no+' · Perpetua and Felicity',augustine,
  'Augustinus.it · Latin reading text for comparison. '+(no==='282 auct.'?'Erfurt 1. The braces indicate passages with counterparts in the shorter version.':'The spelling can differ from the old Paris printing.'),url,'Free','Latin')
const where=(f:string)=>shelf+', f. '+f+' · Bibliotheca Amploniana'
const folio=(f:string,url:string)=>source('Sermon 282, longer form · f. '+f,augustine,
  where(f)+'. University Library of Erfurt. Parchment, 1146–1155 in the library record. Digital Historical Library Erfurt/Gotha. Use the viewer’s folio number.',url,'Free','Latin')

const carthageSources={
  perSal:source('Perpetua’s Passion · The Death and Memory of a Young Roman Woman','Joyce E. Salisbury','Routledge, first edition, 1997. Paperback ISBN 9780415918374.','https://www.routledge.com/Perpetuas-Passion-The-Death-and-Memory-of-a-Young-Roman-Woman/Salisbury/p/book/9780415918374','Purchase'),
  perHeff:source('The Passion of Perpetua and Felicity','Thomas J. Heffernan','Oxford University Press, 2012. Online ISBN 9780190258290. Publisher’s record for the translation, commentary and study of the manuscripts. The publisher may request browser verification.','https://academic.oup.com/book/37222','Purchase'),
  perCobb:source('The Passion of Perpetua and Felicitas in Late Antiquity',cobb+', ed., with Andrew S. Jacobs, tr.','University of California Press, 2021. Hardcover, 380 pp. ISBN 9780520379039. Texts, English translations, images and commentary.','https://www.ucpress.edu/books/the-passion-of-perpetua-and-felicitas-in-late-antiquity/hardcover','Purchase','English with original texts'),
  perLesserPdf:source('General Introduction · The Passion of Perpetua and Felicitas in Late Antiquity',cobb,'University of California Press, 2021. Publisher’s sample, the opening twelve pages. The numbered chapters in the book itself are separate.','https://content.ucpress.edu/title/9780520379039/9780520379039_intro.pdf','Preview'),
  perF:source('Suicide by Gladiator? The Acts of Perpetua and Felicitas in its North African Context',cobb,'Church History 88.3 (2019), pp. 597–628. Publisher’s abstract on the two shorter Acts. DOI 10.1017/S0009640719001215.','https://www.cambridge.org/core/journals/church-history/article/abs/suicide-by-gladiator-the-acts-of-perpetua-and-felicitas-in-its-north-african-context/956AA0BD2ED4F9F14CF28071B1085CF9','Preview'),
  perStone:source('Découverte de la pierre tombale des saintes Perpétue et Félicité à Carthage par le R. P. Delattre','Antoine Héron de Villefosse','Comptes rendus des séances de l’Académie des Inscriptions et Belles-Lettres 51.3 (1907), pp. 176–177. The report begins on p. 176. Persée.','https://www.persee.fr/doc/crai_0065-0536_1907_num_51_3_72038','Free','French'),
  perORA:source('Authorial Afterlives · The Reception and Transmission of Women’s Writing in the Latin West, c. 200–900 CE','Mary Hitchman','DPhil thesis, University of Oxford, 2024. See pp. 61–65 on Augustine. Add 13 to a printed page.','https://ora.ox.ac.uk/objects/uuid%3A82e0de0f-5f43-4502-a2e2-70726d6a6d53/files/dg158bj21b'),
  perORACat:source('Authorial Afterlives · thesis record','Oxford University Research Archive','Mary Hitchman, Faculty of History. DOI 10.5287/ora-5rq0xd07w. Access Document leads to the file.','https://ora.ox.ac.uk/objects/uuid%3A82e0de0f-5f43-4502-a2e2-70726d6a6d53'),
  perPlPdf:source('Sermones · In natali martyrum Perpetuæ et Felicitatis',augustine,'Sermons 280–282. J.-P. Migne, Patrologia Latina 38, cols. 1280–1286. The series title page is dated 1845 and the Augustine title page 1841. Read file pages 647–650.','https://archive.org/download/patrologiae_cursus_completus_lat_vol_038/patrologiae_cursus_completus_lat_vol_038.pdf','Free','Latin'),
  perHill:source('Sermons, vol. 8 · 273–305A, On the Saints',augustine,'Tr. Edmund Hill, OP. Ed. John E. Rotelle, OSA. The Works of Saint Augustine, III/8. New City Press, 1994. Library edition, 368 pp. ISBN 9781565480605. Focolare Media.','https://www.focolaremedia.com/bookstore/sermons-vol-8-273-305a','Purchase'),
  perHillLib:source('Sermons 8 · On the Saints',augustine,'New City Press, 1994. Catalogue of the Augustinian library of St Stephen, Ghent. Look for 273–305A.','https://www.cageweb.be/catalog/cgw03%3A000050393','Borrow'),
  per280:sermon('280','https://www.augustinus.it/latino/discorsi/discorso_394_testo.htm'),
  per281:sermon('281','https://www.augustinus.it/latino/discorsi/discorso_395_testo.htm'),
  per282:sermon('282','https://www.augustinus.it/latino/discorsi/discorso_396_testo.htm'),
  per282a:sermon('282 auct.','https://www.augustinus.it/latino/discorsi/discorso_599_testo.htm'),
  perMS:source('Augustinus-Predigten','Universitätsbibliothek Erfurt','The 2007 discovery. At the foot of the page, the links for folios 132v to 135r lead to the first sermon.','https://www.uni-erfurt.de/bibliothek/suchen-und-finden/handschriften-inkunabeln-alte-drucke/bibliotheca-amploniana/weitere-projekte/abgeschlossene-projekte/editionsprojekte/augustinus-predigten','Free','German'),
  perMSMain:source(shelf,'Universitätsbibliothek Erfurt','Bibliotheca Amploniana. Catalogue record, date and Public Domain Mark for the digitised volume. URN urn:nbn:de:urmel-ufb-166486.','https://dhb.thulb.uni-jena.de/receive/ufb_cbu_00023544','Free','German'),
  perLeaf270:folio('132v','https://dhb.thulb.uni-jena.de/rsc/viewer/ufb_derivate_00016648/CA-12-00011_0270.tif'),
  perLeaf271:folio('133r','https://dhb.thulb.uni-jena.de/rsc/viewer/ufb_derivate_00016648/CA-12-00011_0271.tif'),
  perLeaf272:folio('133v','https://dhb.thulb.uni-jena.de/rsc/viewer/ufb_derivate_00016648/CA-12-00011_0272.tif'),
  perLeaf273:folio('134r','https://dhb.thulb.uni-jena.de/rsc/viewer/ufb_derivate_00016648/CA-12-00011_0273.tif'),
  perLeaf274:folio('134v','https://dhb.thulb.uni-jena.de/rsc/viewer/ufb_derivate_00016648/CA-12-00011_0274.tif'),
  perLeaf275:folio('135r','https://dhb.thulb.uni-jena.de/rsc/viewer/ufb_derivate_00016648/CA-12-00011_0275.tif'),
  perEr:source('Sechs neue Augustinuspredigten · Teil 1 mit Edition dreier Sermones','Isabella Schiller, Dorothea Weber and Clemens Weidmann','Wiener Studien 121 (2008), pp. 227–284. The first edition of Sermon 282 auct. and the accompanying study, pp. 251–264, are by Weidmann. Austrian Academy of Sciences.','https://www.austriaca.at/0xc1aa5572%200x001a2989.pdf','Free','German and Latin'),
  perSoul:source('On the Soul and its Origin · I',augustine,'Tr. Peter Holmes and Robert Ernest Wallis, revised by Benjamin B. Warfield. Nicene and Post-Nicene Fathers, first series, V, 1887. Revised for New Advent by Kevin Knight.','https://www.newadvent.org/fathers/15081.htm'),
  perTert:source('A Treatise on the Soul','Tertullian','Tr. Peter Holmes, Ante-Nicene Fathers III, 1885. Revised for New Advent by Kevin Knight.','https://www.newadvent.org/fathers/0310.htm'),
  perChild:source('The necessity of Baptism','Catechism of the Catholic Church','Paragraphs 1257–1261. Vatican edition in English. Read the final paragraph on the hope of the Church.','https://www.vatican.va/content/catechism/en/part_two/section_two/chapter_one/article_1/vi_the_necessity_of_baptism.index.html'),
  perOrth:source('Prayers for the Departed',oca,'Questions and Answers, Death and Funerals. Local variations, anniversaries and common commemorations.','https://www.oca.org/questions/deathfunerals/prayers-for-the-departed'),
  perPsalm:bible('Psalm 2','psalms/2'),
  perBanquet:bible('Luke 16','luke/16'),
  perBranches:bible('Matthew 21','matthew/21'),
  perLittle:bible('Psalm 115','psalms/115'),
  perLetter:bible('1 John 3','1john/3'),
  perStature:bible('Ephesians 4','ephesians/4'),
  perBride:bible('2 Corinthians 11','2corinthians/11'),
  perMother:bible('Matthew 12','matthew/12'),
  perEve:bible('Genesis 3','genesis/3')
}

function manuscript(f:string,height:number,url:string,title:string,alt:string):Art{
  return {file:'erfurt-'+f+'.jpg',size:[1550,height],title,maker:'Scribe unnamed · Sermon of Augustine',date:'1146–1155',
    collection:where(f)+' · Digital Historical Library Erfurt/Gotha · JPEG supplied by the library',
    licence:'Public Domain Mark 1.0',licenceUrl:'https://creativecommons.org/publicdomain/mark/1.0/',
    url,checked:'2026-12-27',alt}
}
const feast=(from:number,to:number,span:string,cols:string,minutes:number,cue:string,lead:string,other:string):Reading=>({
  source:'perPlPdf',work:group,span:span+(cols.includes('–')?' · cols. ':' · col. ')+cols,anchor:'page='+(Math.ceil(Number(cols.split('–')[0])/2)+7),local:['feast',from,to],minutes,cue,lead,
  references:[[other,'Compare the Latin online · '+span]]
})
const manuscriptReading=(from:number,to:number,span:string,minutes:number,cue:string,lead:string):Reading=>({
  source:from===0?'perLeaf270':'perLeaf273',work:group,span,minutes,lead,cue,local:['erfurt',from,to],
  references:[['per282a','Longer form · the Latin set out in six sections'],['perEr','Weidmann · printed text with variants, pp. 260–264','page='+(from===0?34:36)],['perMSMain','The library’s description of the volume']]
})

export default {
  sources:carthageSources,
  art:{
    'erfurt-132v':manuscript('132v',1689,'https://dhb.thulb.uni-jena.de/rsc/viewer/ufb_derivate_00016648/CA-12-00011_0270.tif','The names in red','Words in red name the two women. A large red Q opens the sermon part way down the page.'),
    'erfurt-133r':manuscript('133r',1690,'https://dhb.thulb.uni-jena.de/rsc/viewer/ufb_derivate_00016648/CA-12-00011_0271.tif','Let each hold the other','The last lines run towards a bare diagonal edge at the lower right of the parchment.'),
    'erfurt-133v':manuscript('133v',1689,'https://dhb.thulb.uni-jena.de/rsc/viewer/ufb_derivate_00016648/CA-12-00011_0272.tif','On the other side of the same leaf','Twenty lines of brown ink. The last few lines begin farther and farther to the right as the parchment narrows.'),
    'erfurt-134r':manuscript('134r',1690,'https://dhb.thulb.uni-jena.de/rsc/viewer/ufb_derivate_00016648/CA-12-00011_0273.tif','Perpetua and Felicity on the same page','In hoc agone occurs twice in the lower half of this page. First Perpetua’s name follows. The second time it is Felicity’s.'),
    'erfurt-134v':manuscript('134v',1689,'https://dhb.thulb.uni-jena.de/rsc/viewer/ufb_derivate_00016648/CA-12-00011_0274.tif','A word twice over','Midway down, the word onerata, burdened, occurs on two consecutive lines. At the edge the next page shows a little of a red letter.'),
    'erfurt-135r':manuscript('135r',1690,'https://dhb.thulb.uni-jena.de/rsc/viewer/ufb_derivate_00016648/CA-12-00011_0275.tif','The answer over the page','Felicity’s answer occupies the first two lines. The next sermon begins with a red title and a large round O.')
  },
  books:{
    'perpetua-salisbury':{title:'Perpetua’s Passion',by:'Joyce E. Salisbury',genre:'Life',scope:'The Death and Memory of a Young Roman Woman · a historical study',
      note:'For someone who wants to stay with Perpetua after the prison account ends. Salisbury sets out to place her in the competing claims of a family, a city and the Church. Keep the short list of things the narrator actually tells us about her beside this larger picture.',
      borrow:'Choose this for a book about one woman. For the text itself and the ancient attempts to make sense of both women together, choose Cobb.',
      editions:[['perSal','Routledge paperback. Look for Joyce E. Salisbury. The plural Passions occurs in the title of a different book.']]},
    'carthage-antiquity':{title:'The Passion of Perpetua and Felicitas in Late Antiquity',by:cobb+', ed., with Andrew S. Jacobs',genre:'Testimony',scope:'The accounts, the interpretations and the keeping of the feast · texts with English translations',
      note:'How does an enslaved woman who says very little in the prison account come to have her name on the lips of a whole congregation? Try part one, then the sermons in chapter 5, and finally the calendars. See how little space a date and two names take up.',
      borrow:'An especially good choice for following Felicity in her own right. If you have one of the older collections of Augustine’s sermons, ask for this too. Chapter 5 includes the two forms of Sermon 282.',
      editions:[['perCobb','The complete volume. Use chapters 1–3 for the Passion in Latin, the Martyrdom in Greek and the two shorter Acts.'],['perLesserPdf','Begin with the discussion of the sources on pp. 3–5. Then read what the editor thinks the first person can tell us.','page=3']]},
    [group]:{title:'Sermons on the Saints',by:augustine,art:'erfurt-132v',genre:'Own words',scope:'Three feast sermons · 280, 281 and both forms of 282',
      note:'An audience in church has just heard something read aloud. We can tell because the preacher now asks the people listening to look at what they have heard. Follow the change in the crowd from the amphitheatre to the church. Does everyone here really know how to watch?',
      borrow:'Read Hill for a sustained encounter with the preacher over many feasts. The volume appeared before the discovery in Erfurt. For the missing passage about Felicity see the longer sermon here or chapter 5 in Cobb.',
      editions:[
        ['perHill','The volume for the feasts, nos. 273–305A. Ask for Part III, volume 8, in the New City Press translation.'],
        ['perHillLib','A library record for the same English edition.'],
        ['perPlPdf','Our Latin and English for the first three sermons follow this older printing. Heading of 280 at the foot of the right column, text overleaf.','page=647'],
        ['perLeaf270','A second reading of 282 from the longer text in Erfurt. Begin at the red Q, f. 132v. Each page is reproduced here at the end of a section.'],
        ['perEr','Introduction and edition of the longer sermon, pp. 251–264. Open at printed p. 260 for the text.','page=34']],
      partSources:['perLeaf273']}
  },
  extras:{
    'perpetua-spectators':{person:'perpetua',title:'The crowd on the anniversary',
      note:'Everyone here has come to watch. What is the difference between their eyes and the eyes of the spectators in the arena? Keep going with [the strange sweetness of life](#/read/perpetua-delay).',
      reading:feast(0,1,'Sermon 280.1–2','1281',6, 'Begin at Hodiernus dies on the left of file page 648. Stop at the end of chapter II, before the question of what the martyrs deserve.',
        'Perpetua and Felicity. Put their two names together in Latin and you can hear the promise of lasting happiness. Augustine is preaching on their feast. He assumes that courage is masculine and has some trouble with the actual women before him.','per280')},
    'perpetua-delay':{person:'perpetua',title:'Everything we do for a little more time',
      note:'The preacher can speak in the same breath of the goodness of life and its tyranny. Where does he feel the pull of ordinary life most strongly? [The end of the sermon](#/read/felicity-branches) has a place for those who cannot imagine sharing a martyr’s death.',
      reading:feast(2,3,'Sermon 280.3–4','1281–1283',7,'Begin with chapter III at the foot of column 1281. Stop at the question just before chapter V on the next page.',
        'There are questions here about lying under torture, and a violent episode in the arena. The woman is Perpetua in the Passion. Augustine is trying to understand how a person could be elsewhere, even then.','per280')},
    'felicity-branches':{person:'felicity',title:'A branch to put in the road',
      note:'What can someone do who cannot begin to imitate a martyr? Count the verbs that go first one way, then the other. At the end take time to picture yourself going to the Scriptures as you might go out to cut a branch. Then [begin the next sermon](#/read/perpetua-refusal).',
      reading:feast(4,5,'Sermon 280.5–6','1283–1284',6,'Begin with chapter V on the left. Cross to the top line of the next column for the last words. Stop at the heading of 281.',
        'The preacher distinguishes the life the martyrs already have from the life that still awaits them. The rich man in torment and the poor man at rest come from a parable. The last scene takes us out on the road to Jerusalem.','per280')},
    'perpetua-refusal':{person:'perpetua',title:'She kept her affection',
      note:'How would you explain the absence of any speech by Perpetua’s husband? The preacher gives the devil a reason to use her father instead. Read the account of [the hearing](#/read/hearing) before you accept his explanation. Then hear him on [the labour in the prison](#/read/felicity-due).',
      reading:feast(6,7,'Sermon 281.1–2','1284',5,'Begin below the first line of the right column. End at the reference to Romans 8 before chapter III.',
        'The preacher is thinking about three scenes, the appearance of Eve in Genesis, the dream in which Perpetua becomes a man and the beating of her father. His picture of what comes naturally to men and women is worth questioning.','per281')},
    'felicity-due':{person:'felicity',title:'Who was due when?',
      note:'Felicity is the friend the others long to have with them. For Augustine her name also stands for what they long to receive. How does the sound of that name help him to carry his listeners over the difficulty of a dangerously early birth? Read [his next attempt](#/read/felicity-names).',
      reading:feast(8,8,'Sermon 281.3','1284–1285',3,'Begin in the last three lines before the notes on the right and read on over the page to the heading of 282.',
        'A child is born in prison shortly before her mother is killed. Augustine plays on the name Felicitas, happiness. He interprets pain in childbirth through Genesis. His reading offers no grounds for withholding comfort or care.','per281')},
    'felicity-names':{person:'felicity',title:'Let each hold the other',
      note:'If you had only this sermon, which of the women would you think had been a mother? A longer version gives us [a few unexpected lines](#/read/felicity-erfurt) about the people who have something to learn from a mother.',
      reading:feast(9,11,'Sermon 282.1–3','1285–1286',5,'From the heading CCLXXXII, part way down the left column, to the next sermon high in the right.',
        'This is the shorter form known to the old editors. A whole feast has gathered round two names. The preacher takes one of them to mean everlasting, the other happiness.','per282')},
    'felicity-erfurt':{person:'felicity',title:'The corner of the leaf',
      note:'Try to find the word virgines on the second page. What lesson can a virgin take from the fact of a woman being a mother? Turn over [to the woman herself](#/read/felicity-labour).',
      reading:manuscriptReading(0,2,'Erfurt 1 · Sections 1–3, ff. 132v–134r',6,'Begin at the large Q on 132v. Stop on the next right-hand page, 134r, just before Perpetua’s name. At the end there is a description of violent death.',
        'A twelfth-century volume in Erfurt preserves a longer form of Sermon 282. Watch for a line in the second section that quietly reverses the roles of teacher and pupil. Here r means the front of a leaf and v the back.')},
    'felicity-labour':{person:'felicity',title:'The child of her heart',
      note:'In the earlier [prison account](#/read/felicity), someone else takes the child home. Here the preacher makes Felicity a mother twice. How much of a voice has he given her? Read the last words about her alongside [the memory of Perpetua](#/read/perpetua-standing).',
      reading:manuscriptReading(3,5,'Erfurt 1 · Sections 4–6, ff. 134r–135r',5,'On 134r find Perpetua halfway down. Continue over the leaf and finish where the writing changes from brown to red on 135r.',
        'The longer sermon returns to the dream of a man in combat, then to a pregnancy under sentence of death. There are images of miscarriage and the loss of a child. Listen closely to who is supposed to remember the animal in the arena.')},
    'perpetua-standing':{person:'perpetua',title:'How did she know it had happened?',
      note:'At first we can see the two women together. Then the narrator takes us into the terrible difficulty of one person working out where she has been. What part does the recognition of another person play? Compare [the longer sermon about Felicity](#/read/felicity-labour).',
      reading:{source:'passOriginal',span:'VI.3',minutes:4,cue:'From the choice of an animal to the last words to the catechumen and the brother. Stop before the narrator returns to Saturus.',
        lead:'The narrator describes the public humiliation of two women and a violent assault by an animal. A catechumen is someone preparing for baptism.',local:['pass',19,19],
        references:[['perLeaf275','Erfurt 1 · the first six lines of 135r'],['perEr','Weidmann, p. 264 · see the note on lines 18–20','page=38']]}},
    'perpetua-claimed':{person:'perpetua',title:'The word “diary”',
      note:'Notice the widely different sorts of proof people have asked a written voice to supply. What could count as evidence for the hand of a woman? And what would still elude us if we found the page she wrote?',
      reading:{source:'perLesserPdf',span:'General Introduction · pp. 6–7',anchor:'page=6',minutes:6,cue:'Read the section on authorship from its heading on p. 6 through the reflection on the cost of giving priority to the earliest account on p. 7.',
        references:[['perF','Cobb on the two shorter Acts · abstract'],['perORACat','Hitchman’s thesis on writing by women · record and abstract']]}},
    'perpetua-dreams':{person:'perpetua',title:'An argument about a little brother',
      note:'The bishop draws a strict limit round what a dream can establish. Then he hazards an explanation about the child’s father. Try applying his own test to it. What are we actually told about the father in [the dreams](#/read/dinocrates)?',
      reading:{source:'perSoul',span:'Book I · chapter 12 [X]',minutes:3,anchor:webText('Concerning Dinocrates, however'),cue:'Read the single paragraph on Dinocrates in chapter 12. Stop at the question about his sister. Augustine is disputing a claim about the salvation of a dead child. For the present Catholic teaching see paragraph 1261 below.',
        references:[['perChild','Catechism · Paragraph 1261',webText('As regards children who have died')],['perORA','Hitchman on Augustine’s dispute · pp. 63–64','page=76'],['perOrth','An Orthodox account of prayer for the departed']]}},
    'perpetua-paradise':{person:'perpetua',title:'Who gets into Paradise?',
      note:'The question Perpetua wanted answered concerned her own fate. Tertullian has in mind the fate of everyone who dies. Does [her vision](#/read/perpetua-ladder) give us quite the information that he wants?',
      reading:{source:'perTert',span:'Chapter 55 · the question about a sword',minutes:3,anchor:webText('the most heroic martyr Perpetua'),cue:'Within chapter 55, start with the question naming Perpetua. Read on to the next chapter. He is arguing about a particular privilege of martyrs. Do not take the final lines as advice to seek death.'}},
    'perpetua-ladder':{person:'perpetua',title:'Something sweet in her mouth',
      note:'For all the peril in this dream, there is one small gift that can be taken in the hands. Read the first line of [the sermon on the feast](#/read/perpetua-spectators) and follow it down to the serpent. Which of the things she saw and tasted does Augustine want his congregation to remember?',
      reading:{source:'passOriginal',span:'I.3',minutes:3,local:['pass',3,3],cue:'Read from the request of her brother to the end of the first chapter.',
        lead:'An account of a dream with violent imagery. Perpetua’s brother wants her to find out whether they are to be released or to suffer.'}},
    'felicity-six':{person:'felicity',title:'News in a telegram',
      note:'Listen for the last two names in the telegram as read to the Academy. Then go back to [the preacher’s argument about the feast](#/read/felicity-names). The four other names went on being read somewhere. What can the order of a list suggest, and what can it never settle?',
      reading:{source:'perStone',span:'27 March 1907 · p. 176',minutes:2,anchor:webText('Malgré lacunes on lit'),cue:'In French, read the telegram from Carthage on the first page. End at Delattre’s signature. He is announcing fragments of a stone. The interpretation of the find is still provisional.'}}
  }
} satisfies Batch
