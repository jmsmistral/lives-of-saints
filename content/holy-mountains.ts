import {oca,s,webText,type Batch} from './batch.ts'
import type {GuidePart,Reading} from './model.ts'

const id='ioannikios'
const bk='holy-mountains'
const title='The confessor of the Holy Mountains'
const compiler='Nikodim (Kononov) of Belgorod, compiler'
const lavra='Holy Dormition Lavra, Sviatohirsk'
const catechism='The Orthodox Faith II · Worship, The Sacraments. Orthodox Church in America.'
const rus='ioRus'
// The 33 body paragraphs in the electronic February volume, in order.
// The Roman numbers in the reading copy are editorial. The original has none.
const starts=[
  'Иеромонах Иоанникий родился в 1823 году, и при святом',
  'Подрастая, на 16-м году жизни, Трофим задумал идти в',
  'Отец Иаков привел его к себе в келью, накормил, приодел',
  'Получивши благословение матери и взяв увольнительный',
  'Сперва довольно сурово обращался с ним отец Феодосий',
  'Проходя таким образом новоначалие свое пред глазами',
  'В 1850 году указом Харьковской Духовной Консистории',
  '1850 года 21-го октября скончался духовник иеромонах',
  '1854 года 2-го апреля, по указу Святейшего Синода',
  'По рукоположении во иеродиакона, отец Иоанникий начал',
  'спустя после этого события',
  'Устроив скит на святом месте, с церковью ему соименного',
  '1859 года 12-го октября скончался настоятель',
  'Жизнь отца Иоанникия текла мирно и тихо в скиту',
  '1864 года 24-го августа рукоположен был он во',
  'Вообще во все время своего духовничества, отец',
  'Кроме постоянного духовничества в самой обители',
  'Вот некоторые случаи, весьма замечательные, которые',
  'В другой раз привезли меня к больной женщине: вхожу в',
  'По соседству Святогорской пустыни проживал',
  'Чувство сострадания к больным и страждущим было',
  'Однажды приведен был к нему громадного роста мужчина',
  'Не только взрослые, но очень часто и дети приводимы',
  'Не от одного беснования действенны были молитвы отца',
  'Сострадательный ко всем, о. Иоанникий всегда готов был',
  'Замечательною чертою в характере о. Иоанникия была',
  'Со смертью братского духовника иеромонаха Киприана',
  'Очень часто бывал он посылаем настоятелем по делам',
  'В келии у него было очень просто: несколько икон',
  'Осторожный сам в отношении проявлений мира духовного',
  'К общей болезненности его присоединились и разные',
  'Да, близится мое время, видимо близится',
  '1-го февраля после вечерни посетил его настоятель, о'
]
const at=(n:number)=>webText(starts[n-1])
function passage(a:number,b:number,minutes:number,cue:string):Reading{
  return {source:rus,span:'10 February · '+(a===b?'paragraph '+a:'paragraphs '+a+'–'+b),minutes,cue,anchor:at(a),local:[bk,a-1,b-1]}
}
const boy='First attempts at a vocation'
const wood='In the Holy Mountains'
const door='At the doors of the sick'
const rest='In the company of pilgrims'
const last='A few requests'
function stop(movement:string,title:string,from:number,to:number,t:number,cue:string,pause:string,skip?:[string,string]):GuidePart{
  return {movement,title,reading:passage(from,to,t,cue),pause,skip}
}
const winter='The elder asks his friends to remember three people. Read to the burial.'
export default {
  sources:{
    [rus]:s(title,compiler,'Духовник Святогорской Успенской пустыни иеромонах Иоанникий. Жизнеописания Отечественных подвижников благочестия 18 и 19 веков. February, 10th, item 11. Azbyka, electronic transcription. Read in English here. The last note cites Dushepoleznoe chtenie for 1882.','https://azbyka.ru/otechnik/Nikodim_Belgorodskij/zhizneopisanija-otechestvennyh-podvizhnikov-blagochestija-18-i-19-vekov-fevral/11','Free','Russian'),
    ioVolume:s('Жизнеописания Отечественных подвижников благочестия · Февраль',compiler,'Azbyka. Preface and contents of the February volume. Open item 11 for the confessor. Item 9 is a different Ioannikios.','https://azbyka.ru/otechnik/Nikodim_Belgorodskij/zhizneopisanija-otechestvennyh-podvizhnikov-blagochestija-18-i-19-vekov-fevral/','Free','Russian'),
    ioPress:s('Никодим (Кононов)','Orthodox Encyclopedia','The section on his literary work, including A. V. Pigin on the Lives arranged by the calendar, published 1906–12 by the Russian monastery of St Panteleimon on Athos.','https://www.pravenc.ru/text/2565560.html','Free','Russian'),
    ioEng:s('Saint Ioannikios, Father Confessor of the Dormition Holy Mountain Hermitage',oca,'The commemoration for 10 February. A long English version of the Life, with the glorification added. No translator is credited on the page.','https://www.oca.org/saints/lives/2026/02/10/100383-saint-ioannikios-father-confessor-of-the-dormition-holy-mountain'),
    ioSong:s('Troparion for Saint Ioannikios',oca,'10 February · Tone 8. A short hymn in English.','https://www.oca.org/saints/troparia/2026/02/10/100383-saint-ioannikios-father-confessor-of-the-dormition-holy-mountain'),
    ioThere:s('Преподобный Иоанникий Святогорский (1882)',lavra,'Account at his own monastery with dates of ordination and glorification.','https://svlavra.church.ua/ru/sobor-prepodobnyx-otcev-svyatogorskix/prp-ioannikij-svyatogorskij-1882/42/','Free','Russian'),
    ioFathers:s('Собор преподобних отців Святогірських',lavra,'The common commemoration of the fathers of the monastery. For Ioannikios see no. 11 in the list.','https://svlavra.church.ua/sobor-prepodobnix-otciv-svyatogirskix/4/','Free','Ukrainian'),
    ioTobias:s('Воспоминания моего прошедшего','Archimandrite Tobias (Tsynbalov)','Part one. Memoir on the site of the Lavra, with modern notes. See the description of Ioannikios and note 15 for another birth year and the entry in the 2008 Sviatohirsk Paterikon, vol. I, pp. 281–334.','https://svlavra.church.ua/ru/istoriya/publikacii/arxivnye-dokumenty/zapiski-arximandrita-tovii-cynbalova-vospominaniya-moego-proshedshego-chast-1/46/','Free','Russian'),
    ioDirection:s('The Holy Spirit and Personal Guidance',oca,'Questions and Answers · Daily Life. A pastoral answer to a question about knowing the difference between God’s guidance and one’s own wishes.','https://www.oca.org/questions/dailylife/the-holy-spirit-and-personal-guidance'),
    ioConfess:s('Penance',oca,catechism,'https://www.oca.org/orthodoxy/the-orthodox-faith/worship/the-sacraments/penance'),
    ioAnoint:s('Holy Unction',oca,catechism,'https://www.oca.org/orthodoxy/the-orthodox-faith/worship/the-sacraments/holy-unction'),
    ioCloth:s('The Image Not Made by Hands',oca,'The commemoration on 16 August. A traditional account of the face on the cloth.','https://www.oca.org/saints/lives/2026/08/16/102304-translation-of-the-image-not-made-by-hands-of-our-lord-jesus-chr'),
    ioMatthew:s('Matthew 17','New American Bible, Revised Edition','US Conference of Catholic Bishops. For the textual variant about fasting see the note on 17:21.','https://bible.usccb.org/bible/matthew/17')
  },
  art:{
    ioRiver:{file:'ioBank.jpg',size:[1021,958],title:'The monastery of the Holy Mountains',maker:'Photographer unidentified',date:'before 1917',collection:'Sviatohirsk, Ukraine · Wikimedia Commons',alt:'A pale photograph looking down past a bell tower to a bridge and a river, its two arms curving round the wooded land.',licence:'Public domain',url:'https://commons.wikimedia.org/wiki/File:%D0%A1%D0%B2%D1%8F%D1%82%D0%BE%D0%B3%D0%BE%D1%80%D1%81%D0%BA%D0%B0%D1%8F_%D0%9B%D0%B0%D0%B2%D1%80%D0%B0_001.jpg',checked:'2026-12-26'}
  },
  books:{
    [bk]:{title,by:compiler,genre:'Life',abridges:'spiritual-son',art:'ioRiver',scope:'The full February entry · a shorter form of the earlier Life · about 9,600 words in English',
      note:'A novice’s voice shakes over the Jesus Prayer. In a few pages the novice himself will be listening to people’s confessions. Let each penitent complicate the very high estimate the writer has of his discernment. This is an abridgement. Some of what went in the shortening was the voice of a penitent, the man who first told the story. Look for him in the notes here.',
      editions:[
        [rus,'The reading text for this guide, in a new English translation. The link goes to the full Russian Life. Count the long paragraphs from Trofim’s birth. The numbers here correspond to those paragraphs.'],
        ['ioEng','For a second English version, freely available in full. Compare the direction he gives the women, the confidence of the man going home to the Kuban and the difference between a chalice and a case for the sacrament.'],
        ['ioVolume','The collection in Russian. Read its preface before coming back to the first sight of the church on the common.'],
        ['ioThere','A shorter account in Russian. This also gives the circumstances of his veneration at the monastery.'],
        ['ioLocalBiblio','A lead for use in a library. On p. 57, item 437 gives Moscow, February 1907, pp. 129–156. Read the warning about the star on p. 4. This is a catalogue reference. The reading text here uses the electronic edition.','page=57']
      ]}
  },
  guides:{
    [bk]:[
      stop(boy,'On the wrong side of the water',1,1,4,'Begin at Trofim’s birth. Stop at the consecration of the church.','Where is his hand when the church disappears? Which parts of this account could the other villagers check for themselves?'),
      stop(boy,'Who gave permission?',2,2,4,'From the dream to Father Jacob’s new charge. Includes a threat of a beating.','The narrator tells us that the superior is joking. How much reason has the boy to know it?', [bk+'-4','Go on to his journey to Kyiv']),
      stop(boy,'What he wore when he was alone',3,3,4,'Read from the bishop’s chair to the icon of St George. Trofim is bound and punished by his father.','An armchair and a garment, each with its own prohibition. When does his mother give him an object he can keep?',[bk+'-4','Continue at Kyiv']),
      stop(wood,'From the attic to the anteroom',4,5,5,'From his mother’s blessing to confession and absolution. Keep the two rooms in view.','A man is learning to decipher letters and to say a prayer aloud. Which of the two things made his voice shake? Who gave the fear its explanation?'),
      stop(wood,'A needle and a kettle',6,6,3,'Read about the torn cassock and the bedbugs to the estimate of his time as attendant.','It is possible to tell this story with all the interest on the demons. How much of it can you retell as the work of looking after an old man?'),
      stop(wood,'Receiving a cross and a name',7,9,3,'From the decree in 1850 to Ioannikios’s return to the caves.','He has had two new names. Who can remember a small kindness done to him by the man called Timon?'),
      stop(wood,'A guest the hermit never wanted',10,10,6,'Begin at the ordination to the diaconate. Stop when Epiphanius has spoken.','Retell this episode in the order the soldier learnt things. How much of what comes as a surprise to Ioannikios must Leonty already have known?'),
      stop(wood,'One more word from Leonty',11,13,2,'Read the peasant’s errand, the new skete and the change of superior.','In one paragraph we find out what became of the soldier, how he earned his living and how he died. Who will make a use of the wax that he can no longer make of it himself?'),
      stop(wood,'When the face draws near',14,14,3,'Read the account of illness through the last mention of his neighbours.','What response does the voice ask of a man who will go on being ill? Which part of the answer is given to him?'),
      stop(door,'A confessor seeks advice',15,16,4,'From ordination as priest through the paragraph on exclusion from communion.','First count the possible listeners. Then ask who was not there to make the case for the women. How does the judgement made of them square with what comes next?'),
      stop(door,'A call late at night',17,18,5,'The journey out from the monastery, ending with the conversation with the household. Includes a death.','Words on the road and words by a bench. What does it take to convince the priest of the urgency of the call? What detail in the story comes only from the family?',[bk+'-15','Go ahead to the feast of St Nicholas']),
      stop(door,'A woman arranges her hair',19,19,2,'Read the second recollection, until we learn about her child. Includes a death after childbirth.','For the second time the priest finds a person standing. His story allows the woman a reply. Is her explanation enough to alter his judgement of her?',[bk+'-15','Go ahead to the feast of St Nicholas']),
      stop(door,'The repeated visit',20,20,3,'Continue with the account of the landowner and the spoon. Includes a graphic description of cancer.','Why is the priest called again and again if the illness is incurable? What good does the sick man himself seek?',[bk+'-15','Go ahead to the feast of St Nicholas']),
      stop(door,'Disputed work',21,24,9,'From the summer pilgrims to the merchant’s son. Includes violent scenes of exorcism, a report about children and an account of a drinking problem.','The author writes that the struggles usually ended in victory. Where do you get some idea of life afterwards? Notice the difference between the young man’s explanation and the priest’s. Who might have further things to say?', [bk+'-15','Continue with the guesthouse instead']),
      stop(rest,'A messenger from the guesthouse',25,26,4,'From a feast in May to the people working with the monks.','The question comes to the priest second hand. Why does it matter that he takes it to the woman who has already done a good deal for her companion?'),
      stop(rest,'The railway station',27,28,2,'Begin with the death of Cyprian. Read to the last word about his neighbours.','The writer thinks a man can keep his solitude in a carriage full of other people. What kind of attention would that require?'),
      stop(rest,'An answer to a refusal',29,30,4,'Enter the cell with the open books. Read past the words on communion, as far as the comb.','What is the one thing both the man who stays away and the priest who urges him to come can agree about? Who is to make up for what is wanting in both of them?'),
      stop(last,'Two narrow escapes',31,31,3,'Read the accidents at the well and on the railway. Stop as the train goes by.','He attributes the second escape to prayer. Look back over the part played by his body in both accidents. Does a sense of providence require him to forget how thin he has become?'),
      stop(last,'The names he was given',32,33,3,winter,'What did it cost the boy to get from his parents’ home to a monastery? Think of the two names in his request when you read the account of the crowd in his cell.')
    ]
  },
  extras:{
    'io-attendant':{person:id,title:'A cross on a lectern',reading:passage(8,9,3,'Read from the death of Theodosius through the two appointments after Timon receives his new name.'),
      note:'The new attendant is a man in mourning. The account speaks of delight on both sides. Which of the two monks should we call the helper? Another man had lost a father that day. [Read his account](#/read/io-grief), then look back from [another deacon’s account](#/read/io-tuesday) of the hour before the Tuesday Liturgy.'},
    'io-field':{person:id,title:'Four stakes in the grass',note:'Leave aside for a moment the question of the little boy’s reliability. How much of his story could be tested by going out and standing where he stood? What does the whole village already know?',reading:passage(1,1,4,'The first long paragraph in Russian. Read to the consecration of the new church.')},
    'io-rope':{person:id,title:'The tremor in his voice',note:'The young man is learning to read. He is also learning how to bring the day into the presence of God. How different must the same room have seemed to him when the elder let him go?',reading:passage(5,5,3,'Begin when Theodosius leaves something out. End with the absolution.')},
    'io-half':{person:id,title:'Half well',note:'A voice addresses a man who is no longer expected to live. Where does the biographer find an answer to it in the work that follows?',reading:passage(14,14,3,'From the deacon’s life in the skete to the closing mention of his neighbours’ souls.')},
    'io-mirror':{person:id,title:'A scarf at the looking glass',note:'What does the sick woman need to tell him about her preparations for receiving Christ? Consider the difference between the priest’s willingness to serve her and his willingness to believe her.',reading:passage(19,19,2,'The second call to a house, ending with a word about a child. Describes a death after childbirth.')},
    'io-baby':{person:id,title:'An unexpected arrival',note:'The first to help her is another woman. To whom is it important to tell the story of what the child grows up to do?',reading:passage(25,25,3,'Begin as the pilgrims arrive for the May feast. Stop with the letters about the child.')},
    'io-cell':{person:id,title:'On being unworthy',note:'Count the people described as unworthy of communion. Who is left? Consider the place in his account of the help received at the table itself.',reading:passage(29,30,4,'From the few belongings in his cell to the little presents his friends could give him.')},
    'io-nikita':{person:id,title:'Three people to remember',note:'The boy once upset his parents by insisting on leaving home. Look at the favour he now asks his friends. How close to one another will these three people be in prayer?',reading:passage(32,33,3,winter)},
    'io-direction':{person:id,title:'The people who might answer',note:'A different question about the Holy Spirit, from a reader in our own time. Why should I expect to hear anything from someone who has come to me to ask for help?',reading:{source:'ioDirection',minutes:3,span:'The last six paragraphs',anchor:webText('Here discernment is critical'),cue:'Begin with the paragraph on weighing a claim to a new revelation. The example just given was a supposed order to sin on purpose in order to repent. Continue past Holy Saturday to the closing sentence.'}},
    'io-hymn':{person:id,title:'The word the singers keep',note:'Which part of the story would you need to know to pray this hymn? How much of a life can a congregation hold in common if it has only these few lines?',reading:{source:'ioSong',span:'Troparion · Tone 8',minutes:1,cue:'Read the single short hymn. A troparion is a brief chant for the commemoration, here addressed to the saint.'}}
  },
  people:[{
    id,name:'Ioannikios of Sviatohirsk',aliases:['Ioanniki of Svyatogorsk','Ioanikkios','Trofim Averkiev','Trophimos','Іоанникій Святогірський','Иоанникий Святогорский','Timon','Ioannikiy'],
    dates:'1823, according to the Life · died 1882',century:19,place:'Holy Mountains on the Donets, Ukraine',region:'Eastern Europe',setting:'Eastern Orthodox',states:['Monk','Priest'],art:'ioRiver',extended:true,
    themes:['Discernment','Visions','Jesus Prayer','Hospitality','Care for the dying','Confession','Intercession','Spiritual reading','Illness','Eucharist'],
    recognition:[['Eastern Orthodox','ioFathers','Ukrainian Orthodox Church · glorified at Sviatohirsk in 2008 · no. 11 among the fathers'],['Eastern Orthodox','ioEng','Orthodox Church in America · 10 February']],
    discovery:'A man who ran away to a monastery on the strength of a dream. He had some very sharp advice for the women who came to him with stories of visions.',
    title:'When the queue is long',
    scene:'On some days thousands receive communion here. At the lectern a woman has a great deal to say to the priest about her visions. Behind her other people are waiting to confess. The priest takes his difficulty to his own confessor.',
    question:'Whose account of that conversation at the lectern will we never hear?',
    reading:passage(15,16,4,'Begin at his ordination in 1864. Continue to the words about each person’s strength and circumstances. The first paragraph includes what the priest later said of the women.'),
    sections:[
      ['The lock on the church door','As a child Trofim once fell into a stream on the way to church. After that his mother usually left him at home. One Sunday he saw a way of going to church on his own. There was a beautiful building on the village pasture. He went right up to the entrance. As he took hold of the lock he was left standing on the grass.',
        'The story is in Andrei Kovalevsky’s Life of his confessor, published in 1882–83, and in a shorter version in the Russian collection of Nikodim of Belgorod. An old man at a village meeting corroborates something of it. He has seen a church there too. They ask Trofim to take them out and show them the spot. [See what they do there](#/read/io-field) before deciding what you think of the miracle.',
        'There is a difficulty about the date of his birth. The 1882 sketch, the February collection, the monastery account and the English retelling give 1823. A later note to a fellow monk’s memoir gives 1832. A dozen retellings might depend on a single witness. The young man has a second experience, a dream of monks singing. Against his father’s wishes he walks to the Tolshev monastery. He is brought home with his feet tied. It is only after his father’s death that he receives his mother’s blessing to leave home.'],
      ['The eyes of a teacher','After a pilgrimage to Kyiv he came to the Holy Mountains in 1845. He worked in the kitchen and as attendant to an older monk who arranged for him to be taught to read properly. [At the end of the day](#/read/io-rope) he had to say the Jesus Prayer where the older man could hear him. For the young man the time came to feel like being in court. Things presented themselves that he had completely forgotten doing.',
        'Where would a person take that knowledge? Trofim could speak the things aloud to the man already listening to him. Father Theodosius was a priest. He could pronounce absolution. The relief comes at the very end of the paragraph. There is an immense difference between discovering a fault in the presence of someone authorised to speak God’s forgiveness and finding one more thing wrong with yourself alone in a room at night.',
        'The name Trofim gave way to Timon, and Timon to Ioannikios when at last he was clothed in a monk’s mantle. He was ordained a priest in August 1864. The earlier printed Life, by a man who confessed to him, puts the ordination on the 14th, the eve of the monastery feast. So does the monastery. The version in the February collection gives the 24th.'],
      ['An hour before the service','At this monastery the name Ioannikios belonged to two men in succession. One is better known as John the Recluse. He received the name John in 1852. The other was [his attendant](#/read/io-attendant). A monk called Tobias put their portraits side by side when he wrote his memoir.',
        'On Tuesdays there was an early Liturgy at the church beside John’s cell, cut into the chalk. No bell rang. Tobias used to go an hour early to read aloud to John the prayers of preparation for communion. Sometimes after the prayers the two spoke of their weaknesses. Tobias could ask for advice. He says John had been forbidden by his superior to hear confessions and give absolution.',
        'This is arresting if you have read [the Life of John](#/read/io-candles). There a bishop brings candles of wax and confesses to him in tears. Were the arrangements different at different times? We can hear Tobias make a careful distinction between two things he might have asked from a priest in the space of one hour. In the next paragraph he remembers how the man who served John became a confessor to the brothers and the pilgrims.'],
      ['Who has time for a miracle?','The same writer who records Ioannikios’s debt to a dream tells of the [face which came very close to his own](#/read/io-half) when he was desperately ill. One word about the degree of health he could expect stands between this account and any simple story of a cure. In a few lines the priest is dealing with other people who think something extraordinary has happened to them.',
        'In [the longer account](#/read/spiritual-son-16) the page on which the priest seeks help has an extraordinary footnote about the kindness of Cyprian, the man who gave him this advice. It is possible Ioannikios was right about the temptation to make a display of holiness in the very place where one comes to confess sins. He had reason to care about the people still in the queue. And he knew how to ask another man’s advice. But how did either man know what any one of these women needed to tell him? We have only his report of their objection. They found another priest.',
        'His own memory of [a young mother at a looking glass](#/read/io-mirror) gives us some reason to be cautious about his first impressions. This, too, is something a Life can preserve for the Church that honours him.'],
      ['What he most often recommended','Begin at [the books strewn about his cell](#/read/io-cell). Try to think of a table where your host knows how much you lack and sets the meal before you for that very reason. In his account of the Eucharist, Christ gives himself. The person who comes to the table is changed by union with him. Even the first stirrings of a desire for help have a place in the preparation.',
        'For someone afraid of being unworthy he could sound very stern. His rebuke about laziness cannot tell a reader today why they might be afraid or whether they should receive communion. Here is a question to take to a priest who can listen and ask another question in return.',
        'His last request takes us a long way back. The two people he asks to have remembered with him are the mother who left him at home on feast days and the father who took him out of the monastery. [He gives their names](#/read/io-nikita).'],
      ['The saucer and the pot','Early in his training someone wanted to know what Trofim would do left alone with a saucer of honey. His teacher set it out and went away. It was still there when he got back. He could be trusted.',
        'Much later, in the monk’s own room, there is [a little pot of honey beside the lamp](#/read/io-honey). In the version of the story that reached the February calendar the lamp is still burning but the honey is gone. A reader might have learnt the lesson about abstinence and never known what else could be done with honey.',
        'Kovalevsky has to ask. The priest will send for one of the singers so that the two of them can sing the service for the dead. The honey stands in for the grain offered in church. He speaks of the comfort he takes in being with his dead in prayer. His claim is a great one. We might allow that this act of memory would keep him close to those he loved. He believes it possible even now for them to be in one another’s company before God.',
        'When [the telegram arrives](#/read/io-telegram), the writer is too ill to make the journey to the grave. He sends us, at the end of his book, the words of a prayer. The men who could sit together against the wall of the church now have neither that wall nor so much as a railway compartment in common. Could they still be praying together?'],
      ['The names that stay','Archimandrite Tobias, the man who read to John, kept notes about himself. He wanted to glimpse the providence of God along his way. He hoped to see himself improve a little from one day to the next. The writing gave him pleasure at the time. He confesses that he forgot to go back to it.',
        'Much further on in [his memoir](#/read/io-goodbye) we hear of a notebook for another purpose. Leaving home for the monastery, the boy was given a farewell dinner. His neighbours asked for his prayers. On arrival he wrote down the names of all who had come to see him off. By the time he wrote his memoir he had grown old. He was still remembering them.',
        'In Christian prayer one can bring a person before God who knows that person from all eternity. What could all those years of repeating a name add to the knowledge of God? At least this singular thing has happened. A person who said goodbye at dinner has gone on coming to the monastery for a lifetime in the prayer of a friend.']
    ],
    response:'If someone has asked to speak to you in confidence, make room for their account before offering your explanation. If you are out of time, say so and make a place for the rest of the conversation.',
    evidence:[
      [rus,'The village meeting, then the dream and departure. Our divisions I–III follow the first three paragraphs.',at(1)],
      ['ioPress','Dates of publication, 1906–12, under the account of his literary work.',webText('Построенный по календарному принципу')],
      ['ioThere','Birth, two ordinations, glorification and the present commemoration of 10/23 February. Russian.'],
      ['ioTobias','Tobias’s preface is dated 22 April 1915. See the short recollection of the priest and modern note 15 for the year 1832. Russian.',webText('происходил из крестьян, начало полагал')],
      ['ioEng','The opening, the date of ordination as priest and the women who went elsewhere. For the account of illness look for the icon of the Holy Napkin.'],
      [rus,'Arrival at the monastery and prayer with Theodosius, IV–V. The changes of name come at VII and IX.',at(4)],
      ['ioConfess','Confession, absolution and the place of the priest.'],
      [rus,'The icon, the two priests and the women, XIV–XVI. Notice the turn into his own voice.',at(14)],
      [rus,'Two calls to the dying, XVII–XIX. In both accounts he tells us what he thought at the time.',at(17)],
      [rus,'The last of the long speeches, XXIX, and what the reader is told about dreams in the next paragraph.',at(29)],
      [rus,'The final request, vigil and burial. His parents’ names are also in the very first paragraph.',at(32)],
      ['ioFathers','Commemoration at the Lavra. Scroll to no. 11 in the Ukrainian list. See also 24 September for the common celebration.'],
      ['ioSong','For the substance of his commemoration in an English-speaking church, listen for the request at the end.'],
      ['ioSonA','Kovalevsky at the outset on his relationship with Ioannikios, what he knew from the archive and the year of birth, p. 453.','page=453'],
      ['ioSonA','Ordination on 14 August, then the conversation about the women, pp. 480–482.','page=480'],
      ['ioTobias','The hour, the prayers and the prohibition. Read through the next paragraph.','_ednref14'],
      ['ioJohnA','John’s appointment on p. 331 and the bishop’s visit on p. 401.','page=449'],
      ['ioCyprian','The entry on Cyprian (Manko) quotes the episode of the waiting penitents. Compare its reference with the earlier printed account.'],
      ['ioYear','The section on the burial ground names the four confessors, including both priests in this conversation.',webText('Из братии монастыря здесь были погребены')],
      ['ioTobias','The intention to reread the notes in the preface and the book of names at the farewell.',webText('Дождавшись праздника Рождества Христова')],
      ['ioMemoIntro','Svetlana Merenkova on the writer, his dates and his manuscript.'],
      ['ioSonB','The burial beside Cyprian, and the telegram which came to Kovalevsky when he himself was ill, p. 68.','page=68'],
      ['ioIndex','The two-part biography, listed in 1882 III and 1883 I.',webText('Духовник Святогорской Успенской пустыни иеромонах Иоанникий')],
      ['ioSonA','The things Theodosius leaves out · p. 461.','page=461'],
      ['ioSonB','The seat by the wall, the open books, the honey and the singer · pp. 50–51.','page=50'],
      [rus,'Compare the two descriptions in V and XXIX. Here the lamp is followed at once by the words about communion.',at(29)],
      ['ioWheat','The offering of grain in the memorial service.',webText('In addition to the Liturgy, kollyva')],
      ['ioSonB','Travelling together in the winter · pp. 61–62.','page=61']
    ],
    books:[bk,'spiritual-son','sviatohirsk-tobias','sviatohirsk-paterikon','sviatohirsk-john','sviatohirsk-herman'],deeper:['spiritual-son','Start with the honey. Then take a seat by the wall and meet the man who asked what it was for. The longer Life lets us listen to the visitor as well as the monk.','io-honey'],
    next:['teresa','Let a woman questioned by her confessor describe what she can and cannot put into words. Teresa was asked to write at length about her prayer.']
  }]
} satisfies Batch
