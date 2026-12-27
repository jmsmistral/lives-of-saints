import {s, webText, type Batch} from './batch.ts'
import type {Access, Citation, GuidePart, Reading} from './model.ts'

// PG 40 prints two columns per page. I–VI have numbered paragraphs.
// The short last letter is continuous. Never infer the order in another edition.
function letter(span:string, from:number, to:number, columns:string, minutes:number, cue:string):Reading{
  const first=Number(columns.split('–')[0])
  const col=columns.includes('–')?'cols. ':'col. '
  return {source:'anMigne',span:span+' · '+col+columns,minutes,cue,
    anchor:'page='+(496+Math.floor((first-977)/2)),local:['antony-letters',from,to]}
}
const guide:GuidePart[]=[
  {movement:'I · A body at prayer',title:'Three ways of beginning',
    reading:letter('I.1',0,0,'977–978',3,'Below the rule after the sermons, find Epistola I, Ad fratres suos. Read to the end of the three beginnings.'),
    pause:'Which comes first in the story of Abraham, a command to leave his father or something given him when he came into being? Look for what has already happened when the same call reaches an unwilling heart.'},
  {movement:'I · A body at prayer',title:'Two heirs',
    reading:letter('I.2–3',1,2,'978–979',3,'From Sed puto to the first mention of Paul and the sentence about natural union.'),
    pause:'The Spirit helps the beginner by setting limits. What would the writer have lost by saying simply that the soul receives an inheritance? Keep a finger on the word both.'},
  {movement:'I · A body at prayer',title:'An impulse and a choice',
    reading:letter('I.4',3,3,'979',2,'Reor autem through the petition for rest at the end of paragraph IV.'),
    pause:'The first movement has grown up with the person. Reconsider what it means to be tempted if, even on this severe account, something can happen in the body before the soul has willed anything.',
    skip:['antony-letters-4','Go straight to listening and speaking']},
  {movement:'I · A body at prayer',title:'A word on the tongue',
    reading:letter('I.5',4,4,'979–980',3,'From Haec autem asserui to the second saying of Solomon.'),
    pause:'Some of the damage is done before anyone speaks. What can give the ear pleasure when a third person is being discussed? Notice the new thing an ear can long to hear.'},
  {movement:'I · A body at prayer',title:'How far can a prayer travel?',
    reading:letter('I.6–7',5,6,'980–981',5,'Begin at Deinde iterum manuum. Read past the feet to the end of the letter.'),
    pause:'Follow the change of direction from lifting a hand to setting out on foot. What exactly is supposed to have begun already? Then read to the last sentence. Whose feelings have we been asked to consider now?'},
  {movement:'II · To the people of Arsinoe',title:'The foundations stand',
    reading:letter('II.1–3',7,9,'981–982',4,'Begin with the greeting Ad Arsinoitas. Stop where the sower and the reaper meet.'),
    pause:'Jerome singles out a letter to this community. Read the first words addressed to women and men before trying to decide who is speaking in the prayer of the saints. Why does building a house suddenly require a doctor?'},
  {movement:'II · To the people of Arsinoe',title:'An empty room, an absent neighbour',
    reading:letter('II.4–5',10,11,'982–984',6,'From Nosse etiam vos cupio through the plea for help from the Father, near the top of col. 984.'),
    pause:'At the very moment the thief is busiest inside our house we are considering a case against somebody else. How many of us need to be in the room for this to happen? Notice who is up day and night on our behalf.'},
  {movement:'II · To the people of Arsinoe',title:'The harm I do to myself',
    reading:letter('II.6–7',12,13,'984–985',5,'Begin with the house full of wars. Stop after the second turn on loving oneself.'),
    pause:'One warning against loving oneself is followed almost at once by a promise to the person capable of doing it. Which self could I possibly love without loving you? Try the question again after the list of names.'},
  {movement:'II · To the people of Arsinoe',title:'The hands of the heart',
    reading:letter('II.8–9',14,15,'985–986',5,'From the plea to go on loving one another to the last line on loving one’s own soul.'),
    pause:'Look for the little word rest. Who can give it to whom? The letter is trying to achieve something by reaching people it calls members of one body. Can the head dispense with the feet?'},
  {movement:'II · To the people of Arsinoe',title:'A basin in the middle of an argument',
    reading:letter('II.10–11',16,17,'986–987',5,'From Et hic sermo to the warning about pride and the kingdom of God.'),
    pause:'A person who hardly prays might recognise what has gone wrong. How would a person who had persevered in prayer for years find out? Let the man with the towel stand in view when you reread the warning.'},
  {movement:'II · To the people of Arsinoe',title:'By name',
    reading:letter('II.12',18,18,'987–988',2,'Take the last paragraph, Vere, filioli mei, across the page to per nomen.'),
    pause:'He used to hope to see their faces. Does he still? The greeting is by name, yet there are no names on the page. What could the words mean to a person who remembered the sound of the writer’s voice?'},
  {movement:'III · What can I give back?',title:'In a dark house',
    reading:letter('III.1–2',19,20,'988–989',5,'Find Scitis gratiam Domini. Stop at the first account in this letter of being members of one another.'),
    pause:'First a house in darkness. Then the sun and moon and the whole company of stars put at the service of the people inside. How extraordinary a claim is being made here for the worth of bodies which perish?'},
  {movement:'III · What can I give back?',title:'A change of clothes',
    reading:letter('III.3–4',21,22,'989–990',6,'From Docet idcirco through the last sentence on the unreliability of bodily speech.'),
    pause:'One person dresses in weakness, the others in the outward signs of holiness. Why does the first change of clothes call the others into question? Listen for the point at which the writer includes himself.'},
  {movement:'III · What can I give back?',title:'Woken from sleep',
    reading:letter('III.5–6',23,24,'990–992',6,'From Gaudeo autem at the foot of col. 990 through the Amen.'),
    pause:'The writer of the letter steps forward. He wants to give something back to God. By the end he has transferred an instruction to console a people to everyone who carries the Spirit. Is that his answer?'},
  {movement:'IV · Who went first?',title:'Moses and the forerunner',
    reading:letter('IV.1–2',25,26,'992–993',4,'From Charissimis et honorabilibus to the raising of hearts from the earth.'),
    pause:'Try fitting this story of the Church to a calendar. When did its foundations go down? The writer dares to give Moses the title familiar to Christians from the story of John the Baptist.'},
  {movement:'IV · Who went first?',title:'First servants, then brothers',
    reading:letter('IV.3–4',27,28,'993–994',4,'From Obsecro ergo vos to the blessing from the God of peace.'),
    pause:'What else besides the word friends does the writer hear in Christ’s promise? Ask which change in a relationship makes it possible for people to address God with the word Abba, Father.'},
  {movement:'V · Prayers in company',title:'What the saints ask for',
    reading:letter('V.1–2',29,30,'994–995',5,'Begin with the greeting Antonius dilectissimis natis. End after the prayers about the wound and God’s answer.'),
    pause:'The saints have taken a prophet’s words into their mouths. They are at the end of their resources. What part in the fate of another person could anyone have after admitting so complete a failure?'},
  {movement:'V · Prayers in company',title:'A thin skin',
    reading:letter('V.3–4',31,32,'995–996',4,'From Attendite ergo to the list with one exception, just above Epistola VI.'),
    pause:'Read the catalogue of creatures slowly enough to be startled by the company in which the sun and moon appear. The only exception is a name with three parts. What does it mean to receive existence from another?'},
  {movement:'VI · A name given at dawn',title:'After wrestling all night',
    reading:letter('VI.1–2',33,34,'996–997',5,'From Debet rationabilis homo to the name above every name.'),
    pause:'During the struggle there seems to be no difficulty about Jacob’s name. Only when the night is over does he need a new one. Turn back to the claim that people’s names hardly matter. What work has the story done?'},
  {movement:'VI · A name given at dawn',title:'In a fair wind',
    reading:letter('VI.3–4',35,36,'997–998',4,'From Nunc ergo, charissimi to the greeting from least to greatest.'),
    pause:'A person at the helm can spend the whole voyage in a state of self-congratulation. What knowledge of oneself would still be trustworthy at the end of a crossing like that?'},
  {movement:'VII · A letter that breaks off',title:'The last sentence',
    reading:letter('VII',37,37,'998–1000',4,'Begin with Antonius at the foot of col. 998. End at the line on Arius above the second collection.'),
    pause:'Read the first greeting beside the last one. How can an affection the writer calls spiritual have anything to say to the body that began these letters?'}
]

