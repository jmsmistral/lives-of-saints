import {journalViewer, s, sequence, webText as at, type Batch} from './batch.ts'

const name='Walatta Petros', id='walatta-petros', church='Ethiopian Orthodox Tewahedo Church'
const a='walattaOriginal', g='Galawdewos', work='The Life and Struggles of Our Mother Walatta Petros'
const full='walattaPress', intro='walattaIntro', w='Wendy Laura Belcher', dac='walattaDac', by=w+' and Michael Kleiner'
const b='daughter-of-peter', title='Portrait of Walatta Petros', m='walattaPoem', poet='An Ethiopian poet · English by Derek Gideon'
const f='walatta17', e='walattaEU', teach='tewahedo', z='the Ethiopian term', chal='What does the Council of Chalcedon'

export default {
  art:{walattaMS:{file:'wPTif.jpg',size:[1600,1285],title:'Our mother Walatta Petros',maker:'Ethiopian manuscript painter',date:'1716–1721',collection:'Manuscript formerly at Qʷäraṭa on Lake Tana · EMML 8438, MS D of the Princeton edition · Wendy Belcher via Wikimedia Commons',licence:'Public domain',url:'https://commons.wikimedia.org/wiki/File:Portrait_of_Ethiopian_Saint_Walatta_Petros,_painted_in_1721.tif',checked:'2026-12-26',alt:'Walatta Petros looks to one side, her arms crossed. She holds a hand cross against her breast and points away with the other hand. Rows of tiny triangles run down her golden mantle.'}},
  sources:{
    [f]:s('The Book of the Saints of the Ethiopian Orthodox Tewahedo Church','Ethiopian Synaxarium','E. A. Wallis Budge, tr. Debre Meheret St Michael Church, Garland, Texas. Last entry on Hedar 17, just before Hedar 18.','https://stmichaeleotc.org/wp-content/uploads/2022/11/The_Ethiopian_Synaxarium_Full.pdf'),
    [e]:s('ቅድስት ወለተ ጴጥሮስ · Saint Walatta Petros','Mahibere Kidusan · Europe',church+', Sunday School Department. For 17 Hedar see the last paragraph.','https://eu.eotcmk.org/site/kidist-welete-peteros/','Free','Amharic'),
    [a]:s('Gädl of Walatta Petros',g,'Gadla ʾEmna Walatta Pēṭros. Carlo Conti Rossini, ed. Vitae sanctorum indigenarum, Scriptores Aethiopici, series II, textus XXV. Rome, 1912, as on the title page. Internet Archive, University of Toronto, PIMS.','https://archive.org/download/vitaesanctorumin06cont/vitaesanctorumin06cont.pdf','Free','Geʿez with Latin introduction'),
    walattaView:s('Acta sanctae Walatta Petros',g,'The 1912 volume in the Internet Archive viewer. Forward fourteen pages for the beginning. The catalogue gives the earlier series date.','https://archive.org/details/vitaesanctorumin06cont','Free','Geʿez and Latin'),
    [full]:s(work,g,'A Seventeenth-Century African Biography of an Ethiopian Woman. '+by+', eds. and tr. Princeton University Press, 2015, hardcover, ISBN 9780691164212.','https://press.princeton.edu/books/hardcover/9780691164212/the-life-and-struggles-of-our-mother-walatta-petros','Purchase'),
    walattaBrief:s('The Life of Walatta-Petros',g,'A Seventeenth-Century Biography of an African Woman. Concise edition, '+by+', eds. and tr. Princeton University Press, 2018. Paperback, ISBN 9780691182919.','https://press.princeton.edu/books/paperback/9780691182919/the-life-of-walatta-petros','Purchase'),
    [intro]:s('Introduction to the Text',w,work+', Princeton University Press, 2015, pp. 1–48. Publisher’s PDF of the introduction.','https://assets.press.princeton.edu/chapters/i2-14173.pdf'),
    [m]:s(title,poet,'Mälkəʾa Wälättä P̣eṭros. From the Princeton edition of 2015. Classroom copy with notes, made available by Wendy Laura Belcher.','https://wendybelcher.com/wp-content/uploads/2018/06/portrait-of-walatta-petros-poem-english-translation.pdf'),
    [dac]:s('Walatta Petros (B)',w,'Dictionary of African Christian Biography. Compare the final note on names and dates with the introduction to her edition.','https://dacb.org/stories/ethiopia/walatta-petros2/'),
    walattaYirga:s('Colonial Rewriting of African History','Yirga Gelaw Woldeyes','Misinterpretations and Distortions in Belcher and Kleiner’s Life and Struggles of Walatta Petros. Journal of Afroasiatic Languages, History and Culture 9.2 (2020), from p. 133. PDF at Adebabay.','https://adebabay.com/wp-content/uploads/2020/09/JAAL9-2Digital-Copy-Sept-02-2020-Yirga1-1.pdf'),
    walattaKleiner:journalViewer(s('Disputed Translations from The Life and Struggles of Our Mother Walatta Petros (2015) Reconsidered','Michael Kleiner','Some Notes on Gǝʿǝz Philology. Aethiopica 25 (2022), pp. 36–58, via the University of Hamburg.','https://journals.sub.uni-hamburg.de/aethiopica/article/download/1906/1902/5598','Free','English','2026-12-27')),
    [teach]:s('The Issue Between Monophysitism and Dyophysitism',church,'Part III. See especially points 1, 4, 6–8. English text on EthiopianOrthodox.org.','https://www.ethiopianorthodox.org/english/dogma/monodyo.html')
  },
  books:{
    [id]:{title:work,by:g,genre:'Life',art:'walattaMS',scope:'Life, miracles and poems · seventeenth-century Ethiopia',
      note:'Choose the large edition for a work made by several generations. Read the young monk with the older men and women whose stories he took down. Look for the young nun who wanted him to do it. There are consequential disagreements over the translation. Read the two arguments on her page alongside the account of a friendship.',
      editions:[[full,'First choice. Includes illustrations and the poems with the original text.'],['walattaBrief','For a portable edition. It has a new introduction and omits the scholarly notes and apparatus. Keep the longer introduction to hand separately.'],[intro,'A substantial essay to use with either edition. For the author and the people he listened to, open at p. 18.','page=18'],[a,'The old printing, based on a single manuscript. For the Geʿez prologue.','page=15']]},
    [b]:{title,by:poet,genre:'Prayer',art:'walattaMS',scope:'Thirty stanzas and notes · Ethiopian prayer in verse',
      note:'Although the poem comes with the Life it can be read by itself. How many requests does the writer make while apparently occupied in describing the human body? Look especially at the change from the third stanza to the fourth.',
      editions:[[m,'Open the nine-page copy. Note numbers refer to the last two pages.'],[full,'In the book, place the poem in Geʿez beside the two kinds of English, literal and poetic.']]}
  },
  guides:{
    [b]:sequence(m,'Praying from head to foot',[
      ['Whose eyes?','pp. 1–3 · stanzas 1–12',5,'Read the short introduction and the first twelve stanzas. Turn to notes 1–9 on p. 8 as you go. There are already hands by the end of p. 3.','Does the poet want to see what she saw or to weep for a different reason? Notice the name Peter. It brings a second person into the poem.','page=1'],
      ['The wish to hear her voice','pp. 4–5 · stanzas 13–22',5,'Read from the elbows to the legs with notes 10–21 on pp. 8–9. In stanza 14 Marcian stands for the imperial power associated with the Council of Chalcedon.','In 19 the speaker puts a little speech into her mouth and asks her to say it aloud. What is he most afraid of losing?','page=4'],
      ['Counting to ten','pp. 6–7 · stanzas 23–30',4,'Read from the knees through the praise of God. Finish the notes on p. 9. Stanza 29 attributes the Crucifixion to Jews collectively. Reject that accusation. For an explicit Catholic repudiation see Nostra aetate paragraph 4 in the study.','The poet counts her toes and remembers her clothing. When does the body begin to seem close enough to touch? Look once more at the first words, spoken before she appears.','page=6']
    ])
  },
  extras:{
    'walatta-honey':{person:id,title:'Who will take the honey?',note:'Galawdewos has not yet begun to tell the story of Walatta Petros. He has to explain how a man like him can tell it at all.',
      reading:{source:a,span:'Prologue · p. 2, lines 16–33',anchor:'page=16',minutes:2,local:['walatta',0,1],cue:'Begin with the blessing over the bee’s work and stop where he has said what he can offer. The next animal is a donkey.'}},
    'walatta-meeting':{person:id,title:'What happened when they met?',note:'In a dispute about how to describe the friendship of two nuns, hear an Ethiopian scholar and one of the translators on the word for the coming of love. Do they appear to disagree as much at the end as they did at the beginning?',
      reading:{source:'walattaYirga',span:'pp. 158–159 · the verb for pouring',anchor:'page=32',minutes:6,cue:'Read the end of p. 158 and the first paragraph on p. 159. Stop before the next heading. Notice the passage in Joel.',
        second:{source:'walattaKleiner',span:'pp. 45–46 · end of section 3.3',anchor:'page=16',cue:'Start at the last two paragraphs on p. 45. Read through the reference to the joy of the meeting. Stop before section 3.4.'}}},
    'walatta-creed':{person:id,title:'At the altar',note:'Two present-day explanations of the Incarnation. Notice what the Ethiopian account says we can know from receiving Communion, and how the Catholic account names the one who suffers on the cross.',
      reading:{source:teach,span:'Part III · points 1–8',minutes:5,anchor:at(z),cue:'At point 6 read the meaning of Tewahedo. Go back to point 1 on absorption. Read on as far as the appeal to the Creed at 8d.',
        second:{source:'catechism',span:'Questions 88–89',anchor:at(chal),cue:'Begin at the Council of Chalcedon. Stop before the question about a human soul. Listen especially to the last sentence of answer 89.'}}},
    'walatta-day':{person:id,title:'Her neighbours in the book',note:'A very short notice looks different beside a poem. A name at the beginning of the poem and a group of people in the middle are also here on this same day.',
      reading:{source:f,span:'End of Hedar 17 · file p. 150',minutes:2,anchor:'page=150',cue:'Read the last commemorations before the title Hedar 18. Notice the desert of Wasif and Abba Sinoda.',
        second:{source:m,span:'Stanza 21 and note 20',anchor:'page=5',cue:'Listen for the two names again. Turn to p. 9 for note 20.'}}}
  },
  people:[{
    id,name,setting:'Oriental Orthodox',community:church,dates:'c. 1592–1642',century:17,region:'Ethiopia',place:'Lake Tana and the western borderlands · Ethiopia',
    aliases:['Wälättä P̣eṭros','Woletta Petros','Walatta-Petros','Welete Petros','Daughter of Peter','ወለተ ጴጥሮስ','ወለተ፡ጴጥሮስ','Wälättä Ṗeṭros'],
    art:'walattaMS',states:['Married','Parent','Monastic','Teacher'],themes:['Intercession','Friendship','Freedom','Grief','Scripture','Spiritual reading','Discernment'],
    recognition:[['Oriental Orthodox',f,'Ethiopian Orthodox Tewahedo Church · 17 Hedar in the Ethiopian calendar. Last notice before Hedar 18. Compare the account from Mahibere Kidusan.','page=150']],
    discovery:'In a poem for a woman who would not let an emperor tell her how to worship, someone asks for the sound of her voice again. The speaker even knows what he wants her to say.',
    title:'The lamp under the basket',extended:true,
    scene:'The people who loved Walatta Petros once saw her take the lead in a time of danger. A poet remembering her moves very slowly down her arms, past her elbows and out to her fingernails.',
    question:'What does it mean to long for a particular person in heaven?',
    reading:{source:m,span:'Stanzas 13–19 · pp. 4–5',minutes:4,anchor:'page=4',cue:'Read from the greeting to her arms to the request that she speak. Stop before 20. On p. 8 notes 10, 14 and 15 explain the arms, Marcian and the lamp.'},
    sections:[
      ['Say it where they can hear',
        'There are two portraits here. In the painting the saint crosses her wrists. One hand holds the cross while the other points away. In the poem her arms can bear the weight of a building. Look at note 10. A word for a support can also name a passage of Scripture read before the Gospel. For a moment the weight resting on those arms is the good news itself.',
        'This is a mälkəʾ, a portrait in praise, in the old Ethiopian language Geʿez. It takes the body quite seriously. On the way down from the eyes to the toes even the kidneys receive a greeting. The movement is also inward. A lamp has gone under a basket. In the saying of Jesus this is an absurd thing to do with a light. Here it is what death has done to a community.',
        'Then the singer supplies the very words he would like to hear her say. He wants her to make room for him where she is. Her answer is to be audible to other people. An intercession can be as particular as that. Where the poem began by praising her limbs, it now wants back the traffic of speech and hearing between people who know one another. The form of the request preserves the ache. He is still asking.'],
      ['What she refused',
        'Walatta Petros, whose name means daughter of Peter, was born into a noble family. She married a counsellor of the emperor Susenyos. Three children died. There are serious differences over how the marriage came apart. In the Ethiopian Life she leaves. A Jesuit account has her husband leaving her. Both place her as a nun at Zäge by Lake Tana.',
        'Susenyos had embraced Roman Catholicism and wanted to bring his subjects with him. Under the Jesuit patriarch Afonso Mendes, the crown proscribed practices of the Ethiopian Church. People feared losing the observance of Saturday alongside Sunday. In her Life Walatta Petros urges priests to withhold the blessing of the emperor in the Liturgy. Resistance reaches inside a public prayer.',
        'The warning about Marcian in stanza 14 reaches much further back. This is the emperor associated with the council at Chalcedon in 451. The Ethiopian Church honours Dioscorus of Alexandria, whom the council deposed. In the Ethiopian account of Christ, divinity and humanity are so inseparably united that the Church speaks of one incarnate nature of the Word. Tewahedo means made one. The teaching expressly excludes the swallowing up of the humanity. Think of the body received in Communion.',
        'Catholics confess the one Son in two natures. They can say that the person who suffered humanly is God the Word. Read each confession in the words of the Church that makes it. Then come back to the poem. A Christian is asking a saint to pray to Mary for protection from the power another Christian emperor once exercised. It would cost very little, at this distance, to tell her people that their fear was unnecessary.'],
      ['Love poured in',
        'There is an unexpected protector in the Life. Her husband intervenes to save her from death. She must spend her Saturdays under instruction from the Jesuits. When this too fails, he proposes exile. In the hot country towards the present border with Sudan, other people find her. The place she is sent to be alone becomes the first of seven religious settlements in the telling of her story.',
        'Among the women who joined her was Ehetä Kristos. At their first meeting, the Life says, love entered the hearts of the two women. Read two scholars who differ over what it is possible to hear in that verb. Yirga Gelaw Woldeyes wants the pouring to be audible, as when God pours out his Spirit in the prophet Joel. Michael Kleiner hears the language of grace just as clearly in the English word infused.',
        'A much larger quarrel about how to read intimate affection between two women runs through this exchange. There are limits to what a verb can settle about desire, especially in a work written for a community vowed to chastity. I should hate to miss what the women did with the love each recognised in the other. They made a home that could move. When Walatta Petros died on Rema Island in 1642 it was Ehetä Kristos who took responsibility for the people.',
        'By then the policy of forced conversion had been abandoned. Roman Catholics in turn faced persecution. The people who challenged Walatta Petros’s authority had asked how a woman could possibly teach. In the Life a monk asks them to entertain the possibility that God had dismissed them from a post they had disgraced.'],
      ['Two kinds of sweetness',
        'It took about thirty years for the stories of the community to be gathered into a book. The monk Galawdewos wrote in 1672 or 1673. He compares his tongue to the sting of a bee. But the bee supplies the wax for church lights and the honey for the wine of kings. He hopes the very people he has hurt will take pleasure in what he has gathered.',
        'A young nun, Qəddəstä Krəstos, pressed for the book while people who knew the saint were still alive. The name of the author was rubbed away in the manuscript behind the old printing of the Life. Memory needs someone to ask for it and, sometimes, another copy of the book.',
        'The poems may be older. One lovely piece of evidence for the early existence of this portrait comes from the stories of wonders after her death. Among the things reported stolen and recovered are copies of the poem itself.',
        'Near the end the poet wants her to approach a person in grief. Go back to the little gathering of names at stanza 21. Open the Synaxarium, the collection ordered by the days on which people are remembered. The Egyptian abbot and the martyrs have a place on her day. Even the calendar can give someone company.']
    ],
    response:'There may be someone still alive who knows how an old friendship began. If they would enjoy telling you, ask. Let them decide what belongs in any written account and who may read it.',
    books:[id,b],deeper:[id,'Try the bee in the prologue, then read pp. 18–20 of the free introduction. Who is responsible for the book you have in your hands?','walatta-honey'],
    next:['antony','Athanasius’s bee gathers the virtues of neighbours. What could the bee in Galawdewos’s prologue offer, with its vicious sting?'],
    evidence:[
      [m,'13–19. See the picture from MS D and compare the gesture to the writing.','page=4'],
      [m,'Notes 10–15, particularly the two meanings of a support and the use of Matthew 5:15.','page=8'],
      [intro,'pp. 24–26 on the form, recitation and date of the two poems.','page=24'],
      [intro,'pp. 43–45 on the uncertainty surrounding the marriages, loss of the children, preaching and court appearances.','page=43'],
      [intro,'pp. 5–6 on the Sabbath, the edict of 1626, its revocation in 1632 and later executions.','page=5'],
      [e,'For the local telling of the confrontation. The counsellor’s name differs here from the one in the Princeton edition.'],
      [teach,'Read the appeal to Communion in 8a with the formula at 4.',at(z)],
      ['catechism','Questions 88 and 89, specifically on the Incarnation and the attribution of Christ’s human actions.',at(chal)],
      [dac,'Middle paragraphs. Waldəbba, questioning by the Jesuits, banishment, and where her companions followed her.',at('However, she soon fled')],
      [intro,'pp. 45–47. Her husband’s interventions, the reply to the local leaders and a second Life in miniature, of Ehetä Kristos.','page=45'],
      ['walattaYirga','pp. 158–159. The reading of their first encounter alongside Joel 2:28. See also pp. 140–148 on monastic life.','page=32'],
      ['walattaKleiner','pp. 45–46, particularly the final paragraphs of section 3.3.','page=16'],
      [e,'Last paragraph for her age, her annual commemoration and the closing prayer for intercession.',at('መታሰቢያዋም')],
      [a,'The bee on p. 2 and the audience on p. 3.','page=16'],
      ['walattaView','Volume with the 1912 title page. On p. 1, note the erasure in the manuscript.'],
      [intro,'pp. 18–20, including note 6 on the other witnesses to the author’s name. On pp. 25–26 Belcher makes the case for an early date for the poems, partly from the thefts.','page=18'],
      [f,'The bracketed line immediately above the doxology, at the end of 17 Hedar. Abba Sinoda is Shenoute.','page=150'],
      [m,'Notes 20 and 22 on her companions in the calendar and a double sense of the words about feet.','page=9'],
      ['steinCouncil','For the end of the poem. Compare stanza 29 with paragraph 4 on the Passion and the rejection of collective guilt.']
    ]
  }]
} satisfies Batch
