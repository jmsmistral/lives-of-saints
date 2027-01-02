import {s,webText,type Batch} from './batch.ts'
import {chapter,day,seventh,speaker,ws} from './gregory-texts.ts'
import type {Citation,GuidePart,Reading} from './model.ts'

const work='death-of-his-father'
const title='On the Death of his Father'
export function greek35(name:string,where:string){
  return s(name,speaker,'J. P. Migne, Patrologia Graeca 35, Petit-Montrouge, 1857. '+where+' Greek and Latin. Toronto copy, PDF, 55 MB.','https://archive.org/download/patrologiaecursu35mignuoft/patrologiaecursu35mignuoft.pdf','Free','Greek and Latin',day)
}
export function room(name:string,where:string,url:string){
  return s(name,speaker,'Migne Reading Room. Public domain Greek of PG 35, '+where+'. Machine transcription with some errors. Compare the scan. For the Greek choose Source only.',url,'Free','Greek and English',day)
}
const sources={
  nfDeath:seventh(title,'Oration 18, pp. 254–269. With Basil present. The speech itself starts on p. 255.'),
  nfW:s('Oration 18 · '+title,speaker,'Wikisource after Browne and Swallow. Includes the editorial introduction, the names of Nonna and her children and the translators’ notes.',ws+'Orations_of_Gregory_Nazianzen/Oration_18','Free','English',day),
  nfGreek:greek35('Ἐπιτάφιος εἰς τὸν πατέρα, παρόντος Βασιλείου','Oration 18. Cols. 985–1044, PDF pp. 499–528.'),
  nfSearch:room('Oratio XVIII · Funebris in patrem','from col. 985. The last few words are in 1044','https://mignereadingroom.org/PG/35/or18_funebris_in_patrem/985-1043'),
  nfFour:s('Funeral Orations','Gregory of Nazianzus and Ambrose of Milan','Tr. Leo P. McCauley, John J. Sullivan, Martin R. P. McGuire and Roy J. Deferrari. The Catholic University of America Press, 1953. Paper ISBN 9780813214023. Contents at BiblioVault.','https://www.bibliovault.org/BV.book.epl?ISBN=9780813214023','Borrow','English',day),
  nfVan:s('Families and Friends in Late Roman Cappadocia','Raymond Van Dam','University of Pennsylvania Press, Philadelphia, 2003. ISBN 9780812237122. The National Humanities Center gives the publisher’s description and publication details.','https://nationalhumanitiescenter.org/fellows-books/families-and-friends-in-late-roman-cappadocia/','Borrow','English',day),
  nfReview:s('Families and Friends in Late Roman Cappadocia · review','Vasiliki Limberis','Bryn Mawr Classical Review, 2005.02.37. Read especially the discussion of the second part, Mothers and Daughters.','https://bmcr.brynmawr.edu/2005/2005.02.37/','Free','English',day),
  nfSoz:s('Ecclesiastical History · Book V','Sozomen','Tr. Chester D. Hartranft, Nicene and Post-Nicene Fathers, second series, II (1890). Revised by Kevin Knight for New Advent. Chapter 4 on the temple in Caesarea and Julian’s response.','https://www.newadvent.org/fathers/26025.htm','Free','English',day),
  nfNice:s('First Council of Nicaea · Canons II and IV','Council of Nicaea, 325','Tr. Henry Percival, Nicene and Post-Nicene Fathers, second series, XIV (1900). Revised by Kevin Knight for New Advent.','https://www.newadvent.org/fathers/3801.htm','Free','English',day),
  nfIsaEn:s('Esaias 58 · Isaiah','Septuagint','Tr. Lancelot Brenton. eBible.org. See the gesture of the hands in verse 9.','https://ebible.org/eng-Brenton/ISA58.htm','Free','English',day),
  nfIsa:s('Ἠσαΐας 58 · Isaiah','Septuagint','Greek text of the Brenton edition at eBible.org. See verse 9 and the use of χειροτονία.','https://ebible.org/grcbrent/ISA58.htm','Free','Greek',day),
  nfWise:chapter('Proverbs 31','proverbs/31'),nfCrown:chapter('Proverbs 16','proverbs/16'),
  nfPs:chapter('Psalm 122','psalms/122'),nfMiriam:chapter('Exodus 15','exodus/15'),
  nfShadow:chapter('2 Kings 20','2kings/20'),nfLion:chapter('Daniel 14','daniel/14')
}
const witness='Three reasons for coming'
const school='The school at home'
const gift='What a hand will give away'
const bedside='The priest and the patient'
const votes='Two elections in another city'
const words='Three people to address'

