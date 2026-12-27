import {s,webText,type Batch} from './batch.ts'
import type {Access,GuidePart,Reading,Special} from './model.ts'

const author='Anonymous Greek Life'
const guide='alexandrian'
const testimony='Saints in Disguise'
const scholar='Julie Van Pelt'
const editor='Symeon Metaphrastes · attributed'
const series='Patrologia Graeca 115, Paris, Garnier, 1899'
const heading='The Life of Theodora of Alexandria'
const source=(title:string,by:string,edition:string,url:string,access:Access='Free',language='English')=>
  s(title,by,edition,url,access,language,'2026-12-27')
const bible=(title:string,path:string)=>source(title,'New American Bible, Revised Edition','United States Conference of Catholic Bishops.','https://bible.usccb.org/bible/'+path)
const greek='Greek'
const bilingual='English and Greek'

const evidence={
  taGn:source('Grec 1454', 'Bibliothèque nationale de France','Department of Manuscripts. Tenth century, parchment, 180 leaves. The contents place the beginning of her Life at leaf 36. The catalogue needs JavaScript and the linked facsimile may decline a visit.','https://archivesetmanuscrits.bnf.fr/ark:/12148/cc21554b','Free','French and Latin'),
  taGh:source('Βίος καὶ πολιτεία τῆς ὁσίας Θεοδώρας',author,'Greek of Paris, grec 1454, printed as the first text in K. Wessely, Die Vita S. Theodorae, Vienna, 1889. Read here through Julie Van Pelt, Saints in Disguise, Ghent, 2019, appendix, pp. 414–438. She provides section numbers, new punctuation and variants. Add 18 to the printed page in the PDF.','https://backoffice.biblio.ugent.be/download/8618440/8618441','Free',bilingual),
  taInterpretation:source(testimony+' · A Literary Analysis of Performance in Byzantine Hagiography',scholar,'Ghent University, 2019. Thesis, open PDF. See the treatment of Theodora on pp. 97–98 and 103–104 and the Greek in the appendix.','https://backoffice.biblio.ugent.be/download/8618440/8618441'),
  taGhRec:source(testimony+' · A Literary Analysis of Performance in Byzantine Hagiography',scholar,'Ghent University, 2019. Doctoral thesis. Open the full text from the university record, or use the page links here. The appendix explains what varies across 33 witnesses and what has been recorded.','https://biblio.ugent.be/publication/8618440'),
  taScholar:source(testimony+' · Performance, Illusion and Truth in Early Byzantine Hagiography',scholar,'Studies on Early Christian Apocrypha 22, Peeters, Leuven, 2025. Ghent University publication record and abstract.','https://biblio.ugent.be/publication/01GY7FCK1TKF453EZ4FG6T3EEA','Borrow'),
  taPub:source(testimony+' · Performance, Illusion and Truth in Early Byzantine Hagiography',scholar,'Peeters, 2025. Paperback ISBN 9789042953185. ISD distribution record. The electronic edition has a different ISBN.','https://isdistribution.com/work/saints-in-disguise/','Purchase'),
  ta115A:source('Βίος καὶ πολιτεία τῆς ὁσίας μητρὸς ἡμῶν Θεοδώρας τῆς ἐν Ἀλεξανδρείᾳ',editor,series+'. Cols. 665–690. Greek from Paris manuscript 1526 according to the heading, with Latin from Surius. Internet Archive, volume PDF of 709 pages. The scan repeats cols. 671–674. If the PDF fails to load try again or use the Vatican manuscript.','https://archive.org/download/patrologia-volumes/115.pdf','Free','Greek and Latin'),
  taMs:source('Pal. gr. 1 · Menologium metaphrasticum mensis Septembris','Lars Martin Hoffmann','Heidelberg University Library, 2021. Part II dated about 1054/55 to 1070, Constantinople. Item 11 identifies a copy on leaves 87r–101r of the Life printed in PG 115.','https://digi.ub.uni-heidelberg.de/de/bpd/beschreibungen/bav_pal_gr_1.html','Free','German and Greek'),
  taVatStart:source('Pal. gr. 1 · Theodora, leaf 87r',editor,'Vatican Library. The second column, under the red heading for the eleventh day. Viewer image 185.','https://digi.vatlib.it/view/MSS_Pal.gr.1/0185','Free',greek),
  taVatEnd:source('Pal. gr. 1 · Theodora, leaf 101r',editor,'Vatican Library. End of the Life in the two columns of image 213. Compare the left column with Paul’s words in print.','https://digi.vatlib.it/view/MSS_Pal.gr.1/0213','Free',greek),
  taVatP:source('Menologion of Basil II · Vat. gr. 1613','Byzantine calendar for the commemoration of saints','Vatican Library, p. 29, image 51. The notice of Theodora takes up the space above her portrait. The second line in red identifies the city.','https://digi.vatlib.it/view/MSS_Vat.gr.1613/0051','Free',greek),
  taWie:source('Literarische Fragmente der Papyri aus El-Faijûm','K. Wessely','Wiener Studien 11, 1889, pp. 175–191. See pp. 189–191, in particular the lines on p. 190. University of Toronto scan, Internet Archive.','https://archive.org/download/wienerstudien1112wienuoft/wienerstudien1112wienuoft.pdf','Free','German and Greek'),
  taPapy:source('P. Louvre Hag. 3 · AF 13525','Musée du Louvre','Papyrus, Fayoum. The museum dates it to the seventh century. There is a second record under AF 13526.','https://collections.louvre.fr/en/ark%3A/53355/cl010497166','Free','French and Greek'),
  taP3:source('P. Louvre Hag. 3 · AF 13526','Musée du Louvre','Fragments of a Life in Greek, seventh century, Fayoum. The inventory includes E 7403. Bibliography and link to the other record.','https://collections.louvre.fr/en/ark%3A/53355/cl010497167','Free','French and Greek'),
  taCap:source('Codex hagiographiques du Louvre sur papyrus','Laurent Capron','Papyrologica parisina 2, Paris, 2013. ISBN 9782840508946. Sorbonne Université Presses. See Codex 2, no. 3 in the contents. The Louvre cites pp. 142–149 and plates XXIII–XXVI.','https://sup.sorbonne-universite.fr/catalogue/mondes-anciens-et-medievaux/papyrologica-parisina/codex-hagiographiques-du-louvre','Purchase','French and Greek'),
  taOct:source('Oktokaidekaton','Jean Gascou','The Coptic Encyclopedia, VI, 1826b–1827b. Macmillan, 1991, digitised by Claremont Graduate University. Open Transcript for the location, the limits of our knowledge and the way the Life imagines this place.','https://ccdl.claremont.edu/digital/collection/cce/id/1477/'),
  taCyp:source('Μνήμη της Οσίας Μητρός ημών Θεοδώρας της εν Αλεξανδρεία','Nikodemos the Hagiorite','Synaxaristes, volume I, Domos, 2005. Metropolis of Morphou, Church of Cyprus, for 11 September. The account has two years in the monastery before the accusation.','https://immorfou.org.cy/%CE%BC%CE%BD%CE%AE%CE%BC%CE%B7-%CF%84%CE%B7%CF%82-o%CF%83%CE%AF%CE%B1%CF%82-m%CE%B7%CF%84%CF%81%CF%8C%CF%82-%CE%B7%CE%BC%CF%8E%CE%BD-%CE%B8%CE%B5%CE%BF%CE%B4%CF%8E%CF%81%CE%B1%CF%82-%CF%84%CE%B7%CF%82/?amp=1','Free',greek),
  taActs:source('De S. Theodora Alexandrina in Ægypto','J. S. · Bollandists','Acta Sanctorum, 11 September, section on Theodora. The editor compares the accounts, challenges their historical value and weighs the attribution of the Sayings in no. 12. Ökumenisches Heiligenlexikon.','https://www.heiligenlexikon.de/ActaSanctorum/11.September.html','Free','Latin'),
  taGe:source(heading+' (BHG 1727–1730) · In Greek and Georgian Sources','Tinatin Jikurashvili, Sophio Guliashvili and Nana Mrevlishvili','The European Journal of Literature and Linguistics 1–2 (2026), pp. 35–37. Useful for the Georgian evidence on p. 36. Compare the dating there of the Greek rewriting with the Heidelberg description of Pal. gr. 1.','https://ppublishing.org/media/uploads/journals/article/Lit_1-2_p35-37.pdf'),
  taAlb:source('Πολλαί εἰσι τῆς σωτηρίας ὁδοί · The Holy Woman Monk in the Menologion of Basil II','Jenny P. Albani','Author’s listing on Academia.edu. The indexed discussion of Theodora, by note 20, attributes the painting on p. 29 to Menas. The site may require verification. Use the Vatican link to see the leaf.','https://www.academia.edu/127267550/Jenny_P_Albani_%CE%A0%CE%BF%CE%BB%CE%BB%CE%B1%CE%AF_%CE%B5%E1%BC%B0%CF%83%CE%B9_%CF%84%E1%BF%86%CF%82_%CF%83%CF%89%CF%84%CE%B7%CF%81%CE%AF%CE%B1%CF%82_%E1%BD%81%CE%B4%CE%BF%CE%AF_The_Holy_Woman_Monk_in_the_Menologion_of_Basil_II_121_151','Uncertain'),
  taPs145:bible('Psalm 145','psalms/145'),taJohn:bible('John 19','john/19'),taImage:bible('Genesis 1','genesis/1'),
  taMatt:bible('Matthew 4','matthew/4'),taIsa:bible('Isaiah 6','isaiah/6'),taPay:bible('1 Corinthians 3','1corinthians/3'),
  taNight:bible('Psalm 139','psalms/139'),taFather:bible('Psalm 68','psalms/68')
}

