import {webText} from './batch.ts'
import type {Term} from './model.ts'

export const mercy: Record<string,Term>={
  fasting:{
    term:'Fasting',aliases:['Abstinence','Lent','Great Lent'],
    context:'A discipline of the Church',
    definition:'To fast is to go without food or certain foods for a time, making room in the life of the body for prayer, repentance and the hunger of a neighbour.',
    text:[
      'There is smoke coming out of Moses’ cell. At Scetis the monks have agreed to fast. The neighbours report him. Only the reader of the Greek collection has been let into the cell to see for whom he is cooking. On Saturday the clergy bring the whole matter into the open. What do they say Moses has kept?',
      'A community could hardly tell this story if the fast meant little to it. In the first week of Great Lent the Orthodox evening service asks people who have begun to abstain to do something about their tongues. I wonder how soon the news of the cooking reached the clergy.',
      'A monastery can also receive a guest simply. There is no obligation to hurt yourself or embarrass a host by making a display of what you eat. Where a meal is already difficult, a kindness might be to let someone eat in peace.',
      'The personal question of how to keep a fast belongs with your priest, with due care for health, treatment, disability and the people you feed. Even within the Catholic communion the Latin rules in the United States cannot tell you what an Eastern Catholic Church asks of its people. Leave the severe regimes of the desert on the page.'
    ],
    readings:['moses-smoke','poemen-table','syncletica-illness','lyon-alcibiades'],
    sources:[['prLent','At Monday Vespers, the first week of Lent. Notice the other sense of liturgical fasting further down the page.'],['synFast','Final paragraphs on illness, particular circumstances and love.'],['prHospitality','p. 4, on the different ways a monk may honour a guest.','page=4'],['prCathFast','Read the distinction between Churches at the outset.'],['synHealth','Paragraph 2288, on the care of health.']],
    related:['hospitality','mercy','asceticism'],themes:['Fasting']
  },
  mercy:{
    term:'Almsgiving',aliases:['Works of mercy','Alms','Charity','Giving'],
    context:'Money, goods and the claim of the poor',
    definition:'Alms are what we share with a person in need out of mercy. There can be a debt of justice even in what I call a gift.',
    text:[
      'The people with money in Edessa are quite willing to give. If only they could find an honest man. Palladius tells his reader how Ephrem, the deacon, asks the awkward question. Would they trust him? They would. It costs him what is left of his retirement.',
      'Notice what happens to the money. There is now somewhere to lie down between the columns of the porticoes. This early fifth-century portrait for Lausus, the court chamberlain, makes a case for letting the need of a body change the use of a city.',
      'Christ asks his disciples to give in secret. The Orthodox account below holds that command together with Paul’s quite public work of collecting for the poor. The Catholic Catechism is especially searching about the order of things. Pay what you owe first. I can hardly boast of providing beds if I am withholding the wages of the people who make them.',
      'A parish collection can spare a family the burden of telling its story to every donor. It is fair to ask who will account for the money. Where the answer is unsatisfactory, might I help do some of that work?'
    ],
    readings:['edessa','thomais-psalm','alexandra-stocking'],
    sources:[['laus','Palladius’ letter to Lausus and Clarke’s note 6 on the post at court.','LETTER'],['prAlms','Matthew 6 at the head of the chapter and 2 Corinthians 9 towards the end.'],['prPoor','Paragraphs 2446–2447, on what belongs to the poor.'],['rbD','Chapter 31. A monk with charge of the stores has to account for people as well as things.','chapter-31']],
    related:['fasting','simplicity','labour'],themes:['Almsgiving','Mercy','Hunger','Charity']
  },
  hospitality:{
    term:'Hospitality',aliases:['Welcoming a stranger','Guests','Philoxenia'],
    context:'At the door and at the table',
    definition:'To make a place for a guest. In the Rule of Benedict the one who comes to the door can say, in Christ’s own person, that the house has received him.',
    text:[
      'Who gets the fried fish? In Father Tadros Malaty’s Life of the Coptic bishop Abraam a cook has divided the table according to the means of the guests. The bishop has him mix the two dishes. Malaty remembers who is delighted. What a scene for a Christian household to read before deciding whom it is going to invite.',
      'Benedict would have understood the cook’s temptation. The rich already command respect, he says, out of fear. Look for the other fear in the chapter on guests. The brother in charge of the guest house is to stand in awe of God.',
      'Look too at the kitchen. When visitors arrive at all hours the people who work there must be able to call for help. One way to welcome a guest at home might be to ask beforehand who can stay to clear away. A household has to be safe for the people already in it. An invitation to a meal somewhere public can be a generous one.',
      'There is a more elusive grace. Can I go to somebody else’s table and let myself be fed?'
    ],
    readings:['abraam-table','poemen-table','francis-table'],
    sources:[['rbD','Chapter 53. Read past the washing of feet to the arrangements for the cooks and the beds.','chapter-53'],['prHospitality','p. 6, on receiving hospitality.','page=6'],['abraamLetter','2 Corinthians 8:8–15. Compare the direction in which the gift might travel.','55008008'+webText('I say this not by way of command')]],
    related:['fasting','labour','mercy'],themes:['Hospitality']
  },
  labour:{
    term:'Manual labour',aliases:['Manual labor','Prayer at work','Work with the hands'],
    context:'The monastic workshop and the household',
    definition:'Work done with the hands can be part of a rule of prayer. It matters in these stories who chooses the work and who lives on its proceeds.',
    text:[
      'What is the rent on a stone room in a cathedral? The anonymous writer who invites young and old to hear the Life of Euphrosyne of Polotsk leaves the question open. We know that she needed the bishop’s permission to live there, that she worked there copying books and that she gave away her pay.',
      'There is a cost in time. On Athos Silouan even asked to be free of the work. He thought he could pray better without it. In Christodoulou’s telling, it was when the monastery put him back in charge of the workshops that the men and their distant families began to come back with him into his prayer.',
      'Benedict’s abbot has a difficult duty. He is to find a craft within the strength of someone who is ill. What if an employer applied as much ingenuity to making a job possible as to measuring the speed at which it gets done?',
      'At home I might ask about a chore someone has been doing so long that the rest of us have ceased to notice it. If I take it on, will the planning and the reminding still fall to them?'
    ],
    readings:['euphrosyne','silouan','daily-labour','rila-hands'],
    sources:[['polotskOriginal','The meal promised the listeners, pp. 1–2 of the long Life.','page=9'],['siloMinsk','A second account of Silouan’s withdrawal and return to work.'],['rbD','Chapter 48, especially the last sentence.','chapter-48']],
    related:['mercy','hours','spiritual-reading'],themes:['Manual labour','Prayer at work']
  },
  simplicity:{
    term:'Simplicity',aliases:['Poverty of heart','Detachment','Possessions'],
    context:'The freedom to give and receive',
    definition:'Here simplicity means having one heart for God. Possessions can divide it. A vow of poverty is one very particular way of dealing with this difficulty.',
    text:[
      'Food and gold go up a mountain. Only the gold comes down again. King Peter of Bulgaria cannot reach John of Rila. What reaches him is a letter, and what a letter for a man whose very office requires the handling of money.',
      'In the monastery’s account John wants people in need to be able to get at the king. Compare the fourteenth-century patriarch Euthymius. It is centuries since the tenth-century hermit lived. What can be asked of a Christian ruler has become part of what a pilgrim learns from his Life.',
      'John can eat the food. Somebody else can be clothed with the gold. How easily I could turn the story into an invitation to admire the emptiness of my own room. Who has space to store the things I no longer keep? Who pays for what I shall soon need again?',
      'There are people at work and at home who need me to manage money well. Keeping something serviceable in repair, or making it easy for a person to claim the help to which they are entitled, might free me for the same Lord.'
    ],
    readings:['rila-gold','alexandra-stocking','francis-table'],
    sources:[['rilaAnthology','Euthymius, pp. 612–613, fruit, gold and letters.','page=612'],['rilaLeszka','The dates and interests of the different writers, especially p. 420.'],['prSimple','Paragraphs 2544–2547, on the poverty of heart required also of those who have goods.']],
    related:['mercy','hospitality','discernment'],themes:['Simplicity','Detachment','Possessions']
  },
  intercession:{
    term:'Intercession',aliases:['Prayer for others','Love of enemies','Prayer for the dead'],
    context:'The prayer of Christ and his people',
    definition:'To intercede is to ask God for someone else. Christians believe they can do this because Jesus, who gave himself for us, lives to plead for us.',
    text:[
      'If you are going to remember me, remember my parents. In the Russian Life collected by Nikodim, the old confessor Ioannikios tells his friends exactly how they can go on loving him. Even a reader a century later has the two names needed to do it. Nikita and Marfa.',
      'That is a large claim about time. The Orthodox account below asks how God could hear a prayer for somebody who has already died. If the whole of a life is present to God, so also is the prayer I shall offer for that person tomorrow.',
      'The Catholic Catechism puts two expressions side by side. Christ is the one intercessor. Through the Holy Spirit we share in that prayer, even for people who do us harm. Read how freely Gregory of Narek speaks of his critics. Nobody can exact such words of an injured person. Their safety and the pursuit of justice still matter.',
      'A name can be enough. If you want a name read aloud in church, ask about permission and the practice of the parish. A confidence about someone’s illness can travel a long way under cover of a request for prayer.'
    ],
    readings:['io-nikita','monica','ollur-booklet','narek-enemies','felicity-branches'],
    sources:[['prIntercede','The opening on Christ’s priesthood and the last two paragraphs on time.'],['prPrayers','Paragraphs 2634–2636. Notice what the Spirit does.'],['gregoryFrancis','How the Armenian prayer is heard at a centenary. Compare what Francis says of remembering.',webText('May this sorrowful anniversary become')]],
    related:['remembrance','hours','troparion'],themes:['Intercession','Love of enemies']
  },
  gratitude:{
    term:'Gratitude',aliases:['Thanksgiving','Eucharistia'],
    context:'In worship and in adversity',
    definition:'Thanksgiving is the answer to a gift. The Greek word for it gives the Eucharist its name. In it the Church gives thanks to the Father through Christ.',
    text:[
      'At the beginning of his hearing in Carthage, Speratus claims that Christians have given thanks under ill-treatment. Wait until the governor has pronounced sentence. The anonymous account lets us hear them do it. Listen for the new name on their lips. It is clear now whom they are thanking.',
      'How could anyone be thankful for this? The Orthodox chapter on gratitude presses the hardest form of the question. It speaks of giving thanks for everything, out of an immense trust in the providence of God. The Catholic account takes us into the Eucharist. Even need can be brought to that table as an offering.',
      'I would tread very carefully between the thanksgiving of a condemned person and any judgement of mine about their sufferings. See how Elizabeth of Hungary specifies the mercy she has received on the day she meets her husband’s bones. Nobody else in the procession could have supplied that prayer.',
      'At a meal, try following the bread back as far as a particular pair of hands. Could the thanks given to God reach that person too?'
    ],
    readings:['speratus','elizabeth-bones','canticle'],
    sources:[['scilComment','On the literary shape of the Carthage hearing.'],['prThanks','From the Psalms through the discussion of Romans 8:28.'],['prThankC','Paragraphs 2637–2638. What can be offered?'],['prAnaphora','Read from the invitation to lift up our hearts to the first words of the hymn of the angels.']],
    related:['hours','eucharist','mercy'],themes:['Gratitude']
  },
  dying:{
    term:'Care for the dying',aliases:['Anointing of the Sick','Unction','Viaticum','Last rites','Care of the sick'],
    context:'At a bedside',
    definition:'To accompany a person through the end of life, tending the body, honouring their wishes and making it possible for them to receive the prayers and sacraments of their Church.',
    text:[
      'Look for the bit of orange or pomegranate in the old Life of Camillus. The man who thinks about the taste left in a mouth by medicine is concerned about the very same mouth receiving communion.',
      'What could a priest delegate to a brother? Near his own death Camillus wrote to the houses of his order about the danger of separating spiritual care from the service of the body. A man with a wound that still needed dressing had reason to dread that separation.',
      'In Orthodox practice Holy Unction is prayer with oil for healing and forgiveness. There are other prayers for the very end. Catholic teaching too allows anointing well before the last hour. Viaticum, food for the journey, is the Eucharist given as someone approaches death. Ask the person whom they want called while there is time to arrange a visit.',
      'This is a place to take advice from the people providing professional care. No one owes us a last conversation, an edifying death or a refusal of relief. We might take a turn answering the telephone, if the family would like that, and let the person sitting by the bed stay there.'
    ],
    readings:['camillus-bed','camillus-charge','io-nikita','mac-hands'],
    sources:[['ioAnoint','On the gathering of the faithful, the hope of healing and the separate prayers at death.'],['prDying','Paragraphs 1528–1532. When is the sacrament given?'],['catechism','Questions 315–320. The distinction between anointing and Viaticum.',webText('Who can receive the sacrament of the anointing of the sick')]],
    related:['remembrance','intercession','eucharist'],themes:['Care for the dying','Care of the sick']
  },
  remembrance:{
    term:'Remembrance of death',aliases:['Memento mori','Mortality','Memory of death'],
    context:'The monastic rule and the end of a life',
    definition:'To remember that my life has an end is to ask what I want to be doing with it before God, while there is time.',
    text:[
      'Benedict puts the remembrance of death between two other tools of the monastery. One is the desire for eternal life. The other concerns the actions of this day. Try taking either of those away and hearing the instruction again.',
      'On Mount Athos the old Serbian ruler, now a monk called Simeon, asks his son to dress him for burial. Sava tells his brothers what it was like to see a man whole countries had feared lying on the floor with his head on a stone. Then the picture begins to move. People come to bow to him. He wants pardon and a blessing from every one of them.',
      'There is room in the Orthodox account of death both for a long preparation and for tears. Christ wept. Christians hope for the defeat of an enemy in the resurrection. The stone under Simeon’s head belongs to his story. It is the movement towards the others I would like to remember.',
      'Perhaps a debt can be settled today or a word of thanks sent while someone is still here to read it. If thoughts of death are frightening or persistent, leave this reading aside. Seek the company and the professional and pastoral help you need.'
    ],
    readings:['simeon-serbia','simeon-hands','canticle','teacher'],
    sources:[['rbD','Chapter 4, tools 44–49. Notice the change of verb at 46.','chapter-4'],['prDeath','The first Psalm, the last enemy and the closing paragraph about weeping.']],
    related:['dying','repentance','intercession'],themes:['Remembrance of death','Death','Grief']
  }
}
