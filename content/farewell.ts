import {s,webText,type Batch} from './batch.ts'
import {chapter,day,grec,seventh,speaker,ws} from './gregory-texts.ts'
import type {Citation,GuidePart,Reading} from './model.ts'

const work='last-farewell'
const title='The Last Farewell'
const sources={
  nvOr42:seventh(title,'Oration 42, pp. 385–395.'),
  nvGreek:grec('Συντακτήριος · The farewell','Oration XLII, cols. 457–492.'),
  nvTranscript:s(title,speaker,'Wikisource contributors. Transcription of the nineteenth-century English translation.',ws+'Orations_of_Gregory_Nazianzen/Oration_42','Free','English',day),
  nvOther:s('The Last Farewell in the Presence of the One Hundred and Fifty Bishops',speaker,'Browne and Swallow translation, revised by Kevin Knight for New Advent.','https://www.newadvent.org/fathers/310242.htm','Free','English',day),
  nvSoc:s('Church History · Book V','Socrates Scholasticus','Tr. A. C. Zenos, Nicene and Post-Nicene Fathers, second series, II, 1890. Revised by Kevin Knight for New Advent. See chapters 3 and 5–9.','https://www.newadvent.org/fathers/26015.htm','Free','English',day),
  nvSoz7:s('Ecclesiastical History · Book VII','Sozomen','Tr. Chester D. Hartranft, Nicene and Post-Nicene Fathers, second series, II, 1890. Revised by Kevin Knight for New Advent. See chapters 3, 5 and 7–11.','https://www.newadvent.org/fathers/26027.htm','Free','English',day),
  nvPoor:chapter('2 Corinthians 6','2corinthians/6'),
  nvFeet:chapter('Isaiah 52','isaiah/52'),nvApart:chapter('Galatians 2','galatians/2'),
  nvCrown:chapter('1 Thessalonians 2','1thessalonians/2'),nvDark:chapter('Exodus 10','exodus/10'),
  nvFather:chapter('Isaiah 63','isaiah/63'),nvLocust:chapter('Joel 1','joel/1'),
  nvRoof:chapter('Psalm 129','psalms/129'),nvHost:chapter('Exodus 12','exodus/12'),
  nvBones:chapter('Ezekiel 37','ezekiel/37'),nvTent:chapter('Isaiah 54','isaiah/54'),
  nvWater:chapter('Judges 7','judges/7'),nvStool:chapter('Isaiah 66','isaiah/66'),
  nvStones:chapter('Isaiah 62','isaiah/62'),nvTrust:chapter('2 Timothy 1','2timothy/1'),
  nvLamb:chapter('Genesis 22','genesis/22'),nvNear:chapter('James 4','james/4')
}
function passage(a:number,b:number,pages:string,minutes:number,lead:string,cue:string,...references:Citation[]):Reading{
  return {source:'nvOr42',work,local:['farewell',a-1,b-1],anchor:'page='+(74+parseInt(pages)),
    span:'Oration 42 · '+(a===b?'Section '+a:'Sections '+a+'–'+b)+(pages.includes('–')?' · pp. ':' · p. ')+pages,minutes,lead,cue,references}
}
const account='Who is listening?'
const confession='What the people know'
const release='A request for leave'
const parting='The people who stay'
const guide:GuidePart[]=[
  {movement:account,title:'The witnesses',
    reading:passage(1,2,'385–386',5,
      'Gregory gave up the bishop’s chair in Constantinople in 381. On the page he faces the assembled bishops and his own congregation. The old editors take us straight into the council. Jean Bernardi argues that the speech was written later, back in Cappadocia. Try to hear what a man might still want to say two years after leaving.',
      'Begin with the beauty of the visitors’ feet. Stop where people are close enough to touch but can hardly see each other.',
      ['nvOr42','How the older editors set the scene · p. 385','page=459'],['nzGain','Bernardi’s case for 383, reported on p. 114'],['nzBernardi','The critical edition of both speeches']),
    pause:'What can a congregation say on a bishop’s behalf that a bishop could never say for himself? Look for the moment he turns to the people.'},
  {movement:account,title:'The God who left us',
    reading:passage(3,3,'386–387',4,
      'The prayer begins with abandonment. It becomes a furious account of successive rulers and churchmen. Gregory can take pleasure in the death of an enemy. Keep the sound of it in mind for his claim to gentleness later.',
      'Read the single section, through the locusts, the fire and the water. Notice a second account of why all this happened before the end.',
      ['nvOr42','The editors identify Julian behind the name of a Babylonian king · p. 386','page=460'],['nvOr42','Valens · continuation on p. 387','page=461']),
    pause:'What difference does it make to call the same suffering a punishment or a test? Which of those words would you dare use of someone else’s loss?'},
  {movement:account,title:'No one blesses a rooftop',
    reading:passage(4,6,'387–388',6,
      'Think of a handful of dry grass growing above the street. Then watch the handful grow into a harvest while the preacher changes occupations. There is one point at which Gregory almost withdraws a prophecy.',
      'Follow the farmer into the valley of bones. Read through the last sentence about God and a creature.'),
    pause:'Is he arguing that growth proves a church right? Take the question with you. He is about to need an argument that will hold for a church of three.'},
  {movement:account,title:'A church in the open air',
    reading:passage(7,9,'388–389',6,
      'Gregory imagines what he might hear from God. Between the two little phrases about seeming to hear, voices from Scripture and the preacher’s own argument pass into one another. You can hear the stakes of a tent being driven into the ground.',
      'Read to the birds settling in the tree. Listen in the middle for a sentence about the wealth of the poorest person.',
      ['nvSoz7','How an emperor came to decide who had the buildings · VII.5',webText('The emperor sent to command Demophilus')]),
    pause:'If a church really can meet under the sky, what might it still mean to be turned out of the building? Try answering for both groups in the dispute.'},
  {movement:confession,title:'A little cloud of ink',
    reading:passage(10,13,'389–390',6,
      'The bishop invites his judges to look out over a great city and then to examine the people at close quarters. As he comes to his own conduct, a small sea creature enters the argument.',
      'Read from the presentation of the people to the distinction between good words and the Word. Stop before the deep water.'),
    pause:'Gregory knows that a personal attack can buy time when an argument is failing. Return to [his account of the emperors](#/read/last-farewell-2). How far does he keep his own rule?'},
  {movement:confession,title:'An inscription anyone can read',
    reading:passage(14,15,'390',5,
      'Some of the people who know most are quiet. Then the whole congregation becomes a public statement of faith. Take care at the start of section 15. The Greek says that one of them would sooner be parted from this life than part one of the three from the Godhead. The printed English makes it sound as if someone else’s life were at stake.',
      'Read the three kinds of water. At the end of section 15, go back to “without beginning” and try the paragraph again with the names Father, Son and Spirit in mind.',
      ['nvGreek','Greek and Latin at the turn of the sentence · cols. 475–476','page=256']),
    pause:'If you could read the faith of a church by looking at its people, which word of the creed would be clearest to a stranger?'},
  {movement:confession,title:'A place for another word',
    reading:passage(16,18,'390–391',7,
      'Listen to the man who has strong views about words say when another church may use a different one. Then listen to the limit he puts on our questions. There are two quite different ways of failing to understand something.',
      'Start with the two opposite dangers. Read to the question of which side Gregory is standing on.'),
    pause:'When he gives his opponents the words they want, what question does he still have to ask them? Is there a dispute in which you have never found out what the other person means?'},
  {movement:release,title:'The second storm',
    reading:passage(19,20,'392',5,
      'Samuel is prepared to give back an ox if anyone can show he has taken one. Gregory calls on Samuel as a witness to his own conduct. Then, with an extraordinary change of direction, he presents the bill for his own work.',
      'Begin at the end of the defence. Read through both storms, the one outside the boat and the one inside it.',
      ['sySamuel','The people get to answer Samuel · 1 Samuel 12.3–4','09012003'],['nvGreek','The appeal to his grey hair, missing in the English · col. 481','page=259']),
    pause:'He wants his listeners to obey him one last time by finding another teacher. What might the people be afraid of if they say yes?'},
  {movement:release,title:'Whose name will we shout?',
    reading:passage(21,22,'392–393',5,
      'The race is on. Gregory has a whole party of churchmen unharnessing themselves to run for the other side. He can hear them neigh. Pay attention to the pronoun he uses.',
      'Read both sections to the misunderstanding at Pentecost. Look for the kind of freedom that obscurity brings.'),
    pause:'Try to name one person whose defeat you would find it hard to distinguish from a defeat for the truth.'},
  {movement:release,title:'What did we win?',
    reading:passage(23,24,'393–394',5,
      'The change of government has given the injured party power. Gregory can imagine an exacting question from people who have lost homes, property and friends. What has he done with it? Listen for the point at which he answers in his own voice.',
      'Begin with the list of charges. Continue past the horses and the splendid carriage to the people who taught the crowd what to want.',
      ['nvGreek','Section 23 · The question about fear · col. 485','page=261'],['nvGreek','Section 24 · Who trained whom? · col. 488','page=262']),
    pause:'If you had been driven from your house, what would you need to know before going back? How much of that need has Gregory answered?'},
  {movement:parting,title:'A letter of discharge',
    reading:passage(25,25,'394',2,
      'A soldier leaving service would like a good report. Gregory tries to sound indifferent to what his will say. Then a question about the next bishop breaks in.',
      'Read to the moment when he gives the others a little time to prepare their own speeches.',
      ['nvSoz7','The successor who came to collect letters · VII.8',webText('A certain man of Tarsus')]),
    pause:'Who will find the courage to disappoint the people? Why is that the one thing he asks of his successor?'},
  {movement:parting,title:'The railing',
    reading:passage(26,27,'394–395',5,
      'Anastasia is the church where Gregory’s community worshipped. His goodbyes take in the furniture, the people taking notes, the pressure of the crowd against the railing. Read slowly enough to hear the turn from the eyes of the poor to the people who looked after him.',
      'Take the farewell all the way to the last blessing. If you have another minute, return to the two wishes Gregory addresses to the Trinity.',
      ['nvGreek','Section 26 · The eyes of the poor · col. 489','page=263'],['nvGreek','Sections 26–27 · Pens, city, angels and Trinity · col. 492','page=264']),
    pause:'One of his last requests is for news. What would have to be going on in Constantinople for somebody to sit down and write the letter he hopes for?'}
]


