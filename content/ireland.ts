import {s,oca,type Batch} from './batch.ts'
import type {GuidePart} from './model.ts'

const parts:[number,number,number,string,string][]=[
  [1,5,5,'The son of a deacon','Take the names slowly. How much is said of Patrick’s first home? Then stay with the long profession of faith in §4. Who has made the first move?'],
  [6,12,5,'A stone in the mud','It has cost him something to begin writing. Consider the difference between the authority needed to sound convincing and the authority to report what God has done for you. Where does the stone end up?'],
  [13,18,5,'From the sheep to a ship','Who does he want to listen? Keep the voice in the night distinct from what Patrick says he did in daylight, including the awkward first encounter with the captain. The quantities of prayer describe his memory of captivity.'],
  [19,22,4,'The captain’s question','Follow the provisions, right down to the food he will refuse. Patrick interprets the terrifying night that follows in the light of Scripture. Where do you lose the thread of the journey? He is a difficult guide to its chronology.'],
  [23,25,4,'The prayer of another','Move between his parents’ words, the letter from Ireland and the sound he understands as the Spirit praying in him. How does he recognise the last voice?'],
  [26,32,5,'His friend’s part','He was told something about the hearing in his absence. Which parts of his friend’s behaviour does that report make harder to understand? Resist supplying a name for the old sin.'],
  [33,37,5,'Gifts and tears','Try hearing these paragraphs as an answer to an accusation. Then listen for the things he is grateful to have been spared. Who would have liked him to stay?'],
  [38,41,5,'An argument full of other voices','Notice what happens to Patrick’s own voice in §40. Let the chain of biblical texts run on until you hear him say the name of the country again. What has he come to expect of the future?'],
  [42,47,6,'Who works hardest?','The young woman comes to him with a message she has already received. Stay with the distinction between the noblewoman and the people held in slavery. What freedom does he himself lack when he thinks of travelling?'],
  [48,54,5,'The cost of the shoes','List what Patrick receives, refuses, gives and loses. Why should the women be hurt? Notice the chilling unit of account in §53. What can this reckoning establish and what does the reader have to take on trust?'],
  [55,58,4,'What could he pay back?','Return is still his concern. Try to follow how an argument about being paid for his ministry has become an argument about what the minister owes God.'],
  [59,62,4,'Someone may find this','There is violent imagery in his thoughts of death. Read through the contrast between the two suns to his last request. Whose judgement is now being invited? Compare the first words of §1.']
]
const guide:GuidePart[]=parts.map(([a,b,minutes,title,pause])=>({
  title,pause,movement:a<13?'A reason to write':a<26?'Away and home':a<42?'Under scrutiny':'An account of his service',
  reading:{source:'patConf',span:'§§'+a+'–'+b,minutes,anchor:'C'+String(a).padStart(2,'0')+'_eng',cue:'In McCarthy’s English Confession begin at '+a+'. '+(b===62?'Read through the final words before the download link. The notes on translation are separate.':'Stop just before '+(b+1)+'. The small notes supply biblical and historical references.')}
}))