const source=(title:string,by:string,edition:string,url:string,access:Access='Free',language='English')=>
  s(title,by,edition,url,access,language,'2026-12-27')
const bible=(title:string,chapter:string)=>source(title,'New American Bible, Revised Edition','United States Conference of Catholic Bishops. For comparison with the biblical language in the letters.','https://bible.usccb.org/bible/'+chapter)
const oca='Orthodox Church in America'
export default {
  guides:{'antony-letters':guide},
  sources:{
    anMigne:source('Seven Letters','Antony of Egypt, attributed','Epistolae VII. J.-P. Migne, Patrologia Graeca 40, Paris, 1858, cols. 977–1000. The heading names Valerius de Sarasio as translator. That attribution is disputed. Internet Archive, large PDF.','https://archive.org/download/patrologiae_cursus_completus_gr_vol_040/patrologiae_cursus_completus_gr_vol_040.pdf','Free','Latin'),
    anChitty:source('The Letters of Saint Antony the Great','Antony of Egypt','Translated with an introduction by Derwas Chitty. Foreword by Kallistos of Diokleia. SLG Press, Fairacres Publications 50. ISBN 9780728300521. Orthodox Bookstore listing.','https://www.orthodoxbookstore.org/collections/orthodox-theology/products/the-letters-of-saint-antony-the-great','Purchase'),
    anSLG:source('Fairacres Publications','SLG Press','The publisher’s list of printed and electronic editions. Look for FP050, translated by Derwas Chitty.','https://slgpress.co.uk/ebooks/','Purchase'),
    anRubenson:source('The Letters of St. Antony: Monasticism and the Making of a Saint','Samuel Rubenson','Revised study and translation. Minneapolis, Fortress Press, 1995, 260 pp. ISBN 0-8006-2910-8. Google Books lists A&C Black against the same ISBN. The imprint here follows the two contemporary reviews.','https://books.google.com/books/about/The_Letters_of_St_Antony.html?id=rxxgPixcz3MC','Borrow'),
    anForman:source('Review of The Letters of St. Antony','Mary Forman, OSB','Coptic Church Review 18.3, Fall 1997, pp. 85–86. PDF of the issue.','https://www.stantonious-stmina.org/wp-content/uploads/2017/04/1997-Fall.Vol18.3.pdf'),
    anFerguson:source('Review of The Letters of St. Antony','Thomas S. Ferguson','Theological Studies 58.1, 1997, p. 187. Under Shorter Notices, lower left then upper right. PDF.','https://theologicalstudies.net/wp-content/uploads/2022/11/58.1.reviews-notices.pdf'),
    anJerome:source('On Illustrious Men · 88, Antony the monk','Jerome','De viris illustribus. Tr. Ernest Cushing Richardson, Nicene and Post-Nicene Fathers, second series, III, 1892. Wikisource. The translator writes Arsenoites.','https://en.wikisource.org/wiki/Nicene_and_Post-Nicene_Fathers%3A_Series_II/Volume_III/Lives_of_Illustrious_Men/Jerome/Antonius_the_monk'),
    anPappas:source('Some Basic Resources for Studying St Antony the Great','Tikhon Pino','Pappas Patristic Institute, January 2022. See I and II, and IV on the rules which also bear his name.','https://www.pappaspatristicinstitute.com/post/some-basics-for-studying-st-antony-the-great'),
    anWalker:source('The Letters of St Antony of Egypt and Thomas Merton’s The Silent Life','Dominic Walker','The Merton Journal 5.1, Easter 1998, pp. 2–16. See pp. 3–4 on the people addressed, repetitions and the mention of Arius. PDF.','https://thomasmertonsociety.org/Journal/05/5-1Walker.pdf'),
    anOrder:source('The Letters of Antony','Luke Dysinger, OSB','Teaching page with selections in English and Latin. Under Letter 3 see Epistola Sexta. His 7 begins with the opening of III in Migne. Some transcription slips.','https://www.ldysinger.com/%40texts/0299_antony/02_ant_letters1.htm'),
    anToth:source('‘In volumine Longobardo’ · New Light on the Date and Origin of the Latin Translation of St Anthony’s Seven Letters','Péter Tóth','Studia Patristica LXIV, 2013, pp. 47–57. Oxford University Research Archive. PDF.','https://ora.ox.ac.uk/objects/uuid%3A310b0a3c-b5b2-4709-b2bf-8d0da0bc0425/files/sks65hd999'),
    anShaw:source('Textual Disorder in the Letters of St Antony: An Analysis and Partial Reconstruction · I','Richard Shaw','Downside Review 131.462, January 2013, pp. 1–14. DOI 10.1177/001258061313146202. The proposal is in the indexed abstract. Publisher verification screen here. Full article restricted.','https://journals.sagepub.com/doi/abs/10.1177/001258061313146202','Preview'),
    anVivian:source('The Life of Antony, The Coptic Life and The Greek Life','Athanasius of Alexandria','Tr. Tim Vivian and Apostolos N. Athanassakis with Rowan A. Greer. Cistercian Studies 202, 2003. 360 pp. ISBN 9780879079024. Liturgical Press.','https://litpress.org/Products/CS202/The-Life-of-Antony-The-Coptic-Life-and-The-Greek-Life','Purchase'),
    anEgypt:source('Desert Ascetics of Egypt','Darlene L. Brooks Hedstrom','Past Imperfect series, Arc Humanities Press, 2023. 140 pp. Paperback ISBN 9781641891677.','https://www.arc-humanities.org/9781641891677/desert-ascetics-of-egypt/','Purchase'),
    anFirst:source('Who Was the First Desert Ascetic?','Darlene L. Brooks Hedstrom','Desert Ascetics of Egypt, chapter 3 in the Cambridge Core edition, pp. 43–60. Arc Humanities Press, 2023. The online summary includes the start of the section on the letters.','https://www.cambridge.org/core/books/abs/desert-ascetics-of-egypt/who-was-the-first-desert-ascetic/7947C1815CF141FCB1D8270AE222D956','Preview'),
    anArius:source('Arianism',oca,'The Orthodox Faith, III, Church History, Fourth Century. The teaching attributed to Arius in Alexandria.','https://www.oca.org/orthodoxy/the-orthodox-faith/church-history/fourth-century/arianism'),
    anCouncil:source('The First Ecumenical Council',oca,'The Orthodox Faith, III, Church History, Fourth Century. On what the bishops meant by calling the Son begotten.','https://www.oca.org/orthodoxy/the-orthodox-faith/church-history/fourth-century/the-first-ecumenical-council'),
    anJames:bible('James 3','james/3'),
    anSleep:bible('Psalm 132','psalms/132'),
    anMeal:bible('1 Corinthians 10','1corinthians/10'),
    anPsalm:bible('Psalm 141','psalms/141'),
    anCor12:bible('1 Corinthians 12','1corinthians/12'),
    anCor15:bible('1 Corinthians 15','1corinthians/15'),
    anGenesis:bible('Genesis 32','genesis/32'),
    anJohn13:bible('John 13','john/13'),
    anJohn15:bible('John 15','john/15'),
    anElijah:bible('1 Kings 18','1kings/18'),
    anPhil:bible('Philippians 2','philippians/2'),
    anRom:bible('Romans 8','romans/8'),
    anEzek:bible('Ezekiel 12','ezekiel/12'),
    anHeb11:bible('Hebrews 11','hebrews/11'),
    anIsaiah:bible('Isaiah 40','isaiah/40'),
    anGal:bible('Galatians 3','galatians/3'),
    anWis:bible('Wisdom 1','wisdom/1'),
    anMatt:bible('Matthew 6','matthew/6'),
    anTim:bible('2 Timothy 3','2timothy/3'),
    anJer51:bible('Jeremiah 51','jeremiah/51'),
    anJoel:bible('Joel 2','joel/2'),
    anJer8:bible('Jeremiah 8','jeremiah/8'),
    anIsa53:bible('Isaiah 53','isaiah/53')
  },
  books:{
    'antony-letters':{title:'Seven Letters',by:'Antony of Egypt, attributed',genre:'Own words',scope:'All seven in the Latin collection · English and Latin',art:'wilderness',
      note:'A man writes to tell his friends he used to want to see them face to face. He still longs for the sight of their faces. What has changed? Take the last lines of II with you into the other letters. Whole paragraphs will sound familiar by the end. Look for what changes between one telling and the next.',
      borrow:'For a copy to carry about, try Chitty. For close study choose Rubenson’s revised volume of 1995. Our English is a working translation of one Latin version. At a difficult sentence you can open the Latin and compare the photograph. Letter numbers travel badly between editions. Use a greeting or a Bible passage to find your place.',
      editions:[
        ['anMigne','The text behind this guide, after the twenty sermons. Use the column numbers, two on each page. The letter which begins with the poverty of Christ comes third. The seventh breaks off after the name of Arius. A different collection follows.','page=496'],
        ['anChitty','A small English edition of the seven. Search by the translator’s name and the Fairacres number if the bookshop is out of stock. The two modern translations have their own numbering and wording.'],
        ['anSLG','For an electronic copy of Chitty or another way to look for the paperback. See the line marked FP050.',webText('FP050')],
        ['anRubenson','The volume I would borrow to set beside Athanasius. A translation taking account of several languages, notes on variants and a historical argument about Antony as a teacher. The earlier Lund study of 1990 lacks this translation of the seven.']
      ]},
    'desert-ascetics':{title:'Desert Ascetics of Egypt',by:'Darlene L. Brooks Hedstrom',genre:'Commentary',scope:'A short history · texts, archaeology and places',
      note:'Who made Antony the first monk, when there were people living in solitude before him? An archaeologist reads accounts of famous ascetics alongside what has survived of the places where people went to live. Begin with the three ways of meeting one person in the free extract.',
      editions:[
        ['anFirst','Open the Summary and read down to the reference to Jerome. This is the start of a chapter. The rest requires access.'],
        ['anEgypt','The whole book. The chapter headings on the publisher’s sales page differ from those of the published text at Cambridge Core. Use the title Who Was the First Desert Ascetic? to locate this reading.']
      ]}
  },
  extras:{
    'antony-hands':{person:'antony',title:'The lifting of my hands',reading:letter('I.6',5,5,'980–981',3,'Begin at Deinde iterum manuum in the right column. Turn the page. Stop at resurrectione justorum.'),
      note:'Read the final sentence again with the first one still in mind. Which of those familiar movements of a hand could a person one day recognise in a risen body? The letter ventures a thought about the present as well as the future.'},
    'antony-thief':{person:'antony',title:'Inside our own house',reading:letter('II.5',11,11,'983–984',4,'Start at Scire autem vos volo and read to the line about knowing God at the top of the next column.'),
      note:'The neighbours against whom I prepare a defence may be entirely absent. At what point would their account of events be hardest for me to hear?'},
    'antony-heirs':{person:'antony',title:'The head and the feet',reading:letter('II.9',15,15,'986',2,'Scire quoque vos volo through diliget animam propriam.'),
      note:'In the letter, forgetting where one comes from and what one is made for is an injury one member cannot heal alone. What would it mean for a foot to discover that the head needed it?'},
    'antony-names':{person:'antony',title:'By the time morning comes',reading:letter('VI.1',33,33,'996–997',3,'From Debet rationabilis homo through the warning about wars and judgements.'),
      note:'Try reading the greeting to the people of Arsinoe in the light of this encounter. When he calls them children of Israel, how much fighting does the writer suppose they have already done?'},
    'antony-wind':{person:'antony',title:'Every helmsman',reading:letter('VI.4',36,36,'998',2,'Vere, charissimi through the greeting before Epistola VII.'),
      note:'A sailor gives himself the credit for weather he did nothing to secure. Try the image against the question that keeps coming back in the letters. How can I learn to know myself?'},
    'antony-first':{person:'antony',title:'Who was first?',reading:{source:'anFirst',minutes:2,span:'Desert Ascetics of Egypt · chapter 3, opening',cue:'Under Summary, read from Antony of Egypt through the sentence on Jerome in 392. Stop at Information.',anchor:webText('Antony of Egypt')},
      note:'Look at the number of appearances Antony makes as a supporting character in another monk’s story. Whose memory stands to gain by putting him there?'}
  }
} satisfies Batch

