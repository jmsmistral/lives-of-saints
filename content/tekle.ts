import {journalViewer, s, webText as at, type Batch} from './batch.ts'
import type {Reading, GuidePart} from './model.ts'

const id='tekle-haymanot', name='Tekle Haymanot', church='Ethiopian Orthodox Tewahedo Church'
const office='Mahibere Kidusan · '+church+', Sunday School Department', feast='tekleFeast', brief='tekleShewa', syn='walatta17'
const wal='waldebba', first='waldebbaOriginal', longer='debre', book='debreOriginal', print='The Life of Takla Hâymânôt'
const ed='E. A. Wallis Budge, ed. and tr. Privately printed for Lady Meux, London, 1906. '
const by='Ethiopian monastic tradition', artist='tekleField', shelf='tekleMs', notes='tekleDate', hist='tekleHistory', sj='tekleLisboa'
const atLake=at('Eventually, Tekle Haymanot left Debre Damo'), atFeast=at('Based on the covenant')
const page=(p:number)=>'page='+p
const file=(p:number)=>page(329+2*(p-354))
const read=(a:number,b:number,minutes:number,p:number,span:string,cue:string):Reading=>({source:first,local:[wal,a,b],anchor:file(p),minutes,span,cue})
const stop=(movement:string,title:string,reading:Reading,pause:string):GuidePart=>({movement,title,reading,pause})
const birth='The gift of a son', onWay='A father on the road', together='At the monastery', end='The last blessing'
const child=read(2,2,3,356,'pp. 356–357 · the feast in a famine','Read from his birth through the first prayer addressed to the child. Keep an eye on the age the translator gives him.')
const lake=read(8,9,5,362,'pp. 362–364 · two meetings at Lake Hayq','Begin with the decision to enter a monastery. When the pupil returns from the north read as far as the prayer addressed to both men.')
const men=read(25,26,6,378,'pp. 378–380 · Abel and the rule','Begin where a visitor is announced ahead of time. Keep going after the death of Abel until the father has blessed them all.')
const teams=read(21,22,3,374,'pp. 374–375 · a new church and a common table','Read from the arrival of men from the distant towns to the end of the story of the sleepers. Listen for the particular audience addressed at the turn.')
const dying=read(28,28,3,381,'pp. 381–382 · the second visit','Begin at the approach of death. Stay with the conversation until Christ ascends. Notice which of the two asks a question.')
const beans=read(29,29,3,382,'pp. 382–383 · the broad beans','Begin with the command to love one another. Stop before the comparison with Moses. Follow each use of the word desert.')
const guide=[
  stop(birth,'The empty house',read(0,2,7,354,'pp. 354–357 · from the Trinity to the feast','Start at the first line of the translation. Listen for a name the woman calls on when she is taken captive. Stop with the address to the child.'),'Who was being remembered year after year, before there was any child to give thanks for? Now why does the shortage of flour matter so much?'),
  stop(birth,'A tree on the move',read(3,5,10,357,'pp. 357–360 · Katâtâ and captivity','Begin with his instruction and ordination. Stop after the ordeal of the basket, just before the soothsayers propose a trial by fire.'),'The dead beneath the tree come back to life. What happens to the people who speak up at the end of the story of the basket? Can you leave the cost of that profession of faith in view?'),
  stop(birth,'The friend of God',read(6,7,5,360,'pp. 360–362 · the fire and the new name','Take the two scenes together. Stop after the return to Dâmôt, before he sets out for the lake.'),'We have heard this name from the beginning. Only now do we hear how he came by it. Think back to his mother while Christ speaks to him of Abraham.'),
  stop(onWay,'The pupil unpacks',lake,'Which garments have made the journey back? Where in the exchange do you hear the older monk exercising his authority?'),
  stop(onWay,'What the church was made of',read(10,13,9,364,'pp. 364–367 · the road into Shewa','Start with the order to leave. Read through the conflict at the offering of incense. Stop when the governor comes to see him off.'),'Follow the iron vessels and the wood of a second tree. Does the writer think there is something wrong with the materials of the earlier worship?'),
  stop(onWay,'A desert with water in it',read(14,16,7,367,'pp. 367–370 · the blind man and the voice on the hill','Start with the sound of people on the move. Read through the request for water and the answer from the Psalms to a threat. Stop at the closed door.'),'One man asks for light. A second man asks for it too. How much would it cost the old man, whose own needs seem so few, to find a place where other people can live?'),
  stop(onWay,'A judge without a court',read(17,18,6,370,'pp. 370–372 · a stranger seeking work','Begin with a warning about the following day. Stay through the lament of the defeated visitor and the very different cry of the disciples.'),'Suppose you had only the young man’s account of his life to go on. Would anything about his readiness to submit to authority have given you pause?'),
  stop(together,'What becomes of an enemy?',read(19,20,6,372,'pp. 372–374 · the panthers and the nun','Take the two stories together. Read as far as the man’s death. Notice the words given to the one who wanted power over another.'),'In both stories the stronger party has to let something go. What else becomes possible in the second story? And whose voice would you still like to hear?'),
  stop(together,'An election and a sending out',read(21,23,5,374,'pp. 374–376 · from the arrival of new brothers to the twelve cities','Begin with people far away hearing about Tekle. Read through the departure of the men who are to carry the news still further.'),'Count the decisions made in these few lines. Who asks to cultivate land? Who chooses a steward? Who chooses the twelve?'),
  stop(together,'A child at the gate',read(24,24,5,376,'pp. 376–377 · a journey interrupted','Read from the steward’s errand through the second Amen. Take the child’s speech slowly.'),'The brother has to finish his errand. What does he promise to do on the way home? Listen to the old man’s first words to the returning brother, then to the child.'),
  stop(together,'An exception in the rule',men,'Abel asks his companion to do him an act of love. How does that request look beside the last and most important charge in the instructions to all?'),
  stop(end,'When they cannot hear him',read(27,28,7,380,'pp. 380–382 · two visits of Christ','Read from the comparison with an apostle to the end of the second visit. You can pass over the account of injury and start at the second visit.'),'Notice the effect of the silence on the other side of the wall. What still frightens a man who has already heard so much about the world to come?'),
  stop(end,'Everything bound',read(29,31,7,382,'pp. 382–385 · the last request and the funeral','From the assembly of the brothers, read through the prayer for everyone who has had a hand in the book. Stop before the fresh thanksgiving to the Trinity.'),'The saint’s voice is said to have power over life and death. Why would the community want things the voice has bound to go free? Keep the last prayer. It will come again.'),
  stop(end,'The hem of the burial cloth',read(32,34,8,385,'pp. 385–388 · the miracles and the scribe','Begin again with the Trinity. Take in the changes of leadership. Finish at the last Amen, past the names of the pilgrims.'),'Someone who needs help names the specific things she would like someone to bring her. Now look at the scribe’s own request. Are you among those who could help him?')
]


