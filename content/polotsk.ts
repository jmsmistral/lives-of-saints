import {journalViewer, s, webText, oca, type Batch} from './batch.ts'
import type {Reading, GuidePart} from './model.ts'

const k='euphrosyne', name='Euphrosyne of Polotsk', work='polotsk-life', bio='arlou', ed='polotskOriginal', short='lvivOriginal'
const title='Life and Praise of Euphrosyne', author='Anonymous', over='polotskContext', ch='polotskRus', fe='polotskOca'
const bel='polotskMinsk', web='polotskShelf', ca='polotskCatalogue', x='polotskCross', z='polotskDubrovsky'
const d='Mikhail Dubrovsky', y='Uladzimir Arlou', v='Еўфрасіння Полацкая', synod='Russian Orthodox Church · Synodal Department for Monasteries and Monasticism'
const ser='K. S. Serbinovich', study='Исторические сведения о жизни преподобной Евфросинии, княжны Полоцкой'
const nab='New American Bible, Revised Edition · USCCB', byz='polotskHodegetria', tab='The Orthodox Faith · Icons'
const page=(n:number)=>'page='+n, sap=(p:number)=>page(p+(p<=6?8:p<=8?10:14))
const ask='49006007'+webText('He summoned the Twelve')
const throne='52007044'+webText('Our ancestors had the tent of testimony')
const make=(a:number,b:number,minutes:number,p:number,span:string,cue:string):Reading=>({source:ed,local:['polotsk',a,b],minutes,anchor:sap(p),span,cue})
const sit=(movement:string,title:string,reading:Reading,pause:string):GuidePart=>({movement,title,reading,pause})
const house='Leave the house', birth='An abbess in Polotsk', end='This Jerusalem and the next'
const longer=[
  sit(house,'Food for a long journey',make(0,2,7,1,'pp. 1–4 · the feast and the flight','Read through the flight to the monastery. Stop before you meet the abbess.'),'How long is it before a woman gets to call anything beautiful?'),
  sit(house,'Whom should she fear?',make(3,5,5,4,'pp. 4–6 · Roman’s wife to the paid work','Listen first to the abbess, then to the father. Stop before the vision.'),'For the girl there is only one person to fear. What makes the abbess look at the ground?'),
  sit(house,'Go at night',make(6,8,6,6,'pp. 6–9 · from the vision through the first prayer at Seltso','Go past the engravings. At the new church read until she comes out to pray.'),'The bishop has two reasons for moving her. Which one can a person walking into the cathedral see?'),
  sit(birth,'What the sisters bring',make(9,10,4,9,'pp. 9–11 · the message home and the arrival of Zvenislava','Read from the request to send Gorodislava to the image of two bodies.'),'Put the wedding clothes beside the words of the father. By what right does each dispose of them?'),
  sit(birth,'The lesser things',make(11,13,5,11,'pp. 11–13 · the work on the church and the rain','Begin at the laying of the foundations. Stop with the writer’s judgement about motherly love.'),'The finished church prompts a prayer that recalls how little God needs a building. What does she ask God to do there?'),
  sit(birth,'A face to look at',make(14,15,5,13,'pp. 13–15 · the second church through the first farewell','Read to the foot of p. 15. Listen to the way the writer describes Euphrosyne looking at the brothers and sisters.'),'Who else gets to look at the image she has been longing to see?'),
  sit(end,'The door she leaves open',make(16,17,5,16,'pp. 16–17 · the visit of Vyacheslav and the departure','Begin with the arrival of her brother. Read through the princes who honour her on her way.'),'The prayer gathers almost a lifetime into the claim that the house is closed to no one. Whose experience of it would you like to ask about?'),
  sit(end,'Water for a pilgrim',make(18,19,5,17,'pp. 17–20 · the emperor, the tomb and the angel','Start with the emperor on campaign across the turn of pp. 17–18. Read through the departure of the angel.'),'Why does the prayer begin to sound like Peter’s story just when her own expectations are being fulfilled?'),
  sit(end,'Where may I lie?',make(20,21,4,20,'pp. 20–22 · the request to the monks to the final Amen','Begin at her joy over the message. Stay for the change from story to praise.'),'In the praise, who is blessed for having served her? Return to the list of those invited to listen on the first two pages.')
]
const checked='2026-12-26', licence='Public domain · Wikimedia Commons'

