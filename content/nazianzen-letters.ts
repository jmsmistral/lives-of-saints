import {s,webText,type Batch} from './batch.ts'
import {chapter,day,printed,seventh,speaker} from './gregory-texts.ts'
import {basilGreek,correspondence,eighth} from './basil.ts'
import type {Citation,Reading,Special} from './model.ts'

const work='nazianzen-letters'
const letters='Letters to Basil and others'
const basil='Basil of Caesarea'
const name='To Gregory'
const trans='John Henry Newman, with additions in the volume translated by Blomfield Jackson. Nicene and Post-Nicene Fathers, second series, VIII, 1895.'
const pg='J. P. Migne, Patrologia Graeca 37, Paris, 1862.'
const edited=printed+' Revised by Kevin Knight for New Advent.'
const sources={
  nzMessages:seventh('Correspondence','Division II, pp. 446–456, and further letters in Division III. The headings and dates in parentheses are editorial.'),
  nzCorrespondence:s('Correspondence with Saint Basil the Great',speaker,edited+' Division II. The group includes letters to other people about him.','https://www.newadvent.org/fathers/3103b.htm','Free','English',day),
  nzOthers:s('Miscellaneous Letters',speaker,edited+' Division III. Includes letters to Gregory of Nyssa, Amphilochius and Theodore.','https://www.newadvent.org/fathers/3103c.htm','Free','English',day),
  nzLetterGreek:s('Ἐπιστολαί · Letters',speaker,pg+' Cols. 21–388. PDF, about 96 MB. Some pages occur twice in the file. Use the printed column number.','https://archive.org/download/PatrologiaGraeca/Patrologia%20Graeca%20Vol.%20037.pdf','Free','Greek and Latin',day),
  nzLettersII:s('Correspondence with Saint Basil · transcription',speaker,'Wikisource after Browne and Swallow. For Letter 40 use the printed page. The link labelled 40 here opens 60.','https://en.wikisource.org/wiki/Nicene_and_Post-Nicene_Fathers:_Series_II/Volume_VII/Letters_of_Gregory_Nazianzen/Correspondence_with_Saint_Basil','Free','English',day),
  nzLettersIII:s('Miscellaneous Letters · transcription',speaker,'Wikisource after Browne and Swallow. Arranged by recipient.','https://en.wikisource.org/wiki/Nicene_and_Post-Nicene_Fathers:_Series_II/Volume_VII/Letters_of_Gregory_Nazianzen/Miscellaneous_Letters','Free','English',day),
  nzStorin:s('Gregory of Nazianzus’s Letter Collection: The Complete Translation',speaker,'Tr. Bradley K. Storin. University of California Press, 2019, 248 pp. Hardcover ISBN 9780520304109.','https://www.ucpress.edu/books/gregory-of-nazianzuss-letter-collection/hardcover','Purchase','English',day),
  nzPortrait:s('Self-Portrait in Three Colors: Gregory of Nazianzus’s Epistolary Autobiography','Bradley K. Storin','University of California Press, 2019, 276 pp. Digital edition ISBN 9780520972940.','https://www.ucpress.edu/books/self-portrait-in-three-colors/epub-pdf','Purchase','English',day),
  nzReview:s('Gregory of Nazianzus’s Letter Collection · review of Storin','Byron MacDougall','The Medieval Review, 21.04.20. With suggested corrections to several letters. Indiana University.','https://scholarworks.iu.edu/journals/index.php/tmr/article/view/32441','Free','English',day),
  nzGallay:s('Correspondance I · Lettres I–C',speaker,'Text and French translation by Paul Gallay. Collection des universités de France, 165. Paris, Les Belles Lettres, 1964. ISBN 9782251003023.','https://www.lesbelleslettres.com/livre/9782251003023/correspondance-tome-i-lettres-i-c','Purchase','Greek and French',day),
  nzHope:s('Pessimism and Hope in Gregory of Nazianzus’ Theological Heritage','Ihnatia Havrylyk','Verbum Vitae 43.3 (2025), pp. 771–789. DOI 10.31743/vv.18158. PDF in the Theō-Logos repository.','https://theo-logos.pl/server/api/core/bitstreams/a9ab1bbb-f247-459f-b179-6ad1789ce46e/content','Free','English',day),
  nzPhilo:s('The Philocalia of Origen · introduction','Ronald E. Heine','Translation and annotations by Heine, Greek text of J. A. Robinson prepared by John Behr. Oxford Early Christian Texts, Oxford University Press, 2024. Publisher’s sample in PDF.','https://api.pageplace.de/preview/DT0400.9780198893202_A49763097/preview-9780198893202_A49763097.pdf','Preview','English and Greek',day),
  nzBToGreg:eighth(name,'Pp. 110–112, 124–125 and 167. Add 88 to get the PDF page.',trans+' New York, Christian Literature Company.'),
  nzBToGr:basilGreek(name,'For the painters see col. 229. For the old agreement see col. 437.'),
  nzFarm:s('Letter 14 · To Gregory his friend',basil,trans+' Revised for New Advent.','https://www.newadvent.org/fathers/3202014.htm','Free','English',day),
  nzReply:s('Letter 71 · Basil to Gregory',basil,trans+' Revised for New Advent.','https://www.newadvent.org/fathers/3202071.htm','Free','English',day),
  nzWTwo:s('Letter 2 · Basil to Gregory',basil,trans+' Wikisource transcription.','https://en.wikisource.org/wiki/Nicene_and_Post-Nicene_Fathers:_Series_II/Volume_VIII/The_Letters/Letter_2','Free','English',day),
  nzWRiver:s('Letter 14 · To Gregory his friend',basil,trans+' Wikisource transcription.','https://en.wikisource.org/wiki/Nicene_and_Post-Nicene_Fathers:_Series_II/Volume_VIII/The_Letters/Letter_14','Free','English',day),
  nzWReply:s('Letter 71 · Basil to Gregory',basil,trans+' Wikisource transcription.','https://en.wikisource.org/wiki/Nicene_and_Post-Nicene_Fathers:_Series_II/Volume_VIII/The_Letters/Letter_71','Free','English',day),
  nzPs26:s('Ψαλμοί · Psalm 26','Septuagint','H. B. Swete, ed., The Old Testament in Greek II, Cambridge University Press, 1896. First1KGreek, Perseus.','https://beta.perseus.tufts.edu/urn%3Acts%3AgreekLit%3Atlg0527.tlg027.1st1K-grc1%3A26/','Free','Greek',day),
  nzInBody:chapter('2 Corinthians 5','2corinthians/5'),
  nzJob:chapter('Job 16','job/16'),nzBread:chapter('Psalm 78','psalms/78'),
  nzZion:chapter('2 Samuel 5','2samuel/5')
}