export default {
  art:{
    tekleBirds:{file:'tekle-birds.jpg',size:[1620,1716],title:'The new abbot and the open field',maker:'Ethiopian manuscript painter · plate by W. Griggs',date:'18th century · plate of 1906',collection:'British Library, Or 723, f. 161r. Detail of plate CVII, Budge, vol. I. Brigham Young University, Harold B. Lee Library, via Internet Archive.',licence:'Public domain',url:'https://archive.org/details/lifeoftaklahymnt00budg/page/n756/mode/1up',checked:'2026-12-26',alt:'Two scenes side by side on a manuscript page. Elisha and the monks on the left, and an ape, birds and smaller animals among the plants on the right.'},
    [artist]:{file:'tekle.jpg',size:[1447,1606],title:'The widow’s hand',maker:'Ethiopian manuscript painter · plate by W. Griggs',date:'18th century · plate of 1906',collection:'British Library, Or 723, f. 153r. Detail of plate CII, Budge, vol. I. Brigham Young University, Harold B. Lee Library, via Internet Archive.',licence:'Public domain',url:'https://archive.org/details/lifeoftaklahymnt00budg/page/n718/mode/1up',checked:'2026-12-26',alt:'Below three columns of Geʿez a man in a flowered yellow mantle stretches out his hand. A brown ape holds the wrist of a woman in red. Smaller animals look on from a green field.'}
  },
  sources:{
    [feast]:s('The Feast of Abune Tekle Haimanot’s Departure',office,'For the Ethiopian calendar of feasts and the covenant see the last three paragraphs. The chronological claims on this page differ from the ones used here.','https://eotcmk.org/e/the-feast-of-abune-tekle-haimanots-departure/'),
    [brief]:s('Abune Tekle Haymanot',office,'A short account. Later career gives yet another telling of the exchange of the habit.','https://eotcmk.org/e/abune-tekle-haymanot/'),
    [notes]:journalViewer(s('Mäṣḥafä fǝlsätu lä-abunä Täklä Haymanot · a Short Study','Denis Nosnitsin','Aethiopica 6 (2003), pp. 137–167. On the Book of the Translation and its relation to the Lives. University of Hamburg.','https://journals.sub.uni-hamburg.de/aethiopica/article/download/374/372/1174','Free','English','2026-12-27')),
    [hist]:s('The Life (gädl) of Täklä Haymanot as a Source for the Study of Popular Religious Practices in Ethiopia','István Ormos','The Arabist 9–10 (1994), pp. 305–332. For the historical problem and the issue of monks and nuns living together.','https://arabist.hu/files/4d43605b-ee31-0022-638d-d6797ac33a56/'),
    [first]:s(print+' · Waldebbâ version',by,ed+'Vol. II, pp. 354–388. PDF of the printed volume, Public Resource, Internet Archive. The English begins on file page 329.','https://archive.org/download/india.history.resource.117598/117598.pdf'),
    tekleSecond:s(print+' · volume II',by,'Internet Archive page viewer of the Lady Meux edition. Includes the translation of the body and the collection of miracles as well as the shorter Life.','https://archive.org/details/india.history.resource.117598'),
    [book]:s(print+' · Dabra Lîbânôs version',by,ed+'Vol. I, pp. 1–243. The scan includes the colour plates interleaved with the English. Harold B. Lee Library via Internet Archive.','https://archive.org/download/lifeoftaklahymnt00budg/lifeoftaklahymnt00budg.pdf'),
    tekleFirst:s(print+' · volume I',by,'Lady Meux edition. Brigham Young University copy, in the Internet Archive viewer. Many pages are blank by design.','https://archive.org/details/lifeoftaklahymnt00budg'),
    [shelf]:s('Or 723 · The Life and Acts of Tekle Haymanot','British Library','Archives and Manuscripts Catalogue. For the series of paintings, date and contents, including the separate works on the translation of the body and the miracles.','https://searcharchives.bl.uk/catalog/032-003392769'),
    [sj]:s('Vida de Takla Haymanot','Manuel de Almeida, SJ','Portuguese abridgement of the Dabra Lîbânôs Life from História de Ethiopia a alta, book II. Francisco Maria Esteves Pereira, ed., Lisbon, 1899. Project Gutenberg.','https://www.gutenberg.org/cache/epub/28692/pg28692-images.html','Free','Portuguese'),
    teklePsalm:s('Psalm 22','The Psalms','New American Bible, Revised Edition, USCCB. Verse 20 in this numbering.','https://bible.usccb.org/bible/psalms/22'),
    tekleWater:s('Holy Water',office,'For blessing and healing see the list of uses. This account also draws on examples from other churches.','https://eotcmk.org/e/holy-water/'),
    tekleOne:s('The Sacrament of Baptism',church,'Chapter 1, especially VIII, One Baptism. English text at EthiopianOrthodox.org.','https://www.ethiopianorthodox.org/english/dogma/sacrabaptism.html')
  },
  books:{
    [wal]:{title:print+' · Waldebbâ',by,art:artist,scope:'The shorter Life with the miracles and the prayer of the scribe',genre:'Life',
      editions:[[first,'The whole English version is available here. Open the scan to see the old type and the page references to the Geʿez.',file(354)],['tekleSecond','For turning the leaves. In the printed book the short Life comes after a much longer collection of miracles.'],[notes,'Read p. 140 note 10 for the place of this book among the Lives. The article concerns a different work copied with the long Life.',page(5)]],
      note:'Begin here for the life from childhood to burial. The writer occasionally breaks off to ask for a prayer. Listen for the people in the room. At the end the scribe gives you his name.'},
    [longer]:{title:print+' · Dabra Lîbânôs',by,art:artist,scope:'Long Life from the monastery in Shewa · with the illustrations of Or 723',genre:'Life',
      editions:[[book,'Start with chapter CIV and the picture in the opening reading. In chapter CIX look again for the nun.',page(717)],['tekleFirst','For reading from the beginning and for the plates. Look under the plate for Budge’s key to the scenes.'],[sj,'A seventeenth-century Jesuit’s much shorter Portuguese telling. Read from the second visit to the lake into the succession of monks.',at('E assi a serie dos nossos padres')]],
      note:'Two centuries separate Tekle’s death and the probable composition of this Life. Set a second window beside the first. Does the artist put into a single moment what the narrator takes several pages to tell? Look at plate CVII, then read CX.'}
  },
  guides:{[wal]:guide},
  extras:{
    'tekle-loose':{person:id,title:'What they asked him to undo',reading:beans,note:'The monks ask a dying man to release everything he has bound. In this version of the story we have to wait for the damage to discover what that includes.'},
    'tekle-nun':{person:id,title:'She asks twice',note:'In the long Life it is a nun who thinks of making a second request. A few leaves later try reconciling the last sentence about the birds with the heading.',
      reading:{source:book,local:[longer,3,4],span:'CIX, opening · CX in full · pp. 231, 234',anchor:page(749),minutes:3,cue:'Read the beginning of CIX through the departure of the frightened company. Pass over the account of the death and funeral. Look at plate CVII. Read the short chapter on Elisha and the fields on file page 759.'}},
    'tekle-flour':{person:id,title:'No flour for the feast',note:'There has been a famine. Today she is grieving for a very particular thing that she can no longer do.',reading:child},
    'tekle-cowl':{person:id,title:'Father, give me what you have',note:'See who receives the gift the second time. Then listen to the short life today and the trace of an old argument about precedence.',
      reading:{...lake,minutes:6,second:{source:brief,span:'Later career · the return to Shewa',anchor:atLake,cue:'Read the paragraph beginning Eventually. Who receives the clothes on the way home?'}}},
    'tekle-panther':{person:id,title:'The third panther',note:'Before you get to the extraordinary lack of fear, notice what Tekle thinks is wrong with the way three animals eat.',
      reading:read(19,19,2,372,'pp. 372–373 · before the nun falls ill','Read from the end of the victory over the adversary through the disciples’ astonishment. Stop before the account of drawing water.')},
    'tekle-table':{person:id,title:'Whoever woke first',note:'Who is at work, who takes the decisions, who gets a place at the table? Follow the people coming back from the fields all the way to prayer in the night.',reading:teams},
    'tekle-abel':{person:id,title:'An instruction set aside',note:'A man has just found a teacher. Almost the first thing he does is decline to take his advice. Whose judgement about this do we have to trust?',reading:men},
    'tekle-afraid':{person:id,title:'One more fear',note:'With all that we have been told about the old man’s mastery of fear, there is something extraordinary in the word he can say to Christ at the end.',reading:dying},
    'tekle-water':{person:id,title:'A cup of cold water',note:'In their account of a pilgrimage the teachers of the Ethiopian Church ask us to read three verses. The word they use for the promise made to the saint is covenant.',
      reading:{source:feast,span:'The feast · last three paragraphs',minutes:3,anchor:atFeast,cue:'Begin with the covenant at the end of the account, just before the prayer for unity. The calendar of feasts is in the preceding paragraph.',
        second:{source:'towns',span:'Matthew 10:40–42',anchor:'48010040'+at('Whoever receives you receives me'),cue:'Read to the end of the chapter. Try naming all those who receive something in these verses.'}}}
  },

  people:[{
    id,name,setting:'Oriental Orthodox',community:church,dates:'13th century – c. 1313',century:13,place:'Shewa, Lake Hayq and Tigray · Ethiopia',region:'Ethiopia',art:artist,
    aliases:['Abune Tekle Haimanot','Täklä Haymanot','Takla Hâymânôt','Takla Haymanot','Tekla Haymanot','ተክለ ሃይማኖት','Feshha Seyon'],
    states:['Priest','Monastic','Teacher','Missionary','Founder'],themes:['Creation','Manual labour','Discernment','Fasting','Fear','Intercession','Death','Hospitality'],
    recognition:[['Oriental Orthodox',syn,'Ethiopian Orthodox Tewahedo Church · 24 Nehasse for his death. Open at file p. 716. Mahibere Kidusan also gives 24 Tahesas for his birth and a monthly remembrance on the 24th.','page=716']],
    discovery:'A nun by his deathbed has already asked for forgiveness. Now she thinks of something else that depends on his word. The birds ought to be allowed to eat.',
    title:'Who was here first?',extended:true,
    scene:'The monks have put in beans, onions and leeks. The rats and mice are delighted. The old man asks the monks to consider who has moved in on whom.',
    question:'Who can afford to be generous with the harvest?',
    reading:{source:book,local:[longer,0,2],minutes:4,span:'Chapter CIV, pp. 219–221',anchor:page(717),cue:'Watch the hands. In the painted leaf between the pages you can see the moment when the argument changes. Stay to the end of the chapter, just before the old man goes back into solitude.'},
    sections:[
      ['The boundary of the field',
        'In the painting it is hard to say who is reaching for whom. The animal has hold of the woman’s wrist. Her fingers are open, the old man’s palm turned towards her. Some of the smaller creatures have been painted in the space between the two human faces. Their freedom depends on what happens in the next few lines.',
        'There is enough food for the animals to become a serious nuisance. To the disciples the ground was waste. They seem to have made the first useful thing on it. Tekle grants the ground a history before their arrival. The creatures were living there. Like the men in the fields they have flesh and blood to feed.',
        'Then the widow is hurt. There is a danger in a spiritual father getting to decide on behalf of a woman how much pain she ought to be willing to bear for the sake of his love of animals. Here the monks run to help her. Tekle’s protection is extensive. All the animals suffer for the act of one. In the last paragraph even the domestic animals can sleep safely in the open.',
        'Take the other version of the story now, in [What they asked him to undo](#/read/tekle-loose). The people who live by their hands are the ones who ask him to release everything his word has bound. The beans go in quantities that defy imagination. He hears the farmers out. The release, granted only a moment ago, has to give way to a new command. He ends by forbidding the people to exterminate the creatures. They still have the prior claim.'],
      ['The pupil’s gift',
        'The Ethiopian Church remembers the priest’s son from Shewa as the founder of the house later called Debre Libanos. The community became so important that its superior stood among the foremost leaders of the Church. Stories from his life were still being written and rewritten long after his death, probably about 1313.',
        'At least three Lives survive. The Waldebbâ version may be the earliest, from the first half of the fifteenth century. We have the short book here in full. Another account is associated with Lake Hayq. The long Life from Debre Libanos, the source of our opening chapter, probably took shape about 1515. An eighteenth-century manuscript gives us the pictures. None of these is a diary kept in the fields.',
        'Take [the two visits to the monastery on the lake](#/read/tekle-cowl). Iyasus Mo’a gives Tekle the clothing of an ascetic and keeps him for nine years. When Tekle comes back from Debre Damo wearing something new, the older man wants what he has brought. For once, he says, his son can be a father to him. Tekle gives him the cowl.',
        'A short life published by the Ethiopian Church’s Sunday School department has Tekle receive the full habit on the return visit. The writer reports the historian Taddesse Tamrat’s suspicion that a claim to seniority on the part of the monastery at Hayq is at stake. The Synaxarium, the book of saints for the days of the year, gives the cap and cloak to the older man. There is a real question here for someone whose business it is to teach. What can the pupil bring home that we could never have given him?'],
      ['Who wakes whom',
        'In the short Life the initiative for farming comes from the disciples. The fruit on the trees no longer goes round. They ask for permission, cultivate the ground without oxen and choose a steward. Then the writer calls for the attention of the monks in his audience. Women are going out to work with the men. They are coming home together. They have places at the same table.',
        'He asks his hearers to believe that men and women could also sleep side by side in the innocence of children. Prayer has bound the adversary. There are other Ethiopian stories in which life under the same roof is hotly disputed. It would take a great deal more than these pages to say how particular monks and nuns lived. No one should be asked to put the story to the test.',
        'Listen to [what happens on waking](#/read/tekle-table). The first one awake calls the other to prayer. The author goes to the trouble of saying it both ways. For that moment in the dark either person can give what the other lacks.',
        'The longer Life goes on to tell how Tekle inspected faces by lamplight and beat the people he found without tears. He wanted them spared the weeping of the world to come. The story places that fear very close to the offering of the Eucharist. It is possible to take repentance as seriously as this writer does and to recognise a beating as an abuse of authority. Even a lamp held close to a face cannot show a change of heart.'],
      ['Two visitors',
        'The most alarming visitor to the desert offers his obedience. He says he can go hungry as easily as he can eat and knows a place with plenty of water and land for crops. It sounds like an answer to the community’s difficulties. We have been warned in advance that he is Satan.',
        'Another arrival, [Abel](#/read/tekle-abel), comes with the gold of his rank about his neck. He sets aside a direct instruction to eat with his brothers. Tekle recognises in this refusal the work of the Holy Spirit. We have had advance notice about Abel too.',
        'The two decisions cannot be made by looking for the harder practice. The writer lets us share a knowledge of the visitors which no one should assume when faced with a person refusing food. The brothers do well to seek help. The injunction given to the whole community, a little further on, puts especial weight on love for one another.',
        'There is an even stranger turn near the spring. A nun comes back ill each time she goes to draw water. Listen to the being who has seized her. A few lines later he is described as a young man. By the end he has come to serve the brothers. At what point, reading it, did you think there might be a future for him? What became of the nun?'],
      ['The one who is afraid',
        '[The panthers](#/read/tekle-panther) used to lie at his feet. In the Life he tells the disciples that the servants of sin tremble at the sound of these animals. At the very end, face to face with Christ, [he has to admit that he too is afraid](#/read/tekle-afraid). The prospect of the soul leaving the body makes him weep.',
        'His body has been the scene of a most terrible struggle. The short Life describes the loss of a foot after years of standing in prayer, the longer one a further seven years standing on one leg. The writers tell of years without water. They want the preaching of an apostle and the suffering of a martyr to meet in the one person. There is nothing here to attempt.',
        'There is something to hear. To the man who has gone without drink Christ promises water for other people. A person who writes his story down can share in the promise. Teachers of the Ethiopian Church put the pilgrimage to his tomb beside the promise of Jesus about receiving his disciples. At the end of that saying [a cup of cold water](#/read/tekle-water) changes hands.',
        'And what is promised to the man who is afraid? A great company will come and meet him. The Father, the Son and the Holy Spirit will rejoice at his arrival. The writer risks saying something quite intimate about the life of God. One particular old man, coming through death, will give God joy.',
        'At the deathbed in the long Life [a nun asks for forgiveness](#/read/tekle-nun) and then for release for all that is bound. The mouths of the birds will open again. In the painting a little later in the book, while the monks are settling the question of who is to succeed Tekle, the creatures are already at work in the fields.']
    ],
    response:'Think of a place where you enjoy the fruit of someone else’s labour. Ask the person who does the work what is being lost or wasted there. A good use of your hands may suggest itself.',
    books:[wal,longer],deeper:[wal,'Read the second account of what happened in the garden. Then try the whole short Life, beginning with the parents who cannot keep a feast.','tekle-loose'],
    next:['john-valamo','From the animals at the edge of the garden to a white hare in a letter from Finland. How much of a monk’s attention is free for the creature?'],
    evidence:[
      [book,'CIV, pp. 219–221. The chapter heading adds wheat to the crops specified in the story.',page(717)],
      [book,'Plate CII, after f. 153r. Look at the direction of the saint’s hands and the space above the ape.',page(719)],
      [shelf,'The manuscript behind the colour plates, including the illustrations around ff. 152–153.'],
      [first,'pp. 382–383, beginning with the gathering of the brothers. The father’s last orders address both sides.',file(382)],
      [brief,'Early life and Later career. Note the place names and the change from Debre Atsbo to Debre Libanos.'],
      [notes,'p. 140, n. 10 on three versions, their likely dates and the uncertainty over Hayq.',page(5)],
      [hist,'pp. 305–306 on the limits of the sources for his period. See the approximate dates across the foot of p. 305 and the top of 306.'],
      [first,'pp. 362–364. The two gifts, with the long stay in between.',file(362)],
      [brief,'The return to the lake and the interpretation attributed to Taddesse Tamrat.',atLake],
      [syn,'Nehasse 24, third page. Look for the cap and cloak just before he returns to Showa.',page(718)],
      [first,'pp. 374–375. The diminished supply, fellowship of the Spirit and the words to the monks.',file(374)],
      [book,'CIII, pp. 218–219, from the shared bed through the examination of the faces at the Offering.',page(715)],
      [hist,'pp. 306–307 and 317–318, especially the different story about the steward Anoréwos on p. 317. The author’s explanations of the custom are conjectural.',page(13)],
      [first,'pp. 373–374. What Budge renders as baptize, first of the nun and then of a young man.',file(373)],
      ['tekleWater','The list of uses distinguishes sacramental and other settings for blessed water.'],
      [first,'pp. 370–372. A visitor offers himself. For the prayer in the cell see p. 371 n. 1.',file(370)],
      ['teklePsalm','Compare verse 20 for the cry for help which Budge refers to 22:19.'],
      [first,'pp. 378–380. The nobleman and his companion, Tekle’s first response, and the rule for all.',file(378)],
      [first,'pp. 373–374. The change of name and the new place in the community.',file(373)],
      ['tekleOne','VIII on the unrepeatable character of sacramental baptism.',at('One Baptism')],
      [first,'pp. 372–373. Two stronger animals rob a third.',file(372)],
      [first,'pp. 380–382. The window, those who will be given water and the second conversation with Christ.',file(380)],
      [book,'CV, especially p. 223 on the years after the loss of the leg and the parallels with prophets, apostles and martyrs.',page(727)],
      [feast,'Monthly and annual feasts, pilgrimage, the covenant and a prayer for unity.',atFeast],
      ['towns','Matthew 10:40–42. Read the verses invoked in the account of his feast.','48010040'+at('Whoever receives you receives me')],
      [book,'CIX, p. 231, the nun’s two requests. For the picture and the rather different report after the burial see plate CVII and CX, p. 234.',page(749)]
    ]
  }]
} satisfies Batch
