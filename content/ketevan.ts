import {journalViewer, pdfDownload, oca, s, sequence, webText, type Batch} from './batch.ts'
import type {Reading} from './model.ts'

const k='ketevan', b='queen-in-captivity', a='avalishvili', e='ketevanOriginal', x='ketevanEnglish'
const son='Teimuraz I of Kakheti', title='The Martyrdom of Queen Ketevan', z='Zurab Avalishvili'
const history='Teimuraz I and His Poem “The Martyrdom of Queen Ketevan”'
const page=(n:number)=>'page='+n
const verse=(n:number,span:string,p:number,cue:string):Reading=>({source:e,span,anchor:page(p),minutes:2,local:['ketevan',n,n],cue})
const t='Teim._I_Txz._Ket.Ded.__'

export default {
  art:{ketPrayer:{file:'ketC16.jpg',size:[803,600],alt:'On blue and white tiles, a veiled woman kneels, hands joined. A courtier behind her holds out a crown. A friar rests a hand on the arm of a chair.',title:'The Martyrdom of Ketevan · detail',maker:'Maker unknown · photographed by Tinatin Khidasheli, 2013',date:'18th century',collection:'Convento da Graça, Lisbon',licence:'Public domain · Wikimedia Commons',url:'https://commons.wikimedia.org/wiki/File:Martyrdom_of_Georgian_Queen_Ketevan._Convento_da_Gra%C3%A7a%2C_Lisbon._16.jpg',checked:'2026-12-26'}},
  sources:{
    ketGeorgian:s('26 სექტემბერი · კახეთის დედოფლისა ქეთევანისა','Georgian Patriarchate','13 September, 26 September civil in the Church calendar for 2026. Requires scripts.','https://patriarchate.ge/calendar/day/2026-09-26','Free','Georgian'),
    [x]:s('Greatmartyr Ketevan, Queen of Georgia',oca,'Lives of the Saints · 13 September. Contains a graphic account of torture.','https://www.oca.org/saints/lives/2026/09/13/102608-greatmartyr-ketevan-queen-of-georgia'),
    ketHymn:s('Greatmartyr Ketevan, Queen of Georgia · Troparion and Kontakion',oca,'13 September · tones 3 and 2','https://www.oca.org/saints/troparia/2026/09/13/102608-greatmartyr-ketevan-queen-of-georgia'),
    [e]:s('წამება ქეთევან დედოფლისა · '+title,son,'Tea Kartvelishvili, ed., Georgian National Centre of Manuscripts, Tbilisi, 2017. ISBN 9789941953941. PDF, 90 pages. Use page numbers. Searching the Georgian letters may fail because of the font.','https://openscience.ge/bitstreams/2c1b582b-196c-4391-aba1-a39e1a851bc1/download','Free','Georgian'),
    ketTitus:s('Txzulebani · წამება ქეთევან დედოფლისა',son,'TITUS, Frankfurt, 22 August 2016. Electronic text with continuation, pp. 126–137 in its numbering. “Strophe” marks each stanza.','https://titus.uni-frankfurt.de/texte/etcg/cauc/mgeo/teim-i/teim-073.htm','Free','Georgian'),
    ketPoem:s('წამება ქეთევან დედოფლისა',son,'Allgeo · plain web transcription, no critical apparatus. For comparison, including the variant at 25.','https://www.allgeo.org/index.php/ka/1178-i-8','Free','Georgian'),
    ketAva:s('თეიმურაზ-I და მისი პოემა „წამება ქეთევან დედოფლისა“',z,'Paris, 1938. Historical study with an appendix of three documents. Scan at Tbilisi State University, National Science Library. Page numbers occasionally jump.','https://openlibrary.ge/bitstream/123456789/7064/1/Avalishvili%20Teimura%201-1938.pdf','Free','Georgian'),
    ketLiterary:journalViewer(s('Martyrdom as Beauty · The Martyrdom of St. Queen Ketevan by the Poetic Visions of Sulkhan-Saba Orbeliani and Dimitri Bagrationi','Merab Ghaghanidze','Literary Researches 44 (2024), pp. 74 ff. English abstract on the first two pages of this PDF.','https://literaryresearches.litinstituti.ge/index.php/literaryresearches/article/download/8229/8210/13860','Free','Georgian with English abstract','2026-12-27')),
    ketCommission:pdfDownload(s('The Work of Painters of the Georgian Manuscript Book (X–XIX cc.)','Elene Machavariani, Ia Gachechiladze, Ketevan Tatishvili and Natia Khizanishvili','Georgian National Centre of Manuscripts, Tbilisi, 2022. Large PDF, about 72 MB.','https://openscience.ge/server/api/core/bitstreams/9ea5dca0-e679-4ab3-8f4e-367c92fdc028/content','Free','Georgian and English','2026-12-27')),
    ketReports:s('Catholic Heritage in Georgia VII','Sulkhan-Saba Orbeliani University and the Commission for Culture and Church Unity','Proceedings of the seventh international symposium, Tbilisi, 2025. English summaries after individual papers.','https://www.sabauni.edu.ge/img/file/1751034583--51-49-PB.pdf','Free','Georgian and English'),
    ketRelics:s('Furta Sacra in Word and Image · The Importance of the Relics of Saint Ketevan for the Portuguese Augustinian Mission in the East','Marietta Chikhladze','Christian Relics and Reliquaries from Late Antiquity to Post-Byzantine Time, Jagodina, October 2025. Conference abstract, p. 6.','https://jagodina.museum/wp-content/uploads/2025/10/christianrelics.pdf'),
    ketIndia:s('Story of Ketevan','Archaeological Survey of India','Account of the loan and subsequent gift to Georgia. For the transfer itself.','https://www.asi.nic.in/pages/Antiquity/storyAntiquities/HQ','Free','English and Hindi'),
    ketStudy:s('Relic excavated in western India is probably of Georgian Queen Ketevan','Niraj Rai and colleagues','Mitochondrion 14 (2014), pp. 1–6. DOI 10.1016/j.mito.2013.12.002. Abstract via Europe PMC. This is a structured record. Search the page for abstractText.','https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=EXT_ID:24355295&resultType=core','Preview'),
    ketPaul:s('First Letter to the Thessalonians · 4','Paul','New American Bible, Revised Edition · USCCB','https://bible.usccb.org/bible/1thessalonians/4')
  },
  books:{
    [b]:{title,by:son,genre:'Testimony',scope:'A son’s poem in 86 stanzas · Georgian with three short readings in English here',art:'ketPrayer',
      note:'Use Kartvelishvili. After the poem comes what is almost a second Life, arranged as notes in which it is possible to hear successive witnesses contradict one another. On p. 60 even the poet’s voice comes into question. For the story in English try the OCA account alongside the selected verses. The English summaries in Catholic Heritage give another view of the witnesses.',
      editions:[[e,'Poem pp. 20–47, commentary from p. 48. The seven sittings follow this edition.',page(20)],['ketTitus','Another text with ten more stanzas at the end. Watch for two numbered 43. The stanza labelled 45 just before 47 is 46 in Kartvelishvili.',t+'86'],['ketPoem','For a simple page of searchable Georgian try this text. Compare stanza 25.'],[x,'A different, shorter narration without the poem. Includes severe violence.'],['ketReports','Papashvili on Catholicism, pp. 16–17, Vardosanidze on the sources, p. 26, and Ghaghanidze on the poem, p. 101. These are English summaries.',page(16)]]},
    [a]:{title:history,by:z,genre:'Commentary',scope:'A study from the Georgian diaspora · the poet, the sources and the martyr',
      note:'Use the last page of contents to work back through the book. The headings separate the poet’s life, the text, its information and the later documents. Read pp. 70–71 (file pp. 65–66) alongside the much more recent commentary on the rival claims for the relics on p. 79 of Kartvelishvili.',
      editions:[['ketAva','Contents at the back, file p. 149. The section on the poem begins at printed p. 37. Compare the page numbers on the leaves as you move about the scan.',page(149)]]}
  },
  guides:{[b]:[
    ...sequence(e,'The children',[
      ['Before telling the story','Stanzas 1–8 · pp. 20–22',5,'Georgian throughout. Read the numbered verses above the apparatus on each page. Stop before the princes are named.','How often in the invocation does a thing turn into its opposite? What could happen to the praise the writer wants to offer?',page(20)],
      ['Two lights','Stanzas 9–21 · pp. 23–27',7,'From the names of the boys through the lament ending in the same two names.','Mark the five years of caring for the children. What difference does it make to the description of light that the poet is also their father?',page(23)],
      ['A question about meeting','Stanzas 22–28 · pp. 27–29',5,'After the lament, from her unwillingness to see the moon and sun through the account of her eyes.','Read stanza 25 both before and after notes 13 and 14 on p. 60. Listen to the sounds that bring gathering, separation and meeting so close together at the ends of the lines.',page(27)]
    ]),
    ...sequence(e,'The refusal',[
      ['A delay in Shiraz','Stanzas 29–36 · pp. 29–32',5,'From the order of Shah Abbas to the answer of the queen.','Compare what is known of the governor with the language of praise in stanza 32. What is the effect of having an intermediary who recognises the horror of what is to come?',page(29)],
      ['Whom to ask','Stanzas 37–47 · pp. 32–35',7,'From the first prayer to the sign of the cross.','Whom does the poet ask for at the end of the prayer? Read the line twice. Then read the two accounts of Communion in note 26, p. 71.',page(32)],
      ['At the door','Stanzas 48–70 · pp. 35–42',12,'These are the most violent pages. They describe torture in detail. To follow just the change of witness read 57–60, then move to 71.','Who is thrown out of the room? What does Givi do for her before he hears what she has seen? Whose pain must this writer leave to the imagination?',page(35)]
    ]),
    ...sequence(e,'Afterwards',[
      ['The writer asks for help','Stanzas 71–86 · pp. 43–47',9,'From the company awaiting her to the count of eighty. End before the commentary.','What does he say of the light over his mother? Compare what he expects for himself in stanza 82. If you thought you could improve this poem what freedom would the last stanza give you?',page(43)]
    ])
  ]},
  extras:{
    'ketevan-flesh':{person:k,title:'Where my flesh is',note:'At the moment when the king might most want to place his mother beyond reach, he gives her a prayer that locates her body in the knowledge of God.',reading:verse(1,'Stanzas 37–38 · p. 32',32,'Two stanzas immediately after her answer to the demand for conversion. Read only the first prayer and the invocation of the Trinity.')},
    'ketevan-writer':{person:k,title:'A place for the writer',note:'Who stands to benefit twice if this prayer is answered? Follow it into the hymn for her feast and listen to the change of pronoun.',reading:{...verse(2,'Stanza 46 · lines 2–4, p. 35',35,'Take the last three lines of 46. The first line refers to the ruler who has found his opportunity against her.'),second:{source:'ketHymn',span:'Troparion · tone 3',cue:'Read the first hymn, through the petition for our souls.'}}}
  },
  people:[{
    id:k,name:'Ketevan of Kakheti',aliases:['Ketevan the Martyr','Queen of Georgia','Ketaon','Ketevan Bagrationi','ქეთევან დედოფალი','ქეთევან წამებული'],setting:'Eastern Orthodox',dates:'Died September 1624',place:'Kakheti, Georgia · Shiraz, Iran',century:17,region:'Caucasus',states:['Ruler','Widow','Mother','Grandmother','Prisoner','Martyr'],themes:['Exile','Prayer','Death','Resurrection','Intercession','War','Grief'],art:'ketPrayer',extended:true,
    discovery:'The queen of an eastern Georgian kingdom has a poet for a son. In a poem full of grief for her, he lets his mother worry about seeing a child again.',
    recognition:[['Eastern Orthodox','ketGeorgian','Georgian Orthodox Church · 13 September, 26 September civil in the calendar linked here. Look for ქეთევანისა.'],['Eastern Orthodox','ketHymn','OCA service texts · 13 September.']],
    title:'When the days come together',scene:'Two boys have been taken away. Their grandmother longs for news. Her son in Georgia writes a poem in which all the days of the year come together and she can ask just one question.',
    question:'What would a resurrection be worth if someone were missing?',
    reading:verse(0,'Stanza 25 · p. 28',28,'The second stanza on the page. The voice seems to be the queen’s. Keep in mind who is writing. In the last line the Georgian has a single child.'),
    sections:[
      ['The family of a hostage','The writer is the boys’ father. In the early seventeenth century his kingdom of Kakheti lay in the path of Shah Abbas of Iran. The shah wanted a guarantee of loyalty. Teimuraz sent his little son Alexander with his mother Ketevan. The shah then demanded the older boy, Levan.',
        'Ketevan had ruled in Kakheti. Widowed in 1602, she had helped to lead a revolt against a man who killed her husband’s father and brother and tried to compel her to marry him. She was quite capable of undertaking a difficult negotiation. Her mission to the shah ended in years of captivity.',
        'In her son’s telling, the sight of the children is the one medicine she needs. Then comes the separation. She calls out at two graves. A reader can miss the change of scene and think that now the boys are dead. Read on to the end of stanza 24. She wants news.'],
      ['A book small enough to carry','In Shiraz she had books and the company of a priest. The evidence collected by the Georgian editor Tea Kartvelishvili includes a lovely detail. Among the things read to the captive were the lives of saints.',
        'One book Ketevan had commissioned was only nine centimetres tall. It was copied on paper by Ioane Avalishvili in 1609. The lines taper to a point in places and the coloured frame follows them in. It is tempting to put this little book in her hands in Shiraz. Kartvelishvili is careful. Perhaps she had it with her.',
        'She helped the Catholic friars with the furnishing of their church. The Portuguese Augustinian Ambrósio dos Anjos knew her there. Catholic and Orthodox writers have differed about what he thought had taken place between her and the Church of Rome. The help is better attested than any change of allegiance.'],
      ['A meeting in the air','Read the verse again. In Georgian you can hear the verb for the meeting of the days come back almost unchanged for the meeting with the child. Between the two, a world breaks up. The trumpets are a clue. In his letter to the Christians at Thessalonica Paul speaks of the trumpet of God. The dead in Christ will rise first. Then we who are alive will meet the Lord together with them.',
        'Paul is writing to people who fear that the dead may miss something. In the poem, it seems, the dead could miss one another. There is a whole account of what a person is in that small shift. If you could be perfectly happy in my absence, which of us would you have to forget? And would the person who had done the forgetting still be you?',
        'Here the editor hears the poet’s own anxiety. If he himself falls short of the kingdom, how will he ever see his mother again? We have been listening for a grandmother’s voice. Perhaps the son can ask something in her name that is almost too painful to ask in his own.'],
      ['The prayer for the writer','In September 1624, after Ketevan refused to renounce her faith and embrace Islam, she was tortured and killed in Shiraz on the shah’s orders. The feast-day account describes the violence. The moments I would return to come before it.',
        'First the poem praises the Muslim governor who has to deliver the demand. Then the woman who refuses it prays to the Trinity. She entrusts her soul to God. He knows where her body is. The prayer continues through appeals to the angels and the Mother of God, right up to a request for the person who will write about her.',
        'Here is the son again, once as king in need of a victory and once, I suspect, as the writer in need of a seat in heaven. Next she receives Communion. For one last moment we know very precisely where, in the Christian understanding of the poem, the body of Christ and the body of Ketevan are to be found.'],
      ['A small box','Look again at the blue tiles in Lisbon. More than a century after the martyrdom, Portuguese Augustinians could see her story on their own walls. Elsewhere in the panel a friar holds out a box. The man reaching for it is her son. Inside, says the inscription, are the bones of a martyred queen.',
        'The friars wanted to establish a mission. The king wanted his mother’s remains. There were also rival stories about who had brought back what. In our own time part of a bone found in Goa has been received in Georgia as a relic of Ketevan. A study found evidence consistent with that identification. It could hardly supply a name.',
        'The poem gives her a crown and says that she is alive. In the hymn for her feast the Church goes a step further. She can pray for us. In his last stanza the poet gives his readers leave to add to his work. Someone did, as ten stanzas at the end of some copies bear witness. Perhaps those of us who can add nothing to the poem have a place in his mother’s prayers too.']
    ],
    response:'Read Paul’s sentence about meeting the Lord, pausing at “together”. Is there a name you would want to hear just there?',
    evidence:[
      [e,'pp. 48–49 and 52–54, the revolt and the mission in 1613. The OCA Life places the demand for hostages in 1614.',page(48)],
      [x,'From the death of David to the dispatch of the hostages. A short account written for commemoration, with its own chronology.',webText('Having buried the wicked Constantine')],
      [e,'Stanzas 16–25 and notes on pp. 57–59. Reports on the fate of the boys differ and news was withheld. I have followed the sequence in the poem.',page(25)],
      [e,'pp. 59–60, notes 12–13. The account of a priest reading comes through the Augustinian evidence. The identification of the book in stanza 24 with H 284 is a possibility.',page(59)],
      ['ketCommission','p. 160, Ioane Avalishvili of Kvatakhevi, H 284. The name of the patron in the English entry is Ketaon. Dimensions 9 × 6.5 cm. Compare the Georgian entry on p. 63.',page(160)],
      ['ketReports','Murman Papashvili, pp. 16–17, and Sergo Vardosanidze, p. 26. Compare Kartvelishvili, pp. 59–60. These readings of the missionary evidence differ. I do not infer a Catholic commemoration.',page(16)],
      ['ketTitus','25a and d · შეიყაროსა and შეეყაროსა. Here and in the plain web text the first line has “one day”. The 2017 editor prefers “together” and gives the other reading at p. 28, note 9.',t+'25'],
      ['ketPaul','1 Thessalonians 4.13–18. Especially the order of events in verses 16 and 17.','60004013'+webText('We do not want you to be unaware')],
      [e,'p. 60, note 14 on the son’s fear. The questions about happiness and memory are mine.',page(60)],
      [e,'Stanzas 29–47, then p. 71, note 26 on Communion. The poet speaks of Christ’s blood. Dos Anjos mentions bread. Grigol Dodorkeli tells of reserved Communion in the absence of a priest. A description of persecution cannot establish a personal sacramental rule.',page(29)],
      [x,'The refusal and its consequences. Read with caution. The author calls the friars French. For the Portuguese mission see the studies below.'],
      [e,'Stanza 76, p. 44, gives the twelfth. Compare the editor’s note 36, p. 81, and the feast on the thirteenth. For the date of composition, probably between 1625 and 1629, see pp. 12–13.',page(44)],
      ['ketRelics','p. 6 on the Lisbon tiles, the box and the granting of a mission. The picture here shows a different part of the same story.',page(6)],
      [e,'pp. 76–81 on rival narratives of the relics. Compare the account of the light and the grave in stanzas 72–73.',page(76)],
      ['ketIndia','Under “Handing over”, July 2021.',webText('Handing over the part of relics')],
      ['ketStudy','Abstract only. On the limits of the identification, a reported regional affinity cannot on its own identify an individual.'],
      ['ketHymn','Compare stanza 77 with the troparion. Both name a crown. Watch whom the hymn asks to act, and through whom.'],
      ['ketLiterary','pp. 74–75 and note 10, p. 94. In stanza 86 he counts eighty stanzas. Even with later additions set aside, there are eighty-six. For the extra verses and his invitation to add, see Kartvelishvili, pp. 10–12 and 47.',page(21)]
    ],
    books:[b,a],deeper:[b,'Take the last petitions before Communion. Stop at the word for the person writing it all down.','ketevan-writer'],
    next:['monica','Another son interrupts the story he was telling. He asks those who read it to remember his mother at the altar.']
  }]
} satisfies Batch
