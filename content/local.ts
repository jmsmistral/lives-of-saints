import type {Reading} from './model.ts'

// Licensing of specific modern editions used as the basis for a translation.
export const licences: Record<string,string>={lviv:'https://creativecommons.org/licenses/by/4.0/'}

// A short attribution at the start of the reading. Longer credits and
// transcription notes travel with the edition and are also printed.
export const bylines:Record<string,string>={
  kyamtha:'From the Sunday prayer book · translated here from Malayalam, 1902',
  vattasseril:'Geevarghese of Vattasseril · translated here from the Malayalam of 1908',
  parumala:'Mar Gregorios · translated here from the Malayalam of his 1895 journey',
  nisibis:'From the Greek Life and Martyrdom · translated here from the Venice printing of 1744',
  serugh:'Jacob of Serugh · English selections by Dom Hugh Connolly, 1908',
  batnan:'From the panegyric ascribed to George · translated here through Latin',
  tovma:'Tovma of Metsop · translated here from Classical Armenian · Paris, 1860',
  narek:'Selected prayers · translated here from Classical Armenian · Venice, 1827',
  debre:'E. A. Wallis Budge, tr. · 1906',
  waldebba:'E. A. Wallis Budge, tr. · 1906',
  walatta:'Translated here from the Geʿez · Conti Rossini, 1912',
  abraam:'From the Arabic · translator unnamed in Leeder, 1918',
  sayings:'Translated here from Greek · Patrologia Graeca 65',
  polotsk:'Translated here from Slavonic · Sapunov, 1888',
  lviv:'Translated here from Yulia Zhurina’s edition, 2020 · CC BY 4.0',
  enclosure:'Translated here from the Greek · Warren, 1882',
  peking:'Translated here from Russian · 1912',
  shizijie:'Translated here from Russian · 1917. Dates as printed.',
  blondina:'Two fragments translated here from Romanian · Egumenița',
  veniamin:'Indirect speech translated here from Romanian',
  ketevan:'Prose reading here from the Georgian verse',
  tamar:'Translated here from Georgian · Javakhishvili, 1944',
  thomais:'Translated here from Greek · Delehaye, 1925',
  arta:'Translated here from Greek · Moustoxydes, 1843',
  korisa:'Translated here from Slavonic · Novaković, 1871 and 1884',
  studenica:'Translated here from Slavonic · Šafařík, 1873',
  stefan:'Translated here from Slavonic · Šafařík, 1873',
  retord:'Translated here from the French of 1844',
  berneux:'Translated here from the French of 1843',
  leocadie:'One sentence translated here from the French letter, 1882',
  kolbe:'One clause translated here from German · 1941',
  laura:'Brief excerpts translated here from Spanish',
  ashe:'Two Kings of Uganda, 1890 · hymn omitted',
  kateri:'Translated here from French · 1887',
  kip:'William Ingraham Kip, tr. · 1847',
  crossing:'Translated here from Charles Dallet’s French · 1874',
  han:'Translated here from Charles Dallet’s French · 1874',
  tokyo:'Translated here from Russian · Julian, then Gregorian dates',
  atka:'Translated here from the Russian column · 1840'
}

export const plates:Record<string,Record<number,string>>={
  kyamtha:{2:'twoNames'},
  tovma:{2:'tatevTwo'},
  narek:{0:'gregoryCross',2:'gregoryChrist',7:'gregoryDesk'},
  debre:{0:'tekleField',3:'tekleBirds'}
}

