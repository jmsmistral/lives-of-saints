import {webText} from './batch.ts'
import type {Term} from './model.ts'

export const prayer: Record<string,Term>={
  hours:{
    term:'The Psalms and the hours',aliases:['Divine Office','Liturgy of the Hours','Psalter','Vespers','Compline'],
    context:'The daily prayer of the Church',
    definition:'The Psalter is the book of Israel’s sung prayers. In the hours, the Church returns to these words at particular times of day and night.',
    text:[
      'In Cyprus the monks of Neophytos could hear wood being struck for church and for dinner. Their founder is amused by the difference in their speed. A dish could be finished by the time you got to the table. Could you miss your share of the praise of God? His rule preserves an exception for illness or a good reason for being busy.',
      'An hour can keep a memory for a whole community. In Byzantine worship the Third Hour recalls the coming of the Holy Spirit. The extent of the daily services you meet in a parish may be quite different from that in a monastery. The Catholic Catechism describes Christ himself praying through the Church. Even alone at a kitchen table, one can join a prayer already in progress.',
      'Try finding the psalm a parish is singing. If the number seems wrong, compare the first line. Psalm 112 in many English Bibles is 111 in the Greek Psalter. Look at what happens to the pronoun of its ninth verse in the Life of Thomaïs.',
      'At Macrina’s death her brother recognises the time for thanksgiving by the lamp. He cannot give us her words. A familiar prayer might be a kindness at a bedside where it is welcome and no answer can be expected.'
    ],
    readings:['neo-wood','thomais-psalm','mac-hands','antony-hands'],
    sources:[['prHours','The four hours, the place of the Third Hour and the prayers after the evening meal.'],['prRoman','Paragraphs 1174–1178, especially 1175 on participation.',webText('The Liturgy of the Hours is intended')],['prPsalms','First two paragraphs on numbering and the use of the Psalter.'],['thomPsalter','Verse 9, on giving to the poor.'],['thomGreekPs','Psalm 111 in Greek, verse 9.'],['macOriginal','Earlier in the Life, the place of the Psalms in her childhood.','p22']],
    related:['troparion','intercession','dying'],themes:['Psalms']
  },
  'jesus-prayer':{
    term:'The Jesus Prayer',aliases:['Prayer of the heart','Prayer of Jesus','Unceasing prayer'],
    context:'Eastern Christian prayer',
    definition:'An appeal to Jesus by name, confessing who he is and asking his mercy. One form is “Lord Jesus Christ, Son of God, have mercy on me a sinner.”',
    text:[
      'The last words recall a tax collector praying at a distance in the Temple. He has no record to offer God in his favour. When a Christian prays this prayer there is a second confession within it. The man Jesus, whom one can address by name, is the Son of God.',
      'Listen to the variation on the lips of Dositheos in a Life from the circle of Dorotheos of Gaza. As the young attendant in the infirmary becomes a patient himself, his teacher keeps asking about the prayer. At last he cannot manage it. Dorotheos tells him to leave it and remember that God is present. What had the words been doing all this time?',
      'The Orthodox Church in America distinguishes calling on Christ during an ordinary task from the specialised monastic discipline of prayer of the heart. Its bodily methods require experienced spiritual direction. Theophan warns of the fascination of a sensation of warmth. No sensation or number of repetitions can certify a meeting with God.',
      'One could ask for mercy before answering a difficult letter. If the task at hand calls for undivided attention, give it. For a personal rule of prayer, speak with a priest or a trusted guide in your Church.'
    ],
    readings:['dos-prayer','vysha-warmth','valamo-begin'],
    sources:[['prJesus','The invocation, Luke 18:9–14, the three uses and the warning about direction.'],['dos389','Sections 14–15 on the right, in the Latin version behind the English reading.']],
    related:['silence','watchfulness','elder'],themes:['Jesus Prayer']
  },
  silence:{
    term:'Silence and stillness',aliases:['Hesychia','Hēsychia','ἡσυχία','Hesychasm','Solitude'],
    context:'The desert and the Byzantine tradition',
    definition:'Hesychia is stillness, a quiet in which the person can attend to God. It can also name a life of withdrawal for the sake of prayer.',
    text:[
      'How crowded is a room with one person in it? The Greek Life of Syncletica puts a startling observation in the teacher’s mouth. A woman in town can live out the ways of the desert. The recluse can take the whole crowd up the mountain. Just before this, the teacher has been comparing the places where different plants thrive.',
      'In the Church account of Gregory Palamas, stillness has its teachers, a place in a week and a relation to the altar. It is possible to withdraw from conversation because one wants to listen. One can also be silent to punish someone. The two silences might look identical across a table.',
      'John Breck, an Orthodox priest writing for people with families and jobs, distinguishes the absence of noise from the inward readiness to listen that he understands as a gift of grace. If quiet is hard to come by, ask who else in the house might need some. Taking a noisy child for a walk could make the first silence possible for another person.'
    ],
    readings:['syncletica-room','palamas','silouan'],
    sources:[['prHes','The opening distinction and the turn to ordinary households.'],['palFaith','The monks, their prayer and the controversy in Byzantium.']],
    related:['jesus-prayer','contemplation','labour'],themes:['Silence','Solitude']
  },
  watchfulness:{
    term:'Watchfulness',aliases:['Nepsis','Nēpsis','νῆψις','Vigilance','Guarding the heart'],
    context:'Eastern Christian ascetic writing',
    definition:'Nepsis is alertness to what one is about to welcome into the heart, especially in the interval between a thought and a response.',
    text:[
      'Imagine a colleague has left your name off a letter. Before you know whether it was deliberate, an entire correspondence can take place in your head. By the time you see the person you may have answered several things nobody has said.',
      'In an essay on Hesychios of Sinai, John Breck pauses over a very small qualification. It takes the help of God to stand guard here. The practice is ordered to a freedom deeper than holding one’s tongue. What would have to change for me to want the good of the person whose name is on the letter?',
      'In a saying attributed to Poemen the brother has actually done something wrong. Even so, the elder distinguishes an honest acknowledgement of it from listening to an endless accusation. Watching the heart can itself become an anxious occupation. It can also become a means of policing somebody else. A modest beginning might be to check the facts before sending a reply, and to leave the judgement of motives alone. A real injustice can still be challenged.'
    ],
    readings:['poemen-thought','paisios-planes','antony-thief'],
    sources:[['prNepsis','The opening definition of nepsis and the image of the entrance to the heart.'],['prThoughts','Hesychios on spiritual attentiveness and Breck’s reading of the qualification.']],
    related:['thoughts','conscience','discernment'],themes:['Watchfulness']
  },
  thoughts:{
    term:'Thoughts and consent',aliases:['Logismoi','Logismos','λογισμοί','Temptation'],
    context:'Evagrius and the teaching of the elders',
    definition:'Logismoi means thoughts or reasonings. In the struggle described by Evagrius these can be suggestions that begin to make a case for a destructive desire.',
    text:[
      'The sixth paragraph of the Praktikos gives eight kinds. They include anger and a longing to be admired. Read past the list. Evagrius distinguishes being troubled by a thought from letting it stay and feeding the passion it offers. He is writing about the training of desire.',
      'A much later conversation from the world of Greek monasticism makes that distinction audible. A woman asks Paisios why her thoughts seem so much worse since she entered the monastery. The elder asks whether aircraft seek her permission to fly overhead. His account of temptation includes the devil. Even within that understanding of spiritual warfare he insists on distinguishing an incursion from a welcome.',
      'The return of an unwanted thought, even an appalling one, is no evidence by itself of consent. One can get caught in repeated attempts to prove one’s innocence. Further scrutiny can make a poor remedy. Take a persistent fear of sin to a steady confessor. Distressing or intrusive thoughts are also a reason to seek qualified care.'
    ],
    readings:['paisios-planes','life-of-antony-2','therese-cousin'],
    sources:[['prEvagrius','Praktikos 6 in Greek and English. Keep the last distinction with the list.'],['paiPlane','The exchange on acquiescence. The published English gives no precise reference to a transcript.',webText('Acquiescence to thoughts')],['catechism','Compare question 596 on temptation and consent.',webText('We ask God our Father not to leave us alone')],['prScruples','A clinical perspective on religious fears and repeated reassurance.']],
    related:['watchfulness','confession','discernment'],themes:['Spiritual warfare']
  },
  'spiritual-reading':{
    term:'Spiritual reading',aliases:['Reading Scripture','Reading the saints'],
    context:'A monastic habit and a household possibility',
    definition:'Reading to be taught how to live before God. The book can be a Life, a sermon or a letter, as well as a passage of Scripture.',
    text:[
      'It takes a surprisingly elaborate arrangement to get a monk alone with a book. In chapter 48 of Benedict’s Rule somebody must have looked after the books, worked out when the community can spare the reader and dealt with the person who would prefer to talk. For Lent he envisages a book read all the way through. Perhaps an idea that struck one quite forcibly near the beginning needs to meet something on the last page.',
      'The Rule gives the pattern its author wants. We learn little from it about what any particular monk managed to finish. The person who cannot bear a heavy assignment has a place in this chapter too. At home one might make the conditions of reading more equally available by taking over a chore.',
      'Read the scene in which a visitor opens the book he finds on a gaming table in Augustine’s lodging. Conversation leads from Paul to Antony and to two men we know very little about. A Life can be as consequential as a friend. It can also have a friend’s limitations. When the author offers someone as a model, it is worth asking which of the people in the story would give the same advice.'
    ],
    readings:['daily-labour','pontitianus','garden','basil-reading'],
    sources:[['rbD','Chapter 48, especially the paragraphs on Lent and readers who disturb others.','chapter-48'],['prOrthRead','For the special case of Scripture see the section on reading through the Church.',webText('We read the Bible personally')]],
    related:['lectio','life','labour'],themes:['Spiritual reading','Scripture']
  },
  lectio:{
    term:'Lectio divina',aliases:['Sacred reading','Prayerful reading','Meditatio','Oratio'],
    context:'A Latin name for praying with Scripture',
    definition:'To read a biblical passage in order to hear and answer God. The first act of attention is to what the text actually says.',
    text:[
      'Take the end of Romans 12. A command to bless one’s persecutors comes just after the call to hospitality. Further on, Paul puts a condition on living in peace with everyone. If you read only the imperatives you might miss the limit he places on what depends on you.',
      'This is the work of reading, lectio. Benedict XVI goes on to describe meditation, meditatio. What do these words say to us? Perhaps we have allowed a grievance to decide who is invited to eat. Or we have expected one injured person to bring about a reconciliation that would take two.',
      'Prayer, oratio, could be an admission of how hard it is to want the good of an enemy. In contemplation, contemplatio, one waits for God to change the way one sees. The account in Verbum Domini ends in an action of love. That could mean sending food through a third person. Nobody is obliged to let a dangerous person in.',
      'Before adopting this vocabulary for the Christians on trial at Scilli, look in their box of books. There is good reason to read them beside Paul. We cannot tell which of his letters they have with them or how they read them.'
    ],
    readings:['scilli-paul','speratus'],
    sources:[['prLectio','Paragraph 87, from the question about the text itself to action in charity.','_ftnref296'],['scilLove','Verses 13–21, particularly the qualification in verse 18.','53012014'],['scilBox','On the wording and limits of section 12 of the hearing.']],
    related:['spiritual-reading','contemplation','hospitality']
  },
  contemplation:{
    term:'Contemplation',aliases:['Contemplative prayer','Mental prayer','Oración mental'],
    context:'Clare of Assisi and Teresa of Ávila',
    definition:'Here, a loving attention to God in which the ability to receive his love is itself a gift. Christian writers use the word at different levels of precision.',
    text:[
      'What would you expect to see if asked to look into a mirror? In her fourth letter to Agnes of Prague, Clare leads another woman from the manger to the cross. The two friends live far apart. They can look into the same mirror. At its depth someone speaks, and the person looking has to answer.',
      'Clare can ask Agnes to look every day. What she trusts Agnes to see depends on the grace of God. Similarly, the Catholic Catechism can speak of choosing a time for contemplative prayer and of receiving a gift. Its first witness here is Teresa on friendship. In her own account the friend sometimes watches the hourglass, willing the time to pass.',
      'Teresa uses “mental prayer” broadly here. Take care with the vocabulary when she goes on to describe particular states of prayer. If you would like to follow Clare’s invitation, stay with the child in the manger. You can answer a person who has made himself dependent on others without forming a clear image or feeling anything extraordinary.'
    ],
    readings:['mirror','teresa','risen'],
    sources:[['clFourth','At the turn from p. 1 to p. 2.'],['prCont','Paragraphs 2709–2715 on friendship, the choice of a time and God’s initiative.'],['terOriginal','VIII.6–10 in Lewis, including the hourglass.','l8.6']],
    related:['dryness','silence','theosis'],themes:['Contemplation','Union with God']
  },
  dryness:{
    term:'Spiritual dryness',aliases:['Aridity','Night of sense','Dark night','Desolation','Consolation'],
    context:'A difficulty in prayer, with two Carmelite accounts',
    definition:'A loss of relish in prayer. The absence of a familiar comfort tells us very little, on its own, about the cause of the change or a person’s standing with God.',
    text:[
      'Suppose I say I have lost the pleasure of prayer. John of the Cross wants to know what else has ceased to give me pleasure. Is there still a painful concern to serve God? Can I still think my way through a meditation as I once did? He asks these questions together in the Dark Night. He allows for illness and for several things happening at once.',
      'His particular concern is how God might free someone even from possessiveness about spiritual things. It can be hard to love another person for that person’s own sake while continually consulting the pleasure of being together. It would be cruel to pronounce someone else’s distress a necessary stage of growth.',
      'Thérèse of Lisieux describes a trial concerning heaven itself. In the account of her last years read by Pope Francis, she finds herself at table with people who cannot believe. What new relation to them has become possible? Let her choose that image for herself.',
      'Someone who has lost the ability to pray as before might be able to join in a familiar response at church, or simply ask another person to pray. Bring a troubling change to someone trustworthy. Spiritual guidance leaves room for rest, company and medical care.'
    ],
    readings:['senses','therese-night','trial','vysha-cold'],
    sources:[['juanD','Book I, chapter IX, pp. 34–40. Notice the qualification on p. 35.','page=66'],['prDry','Paragraphs 2729–2733. The discussion of dryness allows for more than one explanation.'],['trust','Paragraphs 25–27 with the manuscript references.',webText('Therese experienced faith most powerfully')]],
    related:['contemplation','discernment','intercession'],themes:['Spiritual dryness']
  }
}
