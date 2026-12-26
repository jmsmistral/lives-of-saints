import {s, sequence, webText, type Batch} from './batch.ts'

const id='john-valamo', name='John of Valamo', title='Christ is in Our Midst · Letters from a Russian Monk'
const book='valamo-letters', guide='valamo-life', church='valamoFinnish', m='Valamo Monastery', e='valamoEnglish'
const p='Metropolitan Panteleimon', bio='Жизнеописание старца · Life of the elder', life='valamoRussian'
const rud='Письма о духовной жизни', ru='valamoLetters', pre='valamoIntro', site='valamoEn', war='valamoWar', ai='valamoPress'
const em='Esther Williams, tr. St Vladimir’s Seminary Press, 1980, second printing 1996. Google Books. Pages offered may vary by country and with use.'
const preview=(n:number)=>s(title,name,em,'https://books.google.com/books?id=D_Kl5JJuZ64C&pg=PA'+n,'Preview')
const edition='Second, enlarged edition, Trinity Lavra of St Sergius, 2014. Azbyka.'
const home=webText('У нас портной работал шубы')
const pies=webText('Мой дух соединился с вашим духом')
const forty=webText('К стыду моему, живу я в монастыре уже сорок восемь лет')
const work=webText('Я хожу на работу после обеда на два часа дрова рубить')
const end=webText('Писал я тебе раньше, что отец Тарасий ничего не говорит')
const note=webText('О состоянии монастырского хозяйства на первых порах')
const hours=webText('Работа начинается с 6 утра')
const picture='valamoHouse', critical=webText('Мой старец, отец Тарасий, книгу не дал мне')
const opening=webText('Сегодня праздник – вход во храм Пресвятой Богородицы')
const directions='The expanded Russian text names Yulia and Elena. Start at their greeting just below [21.11.1946]. Stop above 06.12.1946.'
export default {
  art:{
    [picture]:{file:'fiNewPic.jpg',size:[1003,755],title:'The old church at New Valamo',maker:'Paju',date:'Spring 2010',collection:'Heinävesi, Finland · Wikimedia Commons',alt:'A low white timber church with the light coming through bare branches and firs behind it. A little cross above the ridge of the roof.',licence:'CC BY 3.0 · resized for the page',licenceUrl:'https://creativecommons.org/licenses/by/3.0/',url:'https://commons.wikimedia.org/wiki/File:Vanha_kirkko_Valamon_luostari_1.jpg',checked:'2026-12-26'}
  },
  sources:{
    [church]:s('Pyhittäjä Johannes Valamolainen','Orthodox Church of Finland','Synaxarion, 5 June. The last paragraph gives the date of recognition by the Ecumenical Patriarchate.','https://ort.fi/synaksario/pyhittaja-johannes-valamolainen/','Free','Finnish'),
    [site]:s('Venerable John of Valamo',m,'A memory of the confessor, with galleries of the canonisation liturgy and the procession of June 2019.','https://valamo.fi/en/monastery/venerable-john-of-valamo'),
    [war]:s('Echoes of History',m,'The community at Lake Ladoga and in Finland. See especially the evacuation and the ice road.','https://valamo.fi/en/monastery/echoes-of-history'),
    [ai]:s('Skeemaigumeni Johannes sai osakseen paljon kunnioitusta, mutta myös yllättävää arvostelua','Vladimir Sokratilin','Aamun Koitto, first published 3 June 2024. On the early printing of the letters and criticism among the brothers.','https://aamunkoitto.fi/ajassa/skeemaigumeni-johannes-sai-osakseen-paljon-kunnioitusta-mutta-myos-yllattavaa-arvostelua/','Free','Finnish'),
    [pre]:s(rud+' · prefaces','Vitaly Degtyarev, compiler, and others',edition+' See От составителя and the two prefaces following the history of Valamo.','https://azbyka.ru/otechnik/Ioann_Valaamskij/pisma_valaamskogo_starca/','Free','Russian'),
    [life]:s(bio,p,'In '+rud+', part one. '+edition+' Includes documentation and a closing visit to the village in 2014.','https://azbyka.ru/otechnik/Ioann_Valaamskij/pisma_valaamskogo_starca/1','Free','Russian'),
    [ru]:s(rud,name,'Part two, opening with his blessing dated 5 February 1956. '+edition+' Read by correspondent. Dates in square brackets are editorial.','https://azbyka.ru/otechnik/Ioann_Valaamskij/pisma_valaamskogo_starca/2','Free','Russian'),
    [e]:preview(14), valamoFirst:preview(1), valamoTeach:preview(19),
    valamoT:s(title,name,'Esther Williams, tr. Foreword by Metropolitan Anthony of Sourozh. St Vladimir’s Seminary Press, ISBN 9780913836644.','https://svspress.com/christ-is-in-our-midst-letters-from-a-russian-monk/','Purchase'),
    valamoTitle:s(title,name,em,'https://books.google.com/books?id=D_Kl5JJuZ64C&pg=PR3','Preview'),
    valamoPaavali:s('Valamon vanhuksen kirjeitä',name,'Translated by Archbishop Paavali. Valamon luostari, 9th ed., 2021, 256 pp. Sacrum.','https://sacrum.fi/kirjat/hiljentyminen-hengellinen-kirjallisuus/hengellinen-kirjallisuus/valamon-vanhuksen-kirjeita','Purchase','Finnish')
  },
  books:{
    [book]:{title,by:name,genre:'Own words',scope:'Letters of spiritual counsel · overlapping selections',art:picture,
      note:'Try nos. 1, 13 and 16, leaving room for the other side of the correspondence. What had each person asked him? Then read each letter again for the news about his own day. A piece of advice can change considerably in the passage from one household to a printed page.',
      editions:[
        ['valamoT','For a copy in English. Keep the opening letter within reach when a later demand sounds too much for you.'],
        [e,'Sample the letter about the parcels. Read across pp. 14–16.'],
        ['valamoTitle','The title leaf and publication details in the preview.'],
        [ru,'Use the expanded Russian volume for the names, missing passages and the exchanges over publication. The address to his readers at the head of the collection is a little autobiography.',home],
        ['valamoPaavali','The Finnish book contains 117 letters. Use dates and topics to compare the selections.']
      ]},
    [guide]:{title:bio,by:p,genre:'Life',scope:'Complete biography · in Russian, with the additions of the 2014 edition',art:picture,
      note:'Open beside the letters. There is a good deal here of a northern monastery’s dependence on deliveries, changes of government and the hard-won consent of its members. Much of the portrait comes from papers kept by a woman who lived in Helsinki.',
      editions:[[life,'Read the biographical part through the return to Gubka. Allow extra time for the correspondence from the Arctic.'],[pre,'Turn here for the history of the collection and the gift of nearly three hundred letters.','0_5']]}
  },
  guides:{
    [guide]:[
      ...sequence(life,'From Gubka to the Arctic',[
        ['Who will go?','Детство и юность through На Валааме и в Петербурге',19,'Begin with the village and read to the archbishop’s consent of October 1921. Hyacinth (Иакинф) is John’s monastic name here.','Which details of the young man’s character can a note on the back of an icon supply that an official letter cannot?','1_1'],
        ['The hour he took off','Монастырь преподобного Трифона and the first part of Настоятельство',28,'Read the history and carry on through the entire letter of 28 March 1922. Stop just above the report of 4 June. The narrator uses a period Russian name for the Sámi. Listen for whose account of the country this is.','What has to happen in the working day if the brothers are actually to be free for Vespers?','1_3'],
        ['On the third day','Настоятельство · from the report of 4 June 1922',22,'Begin at О состоянии монастырского хозяйства. Read through the confrontation of October 1924 and the eventual return to Valamo.','Try to tell the story of the departure from the point of view of the man sent for a horse. How much would he have known?',note]
      ]),
      ...sequence(life,'A door with a picture on it',[
        ['A guest from the city','В Предтеченском скиту and Зарождение дружбы',11,'Begin on the island of St John the Forerunner. Stop after Elena’s first visit, before Новый Валаам.','How does a woman come to know an elder whose island she may not visit?','1_5'],
        ['Two monks, two eyes','Новый Валаам through Воспоминания об игуменах',12,'Take the three chapters on the new home, his cell and the abbots. Remember which way the drawing on the door faces.','Who might see it on the way out after confession? Who else will see it many times a day?','1_7'],
        ['A test for a dream','Монастырские будни and О необычном',13,'Read from physical labour through the exchange that needs an interpreter. Stop before Задушевная беседа.','Why might an event happening several times fail to put it beyond doubt? What does the biographer risk by telling the stories that follow?','1_10'],
        ['Which kind of father?','Задушевная беседа and Наставник скорбящих',12,'Begin in the garden with Sergei Bolshakov. Read through the short prayer at the close of the second chapter.','Look back from the difference between ordination and a gift of guidance to the advice about attempting something great.','1_12']
      ]),
      ...sequence(life,'The other end of a letter',[
        ['The supply of medicine','Духовное родство and Другие духовные чада',13,'Read from the friendship with Elena to the end of the accounts of his other correspondents.','Try drawing the lines of material support between these people. Which way does spiritual help travel?','1_14'],
        ['A summer missed','Елена Акселевна в Новом Валааме and Отец Иоанн в Хельсинки',8,'Start with the holidays. Stop at the end of the visits in Helsinki, before the heading on Russia.','One woman stays with her mother. Another refuses money to a stranger. Where can each of them see further than John?','1_16'],
        ['The limits of loyalty','Настоящее Православие – в России and Как же не ехать на родину?',10,'Read through the departure of some of the brothers for Russia. Find the image from the cell door again in the letter of 28 August 1954.','John wants to defend a suffering Church. Does he now presume to see what is in someone else’s eye?','1_18'],
        ['Who should read these?','«Письма валаамского старца»',9,'Read the chapter on publication, including the captions and the objections, to the heading Свеча жизни догорает.','Who took on the work that the old man’s hands could no longer do so well?','1_20'],
        ['The question asked twice','Свеча жизни догорает to На родине отца Иоанна',11,'Read the last three chapters. Go beyond the funeral and the photograph of his handwriting to the Liturgy of the return in 2014. Stop before Примечания.','After all the questions people have asked him, what does the novice want to know when he comes to the door?','1_21']
      ])
    ]
  },
  extras:{
    'valamo-hunger':{person:id,title:'The lines between',note:'Find the two paragraphs missing between the dragon and the walk on p. 15 in English. One mentions the little loaves used in the Liturgy, the other a problem with his stomach.',
      reading:{source:ru,span:'To Yulia and Elena · [21 November 1946]',anchor:pies,minutes:5,cue:directions}},
    'valamo-begin':{person:id,title:'The danger of hurrying',note:'What if the desire to do everything before the time is up is already disturbing the prayer?',
      reading:{source:'valamoFirst',span:'Letter 1 · 4 August 1939, p. 1',minutes:2,cue:'Read the first two paragraphs, ending with his advice about haste. Stop before the news from the monastery.'}},
    'valamo-hour':{person:id,title:'Who can give an hour?',note:'The monks can be exhorted to go to Vespers. Or the abbot can put away an hour of their work.',
      reading:{source:life,span:'Настоятельство · 28 March 1922',anchor:hours,minutes:2,cue:'Start at Работа начинается с 6 утра. Take the one paragraph through the wheel rolling towards eternity. Look at the time of the first service in the morning.'}},
    'valamo-work':{person:id,title:'A woman on her way to South America',note:'An elder tells a woman with a familiar job about the Jesus Prayer taking root in a traveller. He proposes that he and his reader should follow her example. It matters that he thinks the work has become second nature.',
      reading:{source:ru,span:'To Elena · 20 December 1947',minutes:2,anchor:work,cue:'Begin with the two hours chopping wood, Я хожу на работу. Read through the blessing for her and her mother, just above 23.12.1947.'}},
    'valamo-guide':{person:id,title:'A guide will have to know',note:'John mistrusts the teacher who has only read books. What can you safely take from this one?',
      reading:{source:'valamoTeach',span:'Letter 16 · pp. 19–21',minutes:5,cue:'Read from his startled reply to the request for instruction through the fig tree. Bring the list of things a guide must know to the story of his early zeal.'}},
    'valamo-burn':{person:id,title:'The book he would burn',note:'Hear one side of a quarrel between two priests. John can take Communion from the man who has hurt him and still find him ridiculous.',
      reading:{source:ru,span:'To Elena · 28 January and 5 February 1957',minutes:5,anchor:end,cue:'Start at the name of Father Tarasy just after 28.01.1957. Follow the little story of a second quarrel in the next letter through to John’s own words about the lawyer. Stop before 12.02.1957.'}}
  },
  people:[{
    id,name,dates:'1873–1958',place:'Lake Ladoga · Petsamo · Heinävesi, Finland',setting:'Eastern Orthodox',region:'Finland',century:20,art:picture,extended:true,
    aliases:['Johannes Valamolainen','Ivan Alekseyev','Ioann of Valaam','John of New Valamo','John of Valaamo','Staretz John','Иоанн Валаамский','Иван Алексеевич Алексеев','Hyacinth','Iakinf'],
    states:['Monk','Priest','Abbot'],themes:['Gratitude','Spiritual direction','Prayer at work','Creation','Discernment','Fasting','Jesus Prayer','Confession'],
    recognition:[['Eastern Orthodox',church,'The Orthodox Church of Finland keeps 5 June. Its Synaxarion records recognition by the Ecumenical Patriarchate on 29 November 2018.']],
    discovery:'The story of a Finnish monastery in flight survives in a correspondence with lay women. They have preserved both a way of prayer and some of the most searching objections to publishing it.',
    title:'The little legs of the birds',
    scene:'In a letter from New Valamo an old monk thanks two women for some pies, asks them to send no more and advises a close inspection of the heart. Within a few lines he is watching a white hare stop to listen.',
    question:'What has to happen inside a person for a walk alone to become an act of thanksgiving?',
    reading:{source:e,span:'Letter 13 · 4 December 1946, pp. 14–16',minutes:4,cue:'Begin low on p. 14 at 13. Follow him out after the two choirs sing. Stop before 14, when the prayer ends. If the preview is limited, see the Russian letter under The lines between.'},
    sections:[
      ['The day of the two choirs',
        'Pies, a dragon, a hare. In the printed English letter we get from the many heads of the evil within us to the Entry of the Mother of God into the Temple in a single step. In the longer Russian text, bracketed 21 November and addressed to Yulia and Elena, something else intervenes. The two dates are thirteen days apart. The feast, the gifts and even the sequence of animals let us recognise the letter.',
        'John has some little loaves to send. He has also begun to pay attention to his stomach. Go hungry and your legs shake. He gives the stomach the double character of a friend and an enemy. A few lines on he is marvelling that birds with legs as fine as those can feed themselves in the cold.',
        'The link between those legs is a reader’s thought. John himself makes a more startling connection. Seeing providence in the creatures is as much a gift of God as the power to persevere in a virtue. I can choose to go out. I cannot make the world appear to me as something loved. Nor does this morning’s delight explain why anyone goes hungry. John can see a little of what the pies have cost the women. He asks them to keep their provisions.'],
      ['To borrow fire',
        'In 1956 the people who had saved his letters wanted his blessing to print them. His legs were too bad to make the journey to look them over. He recalls how slowly he took in the letters of the alphabet. A tailor who came to make fur coats at home in Russia taught him. His sister could do it long before he could. The Finnish church account places some early instruction at the parish school too. John says he had no schooling. How much instruction he received at the parish we cannot tell.',
        'His job at home was to mind the burning splinter that gave them light. If the fire in the stove died he could be sent to fetch a live coal in a little jar. He remembers getting hold of small printed Lives of saints, buying books while with his brother who kept an inn in St Petersburg, then making his way to Valamo on Lake Ladoga.',
        'The monk who went north to govern the house at Petsamo in 1921 was called Hyacinth. He knew the attractions of retirement on a little island. Now he was responsible for a community in material trouble. One of the few things he could give away was time. In a letter of March 1922 he says he brought the end of the working day forward from six to five and asked the men to come to Vespers. He was back on Ladoga in 1932. Taking the great schema, a further monastic profession with a particular dedication to prayer, he received the name John.'],
      ['Each end of the journey',
        'Women could not visit his island of St John the Forerunner. But in summer he came to the main monastery to hear confessions. Here Elena Armfelt, visiting with other young people from Finland, found a man who would let her tell him everything. In her recollection he kept asking what happened next.',
        'War drove the community away in 1940. In February lorries took treasures over the lake ice. That autumn the monks settled at Papinniemi in Heinävesi. They made a church of farm premises. At New Valamo a bench outside John’s door was a waiting place for confession. Inside, a drawing on the door showed two monks with something in their eyes. One had a speck. The other had a beam.',
        'Nearly three hundred original letters passed from Elena to the monastery in 1984. Metropolitan Panteleimon, who spoke to her, wrote his Life with that gift before him. His John and the man we meet in the letters come in great part from the same place. In the Russian version of our letter John recalls a visit. The women were already cooking and cleaning the floor while he was enjoying a soft bed. Try reading the paragraph on the heart’s capacity to see good in others with that room in mind.'],
      ['The burden of being right',
        'Panteleimon distinguishes the priest who hears confession and pronounces forgiveness from the staretz, the elder with a gift for seeing how someone might find a way to God. In John he sees both. John, writing to Elena, has his doubts about his fitness for the second task. He lists what a guide ought to know, down to the person’s upbringing and bodily strength. A whole life of study would scarcely get you through the list.',
        'He had tried a hair shirt and chains in his youth. He had also gone looking for a holy guide and suspects that he might have failed to recognise one. Do not try to recover the first zeal by repeating the experiment. He says how easily a means to virtue can be mistaken for virtue itself. His hope lies with the men called out to work in the vineyard at the last hour of the day, who received a full day’s pay. After forty-eight years in the monastery, he can still imagine himself among the late arrivals.',
        'Notice whom he proposes as a model in December 1947. A woman on her way to South America has written to him about the Jesus Prayer beginning to take hold. He and Elena should make a fresh start too. He thinks Elena’s work is familiar enough to leave room for prayer. The advice depends on his judgement of how much attention the work requires. A reader operating a machine or attending to another person has good reason to do one thing at a time.'],
      ['The man who disliked the book',
        'His own confessor Tarasy threatened to burn the collection. We have John’s version of a furious interview, reported to Elena in January 1957. John marvels that God has left him without resentment. In the next letter Tarasy has still to return the book. On Saturday John asked his blessing to receive Communion. On Sunday Tarasy gave it to him.',
        'I find this a harder passage to read than the one about the dragon. John goes on making fun of some of the criticism. He can be sweeping about his brothers’ lack of understanding. How far does the peace he knows at the chalice extend into the words he chooses for the ear of a friend? The picture on the inside of the door is well placed.',
        'Valamo gives 5 June 1958 as his death. The Life describes the morning of the sixth. A novice going to the shop came in and asked John if he wanted anything. He had to ask twice before he went to fetch another monk.']
    ],
    response:'Read the end of the walk once more. If an ordinary thing has given you pleasure today, try naming before God the work of someone who made it possible. Is there time you could give back to them?',
    books:[book,guide],deeper:[book,'Go on to no. 16, where a man asked to give guidance reckons up his own mistakes.','valamo-guide'],
    next:['laura-montoya','Take John’s little birds to Laura Montoya in Colombia. Her sisters sometimes had to pray far from a church. What could the creatures teach them there?'],
    evidence:[
      [e,'No. 13, pp. 14–16. The feast, the animals and the limits of the will.'],
      [ru,directions,pies],
      [ru,'From the Entry of the Mother of God to the signature. Look back two paragraphs for the observations on hunger.',opening],
      [ru,'26 June 1948. A second reckoning over the food he keeps.',webText('масла купил три кило')],
      [ru,'Благословение старца · 5 February 1956. His health, his childhood and the books.',home],
      [church,'The opening two paragraphs, on Gubka, the church and the school.'],
      [life,'На Валааме и в Петербурге. The name Hyacinth and the appointment.','1_2'],
      [life,'Letter to Abbot Pavlin, 28 March 1922. The sequence of work and worship.',hours],
      [life,'End of Настоятельство and opening of В Предтеченском скиту. His return, profession and life on the island.','1_5'],
      [life,'Зарождение дружбы. How the visitors came to meet him.','1_6'],
      [war,'The fate of the brotherhood after the Revolution.',webText("Valamo's valuable artifacts")],
      [life,'Новый Валаам and Келлия старца. The converted building, bench and drawing.','1_7'],
      [pre,'Preface by the biographer. See also the opening of the letter to the women above.','0_5'],
      [life,'Наставник скорбящих. The distinction at the beginning.','1_13'],
      ['valamoTeach','No. 16, pp. 19–21. The English heading gives 1946. The parable is Matthew 20.'],
      [ru,'The corresponding passage to Elena under an editorial [1945]. Begin two paragraphs above the account of his youth.',forty],
      [ru,'To Elena, 20 December 1947. Chopping wood, the traveller and the nature of the work.',work],
      ['valamoFirst','No. 1, p. 1. How much time is available?'],
      [ai,'On the first collection and the reaction within the house.'],
      [ru,'28 January 1957. How he took the threat.',end],
      [ru,'5 and 12 February 1957. The Communion and the continuing judgement.',critical],
      [site,'The community gives the date of death.'],
      [life,'Кончина старца. A question at the bedside on 6 June.','1_22']
    ]
  }]
} satisfies Batch
