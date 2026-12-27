import {s,oca,webText,type Batch} from './batch.ts'
import type {GuidePart} from './model.ts'

const boundaries:[number,number,number,string,string,string][]=[
  [1,70,6,'The one who records','A dangerous secret','Mark the two ways of doing wrong with a secret. When Zosimas appears, what kind of authority does the author claim for him?'],
  [3,72,6,'An elder leaves home','Someone who can still teach him','Mark the question the accomplished monk asks himself. Why might the first answer be a change of address?'],
  [6,74,5,'An elder leaves home','Nobody reports back','Watch the order of leave-taking before Lent. What is protected by the agreement about how to return? Remember it when Zosimas has a story to tell.'],
  [10,76,6,'The meeting','A request for a cloak','Look at the words used for the thing in the distance. At what point does she get to tell him what she needs?'],
  [14,78,6,'The meeting','Each asks the other','Notice the order in which priesthood, the affairs of the world and prayer come into the conversation. Even a marvel leaves room for suspicion.'],
  [17,80,6,'The woman’s account','Passage to Jerusalem','This part includes explicit sexual material. Keep hold of the difference between what she expects Zosimas to think of her and what the framing story has already let us see.'],
  [22,82,8,'The woman’s account','Where the crowd can go','What changes between successive efforts to enter? Follow her promise from the image of the Mother of God all the way to the far side of the river.'],
  [27,85,6,'The woman’s account','Time inside a decision','Mark the two different spans of time she gives Zosimas. How can the memory of an image contend with the memory of a song?'],
  [30,86,6,'The woman’s account','A reader without a book','What astonishes Zosimas about her use of Scripture? Look for the exchange of authority as she begins to give instructions.'],
  [33,88,6,'The Jordan','No boat in sight','Follow the monk’s anxiety through the waiting. To what is the woman directing his reverence even as he watches her walk on water?'],
  [36,90,6,'The Jordan','A small return gift','Follow the basket, the few lentils, the next journey and the writing beside her head. What, after all this intimacy, has he still had to learn?'],
  [39,91,6,'What is handed on','Another creature helps','Stay through the final prayer on p. 93. Trace the passage from burial to communal remembrance and finally to the act of writing. How is the narrator hoping to benefit from your reading?']
]
const maryGuide:GuidePart[]=boundaries.map(([start,page,minutes,movement,title,pause],i)=>{
  const end=(boundaries[i+1]?.[0]??42)-1
  return {movement,title,pause,reading:{source:'kouli',minutes,span:'§§'+start+'–'+end+' · from p. '+page,anchor:'page='+(page+28),
    cue:'Kouli translation in Holy Women of Byzantium. Find printed p. '+page+' (PDF '+(page+28)+'). Start at '+start+'. '+(end===41?'Read to the final Amen on p. 93.':'Stop just before §'+(end+1)+'.')+(start===17?' Explicit sexual content. Continue with the crowd outside the church in the next sitting if you prefer.':start===27?' A frank description of sexual desire and extreme bodily penance. Leave the bodily practices in the story.':'')}}
})