const first='I · From a house in Alexandria'
const lake='II · Beyond the gate'
const school='III · A place in the house'
// First page of each section in the Ghent appendix, followed by one past the last.
const pages=[414,415,416,418,419,421,423,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439]
function life(a:number,b:number,minutes:number,cue:string,lead:string):Reading{
  const page=pages[a-1],end=pages[b]-1
  const span=(a===b?'§'+a:'§§'+a+'–'+b)+' · '+(page===end?'p. '+page:'pp. '+page+'–'+end)
  return {source:'taGh',work:guide,span,minutes,cue,lead,local:[guide,a-1,b-1],anchor:'page='+(page+18)}
}
const outside='alexandrian-10'
const garden='alexandrian-2'
const lifeGuide:GuidePart[]=[
  {movement:first,title:'When no one else can see',
    reading:life(1,2,4,'Begin with the emperor’s name and follow Theodora to the women’s monastery and back to her own house.',
      'An anonymous storyteller addresses a group of brothers. This is the earlier of two tellings on this shelf. It begins with prolonged sexual pressure, adultery and a woman striking herself in distress. Her despair is no guide to God’s judgement of her.'),
    pause:'Read the husband’s questions aloud. He has not been told what we know. What is he the first to notice?',skip:[garden,'Join Theodora at the door of the monastery']},
  {movement:first,title:'What to ask at the door',
    reading:life(3,4,4,'Read from the change of clothes to the one sentence about eight years. Watch how the porter passes on a message.',
      'Theodora has left her husband. The changes from “she” to “he” and back belong to the Greek. No one seeking a home should have to pass a test like this. The hard conditions of this story are not directions for prayer.'),
    pause:'Where have you heard a request to wash feet before? Which of the day’s tasks would be familiar to someone running a household?'},
  {movement:first,title:'The greeting on the road',
    reading:life(5,5,2,'Begin with the shortage of oil and stay until the angel explains what happened the day before.',
      'Theodora has left a husband in Alexandria and is living as a monk. An errand takes her towards home. The Greek introduces a reply that never comes. We leave a gap for it.'),
    pause:'Try this short scene a second time, putting yourself beside the camels at the moment when they pass him.'},
  {movement:first,title:'Cloth under the tunic',
    reading:life(6,6,2,'Begin at the return to the monastery and stop with the prayer of the woman given a new tunic.',
      'Extreme fasting and bodily penance. In this account an elder encourages the very thing he might be expected to restrain. Do not try these measures. For questions of fasting turn to your own Church, with due regard for health and care.'),
    pause:'Who makes the two requests, who has to speak and who gives the order? Compare the words she uses here with what she said after the first day.',skip:['alexandrian-5','Leave the penance and go to the lake']},
  {movement:lake,title:'At the crossing',
    reading:life(7,7,2,'From the guarded harbour to the news that reaches the monks. This part of the story survives on papyrus.',
      'In this wonder the abba sends a monk into danger. Pay attention to what the soldiers have been told to do. Their duty would be the same however holy the traveller.'),
    pause:'What has the creature that prevented everyone from drawing water just done for Theodora?'},
  {movement:lake,title:'Into whose hands?',
    reading:life(8,9,4,'From the brothers’ disbelief to Theodora’s return to work. Keep an eye on the oil.',
      'A violent account of envy, an animal attack and a healing. The last words spoken against Theodora are abusive. A crucial question about responsibility goes unanswered.'),
    pause:'At the first gate a group of men waited to see if the beasts would attack the stranger. What use have some of them made of the result?',skip:['alexandrian-8','Go to the shepherds and the child']},
  {movement:lake,title:'The errand for wheat',
    reading:life(10,11,3,'Read from the second shortage through the night in the stable to the arrival of a baby.',
      'The account includes an allegation of sexual assault. Enaton and Oktokaidekaton are the communities by the ninth and the eighteenth milestones. Watch the changes as a story passes between the two houses.'),
    pause:'Compare the last place the porter was set down with the place where the child is left. In each case, what do those present do?',skip:['alexandrian-8','Continue with the care of the baby outside the monastery']},
  {movement:lake,title:'The child outside',
    reading:life(12,13,3,'Begin with the shepherds. Read on through a temptation to the description of the woman the brothers see every day.',
      'Turned out of her community with the infant she has been accused of fathering, Theodora needs help. A figure appears in the form of her husband. The privations that follow would be dangerous to imitate.'),
    pause:'On the road she recognised a husband who did not recognise her. What does the second encounter do to the memory of the first?'},
  {movement:lake,title:'What the shepherds bring back',
    reading:life(14,15,4,'Begin with the prayers of the brothers. Read to the last words of the devil. Listen for the prayer that follows the appearance of the gold.',
      'A series of apparitions includes a terrible beating and the sight of a woman left for dead. Prayer is given us here as a way to call for help. The woman’s own explanation for her suffering cannot be used to blame a person for an assault.'),
    pause:'The shepherds make two reports. How far does their account take us towards knowing what actually happened in this place?',skip:[outside,'Begin again with the request for her return']},
  {movement:school,title:'Another request for water',
    reading:life(16,17,2,'Read from the change of heart at the Enaton to the moment a solitary figure goes off to the cell.',
      'The abba has taken the child in. Will a change of mind put him back in Theodora’s care? Watch who brings the message of forgiveness.'),
    pause:'Who is supposed to be in debt to whom? Who is now in a position to meet the community’s need?'},
  {movement:school,title:'The men at the door',
    reading:life(18,18,3,'From the moment Theodora takes the child to the sound the child makes at the end.',
      'A dying woman gives a child the severe counsels of a monk. Leave the instructions on food, sleep and submission with the writer. The boy needs the care of the very people who once put him outside.'),
    pause:'Where else have you heard this list of prayers? Compare the old men listening at the door with the ones she tells him to count on as fathers.'},
  {movement:school,title:'Who is to tell the truth?',
    reading:life(19,20,4,'From the report of the listeners to the end of the encounter between the two superiors.',
      'A bridal chamber in a vision, an account of punishment and then the exposure of a dead woman’s body. A story about vindication can leave the reader with grave reservations about its means.'),
    pause:'What did the abba come to know in the vision? What had he had the opportunity to hear from Theodora herself?',skip:['alexandrian-13','Go straight to the meeting with her husband']},
  {movement:school,title:'The man with the horse',
    reading:life(21,21,2,'Begin with the order to ride out and read through the two burials to the last Amen.',
      'We began in a house in Alexandria. Before the teller has finished we shall have to think of several ways in which it might be possible to live together.'),
    pause:'Who has inherited a cell? Who has inherited a way of life? Read the interview at the gate again and listen to its question about children.'}
]