export default {
  sources:{
    ireland:s('National Proper for Ireland','Irish Catholic Bishops’ Conference','Approved liturgical texts. Brigid, abbess, p. 11, and Patrick, bishop, p. 17. PDF pages 12 and 18.','https://www.catholicbishops.ie/wp-content/uploads/2024/09/National-Proper-for-Ireland-web.pdf'),
    patO:s('Saint Patrick, Bishop of Armagh, Enlightener of Ireland',oca,'Lives of the Saints, 17 March.','https://www.oca.org/saints/lives/2026/03/17/100821-saint-patrick-bishop-of-armagh-enlightener-of-ireland'),
    patConf:s('Confession','Patrick of Ireland','Tr. Pádraig McCarthy. Royal Irish Academy, St Patrick’s Confessio, English text with notes. Numbered §§1–62.','https://www.confessio.ie/etexts/confessio_english'),
    patEp:s('Letter to the soldiers of Coroticus','Patrick of Ireland','Tr. Pádraig McCarthy. Royal Irish Academy, St Patrick’s Confessio, English text with notes. Numbered §§1–21.','https://www.confessio.ie/etexts/epistola_english'),
    patKelly:s('St Patrick’s Writings · Confessio and Epistola','David Kelly','Royal Irish Academy, St Patrick’s Confessio. The setting in Roman Britain, authorship, language and aims of the two writings.','https://confessio.ie/more/article_kelly'),
    patBook:s('Patrick · The Pilgrim Apostle of Ireland','Máire B. de Paor','HarperCollins, 2002. 320 pp. ISBN 9780060009021. Google Books record.','https://books.google.com/books/about/Patrick.html?id=rSY0oZWgIp4C','Borrow'),
    briO:s('Venerable Brigid (Bridget) of Ireland',oca,'Lives of the Saints, 1 February.','https://www.oca.org/saints/lives/2026/02/01/100406-venerable-brigid-bridget-of-ireland'),
    briC:s('Feast of Saint Brigid','Irish Catholic Bishops’ Conference','31 January 2022. Includes the joint statement from the bishops of Kildare and Leighlin and of Meath and Kildare.','https://www.catholicbishops.ie/2022/01/31/feast-of-saint-brigid/'),
    briLife:s('On the Life of Saint Brigit','Anonymous Middle Irish homilist','Tr. Whitley Stokes, Three Middle-Irish Homilies on the Lives of Saints Patrick, Brigit and Columba, 1877, pp. 51–87. University College Cork, CELT, T201010.','https://celt.ucc.ie/document/T201010/'),
    briUC:s('Brigit · Saint or Goddess?','Department of Early and Medieval Irish, University College Cork','31 January 2022. A short account of the difficulty of reading the different bodies of evidence.','https://www.ucc.ie/en/smg/newsevents/brigit-saint-or-goddess.html'),
    briH:s('Two Lives of Saint Brigid','Cogitosus and the anonymous author of the Vita Prima','Edited and translated by Philip Freeman. Four Courts Press, 2024. 192 pp. ISBN 9781801511162.','https://www.fourcourtspress.ie/books/2024/two-lives-of-saint-brigid','Purchase','Latin and English')
  },
  art:{
    patrick:{file:'patAr.jpg',size:[371,1600],title:'Saint Patrick, transept window',maker:'Glass artist unidentified here · photograph by Andreas F. Borchert',date:'9 September 2012',collection:'St James’ Church, Glenbeigh, Co. Kerry · via Wikimedia Commons, resized',licence:'CC BY-SA 3.0 DE',licenceUrl:'https://creativecommons.org/licenses/by-sa/3.0/de/',url:'https://commons.wikimedia.org/wiki/File:Glenbeigh_St._James%27_Church_Transept_Window_Saint_Patrick_2012_09_09.jpg',checked:'2026-12-26',alt:'A bishop in green framed by a narrow lancet of clear and coloured glass.'},
    brigid:{file:'briAr.jpg',size:[587,1600],title:'Saint Brigid',maker:'Harry Clarke · photograph by NateBergin',date:'photographed 12 August 2025',collection:'Honan Chapel, Cork · via Wikimedia Commons, resized',licence:'CC BY 4.0',licenceUrl:'https://creativecommons.org/licenses/by/4.0/',url:'https://commons.wikimedia.org/wiki/File:17_St_Brigid%2C_Harry_Clarke%2C_Honan_Chapel_Stained_Glass.png',checked:'2026-12-26',alt:'A tall stained-glass figure veiled in blue, with the head of a red animal at her side.'}
  },
  guides:{confessio:guide},
  books:{
    confessio:{title:'Confession · Confessio',by:'Patrick of Ireland',genre:'Own words',art:'patrick',scope:'A personal defence and act of thanksgiving · 62 sections',
      note:'Take all of it, from the boy taken from home to the old writer imagining his reader. The geography is difficult and some transitions are bewildering. Keep asking what it is that he fears his readers will misunderstand. The notes in McCarthy help with the many voices of Scripture.',
      editions:[['patConf','Read the entire English text from §1. The notes on translation follow §62. The menu also gives access to the Latin and manuscript images.','C01_eng'],['patKelly','For the setting and the limits of what these two writings can tell us. Read after Patrick.']]},
    coroticus:{title:'Letter to the soldiers of Coroticus',by:'Patrick of Ireland',genre:'Own words',scope:'A public rebuke · 21 sections',
      note:'Read at one sitting if you can. Violence against the newly baptised provokes this furious letter. The appeal to the person who will have to read it aloud changes the situation again. Consider what that reader is being asked to risk.',
      editions:[['patEp','McCarthy, complete letter. If pressed for time pair §§1–4 with §21.','E01_eng']]},
    'pilgrim-patrick':{title:'Patrick · The Pilgrim Apostle of Ireland',by:'Máire B. de Paor',genre:'Life',scope:'Biographical reconstruction · 320 pages',
      note:'For a reader drawn to the way Patrick writes. Test de Paor’s case for a literary artist against his protestations of poor education. A reconstruction from two texts leaves much of the life in shadow. Have your own reading of the shorter letter in mind first.',
      editions:[['patBook','Library details for the HarperCollins edition. The two writings themselves are freely available through the Royal Irish Academy.']]},
    'two-lives':{title:'Two Lives of Saint Brigid',by:'Cogitosus and the author of the Vita Prima',genre:'Life',scope:'Two Latin Lives in Latin and English · 192 pages',art:'brigid',
      note:'The best next step for someone who wants more than favourite miracles. Read Cogitosus first and mark every time someone asks Brigid for something. Take the Vita Prima more slowly, noticing changes of place. The two narratives take us much closer to early Kildare than the Middle Irish homily alone can do.',
      editions:[['briH','Freeman’s introduction, Latin texts and English translations. The publisher describes both works. For a free, different narrative use Stokes.']]},
    'brigit':{title:'On the Life of Saint Brigit',by:'Anonymous Middle Irish homilist',genre:'Life',scope:'Medieval sermon · pp. 51–87 in Stokes',
      note:'The opening commentary on virginity sets the Life within a reading from Revelation. If its idiom is a barrier, begin in the dairy, then read the whole sermon as a series of stories offered to a congregation. The old translation has gaps and conjectures.',
      editions:[['briLife','Stokes, English text with printed page markers. Start at 51. To find the story about the loom, go to 83.','pb.51']]}
  },
  extras:{
    'shepherd-prayer':{person:'patrick',title:'Before the voice in the night',note:'Read the last sentence again. There is something the old man can see about the boy that the boy could hardly have told us. Patrick is remembering a time of enslavement. The numbers belong to his memories, and the snow to the work he had little choice about doing.',
      reading:{source:'patConf',span:'§16 · with the sheep',minutes:1,anchor:'C16_eng',cue:'Read both paragraphs of §16 in McCarthy’s English text. Stop before the dream of the ship in §17. What grows alongside the habit of prayer?'}},
    captives:{person:'patrick',title:'A letter to be read in public',note:'Patrick remembers white robes still fresh from baptism. Where might the person reading this letter be standing?',
      reading:{source:'patEp',span:'Letter to the soldiers · §§1–4 and 21',minutes:4,anchor:'E01_eng',cue:'Read through his three causes for grief in §4, then go to the final paragraph, §21. The passage speaks of killing and enslavement.'}},
    loom:{person:'brigid',title:'A beam from a loom',note:'This time Brigid is the person being fed. Look at what an act of hospitality can cost the host.',
      reading:{source:'briLife',span:'p. 83 · the widow Lassair',minutes:1,anchor:'pb.83',cue:'Find Lassair on p. 83 and read that one paragraph about a calf and the beam of a loom. Stop at the reunion of calf and mother.'}}
  },
  people:[
    {id:'patrick',name:'Patrick of Ireland',aliases:['Patricius','Pádraig','Patrick of Armagh','Saint Patrick'],dates:'5th century',century:5,region:'Britain and Ireland',place:'Roman Britain and Ireland',setting:'Early',states:['Formerly enslaved','Shepherd','Bishop','Missionary','Writer'],themes:['Slavery','Freedom','Prayer at work','Dreams','Discernment','Baptism','Intercession','Grace'],art:'patrick',extended:true,
      recognition:[['Catholic','ireland','National Proper for Ireland · 17 March, p. 17','page=18'],['Eastern Orthodox','patO','OCA · 17 March']],
      title:'He could read no further',
      scene:'At home again with his parents in Britain, Patrick sees a man carrying more letters than he can count. One is for him. As he begins to read it, he hears voices from the far side of Ireland.',
      question:'How can he tell whose voice he is hearing when he prays?',
      reading:{source:'patConf',span:'§§23–25',minutes:4,anchor:'C23_eng',cue:'Begin with his parents’ welcome in §23. Read all three nights, stopping before the accusation in §26. Watch for the moment in the last scene when Patrick remembers something he has read.'},
      sections:[
        ['Two invitations','The son of a deacon and grandson of a priest, Patrick says that at about sixteen he did not know God. He was taken from home and enslaved in Ireland. The turning point, as he sees it looking back, came while he was out tending sheep. Words of prayer came to him more and more frequently. His account of praying in the open, even in ice and rain, is the testimony of someone who had little choice about working there.',
          'After six years he ran away. A voice in the night had told him a ship was ready. In the story of the letter there are now two invitations to be weighed. His parents ask him never to leave again. The people he thinks he hears by the wood ask him to come and walk among them. We are apt to remember the second request and forget the first.'],
        ['Someone already at prayer','Those voices come from a place. The next is harder to locate. Was it beside him or within him? By the third account he seems to be watching prayer take place inside his own body. He tells us how he made sense of it when he woke. He remembered Paul writing to the Romans about the Spirit coming to the aid of people who hardly know what to pray for.',
          'If the Spirit can intercede within a person, there is more than one answer to the question of who was praying on the hillside. A man can have learnt to pray through long practice and still discover that another has been praying in him. This is Patrick’s reading of his experience. It gives no one else a means of identifying an unfamiliar voice.'],
        ['An interested witness','At §26 the ground shifts. Patrick has had to answer to his superiors. A friend has disclosed a fault long ago confessed to him. In the bishop’s account, the story of his calling is also a defence of the work that followed, including what he did with other people’s money. At §49 look at the hurt he causes by returning gifts.',
          'Read his other surviving work to hear how he uses his authority. A raid has left some of the newly baptised dead and others in captivity. He wants his letter read where the man whose soldiers he addresses can hear it. The possibility of repentance stays open to them. He names a consequence he expects it to have for the women they hold.']
      ],
      response:'Read §23 once for each invitation. Let the request that you initially passed over have its full weight.',
      evidence:[['patConf','§§1–2, 16–18, 23–32 and 48–53','C16_eng'],['patEp','The failed delegation and the final demand, §§3 and 21','E03_eng'],['patKelly','The setting in Britain and the retrospective character of Patrick’s account']],
      books:['confessio','coroticus','pilgrim-patrick'],deeper:['confessio','Go back to the boy at the beginning. Read through to the moment when Patrick imagines somebody finding this writing after he is gone.'],next:['nino','Compare the voices heard by an escaped prisoner with the king who comes to call on the God of a captive.']},
    {id:'brigid',name:'Brigid of Kildare',aliases:['Brigit of Kildare','Bridget of Ireland','Bríd','Bride','Mary of the Gael','Brighid'],dates:'traditionally 5th–6th centuries',century:6,region:'Britain and Ireland',place:'Kildare, Ireland',setting:'Early',states:['Abbess','Monastic','Founder'],themes:['Almsgiving','Hospitality','Prayer at work','Manual labour','Care at home','Slavery','Freedom','Food','Providence'],art:'brigid',
      recognition:[['Catholic','ireland','National Proper for Ireland · 1 February, p. 11','page=12'],['Eastern Orthodox','briO','OCA · 1 February']],
      title:'The thirteenth share',
      scene:'Brigid ignores her father’s refusal and goes to visit her mother, worn out by work and still enslaved. She takes the dairy in hand. The herdsman watches her dividing the butter.',
      question:'Where does the portion set aside for Christ actually go?',
      reading:{source:'briLife',span:'pp. 61–63',minutes:4,anchor:'pb.61',cue:'On p. 61 find the visit to her mother in bondage. Continue through the prayer in the kitchen and the release of her mother. Stop before they go to her father’s house. Kine are cattle.'},
      sections:[
        ['One share larger than the rest','Twelve portions in honour of the apostles and a larger one for Christ. Then she gives all thirteen away to the poor. This is a sermon. It teaches its hearers to recognise a person by showing them where the butter goes.',
          'What will the owners say? The calves look well fed. The hamper is enormous. Each time Brigid slips back into the kitchen the story lets us hear what she prays. The homilist attributes the inexhaustible supply to God’s care for her honour. Once she has the owners’ attention, she asks for a particular person’s freedom.'],
        ['A guest with an appetite','Brigid is remembered as the abbess who founded a community of women and men at Kildare. There are early Latin Lives and a much larger tradition of stories. The Middle Irish preacher writes centuries after the time in which she is placed. Even the relationship of the saint to earlier traditions about a goddess of the same name is disputed. A sermon gives us no inventory of a historical dairy.',
          'Try the much shorter story of Lassair on p. 83. The widow has burnt part of her loom to cook a calf for her guest. The miracle restores both. A host who loses the means of earning her living has paid a great deal for the honour of entertaining a saint. How often do the stories of abundance begin with somebody who cannot afford to be generous?']
      ],
      response:'Consider the last meal someone else provided. What did it cost in labour, and was the person who did the work able to sit down too?',
      evidence:[['briLife','The dairy, pp. 61–63, the veil, p. 67, and Lassair, p. 83','pb.61'],['briC','The double monastery and the tradition of hospitality'],['briUC','Kildare and the problem of the name'],['briH','The earlier Latin sources, publisher’s account']],
      books:['two-lives','brigit','south-english'],deeper:['two-lives','Change witnesses. Look for a woman able to command resources as well as one expected to give them away.'],next:['olympias','This deaconess has a small fortune, and no shortage of advice about where it should go.']}
  ]
} satisfies Batch
