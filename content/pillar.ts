import {s,webText} from './batch.ts'
import type {Citation,Person,Special} from './model.ts'

const day='2026-12-27'
const person='simeon-stylite'
export const calendarSources={
  syJuly:s('St. Simon the Stylite · July 27','Northeast American Diocese, Malankara Orthodox Syrian Church','Feasts & Memorials. Calendar listing only, under St. Simon the Stylite. For the identification see Doran on the Syriac commemoration.','https://www.neamericandiocese.org/feasts','Free','English',day),
  syName:s('Simeon the Stylite · ܫܡܥܘܢ ܐܣܛܘܢܝܐ','Syriaca.org','Person 744. For variant forms of the name.','https://syriaca.org/person/744','Free','English and Syriac',day),
  syMen:s('Menologion of Basil II','Byzantine calendar','Vatican Library, Vat. gr. 1613, p. 2, image 24. The entry for Symeon begins in gold above the picture. For personal study in the viewer.','https://digi.vatlib.it/view/MSS_Vat.gr.1613/0024','Free','Greek',day),
  syUrb:s('Menologium Graecorum · Pars prima','Ed. Annibale Albani','Urbino, 1727. September to November. Page 4 in print, 28 of the scan. Latin on the left. The printed text differs from the manuscript.','https://archive.org/download/bub_gb_layxa_CFQpEC/bub_gb_layxa_CFQpEC.pdf','Free','Greek and Latin',day)
}

export const september:Special={
  person,title:'The words beneath the pillar',
  reading:{source:'syMen',minutes:2,span:'p. 2',local:['september',0,0],
    lead:'A little Life to be read on 1 September. The account of prolonged fasting is dangerous to imitate. Notice the small allowance the writer makes for weariness.',
    cue:'Read the heading and the sixteen lines beneath the picture. The big O in the margin is the first word. Leave time to look at the hands.'},
  note:'Why give almost as much room to a single day away from work as to all the years on the pillar? Compare the Gospel in [the story Symeon told a visitor](#/read/symeon-snow). Which words did he remember?'
}
export const septemberNotes:Record<number,[string,string,Citation[]]>={
  0:['Two years to spare','The man in blue can reach the pillar. See how the upward turn of his hands is answered at a distance by the hands of the monk. What can pass between these two men?\n\nThe words under the painting are safest read as a commemoration. Theodoret already knew Symeon as a monk and a stylite when he wrote in the 440s. The reign of Leo I began in 457. By then Symeon had about two years to live.\n\nLook too at the last sentence. What part of his life counts as serving God? Compare the [other entry for September](#/read/theodora-notice) in the same volume. There the words are above the picture. The same arrangement in January gives us [a bishop under an arch](#/read/gregory-page).',
    [['syMen','The heading, miniature and text on page 2'],['syUrb','Compare the engraving and the shorter heading on p. 4','page=28'],['philMatthew','The first blessing · Matthew 5.3','48005003'],['syEst','Theodoret’s chapter and the year of Symeon’s death'],['syWal','The date of Leo’s accession',webText('457 Leo I')]]]
}