export const letterIntroductions:[number,string][]=[
  [0,'A Latin translation of seven letters under Antony’s name survives among his writings. The English here is a working translation of that witness. The third way of hearing a call is a hard one. These pages give no one the right to tell another person why they suffer.'],
  [1,'A community under discipline is being addressed. Read the language of an athletic contest in its place. Leave the fasting and long vigils on the page. Take questions about your own rule to your priest, with due regard for health and duties at home.'],
  [3,'A frank account of arousal, food and spiritual conflict. The writer wants to tell an involuntary movement apart from consent. His account of the blood belongs to the history of the subject. No bodily sensation warrants a judgement about a person’s spiritual state.'],
  [5,'The letter goes from the hands to eating and sexual desire before it reaches the feet. There is severity here. The hope is for a whole person raised to life. No one should harm the body or restrict food or rest on the strength of these words.'],
  [9,'Here and further on, the writer borrows an urgent prayer from a psalm. Leave the long vigils to the history of the community. Keep the sleep you need.'],
  [11,'In the sentences before this the writer names the devil and his angels. Watch where he sees their work. Don’t use his language to diagnose a thought, an illness or distress. Seek the care you need.'],
  [12,'The image of a house under attack grows fiercer here. No one owes a public disclosure of private struggles. A quiet conversation with a trusted priest may help.'],
  [14,'Elijah’s altar furnishes the image here. What goes into the fire, the writer explains, is what we intend to do.'],
  [16,'The urgency of intercession is expressed in the language of the psalms. Keep your rest. Notice which refusal to speak, towards the close, betrays the proud person.'],
  [20,'The words about tearing the heart are an image of repentance. Watch for the change of pronoun in the sentence about the Jews and the one that follows.'],
  [29,'Read the call to keep vigil as an appeal for the others in the community. Try naming one of them in the course of an ordinary day. Let the night be for sleep.'],
  [31,'To tear the heart is an image of grief, a change that cannot be put on like clothes. No bodily injury is intended.'],
  [37,'The text ends abruptly in the middle of a dispute about Christ. The Latin is very hard to construe. It would be unsafe to rest an argument on its last words.']
]

