import type {Reading} from './model.ts'

// Licensing of specific modern editions used as the basis for a translation.
export const licences: Record<string,string>={lviv:'https://creativecommons.org/licenses/by/4.0/'}

export const credits: Record<string,string>={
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
