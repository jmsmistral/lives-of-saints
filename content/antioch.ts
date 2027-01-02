import {s,webText,type Batch} from './batch.ts'
import {chapter,day} from './gregory-texts.ts'
import type {Citation,GuidePart,Reading} from './model.ts'

const work='meletius-antioch'
const by='John Chrysostom'
const title='On St Meletius of Antioch'
const sources={
  yaSaint:s('Εἰς τὸν ἐν ἁγίοις Πατέρα ἡμῶν Μελέτιον · In praise of Meletius',by,'Patrologia Graeca 50, J. P. Migne, Paris, 1862. Cols. 515–520. Greek on PDF pages 111, 112 and 115. The Latin repeats the numbers. PDF, about 70 MB.','https://archive.org/download/PatrologiaGraeca/Patrologia%20Graeca%20Vol.%2050.pdf','Free','Greek and Latin',day),
  yaCult:s('The Cult of the Saints · St. John Chrysostom',by,'Tr. Wendy Mayer with Bronwen Neil. St Vladimir’s Seminary Press, Popular Patristics 31, 2006. 280 pp. ISBN 9780881413021. The sermon on Meletius occupies pp. 39–48.','https://svspress.com/the-cult-of-the-saints-st-john-chrysostom/','Purchase','English',day),
  yaRecord:s('On St. Melitius of Antioch','Fourth Century Christianity','Wisconsin Lutheran College. Filed under Melitius. CPG 4345, including alternative page numbers and a note on the date.','https://www.fourthcentury.com/on-st-meletius-of-antioch/','Free','English',day),
  yaMatia:s('De sancto Meletio Antiocheno',by,'Δρόμοι της Πίστης, Ψηφιακή Πατρολογία. Cultural Heritage Management Lab, Department of Cultural Technology and Communication, University of the Aegean, © 2006. PDF at Matia. Compare with the printed Greek, especially the column breaks.','https://www.matia.gr/pisth/pdf/pg_migne/John_Chrysostom_PG_47-64/De_sancto_Meletio_Antiocheno.pdf','Free','Greek',day),
  yaPorter:s('A Church and Its Charms · Space, Affect, and Affiliation in Late Fourth-Century Antioch','Sarah F. Porter','Studies in Late Antiquity 5.4, 2021, pp. 639–677. DOI 10.1525/sla.2021.5.4.639. From the abstract. The journal may ask for verification or library access.','https://doi.org/10.1525/sla.2021.5.4.639','Uncertain','English',day),
  yaTheodoret:s('Ecclesiastical History · Book II','Theodoret of Cyrus','Tr. Blomfield Jackson, Nicene and Post-Nicene Fathers, second series, III, 1892. Revised by Kevin Knight for New Advent. Chapter 27 here.','https://www.newadvent.org/fathers/27022.htm','Free','English',day),
  yaSeeing:chapter('1 Peter 1','1peter/1')
}

