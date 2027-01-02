import {s,webText,type Batch} from './batch.ts'
import {chapter,day,printed,seventh,speaker} from './gregory-texts.ts'
import {greek35,room} from './nazianzen-family.ts'
import type {Citation,GuidePart,Reading} from './model.ts'

const work='sister-gorgonia'
const title='Funeral Oration on his Sister Gorgonia'
const symposium='Gregory of Nazianzus · Images and Reflections'
const sources={
  ngSister:seventh(title,'Oration 8, pp. 238–245. The introductory note on p. 238 is the editors’ own.'),
  ngNew:s(title,speaker,printed+' Revised at New Advent.','https://www.newadvent.org/fathers/310208.htm','Free','English',day),
  ngW:s(title,speaker,printed+' Transcription at Wikisource, with notes.','https://en.wikisource.org/wiki/Nicene_and_Post-Nicene_Fathers:_Series_II/Volume_VII/Orations_of_Gregory_Nazianzen/Oration_8','Free','English',day),
  ngMigne:greek35('Εἰς τὴν ἀδελφὴν ἑαυτοῦ Γοργονίαν ἐπιτάφιος','Oration 8, cols. 789–817. The speech begins near the foot of PDF p. 401.'),
  ngRoom:room('Oratio VIII · In laudem sororis Gorgoniae','cols. 789–817','https://mignereadingroom.org/PG/35/or08_gorgonia/789-817'),
  ngOrth:s('Saint Gorgonia, sister of Saint Gregory the Theologian','Orthodox Church in America','Lives of the Saints, 23 February. A reception of Oration 8. Gives the year 370.','https://www.oca.org/saints/lives/2026/02/23/100259-saint-gorgonia-sister-of-saint-gregory-the-theologian','Free','English',day),
  ngCath:s('Sainte Gorgonie','Nominis, Catholic Church in France','Local feast on 9 December. The heading has 371, the entry from the Roman Martyrology 372.','https://nominis.cef.fr/contenus/saint/238/Sainte-Gorgonie.html','Free','French',day),
  ngParallel:s('A Woman Christian Sage of the Fourth Century · Macrina the Virgin-Philosopher','Christos B. Christakis','Theologia, 1995, second issue, pp. 330–361. For Gorgonia and her brother see pp. 333–337. PDF, 17 MB.','https://ecclesiagreece.gr/greek/press/theologia/material/1995_2_5_Christakis.pdf','Free','English',day),
  ngBook:s(symposium,'Jostein Børtnes and Tomas Hägg, eds.','Copenhagen, Museum Tusculanum Press, 2006. 349 pp. ISBN 9788763503860. Essays in English. The publisher gives ordering instructions in Danish.','https://www.mtp.dk/details.asp?eln=200845','Purchase','English',day),
  ngBM:s(symposium+' · review','Edward Moore','Bryn Mawr Classical Review 2006.09.07. Contents with page numbers follow the review.','https://bmcr.brynmawr.edu/2006/2006.09.07/','Free','English',day),
  ngLXX:s('Ψαλμὸς 4 · Psalm 4','Septuagint','The Septuagint online. The half verse quoted in the closing scene agrees with this Greek.','https://www.septuagint.bible/-/psalmos-4','Free','Greek',day),
  ngEast:chapter('Job 1','job/1'),ngEyes:chapter('Job 29','job/29'),ngPeace:chapter('Psalm 4','psalms/4'),
  ngSleep:chapter('Psalm 127','psalms/127'),ngAssembly:chapter('Hebrews 12','hebrews/12'),
  ngRaise:chapter('Hosea 6','hosea/6'),ngHem:chapter('Matthew 9','matthew/9'),
  ngStraight:chapter('Psalm 146','psalms/146'),ngGo:chapter('Genesis 12','genesis/12')
}