export const simeon:Person={
  id:person,name:'Simeon Stylites the Elder',
  aliases:['Symeon Stylites the Elder','Simeon the Pillar Saint','Simeon the Stylite','Symeon of Syria','Shemʿun the Stylite','Shemun the Stylite','Simon the Stylite','Siméon le Stylite','Συμεὼν ὁ Στυλίτης','ܫܡܥܘܢ ܐܣܛܘܢܝܐ'],
  dates:'Died 459',century:5,region:'Middle East',place:'Northern Syria, near Antioch',setting:'Early',states:['Hermit','Monastic'],
  themes:['Discernment','Silence','Prayer','Obedience','Solitude','Asceticism','Intercession'],art:'simeon',extended:true,
  recognition:[
    ['Catholic','mci','Byzantine Ruthenian calendar · 1 September with his mother',webText('Our Venerable Father Simeon the Stylite and his Mother')],
    ['Eastern Orthodox','simeO','OCA · 1 September'],
    ['Oriental Orthodox','syJuly','Malankara Orthodox Syrian · Northeast American Diocese, 27 July',webText('St. Simon the Stylite')]
  ],
  title:'An instruction to come down',
  scene:'Men carrying a message from the desert have a second set of instructions. What they do next will depend on how the monk on the pillar answers them.',
  question:'Could the freedom to leave a place be the best reason for staying there?',
  reading:{source:'simeO',span:'From the arrival of the crowds through the elders’ test',minutes:2,
    anchor:webText('A whole crowd of people'),
    lead:'A modern Orthodox telling. The elders have their doubts about a new way of praying. There is a threat of force.',
    cue:'Start when the crowd comes for healing. Read four paragraphs, including the visit of the patriarch. Stop when the messengers ask God to help Simeon.'},
  sections:[
    ['One foot',
      'A stylite lives on a column. How would you know, looking up at him, whether he was doing the will of God? He might be a man for whom even the ground on which other Christians walk was no longer good enough.',
      'The sixth-century church historian Evagrius tells us [how close Simeon came to the ground](#/read/symeon-foot). One messenger came. Simeon put a foot forward. There the man stopped him. The people of the desert, says Evagrius, had kept this story alive. He had looked for it in the written Lives and missed it.',
      'From below, the smallest movement can mean that a whole way of life is at an end. From above, there must be a moment in which only one of the two men knows he will be allowed to stay. What moves me is the readiness to lose even the form one’s love of God has taken. The danger lies in the power the elders give their messenger, to drag a man down if he refuses. We can admire the step and refuse that power.'],
    ['A day without sheep',
      'In the 440s, while the column was still occupied, a bishop named Theodoret wrote about its occupant. He had heard from Simeon himself about [the snowfall](#/read/symeon-snow) that kept the sheep in. The young shepherd of Sisan was free to go to church with his parents. The Gospel was being read. What did a person have to do to be among those whom Jesus called blessed?',
      'A man in the congregation proposed a life apart. It took years in the company of other men for Simeon to find out what that might mean. In the monastery at Tell ʿAda his austerities made it hard for the others to live with him. After ten years [he was asked to leave](#/read/symeon-order). His superiors had a serious objection. What if men less strong tried to follow his example?',
      'He came to Telneshe, near Antioch. For a time he could no more have taken a step outside his enclosure than the sheep could have gone out that day. He had fastened his ankle by a long chain to the rock. Inside the circle, in Theodoret’s lovely account, his mind was free to go beyond the heavens.',
      'Meletius, a churchman who visited him, suggested that such a mind might be able to keep a body in one place. [Simeon sent for a smith](#/read/symeon-smith). Notice who knows what in this story too. Theodoret has to tell us of the flight of the mind. Meletius can tell him what he saw under the leather next to the skin.'],
    ['A ladder for the man from Ravenna',
      'People wanted to touch him and take away something of the blessing in his clothes. Theodoret gives two reasons for getting out of reach. Simeon thought the honour excessive. It was also an exhausting way to live. So the first column went up. Successively taller ones followed. Now the man who wanted to be left alone could be seen from further away.',
      'Theodoret thinks [God meant him to be seen](#/read/symeon-rivers). In the Scriptures a prophet could find himself walking about stripped of his clothes so that someone would stop to ask a question. A man standing in the air can do much the same work. What did you go out to see? What did you hear while you were there?',
      'One visitor had come all the way [from Ravenna](#/read/symeon-ravenna). He had heard that Simeon did without food and sleep. Was he really human? While the bystanders took offence, Simeon had a ladder put up for the man. He showed him a wound on his foot and told him that he did eat. The visitor came down and went to tell Theodoret.',
      'The bishop admires feats of endurance that could kill a person. Leave them in the book. What a turn the story takes when the most generous thing the ascetic can offer a stranger is evidence of his own bodily need. Go back to the bishop’s visit in the first reading. Even up here, where Simeon has gone to live like an angel, a man has to come from Antioch to share with him the body of Christ.'],
    ['His mother at the wall',
      'Who else could have used that ladder? In the [Greek Life attributed to Antony](#/read/stylite-6), a writer who speaks as a disciple, his mother learns where he is after twenty years. She tries to climb the wall and falls. He promises that, if they are worthy, they will see each other in the world to come. The writer allows her an immediate answer. She wants to see him more than ever.',
      'They carry her through the gate only when she is dead. He weeps and appeals to the God who raised Lazarus. Her face breaks into a smile. They bury her where he will remember her when he prays. The mother who had spent years looking for her son will always be there when he turns to God.',
      'This is one way Christians told the story. A [Latin telling](#/read/symeon-weep) lets her live. The Orthodox reading calls her Martha. Take care with that name. There is another Simeon on another mountain in the next century, and a Life of his mother Martha too.',
      'A hymn gives this first mother a voice you could hear in church. And in one form of [the song’s recurring line](#/read/kontakion-6), for a moment it is she who prays for us all. If we have been wondering what spiritual power the man at the top possesses, listen to what the singers ask us to believe about the woman who cannot get in. Her intercession leaves us free to grieve the meeting she was denied.'],
    ['After the ninth hour',
      'Put the people on the ground back into [the timetable of his prayer](#/read/symeon-ninth). The night and much of the day belong to God. At about three in the afternoon he teaches. Then each person can bring a request. A labourer can have an answer, a quarrel can be settled. At sunset he begins again to talk with God.',
      'Stay with those two words, “once more”. Prayer can be interrupted. For Theodoret, God appears to have a very considerable interest in the interruption. He has given Simeon the power to teach. At the very hour the man comes away from speaking with God, people hear what the Spirit has taught him.',
      'In the long Syriac Life he gets tired of writing letters. The people he appeals to for the sake of widows and orphans are said to resent it. He will leave the matter to God. For three months there is [nobody to hear a complaint](#/read/symeon-keys). And something else has gone wrong. The people who bring gifts to thank God for their lives go away with the gifts still in their hands.',
      'In a vision at midnight he learns how much trouble he has caused by leaving this to God. Who did he think had sent him the people? He himself now needs someone to put in a word for him.'],
    ['Who gets the document back?',
      'In a Syriac manuscript dated 473, soon after the end of Simeon’s Life, there is a letter in the name of a priest called Cosmas and the people of Panir. They undertake to keep Friday and Sunday, to use honest weights and measures, to pay the labourer. [When a debt is paid](#/read/panir-7) they will give back the bond.',
      'The document in the creditor’s hands could still do its work against someone who owed nothing. One way of observing a holy day might be to make it possible for somebody else to sleep that night. The village has understood a limit on interest to apply even to old debts. The matching set of [instructions ascribed to Simeon](#/read/panir-4) survives in a different manuscript. We cannot be sure which words the village heard.',
      'Power could be used terribly. The same people promise to [withhold even a funeral escort](#/read/panir-8) from the dead of a household that defies the order. And in the story Evagrius tells next, [Simeon intervenes](#/read/symeon-prefect) to keep Jewish people in Antioch from getting back the synagogues Christians had taken from them.',
      'Theodoret already praises his hostility to Jews. The letter in the Syriac Life may owe its wording to the biographer. Believers reading these accounts still have to reckon with the praise. The freedom to pray and to gather that a Christian asks of a ruler belongs also to a Jewish neighbour.'],
    ['The same water',
      'Simeon could send a petitioner elsewhere. When Christians were divided over the Council of Chalcedon in 451, the issue was how to speak of Christ as fully divine and fully human, one and the same Son. Who could be trusted to teach that faith? Churches that disagreed had a stake in the answer a man like Simeon would give.',
      'Read [his letter to Bishop Basil](#/read/symeon-basil) as Evagrius preserves it. The writer accepts the council. He urges courage in the very words the messenger from the desert had spoken to him in the same history. [Other letters](#/read/symeon-leo) put his name to the opposite position. Robert Doran thinks the letter to Basil has a good claim to be genuine. It matters that almost everything we hear Simeon say has passed through someone else’s hands.',
      'Cyril of Scythopolis is writing a Life of Euthymius. In it the empress Eudocia sends all the way to Simeon to resolve her doubts. She already has a spring close by, he replies. Why go so far for [the very same water](#/read/symeon-spring)? Listen to Euthymius.',
      'A good story for the author of a Life of Euthymius. And a searching one for the reader of a Life of Simeon. If what we have come for is Christ himself, we could have an excellent reason for coming all this way and find him given to us close to home. Eudocia’s next step is to build a tower in the desert. This time the tower belongs to the person asking for help.'],
    ['The weight of his head',
      'The words [under the painting](#/read/symeon-page) say he served God for forty-seven years. In the Greek Life he spends all forty-seven on pillars. The Syriac writer [counts ten of them](#/read/telneshe-51) before the first pillar goes up. He died in 459. The Syriac procession takes him to Antioch. The Orthodox reading we began with places his burial near the pillar.',
      'The disciple in the Greek Life goes up because the people are waiting for a blessing. It takes him a long time to believe his master is dead. He lifts [Simeon’s hand to his own eyes](#/read/stylite-12).',
      'The Syriac Life gives us [a different arrangement of the hands](#/read/symeon-shoulder). Two disciples are holding him up. He takes their hands and tells them to love each other. He rests his head on the shoulder of one. It is they who put their hands over his eyes.',
      'It is the ninth hour.']
  ],
  response:'Is there someone whose request you have put into God’s hands? You might ask if a word from you would help. Ask before speaking for somebody else. And if a rule of prayer has begun to make it hard to care for yourself or your household, take that difficulty to a priest or guide you trust.',
  evidence:[
    ['simeO','The test, his mother, the years on the pillar and the burial',webText('A whole crowd of people')],
    ['syEvWPdf','Evagrius I.13 · pp. 24–26. The messenger and the report from the desert','page=46'],
    ['syEst','Doran · Sisa, Tell ʿAda, Telneshe, the letters and differing commemorations'],
    ['syName','Simeon, Symeon and Shemʿun'],
    ['syHV','Boero · the three Lives and the 473 manuscript, pp. 320–326','page=2'],
    ['syLTPdf','Theodoret XXVI.2–5, 10 · the snow, the superior and Meletius, pp. 1–4, 6–7','page=623'],
    ['syLTPdf','XXVI.11–12 and 21 · the columns, the prophets and the man from Ravenna, pp. 7–10 and 15–16','page=629'],
    ['syAn','The Life under the name of Antony · A, section 14, pp. 36 and 38','page=658'],
    ['syAnL','Latin version L · the mother in section 14, pp. 37, 39 and 41','page=659'],
    ['syPna','Kuper · the date of the Life on pp. 82–84. For the song see 19–24, especially note 55','page=15'],
    ['nnLc','Loosley Leeming · the two shrines and the mother of the younger man, p. 79. Compare pp. 99–100 on the difficulty of knowing where the Elder stood','page=98'],
    ['syLTPdf','XXVI.23–26 · the timetable, then the Jews and the emperor, pp. 16–18','page=638'],
    ['prHours','The ninth hour',webText('three in the afternoon')],
    ['syLentPdf','Lent · the two visitors after three months, pp. 159–160','page=58'],
    ['syCos','Letter from Panir · the undertakings and oath on pp. 186–187','page=808'],
    ['syPre','The attributed precepts · final instructions and sanctions on pp. 183–184','page=805'],
    ['syPanir2','Vat.sir.160 · 78v, the bonds'],
    ['syLentPdf','Lent · the people in white, the letter and the emperor, pp. 193–194','page=92'],
    ['syTorPdf','Torrey · what we can say about the letter against the return of the synagogues, pp. 254–257','page=3'],
    ['steinCouncil','Nostra aetate 4 · the Church and antisemitism',webText('the Jews should not be presented as rejected')],
    ['syFaithO','The Orthodox Faith · the teaching of the council'],
    ['syFaithChal','A later conversation · the Catholic and Syriac Orthodox declaration, paragraphs 3–4'],
    ['syEvWPdf','Evagrius II.10 · parts of the letter to Basil, pp. 78–79','page=100'],
    ['syTorPdf','The opposing letters and their attribution · pp. 257–264 and 267','page=6'],
    ['syOtt87','Cyril of Scythopolis · Life of Euthymius 30. The reply and the tower, leaves 87v–88r'],
    ['syMen','Menologion of Basil II · 1 September, p. 2'],
    ['syAn','Antony, A, section 28 · the years and the blessing, pp. 64 and 66','page=686'],
    ['syLentPdf','Lent · the years on p. 183, the disciples on p. 190, the entry into Antioch on pp. 196–198','page=82'],
    ['syWal','Evagrius · dates of the historian and his work']
  ],
  books:['telneshe','panir','stylite','syrian-monks','evagrius','monks-of-palestine','letters-on-the-pillar','kontakion','syria-georgia'],
  deeper:['telneshe','For three months the hearing of petitions stops. Read about the people who suffer, the two sorts of visitor and the man prepared to answer for Simeon.','symeon-keys'],
  next:['macrina','One more meeting of hands and eyes. When Gregory remembers his sister’s request, her eyes are already closed. What is there left for him to do? Read the note about the hand he lifts.']
}