export const credits: Record<string,string>={
  kyamtha:'Kyamtha Prarthanakramam with the order of Qurbana, Kottayam, 1902. Selections newly translated from the Malayalam. From the beginning of the notice by Vattasseril Geevarghese Kathanar and Konattu Mathan Kathanar, pp. i–ii, and eight petitions from the service, pp. 29–30. Paragraphs and subheadings added. The prayer belongs to the liturgy. Neither priest claims to be its author.',
  vattasseril:'Geevarghese of Vattasseril, Mathopadesa Sarangal, third edition, Kottayam, 1908. Three passages newly translated from Malayalam, main text only. Chapter XIV after the opening definition through point 2, p. 24. Chapter XIX on what the saints know, p. 31, and two sentences on the mediation of Christ near the end, p. 32. Subheadings and paragraph breaks supplied. See the book for two English editions with Scripture references.',
  parumala:'Mar Gregorios Geevarghese, Oorslem Yathra Vivaranam (1895). Selections translated from the Malayalam text, pp. 41, 52 and 55–56 as reprinted by Sophia Books, Kottayam, web edition, 2005. The last three sections form one continuous passage. Divisions and headings added. The bishop sometimes speaks of himself in the plural.',
  nisibis:'Greek Life and Martyrdom of Febronia, under the name of Thomais. New English selections from Acta Sanctorum Junii V, Venice, 1744, §§4, 6–8, 20, 34, 38, 43. The section numbers are those printed beside the text. Headings and paragraph breaks supplied. For the omission in §34 see the note there.',
  serugh:'Jacob of Serugh · trans. Dom Hugh Connolly, 1908, The Downside Review 27, pp. 278–287. Public domain transcription by Roger Pearse, 2005, checked against the printed pages. […] marks a row of points in print. Reading headings and some paragraph breaks supplied. Page markers and footnotes omitted, a few printing slips, punctuation and capitals regularised.',
  batnan:'Through Assemani’s Latin, preserved by Abbeloos in De vita et scriptis Sancti Jacobi, 1867, pp. 35–37. A free rendering of the Syriac. The first […] includes badly damaged verses. See the textual note on the word in brackets.',
  tovma:'Selections from the History of Tamerlane and His Successors · translated here from Tovma, Paris, 1860, pp. 34–35, 50–51 and 53. Headings and paragraphs supplied. Teacher generally renders vardapet. Names lightly simplified. Compare Robert Bedrosian’s version in the notes to the Life.',
  narek:'Gregory of Narek · from prayers 12, 14, 72 and 92. New English selections from the Armenian in the 1827 Venice printing, pp. 56–58, 64–65, 366–367 and 474. Paragraphing and headings supplied. The letters follow the divisions in Samuelian’s English edition. See the notes for the different division at 12.',
  debre:'The Life of Takla Hâymânôt · Dabra Lîbânôs, ch. CIV, the opening of CIX and CX. E. A. Wallis Budge, tr., London, 1906. Reading headings and paragraphs supplied, folio references omitted.',
  waldebba:'The Life of Takla Hâymânôt · Waldebbâ version, pp. 354–388. English by E. A. Wallis Budge, 1906. Reading divisions and headings supplied. Capitals, punctuation and paragraphing lightly regularised, references to pages of the Geʿez omitted. For the spellings of names check the scan, especially where the accents are faint.',
  walatta:'Galawdewos · from the prologue to the Gädl, p. 2, lines 16–33. English reading version here from the Geʿez, Conti Rossini, 1912. Headings supplied.',
  abraam:'M. A. El-Baramousi El-Saghir · translated from Arabic in S. H. Leeder, Modern Sons of the Pharaohs, pp. 301–304. No translator credited there. Headings supplied, spellings retained.',
  sayings:'Sayings of the elders · translated here from the Greek alphabetical collection in Patrologia Graeca 65. The titles of individual sayings are supplied.',
  polotsk:'Life and Praise of Euphrosyne · translated here from the Slavonic in A. Sapunov’s 1888 printing. Titles and reading breaks supplied.',
  lviv:'Short Life · Lviv Historical Museum, MS 108, ff. 133v–135v. Translated here from Yulia Zhurina’s edition, Slavistica Vilnensis 65.2 (2020), pp. 133–134, CC BY 4.0. Headings and paragraph breaks supplied.',
  enclosure:'Neophytos the Recluse · translated here from the Greek printed by F. E. Warren in 1882. The list of places follows Stephanis’s punctuation. Headings and paragraph breaks supplied.',
  peking:'Nikolai Adoratskii · report dated 16 May 1884. Translated here from the 1912 Russian printing. Headings and paragraphing supplied.',
  shizijie:'The Beijing account · translated here from the Russian of 1917, III, pp. 14–15, including the final “now”. Dates as given in the account, without calendar conversion.',
  blondina:'Blondina Gobjilă · two fragments translated here from the Romanian memoir extract at Egumenița. The ellipsis takes us past the words she attributes to Christ. Heading supplied.',
  veniamin:'Bishop Veniamin · one clause translated here from p. 246 of his biographical study. He is reporting what she said, in indirect speech. Heading supplied.',
  ketevan:'Teimuraz I · The Martyrdom of Queen Ketevan. Prose rendering here from the Georgian verse. The headings are supplied. On the first line of 25 see the variant at the foot of p. 28 of Kartvelishvili.',
  tamar:'From the second history of Tamar, attributed to Basili. Translated here from the Georgian of Javakhishvili, 1944, p. 35, lines 19–25. Heading and paragraph break supplied.',
  thomais:'Translated here from the Greek of Delehaye, 1925 · short selections from an anonymous Life. Headings and reading breaks supplied.',
  arta:'Attributed to Job the monk · translated here from the Greek of Moustoxydes, 1843. Headings supplied.',
  korisa:'Teodosije of Hilandar · Life of Peter of Koriša. English reading translation here from the Slavonic in Novaković, 1871 and 1884. Section numbers from 1871. English headings and paragraph breaks supplied.',
  studenica:'Sava of Serbia · Life of Simeon. Translated here from the Slavonic, Šafařík’s 1873 edition. Section headings and paragraph breaks supplied.',
  stefan:'Stefan the First-Crowned · Life of Simeon, end of chapter VI. Translated here from the Slavonic, Šafařík’s 1873 edition. Heading and paragraph breaks supplied.',
  retord:'Pierre Retord to the parish priest of Salles, 10 February 1843 · translated here from the French of 1844. Period language retained. Headings and paragraph breaks added.',
  berneux:'Siméon Berneux to Masson and Simonin, 25 August 1841 · translated here from the French of 1843. Headings added.',
  leocadie:'André Bessette to Léocadie · 31 January 1882. One sentence translated here from the French in the Oratory’s photograph. Heading supplied.',
  kolbe:'Maximilian Kolbe to Maria Kolbe, Auschwitz, 15 June 1941 · one clause translated here from the German. Heading supplied.',
  laura:'Laura Montoya · brief excerpts translated here from Spanish. Titles supplied. See the source for the surrounding passage.',
  ashe:'Robert P. Ashe · Two Kings of Uganda, London, 1890. Headings supplied. The ellipsis on pp. 219–20 marks the omission of two lines of a hymn and their translation.',
  kateri:'Claude Chauchetière · translated here from the French of the 1887 edition. Catherine is Kateri. Headings and paragraph breaks added.',
  kip:'Pierre Cholenec · letter of 27 August 1715. English by William Ingraham Kip, 1847. Period language retained, headings and reading breaks added.',
  crossing:'Andrew Kim · letters to Libois, 1845. Translated here from Charles Dallet’s French edition, 1874. Reading divisions and headings added.',
  han:'Translated here from the French in Charles Dallet, Histoire de l’église de Corée, volume II, Paris, 1874. Headings and reading breaks added.',
  tokyo:'Nicholas of Japan · from the diaries, volume V · translated here from Russian. Each entry gives the Julian date first, then the Gregorian.',
  atka:'From the prefaces to the 1840 catechism. Translated here from the Russian column alongside Unangam Tunuu. Headings and reading breaks added.',
  aminak:'Aminak recalls a massacre before the Orthodox mission. He has just described a ship he thought was Spanish. Translated here from Holmberg’s German, 1856.',
  rafqa:'Narine Fares Agle · two sentences translated here from the French in Cattaneo, p. 18',
  porres:'José Manuel Valdés · Lima, 1863 · translated here from Spanish, reading breaks added',
  valdizan:'Hermilio Valdizán · Rome, 1913 · translated here from Spanish',
  vannini:'Josephine Vannini · letter 58 · two sentences translated here from the Italian',
  camillus:'Cicatelli and Dolera · English edition of 1850 · reading breaks added',
  fullerton:'Georgiana Fullerton · Sadlier edition · reading breaks added',
  dijon:'Translated by the Benedictines of Stanbrook · 1914 · reading paragraphs added',
  juan:'David Lewis · 1897 · paragraph breaks added',
  ascent:'Translated by David Lewis · 1906 · reading paragraphs added',
  scudder:'Translated by Vida D. Scudder · 1905 · reading paragraphs added',
  gkc:'G. K. Chesterton · Hodder and Stoughton, 1923',
  aug8:'Translated by J. G. Pilkington · 1887',
  poss:'Translated by H. T. Weiskotten · 1919',
  ben:'Translated by P. W. · 1911 edition',
  ell:'Translated by H. Ellershaw · 1892',
  mart:'Translated by Alexander Roberts · 1894',
  ter:'Translated by David Lewis · 1904 edition · transcription checked against the print',
  mac:'Translated by W. K. Lowther Clarke · 1916',
  pass:'Translated by R. E. Wallis · Ante-Nicene Fathers III'
}

