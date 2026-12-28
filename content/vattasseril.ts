import {s, webText, type Batch} from './batch.ts'

const id='dionysius-vattasseril', name='Dionysius of Vattasseril', priest='Vattasseril Geevarghese Kathanar'
const c='Malankara Orthodox Syrian Church', tr='Beth Mardutho, The Syriac Institute · Internet Archive'
const k='kyamthaOriginal', m='vattasserilOriginal', a='vatIrenaios', b='vatMathew', v='vatSamuel', f='vatFeast', h='vatHistory', t='vatTimothy', p='vatPeace'
const sunday='Kyamtha Prarthanakramam · with the order of Qurbana', hymns=priest+' and Konattu Mathan Kathanar'
const textbook='Mathopadesa Sarangal · Basic Doctrines of the Church', study='Truth Triumphs · Life and Achievements of Metropolitan Mar Dionysius VI'
const castle='Vattasseril Tirumeni · Malankara Sabhayude Kotta', castleBy='Joseph Cheeran, K. V. Mammen and P. C. Mathew'
const ged='Gorgias Encyclopedic Dictionary of the Syriac Heritage, electronic edition.', bible='New American Bible, Revised Edition · USCCB'
const administration=webText('Spiritual authority here referred'), split=webText('The third major split')

export default {
  art:{
    vattasseril:{file:'vatArt.jpg',size:[278,396],title:'Geevarghese Mar Dionysius of Vattasseril',maker:'Anonymous artist',date:'Before 23 February 1934, according to the catalogue',collection:'Vattasseril Thirumeni portrait · Wikimedia Commons',licence:'Public domain',url:'https://commons.wikimedia.org/wiki/File:Geevarghese_Mar_Dionysius_of_Vattasseril.jpg',checked:'2026-12-26',alt:'Dionysius in a dark robe, his beard turning white, with a cross and a staff.'},
    twoNames:{file:'two-names.jpg',size:[1084,1600],title:'At the foot of the notice · Kyamtha Prarthanakramam, p. ii',maker:hymns+' · Malayala Manorama Company, Kottayam',date:'1902',collection:'Servants of Knowledge, Malayalam Heritage · Internet Archive',licence:'Public domain',url:'https://archive.org/details/1902-kyamthaprarthanakramam',checked:'2026-12-26',alt:'A page in Malayalam. Two printed names set close together on the right, his and Konat’s, each ending in the word for priest.'}
  },
  sources:{
    [k]:s(sunday,hymns,'Malayala Manorama Company, Kottayam, 1902. Malayalam Sunday offices and Eucharist translated from Syriac. Servants of Knowledge scan.','https://archive.org/download/1902-kyamthaprarthanakramam/1902-kyamthaprarthanakramam.pdf','Free','Malayalam'),
    [m]:s('Mathopadesa Sarangal',priest,'Third edition, Mar Thomas Press, Kottayam, 1908. Kerala Archives scan. The page numbers are in Malayalam numerals.','https://archive.org/download/1908_Mathopadesa_Sarangal/1908_mathopadesa_sarangal.pdf','Free','Malayalam'),
    [a]:s('Basic Doctrines of the Church',name,'Translated with an introduction by Metropolitan Yakob Mar Irenaios. MOC Publications, Devalokam, Kottayam, December 2006. Indian Orthodox Church in Germany. Faint print.','https://iocgermany.church/wp-content/uploads/2026/03/Basic-doctrines-of-the-church-true-translation-of-Matopadesha-sarangal.pdf'),
    [b]:s('Quintessence of Religious Doctrines',name,'Translation and commentary by O. M. Mathew Oruvattithara. Mor Adai Study Centre and SOCMNet, Changanacherry, December 2006. '+tr+'.','https://archive.org/download/quintessenceofre0000mord/quintessenceofre0000mord.pdf'),
    [v]:s(study,'V. C. Samuel','First impression, Malankara Orthodox Church Publications, Kottayam, 1986. '+tr+'. Some cropped edges. P. 33 missing from the scan.','https://archive.org/download/truthtriumphslif0000vcsa/truthtriumphslif0000vcsa.pdf'),
    vatReader:s(study,'V. C. Samuel','Same copy, in the page viewer. Use printed page numbers for the references.','https://archive.org/details/truthtriumphslif0000vcsa'),
    vatCastle:s(castle,castleBy,'Third edition, Kottackal Publishers, Kottayam, February 2002. Scanned in spreads. The title page gives all three authors and corrects the catalogue’s language tag.','https://archive.org/download/vattasseril/vattasseril.pdf','Free','Malayalam'),
    vatDheer:s('Dheerodatha Vishudhan','C. K. Kochukoshy','Saint Dionysius Foundation, Kottayam, second edition, February 2011. Spreads. The introduction by P. C. Alexander and the author’s preface are in English.','https://archive.org/download/DheerodathaVishudhan/Dheerodatha_Vishudhan.pdf','Free','Malayalam'),
    [f]:s('St Geevarghese Mar Dionysius Vattasseril · February 23','Northeast American Diocese · '+c,'Feasts & Memorials. Follows Samuel. Read beside the account under the See of Antioch.','https://www.neamericandiocese.org/feasts/feasts_details/31'),
    vatChurch:s('St Geevarghese Mar Dionysius Vattasseril',c,'Saints of the Church. See especially the account of his private prayer.','https://mosc.in/saints/st-geevarghese-mar-dionysius-vattasseril/'),
    [h]:s('The Syriac Orthodox Church in Malankara / India','Malankara Syriac Christian Resources','History from the perspective of the Patriarchate. The introduction names several sources of this compilation.','https://www.syriacchristianity.in/MalankaraSyrianChurch/MalankaraHistory.htm'),
    vatKonat:s('Konat, Matta','George A. Kiraz',ged,'https://gedsh.bethmardutho.org/Konat-Matta'),
    vatContext:s('Malankara Syriac Orthodox Church','Thomas Joseph',ged,'https://gedsh.bethmardutho.org/Malankara-Syriac-Orthodox-Church'),
    vatLit:s('The Introduction of the West Syrian Liturgy in Malankara','Johns Abraham Konat','Malankara Sabha, English Quarterly, January–March 2026, pp. 15–20.','https://sbgocnj.org/wp-content/uploads/2026/01/malankara-sabha-english-quarterly-jan-mar-2026-online-edition.pdf'),
    [t]:s('1 Timothy 2','New American Bible, Revised Edition','United States Conference of Catholic Bishops.','https://bible.usccb.org/bible/1timothy/2'),
    [p]:s('First letter to the Thessalonians · 5','Paul',bible,'https://bible.usccb.org/bible/1thessalonians/5')
  },
  books:{
    kyamtha:{title:sunday,by:hymns,genre:'Prayer',art:'twoNames',scope:'Sunday prayer in Malayalam, 1902. A collaboration begun by Gregorios of Parumala.',
      note:'Begin with what the priests had to do about the metre. Try the eight evening petitions aloud. One way of listening for the work they did is to imagine the loss if a congregation could understand the words at last, but had to give up all the tunes.',
      editions:[[k,'The little book itself. After the two-page notice try the responses on pp. 29–30.','page=3']]},
    [id]:{title:textbook,by:name,genre:'Own words',art:'vattasseril',scope:'A teacher’s book for the Church, with Scripture alongside the text.',
      note:'For reading straight through in English I would use Irenaios. Try chapters 13 to 14 together. There is a child to be buried before the question of prayer in the abstract can arise. Then go back to chapter 10 in the other edition. The paragraph numbers do not quite agree. The little headings that introduce Mathew’s commentary are important.',
      editions:[[a,'Yakob Mar Irenaios. Burial and prayer, pp. 49–50. The short Life ends on p. 14. Read the publishers on p. 10 with the passage about orders on p. 46.','page=51'],
        [b,'O. M. Mathew. Longer, with a generous running exposition of his own. Holy Orders, pp. 72–73. Prayer in a house, p. 86. The departed, pp. 100–107.','page=74'],
        [m,'For comparison, third edition in Malayalam. Orders, p. 20. Prayer, p. 24. The saints, pp. 31–32.','page=24']]},
    'truth-triumphs':{title:study,by:'V. C. Samuel',genre:'Life',art:'vattasseril',scope:'English biography, study of the Church and defence of the Catholicate. Kottayam, 1986.',
      note:'Let Samuel introduce himself on pp. v–vii. Then take chapter II, pp. 29–66, at your own pace. Pause at the end of p. 38 before following a guest and his host into their dispute. If you get lost in the lawsuits, go straight to the last days on p. 65. Go back to chapter I for the history of the seminary and to III and IV for the author’s case. Leave time for the man in chapter V and for the notes, especially the one about the criminal case.',
      borrow:'For a bishop in the thick of a quarrel. Samuel has crossed the divide himself. See how far that helps him to understand the people left on the other side.',
      editions:[[v,'The text on p. 32 breaks off. A portrait of Gregorios intervenes and the scan resumes at p. 34. Use another copy for p. 33. For the choice of metropolitan compare the diocesan notice.','page=9'],
        ['vatReader','Same volume in the book viewer. The index follows the notes. Check the corrections after the bibliography.']]},
    'malankara-castle':{title:castle,by:castleBy,genre:'Life',scope:'A life gathered around the testimony of others. Malayalam.',
      note:'The stronghold in the title is the man. Among so many tributes look for the little history of a key. For a few lines the reader can see where it was kept, and begin to imagine what was at stake in the management of the Church’s money.',
      editions:[['vatCastle','Third edition. The two teachers, pp. 29–30. The deathbed, pp. 53–54. Turn the leaf for the remembrances by K. C. Mammen Mappillai.','page=27']]},
    'dheerodatha':{title:'Dheerodatha Vishudhan',by:'C. K. Kochukoshy',genre:'Life',scope:'A civil servant looks back on the life of the bishop. Malayalam, with English introductory pages.',
      note:'Read Alexander on colonial rule and the demand for a deed, then Kochukoshy on the books he had to hand. He chooses a very small word for what he thinks is lacking in even those accounts which do the bishop most honour.',
      editions:[['vatDheer','Second edition. Begin on the right, p. 13, read to the end of the preface on p. 16. The Malayalam narrative follows.','page=7']]}
  },
  extras:{
    'vattasseril-evening':{person:id,title:'An evening full of peace',note:'The petitions can be said in a house. Can the word “us” include someone to whom the door is shut?',reading:{source:k,span:'pp. 29–30 · eight petitions',minutes:2,anchor:'page=33',local:['kyamtha',3,3],cue:'Begin near the foot of p. 29, with the wings. Read through the petition that names Mary. Notice how things move here. Who stands still, who draws near, who takes up residence?'}},
    'vattasseril-house':{person:id,title:'A house full of public prayer',note:'What makes a prayer public? What makes it secret? Imagine both prayers being said by the same person in the same chair.',reading:{source:m,span:'XIV · p. 24, public and secret prayer to point 2',minutes:2,anchor:'page=28',local:['vattasseril',0,0],cue:'Start with the prayers composed by the fathers. Read down to the gathering at home.'}},
    'vattasseril-mediator':{person:id,title:'May I still ask you?',note:'Where is the step that the letter to Timothy does not take? What would have to be true of a Christian who has died for the priest’s argument to hold?',reading:{source:m,span:'XIX · two extracts, pp. 31–32',minutes:4,anchor:'page=35',local:['vattasseril',1,2],cue:'On p. 31 read the sentence about the knowledge of angels. On p. 32 listen for the same request made to two different people.',
      second:{source:t,span:'1 Timothy 2.1–6',anchor:'62002001'+webText('supplications, prayers, petitions'),cue:'Take the call to pray for everyone with the confession of one mediator. Stop at the testimony given in due time.'}}},
    'vattasseril-compare':{person:id,title:'Where does the sentence end?',note:'It is possible to preserve the contested sentence word for word and change what a reader hears. Keep a finger at the boundary between text and commentary.',reading:{source:a,span:'Chapter 10, p. 46 · point 5 and the line before 6',minutes:6,anchor:'page=48',cue:'Find Antioch in the first paragraph. Then go back to the publishers’ last paragraph on p. 10 and consider the word they use for such passages.',
      second:{source:b,span:'Theme 10, pp. 72–73 · point 6 and comment',anchor:'page=74',cue:'Read from 6 through the quotation from Jeremiah and the comment after it. Stop at 7. Which claims has the interpreter supplied?'}}},
    'vattasseril-visit':{person:id,title:'Two rooms in one seminary',note:'Samuel reports a meeting and gives the bishop words. His note 31 sends us to another historian. How would the interview be told by the man who was asked to withdraw his sentence?',reading:{source:v,span:'Chapter V, pp. 123–124 · the first two meetings',minutes:6,anchor:'page=163',cue:'Start with the small heading about peace. Follow the bishop to the Patriarch’s room, then read to the end of the account of his meeting with Kurien. Notice exactly where Samuel admits a gap.'}},
    'vattasseril-bill':{person:id,title:'Who paid for the injury?',note:'There are at least three people here. When the apology comes, who has the power to forgive whom? Whose answer have we still to hear?',reading:{source:v,span:'Chapter V, pp. 115–116, with note 13 on p. 144',minutes:4,anchor:'page=155',cue:'Begin at the last paragraph of p. 115 on prayer. Stop just before the paragraph on finance on the next page. Then read the very first note on p. 144 for the difference the bishop made to the prosecution.'}},
    'vattasseril-trust':{person:id,title:'One dispute in two tellings',note:'Each account is written from inside the division. Make two columns of the terms each uses for the man who comes to Kerala in 1912. How much of the case has already been decided in the choice of title?',reading:{source:f,span:'From spiritual authority to the installation',minutes:8,anchor:administration,cue:'Read the distinction between two sorts of authority. Go on to the letters sent after the installation of the Catholicos.',
      second:{source:h,span:'Section VIII · first two paragraphs',anchor:split,cue:'Begin with the two appointments and read the objections to the installation, up to the next heading.'}}}
  },
  people:[{
    id,name,dates:'1858–1934',setting:'Oriental Orthodox',community:c,century:20,region:'South Asia',place:'Mallappalli and Kottayam · Kerala, India',
    aliases:['Geevarghese Mar Dionysius','Mar Dionysius VI','Vattaseril Thirumeny','Wattesseril','Vattasseril Thirumeni','Malankara Sabha Bhasuran','Mor Dionysius Geevarghese','വട്ടശ്ശേരിൽ തിരുമേനി'],
    art:'vattasseril',recognition:[['Oriental Orthodox',f,c+' · 23 February in the Northeast American Diocese. For the declaration of sainthood by the Holy Episcopal Synod in 2003 see the short Life in Basic Doctrines, p. 14. The Syriac Orthodox account of the division is a separate witness to the history.']],
    states:['Teacher','Translator','Bishop','Monk'],themes:['Prayer at home','Liturgy','Intercession','Forgiveness','Authority','Conscience','Peace','Work','Scripture','The communion of saints'],
    extended:true,discovery:'Two teachers find a way for a household to pray the seven hours. Try saying the prayer for peace after you have seen where each priest stood nine years later.',
    title:'Two names at the foot of the page',
    scene:'In Kottayam two priests are getting a little book ready for the press. The Sunday songs the priests have sung in Syriac are to be sung by everyone in Malayalam. The tunes are to stay. Before the book goes out there is a difficulty to settle. Who has time to stop for prayer seven times a day?',
    question:'How often must you stop what you are doing if you are to pray without ceasing?',
    reading:{source:k,span:'The opening notice · pp. i–ii, through the instructions about the Creed',anchor:'page=3',minutes:4,local:['kyamtha',0,2],cue:'Listen for the first appearance of “we”. When you come to the seven hours, try to say what the teachers have changed and what they have left intact. Look at the names at the end.'},
    sections:[
      ['The work of a syllable',
        'Their teacher had made a start. Gregorios of Parumala had translated some of the songs and run out of time. When the two men came to put his versions beside the originals they had a third man to help them, Kandathil Eapen Geevarghese. Getting the right number of syllables in the right places was part of giving people back their share of the service.',
        'There are several accounts of who helped. Decades later the biographer V. C. Samuel includes a Hindu scholar. Samuel thinks the clergy too had difficulty following the Syriac. He has good reason to be interested in the quality of the teaching. At eighteen he had learnt the language almost unaided from a book by the first priest to sign this notice.'],
      ['The schoolmaster',
        'His name then was Geevarghese. Born in Mallappalli in 1858, he had studied English at school in Kottayam, read Syriac with Gregorios and travelled with him as his secretary. A priest by 1880, he took up teaching at the Old Seminary alongside Matta Konat, the second name on the page. The term Malpan means teacher. Both men had studied under Gregorios.',
        'The seminary was itself the prize in a dispute. Samuel has to tell us about a court decision before he can get his teachers into the classroom. Geevarghese helped to raise the money for another school by running a lottery. He became its principal. His book of Christian teaching grew out of his notes for the students at the seminary. In 1903, a year after the death of Gregorios, he became a monk.'],
      ['What can be moved',
        'The command to pray without ceasing comes in a letter which also asks the Thessalonians to encourage the fainthearted. It is possible to be so taken up with the first task that one is a positive impediment to the second.',
        'The two priests keep all seven hours in the book. One can still hear the difference between noon and night. Then they allow people to keep four of the hours in one sitting and three in another. It matters that the time can move. It matters too that no one has had to invent a new, inferior prayer for the people at home. Read [what the schoolmaster calls public prayer](#/read/vattasseril-house). Where might the Church be when its doors are shut?',
        'Even in secret prayer [the circle can be very wide](#/read/vattasseril-mediator). If you asked a friend yesterday to pray for you and your friend died in the night, can you ask again today? The one mediator between God and humanity is Christ. For Geevarghese it is precisely in him that the friend can help. He knows he must explain how the dead could hear the request. Notice how little he needs to claim for them.'],
      ['Two trustees',
        'In 1908 the Patriarch of Antioch consecrated Geevarghese a bishop with the name Dionysius. In 1909 he succeeded to the office of Malankara Metropolitan. Now the two schoolmasters and a layman, C. J. Kurien, were trustees together. Did the Patriarch’s authority in matters of faith and sacrament extend to control of the schools, parishes and money? Could a trustee in India sign over such a power?',
        'Look at the [sentence about ordination](#/read/vattasseril-compare) in the handbook. There stands the authority of the Patriarch of Antioch. In December 2006 two English editions appeared. One publisher has to explain why the sentence is still there. The other edition has a commentator who makes very clear that no local Church can set it aside on its own. The teacher could recognise a power to confer orders and still dispute what else came with it.',
        'In 1911 Patriarch Abdulla excommunicated Dionysius. Konat and Kurien took the Patriarch’s side. The division reached into families. Samuel, our biographer, grew up on that side too. He had seen Dionysius as a boy. He declined the suggestion that the bishop ordain him deacon.'],
      ['A visitor from the west',
        'In 1912 another patriarch, Abdul Messiah, came to Kerala. Was he still in office? [Try both accounts.](#/read/vattasseril-trust) For the people who remember Dionysius as a saint, here was a man with the authority to set aside the excommunication and to establish a Catholicos in India. The bishops could then provide a successor here. In the account loyal to Abdulla, a deposed man had presumed to exercise an authority he no longer possessed.',
        'The word Catholicos names a chief bishop. Who can give a Church such a head, and who can recognise him? Even Samuel, convinced that his subject was right, records that towards the end of his life Konat worked to have the Patriarch recognise the Catholicate. We know rather more about which side he took than we know about what he hoped for.',
        'There is a moment in Samuel’s account when Dionysius is [on his knees at the feet of the man who excommunicated him](#/read/vattasseril-visit). His plea for the Church meets a condition he says his conscience will not allow him to accept. People can kneel before one another and leave the room divided.'],
      ['Who could see him pray?',
        'Samuel takes pains to tell us that very few people knew about the bishop’s private prayer. In the Church’s memory he shut the door for it. I would be slow to fill in the silence with what he ought to have said about his enemies. We can follow the money a little further.',
        'In 1929 a man who worked for Dionysius was badly hurt in an attack. Samuel tells us, on the authority of the priest Jacob Manalil, that the bishop forgave the priest responsible when he wrote to apologise. Read [the paragraph and its footnote](#/read/vattasseril-bill). Dionysius intervened to limit the punishment and he paid for the injured man’s care. What did the man himself want? The cost of mercy might look quite different to the person who had been struck.',
        'In his last years Dionysius worked on a constitution he would not live to see adopted. In February 1934 the question arose how to pay for his funeral. A Malayalam Life preserves Manalil’s account of taking a key tied up in a handkerchief by the bed and shaking it. The sick man opened his eyes. There were 950 rupees in the box. There was another key for another box at Parumala.',
        'He died on 23 February. Turn back now to [the prayer in the little book](#/read/vattasseril-evening). The peace of Christ is asked to come and live among us. Who are the people for whom it would be least convenient if that prayer were answered?']
    ],
    response:'If there is a break in the day when you once used to pray, or wish you could, see what can be moved. Take just one petition into the time you actually have. Think of someone beside whose name you would still put your own.',
    books:['kyamtha',id,'truth-triumphs','malankara-castle','dheerodatha'],
    deeper:['truth-triumphs','Read Samuel’s confession at the beginning of the book. Then follow the bishop to the Patriarch’s room on p. 123.','vattasseril-visit'],
    next:['gregorios-parumala','Travel with the teacher who ran out of time. Look for a prayer on a wall in Jerusalem which he could have read at home.'],
    evidence:[
      [k,'The notice, pp. i–ii, including the names on the last two lines. The two groupings of the hours are described as an existing practice.','page=3'],
      ['vatLit','Johns Abraham Konat on the work of the two teachers and the metres, p. 19, left column. See pp. 15–18 on the long reception of the liturgy.','page=19'],
      [v,'Study without a tutor, p. 30. The translators and their helpers, p. 31. The name Kottarathil Sankunny Menon comes from this account.','page=62'],
      [f,'From Mallappalli to his work in schools. The diocese gives the year of consecration as 1908, as does Samuel on p. 34 despite p. 30. The schoolteacher’s title is glossed in Basic Doctrines, p. 10.'],
      ['vatKonat','The colleague. Matta, Mathen and Mathan are forms of the same name here.'],
      [v,'Court decision, seminary, handbook and school, pp. 30–32.','page=62'],
      [a,'Short Life and declaration by the Holy Episcopal Synod, pp. 13–14.','page=15'],
      [p,'1 Thessalonians 5.14–18.','60005014'+webText('cheer the fainthearted')],
      [m,'Chapter XIV, p. 24. Compare Irenaios, pp. 49–50, on burial and prayer.','page=28'],
      [m,'Chapter XIX, pp. 31–32. Compare Mathew on pp. 105–107. The friend who died is an example offered here to test the argument.','page=35'],
      [t,'1 Timothy 2.1–6. The extension of the argument to the departed is the teacher’s.','62002001'+webText('supplications, prayers, petitions')],
      [v,'Consecration, the succession and the trustees, pp. 34–39.','page=66'],
      [m,'Chapter X, p. 20, the line naming Antioch.','page=24'],
      [a,'Publishers, p. 10, with the text on p. 46.','page=12'],
      [b,'Text and comment on Holy Orders, pp. 72–73.','page=74'],
      [v,'Preface, pp. v–vi. Samuel saw him but did not know him personally. He explains his change of allegiance and his debt to Z. M. Paret.','page=9'],
      [f,'The distinction the diocese draws and its account of the Patriarch’s standing. Read through the letters of 1912 and 1913.',administration],
      [h,'Section VIII, first two paragraphs. The trustees, excommunication and contested act of 1912.',split],
      ['vatContext','Joseph gives the Patriarchate’s account of the relationship, with the dates of the divisions and the difficulties over church buildings.'],
      [v,'Konat and recognition of the Catholicate, p. 121. Note 26 on p. 144 refers to the memorial volume.','page=161'],
      [v,'The interview, pp. 123–124. Notes 31–34 on p. 144 distinguish the sources.','page=163'],
      [v,'From private prayer to the medical bill, pp. 115–116.','page=155'],
      ['vatChurch','The recollection of the closed door after the description of his public prayer.',webText('In addition to the liturgical hours of prayer')],
      [v,'Chapter V, notes 11–13 on pp. 143–144. The account and the note on sentencing come to us through Samuel.','page=185'],
      [v,'The seminary, draft constitution and will, pp. 65–66.','page=99'],
      ['vatCastle','The key and the two sums, pp. 53–54. The authors cite Manalil Yacob Kathanar, the bishop’s secretary, called Father Jacob Manalil in Samuel.','page=27'],
      [f,'The paragraph about his will gives his date of death. The heading gives the observance.'],
      [k,'The last three petitions on p. 29 and the first five on p. 30.','page=33']
    ]
  }]
} satisfies Batch