export default {
  sources:{
    talbot:s('Holy Women of Byzantium · Ten Saints’ Lives in English Translation','Edited by Alice-Mary Talbot','Dumbarton Oaks, 1996. Byzantine Saints’ Lives in Translation 1. Paperback ISBN 9780884022480. The publisher links the digitised book under Internet Archive.','https://www.doaks.org/resources/publications/books/holy-women-of-byzantium'),
    talbotFile:s('Holy Women of Byzantium · Ten Saints’ Lives in English Translation','Edited by Alice-Mary Talbot','Dumbarton Oaks, 1996. Complete PDF via the publisher’s Internet Archive link. For an Arabic page number add 28 in the PDF.','https://archive.org/download/talbot-holy-women-of-byzantium/Talbot_Holy%20Women%20of%20Byzantium.pdf'),
    talbotReview:s('Holy Women of Byzantium · review','Kathryn M. Ringrose','The Medieval Review 97.09.05. For a discussion of the collection’s treatment of gender. For the bindings follow the publisher’s ISBNs.','https://scholarworks.iu.edu/journals/index.php/tmr/article/view/14532'),
    kouli:s('Life of St. Mary of Egypt','Attributed to Sophronios of Jerusalem','Tr. Maria Kouli in Holy Women of Byzantium, ed. Alice-Mary Talbot, Dumbarton Oaks, 1996. Introduction pp. 65–69, Life pp. 70–93, §§1–41. Free PDF of the volume.','https://archive.org/download/talbot-holy-women-of-byzantium/Talbot_Holy%20Women%20of%20Byzantium.pdf'),
    maryO:s('Venerable Mary of Egypt',oca,'Lives of the Saints, 1 April. Extended devotional narrative, attributed here to Sophronius.','https://www.oca.org/saints/lives/2026/04/01/100963-venerable-mary-of-egypt'),
    theodO:s('Venerable Theodora of Alexandria',oca,'Lives of the Saints, 11 September.','https://www.oca.org/saints/lives/2026/09/11/102570-venerable-theodora-of-alexandria'),
    theodHymn:s('Theodora of Alexandria · Troparia and Kontakion',oca,'Hymns for 11 September.','https://www.oca.org/saints/troparia/2026/09/11/102570-venerable-theodora-of-alexandria'),
    theodLit:s('Old Georgian Translated Hagiography · Premetaphrastic and Metaphrastic Versions of the Life of Theodora of Alexandria','Sophio Guliashvili and Tinatin Jikurashvili','University of Georgia, Tbilisi. Conference abstract on the survival of multiple versions in Georgian and Greek.','https://acgs.ug.edu.ge/en/speaker/200'),
    gold:s('The Golden Legend or Lives of the Saints','Jacobus de Voragine','English by William Caxton, modernised by F. S. Ellis. Temple Classics, 1900. Seven volumes. Fordham University, Medieval Sourcebook.','https://sourcebooks.fordham.edu/basis/goldenlegend/index.asp'),
    gold4:s('The Golden Legend · volume IV','Jacobus de Voragine','Caxton, ed. F. S. Ellis, Temple Classics. Fordham University, Medieval Sourcebook. The Life of S. Theodora begins on p. 24 of the printed volume.','https://sourcebooks.fordham.edu/basis/goldenlegend/GoldenLegend-Volume4.asp')
  },
  books:{
    'mary-of-egypt':{title:'Life of St. Mary of Egypt',by:'Attributed to Sophronios of Jerusalem',genre:'Life',art:'maryKyiv',scope:'Complete narrative · 41 sections · 12 sittings',
      note:'The Life starts with someone else entirely. Resist turning straight to the woman in the desert. The monk who goes looking for a teacher will have to hear a story she thinks might make him recoil. The account contains sexual detail, extreme asceticism and wonders. Read the ending before returning to the translator’s discussion of its history.',
      editions:[['kouli','Choose Kouli for the complete narrative and the guide. Open the PDF at p. 70. Her introduction begins five pages earlier.','page=98'],['maryO','For a single continuous web page the OCA retelling is convenient. Its opening omits the writer’s argument about keeping secrets. Use the PDF for section numbers.']]},
    'holy-women':{title:'Holy Women of Byzantium',by:'Edited by Alice-Mary Talbot',genre:'Life',art:'maryKyiv',scope:'Ten translated Lives with individual introductions · read in pairs',
      note:'Begin with two women on opposite sides of the sea. Read Mary of Egypt and Theoktiste of Lesbos together. Each has to ask someone to bring her Communion. Watch the different things a monk and a hunter do with an encounter in the wilderness. Then try one of the married women at the back of the book.',
      borrow:'For women’s lives beyond the Latin West, this would be my first library loan. Keep the notes open. When two stories sound alike they will help you discover whether one writer has read the other.',
      editions:[['talbotFile','Free PDF. Use the contents, then add 28 to a printed page number. Each Life has its own translator.','page=5'],['talbot','Use the Dumbarton Oaks record to identify a print copy and find the archive reader.']]},
    'golden-legend':{title:'The Golden Legend or Lives of the Saints',by:'Jacobus de Voragine',genre:'Life',art:'theodora',scope:'Medieval compilation · read a single chapter at a time',
      note:'For the afterlife of a story in Western preaching and devotion. Caxton’s English still takes a little tuning of the ear. Start with Theodora in IV. Put a mark beside the places where the narrator switches pronouns. It can take a moment to work out who in the room knows what.',
      editions:[['gold4','The complete chapter on Theodora. Read to the prayer before Swithin.','Theodora'],['gold','Index to the seven volumes. The volume files contain chapters even where the individual chapter titles are plain text.']]}
  },
  guides:{'mary-of-egypt':maryGuide},
  art:{
    maryKyiv:{file:'maryKyiv.jpg',size:[344,700],title:'The Life of Mary of Egypt',maker:'Illuminators of the Kyiv Psalter',date:'1397',collection:'Kyiv Psalter · detail supplied by Hrom.nv via Wikimedia Commons, JPEG copy',licence:'CC BY-SA 4.0',licenceUrl:'https://creativecommons.org/licenses/by-sa/4.0/',url:'https://commons.wikimedia.org/wiki/File:%D0%96%D0%B8%D1%82%D1%96%D1%94_%D0%9C%D0%B0%D1%80%D1%96%D1%97_%D0%84%D0%B3%D0%B8%D0%BF%D0%B5%D1%82%D1%81%D1%8C%D0%BA%D0%BE%D1%97_%D1%83_%D0%9A%D0%B8%D1%97%D0%B2%D1%81%D1%8C%D0%BA%D0%BE%D0%BC%D1%83_%D0%9F%D1%81%D0%B0%D0%BB%D1%82%D0%B8%D1%80%D1%96_1397_%D1%80._-_The_Life_of_Mary_of_Egypt_in_the_Kyiv_Psalter%2C_1397.jpg',checked:'2026-12-26',alt:'Two small encounters in the margin of a page in Cyrillic script. Below, a woman bends to receive Communion.'},
    theodora:{file:'theodAr.jpg',size:[939,625],title:'Theodora of Alexandria',maker:'Byzantine, attributed to Menas',date:'late tenth century',collection:'Menologion of Basil II, Vatican Library, Vat. gr. 1613, p. 29 · via Wikimedia Commons',licence:'Public domain',url:'https://commons.wikimedia.org/wiki/File:Theodora_of_Alexandria_%28Menologion_of_Basil_II%29.jpg',checked:'2026-12-26',alt:'Theodora stands alone with her palms turned upwards in front of a blue wall and red hangings.'}
  },
  people:[
    {id:'mary-of-egypt',name:'Mary of Egypt',aliases:['Maria Aegyptiaca','Maria of Egypt','Mary the Egyptian','Μαρία η Αιγυπτία'],dates:'late antiquity · exact dates unknown',century:6,region:'Levant',place:'Alexandria, Jerusalem and the Jordan',setting:'Early',states:['Hermit','Penitent'],themes:['Desire','Freedom','Repentance','Intercession','Theotokos','Eucharist','Death','Discernment'],art:'maryKyiv',extended:true,
      recognition:[['Catholic','mci','Byzantine Ruthenian calendar · 1 April. Its approximate date of 530 is traditional.'],['Eastern Orthodox','maryO','OCA · 1 April']],
      title:'When a song came back',scene:'In a dry riverbed a monk asks an old woman how she managed to eat in the wilderness. He has another question. What was it like to have changed her life so completely? This one she is afraid to answer.',
      question:'Could a decision made in an instant be quite real and still take seventeen years to reach the imagination?',
      reading:{source:'kouli',span:'§§27–29 · pp. 85–86',anchor:'page=113',minutes:6,cue:'Open PDF page 113 and find 27, the question about years. Read through the account of the light and the help she received. Stop before the next question at 30. The account includes sexual desire and severe bodily penance. Attend to whom she remembers. Leave her bodily practices in the story.'},
      sections:[
        ['Before the river','In the Life, Mary leaves home at twelve, goes to Alexandria and later finds passage with pilgrims to Jerusalem. She describes her appetite for sex with an openness that she thinks will make her listener turn away. The title in this edition can make it sound as though we know her trade. In §18 she goes out of her way to say how often she refused payment. She names begging and spinning coarse flax as ways of staying alive.',
        'At the feast of the Cross, other people pass freely through a doorway which repeatedly defeats her. Her understanding of the obstruction changes. Seeing an image of the Mother of God she asks to be allowed in, and makes a promise. She enters, venerates the Cross and sets out for the Jordan. She will carry the memory of that image much further than she can carry bread.'],
        ['Two kinds of memory','Bread brings back the fish of Egypt. A song no longer needs a singer to be present. The capacity that makes her vulnerable to a vanished world is also available for prayer. Mary stands again in imagination before the woman to whom she made her promise. She understands herself to have a real helper there.',
        'The author gives the struggle in the desert the same number of years as the life in Alexandria. It is a literary shape worth noticing before we treat the numbers as a chronology. Her claim is more unsettling than a tidy timetable of improvement. Old desires can return with force where grace is already at work. She recalls a light and a deep quiet. The bodily blows and long privations belong to this severe narrative. They are unsafe models of how to meet an unwanted thought.'],
        ['A person with a name','In time the woman who has seemed to need almost nothing asks the priest for what he alone in this story can bring, the body and blood of Christ. The monk is so taken with the sight of her crossing the water that she has to remind him what he is carrying. For all her solitude, her hunger for Communion gives someone else an indispensable place in her life.',
        'He goes home and realises he has never asked her name. Read until he can finally put it into a prayer. Then go back to §3 and listen to the question of the man who wondered whether anyone could still teach him.'],
        ['Who remembered?','The author claims a chain of oral telling, ending in a community which held a service for her. The OCA follows the traditional attribution to Sophronios. Kouli shows why that attribution remains disputed, traces shorter related stories and judges even the existence of this individual impossible to establish securely. Our sixth-century grouping follows the calendar tradition. The much fuller Life probably belongs to the seventh. It is an extraordinarily precise witness to how Christians imagined repentance.']
      ],
      response:'Sit with the question Mary hesitates to answer. If someone has made a difficult change, how much of their history do you really need them to tell you?',
      evidence:[['kouli','Introduction pp. 65–69. The authorship, the earlier stories and the problem of dates.','page=93'],['kouli','Her account, §§17–26. Read the details of her work before the journey.','page=108'],['kouli','The memory of songs, §§27–29 and note 55.','page=113'],['kouli','The river, Communion, the name and the account of transmission, §§33–41.','page=116'],['maryO','The Church’s narrative. For the same exchange find the question about a complete change.',webText('from such a complete change')]],
      books:['mary-of-egypt','holy-women'],deeper:['mary-of-egypt','Read all forty-one sections. Keep two bookmarks, one for what Mary asks of Zosimas and another for what he had imagined he was going to find.'],next:['moses','An elder has to tell Moses what to do when even heroic effort leaves his desires in disarray.']},
    {id:'theodora',name:'Theodora of Alexandria',aliases:['Theodore of Alexandria','Theodora the penitent','Theodora and the foster child','Theodora of Egypt','Θεοδώρα ἡ ἐν Ἀλεξανδρείᾳ'],dates:'fifth century in the tradition',century:5,region:'Egypt',place:'Alexandria and the monasteries to the west of the city',setting:'Early',states:['Married','Monastic','Carer','Penitent','Foster parent'],themes:['Repentance','Injustice','Parenthood','Mercy','Care at home','Prayer'],art:'theodora',extended:true,
      discovery:'The Life of a penitent contains a small history of foster care. We can follow the story from scraps of papyrus to a printed English book, with quite different accounts of the final parting.',
      recognition:[['Catholic','mci','Byzantine Ruthenian calendar · 11 September'],['Eastern Orthodox','theodO','OCA · 11 September']],
      title:'Milk from the shepherds',scene:'The monks have been told that a brother is the father of a child. They hand over the infant and put the supposed father outside. The child has to be fed. Some shepherds living nearby can help.',
      question:'How does the person wrongly accused come to have a real obligation to this child?',
      reading:{source:'theodO',span:'From the errand to Alexandria through the ending',minutes:5,anchor:webText('Once, the saint was sent to Alexandria'),cue:'Begin with the errand to buy provisions. Read to the child’s election as superior. The igumen is the head of a monastery.',
        lead:'In this account from the Orthodox Church in America, a married woman has left her husband after an act of adultery. She lives as a monk under the name Theodore. The story includes a false accusation and the exposure of her body after death. You can go straight to [the shepherds in the earlier Greek Life](#/read/theodora-wool).'},
      sections:[
        ['The first thing the baby does',
          'He changes the mind of a man. The superior has heard an accusation, asked his monk for an answer and believed the answer. Then he sees the child. What fresh evidence has he been given of who the father is?',
          'We are allowed to know what happened in the guest house. The superior has no such privilege. That makes it possible both to feel the force of his mistake and to be sure that it is a mistake. No such knowledge comes to us in life. What we owe someone reporting sexual harm includes safety, a hearing and a proper investigation.',
          'Theodora speaks in her own defence. Once outside, she can see in her undeserved suffering an opportunity to repent of something else. To borrow her account of herself and use it to tell another person to bear an injustice in silence would put us in the company of her accusers.'],
        ['What the abba asked',
          'Try [the first interview](#/read/alexandrian-2) in the long Greek account. The elder, or abba, has a list of reasons why a person might want to disappear. A debt. A killing. Children. Is there anyone you are hiding from? She gives one answer to the lot. She has come to repent.',
          'Here is what she leaves out. The rich man who wanted her had the means to buy the help of the neighbourhood. In [the very first scene](#/read/alexandrian-1) she is asking herself how to make him leave her alone. She can call what happened her sin without relieving him of responsibility for what he did.',
          'Her husband is still looking for her. In the clothes of a man, leading camels, she comes so close to him on the road that they [exchange greetings](#/read/theodora-road). The angel who arranges the meeting appears to think that the husband has received exactly what he prayed for. It is a hard scene to read. Has anyone yet looked at the cost of her conversion to the man against whom she sinned?',
          'And now there really is a child. Theodora asks the shepherds for something besides milk. [There is wool](#/read/theodora-wool). In Greek the word for making the child comfortable recalls the instructions about resting the camels in the stable. She knows how to take care of a creature entrusted to her on a journey. The journey may take years.'],
        ['What the animal could eat',
          'The hymn in the eighth tone says that in Theodora the image of God was preserved. The body passes away, the singer goes on, so care for the immortal soul. How would someone who took that counsel to heart treat a body that was perishing in front of her?',
          'In a violent [wonder story about a porter](#/read/alexandrian-6), Theodora seizes a wild beast by the throat. It is eating the image of God. The words come while the man lies torn. As the writer sees it, she can restore him with oil and the name of Christ. She does not have to restore him to find the image. Even his flesh in the mouth of an animal belongs to someone who bears the likeness of God.',
          'There is a very precise point of contact with the story of the child. The porter is put down in the middle of a monastery. A few pages later [an infant is put down](#/read/alexandrian-7) in the middle of a monastery. Here too the image lies, quite helpless. This time the community has it carried out.'],
        ['A promise made in earshot',
          'In the account you read first, the child joins Theodora in prayer as she dies. In [the earlier farewell](#/read/theodora-farewell) we hear his voice only once she is dead. He cries. Theodora has kissed him and forbidden him to say that he is an orphan.',
          'On his last evening with his disciples Christ promises that he will not leave them orphans. He is going to the Father. He will come to them. Here a woman who knows she cannot come back puts the child into the hands of God and names for him the people he is to count as fathers. The very men who once put him out are close enough to hear every word through the door.',
          'It would be terrible to make a bereaved child responsible for believing such a thing. Try hearing the promise as addressed to the listeners. If God really means to be a father to this boy, what might he require of a man who will hear the child wake in the night?',
          'A later writer imagines [a question about his birth](#/read/theodora-birth). The mother speaks to him as a father to a son. Much of her counsel is very severe. Spare a child the demands about sleep and submission. Keep the small concession she makes to his desire for honour. He can begin to satisfy it today by paying honour to somebody else.'],
        ['Who opens the door?',
          'The boy does. No one thinks to ask him anything. The abba has had a vision. In the Life he describes Theodora clothed in glory. Then he directs another man to uncover her. In the modern account the superior himself exposes her body to clear her name. The monks of the other house ask her forgiveness. It is worth asking what it would have taken to clear her name while she could still answer them.',
          'Meanwhile, [a man is running down a road](#/read/alexandrian-13). He is going to see his wife. This time her husband knows her. He will sleep in the same cell and eventually [share her grave](#/read/theodora-grave). The story that separated them for the sake of her salvation can hardly bear to leave them apart.',
          'There is a beautiful sound at the close of [Caxton’s English version](#/read/theodora-caxton). The brothers speak with one voice when they elect the boy to govern them. In the earlier Greek the teller gives him a name. The next time a stranger comes to the door of this monastery and the porter goes to consult his superior, the man he goes to will be called Abba Theodore.'],
        ['How old is the story?',
          'Old enough for part of the adventure at the lake to survive on Egyptian papyrus dated to the seventh century. That tells us something about readers. It cannot settle when Theodora lived. Both the anonymous Greek Life and [the short notice above her portrait](#/read/theodora-notice) place her under the emperor Zeno. Even the long account gives her both ten years and seven outside the monastery.',
          'In 1750 the Bollandists, scholars who collect and examine the lives of saints, printed a decidedly sceptical discussion of the two Greek narratives. Their writer thought the sayings of a desert mother called Theodora might be hers. The identification remains uncertain. A similar story was told of Mary, the monk Marinos. [Theodora of Arta](#/lives/theodora-arta) is another woman altogether.',
          'The story travelled as far as the Georgian monks of Athos. If you follow it into the scholarship there is a small surprise. An article describing a Georgian witness of 1081 dates the earliest Greek copy of the rewriting to the fourteenth century. The catalogue at Heidelberg describes an eleventh-century copy. You can see its [opening words](#/read/theodora-city) for yourself.']
      ],
      response:'Read the passage again from the standpoint of the shepherds. How much of the dispute would they have had to settle before bringing the milk?',
      evidence:[
        ['theodO','The denial, the shepherds and the final prayer.',webText('Once, the saint was sent to Alexandria')],
        ['prSafetyO','Orthodox Church in America on abuse in the family and society.'],
        ['taGh','The questions at the door and the day’s work · §§3–4, pp. 416–418.','page=434'],
        ['taInterpretation','Julie Van Pelt on what goes unheard on the road · pp. 97–98.','page=115'],
        ['taGh','The camels and the baby · §§10–12, pp. 427–429.','page=445'],
        ['theodHymn','Two troparia, short hymns for the feast. Look for Tone 8.'],
        ['taImage','Genesis 1.26–27 · the image of God.','01001026'],
        ['taGh','The porter · §8, p. 425. Compare the end of §11.','page=443'],
        ['taGh','The farewell, the vision and the child at the door · §§18–20, pp. 435–437.','page=453'],
        ['avStJohn','John 14.15–21 · the promise of the Spirit.','51014015'],
        ['ta115A','Later Life · §17, col. 685. Compare the ending in §21.','page=376'],
        ['taGh','The son’s name · §21, p. 438.','page=456'],
        ['gold4','The last paragraph of the chapter, starting at the end of the seven years.','Theodora'],
        ['taPapy','The Louvre · AF 13525. See also AF 13526.'],
        ['taActs','Acta Sanctorum, September III · nos. 5–13, in Latin.',webText('DE S. THEODORA ALEXANDRINA')],
        ['talbotFile','Nicholas Constas on a related plot, introduction to Mary/Marinos, p. 3.','page=31'],
        ['theodLit','The Tbilisi abstract on the two forms of the Life in Georgian.'],
        ['taGe','The authors’ account with Nana Mrevlishvili · see the manuscript list on p. 36.','page=2'],
        ['taMs','Compare item 11 in part II · Pal. gr. 1, leaves 87r–101r.','PPN_Inhalt_11_Fasz_2-181876802X'],
        ['taAlb','On the portrait · attribution to Menas, by note 20.'],
        ['talbotReview','Kathryn Ringrose places the stories in the context of Byzantine expectations of women.'],
        ['taGh','The rich man and the neighbours · §1, p. 414.','page=432']
      ],
      books:['alexandrian','disguise','golden-legend','holy-women'],deeper:['alexandrian','Begin with the meeting on the road. Then take the Life from the start. Keep a place for the things that happen to the husband while the storyteller is attending to his wife.','theodora-road'],next:['felicity','Another woman must take over the care of a child in Carthage. The narrator has almost nothing to say about her.']}
  ]
} satisfies Batch