function further(title:string,note:string,reading:Reading):Special{return {person:'theodora',title,note,reading}}
function later(title:string,note:string,n:number,span:string,minutes:number,page:number,cue:string,lead:string){
  return further(title,note,{source:'ta115A',work:guide,local:['metaphrastes',n,n],minutes,span,anchor:'page='+page,cue,lead})
}

export default {
  sources:evidence,
  books:{
    [guide]:{title:heading,by:author,art:'theodora',genre:'Life',scope:'Complete earlier Life in 21 sections · selections from the later rewriting',
      note:'For a family story in which almost nobody can recognise a member of the family. Read the earlier account all the way to the man running along the road. Before you decide what to make of the wonders, notice how the narrator tells time. Years go by in less space than it takes two people to meet. The book includes sexual pressure, harsh penances and violence.',
      borrow:'For close study, use Van Pelt’s appendix. One line of Greek can change from “she” to “he”. The smaller type shows you what different readers and scribes have made of it. For the earliest surviving scraps ask for Capron, Codex hagiographiques du Louvre sur papyrus, no. 3.',
      editions:[
        ['taGh','The text for this reading order. The English here is new. The Greek of Wessely’s first version occupies the top of pp. 414–438 in the appendix. Ignore the smaller lines on a first reading.','page=432'],
        ['taGn','The manuscript behind this version. Find the title Vita Sæ. Theodoræ Alexandrinæ at 36 in the contents. The next work begins at 42.'],
        ['ta115A','A reworking in the collection associated with Symeon. Three passages with Greek here. For the whole of this version follow the Greek or Latin from column 665 to 690.','page=364'],
        ['taVatStart','See the beginning of that later version on a page copied in the eleventh century. Compare the opening in print.'],
        ['taVatEnd','See the close. The passage quoted from Paul is fuller here.'],
        ['taVatP','A much shorter calendar notice, translated here in full. The portrait used in this collection belongs to this page.'],
        ['theodO','The modern account from the Orthodox Church in America. A good way into the story of the shepherds.'],
        ['taCap','For the fragments. The museum’s photographs and Wessely’s much earlier transcription are linked in the note on the water jar.']
      ]},
    'disguise':{title:testimony,by:scholar,genre:'Commentary',scope:'Literary study · read the account of the meeting on the road first',
      note:'How can someone tell the truth so as to remain unrecognised? This is a study of the art of telling a saint’s story. Begin with two pages about Theodora and her husband in the freely available thesis. You can try the argument out on the story before going back to the more technical introduction.',
      borrow:'The later book is subtitled Performance, Illusion and Truth in Early Byzantine Hagiography. The close references here are to the 2019 thesis. Its Greek appendix and page numbers should not be assumed to carry over to the book.',
      editions:[
        ['taInterpretation','For the meeting on the road turn to pp. 97–98. See pp. 407–409 on reading the appendix.','page=115'],
        ['taGhRec','The university record and access to the complete study from 2019.'],
        ['taScholar','The 2025 book. Consult the university record before ordering. The abstract sets out the question of disguise and truth.'],
        ['taPub','Order the printed volume or check the particulars of the electronic edition.']
      ]}
  },
  guides:{[guide]:lifeGuide},
  extras:{
    'theodora-road':further('A husband asks to see his wife','Each of them speaks. Only one recognises the other. The story takes no longer to read than it might have taken them to pass each other.',
      life(5,5,2,'Read the whole of §5 from the errand for oil to the angel’s explanation.','Theodora is living at a monastery in the clothing of a man. Her husband is still looking for her. The first words of the angel seem to have dropped out of the account.')),
    'theodora-wool':further('Something to keep the baby warm','She needs two things from the shepherds. Stay for the arrival of the stranger who knows what her husband once called her.',
      life(12,12,2,'Read §12 from the handing over of the child to the disappearance of the figure that speaks.','Theodora and a baby have been put outside. The shepherds have sheep. The person who comes to her now is part of the author’s account of spiritual warfare.')),
    'theodora-farewell':further('The child and the listeners','See how much the community is being trusted to do. Compare [the question about noble birth](#/read/theodora-birth) in the later telling.',
      life(18,18,3,'Read the whole farewell, through the change from speech to tears.','A dying woman gives a child a very severe rule of life. Leave the fasting and loss of sleep on the page. Children need food and rest, comfort and freedom to speak.')),
    'theodora-notice':further('The words above the portrait','Read through to the last line. Of the people who figure in the longer Life, who could be left out when there was so little room?',{
      source:'taVatP',minutes:2,span:'Menologion of Basil II · p. 29',local:['menologion',0,0],cue:'From the red heading to the top edge of the miniature. The large gold and red letter to the left begins the paragraph.',
      lead:'A brief commemoration for 11 September. It includes the discovery made when washing Theodora’s body. Look for the difference between the sin first named and the repentance that follows.'}),
    'theodora-city':later('A city becomes a mother','A new opening. Before we hear of Theodora’s husband we meet a whole city that claims her as its child.',0,'Rewritten Life · beginning of §1 · col. 665',1,364,
      'Read the first two sentences of §1. Compare the initial Z on leaf 87r.','The Greek and Latin are printed side by side. In the Vatican manuscript her name is in red above the story.'),
    'theodora-birth':later('The question of good birth','A father speaks to his own son. Read this after [the words about being an orphan](#/read/theodora-farewell) in the earlier telling.',1,'Rewritten Life · §17 · col. 685',4,376,
      'From the gathering at the door to the death of Theodora.','The writer compares Theodora to a father while using the feminine form of the word for taking up the child. Set aside the prohibitions about sleep, accusation and obedience. No child owes silence about a wrong.'),
    'theodora-grave':later('Why share a grave?','It takes the whole monastery to bury this couple. What persuades the brothers to put them together?',2,'Rewritten Life · §21 · col. 689',2,378,
      'Read the last section in full, from the change in the sound of grief to the prayer that plays on her name.','Her husband has just seen Theodora again after a very long search. Here the writer allows her name to answer a question about reward.'),
    'theodora-disguise':further('A word a husband can miss','Julie Van Pelt compares a greeting on the road with a woman bending down to pick up a stone.',{
      source:'taInterpretation',work:'disguise',span:'Saints in Disguise · pp. 97–98',minutes:4,anchor:'page=115',cue:'On p. 97 find the paragraph with the words “ambiguous speech”. Read over the page through the observation about the angel’s warning. Notes 186 and 189 give the Greek.',
      lead:'Read [the meeting on the road](#/read/theodora-road) first. In this study “performance” includes what people do with clothes and words to be taken for someone else.'}),
    'theodora-caxton':further('A nurse and an election','Look for the title Caxton gives Theodora at the end and for the detail about the sound of a community making up its mind.',{
      source:'gold4',span:'Volume IV · The Life of S. Theodora · last paragraph',minutes:3,anchor:'Theodora',cue:'In The Life of S. Theodora find “When the seven years were complete”. Stop at the prayer before the next Life.',
      lead:'The paragraph includes the uncovering of the woman’s body after death. For another account of the burial you can read [the end of the later Greek Life](#/read/theodora-grave).'})
  }
} satisfies Batch