export const letterNotes:Record<number,[string,string,Citation[]?]>={
  0:['Which Antony are we hearing?','Jerome already knew letters in Coptic translated into Greek. We read an English rendering of a Latin translation. Greek and Latin stand between this English and the voice that began the correspondence. Pino accepts the seven and describes what survives in each language. Migne’s heading credits the Latin to Valerius de Sarasio. From the traces of an older manuscript and from the Bible used by the translator, Tóth argues for a date between the fifth and seventh centuries. Even the difficult sentences are evidence.',[
    ['anJerome','Jerome · 88'],['anPappas','Pino · II'],['anToth','Tóth · pp. 47–48','page=5'],['anToth','Conclusion · p. 57','page=15']]],
  1:['What a limit might be for','Two things come from the Spirit in the space of a few lines. A force that can carry a person with it and a measure set to what the person will undertake. For another way of thinking about a measure, see [fasting](#/practices/fasting) and the Orthodox hymn which asks what we have been doing with our tongues.',[['prLent','Monday Vespers, first week of Lent']]],
  2:['One runner, two verbs','Look at the two uses of Paul in this paragraph and the [next one](#/read/antony-letters-3). The Latin has Obculco and then Castigo. The difference between treading down and disciplining matters. Go back a few lines in Paul. What has he seen an athlete do for a prize that will perish?',[
    ['abraamRace','1 Corinthians 9.24–27','54009027'+webText('I drive my body and train it')]]],
  3:['What can be refused?','At the end of the paragraph we might imagine an exhausted person condemned for feeling tired. Follow the movement more slowly. Someone who is weary begins to ask a question. The writer makes that a place from which to turn back. See also [thoughts and consent](#/practices/thoughts).'],
  4:['The least part of the body','In James a horse can be steered by a bit and a great ship by a small rudder. This writer begins at the other end. Follow him from the eye to the ear to the tongue. Which of the three has the most opportunities to do harm?',[
    ['anJames','James 3.5–6','67003005'+webText('In the same way the tongue')]]],
  5:['A present tense for the resurrection','The psalm moves on from the offering at evening to the mouth and the heart. The letter moves from prayer to acts of mercy and then to the most intimate movements of the body. Read the final sentence beside Paul’s contrast between what goes into the earth and what comes up. The writer dares to say that something of the second can already be received by the first. One small trap in the notes to col. 980. The line on eating and drinking is 1 Corinthians 10.31. The print gives 10.13.',[
    ['anPsalm','Psalm 141.2–4','23141002'+webText('Let my prayer be incense')],['anCor15','1 Corinthians 15.42–49','54015042'+webText('So also is the resurrection')],['anMeal','1 Corinthians 10.31','54010031'+webText('So whether you eat or drink')]]],
  6:['A pair of surprises','Which of us would have put pride among the ailments of the body and boasting among those of the soul? The line ought to check an easy identification of flesh with appetite. And the feeling the letter ends with belongs to the Creator.'],
  7:['A place, a language, a date','The heading supplies a place. The greeting adds the district round it and extends the address once more to those with them. Compare the little notice in Jerome, written in 392. The name he gives is evidence of a letter in circulation by then. It cannot tell us how close this sentence is to what the people of Arsinoe first heard.',[
    ['anJerome','On Illustrious Men · 88'],['anFirst','Brooks Hedstrom · Antony the Letter Writer',webText('Antony the Letter Writer')]]],
  8:['Whose wound?','The pronouns are worth the trouble here. The wound is ours. The bruise by which the sick are healed is the physician’s. Before the letter says this about Jesus, a whole company of people have addressed a prayer to the Father. They will do it again in [the fifth letter](#/read/antony-letters-17).',[
    ['anIsa53','Isaiah 53.5','29053005'+webText('But he was pierced')]]],
  9:['A place to rest','The speaker in the psalm is looking for somewhere for God to live. Here the visitors are already on the road. Read again the request for rest and this time begin with the word until.',[
    ['anSleep','Psalm 132.3–5','23132003'+webText('I will not enter the house')]]],
  10:['The sentence trails off','The dots are in the printing, col. 983. The writer has already named the devil and his angels. They seem to be the subject of the first sentences of the next paragraph.'],
  11:['A thief at home','What looks like unusual clarity about our neighbour can be a form of blindness. Notice what the writer asks for first. The eyes of the heart need to be opened. At [the end of this letter](#/read/antony-letters-11) he makes the petition again, this time so that the people he addresses can see how much he loves them.'],
  12:['Close at hand','The Latin words de proximo might mean from one’s neighbour or from close by. Both possibilities are alive in the next few sentences. Compare [the question about the head and the feet](#/read/antony-heirs). A neighbour is somebody to whom I already belong.'],
  13:['Loving oneself twice','First we are forbidden to be lovers of ourselves. A few sentences later loving oneself sounds like the most demanding thing in the world. The argument depends on what there is to discover when we come to know ourselves. In his study of the letters Rubenson sees a debt to the theology of Origen of Alexandria. Mary Forman explains the case for a learned Antony. Thomas Ferguson asks how far a handful of passages can take us towards reconstructing his education.',[
    ['anForman','Forman · pp. 85–86','page=22'],['anFerguson','Ferguson · p. 187','page=40']]],
  14:['A footprint on the sea','Elijah sends a servant to watch for rain. In the Bible linked here the little cloud in the distance is the size of a hand. The Latin of the letter has vestigium hominis. A human footprint. Read back past it to the altar. The letter has hands of its own. What has it already made those hands do before the rain begins?',[
    ['anElijah','1 Kings 18.38–44','11018038'+webText('fire came down')]]],
  15:['What the head cannot say','Paul asks the Corinthians to look at the parts of the body they would least like to be without. The Latin here has an unexpected double description of Christ, head of all creation and body of the Church. It would be easy in English to make him the head of the Church and forget what is on the page.',[
    ['anCor12','1 Corinthians 12.21–27','54012021'+webText('The eye cannot say')]]],
  16:['If the saints are at rest','Can the saints be at rest while we are in trouble? The question belongs to the way the writer imagines [intercession](#/practices/intercession). They have a stake in the outcome. Try reading the words about death in the light of the last line, about the angel who stands guard.'],
  17:['Who has to bend down?','The Latin is difficult at the end. I understand pride to be the thing to be pierced. It is a violent image. The action commended is perfectly visible and gentle. Jesus gets up in the middle of supper and ties a towel round his waist.',[
    ['anJohn13','John 13.4–14','51013004'+webText('he rose from supper')]]],
  18:['The ears of the soul','Look at the crossing of the senses in the first sentence. The eyes are to know love. The ears are to see confusion. The hope with which the letter leaves us is very specific. Whose face is it that death will give back?'],
  19:['How to find this letter elsewhere','Look for the sentence about Christ becoming poor. It opens the seventh letter in the order used on Luke Dysinger’s teaching page. In Paul it comes in the course of a very practical appeal for a collection. Try reading down to the words about equality before coming back to this letter.',[
    ['anOrder','Dysinger · 7','LETTER_7'],['abraamLetter','2 Corinthians 8.9–15','55008009'+webText('For you know the gracious act')]]],
  20:['Whose sins?','The Latin names the Jews as people who have suffered a wound. It calls them God’s own members. Look for the word that goes with sins. Our. A reader wanting to turn the Passion into a charge against the Jewish people would have to evade that pronoun. For the Catholic Church’s express rejection of collective blame see the declaration below.',[
    ['steinCouncil','Nostra aetate · 4']]],
  21:['The slave who sets free','The writer has just called Jesus the Son of God. When he looks for a word for what we made ourselves and for what Jesus freely became, he finds the same one. There is a longer version of the argument in [the letter about Jacob](#/read/antony-letters-19).'],
  22:['How the writer quotes','The letter begins the paragraph with Paul. Further down it puts together words from different parts of the New Testament in a single address by Jesus. The line comparing troubles with glory is very close to Romans. Quotation marks in this English indicate where the voice changes in the letter. They cannot tell you that the whole speech is in a Gospel.',[
    ['anTim','2 Timothy 3.5','63003005'+webText('pretense of religion')],['anRom','Romans 8.18','53008018'+webText('I consider that the sufferings')]]],
  23:['Who took up the pen?','Here the person speaking of all humanity stops to tell us something about himself. The Latin descripsi gives us a writer. Whether he used his own hand or a secretary is another question. Read the passage aloud. Where do you hear him lose his place in the story of his own misfortunes and begin to count his gifts?'],
  24:['Two changes of clothing','In the [previous sitting](#/read/antony-letters-13) people were wearing the outward signs of the saints. Now the person who comes out of the water has put on Christ. And the one who receives the Spirit of consolation finds an instruction waiting. Notice who in Jerusalem is to be comforted.',[
    ['anGal','Galatians 3.27–29','56003027'+webText('For all of you who were baptized')],['anIsaiah','Isaiah 40.1–2','29040002'+webText('Speak to the heart of Jerusalem')]]],
  25:['Who has had to wait?','A long procession of the faithful walks through Hebrews 11. The words at the very end are about us. Try reading them after all those names. The letter attributes the passage to Paul, as many Christian readers did. Hebrews itself gives us no author’s name.',[
    ['anHeb11','Hebrews 11.39–40','66011039'+webText('Yet all these')],['hebHead','An introduction to Hebrews']]],
  26:['Before the forerunner','Catholic here describes the whole Church. It would be an anachronism to ask which Christians in a present-day directory the writer means. His more immediate problem is the place of those who lived before the birth of Christ. Look at what he has to do to the title of John the Baptist to make room for Moses.'],
  27:['One time, two feelings','The change the writer speaks of as if it lay in the future has already taken place for him. Read in the present tense the short account of his joy. How quickly the grief of another person finds him.'],
  28:['More than friends','Read the two versions of Jesus’ promise in IV.3 and IV.4. The friends of John’s Gospel have twice become brothers. The difference matters as soon as the letter moves from the words of Jesus to what those he has befriended can now say to his Father. Compare the heirs here with [the ones in the last letter](#/read/antony-letters-21).',[
    ['anJohn15','John 15.15','51015015'+webText('I no longer call you slaves')],['anRom','Romans 8.15–17','53008015'+webText('For you did not receive')]]],
  29:['A prayer answered in both directions','The letter begins by asking heaven to come to our help. By the end of the paragraph the company of saints in heaven are the ones receiving encouragement. Is there an act of kindness so inconspicuous that no one could be gladdened by it?'],
  30:['Two sick women and a bundle','First the daughter of the prophet’s people, then Babylon. The prayers for the two lie far apart in Jeremiah. In this letter they belong to one petition. At the end compare facio tibi here with facito tibi in [VI.2](#/read/antony-letters-19). One letter changes a statement into a command. The command, to pack for exile, is closer to Ezekiel.',[
    ['anJer8','Jeremiah 8.22','30008022'+webText('Is there no balm')],['anJer51','Jeremiah 51.9','30051009'+webText('We have tried to heal Babylon')],['anEzek','Ezekiel 12.3','33012003'+webText('pack a bag for exile')]]],
  31:['What has to give way?','Earlier the writer contrasted the tearing of the heart with the tearing of garments. Listen to the prophet Joel complete that thought. How much of the appeal rests on a word about the character of God?',[
    ['anJoel','Joel 2.12–13','37002012'+webText('return to me with your whole heart')]]],
  32:['A startling list','Take one name from the beginning and one from the end. What does a cherub share with an evil spirit? Each has received being. In this list the devil can have no claim to be a rival creator. The one name exempted from the list of creatures belongs to Father, Son and Holy Spirit. Keep it by you when you meet Arius.'],
  33:['He saw God face to face','In the biblical story there are two acts of naming. The stranger names Jacob. Then Jacob names the place. Which name has to do with seeing God? The writer of this letter reads the two together. “The mind seeing God” is his spiritual reading of Israel. The wrestling begins at verse 25 in the Bible linked here, 24 in some others. This letter is third on Dysinger’s page.',[
    ['anGenesis','Genesis 32.25–31','01032025'+webText('Jacob was left there alone')],['anOrder','Dysinger · 3','LETTER_3']]],
  34:['How could equality be robbery?','The Latin has rapinam. A robber takes what belongs to another. On this reading the Son already has what he would be accused of seizing. A different emphasis is possible. What if someone who is equal to God chooses to let go of the advantages of that equality? Follow the downward movement of the sentence in Philippians to the point at which the acting subject changes.',[
    ['anPhil','Philippians 2.5–11','58002005'+webText('Have among yourselves')]]],
  35:['How many times?','You may by now be able to finish a sentence about a wound or a journey from the ends of the earth before you have read to the end of it. Try it. Which words in this particular telling would you have left out?'],
  36:['A verse outside the chapter','At the foot of col. 998 the reference for tomorrow looks like Matthew 6.39. The chapter ends at verse 34, precisely the place we are looking for. Here the writer leaps from treasure on earth to anxiety about tomorrow. Read the verses in between. Which things is a person who has no treasure likely to be worried about?',[
    ['anMatt','Matthew 6.19–34','48006019'+webText('Do not store up for yourselves')]]],
  37:['Where the Latin leaves us','First compare the fellow heirs here with [those in IV.4](#/read/antony-letters-16) and the warning about virtue with Wisdom. At the very end the question is whether the Son of God ever began to be. Arius taught that the Son was a creature. The bishops at Nicaea in 325 confessed him as begotten, of one substance with the Father. The English gives what it can of a broken argument. Read [the bishop of Alexandria’s account](#/read/life-of-antony-17) beside it. Walker finds the mention of Arius in IV in another ordering. Shaw proposes joining a passage on Arius to one on baptism. We have left the ending as it stands.',[
    ['anWis','Wisdom 1.4–5','27001004'+webText('Because into a soul')],['anArius','Arius at Alexandria'],['anCouncil','Nicaea · 325'],['anWalker','Walker · p. 3','page=1'],['anShaw','Shaw · abstract']]]
}