export default {
  sources,
  books:{[work]:{title,by:speaker,genre:'Own words',art:'naz',scope:'Oration 42 · all 27 sections',
    note:'A bishop would like leave to go home. He can swear he has taken no money for himself. He can explain how the Son is the Beginning. What is he going to say to the people who thought the change of emperor would allow them to punish the men who drove them out? For one evening, start with [the two storms](#/read/last-farewell-8), listen to [the charges](#/read/last-farewell-10), then wait with him at [the railing](#/read/last-farewell-12).',
    borrow:'Read the whole speech here, with the Greek beside six sections. Browne and Swallow can be difficult. See the notes at sections 15 and 20 before relying on the English there. If you have French, look for Jean Bernardi’s edition. Read his argument about the occasion and compare the two bishops in this volume, Gregory speaking about himself and Gregory speaking about [his friend Basil](#/books/praise-of-basil).',
    editions:[
      ['nvOr42','Open p. 385 for the editorial introduction and the first question.','page=459'],
      ['nvGreek','Greek with a Latin translation. The speech begins at the top of col. 457.','page=247'],
      ['nzBernardi','A critical text and French translation in Sources Chrétiennes 384.'],
      ['nzGain','On a farewell that may never have been delivered. See the second paragraph of the review.'],
      ['nvOther','A continuous English copy. The difficulty at the start of section 15 persists here.',webText('One concise proclamation')],
      ['nvTranscript','The English transcription used here, with corrections against the printed volume.']
    ]}},
  guides:{[work]:guide}
} satisfies Batch