function part(a:number,b:number,pages:string,minutes:number,lead:string,cue:string,...references:Citation[]):Reading{
  return {source:'nfDeath',work,local:['naz-father',a-1,b-1],anchor:'page='+(74+parseInt(pages,10)),
    span:'Oration 18 · '+(a===b?'Section '+a:'Sections '+a+'–'+b)+(pages.includes('–')?' · pp. ':' · p. ')+pages,minutes,lead,cue,references}
}
export const basket=part(30,30,'264',3,
  'At his father’s funeral Gregory has just told a story of the old man’s recovery from illness at Easter. Here he turns to his mother, still alive to hear him. Count the people who had a part in feeding her.',
  'Read section 30 alone, beginning with the change of patient. Stop at the promise of a story about both parents. Listen for a little joke about being the favourite.',
  ['nonText','An alternative online text · Section 30',webText('The same miracle occurred in the case of my mother')],['nfGreek','The women and their signal · col. 1024','page=518'])

const guide:GuidePart[]=[
  {movement:witness,title:'A job for Basil',
    reading:part(1,4,'255–256',8,
      'Nazianzus, 374. Gregory the Elder, the bishop, has died. His son Gregory is speaking. The extraordinary string of titles with which he opens his mouth belongs to neither man. Someone has arrived who might know what to do next.',
      'Read sections 1–4. Allow the speaker time to explain to his friend Basil what a funeral speech ought to contain. Stop when he offers to draw the outline.',
      ['nfDeath','The occasion · the introduction begins on p. 254','page=328'],['nzGrass','The place where the flock used to be · Psalm 23.1–4','23023001'],['polotskJohn','What the shepherd knows · John 10.11–15','51010011']),
    pause:'He asks Basil to persuade the congregation of something he says he is sure of already. What would it mean for a dead teacher to do his pupils more good now than when he could still speak to them?'},
  {movement:witness,title:'Already one of us',
    reading:part(5,6,'256',4,
      'His father worshipped the Most High before he was a Christian. Gregory makes his account of that community out of a double caricature, of Greek religion and of Judaism. Notice where he has to look for evidence that his father already belonged to the Church.',
      'Begin with what he means to leave out of the speech. Stop before the search for a wife. Look for an opportunity to make money.',
      ['nnRom','Paul’s warning to a grafted branch · Romans 11.17–22','53011017'],['nvSe','Jewish life and Christian speech · For the Life of the World paragraph 57','page=46'],['steinCouncil','Vatican II on the relation of the Church to the Jewish people · Paragraph 4']),
    pause:'A man’s behaviour can anticipate his faith. Gregory also thinks there are people whose behaviour outruns their baptism in the other direction. To which group would he look for a safe keeper of the public purse?'},
  {movement:school,title:'The teacher he married',
    reading:part(7,9,'256–257',6,
      'Gregory declares the competitors equal, awards his mother the prize for teaching his father and then gives him even greater credit for consenting to learn. Wait for the speaker to run out of superlatives. A day in the life of Nonna begins to emerge.',
      'From the question about finding a valiant woman to the few words she will say in church. Find the place of the mourner in her timetable.',
      ['nfWise','The woman who works, gives and teaches · Proverbs 31.10–31','24031010'],['dvGen','A helper · Genesis 2.18','01002018'],['perEve','Who else was there? · Genesis 3.6','01003006']),
    pause:'It sounds as though keeping a household and standing up all night to sing the psalms ought to interfere with each other. Can you see a way in which one might have supported the other? Whose work is out of sight?'},
  {movement:school,title:'Tears kept and tears spent',
    reading:part(10,11,'257–258',6,
      'The same woman who guards herself against a single tear at the feast is prepared to spend nights weeping for her husband. Her son praises a refusal to touch even a female relative of another religion. Read for what he thinks she has to guard, and for what he knows he cannot tell.',
      'From an altar on which no tool has been used to the drop of water falling on a rock.',
      ['avHouse','The sound that could not be heard · 1 Kings 6.7','11006007'],['nvHannah','Another son promised before his birth · 1 Samuel 1.11','09001011']),
    pause:'Reproaches, kindnesses, estrangements. We have a son’s admiration for how diligently his mother worked on his father. What would we have to ask the husband before we could call this his own free decision?'},
  {movement:school,title:'The desire came with the words',
    reading:part(12,13,'258–259',6,
      'He has heard a song in his sleep. She knows there is a way to sing it wide awake. Bishops travelling to the council at Nicaea are about to pass through.',
      'Read the psalm and watch for the place at which he bends a knee. Follow him to the water, then stay with the people waiting for him to come out.',
      ['nfPs','The invitation · Psalm 122.1','23122001'],['nzWaters','Water and Spirit · John 3.5','51003005']),
    pause:'The witnesses to the light each thought that nobody else had seen it. What can a person miss by being too diffident to tell someone what they have seen?'},
  {movement:school,title:'A late student',
    reading:part(14,16,'259–260',6,
      'If you are still in doubt about the light, the speaker has a list of precedents. Then he sets a more exacting test. There will be years after baptism and a country church to look after.',
      'Read from the bush to the impossibility of taking a measurement. Notice the awkward little word “second” when he ranks his father as a speaker.',
      ['taIsa','A burning coal · Isaiah 6.6–8','29006006'],['nfGreek','One Godhead · col. 1005','page=509']),
    pause:'Gregory can trace a doctrine about God to the way a country priest spends his time. What is the difference between saying he could not measure God and saying he had learnt nothing?'},
  {movement:school,title:'What ink could do',
    reading:part(17,18,'260',3,
      'The praise is hardly over when we learn that a document caused a breach in that very church. The man who made such a convincing case for his father’s faith now has to explain the effect of his signature.',
      'From the ark of Noah to the end of the storm. Listen for the small correction to the word “alone”.',
      ['nfDeath','The account and the editors’ explanation of the division · p. 260','page=334']),
    pause:'“He alone,” says a son who was there to help him. Had you expected either man’s reputation to be at stake in the account of their making peace?'},
  {movement:gift,title:'An eighth person at the door',
    reading:part(19,21,'260–261',6,
      'Memories come to him in rings like those a pebble makes in water. Here is an unexpected caller. Next a wife whose appetite for giving could exhaust the Atlantic. It is startling to hear what she would be prepared to sell, and who with her.',
      'Read from the pebble to the advantage of a public donation. Keep a count of the people with a claim on the family fortune.',
      ['tatevWaters','The bread on the water · Ecclesiastes 11.1–2','25011001'],['syIs58','The gift and the gesture · Isaiah 58.7–10','29058007'],['nzFour','The leech · Proverbs 30.15','24030015']),
    pause:'He would rather run the risk of giving to someone who could have done without than turn away someone in need. Which mistake will he know he has made? Which will he be free to forget?'},
  {movement:gift,title:'How to look humble',
    reading:part(22,24,'261–262',5,
      'The length of a beard, the angle at which a man holds his neck. Gregory could recognise an exhibition of humility at quite a distance. His ridicule of women who use cosmetics is itself a performance for his audience.',
      'Start with the source of his own generosity. Stop with Stephen under a rain of stones and the interval the old man was said to allow himself before forgiving.',
      ['nzGrass','The rod and the staff · Psalm 23.4','23023004']),
    pause:'At what point would the people he lists be able to tell that the bishop was an easy man to approach? How far would they have to go to find out?'},
  {movement:gift,title:'The man who helped',
    reading:part(25,27,'262–263',7,
      'Gregory calls his father gentle. The stories he thinks will convince us include threats of torture, blows and injuries said to have been punishments from God. In the middle of one quarrel the bishop turns on the man who has rushed to his defence.',
      'Read from the cup of anger to the serpent and the dove. Listen for the speed of a change of heart and who has the power to say what brought it about.',
      ['perStature','How long may anger last? · Ephesians 4.26–32','57004026'],['towns','The two creatures · Matthew 10.16','48010016'],['tatevTower','An accident and a warning about blame · Luke 13.4–5','50013004']),
    pause:'Hear the assertion about the affection of the people he punished a second time. Who could contradict it on this occasion? What use may we make of the distinction between fear and love even if we cannot accept his evidence?'},
  {movement:bedside,title:'The night the church cried',
    reading:part(28,29,'263–264',7,
      'It is Easter and the bishop is too ill to swallow water. The people in church can see a woman Gregory calls Miriam. The editors identify her as Nonna. When the noise dies down in church, listen for a voice somewhere else.',
      'Begin at the surprising announcement of a wonder. Follow the service across two rooms, then wait a week for the two congregations to come together.',
      ['nfMiriam','Who leads the women? · Exodus 15.20–21','02015020'],['syEx17','Hands held up · Exodus 17.11–12','02017011'],['nfShadow','The sign for the king · 2 Kings 20.8–11','12020008']),
    pause:'In section 10 he said she would never bring her tears to a feast. Here she asks a whole people to spend theirs. What can a person ask in common prayer that she would shrink from claiming for herself?'},
  {movement:bedside,title:'In the night and in the morning',
    reading:basket,
    pause:'The two visits are very different for the visitor. Which of the people in the room had most reason to think they knew the truth? [Stay a little longer with the women.](#/read/nonna/after)'},
  {movement:bedside,title:'The time on shore',
    reading:part(31,31,'264',4,
      'For the story about both parents together he has to go back to a voyage he made when he was young. Far from home he is in danger of drowning before he can be baptised. He and a fellow passenger see very different things in their sleep.',
      'Read section 31 from the hurried departure to the promise. Mark what he was able to compare only after he got home.',
      ['nzLift','Another person stepping out onto water · Matthew 14.25–31','48014025'],['nvLife','The voyage in his long poem · from col. 1038','page=525']),
    pause:'The other passenger could hardly have chosen an easier job for Gregory’s mother. She takes the ship in hand. Does it matter that it was the prayers of both parents that Gregory believed had helped him? Compare [what he remembers in verse](#/read/gregory-poems-4).'},
  {movement:votes,title:'Evidence on the floor',
    reading:part(32,32,'264–265',4,
      'The emperor is Julian. Gregory would like us to count his father’s prayers among the causes of a ruler’s death. Look closely at the difference between the evidence for his nights of prayer and the evidence for what they brought about.',
      'Begin on the last lines of p. 264. Pass through the threatened church and stop when Gregory has questioned the attendants.',
      ['philMatthew','An instruction about enemies · Matthew 5.43–48','48005043']),
    pause:'He finds the marks of something his father wanted to keep secret. How much has the old man left private once his son has honoured him in this way?'},
  {movement:votes,title:'A man seized before baptism',
    reading:part(33,34,'265–266',7,
      'The city is Caesarea. Its people, with help from soldiers, have settled on a man to be their bishop. He has yet to be baptised. The bishops who consecrate him would like to have the decision reversed.',
      'Read from the second story about courage to the reply to the governor and its reputed effect. Listen for three different uses of force.',
      ['nfDeath','Dianius and Eusebius · the two names in the notes to p. 265','page=339']),
    pause:'He insists that the pressure also fell on the man elected. Does that make the decision fair? In [the next quarrel involving Eusebius](#/read/naz-eusebius) the young Gregory will need to be rather deft with his pen.'},
  {movement:votes,title:'One more bishop needed',
    reading:part(35,37,'266–267',8,
      'At the next vacancy the old man travels to vote for Basil. Basil is listening to this speech. The speaker first recalls what it cost his father to come, then turns to confront both men with a grievance of his own.',
      'Begin with another uproar. Stop where the man looking forward to his future at last explains how it looks to him.',
      ['nfDeath','Basil in the audience · note on p. 266','page=340'],['nzMessages','Three letters from the election · from Letter 41 on p. 450','page=524']),
    pause:'Could he have said this if either man had still been able to answer for both of them? [The account Gregory gives when both are dead](#/read/praise-of-basil-15) leaves him an interesting freedom.'},
  {movement:words,title:'The last thing the builder supplied',
    reading:part(38,39,'267–268',5,
      'Gregory brings his father’s very long life to a close, then gives us the chance to look round the church. In a moment the family finances will become extraordinarily personal.',
      'Read from the hours of pain to the cost of a priest. Count the sides of the building. Watch the light as it falls.',
      ['syPs90','The usual span · Psalm 90.10','23090010'],['scilLove','A living sacrifice · Romans 12.1','53012001']),
    pause:'Someone meeting the younger Gregory only in this speech might feel he has got off lightly. Read [what happened when his father took hold of him](#/read/gregory-poems-7) before deciding what this piece of the building cost.'},
  {movement:words,title:'The stone made for two',
    reading:part(40,41,'268',4,
      'A son asks his dead father if he has heard enough. Then he asks a living friend if he has said enough. The old English distinction between “thou” and “you” will help for a while.',
      'Read the two short addresses, first to the man who paid for his education and then to the other pastor. Stop when they are to join Sarah.',
      ['nfGreek','At the turn of the page · col. 1037, foot of the Greek','page=525'],['nfGreek','What does the son ask forgiveness for? · col. 1040, note 24','page=526']),
    pause:'“I know thou bidst me cease.” If a parent’s voice can still correct us after death, what more would it mean if we could ask for their prayers? This son has the courage to ask for a good deal more.'},
  {movement:words,title:'The service of his hand',
    reading:part(42,43,'268–269',5,
      'He has a widow to console. For a time he seems ready to tell her everything he knows about the unchangeable nature of God. Suddenly it is a question of who will look after her.',
      'From “my mother” to the last four words. Hear how he deals with the possibility that the woman he has been teaching has had enough.',
      ['nfGreek','The questions · col. 1041','page=527'],['nfGreek','The last words above Oration 19 · col. 1044','page=528']),
    pause:'He can give her his hand. She can give him her blessing and her prayers. What do you think he means by the freedom that will come of them? Try the question alongside [a letter from the bedside](#/read/naz-bedside).'}
]

