import {pdfDownload, s, sequence, webText as at, type Batch} from './batch.ts'
import type {Reading} from './model.ts'

const id='abraam', name='Abraam of Fayoum', church='Coptic Orthodox Church'
const a='abraamOriginal', life='An early Life of Abraam', priest='M. A. El-Baramousi El-Saghir', e='abraamSynax'
const leeder='S. H. Leeder', visit='Modern Sons of the Pharaohs', l='abraamLeeder', ll='modern-sons'
const b='abraam-friend', m='abraamMalaty', friend='Anba Abraam the Friend of the Poor', malaty='Tadros Y. Malaty'
const p='abraamVespers', letter='abraamLetter', h='abraamSong', trans='New American Bible, Revised Edition · USCCB'
const press='Hodder and Stoughton, London, [1918]. Robarts Library, University of Toronto. Internet Archive scan.'
const meal=at('never allowed anyone to offer him food'), begin=at('Today also, the saint Anba Abraam')
const passage=(from:number,to:number,span:string,cue:string,minutes:number):Reading=>({source:a,span,cue,minutes,anchor:'page='+(from===2?350:349),local:['abraam',from,to]})

export default {
  art:{abraamCross:{file:'abPlate.jpg',size:[1070,1546],title:'The Bishop of the Fayoum with his hand-cross',maker:'Photographer unnamed · picture supplied to S. H. Leeder by Coptic friends in the Fayoum',date:'before June 1914',collection:'Robarts Library, University of Toronto · Modern Sons of the Pharaohs, plate facing p. 304',licence:'Public domain · published by 1918',url:'https://archive.org/details/modernsonsofphar00leeduoft/page/n352/mode/1up',checked:'2026-12-26',alt:'An elderly man in a black robe and turban, seated, his white beard reaching almost to the cross in his hand.'}},
  sources:{
    [a]:s(life,priest,'Editorial title. English version of the priest’s account printed by Leeder at the end of chapter VI, pp. 301–304. '+press,'https://archive.org/download/modernsonsofphar00leeduoft/modernsonsofphar00leeduoft.pdf'),
    [l]:s(visit,leeder,'A Study of the Manners and Customs of the Copts of Egypt. '+press,'https://archive.org/download/modernsonsofphar00leeduoft/modernsonsofphar00leeduoft.pdf'),
    abraamDoss:s('A Visit to the Venerated Bishop of the Fayoum, Amba Abraam',leeder,'Abridged chapter VI with the priest’s account. Doss Press. Compare with the scan before citing.','https://www.dosspress.com/post/a-visit-to-the-venerated-bishop-of-the-fayoum-amba-abraam'),
    [m]:s(friend,malaty,'St Peter and St Paul Coptic Orthodox, Santa Monica, California, 1995. Typed and revised by Rasha Michael. PDF from the Coptic Orthodox Diocese of the Midlands, UK.','https://ukmidcopts.org/kotob/Fr%20Tadros%20Malaty/Anba%20Abraam.pdf'),
    abraamOther:s(friend,malaty,'Another copy of the English booklet, titled Anba Abraam Friend of the Poor here, at St Mary and St Shenouda’s Coptic Orthodox Church, South London.','https://smass.co.uk/images/pdf/Life_In_Christ/IntercessionOfSaints/Anba_abram.pdf'),
    [e]:s('The Departure of St. Abraam, bishop of El-Fayyoum','Coptic Synaxarium','3 Baouna, fifth commemoration. English version on CopticChurch.net.','https://copticchurch.net/synaxarium/10_3'),
    abraamGhali:pdfDownload(s('Abraam I, Saint, or Aphraam','Mirrit Boutros Ghali','Aziz S. Atiya, ed., The Coptic Encyclopedia, Macmillan, 1991, vol. I, pp. 10a–b. Claremont Coptic Encyclopedia.','https://ccdl.claremont.edu/digital/api/collection/cce/id/22/download','Free','English','2026-12-27')),
    [p]:s('Vespers of the Feast of Saint Abraam in his Monastery in Fayoum',church,'9 June 2024. Includes a summary of the preaching of Pope Tawadros II.','https://copticorthodox.church/en/2024/06/09/h-h-pope-tawadros-ii-prays-the-vepsers-of-the-feast-of-saint-abraam-in-his-monastery-in-fayoum/'),
    abraamFeast:s('A visit to the Diocese of Fayoum on the feast of its intercessor',church,'9 June 2024, on the following day’s commemoration.','https://copticorthodox.church/en/2024/06/09/h-h-pope-tawadros-ii-visits-the-diocese-of-fayoum-and-its-monasteries-on-the-feast-of-its-intercessor/'),
    [h]:s('Doxology for Anba Abraam','Coptic hymn','English text after the Life at CopticChurch.net. No translator named.','https://copticchurch.net/synaxarium/saints/abraam'),
    [letter]:s('Second Letter to the Corinthians · 8','Paul',trans,'https://bible.usccb.org/bible/2corinthians/8'),
    abraamHands:s('First Letter to Timothy · 5','New Testament',trans,'https://bible.usccb.org/bible/1timothy/5'),
    abraamRace:s('First Letter to the Corinthians · 9','Paul',trans,'https://bible.usccb.org/bible/1corinthians/9')
  },
  books:{
    [b]:{title:friend,by:malaty,genre:'Life',art:'abraamCross',scope:'Short full Life · Egypt · 42 pages including front matter and contents',
      note:'A Coptic priest in the twentieth century sets the bishop’s stories under headings about prayer and the moral life. You have to wait until the end for his childhood. Try that order. You may hear a child learning the Psalms in the voice that comes through the wall.',
      editions:[[m,'Read this copy for the guide. The page numbers at the foot agree with the file.','page=2'],['abraamOther','An alternative if the first copy is slow. Look for The Essence of Christ.']]},
    [ll]:{title:visit,by:leeder,genre:'Testimony',art:'abraamCross',scope:'Egyptian Christianity seen by an English visitor · a forty-page chapter on Abraam',
      note:'Leeder takes pains to secure an interview and writes with feeling of the blessing he received. His conviction that he understands whole peoples is worth testing against what he has to ask others to explain. Keep reading after the account of the funeral. Another author takes over.',
      editions:[[l,'For the full chapter, including the second life of the cloak. Read pp. 265–304. The plates interrupt the page count.','page=311'],['abraamDoss','For a shorter reading in a browser. The omissions include the story of the cloak.']]},
    'early-abraam':{title:life,by:priest,genre:'Life',art:'abraamCross',scope:'The priest’s narrative as printed within Leeder’s book · four pages',
      note:'The voice shifts almost imperceptibly into the first person. See how many of the stories come before the line about the writer’s stay in Fayoum. The printing gives no means of judging how much of his Arabic book was translated.',
      editions:[[a,'Start on p. 301, where the size of the type changes.','page=349'],['abraamDoss','Scroll down to the introduction of the priest and read on from there.',at('I am able to give a purely Coptic version')]]}
  },
  guides:{
    [b]:[
      ...sequence(m,'Who can tell the story?',[
        ['The difficulty of writing','Cover through p. 8',4,'Begin at the cover. Follow the author’s first objection to the book you are holding through his account of Leeder’s visit. Stop at the end of The Essence of Christ.','When a man goes to some trouble to hide his practice of prayer, what can a biographer hope to convey?','page=1'],
        ['A dinner and a second dinner','pp. 9–14',9,'Read A Friend of the Poor, from the poverty of Christ to the disquieting story of three young men. Compare the nun and the cook before you leave p. 10.','Who gets to laugh in these stories? Let the dark ending stand as a warning tale. We have no authority here to attribute a person’s death to deceit.','page=9'],
        ['In the adjoining room','pp. 15–19',7,'Read A Man of Prayer in full. Notice when Malaty knows the names of those who tell him of a healing and when he has only the report.','Whose prayer is it in that house by evening? Can a circle which includes the sick still make room for someone whose request remains unanswered?','page=15']
      ]),
      ...sequence(m,'The uses of authority',[
        ['What the disciple had to do','pp. 20–23',6,'Read His Asceticism and The Modest Bishop. At the top of p. 20 the reference should be 1 Corinthians 9:27. The author tells of spoiled food. He does not say the bishop ate it.','The object is freedom to desire Christ. What does the lesson cost the person who cooked the meal? Leave the austerity in the story.','page=20'],
        ['The interrupted prayer','pp. 24–27',6,'Take Explaining the Word of Truth with His Firmness. Listen for the line of the Lord’s Prayer that interrupts a hearing. Stop when the priest in the second case is forgiven.','The first case turns on an offence and the second on an act of hospitality. Who has to give way each time?','page=24'],
        ['Whose interests?','pp. 28–31',5,'Read A Patriot and the accounts of exorcism. Notice what the writer thinks the Church may ask of a citizen. Then watch for the change of speaker in the stories about the cross.','Malaty hears a confession of Christ’s power even from a hostile voice. These are religious testimonies. They give us no way of identifying the cause of distress in anyone we know.','page=28']
      ]),
      ...sequence(m,'The people who remain',[
        ['A pillow and some lists','pp. 32–34',4,'Begin His Departure with the account passed on by Fr Mikhail Saad. Read through the general’s story to the calendar.','Where does Malaty put the line between dying and ceasing to belong to a church?','page=32'],
        ['The boy in the village','pp. 35–42',8,'Read A Summary of His Life, its last prayer and the contents. Compare the names given to him at different moments. The dating on p. 40 is uneven. The Synaxarium gives 3 Baouna, 10 June 1914, for his death.','An old man’s last illness is no rule about seeking medical care. Give the closing thought about the body time. What does Malaty believe will last of this man’s capacity for affection?','page=35']
      ])
    ]
  },
  extras:{
    'abraam-all':{person:id,title:'First ask about the poor',note:'When does the priest himself enter the story? Follow the authority of the people of the village from the first vote to the choice of their priest.',
      reading:passage(0,4,'Leeder, VI · pp. 301–304','Read from the village school to the last words about prayer. The last page moves between a journey he made and the journeys he had to give up.',10)},
    'abraam-cloak':{person:id,title:'The price of a cloak',note:'A man who has been given a cloak wants to sell it. He can think of something he would like better. Who could be offended?',
      reading:{source:l,span:'VI · pp. 283–284',anchor:'page=331',minutes:3,cue:'Find the rich layman near the foot of p. 283. Follow the robe to the next page. Stop before Paphnutius and his two tunics.'}},
    'abraam-table':{person:id,title:'A meal in honour of love',note:'Malaty makes Christ’s poverty the source of the bishop’s largesse. A few lines further on, Paul gives the people of Corinth another reason for contributing.',
      reading:{source:m,span:'pp. 9–10',anchor:'page=9',minutes:5,cue:'Read to the end of the story about two kinds of fish. Go back to the verse where Malaty began.',
        second:{source:letter,span:'8:8–15',anchor:'55008008'+at('I say this not by way of command'),cue:'Read from verse 8 through the reminder about gathering much and gathering little. On what terms could the direction of the gift be reversed?'}}},
    'abraam-council':{person:id,title:'The bishop on the stairs',note:'Hear how the Lord’s Prayer works in a council. Then consider who has actually taken the risk of receiving a stranger.',
      reading:{source:m,span:'His Firmness · pp. 26–27',anchor:'page=26',minutes:4,cue:'Read both accounts. Stop at the foot of the stairs. This is a devotional narrative, with the swift changes of heart one might hope for, and bears little resemblance to minutes of proceedings.'}}
  },
  people:[{
    id,name,dates:'1829 – 1914',setting:'Oriental Orthodox',community:church,century:20,region:'Egypt',place:'Minya, Wadi al-Natrun and Fayoum · Egypt',
    aliases:['Anba Abraam','Amba Abraam','Aphraam','Būlus Ghubriyal al-Muḥarraqī','Abraam I','Abraham of the Fayyum','Boulos','الأنبا أبرآم'],
    states:['Monastic','Bishop'],themes:['Almsgiving','Hospitality','Psalms','Simplicity','Intercession','Healing','Discernment'],art:'abraamCross',
    recognition:[['Oriental Orthodox',p,'Coptic Orthodox Church · 3 Baouna. On 9 June 2024 Pope Tawadros II kept the eve in Fayoum and marked sixty years since the Church’s formal recognition of the saint.']],
    discovery:'On his rounds he would ask first about the people who had least. A priest who stayed in his house tells how much weight the bishop gave to the villagers’ own choice of a priest.',
    title:'The keys of the house',extended:true,
    scene:'A nun has been brought from Cairo to organise the care of people who come to the bishop’s house for help. One day Abraam decides to eat with them. She has arranged for him to eat better.',
    question:'Can I be sure I know who was wronged at that dinner?',
    reading:passage(2,2,'Leeder, VI · pp. 302–303','Start at his appointment to Fayoum and Giza. Read through the list of the people in Scripture whom he resembled. Allow the word about patience to trouble you.',2),
    sections:[
      ['Two tables',
        'She once had charge of a convent. He asks for an explanation. She says nothing and he takes the keys from her. A priest who knew Abraam says she was still ill. In the Coptic book read for the day of his departure we hear instead how sad the bishop was. Both accounts end her service on the spot. We hear nothing from her in either.',
        'It is easy to want a hearing for her and forget how long the other people at table might have had to endure the difference. The writer of a later Life, Fr Tadros Malaty, sets another meal immediately after this one. A cook has separated the guests by income. The people with money have the fried fish. The bishop makes him mix the two kinds of fish together. The guests who had been given the lesser meal rejoice.',
        'Here at last a cook is given something to do to put things right. Would I be willing to eat the mixture? How ready I am to spare a person a rebuke if I can keep the place that person has set for me.'],
      ['Whose property?',
        'A boy called Būlus learnt the Psalms in a village in Egypt. At nineteen he became a monk at al-Muharraq near Asyut. One of his early duties was to receive guests. The bishop of Minya wanted him to look after the visitors to his own house. Later, as head of his monastery, he spent its income freely on people in need.',
        'Some of his monks protested. The Synaxarium credits him with improving the land and the finances. Even so, the monks’ complaint about the loss of common property costs him his office. Mirrit Boutros Ghali’s short encyclopaedia account tells much the same story and draws on that tradition. The priest whose words we have just read says that Būlus increased the buildings, planted a garden and resigned after five years. We have no accounts here to balance the books.',
        'At al-Baramus in the desert he studied the Scriptures. The head of the house, John the Scribe, became Pope Cyril V and in 1881 made him a bishop. The name we know him by comes with that appointment. Listen for another Abraham in the Coptic hymn. It finds a family likeness in hospitality.',
        'Paul’s appeal for a collection helps me see both sides of the quarrel at the monastery. For Malaty everything begins with Christ who has the power to make us rich by making himself poor. Paul also writes of a fair balance. The people who can give today may be in need tomorrow. How does a community consent to being generous if only one man has the keys?'],
      ['By name',
        'An English visitor gives us a rare account of being received. S. H. Leeder admits that he pressed his hosts to arrange a visit even when told that the bishop was ill. He could trade on their politeness to an Englishman. The photograph he published was taken, he tells us, without the bishop’s knowledge. We look at a man who had very little say in who might look at him.',
        'This is harder to remember as Leeder comes into the room. Abraam makes sure of the names. He keeps his hands partly up his sleeves so that people cannot kiss them. Holding his cross over their heads, he prays in words of which Leeder can follow hardly more than the plea for mercy. A priest will help him afterwards. And the bishop gives them cheap red handkerchiefs, blessing each by the name of the person who will take it away.',
        'Another visitor, the priest El-Baramousi El-Saghir, tells of a woman afraid the blessing might be reserved for Christians. He says she walked again after three days of prayer. It is just here, when he comes to healings, that he claims the authority of a stay in the house. He does not say he was there at the taking of the keys.',
        'I want to know if anyone went to pray with the nun. I find no answer. The story of the other woman tells us something precious about whom a Christian may pray for. It cannot tell us what will happen to a body, or whose faith is at fault when someone stays ill.'],
      ['The lists',
        'In the evening people would gather in the house for the Psalms and a reading of Scripture. Later, people who slept near him remembered a petition for a clean heart repeated in the night. This is how Malaty introduces the bishop’s power of prayer. We hear a man asking for something he still needs himself.',
        'After his death in June 1914, Leeder heard that an official sent to take stock of his possessions found only the cross and a walking stick. Malaty counts a little furniture and bedding. Among the things left behind he includes lists of monthly gifts to families. They could tell someone who took over the house what those families were counting on.',
        'At vespers in Fayoum in 2024 Pope Tawadros II anointed the container of Abraam’s remains. In preaching on giving he took up a prayer said in connection with the Gospel. In it Christ is addressed as the life and resurrection of us all. That last little word makes me go back to the two tables. How different a place at dinner looks if the life of every person in the room is one and the same gift.']
    ],
    response:'Think of a small privilege someone has arranged for you. Who supplies it, and what do they get for themselves? If an arrangement needs to change, could the person who makes it work tell you how?',
    books:[b,'early-abraam',ll],deeper:['early-abraam','Read on to the woman from Balout, then to the bishop’s choice of priests. In the story of the prayers for a child, notice what becomes of the father’s gratitude.','abraam-all'],
    next:['martin','A shivering man receives a cloak in both stories. In Leeder’s Egyptian account he has a use for the price of it. At Amiens we learn what people thought about the donor’s appearance. What freedom has the person who receives?'],
    evidence:[
      [a,'pp. 302–303. Her previous office, the silence, the keys and the illness.','page=350'],
      [e,'Under the first of the two attributes, the meal and its immediate consequence.',meal],
      [m,'The first two paragraphs on p. 10. The account of the shawl that follows is worth comparing with Leeder’s cloak.','page=10'],
      ['abraamGhali','pp. 10a–b. For the village, the Psalms and the two monasteries. The article explicitly cites the Copto-Arabic Synaxarium.'],
      [a,'His tasks as a young monk, the garden and the priest’s account of his departure, pp. 301–302.','page=349'],
      [e,'First three paragraphs, on the land, the complaint, the monks who left with him, John the Scribe and the new name.',begin],
      [h,'After the biography, the section comparing him to the father of Isaac.',at('The lamp that lights')],
      [letter,'8:8–15. Compare the first paragraph of Malaty, p. 9.','55008008'+at('I say this not by way of command')],
      [l,'pp. 266–272 on securing the audience. Look also at his note beneath the photograph facing p. 304.','page=312'],
      [l,'pp. 273–279. Take care to distinguish the gesture on p. 279 from the visitor’s ideas about its meaning.','page=321'],
      [a,'The transition to personal testimony and the woman from Balout, p. 303. The priest also tells of a death. A sequence alone cannot establish a cause.','page=351'],
      ['abraamHands','On another of the priest’s concerns, the approval of the local people, see p. 304 and compare 1 Timothy 5:22.','62005022'+at('Do not lay hands too readily on anyone')],
      [m,'pp. 15 and 24 on prayer and Scripture. On p. 20 read the opening citation as 1 Corinthians 9:27.','page=15'],
      ['abraamRace','9:24–27. Paul’s image of an athlete.','54009027'+at('I drive my body and train it')],
      [l,'pp. 300–301 on hearing of the death from friends. Compare Malaty, p. 33, on the lists.','page=348'],
      ['abraamFeast','The opening lines date the commemoration. The Synaxarium gives 10 June for the death. Malaty, p. 40, gives the previous evening. The conversion of dates on that page is unreliable.'],
      [p,'See the account of vespers and the summary of the homily near the end. The Metropolitan Abraam who welcomes the Pope is a namesake.',at('His Holiness reflected on the virtue of giving')]
    ]
  }]
} satisfies Batch