export default {
  art:{
    polotskArt:{file:'pHrodna.jpg',size:[480,963],title:name,maker:'Nafonta Kalashnikava',date:'1859',collection:'Hrodna State Museum of the History of Religion, Belarus. Oil on canvas.',licence,url:'https://commons.wikimedia.org/wiki/File:Nafonta_Kalashnikava_-_Saint_Euphrosyne_of_Polotsk_icon_%281859%29_-_Hrodna_Museum_of_the_History_of_Religion.jpg',checked,alt:'Euphrosyne in black under a shower of fine gold rays. She holds a cross and tall white lilies against one shoulder.'},
    polotskCr:{file:'pCr.jpg',size:[912,1600],title:'Cross of Euphrosyne',maker:'Unidentified illustrator after Lazar Bohsha',date:'1890',collection:'P. I. Batyushkov, Belorussiya i Litva, St Petersburg, p. 25',licence,url:'https://commons.wikimedia.org/wiki/File:Kry%C5%BE_E%C5%ADfrasi%C5%84ni_Po%C5%82ackaj._%D0%9A%D1%80%D1%8B%D0%B6_%D0%AD%D1%9E%D1%84%D1%80%D0%B0%D1%81%D1%96%D0%BD%D1%8C%D0%BD%D1%96_%D0%9F%D0%BE%D0%BB%D0%B0%D1%86%D0%BA%D0%B0%D0%B9_%281890%29.jpg',checked,alt:'A reproduction of the gold cross with two crossbars, tiny figures and bright stones standing out from a pale ground.'}
  },
  sources:{
    [fe]:s('Venerable Euphrosyne, Abbess of Polotsk',oca,'Lives of the Saints · 23 May. The entry distinguishes the day of commemoration from the 24th in its account of her death.','https://www.oca.org/saints/lives/2026/05/23/101499-venerable-euphrosyne-abbess-of-polotsk'),
    [ch]:s('День памяти … Евфросинии, игумении Полоцкой',synod,'Monastyrskii vestnik · feast of the abbess, 23 May / 5 June.','https://www.mtrm.ru/monastyri/prazdniki/den-pamyati-prepodobnoy-blagovernoy-knyagini-evfrosinii-igumenii-polotskoy/?from_monastery=47300','Free','Russian'),
    [x]:s('Крест преподобной Евфросинии Полоцкой',synod,'Monastyrskii vestnik · history of the two crosses, with the texts on the back and sides of the older one.','https://www.mtrm.ru/monastyri/svjatiny/krest-prepodobnoy-evfrosinii-polotskoy-spaso-evfrosinievskiy-ctavropigialnyy-zhenskiy-monastyr-v-g-p/?from_monastery=47300','Free','Russian'),
    [ed]:s(title,author,'Житие преподобныя Ефросинии, княжны Полоцкия. A. Sapunov, Vitebsk, 1888. From the Book of Degrees and a sixteenth-century Trinity Lavra collection. Scan from the National Library of Belarus, 54 MB. The English reading here covers the entire narrative and praise.','https://upload.wikimedia.org/wikipedia/commons/d/d5/%D0%96%D0%B8%D1%82%D0%B8%D0%B5_%D0%BF%D1%80%D0%B5%D0%BF%D0%BE%D0%B4%D0%BE%D0%B1%D0%BD%D0%BE%D0%B9_%D0%95%D0%B2%D1%84%D1%80%D0%BE%D1%81%D0%B8%D0%BD%D0%B8%D0%B8%2C_%D0%BA%D0%BD%D1%8F%D0%B6%D0%BD%D1%8B_%D0%9F%D0%BE%D0%BB%D0%BE%D1%86%D0%BA%D0%BE%D0%B9_%281888%29_--_BY-NLB-br619278_--_1331183.pdf','Free','Church Slavonic'),
    polotskFacsimile:s(title,'A. Sapunov, ed.','Page viewer on Wikimedia Commons. National Library of Belarus record BY-NLB-br619278. Bibliographic description and three plates.','https://commons.wikimedia.org/wiki/File:%D0%96%D0%B8%D1%82%D0%B8%D0%B5_%D0%BF%D1%80%D0%B5%D0%BF%D0%BE%D0%B4%D0%BE%D0%B1%D0%BD%D0%BE%D0%B9_%D0%95%D0%B2%D1%84%D1%80%D0%BE%D1%81%D0%B8%D0%BD%D0%B8%D0%B8%2C_%D0%BA%D0%BD%D1%8F%D0%B6%D0%BD%D1%8B_%D0%9F%D0%BE%D0%BB%D0%BE%D1%86%D0%BA%D0%BE%D0%B9_%281888%29_--_BY-NLB-br619278_--_1331183.pdf','Free','Church Slavonic'),
    [short]:journalViewer(s('The short Life of Euphrosyne',author,'Lviv Historical Museum 108, in Yulia Zhurina, Slavistica Vilnensis 65.2 (2020), pp. 133–134. PDF, 0.5 MB. English reading here under A Life for 23 May.','https://www.journals.vu.lt/slavistica-vilnensis/en/article/download/21399/22083/42458','Free','Church Slavonic','2026-12-27')),
    polotskZhurina:s('The Life of Euphrosyne of Polotsk in Synaxarion Manuscript from Lviv Historical Museum','Yulia Zhurina','Slavistica Vilnensis 65.2 (2020), pp. 131–135. DOI 10.15388/SlavViln.2020.65(2).52. Abstract in English, edition and commentary via PDF. CC BY 4.0.','https://www.zurnalai.vu.lt/slavistica-vilnensis/en/article/view/21399','Free','Russian and Slavonic'),
    [over]:s('Евфросиния · Предслава Святославична','A. A. Turilov, B. M. Kloss and contributors','Pravoslavnaya entsiklopediya, vol. 17. Sections on the manuscripts, biography, relics, veneration and iconography.','https://www.pravenc.ru/text/187879.html','Free','Russian'),
    [bel]:s(v,y,'Жыццяпіс і даследаванне спадчыны Асветніцы. Polymia, Minsk, 2000, ISBN 9850701986. Study and anthology, including the Slavonic Life on pp. 173–193 and A. Melnikau’s translation on pp. 195–214. Knihi Online scan, 52 MB. Add two for the file page.','https://knihi-online.com/assets/files/24/10/jeufrasinnia-polackaja-arlou.pdf','Free','Belarusian and Slavonic'),
    [ca]:s('Летапіс друку Беларусі','National Book Chamber of Belarus','2001, no. 2, p. 38, no. 1191. The last digit of the ISBN here differs from the two occurrences in the book. PDF via Knihi.','https://files.knihi.com/Knihi/Biblijahrafija/Letapis_bielaruskaha_druku.pdf.zip/2001_02.pdf','Free','Belarusian'),
    polotskAuthor:s('Бібліяграфія',y,'The author’s bibliography. His volume of 2000 is listed at no. 21.','https://arlou.by/knihi.htm','Free','Belarusian'),
    [web]:s('Жыціе Еўфрасінні Полацкай',author,'Беларуская Палічка. A short preface and the long account in Belarusian. The site does not identify a translator. The text differs in places from the volume of 2000.','https://knihi.com/none/Zycije_Jeufrasinni_Polackaj.html','Free','Belarusian'),
    [z]:s('Житие преподобной Евфросинии, княжны Полоцкой',d,'St Petersburg, 1910, for the return of her relics to Polotsk. The author signs on p. 19. Scan on Wikimedia Commons, 36 MB.','https://upload.wikimedia.org/wikipedia/commons/2/21/%D0%96%D0%B8%D1%82%D0%B8%D0%B5_%D0%BF%D1%80%D0%B5%D0%BF%D0%BE%D0%B4%D0%BE%D0%B1%D0%BD%D0%BE%D0%B9_%D0%95%D0%B2%D1%84%D1%80%D0%BE%D1%81%D0%B8%D0%BD%D0%B8%D0%B8%2C_%D0%BA%D0%BD%D1%8F%D0%B6%D0%BD%D1%8B_%D0%9F%D0%BE%D0%BB%D0%BE%D1%86%D0%BA%D0%BE%D0%B9_%281910%29.pdf','Free','Russian'),
    polotskSerbinovich:s(study,ser,'Synodal Press, St Petersburg, 1841. Belarusian library copy on Wikimedia Commons. The historical account is followed by a description of the cross. 29 MB.','https://upload.wikimedia.org/wikipedia/commons/b/ba/%D0%98%D1%81%D1%82%D0%BE%D1%80%D0%B8%D1%87%D0%B5%D1%81%D0%BA%D0%B8%D0%B5_%D1%81%D0%B2%D0%B5%D0%B4%D0%B5%D0%BD%D0%B8%D1%8F_%D0%BE_%D0%B6%D0%B8%D0%B7%D0%BD%D0%B8_%D0%BF%D1%80%D0%B5%D0%BF%D0%BE%D0%B4%D0%BE%D0%B1%D0%BD%D0%BE%D0%B9_%D0%95%D0%B2%D1%84%D1%80%D0%BE%D1%81%D0%B8%D0%BD%D0%B8%D0%B8%2C_%D0%BA%D0%BD%D1%8F%D0%B6%D0%BD%D1%8B_%D0%9F%D0%BE%D0%BB%D0%BE%D1%86%D0%BA%D0%BE%D0%B9%2C_%D1%81_%D0%BE%D0%BF%D0%B8%D1%81%D0%B0%D0%BD%D0%B8%D0%B5%D0%BC_%D0%B8_%D0%B8%D0%B7%D0%BE%D0%B1%D1%80%D0%B0%D0%B6%D0%B5%D0%BD%D0%B8%D0%B5%D0%BC_%D0%9A%D1%80%D0%B5%D1%81%D1%82%D0%B0%2C_%D0%BF%D1%80%D0%B8%D0%BD%D0%B5%D1%81%D0%B5%D0%BD%D0%BD%D0%BE%D0%B3%D0%BE_%D0%B5%D1%8E_--_3112339.pdf','Free','Russian'),
    polotsk1841:s(study,'State Public Historical Library of Russia','Catalogue attribution to Konstantin Stepanovich Serbinovich. The printed title page carries no name.','https://elib.shpl.ru/ru/nodes/67069-serbinovich-k-s-istoricheskie-svedeniya-o-zhizni-prepodobnoy-evfrosinii-knyazhny-polotskoy-s-opisaniem-i-izobrazheniem-kresta-prinesennogo-eyu-v-dar-polotskoy-spasskoy-obiteli-spb-1841','Free','Russian'),
    [byz]:s('Hodegetria Icon of the Mother of God',oca,'20 June. On the tradition about Luke and the gesture of Mary in this kind of icon. A separate account of an icon in Constantinople.','https://www.oca.org/saints/lives/2026/06/20/100178-hodegetria-icon-of-the-mother-of-god'),
    polotskIcons:s(tab,'Thomas Hopko',oca+' · Volume II, Worship, The Church Building.','https://www.oca.org/orthodoxy/the-orthodox-faith/worship/the-church-building/icons'),
    polotskWisdom:s('Wisdom 5','Book of Wisdom',nab,'https://bible.usccb.org/bible/wisdom/5'),
    polotskProverbs:s('Proverbs 10','Book of Proverbs',nab,'https://bible.usccb.org/bible/proverbs/10'),
    polotskMark:s('Mark 6','Gospel according to Mark',nab,'https://bible.usccb.org/bible/mark/6'),
    polotskActs:s('Acts 7','Acts of the Apostles',nab,'https://bible.usccb.org/bible/acts/7'),
    polotskJohn:s('John 10','Gospel according to John',nab,'https://bible.usccb.org/bible/john/10')
  },
  books:{
    [work]:{title,by:author,genre:'Life',art:'polotskArt',scope:'Two tellings in English here · nine sittings through the long account and a short Life from Lviv',
      note:'Try the longer one first for the pause before the abbess answers the girl. Stay right to the end, where the writer who offered the listeners a meal blesses the people who served Euphrosyne. Then read A Life for 23 May with an ear for what is missing. The shorter telling even hands the keys to someone else.',
      editions:[
        [ed,'The guide follows this text from the heading on the unnumbered first page to the Amen on p. 22. Plates interrupt the printed numbering. The links count them in.',sap(1)],
        ['polotskFacsimile','To turn the pages without opening the whole PDF. See leaf 5 in the viewer for the two sources named in the edition.'],
        [short,'For the short account of 23 May, see pp. 133–34, file pp. 3–4. The English version is among the further passages for Euphrosyne.',page(3)],
        ['polotskZhurina','Begin here on the five copies of this short version. Open the PDF at p. 132 for the argument from a dated note.'],
        [bel,'For comparison in Slavonic see pp. 173–193. The last page gives the manuscript, Russian State Library, f. 113, no. 632. In Belarusian start at p. 195.',page(175)],
        [web,'Another way to read it in Belarusian. Try the paragraph on the little stone room where she writes. Compare p. 200 in Melnikau.',webText('пачала пісаць кнігі сваімі рукамі')]
      ]},
    [bio]:{title:v,by:y,genre:'Life',art:'polotskCr',scope:'Euphrosyne of Polotsk · a Belarusian biography and the later life of her books, buildings and cross',
      note:'Try the historian’s account of writing on parchment on p. 35. Compare pp. 115 and 121, on the silences of the Life and the last journey. The editor on p. 10 warns that the essay and the text printed at the back draw on different copies.',
      editions:[
        [bel,'For the opening of the biographical essay. The table of contents starts on p. 269. The publisher gives the ISBN twice on file p. 6.',page(9)],
        ['polotskAuthor','Author’s listing. Distinguish no. 21 from the earlier book and the separate one on the cross.',webText('Еўфрасіння Полацкая. Жыццяпіс і даследаванне спадчыны Асветніцы')],
        [ca,'Search by author and title or use 9850701986 from the book. The catalogue has a zero for the final six.',page(38)]
      ]},
    'polotsk-1910':{title:'The Life of Euphrosyne, Princess of Polotsk',by:d,genre:'Life',art:'polotskArt',scope:'The account issued for the return of her relics, with a numbered tour of the cross',
      note:'A local priest writing in the Russian Empire. Look at item 10 in his description of the cross, then read right to the signature. His pride in Orthodoxy and his hostility towards Latin Christianity colour what he sees when he looks at a building.',
      editions:[[z,'Begin the account on file p. 11. Printed p. 16 discusses the other Euphrosyne on the cross. Read the remarks about churches on p. 19 with particular care.',page(11)]]},
    'polotsk-1841':{title:'Historical Notes on the Life of Euphrosyne',by:ser,genre:'Life',art:'polotskCr',scope:'A nineteenth-century reading of her history and of an object she commissioned',
      note:'This little book gives precious evidence quite apart from the author’s historical judgements. He could read a text along the narrow sides of the cross. We have to rely on earlier descriptions and images.',
      editions:[['polotskSerbinovich','Begin at file p. 15 for the life. See printed pp. 25–26, file pp. 39–40, for the inscription. The illustration mentioned on the title page is missing in this scan.',page(15)],['polotsk1841','The library identifies the author and also lists a plate. The site may switch to an unencrypted web address.']]}
  },
  guides:{[work]:longer},
  extras:{
    'polotsk-loaves':{person:k,title:'Nothing except',note:'The prayer gets longer as she looks at what she has. Which of the things she names could feed the other nun?',reading:{...make(8,8,4,8,'pp. 8–9 · from the witnesses to her prayer outside','Look for the bishop calling Boris and George. Go through the entry into the little church and her coming out.'),second:{source:'polotskMark',span:'Mark 6.7–13',anchor:ask,cue:'Who goes with each apostle? Now look for the one thing they may carry.'}}},
    'polotsk-gate':{person:k,title:'The church God cannot live in',note:'Listen to the prayer at the dedication. What could it mean to call a building his house if the Most High cannot be contained?',reading:{...make(12,12,3,12,'pp. 12–13 · the prayer after the festival','Begin after the crowds go home. Stop at Amen.'),second:{source:'polotskActs',span:'Acts 7.44–50',anchor:throne,cue:'Who speaks here about Solomon’s building? The Life puts the words into Solomon’s own mouth.'}}},
    'polotsk-icon':{person:k,title:'The image that goes out',note:'What do you expect to happen to something so precious? The writer is quite specific about the day of the week.',reading:{...make(14,14,4,13,'pp. 13–15 · the second foundation and the icon','Start at the return to the story. Stop at the first sentence completed on p. 15.'),second:{source:'polotskIcons',span:'Icons · first paragraph',cue:'Listen for the two directions in which Hopko speaks of presence.'}}},
    'polotsk-nieces':{person:k,title:'Agatha and Euphemia',note:'Read the shorter version of the father’s lament too. What do the words attributed to the girls change? What power remains with the adults?',reading:make(16,16,3,16,'pp. 16–17 · from Vyacheslav’s arrival to the blessing of his daughters','Stay for the two names on p. 17. Stop before the arrangements for governing the monasteries.')},
    'polotsk-water':{person:k,title:'The journey she could not make',note:'What does she do with the water? What is she still afraid of, with so much of the journey behind her?',reading:make(19,19,3,19,'pp. 19–20 · return to her lodging to the departure of the angel','Begin after her prayer to die in Jerusalem. Read about the visit to the river and stop before the message to the monastery of Sabas.')},
    'polotsk-brief':{person:k,title:'A Life for 23 May',note:'Go back to the women who are tonsured. Which one actually speaks? Look for her again on the road to Jerusalem.',reading:{source:short,local:['lviv',0,5],anchor:page(3),minutes:8,span:'The whole short account · pp. 133–134, from 23 May to the burial',cue:'Read from the heading naming manuscript 108 to the end of the Slavonic text. Keep the name of the sister in mind.'}}
  },
  people:[{
    id:k,name,aliases:['Predslava','Predislava','Pradslava','Euphrosynē of Polotsk','Euphrosyne of Polatsk','Euphrosyne of Polock','Eufrosinia Polotskaya','Euphrosynia of Polotsk','Evfrosiniia','Ефросиния Полоцкая','Евфросиния Полоцкая','Еўфрасіння Полацкая','Eŭfrasińnia Połackaja'],dates:'c. 1104–1167 or 1173',century:12,setting:'Eastern Orthodox',region:'Belarus',place:'Polotsk, in present-day Belarus, and Jerusalem',states:['Princess','Nun','Abbess','Scribe','Teacher','Founder'],themes:['Work','Prayer','Manual labour','Reading','Almsgiving','Family','Discernment','Hospitality','Icons','Intercession','Pilgrimage','Death'],extended:true,art:'polotskArt',
    discovery:'The abbess of Polotsk is herself a reader. A long account and a copy from a book of saints’ days let us see how much can disappear in the life of a text.',
    recognition:[['Eastern Orthodox',fe,'Orthodox Church in America · 23 May. The date inside the story is 24 May.'],['Eastern Orthodox',ch,'Russian Orthodox Church · the Synodal Department gives the paired dates 23 May and 5 June for the celebration at Polotsk.']],
    title:'A bee and a book',
    scene:'In a stone chamber at the cathedral, Euphrosyne copies books by hand. People pay her. The writer tells us where the money goes and leaves us to wonder which books passed through her hands.',
    question:'What can a person give away and still keep growing richer in it?',
    reading:make(5,5,2,6,'p. 6 · from her father’s grief to the payment for the books','Begin with the sentence in which she pays no heed to her father’s grief. Stop before the night vision.'),
    sections:[
      ['A meal for the ears',
        'The old are asked to shake off their aches and the young to come leaping like deer. There is to be a meal at which every listener can eat enough to last a lifetime. The first course is a story about a child who loves her lessons.',
        'That is how the long Life of Euphrosyne opens. We have no name for the host. The work may go back to the century of her death. Even the oldest surviving copy of the long version identified by the scholar Yulia Zhurina is from the early sixteenth century. The writer can tell us what her father felt when he learnt that his daughter had become a nun. We should be slower to claim that we know.',
        'He kisses her. He has a prayer to make, even with a soul rubbed raw. She must enter the chamber of her bridegroom. There is a terrible distance between the wedding he wanted for her and the one for which he is already learning to pray. She seems deaf to him. The next thing she does for other people, so far as we know, is with her pen.'],
      ['How much can you take?',
        'The Life lets us into the chamber in Holy Wisdom just long enough to see a second kind of copying going on. The girl who loved to learn gathers thoughts like a bee filling a comb. She is at work on the kind of mind she will have to live with. When she moves to Seltso she takes some books with her.',
        'Read her prayer there. She remembers the command to take nothing on the road. Well, a staff. She has brought nothing. Only a prayer. And these books. And three loaves.',
        'Perhaps you hear the humour in that inventory. I hear an argument too. A person can receive so much from a book that the bread on the table has to be shared. She calls God the one who feeds her, clothes the naked and helps those who suffer wrong. When the writer comes to praise her at the end, listen for the very same occupations.'],
      ['Learning her letters',
        'Another girl comes for lessons. The family believe Gorodislava will be home before long. When her father sends for her, Euphrosyne says there are still letters to learn. By now he has two daughters in religion. This time he weeps with the younger in his arms.',
        'It happens again in the next generation. Her brother comes with his wife and children. The long Life lets us hear the girls welcome their aunt’s offer of a place with Christ. It also tells us the abbess can see at a glance whom God has chosen. In the short Life preserved in Lviv the girls have no words at all. Their father still speaks.',
        'The writers believe that the girls can receive a call more important than their families’ plans. There is real freedom in that belief for a princess whose marriage can be arranged for her. How quickly the same freedom could be taken away if an abbess’s certainty were allowed to settle the question for somebody else. Neither telling gives us private access to the girls. No spiritual insight confers a right to compel a vocation.'],
      ['Gold that stays, gold that travels',
        'Lazar Bohsha made a cross for her church in 1161. Turn it over in the description and the craftsman asks for help from God. Read along the edge and you meet the most stringent prohibition on taking the cross away. Neither sale nor gift is to part it from the house. The cross disappeared at Mogilev in 1941. The work brought to Polotsk in 1997 is a reconstruction.',
        'Now read what the long Life says she did with another treasure. She asked to see the Mother of God showing the way, the Hodegetria. Mary points to the child in her arms. In the account, Luke the Evangelist painted the image and an emperor sent seven hundred men for it. The Church’s short account in English speaks of a copy. The story of Luke tells us how close the writer takes the image to be to a living face. It cannot establish the hand that painted the panel.',
        'In the Orthodox understanding of an icon, the possibility of painting the face of Christ depends on his having taken flesh. You could have seen him in the arms of his mother. For Thomas Hopko it matters that the kingdom is present to us and we to the kingdom. A relation can be renewed when people stand before that face. Each Tuesday, in the Life, the image she longed to see goes out among the churches.'],
      ['What God needs from a builder',
        'Ivan, who is in charge of building the first stone church, wants to know who keeps waking him up. He has a good candidate in mind. Was it Euphrosyne who sent to get him out of bed? She says no. The writer rests in the conviction that the Saviour takes an interest in getting a man to work on time. When the bricks run out the whole building comes to a standstill. The woman who has been given the greater things prays for the lesser ones too.',
        'At last the crowd goes home. Now that the church is finished she lies face down in it and says that the Most High does not live in temples made by hand. What does she want him to do there? Be a shepherd and keep the door. One sheep is worth preventing a wolf from carrying away.'],
      ['A river in the sickroom',
        'At the end she travels to Jerusalem, still asking for things. She wants a gate opened. She wants to die here and be received into the Jerusalem above. She wants to go to the Jordan. She falls ill.',
        'Her companions go without her. When they come back with water she gets up to drink and pours it over her whole body. The four words about the hands that copied the books have stayed with me. Now a gift passes through other hands, to a woman who has reached the limit of what she can do for herself.',
        'After the water comes the prayer of a sinner. For her last example she chooses Peter in tears over his denial of Christ. If the writer is right about the food at that first table, a person can live on this for a very long time. Even after that betrayal Peter did not despair of himself.']
    ],
    response:'Think of something you can still give someone who cannot go where they hoped to go. Ask what, if anything, they would like brought back. There are times when the right gift might be the story of what you saw.',
    evidence:[
      [ed,'pp. 1–2 and 5–6. The invitation, the milk, the father’s lament and the copying of books.',sap(1)],
      ['polotskWisdom','Wisdom 5.15–16, the first food at the feast.','27005015'+webText('But the righteous live forever')],
      [short,'Zhurina on date and transmission, p. 132, including the note of 1608. On pp. 133–34 the short Life itself.',page(2)],
      [over,'On the long Life and its later style, first paragraph under Житие. For her family, see Биография.',webText('Согласно Житию')],
      ['polotskProverbs','Proverbs 10.3 and the reader who need never go hungry again.'],
      [ed,'pp. 6–9, especially the prayer on p. 9. Compare the list of gifts she becomes on p. 21.',sap(9)],
      [fe,'First two paragraphs. The only things mentioned for the move are the books.',webText('Setting out for Seltso')],
      ['polotskMark','Mark 6.7–13. Compare the conditions of travel in verse 8.',ask],
      [ed,'pp. 9–11. Gorodislava becomes Eudokia. Listen for her cousin Zvenislava too.',sap(9)],
      [ed,'pp. 16–17. The blessing of the nieces. Different copies name the successor differently.',sap(16)],
      [x,'The words on the reverse and the sides, the crisis of 1941 and the making of a new cross.',webText('Краткая надпись на оборотной его стороне')],
      ['polotskSerbinovich','The earlier transcription along the edge of the cross, pp. 25–26.',page(39)],
      [ed,'pp. 14–15, where Michael travels to the emperor and Patriarch Luke. Compare the copy in the OCA Life.',sap(14)],
      [byz,'For the tradition about the painter and the movement of Mary’s hand, see the opening and closing paragraphs.',webText('The Mother of God holds her Divine Child')],
      ['polotskIcons','On the incarnation and the two directions of presence, first paragraph.'],
      [ed,'pp. 11–13. The two wonders and the dedication prayer.',sap(11)],
      [over,'On the architect and the survival of the stone church. The name is given as Ioann.',webText('Под рук. зодчего Иоанна')],
      ['polotskActs','Acts 7.47–50. The prayer names Solomon. Compare Stephen’s speech about him.',throne],
      ['polotskJohn','John 10.1–16. Read the gate, the gatekeeper and the shepherd separately.','51010003'+webText('The gatekeeper opens it for him')],
      [ed,'pp. 17–22. The visits, illness, Jordan, Peter and death. The day on p. 21 differs from the heading on p. 1.',sap(17)],
      [over,'The narrative gives no year of death. For the arguments for 1173 and 1167 see the paragraph beginning Год кончины.',webText('Год кончины Е. в Житии не указан')],
      [ch,'The two calendar dates given for the feast in the monastery directory.']
    ],
    books:[work,bio,'polotsk-1910','polotsk-1841'],deeper:[work,'Start at the meal on the very first page. Listen to how often the food changes, from milk to seed, to bread for the table of Christ. The shorter telling makes a remarkable second reading.','polotsk-brief'],
    next:['antony','Athanasius’s bee goes out in search of neighbours. Euphrosyne’s fills a comb with thoughts. Go back to the last thing Antony learns from them.']
  }]
} satisfies Batch