export const meletiusLicence=sources.yaMatia.url+'#page=1'
const stone:Citation=['yaSaint','In the carriage · ii, col. 517','page=112']
const hearing:Citation=['yaRecord','The English edition and Kelly’s date']
const election:Citation=['yaTheodoret','Two sets of hopes for one new bishop · II.27',webText('The Arian faction imagined that Meletius')]
const exile:Citation=['nvExile','John’s silences · Jennifer Barry, pp. 80–82','page=103']
const burial:Citation=['nvSoz7','The journey and the burial · VII.10',webText('deposited near the tomb of Babylas')]
const rival:Citation=['nvSoz7','Flavian and Paulinus · VII.11',webText('in direct violation of the oath')]
const bishop:Citation=['nvAnti','John’s baptism as remembered on 12 February']
const charm:Citation=['yaPorter','The double sense of the opening · see the abstract']
const sea:Citation=['ymDeath','A ship goes down · p. 514','page=534']
const leaves:Citation=['yaSaint','Those who can only see him in the distance · cols. 517–518','page=112']
const pictures:Citation=['yaSaint','Naming the children and drawing his likeness · cols. 515–516','page=111']
const n1='A name in the house'
const n2='How to be in two places'
const n3='Where he died'
const n4='Where he is now'
function part(a:number,b:number,section:string,col:string,page:number,minutes:number,lead:string,cue:string,...references:Citation[]):Reading{
  return {work,source:'yaSaint',anchor:'page='+page,local:[work,a-1,b-1],lead,cue,minutes,references,
    span:'Sections '+a+'–'+b+' · '+section+' · '+(col.includes('–')?'cols. ':'col. ')+col}
}
const guide:GuidePart[]=[
  {movement:n1,title:'A crowd round a coffin',
    reading:part(1,3,'i','515',111,3,
      'Antioch. Several years ago the body of Meletius came home from Constantinople. John is preaching to the people who have come to keep his feast. These people once watched a bishop carried off into exile. We shall have to ask who else lived in their city.',
      'From the first look round the room to a crown thick with pearls. Count the times you hear the name before John says why he keeps saying it. Our numbers divide the three parts of the Greek.',
      bishop,burial,hearing),
    pause:'How far could you get in describing the person in the coffin by looking at the people round it? Who would have to be there for the description to be faithful?'},
  {movement:n1,title:'Whom are you calling?',
    reading:part(4,6,'i','515–516',111,3,
      'A name goes home with the parents of a child. The next time it is heard in that house, who will be expected to answer? John gives a very exact account of a practice of recollection.',
      'Begin with people in love and listen for the women choosing names. Go on through the list of places where a face could be seen. Keep the last word about absence for the next sitting.',
      pictures,charm),
    pause:'A mother may have to call that name a dozen times before breakfast. Is it her intention when she first gives the name, or the sheer necessity of repeating it, that makes this a school of prayer?'},
  {movement:n2,title:'The governor’s head',
    reading:part(7,9,'i–ii','516–517',111,4,
      'The language of surgery is brutal. The bishop John praises is said to have cut people off for the health of the Church. See what happens when his supporters get a chance to do actual injury to the man taking him away.',
      'Read from the expulsion to the lesson for the disciples of Meletius at the beginning of ii. Notice precisely what God is said to allow, what the crowd wants and who needs protection.',
      election,exile,stone,['philMatthew','Pray for whom? Matthew 5.44–45','48005044']),
    pause:'Which would have been harder in the carriage, to persuade these people that the official was a neighbour or to get them to stop throwing stones? How much has Meletius time to do?'},
  {movement:n2,title:'The city he took with him',
    reading:part(10,12,'ii','517',112,3,
      'In Armenia the bishop’s mind is still at home in Antioch. Try drawing the other journey John describes. There is a great deal riding on the fact that they can make it daily.',
      'From the shudder at the two kinds of love through the return from the first exile. Watch what happens to the boat. Then follow the two journeys as far as you can.',
      sea,['nvCrown','Separated in what sense? 1 Thessalonians 2.17–18','60002017'],['avPhil','Where Paul carries a community · Philippians 1.7–8','58001007']),
    pause:'What kept the boat afloat? Compare [the shipwreck at the funeral](#/read/for-meletius-2). John speaks here of memory at work and of the grace of the Spirit. Where would you draw a line between them?'},
  {movement:n2,title:'Too far back in the crowd',
    reading:part(13,14,'ii','517–518',112,2,
      'Imagine receiving a blessing. Now take away the sound of the bishop’s voice and the possibility of touching his hand. Where in this crowd does John think the boundary of the blessing falls?',
      'Begin with the delight of seeing him. Read through the comparison with the shadow. Separate what John says about healing from what he says about the people by the road.',
      leaves,['bgObey','Who comes near? Acts 5.15–16','52005015']),
    pause:'[At the funeral](#/read/for-meletius-3) Gregory recalls how the hand moved as the bishop blessed. Here you might just make out the shape of his head. Would it make a difference if he never saw you at all?'},
  {movement:n3,title:'Summoned on other business',
    reading:part(15,17,'iii','518',112,3,
      'John has an explanation for the size and location of a Church council. It requires his audience to remember why an earlier ruler called his officials together and what the officials ended up seeing.',
      'From the imperial summons to the moment when God calls Meletius. Listen to the change of tense. Which of these calls could a historian have found on paper?',
      ['nvFire','Who came, and why · Daniel 3.2–6 and 91–94','34003002'],['sy1Peter','A pattern for the flock · 1 Peter 5.1–4','68005001'],bishop),
    pause:'[A bishop who was there](#/read/gregory-poems-27) dwells on a look. How much of John’s argument about providence would the witness be able to confirm?'},
  {movement:n3,title:'The last breath they did not see',
    reading:part(18,21,'iii','518–520',112,4,
      'We have just heard how much good a sight of this one face could do. Now John wants to give thanks that his neighbours never saw it at the last. A new bishop appears inside his argument.',
      'From concern for Antioch to the memory that grew stronger. Notice what he asks a woman whose husband or child has died to believe about her own powers of remembering.',
      burial,rival,['ymDeath','Before the body leaves Constantinople · p. 517','page=537']),
    pause:'The woman’s grief gives him a measure for the grief of a whole city. Would you put what he says here to a bereaved friend? Look back for a sentence you might prefer.'},
  {movement:n4,title:'Bees at a honeycomb',
    reading:part(22,24,'iii','520',115,3,
      'Some of the congregation never saw the man whose body is here. John can hardly decide whose good fortune is greater. A new voice is about to join their prayer.',
      'Begin at the appeal to the witnesses. Follow the list of those called to pray. Where are they standing now, and where do they hope to stand?',
      ['yaSeeing','Love without sight · 1 Peter 1.8','68001008'],['nzInBody','The tent and the house · 2 Corinthians 5.1–4','55005001']),
    pause:'The dead bishop appears twice in the last petition. In one place he can ask for something. In the other he is part of what is being asked for. How much of the hope of heaven lies in that little word “near”?' }
]