// Indexed to the text, so a passage opened on its own gets the same care as a chapter in sequence.
export const introductions: Record<string,[index:number, note:string][]>={
  nisibis:[
    [0,'The men on their way to the city are carrying orders against Christians.'],
    [5,'The body of Febronia has been returned to the convent after her execution. The women speak of her wounds.']
  ],
  serugh:[[0,'Connolly abridges the sermon in several places. Here and in the Holy Week fragment, brackets with dots mark the long breaks in the printing.']],
  waldebba:[
    [1,'The story of a family begins under threat of sexual violence in a raid.'],
    [3,'There are deaths in these stories of conversion. We hear the voice of a Christian community remembering its struggle. We lack the testimony of the people whose worship it opposed.'],
    [6,'A lethal ordeal follows. The people consumed in this fire have no second speech.'],
    [15,'The severe fasting in this account belongs to the story of a hermit. Watch what he asks God to provide for the people who find him.'],
    [19,'No one needs to take a risk with a wild animal to prove their trust in God. Fear can be an excellent warning.'],
    [20,'In the story by the water, notice when the narrator begins to speak of a young man. Leave the cause of anyone’s illness today out of this story.'],
    [22,'The writer pictures an innocence like a child’s. No one should be asked to share a bed or give up a safe boundary as a test of purity.'],
    [24,'This story of healing uses language for deafness and speech loss which can wound today. It gives us no grounds for attributing a disability to an evil power.'],
    [25,'The writer believes he knows the source of Abel’s exceptional vow. It would be dangerous to imitate his refusal of food. Bring concerns about fasting to someone qualified to help, including a doctor and a trusted pastor.'],
    [27,'The next page describes grave bodily injury in a sealed cell and a miraculous survival without water. No one can live this way by natural means. Skip to the second visit of Christ if the account would be painful.'],
    [33,'These accounts of healing at a tomb end in a promise. They belong to a community’s prayer. No one can guarantee a cure or ask you to forgo treatment.']
  ],
  walatta:[
    [0,'He has been watching a bee work. She has brought flowers and water home to the hive, the rock or the hollow tree.']
  ],
  abraam:[
    [3,'A word now often used as an insult means here that the woman could not speak. Keep the difference between a healing reported by the priest and a promise made to anyone who asks. The sequence of events in the next story cannot tell us why a man died.']
  ],
  polotsk:[
    [0,'The narrator addresses a gathering. A boyar is a nobleman. Listen for the first appearance of food.'],
    [3,'Here the habit of the angels means the clothing and the way of life of a nun.'],
    [5,'Holy Wisdom is the cathedral of St Sophia in Polotsk. Keep the severe fasting and long vigils in their monastic setting.'],
    [6,'In the Life the angel has a message for two people.'],
    [8,'The sister whose father is Boris will come to the monastery later. She is a cousin.'],
    [13,'The writer calls this maternal love. Attend to what it might be like to be taught with the threat of fire.'],
    [14,'Two men are called Luke here. One is the patriarch in Constantinople. The painter is traditionally identified with the Evangelist.'],
    [16,'The Life gives the girls words of their own. Their mother’s grief takes just one line.'],
    [17,'Eupraxia is the cousin we met as Zvenislava. The narrator calls her a sister.'],
    [20,'The holy mysteries here are the body and blood of Christ in the Eucharist.']
  ],
  lviv:[[0,'Holy Wisdom is the cathedral of St Sophia. Who can speak for herself in this telling?']],
  enclosure:[
    [0,'Neophytos has just been tonsured, his hair cut as he takes up the life of a monk. He is at the monastery of St John Chrysostom in Cyprus.'],
    [1,'A fruitless search among the caves has left him far from Cyprus. Latros is in Asia Minor.'],
    [2,'Part of the text is lost. A torrent has been diverted. Here it breaks back into the garden.'],
    [3,'The signal comes from a wooden board, the semantron.'],
    [4,'The recluse is telling his brothers what to do when he dies.']
  ],
  peking:[[0,'The Octoechos is a book of services arranged in eight musical modes. A priest-monk is a monk ordained to the priesthood. Nikolai, who tells the story, had a hand in the work.']],
  shizijie:[[0,'Beijing, 1900. Christian households are under attack during the Boxer Uprising. This story includes the death of a teacher and the flight of a family.']],
  blondina:[[0,'Kazan, in prison. She dreams of Jesus crucified at the little window of the cell. As he moves his head in pain more blood flows.']],
  veniamin:[[0,'The bishop relates how Blandina asked Metropolitan Iustin to publish the Akathist to St Parascheva at its full length. This was her reason.']],
  ketevan:[
    [0,'The queen’s grandsons have been taken from her. She longs for news of the children. Her son, the poet, is far away.'],
    [1,'The king’s poem now gives his mother a prayer to say in the face of a demand that she abandon her faith.'],
    [2,'This is the end of the prayer her son imagines, just before she receives Communion in the poem.']
  ],
  thomais:[
    [0,'Her parents have pressed her into a marriage. Her husband Stephen tries to stop her giving alms. Listen to the way she sings a psalm.'],
    [1,'Stephen beats his wife. At the turn to the last paragraph follow the change in whom the writer means by “him”.'],
    [2,'The author tells this as an appearance of Thomaïs to a convent of nuns after her death.'],
    [3,'Stephen abused Thomaïs for years. This story of deliverance at her grave is the last in the writer’s series of miracles.']
  ],
  arta:[
    [0,'The opening genealogy adds a generation. Read for the claim to power the author wants to make.'],
    [4,'The charge of sorcery comes from the narrator. The woman he accuses has no voice here.'],
    [5,'The opening describes torture. The writer goes on to report cures at Theodora’s tomb.']
  ],
  korisa:[
    [6,'Peter leaves his sister while she sleeps. In the lament the author gives her, she asks to die.'],
    [9,'The account of exposure and hunger is dangerous to imitate. What does Peter do when someone brings him bread?'],
    [11,'Listen for a voice the author has already let us hear. Who does he say is speaking this time?'],
    [20,'In the last scene by the river the storyteller describes a violent assault.']
  ],
  ell:[
    [3,'What does Antony learn by going from one person to another? Notice, too, where his sister goes.'],
    [6,'Athanasius gives the tempter the form of a black child. His association of skin colour with evil deserves resistance.'],
    [8,'The account of the beating in the tombs is severe. Follow the friend who comes with bread.'],
    [14,'Once the door opens, look for the people in sorrow and the people who have fallen out.']
  ],
  mac:[[20,'After the prayer, watch what her brother can still make out as the light changes.']],
  mart:[
    [3,'Stay with the people watching Martin before you read the dream.'],
    [8,'Chapter 8 tells of the suicide of an enslaved man and of what Martin is said to have done next.']
  ],
  ter:[
    [124,'Listen for the way Teresa speaks to God in the middle of telling you how hard it is to pray.'],
    [449,'The confessor speculates about the cause of Teresa’s illness. His words are no warrant for blaming a sick person.']
  ],
  pass:[
    [5,'A father is beaten before his daughter. Notice whose pain she says she feels.'],
    [6,'Perpetua remembers her little brother’s illness and death, with a distressing description of his face.'],
    [14,'This account of childbirth under sentence of death comes from the narrator. Felicity’s words reach us through that voice.'],
    [17,'The deaths in the arena are described in detail. You can leave the story at the two women standing together.']
  ],
  ben:[
    [2,'Gregory describes deliberate injury as a response to temptation. Do not imitate it.'],
    [4,'Gregory gives a demon the appearance of a black child. Question the association. And notice who actually receives the blow.']
  ],
  scudder:[
    [0,'Catherine is writing to one particular woman in the heat of summer. Leave the directions about food and drink with Agnese.'],
    [1,'Catherine describes severe difficulty with eating. Her letter asks for help. It gives no rule for a fast.'],
    [4,'The name Niccolò comes from the introduction in this edition. Watch for the moment he speaks.']
  ],
  kip:[[3,'A friend has noticed the effects of Kateri’s self-inflicted injuries. The priest telling the story is the man they consult.']],
  porres:[[1,'When Valdés writes of “the discipline”, he means physical punishment.']],
  retord:[
    [2,'The bishop describes torture and a forced act of desecration. Watch for the difference between what a body is made to do and what a person wills.'],
    [5,'The sisters are tortured and deceived. Their names are easy to confuse with the names of the other prisoners.']
  ],
  stefan:[[0,'Stefan, writing about his own father, praises the persecution of dissenters. His account includes mutilation.']],
  han:[[5,'Dallet recounts Joseph’s torture and violent death. The first words are Joseph’s as reported in this later account.']]
}