export default {
  sources,
  books:{[work]:{title,by:speaker,genre:'Testimony',art:'nonna',scope:'Oration 18 · 43 sections',
    note:'At the funeral of Gregory the Elder his son has a task for Basil, a question for the dead and a difficult few minutes with his mother. If you have time for only one story, [visit Nonna in the morning](#/read/nonna). If you have time for two, read [about her husband one Easter](#/read/death-of-his-father-11) first.',
    borrow:'The old English is good on the distinctions the son likes to draw and hard work when his comparisons run on. Read the whole in short stretches. To put it beside his three other funeral speeches in one volume, borrow Funeral Orations from the Catholic University of America Press. Read the one about Basil last. How much does he owe the dead man now that he can speak without him in the room?',
    editions:[
      ['nfDeath','The free 1894 volume. Begin at the foot of p. 254 with the editors on the year and the family.','page=328'],
      ['nfDeath','The two sickrooms and the crossing to Greece · pp. 263–264','page=337'],
      ['nonText','A revised copy in one scroll, with section 30 marked.',webText('The same miracle occurred in the case of my mother')],
      ['nfW','Read the translators’ notes at the foot, especially on the priest in his sickroom.'],
      ['nfGreek','Greek and Latin · from col. 985','page=499'],
      ['nfSearch','Search the Greek here, then check the printing. The final column is numbered 1044 in the scan.','PG35-1024'],
      ['nfFour','The contents list this as the fourth of the speeches by Gregory. The second part of the book is by Ambrose.']
    ]},
    'cappadocian-families':{title:'Families and Friends in Late Roman Cappadocia',by:'Raymond Van Dam',genre:'Commentary',art:'nonna',scope:'Study of two households · three parts',
      note:'For someone who wants to know more about the women in the lives of the three famous men. Begin with the middle section, Mothers and Daughters. Bring two accounts written by brothers, the [visit with the white loaves](#/read/nonna) and [the last evening with Macrina](#/read/macrina). What is each brother able to see from the bedside?',
      borrow:'Choose this for the chance to see two families over more than one generation. A reader who loses track of the names may prefer to read the review first. For the difficult years of the friendship between Basil and Gregory continue to the third part.',
      editions:[
        ['nfVan','Publication details and a description from the publisher at the National Humanities Center.'],
        ['nfReview','Limberis on the argument, including a reservation about the treatment of virginity.']
      ]}
  },
  guides:{[work]:guide}
} satisfies Batch
