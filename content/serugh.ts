import {s, webText as at, type Batch} from './batch.ts'

const name='Jacob of Serugh', id='jacob-serugh', church='Syriac Orthodox Church of Antioch', catholic='Syriac Catholic Patriarchate of Antioch'
const f='serughFeast', c='serughCatholic', v='serughBrock', e='serughThesis', y='serughVisitor', g='batnanOriginal', h='serughOriginal'
const story='Panegyric for the feast of Jacob of Serugh', homily='On the Reception of the Holy Mysteries', siege='The Chronicle of Pseudo-Joshua the Stylite', meal='Homilies on Praise at Table'
const cup='attarouthi', a='serughPress', b='serughContents', q='serughLetter', p='serughPraise', w='serughCambridge'
const about='Jacob of Serugh and His Times', nameStudy='Preaching Christology in the Roman Near East'
const george='Attributed to George, called his disciple', witness='Syriac chronicler writing for the abbot Sergius'

export default {
  art:{
    [cup]:{file:'466140.jpg',size:[1600,1433],title:'Chalice from the Attarouthi Treasure',maker:'Byzantine Syria · silver and gilded silver',date:'500–650',collection:'The Metropolitan Museum of Art, New York · 1986.3.6. Purchase, Rogers Fund and Henry J. and Drue E. Heinz Foundation, Norbert Schimmel, and Lila Acheson Wallace Gifts, 1986',licence:'Public domain · The Met, Open Access',url:'https://www.metmuseum.org/art/collection/search/466140',checked:'2026-12-26',alt:'A battered silver chalice. A gilded figure extends one arm beside a deep fold in the bowl.'}
  },
  sources:{
    [f]:s('Patriarchal Encyclical · 1500 Years of Mor Jacob of Serugh','Patriarch Ignatius Aphrem II',church+', EN 135/21. Posted on 4 February 2021.','https://syriacpatriarchate.org/2021/02/patriarchal-encyclical-1500-years-of-mor-jacob-of-serugh/'),
    [c]:s('29 تشرين الثاني · The feast of Saint Mar Jacob of Serugh',catholic,'Calendar decree and short Life. See the first paragraph for the decision of the Synod in October 2016 and the decree of 31 December 2016.','https://www.syr-cath.org/news/display/3803','Free','Arabic'),
    [v]:s('Yaʿqub of Serugh','Sebastian P. Brock','Gorgias Encyclopedic Dictionary of the Syriac Heritage, electronic edition. See the first paragraphs on the notices of the Life, also the discussion of the two calendars and the Council.','https://gedsh.bethmardutho.org/Yaqub-of-Serugh'),
    [e]:s('Types and Symbols of the Church in the Writings of Jacob of Sarug','Armando Badih Elkhoury','Doctoral dissertation, Catholic University of Eichstätt-Ingolstadt, 2017. Chapter 1 includes material from several scarce and mutually dependent Lives in translation.','https://thehiddenpearl.org/wp-content/uploads/2018/06/types-and-symbols-of-the-church-in-the-writings-of-jacob-of-sarug.pdf'),
    [y]:s('A History of the Time of Affliction at Edessa and Amida and throughout all Mesopotamia',witness,'Chronicle attributed to Joshua the Stylite, William Wright, tr., 1882. English text, pp. 1–76. Roger Pearse, 2006.','https://www.tertullian.org/fathers/joshua_the_stylite_02_trans.htm'),
    serughLiverpool:s(siege,witness,'Frank R. Trombley and John W. Watt, tr. with introduction and notes. Liverpool University Press, Translated Texts for Historians 32, 2011 issue, ISBN 9780853235859. CiNii library record.','https://ci.nii.ac.jp/ncid/BB3090998X','Borrow'),
    [g]:s(story,george,'Syriac and Latin in J. B. Abbeloos, De vita et scriptis Sancti Jacobi, Batnarum Sarugi in Mesopotamia episcopi, Leuven, 1867, chapter I, section 1. University of Toronto copy, PDF.','https://archive.org/download/devitaetscriptis00abbeuoft/devitaetscriptis00abbeuoft.pdf','Free','Syriac and Latin'),
    serughAbb:s('De vita et scriptis Sancti Jacobi','Joannes Baptista Abbeloos','Leuven, Vanlinthout, 1867. Full dissertation in the Archive viewer. See especially the warning on p. 23 about the Latin.','https://archive.org/details/devitaetscriptis00abbeuoft','Free','Latin and Syriac'),
    [h]:s(homily,name,'Dom Hugh Connolly, tr. The Downside Review 27 (1908), pp. 278–287. Abridged, followed by an extract on the Last Supper. Roger Pearse’s 2005 transcription. See p. 285 for the change of sermon.','https://www.tertullian.org/fathers/jacob_serugh_homily_extracts.htm'),
    serughSupper:s('The Last Supper · from a homily for Holy Week',name,'Dom Hugh Connolly, tr. The Downside Review 27 (1908), pp. 285–287. The second selection in Roger Pearse’s transcription.','https://www.tertullian.org/fathers/jacob_serugh_homily_extracts.htm#p285'),
    serughScan:s('A Homily of Mâr Jacob of Serûgh',name,'The Downside Review, vol. 27. Brigham Young University, digital collection. For Connolly’s introduction see printed p. 278.','https://contentdm.lib.byu.edu/digital/collection/CUA/id/73131/'),
    [a]:s('Jacob of Sarug’s Homily on the Partaking of the Holy Mysteries',name,'Amir Harrak, tr. and introduction. Gorgias Press, 2013 printing, ISBN 9781607240860. Texts from Christian Late Antiquity 19, Metrical Homilies 17.','https://www.gorgiaspress.com/jacob-of-sarugs-homily-on-the-partaking-of-the-holy-mysteries','Purchase','Syriac and English'),
    [b]:s('On the Partaking · front matter','Amir Harrak','Gorgias Press. Preview to the end of the contents on p. v.','https://api.pageplace.de/preview/DT0400.9781463216887_A38587537/preview-9781463216887_A38587537.pdf','Preview'),
    [p]:s('Jacob of Sarug’s '+meal,name,'Jeff W. Childers, ed. and tr. Gorgias Press, 2016, ISBN 9781463206055.','https://www.gorgiaspress.com/jacob-of-sarugs-homilies-on-praise-at-table','Purchase','Syriac and English'),
    [q]:s('Letter 14',name,'Aaron Michael Butts, tr. in Mark DelCogliano, ed., The Cambridge Edition of Early Christian Writings, vol. 4, Christ, Chalcedon and Beyond, 2022, chapter 16, pp. 304–308. Summary and access through Cambridge Core.','https://www.cambridge.org/core/books/abs/cambridge-edition-of-early-christian-writings/jacob-of-serugh-letter-14/31F31C6AE67C7D88768C7F8A96EEE6B4','Preview'),
    [w]:s('Christ · Chalcedon and Beyond','Mark DelCogliano, ed.','Cambridge University Press, 2022. Volume 4, contents and contributors to The Cambridge Edition of Early Christian Writings.','https://assets.cambridge.org/97810090/56649/frontmatter/9781009056649_frontmatter.pdf','Preview'),
    serughTime:s(about,'George Anton Kiraz, ed.','Studies in Sixth-Century Syriac Christianity. Gorgias Press, 2010, ISBN 9781607240495.','https://www.gorgiaspress.com/jacob-of-serugh-and-his-times','Purchase'),
    serughOxford:s(nameStudy,'Philip Michael Forness','A Study of Jacob of Serugh. Oxford University Press, 2018, ISBN 9780198826453. Book record and contents at Google Books.','https://books.google.com/books?id=Vk5yDwAAQBAJ','Preview')
  },
  books:{
    [id]:{title:homily,by:name,genre:'Own words',art:cup,scope:'Syriac verse sermon · complete edition and free selection',
      note:'Keep the questions coming quickly. They let one speaker try both sides of an argument in the seconds it takes a listener to reach the door. To see the force of the missing baptismal and medical images, look at the contents of Harrak’s edition beside the opening of Connolly’s.',
      borrow:'Choose Harrak for a short bilingual book on the Eucharist. Read aloud with someone who has heard parts of the liturgy in Syriac.',
      editions:[[a,'First choice for the entire sermon. Read the translation alongside the Syriac.'],[b,'Preview of this edition. The headings for the Lord’s Prayer, the descent of the Spirit and Satan fall on pp. 26–30 in the contents.'],[h,'Free, in two parts of very different length. Only the first is from this poem. The rows of points in print are almost invisible in the web text.','p279'],['serughScan','Find the rows of points on pp. 279–280 in the old journal.']]},
    'batnan':{title:story,by:george,genre:'Life',scope:'Surviving portion of a Syriac poem for a feast',
      note:'Read against the grain of the title. What would we lose if we learnt tomorrow that this writer never knew his teacher? What might we still learn about a Church that sang about the child?',
      editions:[[g,'The rubric on pp. 24–25, then the child on pp. 34–37. For each double page the left side is Syriac, the right Latin.','page=50'],[e,'For the English reader. Compare four accounts of the child at church in chapter 1.','page=25'],['serughAbb','The scholarly book framing the poem, with more records of the Life.']]},
    'edessa-chronicle':{title:siege,by:witness,genre:'Testimony',scope:'An account of famine and war · early sixth century',
      note:'One of the surest traces of the poet is in a book on a completely different subject. Look first at the chronicler’s misgivings about the commission in I–V. By LIV, even the number of measures of wheat is worth setting down.',
      editions:[['serughLiverpool','For study, look for the Liverpool translation in a library.'],[y,'Older English, searchable. Start at I with the letter from Sergius.','C1']]},
    'serugh-table':{title:meal,by:name,genre:'Own words',scope:'Sharing a meal · Syriac and English',
      note:'What difference does it make where the congregation eats? Set beside the sermon about stepping out into the market, these poems take up the work of giving praise at a common meal.',
      editions:[[p,'Childers for the Syriac text and translation. See the publisher’s description before ordering.']]},
    'serugh-christ':{title:'Christ · Chalcedon and Beyond',by:'Mark DelCogliano, ed.',genre:'Own words',scope:'Cambridge anthology · chapters 14–16 for Jacob of Serugh',
      note:'The three chapters give an unusual opportunity to move between the languages of symbol and dispute, between verse and a letter. Check the cautions in Brock’s dictionary entry on attribution before leaning too hard on the poem on the Council.',
      editions:[[q,'Letter 14, tr. Aaron Michael Butts. Free summary. The letter itself needs access.'],[w,'Find chapters 14–16 at pp. 266–308 in a library copy. Translations by Jeanne-Nicole Mellon Saint-Laurent, Sebastian Brock and Aaron Michael Butts respectively.','page=5']]},
    'serugh-time':{title:about,by:'George Anton Kiraz, ed.',genre:'Commentary',scope:'Studies of the poet in his world',
      note:'For several scholarly voices on the sixth century and a way into the research pursued in the Oxford study. If your question is how to approach a sermon whose occasion we do not know, begin with Forness.',
      editions:[['serughTime','The Gorgias collection, in print or electronic form.']]},
    'serugh-words':{title:nameStudy,by:'Philip Michael Forness',genre:'Commentary',scope:'A study of Jacob of Serugh as preacher and writer',
      note:'The distinction between a preacher’s immediate audience and readers of a written sermon is particularly useful here. Take the contrast of miracle and suffering in Christ into the very short Holy Week extract.',
      editions:[['serughOxford','See the contents, especially the chapter on the letters and the one on reading communities.']]}
  },
  extras:{
    'serugh-all':{person:id,title:'All that Connolly kept',note:'The invitation is to tired people. Listen for the moment when tiredness changes into impatience. When does the speaker offer any rest?',reading:{source:h,span:'First homily · pp. 279–285, with the translator’s cuts',minutes:20,anchor:'p279',local:['serugh',0,8],cue:'Begin with the invitation to taste honey. Stop at the blessing over the marriage supper, before Connolly introduces another homily.'}},
    'serugh-garden':{person:id,title:'An irrigation channel',note:'Two descriptions of how hearing works. Water enters the ear from outside. A colour is taken up from within. Who can change a person’s desires?',reading:{source:h,span:'First homily · pp. 280–281',minutes:3,anchor:'p280',local:['serugh',2,3],cue:'Begin with mercy bringing the listener through the door. End with the advice to stay a long time, just before the image of a scribe.'}},
    'serugh-my':{person:id,title:'Who says “my”?',note:'One person who slipped out would have made little difference to the sound. See if he would have made any to the meaning.',reading:{source:h,span:'First homily · pp. 282–283',minutes:4,anchor:'p282',local:['serugh',5,6],cue:'Read from the descent of the Bridegroom through the second account of the enemy’s efforts. Stop before the proposed trip to do business.'}},
    'serugh-supper':{person:id,title:'A voice still speaking',note:'Can a man be living and dead at the same time? Jacob makes it hard to work out when the events of Good Friday begin. Watch the hands that give the bread.',reading:{source:'serughSupper',span:'pp. 285–287',minutes:5,local:['serugh',9,10],cue:'Read from the bread and wine of Melchizedek to the example given to Simon and John. This is Holy Week, Bedjan II, pp. 484–487.'}},
    'serugh-child':{person:id,title:'Three handfuls',note:'An unknown distance separates the writer from Jacob’s childhood. At the very moment when we would like to ask what happened next, the ink fades from the manuscript.',reading:{source:g,span:'pp. 35–37 · from the feast to the gift of understanding',minutes:2,anchor:'page=61',local:['batnan',0,0],cue:'In the Latin read from Cumque tertium annum to revelare et exponere. Turn back one page from the end for the note on line 106. The feast of the Appearing is Epiphany.'}},
    'serugh-war':{person:id,title:'A city about to empty',note:'Two voices with fifteen centuries between them. The second is writing at a time of renewed danger for people in the same part of the world.',reading:{source:y,span:'LIV · first three sentences, p. 43',minutes:3,anchor:at('The honoured Jacob'),cue:'Read from the release of Rufinus through the decision to garrison the cities. Look for the report of a quite different danger in Jacob’s earlier songs.',
      second:{source:f,span:'Jubilee encyclical · the paragraph about 503',anchor:at('Many historians described his era'),cue:'Read the paragraph on the war with Persia. What has become of the chronicler’s cities in the Patriarch’s appeal to a people?'}}}
  },
  people:[{
    id,name,dates:'c. 451–520 or 521',place:'Ḥawra and Batnan · northern Mesopotamia',century:6,region:'Middle East',setting:'Oriental Orthodox',community:church,
    aliases:['Jacob of Sarug','Mar Jacob of Serûgh','Jacob of Batnae','Mor Jacob of Serugh','Yaʿqub of Serugh','Jacques de Saroug','Jacob of Serug','ܝܥܩܘܒ ܕܣܪܘܓ','يعقوب السروجي'],art:cup,
    states:['Poet','Priest','Bishop','Teacher'],themes:['Attention','Work','Eucharist','Scripture','Intercession','The Lord’s Prayer','Displacement','Baptism','Spiritual warfare'],
    recognition:[['Oriental Orthodox',f,church+' · 29 November. Patriarch Ignatius Aphrem II gives 519 for his consecration as bishop of Batnan and 521 for his death.'],['Catholic',c,'Syriac Catholic Church of Antioch · 29 November. The Patriarchate records the addition of the feast to its calendar by decree in 2016. Its Life gives December 518 and November 520.']],
    discovery:'A preacher who can see the profit in leaving church early takes the trouble to work out what his listener is likely to do if he stays.',
    title:'Half in the market',extended:true,
    scene:'In Jacob’s sermon a man stands in church, still reckoning up his profits. The preacher makes a quick calculation of his own. Only half a man has come in. What will become of a prayer entrusted to the two halves?',
    question:'Who comes to fetch a wandering mind?',
    reading:{source:h,span:'pp. 279–280 · the divided worshipper',minutes:3,anchor:'p279',local:['serugh',1,1],cue:'Begin with the invitation to bring your whole self. End with the question about being slack in asking. In between, watch who knocks at the door.'},
    sections:[
      ['Something we have forgotten',
        'One might expect a poet to recommend attention. Jacob is rather good on the opposite state. A piece of business which had quite slipped your memory suddenly comes back with exquisite distinctness. The thought is true. And now you must get away at once.',
        'In the later part of the sermon Jacob calls this the work of Satan. The enemy knows something about the room. In a few moments a whole congregation will ask God to forgive “my” debts. Who will be there to say that word and be included in the gift? A small shift of emphasis, from the worth of the business to the likelihood of mercy, would expose the fraud. Jacob stakes the whole argument on God’s willingness to give good things to quite bad people.',
        'Read [what the enemy fears](#/read/serugh-my). What would be lost in a translation that gave the congregation the more familiar “our debts”? A preacher with a very keen ear for money has brought the customer and his books of account inside the church.'],
      ['What comes in by the ear',
        'Jacob grew up in the Syriac-speaking world by the Euphrates. One tradition places his birth at Kurtam. He studied at Edessa. As a priest associated with Ḥawra he went about the district as a visitor, teaching. He was already an established writer in the early years of the sixth century. His time as bishop of Batnan in Serugh, near the end of a life of about seventy years, was very short.',
        'A mimro is a discourse in verse. Jacob made such poems in lines of twelve syllables. Hundreds survive. Connolly’s English prose gets something of their insistence into its questions. With several stretches of the argument cut in 1908 and no sound of the Syriac metre, there are limits to what we can hear. A sermon that has come down through copyists will have had readers as well as listeners. We cannot point to a particular service at which somebody made for the door.',
        'This speaker has no interest in leaving a penitent alone with his own powers of concentration. Look where the words come from. [A choir of women teaches him](#/read/serugh-garden). The Prophets pour life into his ears. He appeals to a familiar experience at a funeral, the moment the women begin a lament. The human soul takes colour from the voices it is steeped in. What if a person whose prayers seem impossible requires, among other things, other people’s lungs?'],
      ['People who must go',
        'Now a harder question for a teacher who wants people to stay. The Persian army had taken Amid in the winter of 502–503. Survivors were carried into captivity. According to a chronicler writing near the time, news of what the soldiers had done spread among the cities east of the Euphrates. Their inhabitants prepared to flee. The visitor Jacob sent letters urging trust in God and asking them to stay.',
        'The same chronicler records the emperor’s decision to send troops to protect those cities. We hear nothing here from a parent deciding what to do. The letters themselves are missing from this account. In 2021 the Syriac Orthodox Patriarch [took up the appeal again](#/read/serugh-war), for people who know what it costs to lose a homeland.',
        'There is a courage that holds a people together when everyone has good reason to scatter. Is there a way of asking for it that leaves the frightened and the vulnerable free to leave? Nobody needs to prove trust in God by remaining in danger.'],
      ['An omission at the altar',
        'In a poem written for his feast, it is Jacob who slips away, out of his mother’s arms, straight through the crowd to the altar. [Hold the image of his hands](#/read/serugh-child). The boy is about three. The bishop is praying for the Holy Spirit to come down. Something passes between the prayer and the boy’s understanding of Scripture.',
        'The title calls the poet George a disciple. That could be a claim about what he learnt from Jacob’s poems. The writer may be generations younger. And precisely here, where we should like to know what the child received, a stretch of the writing is all but illegible. In other tellings we find the Holy Spirit, an angel, a stream. The Syriac Catholic Life pictures the boy going back to his mother surrounded by light.',
        'In the adult’s sermon too there is a question about the place where the Spirit descends. Jacob speaks very plainly of the Spirit making the bread and wine the Body and Blood. Then his verbs of mingling and becoming one take in the people who cry to the Father. The child in the poem, all thirst and open hands, may be as good an image as we have of what Jacob wanted for the man doing sums.'],
      ['Stay for the strangeness',
        'There is a locked door in this sermon. Those still preparing for baptism are sent out. The baptised whom Jacob addresses have been given a place in the Son’s own relation to the Father. That is why they can say the prayer. He can hardly believe that someone with this privilege would use the opening of the doors to leave. His fierce language about the people outside deserves to trouble us. What could it mean to call the Lord’s Prayer a lie on another person’s lips?',
        'Connolly speaks of the heresy of Eutyches in his introduction. Take care with that association. Jacob objected to the Council of Chalcedon. It does not follow that he denied the humanity of Christ. The Catholic and Syriac Orthodox notices here both honour him. Hear the insistence in [the Holy Week poem](#/read/serugh-supper) on the living voice of the man at supper, on what he is doing with his own hands.',
        'Jacob wants his hearers to quit prying. Yet the trouble he has taken to make us wonder! How is Christ able to give what is being taken from him? And how early did the apostles begin to live on the death of their friend?']
    ],
    response:'When a piece of work comes to mind at prayer, consider whether it really needs doing now. If it can wait, try letting someone else’s voice carry the next few words. If it cannot, there may be a person waiting for you.',
    deeper:[id,'Follow the other half of the worshipper to the door. By the end it will be hard to remember that the first invitation was to rest.','serugh-all'],
    next:['ephrem','Another Syriac poet, a generation of Christians displaced from Nisibis, and the astonishing weight of the child Mary has to carry.'],
    books:[id,'batnan','edessa-chronicle','serugh-table','serugh-christ','serugh-words','serugh-time'],
    evidence:[
      [h,'pp. 279–285. The opening summons, the voices of women on p. 280 and the dismissal on p. 281. For the two movements through the door see notes 5 and 14.','p279'],
      [h,'pp. 282–284. Notes 7, 8, 10, 13 and 14. Connolly gives a parallel in another homily on the part of the Spirit.','p282'],
      [v,'Sources, dates, education, the twelve-syllable line and what survives. For Chalcedon see the paragraph on 29 November.'],
      [e,'Chapter 1, pp. 11–24. On the title and duties of a visitor see pp. 20–21, especially note 59.','page=32'],
      [a,'Compare the synopsis of the poem. The guide uses Connolly for the text.'],
      [b,'Contents, p. v. Check what separates the invitation from the exhortation to repent.','page=6'],
      [y,'LIII–LIV, pp. 42–44. See also note 26. The death toll is the chronicler’s estimate.',at('The honoured Jacob')],
      [f,'After the account of his death, the paragraph beginning with the historians. Compare the final appeal with Hebrews 13 in the opening.',at('Many historians described his era')],
      [e,'pp. 21–22. Compare George’s account of how the news came.','page=33'],
      [g,'pp. 23–25 and 34–37. Assemani’s Latin, its limits and the missing lines. See in particular the note on v. 106.','page=62'],
      [e,'pp. 7–15. George’s identity and the accounts of Jacob’s gift.','page=19'],
      [c,'Life, second paragraph. See the words about the water, the angel and the boy’s return to his mother.'],
      [e,'Chapter 1, section 1.5, pp. 43–50. Set the survey of the Christological debate beside Brock’s judgement on the letters.','page=55'],
      ['serughSupper','pp. 285–287. For the old editorial vocabulary turn back to p. 278. The second passage comes from Bedjan II, the first from III.']
    ]
  }]
} satisfies Batch