export const textualNotes:Record<string,Record<number,[string,string]>>={
  kyamtha:{
    0:['Sunday', 'The compilers speak of each Sunday as a feast of the Resurrection. The book includes the order for the Eucharist, or Qurbana.'],
    2:['At the foot of the leaf', 'Suthara is the last office in the evening group. The notice goes on to say where to find the concluding prayers and which parts to leave out when lay people are praying without a priest. In the last two lines on the page the same word follows each name. Kathanar means priest.'],
    3:['Two worlds', 'This world and the next appear together again and again in the book. The company in which the prayer is said may be larger than it seems. Notice whom the last petition introduces.']
  },
  vattasseril:{
    1:['A distinction', 'The writer distinguishes a gift from a property of God. Between this sentence and the next selection he argues from the powers of Satan after the fall and insists that the prayers of the departed and the living are possible only through Christ.'],
    2:['One word twice', 'The Malayalam uses the same word for the mediation of Christ and the intercession of the saints. The question is whether one action must detract from the other.']
  },
  parumala:{
    0:['Reading the letters','“English letters” here means the Latin alphabet. The bishop tells us what he made out in 1895. The notes to the Malayalam edition place this on the Mount of Olives.'],
    4:['The hand he cannot see','Earlier in the book there are other hands he can see. Read the last paragraph on p. 52, where the pilgrims have to board a ship in rough water.']
  },
  nisibis:{
    0:['Two ages', 'The Greek calls the city Sibapolis. It also makes Febronia eighteen here. In §7 she has lived eighteen years in the convent already and was two when she came. The Syriac account in English gives twenty. These are ages in a story set in the reign of Diocletian.'],
    1:['A door and a curtain', 'The women of the city are permitted to listen. Hieria asks to talk. The disparaging description of her religion belongs to a Christian storyteller imagining how she would plead for the meeting.'],
    3:['What is a sister?', 'In the preceding sentence Febronia recognised the woman as a stranger. Read the word sister from both sides of the conversation. A woman of the city has already used it of a nun she has yet to meet.'],
    5:['A voice in Syriac', 'The gap marks a few words of Syriac preserved in Greek letters. Brock and Harvey, note 29, warn that the transcription is corrupt. The English renders the Greek writer’s own explanation. Compare Mark 5.41. The preceding plural, holy bodies, is present in the Greek. The last speaker in that lament is Hieria here. Check note 27 in the Syriac translation for Etheria, also spelt Aitheria.'],
    6:['Until the third prayer', 'In their translation from Syriac, Brock and Harvey take us through to the prayers of the Third Hour. Here we have kept the more literal Greek. The act of worship begins at midnight in both.'],
    7:['A second informant', 'Lysimachos is the young official sent out with Selenos at the start. The first person at the close is the narrative’s claim about its authority. Compare the historical introduction in Holy Women of the Syrian Orient.']
  },
  batnan:{
    0:['What did the child receive?', 'At line 106 the Latin has aquam, water. On the facing page Abbeloos protests that the Syriac does not say it. Water occurs in the comparison immediately before this, which may explain the addition. Of the fifteen or sixteen lines that followed, he could scarcely make out two whole verses. The lines in the local reading are the part in square brackets in his Latin, taken over from Assemani.']
  },
  serugh:{
    1:['The doors of the bride', 'The bride is the Church. The sermon will return to the question of just where you are standing at these doors.'],
    2:['The women’s voices', 'The hymns, madhrâshê in Connolly’s spelling, are songs of teaching. Look at the chain of verbs addressed to a listener between this choir and the two Testaments.'],
    4:['Who is leaving?', 'A word for someone preparing for baptism is catechumen. Connolly pictures a baptised member slipping out of church as the catechumens are dismissed. The preacher is arguing from the particular gift of baptism. Ask your own Church about participation today.'],
    5:['A verb the translator cannot quite catch', 'At “lights down” Connolly hears a word for overshadowing and dwelling. Compare the coming of the Spirit upon Mary in Luke 1.35 and the Word dwelling among us in John 1.14. On p. 282 he offers “when they ask for him” as another possibility for “when they petition Him”.'],
    6:['One voice', 'The congregation speaks of my debts. Connolly points out on p. 283 that the verse did not oblige Jacob to use the singular. In “He forgives her who died for her”, the one who died is the Bridegroom.'],
    7:['Coming or going?', 'Connolly thinks these are the church doors. His first offender goes out with people under instruction. This one proposes to come in at that instant. The poet reports what the man might say.'],
    8:['What could be heard?', 'Connolly notes on p. 284 that the word for whisperings can also suggest an incantation. He thinks Jacob has in mind a solemn prayer that people can actually hear.'],
    10:['Bread and Body', 'In the second sentence, Connolly reads “but” after “it was not bread”. His note on p. 286 explains that he has dropped a single letter in the Syriac, a prefixed waw which he thought spoiled the sense.']
  },
  tovma:{
    0:['Who refused?', 'Yusuf refused Gregory’s plea. I have supplied Gregory’s name for clarity. In Tovma’s account another intercession has a different outcome. The last sentences refer to the lifting of an excommunication.'],
    1:['The change of subject', 'The old man is there in the Armenian. In the next sentence the verb for sharing out is singular and there is no new name. We have left it open who hands out the food. The word for teacher is also the title of a learned monastic preacher, a vardapet.'],
    3:['How many names?', 'The tally is Tovma’s. So is the second Karapet. This is a second telling, further into the History. Between the two extracts there is a longer list of Gregory’s earlier students, and a description of what he taught.'],
    4:['Two losses', 'The passage ends here with the prayer for mercy. The man named in the next sentence, who died the same day, is Yovhannes of Metsop. The words that follow about burial and mourning are easily assigned to the wrong teacher.']
  },
  narek:{
    0:['Which name was it?', 'Gregory is playing on the Greek sense of his own name. The two words for it here are Armenian. The first, Արթուն, means awake. The second, Հսկող, means someone who keeps watch. See also note 11 to the English prayer in Samuelian.'],
    1:['Why the jump?', 'These are selections. Between them the poet heaps up words for the shame of a public judgement. He asks that the words which he has written against himself may spare him from having to hear them from the mouth of God. There is one more petition between this and the close.'],
    4:['What comes next', 'The poet will ask about his eyes, prayers, bowed head, knees. See how many ways there are of asking for help. The passage here stops at the hands.'],
    5:['Where the selection ends','Read on in the full prayer to see what Gregory has to say about Aaron and the priesthood. Compare those polemical lines with what Jesus actually says of the priest in Luke 10:31.'],
    7:['The words for nightfall','On pp. 57–58 in the Venice edition the little heading and letter Դ begin well before the skylight, at the request for sweetness. The same lines fall under C in Samuelian. Here the selection crosses into his D up to the prayer of all the elect. The tracks at the door are difficult. Compare Samuelian, p. 37, who sees the outer surface of the door.'],
    9:['Two go-betweens','Միջնորդ can mean a mediator or intercessor. Samuelian understands the pair to be mallets. Listen to how the two pieces of wood act between heaven and earth. The sound must carry, and yet even here the poet can be frightened.']
  },
  debre:{
    2:['A saying about light','Budge gives John 1:5 for comparison. The evangelist speaks there of the light shining in darkness. The sentence given to Jesus in the Life has a different form and speaker.']
  },
  waldebba:{
    0:['Behind the translation','For the Geʿez and an Italian translation Budge points to Carlo Conti Rossini’s edition, Rome, 1896. The page numbers in the headings here are for the English.'],
    4:['The governor’s names','At baptism Ḳârâra Wedem becomes Gabra Wâḥad. The printing also has Kafar Wedem here and Gabra Wedem in the story of the basket. Watch the pair of prisoners. The story seems to require just one governor.'],
    6:['A psalm and a stick','Budge cites Psalm 68:1 and wonders if the victorious staff refers to the wood for the fire.'],
    8:['The growth of a pupil','For the branches and the cedars Budge gives Psalms 80:11 and 92:12.'],
    16:['The sound of a poem','Compare Psalm 27:1–3, the reference given at the foot of the printed page.'],
    18:['A prayer for help','The note in the printing points to Psalm 22:19. In the New American Bible the corresponding appeal is in verse 20.'],
    20:['Two uses of water','The English has baptize twice in quite different circumstances. A nun is washed with water over which Tekle has prayed. Later a young man is baptized and anointed. Be slow to infer a second sacramental baptism for the nun. Compare the Ethiopian Church on one baptism and on the uses of holy water. Both are linked from the study.'],
    24:['A missing word','On p. 377 the printed text reads that mayest. Supply thou after that.'],
    30:['An earlier name','Compare Fesḥâna Ṣĕyôn near the beginning on p. 356 with Feshḥâ Ṣĕyôn here.'],
    31:['Who followed him?','The gloss Elijah is printed on p. 384. For the successor compare Abba Elisha in chapter CX of the Dabra Lîbânôs version.'],
    32:['Three days, three months','Both intervals occur on pp. 385–386. The story of a deacon’s return also takes a different form in chapter CXI of the longer Life.'],
    33:['Translation','Here the word means the solemn removal of the saint’s remains to another resting place. The story includes more than one move.']
  },
  walatta:{
    1:['Reading the pronouns','The writer breaks into the first person, then addresses a group. A little further on he calls to both monks and nuns. In this printing his own name is missing from the beginning. See the note to p. 1.']
  },
  abraam:{
    2:['The date and a spelling','The year 1597 in the Coptic calendar corresponds here to 1881. The unusual plural nunnerys is in the printing.'],
    4:['A hand on a head','The reference is to 1 Timothy 5:22. Discernment about ordination is one way of hearing the warning. The priest puts it beside the need to listen to the people.']
  },
  sayings:{
    1:['Upstairs or outside?', 'The Greek has dōmation, a room, after the verb for going up. I have followed the facing Latin and the Coptic account in placing the prayer on the roof. The whole scene is told about Sarah. There is no account in her own hand here.'],
    3:['One word twice', 'Logismos is the word behind both the warning and the reply. It can mean a thought or a way of thinking. Hear the echo before deciding how much of the elders’ judgement of women Sarah shares.'],
    7:['Inside the basket', 'The Greek has a little basket and leaves us to supply what is good or spoilt. The Latin opposite gives fruit. This is the last saying under Sarah in this printing. The English collection translated by Benedicta Ward includes a ninth.']
  },
  lviv:{
    3:['Seven or seven hundred?', 'The short text on p. 134 looks like seven, with the next two words run together. The longer account on p. 14 has seven hundred. The unusual spelling of the day in the short version is read here in the light of the unambiguous Tuesday in the longer one.'],
    4:['Which sister?', 'Euphemia is named twice in this copy, first as the younger woman given the tonsure and then as the abbess’s sister. The longer telling gives the monasteries to Eudokia, the girl who came to learn her letters.'],
    5:['The river and the date', 'The word for the river breaks off in the printed text. Brackets mark the restoration. This version gives the 23rd for both feast and death. The longer one opens on the 23rd and ends on the 24th.']
  },
  polotsk:{
    14:['The icon in the two accounts','Compare the much smaller escort in the short account in Lviv. The number is difficult to read there. In the longer telling the messenger goes to Constantinople. It is the emperor’s men who travel on to Ephesus.'],
    16:['The girls’ names', 'The same girl is Kiraanna on p. 16 and Kiroanna on p. 17. We use the second spelling in both places. The short account has Kyriana.'],
    21:['Why two dates?', 'The heading on the first page gives the day for reading this Life as 23 May. The narrator dates her death to the 24th on p. 21. Both days are attested for her commemoration. Neither telling gives a year of death.']
  },
  enclosure:{
    0:['The stream in the desert', 'Warren places a comma after St Sabas. The revised Greek edition by Stephanis places it after Souka instead. Following that reading here gives the torrent its name.']
  }
}

export function beforeText(r:Reading){
  if(!r.local)return ''
  const [key,from,to]=r.local
  return (introductions[key]??[]).filter(([i])=>i>=from&&i<=to).map(([,s])=>s).join(' ')
}