function part(a:number,b:number,pages:string,minutes:number,lead:string,cue:string,...references:Citation[]):Reading{
  return {work,source:'ngSister',local:['naz-sister',a-1,b-1],minutes,lead,cue,references,
    span:'Oration 8 · '+(a===b?'Section '+a:'Sections '+a+'–'+b)+(pages.includes('–')?' · pp. ':' · p. ')+pages,
    anchor:'page='+(74+parseInt(pages))}
}
const lips=part(22,22,'244',4,
  'A woman has been giving instructions to her family and friends. She is very near death. Her brother Gregory has just told his hearers that she died. Now he breaks off. He has left something out.',
  'Read section 22, including the last sentence about sleep. Try to distinguish the person who heard the words from the person who has written them down. Listen for the change from “she” to “thou”.',
  ['ngNew','The scene in a second copy',webText('Yet what was I on the point of omitting')],
  ['ngPeace','Finish the verse Gregory leaves half spoken · Psalm 4.9','23004009'],
  ['ngMigne','The ear at her lips · col. 816','page=414'])
const near='What a brother can tell'
const home='The household'
const night='The two recoveries'
const end='Listening to the end'
const guide:GuidePart[]=[
  {movement:near,title:'A critic in every seat',reading:part(1,2,'238–239',4,
    'Gregory has to persuade his hearers that he should be allowed to speak at all. What disqualifies him from praising this woman might prove the best argument for letting him do it.',
    'Start with the first person in section 1. Read until the dead are out of reach of flattery. What does the audience know that a reader cannot?',
    ['ngW','The short introduction about time and place belongs to the English edition.']),
    pause:'Where would you most want to interrupt a speech about someone you knew well? For overstating a virtue, or for not understanding why it had cost them so much?'},
  {movement:near,title:'Who asked Abraham to leave?',reading:part(3,5,'239',6,
    'The preacher promises to spare us the account of an illustrious family. Listen to what he does next. The parents are also his own. There will even be a place for him.',
    'Read sections 3–5. In section 4 keep a finger on the words about exile. When father and mother are weighed in section 5, is there anything to choose between them?',
    ['ngGo','The call to Abram · Genesis 12.1–5','01012001'],['nfDeath','Oration 18.11–12 · the change of allegiance, pp. 258–259','page=332']),
    pause:'An old story can give a preacher a language for his family. Can his mother also teach him to read the story differently?'},
  {movement:near,title:'Another birthplace',reading:part(6,7,'239–240',4,
    'It was customary to praise a person’s native city. Gregory finds his sister a city in which he can see no walls. The next thing he does is to ask for help.',
    'From the two things Gorgonia received from her parents to the invitation to join in. Who counts as a citizen in section 6?',
    ['ngAssembly','The gathering · Hebrews 12.22–24','66012022'],['nnGalFour','Jerusalem above · Galatians 4.26','56004026']),
    pause:'If a person belongs to a city she is still travelling towards, how much can we discover about her by finding out where she came from?'},
  {movement:home,title:'A fellow-servant',reading:part(8,8,'240',4,
    'His sister married. Gregory, who did not, begins by ranking their two ways of life. Wait for the moment when he treats both as materials that someone has to learn to work with.',
    'Read all of section 8. Look for two heads, two generations and finally a way of speaking in silence.',
    ['ngMigne','A husband and a household · col. 797','page=405'],['scHead','Read 1 Corinthians 11.3 in the company of verses 11–12.','54011003']),
    pause:'Who is responsible for the quality of the marriage in this account? What would you like to have heard from her husband?'},
  {movement:home,title:'The shadow of a statue',reading:part(9,10,'240–241',5,
    'A biblical woman has bought a field. The preacher thinks his sister’s business acumen hardly worth mentioning. He will spend some time on the arrangement of a woman’s hair. His language about women on the stage and in the street is cruel.',
    'Begin with the book of Proverbs in section 9. Follow his eye from her hands to her mouth. Read to the end of the colours in section 10.',
    ['nfWise','The whole portrait · Proverbs 31.10–31','24031010'],['nlPdf','Matthew Klem on the choice of comparisons · pp. 516–517','page=13']),
    pause:'What has become of the last part of the proverb, where the woman herself opens her mouth to teach?'},
  {movement:home,title:'The person everyone consulted',reading:part(11,12,'241',5,
    'In the space of a few lines we shall meet a woman whose neighbours took her advice as law and a woman commended for knowing when to keep quiet. Keep the neighbours in view when the doors of the house open.',
    'In section 11 find two ways to give a temple to God. In section 12 go from the first visitor to what the children inherit.',
    ['vatTimothy','Learning in silence · 1 Timothy 2.11–12','62002011'],['ngEyes','Eyes and feet · Job 29.15','22029015'],['bgJob','The stranger at the door · Job 31.32','22031032']),
    pause:'Whose house did it become when someone else needed it? Look at the pronouns in the one sentence about the ownership of goods.'},
  {movement:home,title:'A place for the knees',reading:part(13,14,'241–242',6,
    'The preacher is out to show that generosity cannot excuse luxury. Then he makes a contest of fasting and the loss of sleep. These are dangerous extremes. Do not try to reproduce them. Attend to the different things he says she could do with a psalm.',
    'Read from the appetite in section 13 to the last cry about the form of a servant in section 14. Listen for the name of a singer among the names of parts of the body.',
    ['syPs126','Sowing in tears · Psalm 126.5','23126005'],['anPhil','The form of a slave · Philippians 2.7','58002007']),
    pause:'A person can chant the words, think about them, and have them ready when the moment comes. What kind of time does the last of these take?'},
  {movement:night,title:'Permission to tell',reading:part(15,16,'242–243',6,
    'Gorgonia is badly hurt in a carriage accident. Gregory praises her refusal of an examination. Please seek medical help for injuries. Notice what the onlookers first make of her suffering, and what they think once she recovers.',
    'Begin with the speaker wondering where to stop. Read through his request for permission to break a confidence in section 16. Whose permission can he no longer obtain?',
    ['philPsalm','The one who falls · Psalm 37.24','23037024'],['ngRaise','Being raised · Hosea 6.1–2','36006001'],['sySir38','The physician and the Lord · Sirach 38.1–15','28038001']),
    pause:'Would the onlookers’ new explanation have helped the person who was still lying hurt by the road?'},
  {movement:night,title:'One night at the altar',reading:part(17,18,'243',5,
    'In this account of a second recovery the doctors are already involved. Gregory describes a private use of the Eucharist and presses his hearers to believe. No one who remains ill has failed a test of faith. Keep receiving care. Leave the reported action to the story.',
    'Begin with the consultation. In section 18 see how many people have helped Gorgonia think of what to do by the time she reaches the altar. Stop with the people yet to hear of it.',
    ['ngHem','A touch · Matthew 9.20–22','48009020'],['avBethany','Tears at a man’s feet · Luke 7.38','50007038']),
    pause:'One woman reached out to be healed and the other came with a gift. Is it possible to tell at which point Gorgonia passes from one part to the other?'},
  {movement:end,title:'Half a body',reading:part(19,21,'243–244',6,
    'The woman who refused to let go until she got well now longs to be with Christ. This is a brother’s account of a death he has lived through. When he reaches her last wish he has to tell us something about her husband.',
    'Read from “Such was her life” to the five attempts to say that she died at the end of section 21. Put a mark beside the change from a gift to a seal.',
    ['avPhil','The two desires in Philippians 1.23–26','58001023'],['ngMigne','The prayer for her husband · col. 813','page=413']),
    pause:'What would Gorgonia still be missing, in Gregory’s telling, if she had everything she had asked for except this one gift to someone else?'},
  {movement:end,title:'A word under the breath',reading:lips,
    pause:'Who has to move if a word spoken as quietly as this one is to be heard? In [another household in Asia Minor](#/read/macrina), watch what happens when the person praying loses the power of speech.'},
  {movement:end,title:'If you can hear me',reading:part(23,23,'244–245',3,
    'Gregory has had a hearing from the people who knew her. Now he will ask for one more listener. Watch for the change from confidence to a much more tentative form of address.',
    'Read section 23. Stay with the crumbs for a moment. Finish with the prayer made in his own name and the Amen.',
    ['scDeer','The procession to the house of God · Psalm 42.5','23042005'],['nsKin','His sister speaks · 101–103, pp. 444–445','page=456']),
    pause:'In a poem [she can answer in her own person](#/read/kin-couple). Why might a preacher who is so sure about what she now sees be less certain of what she can hear?'}
]