const ids=[1,2,4,5,6,8,19,16,17,18,40,41,43,42,45,46,47,48,49,50,58,59,60,76,25,26,27,115]
function g(from:number,to:number,span:string,pages:string,minutes:number,lead:string,cue:string,...references:Citation[]):Reading{
  return {source:'nzMessages',work,local:['naz-letters',ids.indexOf(from),ids.indexOf(to)],
    span:span+' · p'+(pages.includes('–')?'p':'')+'. '+pages,anchor:'page='+(74+parseInt(pages)),minutes,lead,cue,references}
}
function b(from:number,to:number,span:string,page:number,minutes:number,lead:string,cue:string,...references:Citation[]):Reading{
  return {source:'nzBToGreg',work:correspondence,local:['basil-pontus',from,to],span,anchor:'page='+(88+page),minutes,lead,cue,references}
}
const gregory=(title:string,reading:Reading,note:string):Special=>({person:'gregory-nazianzus',title,reading,note})
const fromBasil=(title:string,reading:Reading,note:string):Special=>({person:'basil',title,reading,note})

export default {
  sources,
  books:{
    [work]:{title:letters,by:speaker,art:'naz',genre:'Own words',scope:'29 letters here · longer editions below',
      note:'Basil has found a place where a man can hear himself think. Gregory wonders how he can hear anything over the roar of the water. Start with [the river](#/read/basil-river) and let the friends describe it in turn. Or come in much later, when [a guest at a party](#/read/naz-reserve) accuses Basil of betraying the faith. For the longer reading, begin with the promise above and follow the links after each letter.',
      borrow:'Borrow Storin for the company Gregory kept. The arrangement brings together letters which are separated in an older edition. A letter you have just read as the complaint of a hurt friend can also do service in a portrait meant to outlive both men. Keep the short review by MacDougall at hand for questions about the English.',
      editions:[
        ['nzStorin','The whole collection in a modern English translation, with notes and a guide to the people. The English can be very colloquial.'],
        ['nzReview','Read on the arrangement of the volume, then look down the page for the two notes on Letter 76.'],
        ['nzMessages','All 23 letters in Division II are here. In the scan, continue at p. 460 for Letter 76, p. 467 for the vegetables and p. 472 for the gift of a book.','page=520'],
        ['nzCorrespondence','The letters chiefly concerning Basil, on one page.'],
        ['nzOthers','A wider circle of correspondents. Look for the younger Amphilochius.'],
        ['nzGallay','For Greek with a translation facing it. This first volume includes both the letters about Sasima and Letter 80.'],
        ['nzLetterGreek','An older Greek edition. The collection starts with the promise in col. 21.','page=15'],
        ['nzPortrait','A separate study. In chapter 5, pp. 157–165, trace the case Gregory makes for having known Basil as few people could.'],
        ['nzLettersII','Transcription used for the letters in Division II, apart from 40.'],
        ['nzLettersIII','Starting transcriptions of the letters to Gregory of Nyssa, Amphilochius and Theodore.']
      ]}
  },
  extras:{
    'naz-promise':gregory('Half the time',
      g(1,2,'Letters 1–2','446',3,
        'The friends had meant to live together. They have come home from Athens. Only one of them can now do as he proposed. Keep the exact terms of Gregory’s offer in mind as he warms to his defence of the local mud.',
        'Begin at the top of Division II. Start in the left column and follow Letter 2 into the right. Stop before Gregory begins on the river in Pontus.'),
      'It would be easy to call caring for parents a duty and friendship a pleasure. How many laws does Gregory find himself bound by? [See what Basil can offer in the way of accommodation.](#/read/basil-river)'),
    'basil-river':fromBasil('One way in',
      b(6,6,'Letter 14 · pp. 124–125',124,5,
        'Gregory, the brother in the first sentence, is a third man. Basil has found a place to live. Draw its boundaries in your mind as he walks his friend round it. See who else can reach the water.',
        'Begin with Letter XIV on the right of p. 124. Read as far as the Echinades, the islands at the end of a long search for a home.',
        ['nzFarm','A second reading copy'],['nzWRiver','English transcription']),
      'For whom are the fish? What for the writer is a wall, for the people who live here is a source of food. Listen to [Gregory describing exactly the same river](#/read/naz-river).'),
    'naz-river':gregory('The noise above the river',
      g(4,5,'Letters 4–5','446–447',7,
        'A man who values silence has found somewhere to live by a rushing river. Gregory has had time to think about the view, and a long time in which to chew the bread. His jokes about starvation are best read with the arrival of Basil’s mother in mind.',
        'From the offer to have a laugh at his expense through both letters. Stop after the wagon, with a last compliment to the people who made the visit bearable.',
        ['nzFarm','See how Basil describes the current and the food',webText('the most rapid stream I know')]),
      'How would you have to know a man before you dared to make that joke about his singing? Now see [what Gregory would like to have back](#/read/naz-tree).'),
    'naz-tree':gregory('The plane tree we planted',
      g(6,6,'Letter 6','447–448',3,
        'Gregory has filled two letters with jokes about the hardship of living with Basil. Now he asks for the old days back. His longing for hard living includes nights spent awake in prayer. Leave the loss of sleep in Pontus.',
        'Begin in the right column on p. 447. Across the page turn, notice the movement from shared work at a difficult text to the fetching of wood. Stop with the need to breathe.'),
      'What survives of a day spent reading together? There is at least a tree for one of the men to sit under. See [what Basil says about reading the lives of the saints](#/read/basil-reading), then [what it cost to entertain him](#/read/naz-vegetables).'),
    'basil-reading':fromBasil('After reading, how to speak',
      b(2,4,'Letter 2.3–5 · pp. 111–112',111,5,
        'You have opened a book to find out what to do. By the time you close it you have more to say to God. Basil is interested in the interval before the next human voice is heard.',
        'Begin in §3 with the study of Scripture. Read through the paragraph about prayer. Stop at the end of §5 when the man who has passed judgement has to live with his own sentence. The square brackets mark a change in the English translation.',
        ['nzWTwo','Transcription of the whole letter']),
      'An evening with a saint leaves you with a story of your own to tell. What if its first fruit tomorrow were the end of a sentence somebody else had begun? Read [the letter from the beginning](#/read/basil-solitude) to see what made the author think of a boat.'),
    'basil-solitude':fromBasil('Seasick in a smaller boat',
      b(0,5,'Letter 2 · pp. 110–112',110,14,
        'A question about the life led in solitude brings out what has gone wrong with it. The last section contains severe restrictions on food and sleep. Leave them with the ascetics for whom Basil writes. You can end with the account of conversation in §5.',
        'Begin below the end of the first letter, on the left of p. 110. Read §§1–5 or continue through §6 to the short petition at the end. Square brackets mark portions outside Newman’s version.',
        ['nzWTwo','English transcription']),
      'The letter begins with an admission of failure and ends with a prayer for help. In between the writer knows just how everything ought to be done. What difference does the first paragraph make to the way you receive those directions? For another account of what his life required, [listen to the host worrying about his provisions](#/read/naz-vegetables).'),
    'naz-vegetables':gregory('Enough for one more?',
      g(25,27,'Letters 25–27','467',3,
        'Basil is coming. Gregory writes to Amphilochius, a man with a garden. We have only Gregory’s half of this exchange. Somewhere in the interval between two letters a consignment of vegetables actually seems to have arrived.',
        'Read from the request for vegetables to the joke in poor taste about the funeral. All three are in the right column, under the younger Amphilochius.',
        ['nzOthers','On one page · search for Ozizala',webText('I did not ask you for bread')]),
      'The two men seem to know what each can grow and what the other lacks. If there were no Basil coming to eat, who here would have a claim on whom? Now look at [what they can ask of one another in a quarrel](#/read/naz-eusebius).'),
    'naz-eusebius':gregory('To be beaten in time',
      g(8,18,'Letters 8, 19 and 16–18','448–449',8,
        'Two friends have been made priests. Basil is at odds with Eusebius, the bishop of Caesarea. Listen first to what Gregory writes to Basil, then to the tone he takes with the bishop himself. The jumps in numbering belong to this edition.',
        'Read 8 and 19 to Basil, then the three letters to Eusebius printed immediately after them. Stop before 40. In the last lines someone is cheering an athlete on.'),
      'Which man does Gregory ask to give way first? It may take a second reading to see why he is in such a hurry. The death of Eusebius will bring [a fresh disagreement about who ought to get there first](#/read/naz-election).'),
    'naz-election':gregory('A false alarm',
      g(40,40,'Letter 40','449–450',3,
        'Word has reached Gregory that his friend may be dying. On the way he hears something else. There is an election in the city. Read carefully for what he knows, what he suspects and what he thinks other people will say.',
        'Start at the last three lines in the right column on p. 449 and read to the promise of further reproaches. The editorial preface offers an explanation for each man’s conduct.',
        ['nzCorrespondence','An English copy · begin at the protest',webText('Do not be surprized if I say something strange')]),
      'It has apparently cost a funeral’s worth of tears to discover that Basil may be quite well. What would have been wrong with believing the message? Turn over to [the letters that speak in favour of his election](#/read/naz-vote).'),
    'naz-vote':gregory('In his father’s voice',
      g(41,42,'Letters 41, 43 and 42','450–452',8,
        'The small shepherd asking for the floor is the elder Gregory, bishop of Nazianzus, as his son writes in his name. Mark three changes of audience. The last man, Eusebius of Samosata, bears the same name as the bishop who has died.',
        'Read the three letters together, following the printed order. Start in the left column of p. 450. Stop at the warning about winter. Watch which readers are given the name of the desired candidate.'),
      'What do you think of the comparison between the eye and the rest of the body? Bear it in mind through the objection to Basil’s state of health. Then see [how the younger Gregory congratulates him](#/read/naz-throne).'),
    'naz-throne':gregory('A friend stays away',
      g(45,47,'Letters 45–47','452–453',5,
        'Basil has been chosen. The first letter explains why Gregory will not come to congratulate him. Hear the change of tune in the last. In between, one little figure of speech nearly drives the writer to tragedy.',
        'Begin with the lamp on its stand. End where Gregory would like a share of the abuse. His insult at the end of Letter 45 uses illness as a term of contempt.'),
      'It seems possible to be too conspicuously fond of a friend. What, of all that Gregory boasts of sharing with Basil, can the two men now safely be seen to share? Next comes [the bid for Sasima](#/read/naz-sasima).'),
    'naz-sasima':gregory('What holds up an arch',
      g(48,50,'Letters 48–50','453–454',9,
        'Two bishops, Basil of Caesarea and Anthimus of Tyana, are disputing territory. Basil has made Gregory bishop of Sasima. See what becomes of a very particular piece of building equipment as soon as the work is finished.',
        'Begin on p. 453 at the demand to be spoken of differently. Read the very short Letter 49 between the two much longer ones. Stop where Gregory finds that he too has some pride.'),
      'If you had only the letter about the dogs you might think Gregory had withdrawn altogether. Then Anthimus calls on him. What does he manage to do for Basil without taking up his post? After [the defence at the funeral](#/read/naz-appendage), listen to [his defence at a party](#/read/naz-reserve).'),
    'naz-reserve':gregory('The guests have yet to drink',
      g(58,58,'Letter 58','454–455',7,
        'A man has heard Basil preach. What he missed in the sermon was a plain declaration that the Holy Spirit is God. Before anyone has had a drink he accuses one friend of treason and the other of complicity.',
        'Start in the lower part of the right column on p. 454. Stay for the protest of the other guests as well as Gregory’s answer to his accuser. Stop at the foot of p. 455.'),
      'Listen again to the last question, addressed to Basil alone. Who now needs to hear the declaration? Here is [how Basil answers](#/read/basil-answer).'),
    'basil-answer':fromBasil('A man with a letter',
      b(7,8,'Letter 71 · p. 167',167,5,
        'Gregory has reported the objection of a man who heard Basil preach on the Holy Spirit. Between the two writers stands Helenius. He can tell Basil something more than there is on the page.',
        'Read both sections, starting in the left column. The square brackets mark passages outside Newman’s version. Keep the account of their old promise in Letter 1 by Gregory close by.',
        ['nzReply','English on one page'],['nzWReply','Transcription used here'],['nzPortrait','Reading the exchange in the collection · pp. 161–162']),
      'A visit from Gregory would be a public statement of their unity. How readily can the man who needs that visit hear the question his friend has put to him? [Let Gregory tell you how hurt Basil is.](#/read/naz-mask)'),
    'naz-mask':gregory('What a friend can tell',
      g(59,59,'Letter 59','456',2,
        'Gregory knows his letter has caused pain. Read the grounds of his certainty very slowly. Then see how near he can come to an apology.',
        'Read the first letter in the left column. Stop at the offer of help.',
        ['nzBToGreg','Read Basil’s Letter 71 again alongside this answer','page=255']),
      'What could Basil possibly write to persuade Gregory that he has misread a courteous letter? Gregory says he can come. [In the next letter in the book he is sitting beside a bed.](#/read/naz-bedside)'),
    'naz-bedside':gregory('Who can make the journey possible?',
      g(60,60,'Letter 60','456',2,
        'Gregory is with his mother Nonna. He tells Basil just how much he depends on him if they are to meet. Before you reach the last line, stop to consider what it might be in a bishop’s power to provide.',
        'Find LX below the end of 59 on the right and read to the end of the letter. The editors connect this letter with the promise just above it. Its occasion is uncertain.'),
      'Gregory makes two requests. In what order does he ask? Go back to [the law that bound him](#/read/naz-promise), or forward to [the journey his own body will prevent](#/read/naz-mirror).'),
    'naz-mirror':gregory('What Basil left me',
      g(76,76,'Letter 76 to Gregory of Nyssa','460–461',3,
        'Two men called Gregory have lost Basil. One, his brother, is to receive a letter of consolation. The other is too sick to come. Notice where the writer puts the formal ending and how much more there is to say.',
        'Division III, under Gregory of Nyssa. Start at LXXVI near the bottom right of p. 460 and stop at the mirror.',
        ['nzOthers','The condolence · Ep. LXXVI',webText('I cannot kiss that holy dust')]),
      'What kind of comfort can one man hope to have in the sound of the other’s voice? Read [a letter in which very little seems to be left](#/read/naz-night) or [one that comes with a book](#/read/naz-gift).'),
    'naz-night':gregory('No light on the water',
      {source:'nzLetterGreek',work,local:['naz-night',0,0],span:'Letter 80 · col. 153',minutes:2,anchor:'page=89',
        lead:'Gregory has lost his parents, his brother and his friend. He speaks in anguish of death as the only relief he can imagine. This is a lament to a correspondent. There is no counsel here to seek death or face such distress alone. You may prefer to [turn to the gift of a book](#/read/naz-gift).',
        cue:'A short working translation from the Greek in Migne. Read the question and the last sentence together. The heading above the Greek and the variant in note 84 give different names for the recipient.'},
      'At what point did you realise there was somebody else in the boat? Resist completing the Gospel story on Gregory’s behalf. Read [what else he could send a friend](#/read/naz-gift).'),
    'naz-gift':gregory('The little volume',
      g(115,115,'Letter 115 to Theodore','472',2,
        'Theodore of Tyana has written before the feast. Gregory sends something to read. When you have finished the letter, open the note. An important name has gone missing in English.',
        'Begin at CXV at the foot of the left column. End with the Spirit before the next letter of thanks.',
        ['nzPhilo','A separate English version and the occasion · p. 3','page=22']),
      'There is to be some evidence that the book has done good. What do you think Theodore could send back? Try the same question after opening [the work in which Gregory tells us how he reads Basil](#/read/praise-of-basil-26).')
  }
} satisfies Batch