export const antiochNotes:Record<number,[string,string,Citation[]]>={
  0:['Five years and a draught of love','Meletius died in 381. The fifth year has passed, says John. Sarah Porter gives 386 for the sermon. The Wisconsin entry follows J. N. D. Kelly in giving 387.\n\nA φίλτρον can be a love potion. Try hearing the word that way, as Porter suggests, before you settle for “love”. In a moment John will tell us how the name of a single bishop could have come to ring in every street of a divided city. How much work does the word “all” have to do here?',
    [bishop,hearing,charm,exile]],
  1:['What the eye cannot see','The congregation is the evidence for the saint. Look at the grammar. The root is the thing at work, even now. What we can see is the fruit. Watch for the seeds in the next part of the speech. The interval between the sowing and the first test is extraordinarily short.',
    [pictures,['nvTrust','The idea of something entrusted for safekeeping · 2 Timothy 1.12–14','63001012']]],
  3:['A choice for the mothers','John gives them a great deal of power here. With one word they can decide between competing claims on a child and change the sound of the whole neighbourhood. The practice is quite specific. The claim that each of his hearers took part belongs to a speech of praise. It would be a mistake to try to work out from it how many boys in Antioch were called Meletius.',
    [pictures,charm]],
  5:['A face on a ring','The bezel is the part of a ring which carries the design or setting. It is hard to be precise about the next word, ἐκτυπώμασι. Think of something made by pressing a shape into a surface. John does not tell us what the image looked like. The usefulness of a face on a wall, like that of [a lamp in a procession](#/read/meletius-lamps), depends in part on how far away one might be and still be able to see it.',
    [pictures,['yaMatia','The list of surfaces · PDF p. 2','page=2'],charm]],
  6:['Who thought he was on their side?','Some of the people John calls enemies of the truth may have wanted Meletius in office. Theodoret says the party he calls Arian expected support from the new bishop. Theodoret thinks they had misjudged him. John gives us no hint of their hopes. He borrows the prestige of Moses coming back to his people in bondage, and we are halfway through the operation before we can ask who had the right to declare the illness incurable. Read Paul on the parts of the body which appear weak.',
    [election,exile,['npSlow','The journey back to Egypt · Exodus 4.19–20','02004019'],['anCor12','Which members are necessary? 1 Corinthians 12.21–26','54012021']]],
  7:['Roots','At the foot of the Greek column the letters appear to give ῥίψας, an impossible construction here. The Latin on the preceding page has radices, roots. We have read ῥίζας in the Greek too. Earlier the teacher was the root.',
    [['yaSaint','Last three lines of Greek · col. 516','page=111'],['yaSaint','Last three lines of Latin · col. 516','page=110']]],
  8:['A flurry of stones','John imagines the stones coming down like flakes of snow. His first word for what the crowd has to learn from the man in the carriage is ἀνεξικακία, the ability to bear a wrong. His example has the victim of the wrong acting first. It cannot tell someone under threat to stay in danger. It does ask those who love the victim to reckon with the damage their own zeal can do.',
    [stone,['philMatthew','The enemy’s place in prayer · Matthew 5.44','48005044']]],
  9:['How the boat fares','In the Gospel the sheep do scatter. [In Gregory’s speech](#/read/for-meletius-2) the ship goes down with its cargo. Here a bond between human beings holds. Notice who is bound to whom in the very first explanation John offers.',
    [['nzCup','A struck shepherd · Matthew 26.31','48026031'],sea]],
  10:['Inside him','The Greek word for the place in which Meletius carries them is σπλάγχνα, the inward parts of the body. Paul uses the same word for the affection of Christ with which he longs for another community. In John’s next sentence hundreds of bodies can stay still in one place while whole persons are on the move. Is love for an absent person an ability to picture them or a way of sharing life with them?',
    [['avPhil','Paul’s longing · Philippians 1.8','58001008'],['nvCrown','A journey prevented · 1 Thessalonians 2.17–18','60002017'],stone]],
  13:['A shadow in the street','Look at the change from hope to assertion. Acts tells us what people wanted the passing shadow of Peter to do, and then reports healings. John extends the shadow to the apostles and makes it the means by which those far away receive grace. His claim about Meletius concerns a blessing. He gives no account of an illness cured at his return.',
    [['bgObey','Peter’s shadow · Acts 5.15–16','52005015'],leaves]],
  14:['The city in Thrace','Constantinople. The emperor is Theodosius. At the council of 381 [Gregory of Nazianzus](#/read/gregory-poems-27) knew the authority of Meletius at first hand. That poem also makes clear just how far the Churches still had to go before the calm John hopes for here. A bishop’s work is to steer. Keep in mind [the boat with no helmsman](#/read/meletius-antioch-4).',
    [bishop,['nvLife','The president · col. 1134','page=573'],['nvSoz7','The council · VII.7–10']]],
  16:['A second audience','Nebuchadnezzar summons his officials to the dedication of a statue. Three of the king’s Jewish subjects refuse to worship it. The same officials become witnesses of their deliverance from the furnace. The bishops listening to Meletius have become the officials. Who is the emperor in this picture? How far could John afford to take his comparison?',
    [['nvFire','The dedication · Daniel 3.2–3','34003002'],['nvFire','Who inspects the survivors · Daniel 3.94','34003094']]],
  18:['From one city to another','Now try [the instructions for telling the story at home](#/read/meletius-lamps). Gregory wants Antioch to hear what a city did when it had to give up the body. John makes a mercy of the distance between the cities. We know the miles were there. Whether the time on the road eased the grief of the people waiting at home is much harder to tell.',
    [burial,['ymDeath','The people on the road · p. 517','page=537']]],
  19:['An unnamed likeness','The image which opened this speech could fit on a ring. A living person is now said to bear an exact likeness. His name is Flavian. For Sozomen the succession raises the question of a broken oath. Paulinus, another claimant, was alive. Read the estimate of the speed with which the city recovered in the light of what the new bishop had to gain from it. It was Flavian who ordained the speaker priest.',
    [rival,['nvExile','John and his bishop · p. 78','page=101'],['chrO','Ordination by Flavian']]],
  20:['A mother remembers','The preacher has introduced a woman who knows what bereavement is. He would like her to agree that memory fades with sorrow. It is a comparison drawn for the occasion. No mother is invited to answer. Compare [the preacher who has just lost his brother](#/read/gregory-nyssa). What does his sister do when he begins to tell the story?',
    [['yaSaint','Memory and sorrow · cols. 519–520','page=115'],['macOriginal','Gregory lingers over the good news from the sickroom','p47']]],
  22:['Too young to have seen him','The elders have had the good of the man’s company. The young have the distinction of loving him without ever having seen him. There is a Gospel blessing very close by. Before moving from one to the other, ask who it is that Thomas gets to see.',
    [['avJohn20','Seeing and believing · John 20.29','51020029'],['yaSeeing','The one loved without sight · 1 Peter 1.8','68001008']]],
  23:['Company in prayer','The preacher expects Meletius to have more freedom of speech now. The Greek word παρρησία can describe how someone approaches the throne of grace. At the funeral [Gregory made a similar claim](#/read/for-meletius-8). John asks the whole company, including the people who own others and the people they own, to pray with him. Shared access to God could raise an awkward question about [what one Christian could own](#/read/price-of-a-person). John stops at the prayer.',
    [['syHeb','The throne of grace · Hebrews 4.16','66004016'],['anGal','All one in Christ · Galatians 3.28','56003028'],['ymDeath','The intercession · pp. 516–517','page=536']]]
}