export default {
  sources,
  guides:{[work]:guide},
  books:{
    [work]:{title,by:speaker,genre:'Testimony',scope:'Oration 8 · 23 sections',art:'epigrams-340',
      note:'The brother says that he cannot do it on his own. Will each of the people who knew his sister contribute something? Listen to what he himself brings. For a first evening begin with [the neighbours who asked her advice](#/read/sister-gorgonia-6), then sit down [beside the bed](#/read/gorgonia).',
      borrow:'For this family in English, borrow Funeral Orations. It puts the sister between the friend and the father. For the language of the two healings and the difficult account of baptism, choose Calvet-Sebasti with the Greek and French together. There is also a complete older English translation here, with the Greek of all 23 sections.',
      editions:[
        ['ngSister','Start at the heading in the right column on p. 238. The speech follows the editors’ introduction.','page=312'],
        ['ngNew','For searching the whole speech, including the editors’ conjecture about where it was delivered.'],
        ['ngW','The English text with the nineteenth-century footnotes.'],
        ['ntDaley','Start Part 2 with the speech for Gorgonia, then turn to the will in Part 5.'],
        ['nfFour','For the family group · orations 7, 43, 8 and 18 in a second English translation.'],
        ['ncSc','The critical edition in Sources chrétiennes 405 with the speech for Caesarius.'],
        ['ngMigne','Greek with Latin. Near the foot of the left column beneath the large heading · col. 789','page=401'],
        ['ngRoom','Find the passage by column before opening the scan.'],
        ['ngParallel','Christakis compares two brothers writing about their sisters · pp. 333–337','page=4'],
        ['nlPdf','Matthew Klem reads the sermon on women, marriage and the fate of Eve · pp. 516–519','page=13']
      ]},
    'images-of-gregory':{title:symposium,by:'Jostein Børtnes and Tomas Hägg, eds.',genre:'Commentary',scope:'Essays on a preacher and a poet',art:'epigrams-336',
      note:'A public defence of a woman who disliked publicity. Read [the confidence Gregory means to betray](#/read/sister-gorgonia-8) before the two essays about his family. What room is there in a man’s idea of the perfect sister for something he would never have chosen for her?',
      borrow:'Start with Virginia Burrus, “Life after Death: The Martyrdom of Gorgonia and the Birth of Female Hagiography”, pp. 153–170. Turn the page for Susanna Elm, “Gregory’s Women: Creating a Philosopher’s Family”, pp. 171–191. Ask a library for the volume by its editors’ names.',
      editions:[
        ['ngBook','The publisher’s record for the printed volume.'],
        ['ngBM','A forthright review with the table of contents at the end.'],
        ['nlPdf','Klem’s discussion and precise references to both essays · p. 517, notes 50–53','page=14']
      ]}
  },
  people:[{
    id:'gorgonia',name:'Gorgonia',aliases:['Gorgonia of Nazianzus','Gorgonia of Iconium','Gorgonion','Sainte Gorgonie','Γοργονία','Γοργόνιον'],
    dates:'Died c. 370',century:4,region:'Asia Minor',place:'Nazianzus and, by tradition, Iconium',setting:'Early',
    states:['Married','Parent','Householder'],themes:['Psalms','Prayer at home','Marriage','Hospitality','Silence','Vigil','Illness','Eucharist','Baptism','Death'],
    extended:true,art:'epigrams-340',discovery:'Her neighbours treated her advice as law. To catch her last piece of speech one man had to bring his ear right down to her lips.',
    recognition:[['Catholic','ngCath','Roman Martyrology · 9 December in the French listing'],['Eastern Orthodox','ngOrth','Orthodox Church in America · 23 February']],
    title:'What the room was waiting for',
    scene:'Someone in the room is hoping for a last word so hot it will leave a mark on the memory. Someone else wants to speak. Neither gets a chance. Gorgonia’s mother has bent over her. Now her pastor bends too.',
    question:'When the words of a prayer have belonged to other people for centuries, how entirely your own can they become?',
    reading:lips,
    sections:[
      ['The room as she left it',
        'At first it sounds as though we have heard the whole story. Gorgonia has given her husband, children and friends their instructions. She has talked so well about heaven that she has made a feast day of the last day of her life. She has died.',
        'Her brother [Gregory](#/lives/gregory-nazianzus) starts again. It is almost as if, halfway out of the room, he has remembered who stayed until the end. He appeals to her spiritual father. This is the man, he says, who noticed the movement of the lips and told him about it. Then Gregory takes over the telling himself.',
        'We have a funeral speech, written to give a congregation someone to imitate. At one point Gregory even asks [each of her neighbours to supply a detail](#/read/sister-gorgonia-3). Their answers have not come down to us. The lives in the calendars borrow from his. Even the year is hard to settle. [Caesarius](#/lives/caesarius), the doctor, died first. Their father was still alive. That puts her death somewhere around 370.'],
      ['Two people at work on a marriage',
        'Their mother [Nonna](#/lives/nonna) had gone to considerable trouble to make a Christian of her husband. By the time Gregory told the story, their father was the bishop of Nazianzus in Cappadocia. Gorgonia too had a husband to win. He is Alypius in [a poem](#/read/kin-couple). Their married life is usually placed at Iconium. In the speech the best thing Gregory can think of to tell us about the man is whom he married.',
        'Read [the passage about the two ways to live](#/read/sister-gorgonia-4) slowly. There is a point at which his argument might seem to be over. Virginity is higher and more dangerous. Marriage is humbler and safer. Then his sister comes along and both of them become raw material. A person still has to do something with either.',
        'What Gorgonia did, he says, was to acquire a fellow-servant. One small word, “fellow”, puts the two of them on the same side of a door waiting for the same Master to give them something to do. Her brother will go on taking a husband’s authority for granted. Even so, at the end of the speech he imagines her fear of arriving before God with [only half a body](#/read/sister-gorgonia-10) if Alypius has been left out of the gift.'],
      ['A house in common',
        'Word got about that it was worth consulting her. Gregory thinks it a great credit to his sister that she knew the proper limits on a woman’s speech. It is one of the frustrations of reading him that we hear his opinions on women’s hair at some length and cannot recover one piece of [the advice people came for](#/read/sister-gorgonia-6).',
        'We can see a little of what she did. A relative in need could treat the place as home. A stranger could come in off the street. In a beautiful and difficult sentence Gregory says her things belonged as completely to anyone who needed them as that person’s own possessions did. There, in the people who benefited, Christ was her guest many times.',
        'If I invite a guest to my table I still have the power of deciding how long the invitation lasts. If the bread already belongs to my guest, what has become of my right to send him away? Her brother gives us a claim about the presence of Christ that reaches all the way to the ownership of the contents of a house. He gives us no accounts. We cannot tell how her children or the people who kept the house running would have described the arrangement.'],
      ['What came to hand at night',
        'She sang the psalms, went over the sense of what she sang and learnt to bring a line to mind when it was wanted. She used her knees until they grew hard. Gregory describes them as [almost taking root](#/read/sister-gorgonia-7). He is as eager to see her outdo men at keeping awake as he was to praise her silence in their company. His praise of going without food and sleep can do real harm if treated as directions.',
        'There is a danger too in separating his stories of her recoveries. [After the carriage overturned](#/read/sister-gorgonia-8) she refused to be examined by a man. In [an illness with recurring fever](#/read/sister-gorgonia-9), physicians attended her separately and together. Take injuries and illness to people qualified to care for them. Her brother’s conviction that God healed her gives us no grounds for deciding why someone else is still ill.',
        'During a lull in the fever she went to the altar. Gregory gives us two women to see her by. One touched Jesus’ clothes when she wanted to get well. The other wet his feet with her tears. Gorgonia laid her head where the Eucharist was offered and wept. She would not go until she was well. He describes her mingling what she had of the sacrament with her tears. The Greek is less definite about what was in her hand than the English suggests.',
        'Where could she have learnt to do such a thing? Her brother gives us no instruction that she followed, only the Gospel stories. She seems to have recognised a place where she could come as close to Christ as those two had come. There is a cost to our knowing about this. She wanted it kept quiet. Her brother decides that he may tell us now she is dead.'],
      ['How a psalm ends',
        'Around the bed the translator sees relatives and friends. In the Greek some belong to the household and others are ξένοι, outsiders. It is the word used earlier for the stranger who never had to sleep in the street. Had any of the people who found shelter with her come back for this last evening?',
        'In the hush at the bed, there is no new instruction. What her pastor hears, Gregory says, is the end of Psalm 4. She will lie down in peace and sleep. The verse has a little further to go. It gives the reason the singer can do that. There is One who can make a person dwell in safety.',
        'One might have heard those words almost any evening, when there was still a reasonable prospect of waking up to make breakfast. Now the psalm has reached an evening on which the household can do nothing to secure the next morning for her. Does Gregory think the promise of safety has expired?',
        '[He turns and speaks to her](#/read/sister-gorgonia-12). He thinks she can see God with an attention no longer divided among a thousand things. Whether God also lets her attend to a brother making a speech, he leaves open. And asks her to receive it.']
    ],
    response:'At an ordinary bedtime read the last verse of Psalm 4 aloud. Leave a moment between the promise to sleep and the reason for it. Is there someone whose peace tonight depends in part on what you do before you lie down?',
    evidence:[
      ['ngSister','Oration 8.21–23 · two endings and the pastor’s account, pp. 244–245.','page=318'],
      ['ngSister','Oration 8.1 and 7 · the congregation’s part, pp. 238 and 240.','page=312'],
      ['ngOrth','The Orthodox notice, its source and the order of the deaths.'],
      ['ngCath','Two other years in the French notice.'],
      ['nsKin','Greek Anthology VIII.78 and 103 · the order and the name Alypius, pp. 433 and 445.','page=445'],
      ['ngMigne','The older editors on the family and Iconium · introductory note II–IV, cols. 789–790.','page=401'],
      ['ngSister','Oration 8.4–8 · parents, marriage, household and grandchildren, pp. 239–240.','page=313'],
      ['ngMigne','Oration 8.8 · ὁμόδουλον, a fellow-servant, col. 797.','page=405'],
      ['ngSister','Oration 8.19–21 · her husband and the prayer for him, pp. 243–244.','page=317'],
      ['ngSister','Oration 8.9–12 · counsel, women’s speech, hospitality and Christ, pp. 240–241.','page=314'],
      ['nlPdf','Klem on the limits of that praise and the reading of Eve · pp. 516–519.','page=13'],
      ['matt25','The guest · Matthew 25.35–40.','48025035'],
      ['ngSister','Oration 8.13–18 · the psalms, the accident and the night at the altar, pp. 241–243.','page=315'],
      ['ngParallel','Christakis on the treatment of illness here and in the Life of Macrina · pp. 335–337.','page=6'],
      ['ngHem','Matthew 9.20–22 · the fringe.','48009020'],
      ['avBethany','Luke 7.38 · the tears.','50007038'],
      ['ngMigne','Oration 8.18 · the words about the hand, col. 809.','page=411'],
      ['ngPeace','Psalm 4.9 in this edition, 4.8 in the English footnote.','23004009'],
      ['ngMigne','Oration 8.22–23 · the half verse and the request, col. 816.','page=414'],
      ['ngMigne','The outsider in section 12 and the group at the bed in section 22 · cols. 804 and 813.','page=408'],
      ['ngLXX','Psalm 4.9 in the Greek text.']
    ],
    books:[work,'epigrams-for-nonna','cappadocian-families','images-of-gregory','death-of-his-father','brother-caesarius','gregory-will'],
    deeper:[work,'Begin at the first sentence and listen for each person Gregory addresses. At the end, who has become the audience for all those requests for a fair hearing?'],
    next:['macrina','At another bedside there is a lamp, another brother and a prayer the others can follow only for so long. See who takes over the singing.']
  }]
} satisfies Batch
