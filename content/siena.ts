import {s,type Batch} from './batch.ts'
const cat='Catherine of Siena'
const letters='The Letters of Catherine of Siena'
const dialog='The Dialogue'
const dlv='Diana L. Villegas'
const capua='Raymond of Capua'
const raymond='The Life of St. Catherine of Siena'
const pg='Saint Catherine of Siena as Seen in Her Letters'
const edition='Tr. and ed. Vida D. Scudder, 1905. Selection. Project Gutenberg 7403, updated 2020. The reading copy adds paragraph breaks. Letter numbers follow McDermott’s table.'
const gd='Saint Catherine of Siena · A Study in the Religion, Literature and History of the Fourteenth Century in Italy'
const gard='Edmund G. Gardner'
export default {
  sources:{
    catL:s(pg,cat,edition,'https://www.gutenberg.org/cache/epub/7403/pg7403.html'),
    catTable:s(pg,cat,'Scudder, J. M. Dent and E. P. Dutton, 1905. Dominican Central Province PDF. Contents on file pp. 1–2 give Tommaseo numbers supplied by Thomas McDermott OP.','https://www.domcentral.org/trad/cathletters.pdf'),
    catN:s(letters,cat,'Tr. Suzanne Noffke OP, with introduction and notes. Arizona Center for Medieval and Renaissance Studies, Tempe, 2000–08. Four volumes. Vol. 1 ISBN 9780866982443. Indiana University Libraries.','https://iucat.iu.edu/iui/4702939','Uncertain'),
    catG:s(raymond,capua,'Tr. George Lamb. Harvill Press, 1960, 384 pp. Google Books catalogue record of a University of Michigan copy.','https://books.google.com/books/about/The_Life_of_St_Catherine_of_Siena.html?id=vVPZAAAAMAAJ','Uncertain'),
    catArc:s(raymond,capua,'P. J. Kenedy, New York, 1960. 384 pp. Internet Archive. Access restricted, lending uncertain.','https://archive.org/details/lifeofstcatherin0000raym','Uncertain'),
    catNf:s(dialog,cat,'Translation and introduction by Suzanne Noffke OP. Paulist Press, 1980. ISBN 9780809122332. Catherine of Siena Institute.','https://learning.siena.org/product/the-dialogue-of-catherine-of-siena/','Purchase'),
    catThor:s('The Dialogue of the Seraphic Virgin Catherine of Siena',cat,'Tr. Algar Thorold. Abridged edition, Kegan Paul, 1907. CCEL e-text prepared by Harry Plantinga, 1994, hosted by SABDA. Some modernisation. Use the headings to locate a passage.','https://media.sabda.org/alkitab-12/ccel/c/catherin/dialog/dialog1.htm'),
    catPo:s('Saint Catherine of Siena','Benedict XVI','General audience, 24 November 2010. Life, the Dominican family and the confessor who became her biographer.','https://www.vatican.va/content/benedict-xvi/en/audiences/2010/documents/hf_ben-xvi_aud_20101124.html'),
    catVil:s('Examining Catherine of Siena’s controversial discernments about papal politics',dlv,'HTS 77 (2), 2021, a6654. PDF via Paulist Press. See pp. 2–3 on the missions to France.','https://www.paulistpress.com/wp-content/uploads/catherine-of-siena-discernments-about-papal-politics.pdf'),
    catVil2:s('Continuous prayer in Catherine of Siena',dlv,'HTS 73 (3), 2017, a4611. Eight pages. PDF via Paulist Press.','https://www.paulistpress.com/wp-content/uploads/continuous-prayer-in-catherine-of-siena.pdf'),
    catVil3:s('Catherine of Siena on persons created in God’s image · Basis for a spiritual path',dlv,'HTS 80 (1), 2024, a9568. See p. 1 n. 2 for the order and index of the letters. PDF via Paulist Press.','https://www.paulistpress.com/wp-content/uploads/catherine-of-siena-persons-created-in-gods-image.pdf'),
    catFood:s('Holy Feast and Holy Fast · The Religious Significance of Food to Medieval Women','Caroline Walker Bynum','University of California Press, 1988 paperback, 464 pp. ISBN 9780520063297.','https://www.ucpress.edu/books/holy-feast-and-holy-fast/paper','Purchase'),
    cg:s(gd,gard,'London, J. M. Dent, 1907. Robarts Library, University of Toronto. Internet Archive scan.','https://archive.org/details/saintcatherineof00garduoft'),
    cgFile:s(gd,gard,'PDF of the Toronto copy, about 33 MB. For pp. 316–318 use file pp. 356–358.','https://archive.org/download/saintcatherineof00garduoft/saintcatherineof00garduoft.pdf')
  },
  art:{
    lapa:{file:'458973.jpg',size:[1270,1600],title:'Saint Catherine of Siena Beseeching Christ to Resuscitate Her Mother',maker:'Giovanni di Paolo',date:'c. 1447–65',collection:'The Metropolitan Museum of Art · Robert Lehman Collection, 1975 · 1975.1.33',licence:'Public domain · The Met Open Access',url:'https://www.metmuseum.org/art/collection/search/458973',checked:'2026-12-26',alt:'Catherine kneels on one side of a partition. On the other, her mother sits up in bed attended by three women.'}
  },
  books:{
    'siena-letters':{title:letters,by:cat,genre:'Own words',scope:'Letters to friends, family, religious and rulers · selection online, full English edition in four volumes',art:'lapa',
      note:'Start with Agnese. Save the letter to Catherine’s own mother for a day when you have time to imagine the reply. The shorter selection has vivid editorial introductions. Keep an eye on places where Scudder claims to know what another woman felt.',
      editions:[['catL','Free. Most of these letters were dictated. Scudder groups her selection by subject. Start with the letter to the tailor’s wife.','id00164'],['catTable','Use the first two pages to move from the recipient’s name to the T number, especially when there are several letters to one person.'],['catN','Choose Noffke for the whole correspondence in historical order. Look up the numbers in the index in vol. IV.'],['catVil3','For the ordering and the index see the first page, note 2.']]},
    'raymond':{title:raymond,by:capua,genre:'Life',scope:'The major Life by her confessor · Legenda maior',
      note:'Read his whole account, but first sample her words to him. He can remember her close up. He also has an interest in showing that a woman controversial in her lifetime was speaking with the authority of God.',
      editions:[['catG','Look for the Lamb translation under Raymond or Raimondo.'],['catArc','A US edition from the same year, listed separately. The record alone does not establish access or the translator.'],['cgFile','For the history of Raymond’s text start in Gardner’s preface, p. viii.','page=16']]},
    'siena-dialogue':{title:dialog,by:cat,genre:'Own words',scope:'A sustained conversation with God the Father · a modern English translation and an older abridgement',
      note:'A woman prays and God answers. Concentrate first on how the voice of God speaks about ordinary dependence. Then take the passages on the bridge which is Christ. The literary form is part of the theology of prayer.',
      editions:[['catNf','Choose Noffke for sustained reading with an introduction.'],['catThor','Begin with the unequal gifts in the Treatise of Divine Providence. The free Thorold text is abridged. Its title page has an unreliable early date of completion.','RTFToC15'],['catVil2','On the inner cell and prayer in the midst of activity, with references to the letters as well as the Dialogue.']]},
    'siena-gardner':{title:gd,by:gard,genre:'Commentary',scope:'Book-length historical study arranged around Catherine’s life',
      note:'A much older study with the particular advantage of bringing diplomatic instructions right up against personal correspondence. Try Chapter XIV before deciding whether to go back to the first chapter on her hidden life.',
      editions:[['cg','Read the page images. The automatic text misreads some dates and references.'],['cgFile','Begin at the second paragraph of p. 316. Read through the return to Genoa on 318.','page=356'],['catVil','Read Villegas on the same mission. What weight should a reader give to Raymond’s assessment of danger?','page=3']]},
    'holy-feast':{title:'Holy Feast and Holy Fast · The Religious Significance of Food to Medieval Women',by:'Caroline Walker Bynum',genre:'Commentary',scope:'Comparative history of the religious lives of women in medieval Western Europe',
      note:'For the questions left by Catherine and Agnese. Giving food away, receiving the Eucharist, going hungry and feeding another person enter the same religious imagination. An invitation to study the meanings of these acts before offering an explanation of a particular woman’s experience.',
      editions:[['catFood','Choose this for the wider setting of women’s religious practices between 1200 and 1500. Read it alongside an individual Life or letter.']]}
  },
  extras:{
    'siena-eating':{person:'catherine',title:'A request for a remedy',note:'The question about the possibility of deception comes before the description of eating. Why might it matter that she asks him to write again?',
      reading:{source:'catL',span:'T92 · to a religious man in Florence, on difficulty eating',minutes:5,local:['scudder',1,1],anchor:'id00175',cue:'Read from the invocation to the signature, before the letter to Brother Bartolomeo. A personal account of extreme bodily difficulty.'}},
    'siena-lapa':{person:'catherine',title:'What held up the journey',note:'The request that her mother imitate Mary takes up much of the letter. Only at the end does Lapa get the news of the illnesses. Which part might she have wanted to read first?',
      reading:{source:'catL',span:'T240 · to her mother Monna Lapa',minutes:5,local:['scudder',2,2],anchor:'id00396',cue:'Read the letter following Scudder’s account of the journey from Avignon to Genoa. Stop at the close before Monna Giovanna. The printed ellipses remain.'}},
    'siena-genoa':{person:'catherine',title:'Would you have gone?',note:'Raymond was supposed to go to France on behalf of Urban VI in 1379. He turned back in danger of capture. Catherine thinks she can tell when his prudence turns into fear. Can she?',
      reading:{source:'catL',span:'T344 · extract to Raymond in Genoa',minutes:6,local:['scudder',3,3],anchor:'id00674',cue:'Begin with her reading of his letter and the burden he thinks too heavy. Stop at the short admission that we are bad workmen, before the King of Hungary.'}},
    'siena-prison':{person:'catherine',title:'At the place of execution',note:'She says he asked her to be there. How does the promise she made him relate to what she sees in the blood of Christ? Her account cannot tell us how the man himself would have told this story.',
      reading:{source:'catL',span:'T278 · to Raymond of Capua · graphic account of a beheading',minutes:12,local:['scudder',4,4],anchor:'id00248',cue:'Read the whole letter from the invocation to the end before Gregory XI. It contains an explicit account of an execution. The name Niccolò belongs to Scudder’s introduction.'}},
    'unequal-gifts':{person:'catherine',title:'Why would God leave anything out?',note:'She can imagine people made entirely sufficient for themselves. What would have become impossible in that world? What risks follow from claiming to know why another person is in need?',
      reading:{source:'catThor',span:'Divine Providence · different gifts',minutes:6,anchor:'RTFToC15',cue:'Begin with the heading about virtues accomplished through our neighbour and how they differ. Read through the many mansions. Stop before the heading about contraries.'}}
  },
  people:[
    {id:'catherine',name:cat,aliases:['Caterina Benincasa','Caterina da Siena','Catherine Benincasa','Catherine de Sienne'],dates:'1347–1380',century:14,place:'Siena, Avignon and Rome',region:'Italy',setting:'Catholic',states:['Laywoman','Dominican','Writer','Spiritual guide','Doctor of the Church'],themes:['Discernment','Fasting','Prayer','Friendship','Letters','The body','Obedience','Illness','Care','Peace','Politics'],art:'lapa',extended:true,
      recognition:[['Catholic','us26','Latin Church in the US · 29 April, PDF p. 26','page=26'],['Catholic','catPo','Benedict XVI · canonised in 1461 and declared a Doctor of the Church in 1970']],
      title:'A letter in the heat',
      scene:'Catherine is writing to Agnese, the wife of a tailor in Florence. Having taken her as far as the womb of Mary and the coming of God in the flesh, she has something quite precise to say about what Agnese should drink.',
      question:'What does she want to increase in this woman, and what is she trying to stop?',
      reading:{source:'catL',span:'T174 · to Monna Agnese, wife of Francesco',minutes:3,local:['scudder',0,0],anchor:'id00164',cue:'Read the short letter from the invocation to the greetings for Ursula and Ginevra and the closing words. This is personal advice about food and drink in a particular season.'},
      sections:[
        ['What will fit into a day','The girl who grew up in a large Sienese family did much of her early religious work at home. As one of the Mantellate, women attached to the Dominican order, she lived a life of prayer and penance and went to the sick. She acquired a circle of friends and secretaries. Many of the people who sought her advice received it in letters she dictated.',
          'Look at the space she allows Agnese for prayer. It depends on what can be freed from other work. When the subject turns to fasting, the weather matters and so does strength. The demanding thing, to which there seems to be no upper limit, is the growth of desire for God.'],
        ['When a correspondent intervenes','Read T92. A man in Florence thinks she herself may be deceived about eating. Catherine tells him she has been trying to eat and asks him for help. She can speak of her troubles in terms of gluttony in the very letter in which she describes wanting to eat like other people. We cannot settle from this what was happening in her body. Her words are painful to hear. Neither they nor her advice to Agnese give us a rule for food.',
          'In the Dialogue, God tells the praying woman that he could have made us self-sufficient in body and soul. Instead he has left us needing one another, so that we might have occasion to love. One consequence might be that even a teacher of prayer could need the knowledge of a stranger about something as ordinary as a meal.'],
        ['The person who turned back','Catherine urged Gregory XI to leave Avignon for Rome. Later, when two men claimed the papacy, she worked for Urban VI. Her Dominican confessor Raymond of Capua was to go to France for him. The promised safety of the route through Spain fell away. He went back to Genoa.',
          'In T344 she can imagine him going on all fours rather than turn back. He fears she will love him less. The letter holds both the certainty of her affection and a harrowing judgement about his motives. Read Diana Villegas on the dangers he faced. Could his prudence have been a gift Catherine needed from him?',
          'After her death in Rome, Raymond undertook the long labour of writing her Life. For an unusual glimpse of the teacher and the disciple in the years before either was a figure in a book, listen for the way she addresses him as both father and son.']
      ],
      response:'Recall a time you gave someone advice. Was there a circumstance as simple as the heat that you never thought to ask about?',
      evidence:[['catL','Agnese, then the correspondence about criticism. For the address to Raymond as father and son see the first lines of T278.','id00164'],['catPo','The Mantellate, the sick, Gregory XI and Raymond.'],['catThor','Divine Providence on the distribution of spiritual and temporal gifts.','RTFToC15'],['cgFile','Preface, p. viii, dates the writing of the major Life to 1384–95. Compare Chapter XVI, file p. 395, on completing the Dialogue in 1378, against 1370 on the Thorold title page.','page=16'],['catVil','Pp. 2–3. Distinguish the two journeys. The second occasioned T344.','page=3'],['catTable','For Scudder’s titles and the corresponding letter numbers, pp. 1–2.']],
      books:['siena-letters','raymond','siena-dialogue','siena-gardner','holy-feast'],deeper:['siena-letters','Follow Agnese’s letter with the reply to the man in Florence, T92. His question is preserved in her answer. Does she make the same allowance for herself as for Agnese?','siena-eating'],next:['seraphim','The son of a merchant uses his knowledge of trading to ask what purpose fasting could serve. The account is preserved at a much greater distance.']}
  ]
} satisfies Batch