export default {
  sources,
  books:{[work]:{title,by,genre:'Own words',scope:'A sermon at the tomb · six Greek columns',
    note:'[A crowd throws stones](#/read/the-carriage). See what happens to the head of the man taking the bishop into exile. Then listen to John make his case for counting the man beside him among the saints. What becomes of a city when its bishop goes away, when he dies and when somebody else takes his seat?',
    borrow:'For the one sermon read it here. The eight sittings follow the three sections of Migne. For a published English translation and company for a longer stay in Antioch, choose Mayer and Neil. The collection includes sermons about women. Look for Bernike, Prosdoke and Domnina. To hear a different account of how the city came to agree, if it did, read Barry on the people left out of the speech.',
    editions:[
      ['yaSaint','Greek begins at col. 515, PDF p. 111. The next two openings are pp. 112 and 115. Latin on pp. 110, 113 and 114.','page=111'],
      ['yaCult','The volume to take to a reading group. Start at pp. 39–48. The guide here follows a new working translation.'],
      ['yaRecord','Check the page range, Greek reference and opening words.'],
      ['yaMatia','For word searches, four pages of Greek. The opening of part ii is halfway down p. 2.'],
      ['yaPorter','The building, the mosaic and a word that can mean a love charm. An argument about how people come to belong.'],
      ['nvExile','A free study. Begin with John in Antioch, pp. 77–84, especially 80–82.','page=100'],
      ['nvSoz7','For the dispute over the election read VII.11.',webText('in direct violation of the oath')]
    ]}},
  guides:{[work]:guide},
  extras:{
    'the-carriage':{person:'chrysostom',title:'A head under cover',
      reading:part(9,10,'ii','517',112,2,
        'The bishop of Antioch is being taken into exile. The old love of the city for its bishop is one of the things John has come to praise. In the market that love could kill a man.',
        'Read the first two paragraphs of ii. Before the shepherd and the sheep, count how many people are being taught something by the use of a piece of clothing.',
        stone,['philMatthew','An enemy · Matthew 5.44–45','48005044']),
      note:'It is quite possible to feel for a person deeply enough to be a danger to someone else. Which of the people in this scene is hardest to see from the pavement? For another piece of clothing, start again at [the gates of Amiens](#/read/martin).'},
    'a-name-at-home':{person:'chrysostom',title:'A name to bring home',
      reading:part(4,6,'i','515–516',111,3,
        'In Antioch John is praising the people who have come to remember Meletius, the bishop who baptised him. Long before this gathering at his tomb, the same people had a way of making him present whenever he was taken away.',
        'Begin at the habit of people in love, stop when you have both consolations for his absence. Listen for a change from what people thought would happen to what John saw being done.',
        bishop,pictures,charm),
      note:'Try to imagine what the name meant to a grandfather whose name a boy would otherwise have carried. Then see whom [John calls on to pray](#/read/meletius-antioch-8) at the end.'}
  }
} satisfies Batch
