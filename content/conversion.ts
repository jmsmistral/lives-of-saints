import {webText} from './batch.ts'
import type {Term} from './model.ts'

export const conversion:Record<string,Term>={
  asceticism:{
    term:'Asceticism',aliases:['Askesis','Askēsis','Ascesis','ἄσκησις','Ascetical practice','Bodily penance'],
    context:'Christian training in freedom',
    definition:'Askesis means training. In these lives, a person practises choosing what leads to the love of God and neighbour, in the hope that even desire may be changed.',
    text:[
      'Moses goes to the well at night. He is troubled by desires he thought he had left behind. Other men’s vessels stand empty outside their cells. A former robber begins to make uninvited journeys into the lives of his neighbours again. In the morning there will be water.',
      'What an ending that would have made. In the history of Palladius the same struggle goes on until someone has to pick Moses up and look after him. When Isidore tells him to stop provoking the demons, Moses argues. Even victory over evil has become an object of desire. Isidore directs him to a gift he cannot win by going without sleep. The story brings him to Communion.',
      'In Orthodox teaching on asceticism, baptismal life involves the whole person, body and soul. The Spirit makes possible the training in bearing one another’s burdens. In the Catholic Catechism renunciation has as its end the peace and joy of the Beatitudes. There is a test here for the reader who would like a harder rule. Who has to take up the work I am becoming too tired to do?',
      'Leave the vigils in the story. Look for a task somebody would like to share. Take a turn, with their agreement. A demanding personal discipline needs guidance from someone who knows your health and responsibilities.'
    ],
    readings:['moses','syncletica-illness','peter-praise'],
    sources:[['laus','XIX.8–11 on the night journeys, the injury and the answer of Isidore.'],['prAskT','The paragraph on the seed of the Holy Spirit and the turn to Galatians 6.',webText('But the growth is not automatic')],['prAscesis','Parts I and II, especially the account of baptism and the body.'],['prCascetic','Paragraphs 2013–2015.'],['prGaudete','Paragraphs 10–14 on the danger of copying an example indiscriminately.',webText('There are some testimonies that may prove helpful')]],
    related:['fasting','labour','obedience'],themes:['Asceticism']
  },
  conscience:{
    term:'Examination of conscience',aliases:['Examining oneself','Conscience','Scrupulosity','Scruples'],
    context:'Catholic preparation for reconciliation',
    definition:'To ask before God what I have done, said, thought or left undone, in the light of the good I was called to do.',
    text:[
      'Francis de Sales imagines a very partial judge. A tiny fault against chastity receives the full weight of the law. An attack on the good name of another person hardly merits attention. The two cases concern the same defendant. What makes the judge partial is the virtue in which the defendant takes most pride.',
      'A list of faults constructed out of my own anxieties might never bring the absent neighbour into court. This is one reason for the Catholic practice of examining conscience with the help of Scripture. The Beatitudes can bring into view a failure to make peace that has quite escaped me. Good counsel can also correct a judgement that is unjust to myself.',
      'Try asking how the person I spoke about would have heard the conversation. Is there something I could put right without spreading the story further? Francis’s preceding chapter asks an angry person to make good the injury to the very person who suffered it.',
      'If the question has to be asked over and over before it feels safe to stop, set aside the exercise. Ask a regular confessor for guidance. The International OCD Foundation describes how repeated reassurance can become part of scrupulosity and how professional support and pastoral care can work together.'
    ],
    readings:['sales','anger','moses-basket','antony-wind','therese-apron'],
    sources:[['devoutSFS','Part III, chapters 8 and 9. See the two examples of the judge.',webText('One of the excellent practices')],['prExam','The opening two paragraphs on preparation.'],['prConscience','Paragraphs 1783–1785 on formation, Scripture and counsel.'],['prScruples','Repeated checking, the involvement of faith leaders and access to care.']],
    related:['repentance','confession','thoughts'],themes:['Conscience']
  },
  repentance:{
    term:'Repentance',aliases:['Metanoia','Μετάνοια','Conversion','Penance'],
    context:'A turning of the person towards God',
    definition:'Metanoia names a change of mind that reaches into conduct. Christian repentance begins in the mercy of God, includes sorrow for sin and opens a different future.',
    text:[
      'Near the end of his life Francis of Assisi looks back at the beginning. It had hurt even to see people with leprosy. God led him among them. He did something merciful. Only as he came away did he become aware of the change in the taste of the world. What had seemed bitter had become sweet, even to his body.',
      'In this account of doing penance the change of feeling comes late. How long might he have waited if he had believed that the new feeling must come first? The people he met could have told us something we cannot get from his Testament. Was the encounter good for them?',
      'The Orthodox priest Steven Kostoff uses metanoia to distinguish the Christian change of direction from the familiar New Year’s resolution. The Catholic Compendium begins its account of interior penance with the heart being drawn by grace. Our own part can be as concrete as returning something we took. Where an approach from us would be unwelcome or unsafe, take counsel about a form of reparation that respects the other person’s freedom.'
    ],
    readings:['francis','moses-basket','dos-again'],
    sources:[['frTest','Opening paragraph on p. 1. Keep the order of the verbs.'],['prOrthRepent','The move from resolutions to metanoia and the lifelong character of repentance.'],['catechism','Questions 300–301, interior penance and its expressions.',webText('What is interior penance')],['dictaActs','Paragraph 1459 on making good the harm done.']],
    related:['conscience','compunction','confession'],themes:['Repentance']
  },
  compunction:{
    term:'Compunction',aliases:['Tears','Penthos','Mourning for sin','Joyful sorrow'],
    context:'The desert, Sinai and Gaza',
    definition:'The grief of a heart touched by the truth about sin and by the possibility of forgiveness. Tears are one way a writer may show it.',
    text:[
      'Beside some tombs Poemen and Anoub watch a woman crying. Poemen asks a passer-by about her. She has lost her husband, her son and her brother. In the saying that has come down to us the elder seems to envy the undivided character of her grief. He wants the whole attention of a monk to be given to mourning.',
      'The saying leaves us in an awkward position beside those men. We do not hear a word addressed to the woman. We can take seriously their desire for a heart capable of being moved, and still wonder whether they have missed the person who most needed them.',
      'John Climacus, writing for monks at Sinai, finds joy in this sorrow. Consider the scene in the Life of Dositheos when Dorotheos has let the young man cry long enough over his harshness to a patient. At the word of forgiveness he runs back to the sick.',
      'There is no need to produce tears. If an apology is due after a bad morning at home, there is no need to wait for them either.'
    ],
    readings:['poemen-mourn','dos-again','narek-enemies'],
    sources:[['sayingsOriginal','Poemen 71–75, the scene at Diolcos in its setting.','page=175'],['prMourn','The extracts from John Climacus near the end.'],['rbD','A Latin monastic use of the word in chapter 49, on Lent.','chapter-49']],
    related:['repentance','remembrance','mercy'],themes:['Compunction']
  },
  confession:{
    term:'Confession',aliases:['Reconciliation','Sacramental confession','Absolution','Mystery of penance'],
    context:'Catholic and Orthodox sacramental practice',
    definition:'In this sense, the acknowledgement of sins to God in the presence of a priest, within the Church’s sacrament of forgiveness and reconciliation.',
    text:[
      'A queue forms at a monastery in the Holy Mountains. Ioannikios listens for much of the day. In the Life compiled by Nikodim, he explains why he is reluctant to keep certain penitents away from Communion. People who come so seldom might find themselves relieved of an obligation instead of helped towards God. We hear the confessor’s reasoning and something of his impatience. His pilgrims might have described a visit differently.',
      'The Orthodox Church in America’s account of penance moves from sorrow and confession to the prayer of absolution. It looks towards the restoration of communion, including at the Eucharist. In the Catholic account, the Holy Spirit moves the penitent to contrition, confession and satisfaction. The priest gives absolution in Christ’s name. Forgiveness can leave very practical work to be done, such as restoring a reputation.',
      'Distinguish the sacrament from talking over one’s thoughts with an elder. In a monastery the same priest might do both. Ask a priest of your Church about preparation, frequency and Communion. No one needs to make a record of a confession here. A private note on a shared device can be read by someone else.'
    ],
    readings:['ioannikios','porphyrios','anger'],
    sources:[['ioConfess','The three elements of penance and the place of Communion.'],['catechism','Questions 302–303 and 307–310, on the penitent, the priest and the effects of the sacrament.',webText('What are the acts of the penitent')],['dictaActs','Paragraphs 1451, 1455 and 1459–1460.'],['prFreedom','Section 2 distinguishes direction outside the sacrament.']],
    related:['elder','conscience','repentance'],themes:['Confession']
  },
  discernment:{
    term:'Discernment',aliases:['Discretion','Spiritual discernment','Visions','Locutions'],
    context:'Testing a proposed way of acting',
    definition:'The work of distinguishing what comes from God from what might deceive us, sometimes in a matter where two good things compete.',
    text:[
      'Teresa tells her confessor she has seen Christ at her side. In the very telling she has to take back the verb. She saw no form, even in imagination. Her confessor asks how she knew who it was. Read the extraordinary pains she takes to describe both the limits of her knowledge and the strength of her conviction.',
      'There are several judgements to make. We can recognise her precision as a witness without having her certainty about the presence she reports. John of the Cross, asked about the search for further revelations, wants the reader to consider the fullness of what God has already said in the Son. An Orthodox pastoral answer begins its test of a claim by comparing it with the teaching and life of Christ and the life of the Church.',
      'Suppose a strong impulse to give money would leave a dependant without what they need. The strength of the impulse cannot settle the question. Invite the people who would bear the cost to speak. Bring perplexing experiences to a trustworthy priest or spiritual guide. Claims of supernatural authority give nobody permission to hurt you or anyone else.'
    ],
    readings:['teresa-right','one-word','io-direction','false-light'],
    sources:[['terOriginal','XXVII.3–5 on the difference between seeing and knowing.','l27.3'],['juanA','Ascent II.22.3–4 on the Word already given.','page=224'],['ioDirection','The closing discussion of an alleged private revelation.',webText('Here discernment is critical')],['prDiscern','On what a companion can and cannot do.']],
    related:['elder','thoughts','dryness'],themes:['Discernment','Visions','Dreams']
  },
  elder:{
    term:'An elder or staretz',aliases:['Starets','Starec','Старец','Spiritual father','Spiritual mother','Spiritual direction','Spiritual accompaniment'],
    context:'Russian monastic usage, with a Catholic comparison',
    definition:'Staretz is a Russian word for an elder. In a spiritual sense it means someone experienced in guiding others in the life of prayer.',
    text:[
      'Imagine having to know, before offering a word of advice, how strong the other person is and how that person grew up. In a letter to Elena, John of Valamo makes such a formidable list of what a guide ought to know that one begins to understand his reluctance to take on the job.',
      'Metropolitan Panteleimon, his biographer, distinguishes the gift of spiritual guidance from the ministry of the priest who hears confession. He believes John had both. His reader can still ask whether the man who advises one correspondent is the right person to direct another. Notice what happens when John and his own confessor disagree over a book.',
      'In Catholic usage spiritual direction too can take place outside confession. A lay person can accompany someone. Pope Francis describes a companion who draws attention to things the other person may have overlooked. It remains the other person’s life before God.',
      'A saying addressed to someone else can give me a better question to take to a living person. When the subject is the care of a child, a marriage or an illness, the person giving spiritual advice cannot supply all the voices needed.'
    ],
    readings:['valamo-guide','valamo-burn','io-direction'],
    sources:[['valamoRussian','Наставник скорбящих, on priestly ministry and eldership.','1_13'],['valamoTeach','Letter 16, pp. 19–21. The preview can vary.'],['prFreedom','Section 2 on a priest, consecrated person or lay guide.'],['prDiscern','On the freedom of the person being accompanied.']],
    related:['obedience','discernment','confession']
  },
  obedience:{
    term:'Obedience',aliases:['A rule of life','Spiritual authority'],
    context:'Promises, common life and the limits of authority',
    definition:'The willingness to let another’s word make a claim on my will. A particular promise of obedience belongs to a particular form of life.',
    text:[
      'A monk is answerable to one abbot. To how many people is the abbot answerable? At Iveron an abbot told Metropolitan Tikhon that he himself owed obedience to all forty monks. Near the close of a retreat talk Tikhon sets this remark beside a story of Silouan falling silent when someone resisted his advice.',
      'A Christian can understand the renunciation of self-will as a way of sharing the humility of Christ. Look closely at a case where an appeal to obedience went terribly wrong. Irmgard tells of the choice Elizabeth of Hungary made to put herself under a man who had no property. She also recounts the punishment that followed an apparent grant of permission. Irmgard bore marks on her own body. This passage describes violence. You can go instead to the woman who refused Elizabeth a service she wanted to perform.',
      'A promise freely made does not give another person a right to abuse. Nobody owes secrecy to someone harming them or a duty to stay in danger. Seek safety and help independent of the person exercising power.',
      'In an ordinary household, the work of relinquishing self-will might begin with the person who generally has the last word. What is the last request from someone less powerful that changed my plans?'
    ],
    readings:['elizabeth-shoes','elizabeth-hearings-20','scholastica'],
    sources:[['prObey','See pp. 7 and 9 on Theodore, the abbot and the response to resistance.','page=9'],['dictaLatin','Irmgard’s testimony, pp. 135–136. Violence.','page=159'],['prSafetyO','Abuse in Family and Society, including the paragraph on leadership in churches.',webText('Positions of authority in family and society')],['thomPastoral','The sections on safety, forgiveness and the use of Scripture.']],
    related:['elder','discernment','hospitality','holy-folly'],themes:['Obedience','Authority']
  },
  'holy-folly':{
    term:'Holy folly',aliases:['Fool for Christ','Fools for Christ','Holy fool','Foolishness for Christ’s sake','Yurodivy','Iurodivyi','Yurodstvo','Юродство','Юродивый'],
    context:'A calling recognised in particular lives in the Christian East',
    definition:'To give up the good opinion of others for love of Christ. In some of these stories a person deliberately accepts the appearance of madness. The judgement about intention belongs to the people who tell the story.',
    text:[
      'The women and men of Corinth could easily have mistaken a good reputation for a sign of God’s favour. Paul reminds them of what people think of the apostles. The very men on whom this community depends are sometimes treated like rubbish. Look for the moment at which Paul turns from the plural to the singular. He cares what the Corinthians think. They are his children.',
      'There is a distance between his use of the word fool and a decision to be taken for one. The historian Sergey Ivanov asks how such a figure enters Christian storytelling. Try reading with that question in mind. At Kyiv the chronicler knows that the cooks needed water and fuel. He also knows why Isaac began to behave so oddly. How could he know the second thing?',
      'In Petersburg a hymn says of the widowed Xenia that she took on the appearance of a fool. Those who sing it are asking for her help. At the Holy Mountains John the Recluse thinks he knows enough about Fedya to predict what he will do when provoked. He is quite mistaken. Fedya reminds him what day it is.',
      'To withhold care from someone in distress because we see a secret ascetic in them would be to claim an alarming degree of insight. See how the Ukrainian Orthodox Church distinguishes the work of a priest and of a doctor. A person may need both. Leave the feats of the holy fools in their Lives. If I have spoken with great authority about another person’s motives, could I tell the story again with that part left out?'
    ],
    readings:['fed-corinth','isaac-tale-3','xenia-hymn','fed-friday'],
    sources:[
      ['fedPaul','1 Corinthians 4.9–14 and the note on irony.','54004009'],
      ['fedChapter','Ivanov, chapter 1. The distinction about Paul appears in the abstract.'],
      ['fedBook','English translation and library search.'],
      ['rusChron','The account under 1074, pp. 162–163.','page=172'],
      ['xeniaSongs','Troparion and kontakion for a widow.'],
      ['ioJohnLong','V · the meeting on Great Friday.',webText('Затворник, много слышавший о благодатном')],
      ['ioSocialUkr','XI.5 on care and the image of God.',webText('Церква розглядає психічні захворювання')],
      ['ioSocialEng','Read XI.5 in English.']
    ],
    related:['discernment','obedience','labour','hagiography'],themes:['Holy folly']
  }
}
