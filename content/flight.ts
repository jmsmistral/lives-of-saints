import {s,type Batch} from './batch.ts'
import {chapter,day,speaker,ws} from './gregory-texts.ts'
import {greek35,room} from './nazianzen-family.ts'
import type {Citation,Special} from './model.ts'

const work='flight-to-pontus'
const title='In Defence of His Flight to Pontus'
const sources={
  npDefence:s('Oration 2 · '+title,speaker,'Tr. Charles Gordon Browne and James Edward Swallow, 1894. Revised by Kevin Knight for New Advent. Introduction and numbered text.','https://www.newadvent.org/fathers/310202.htm','Free','English',day),
  npFull:s('Oration 2 · '+title,speaker,'Wikisource transcription of Browne and Swallow, with introduction and notes.',ws+'Orations_of_Gregory_Nazianzen/Oration_2','Free','English',day),
  npGreek:greek35('Oration 2 · The defence','Cols. 407–514. See PDF pp. 210–263.'),
  npSearch:room('Oratio II · Apologetica','cols. 407–514','https://mignereadingroom.org/PG/35/oratio_02_apologetica/407-514'),
  npSC:s('Discours 1–3',speaker,'Introduction, critical text, translation and notes by Jean Bernardi. Sources chrétiennes 247, Cerf. Publisher lists April 2006, 288 pp. ISBN 9782204012669.','https://www.editionsducerf.fr/librairie/sc-247-discours-1-3/','Purchase','Greek and French',day),
  npIsaac:chapter('Genesis 27','genesis/27'),npYoung:chapter('Jeremiah 1','jeremiah/1'),npSlow:chapter('Exodus 4','exodus/4'),npPath:chapter('Proverbs 4','proverbs/4')
}
function reading(title:string,a:number,b:number,span:string,pages:string,minutes:number,lead:string,cue:string,note:string,...references:Citation[]):Special{
  return {person:'gregory-nazianzus',title,note,
    reading:{work,source:'nvFlight',local:['naz-flight',a,b],span:'Oration 2, sections '+span+' · p'+(pages.includes('–')?'p':'')+'. '+pages,anchor:'page='+(74+parseInt(pages)),minutes,lead,cue,references}}
}
export default {
  sources,
  books:{[work]:{title,by:speaker,genre:'Own words',scope:'Oration 2 · 117 sections · six selections here',
    note:'What would be lost if a man who wanted to pray had to become a priest? Gregory has been ordained by his father, left for Pontus and come back. The defence he writes for the people of Nazianzus in 362 runs to more than a hundred sections. Most of it is about the dangers of taking care of other people. Then in one sentence he tells them how much he missed them.',
    borrow:'For the words at the two ends of this argument read the first three orations together in Bernardi. For the continuous English, use New Advent, or the scan for the original translation and notes. Compare [the later poem](#/read/gregory-poems-7). Notice where the friend is in the second account.',
    editions:[
      ['npDefence','All 117 sections. With a short explanation of the occasion. The scenes of address do not establish that he spoke the whole text aloud.'],
      ['nvFlight','The 1894 print. The first words are low in the right column on p. 204.','page=278'],
      ['npFull','The same edition, with links to the editors’ biblical references.'],
      ['npSC','For the Greek with apparatus and a French translation. Read 1 on Easter and 3 on those who did not come as well.'],
      ['npGreek','The older Greek with Latin beside it. Start with the title in col. 407.','page=210'],
      ['npSearch','To look for a word in the Greek. Check the accents in the scan.']
    ]}},
  extras:{
    'flight-priest':reading('The sound of a sudden noise',0,2,'6–8','206–207',6,
      'His father, the local bishop, has ordained him a priest. Gregory has run away to his friend Basil and now he must explain himself. His defence opens with the admission that he has been beaten. Here he describes the life he thought he had already promised to God.',
      'Take the long first sentence of section 7 at a walk. Wait for light to be added to light. In section 8 the tone changes.',
      'Can the love of a solitary life survive discovering that it puts you in a good position to despise other people? Read [what Gregory thinks he would have to know about each of them](#/read/flight-cure) if he stayed.',
      ['nvFlight','The opening claim · Section 1, pp. 204–205','page=278'],['npSC','For the year and the occasion.']),
    'flight-cure':reading('When it would be kinder to lose',3,8,'29–34','211–212',7,
      'Here is one reason to hesitate before taking pastoral charge of anyone. Gregory thinks of giving advice as a kind of medicine. The image gives the adviser considerable power. Watch for suggestions of public shaming and feigned anger. These are dangerous ways to treat a person, especially someone in your care.',
      'Begin with the different kinds of people. At the tightrope, ask how many lives depend on the balance of one man. Stop when Gregory names the true Shepherd.',
      'Who could tell the priest if the correction had done harm? The teacher’s willingness to be beaten by his pupil acquires a curious weight when you remember that [Gregory began by conceding defeat](#/read/flight-parents).',
      ['npPath','Turning neither way · Proverbs 4.25–27','24004027'],['sy1Peter','The chief Shepherd · 1 Peter 5.1–4','68005004']),
    'flight-parents':reading('A walking stick for two people',9,10,'102–103','224–225',4,
      'The man who ran away has spent nearly all his defence explaining how difficult it is to be a priest. Now he must give his reasons for coming back. His father is the bishop, Gregory. His mother is [Nonna](#/lives/nonna). Listen for the names of a much older couple.',
      'Read the two short sections together. Stay for the moment when Gregory corrects what he has just said about giving up philosophy.',
      'First comes the wish to see one another. Then a prior engagement. If duty had been enough to bring him home, why tell the people of Nazianzus they were loved? His [third reason](#/read/flight-jonah) takes much longer to explain.',
      ['nzTimes','What there is time for · Ecclesiastes 3.1–8','25003001']),
    'flight-jonah':reading('A prophet proved wrong',11,16,'104–109','225–226',8,
      'Was there once someone else who ran away? Gregory remembers Jonah, sent to a city with news of its destruction. Here are two attempts to account for his flight. The second reads a story of Israel losing God’s favour into a book which says no such thing. Listen also to Jonah’s own explanation in chapter 4.',
      'Follow Gregory as far as his promise to write about this again. Look for the point where he gives credit to a teacher.',
      'At Nineveh, the warning we might consider discredited by events turns out to have done everything its speaker wanted. Does the same thing happen [when a priest warns himself](#/read/flight-fears)?',
      ['nvLots','The direction of travel · Jonah 1.3','40001003'],['syNine','What was threatened and what happened · Jonah 3.4–10','40003004'],['avJon','The explanation Jonah offers · Jonah 4.1–3','40004002'],['nnRom','Has God rejected his people? Romans 11.1','53011001']),
    'flight-fears':reading('Two fears with a man between them',17,21,'110–114','226–227',6,
      'The young priest has told the story of Jonah to the people he left. Even if it were possible to excuse that prophet, could anyone excuse Gregory? He thinks he hears the words God might have for someone who abandoned a flock. This is how he weighs a decision of his own. No one else can use it to demand compliance.',
      'Read through the two pairs of people who had very different answers ready for God. Who if anyone was right to hesitate?',
      'In section 113 Gregory can think of no help for a man who refuses. In the very next section he remembers two people who were afraid, and the help they were given. [What happens to his own fear?](#/read/flight-return)',
      ['nzOil','Among the baggage · 1 Samuel 10.22','09010022'],['npSlow','Moses and his difficulty with words · Exodus 4.10–16','02004010'],['taIsa','The readiness of Isaiah · Isaiah 6.8','29006008'],['npYoung','The youth of Jeremiah · Jeremiah 1.6–9','30001006']),
    'flight-return':reading('You have me',22,24,'115–117','227',5,
      'Hear the end of Gregory’s defence. There is still an “if” in it. Notice how the people addressed come one after another into view. First the pastors, then the people as a whole, then one man.',
      'Read to the Amen. In the prayer notice whose hand will be holding whose.',
      'His father can ordain him. He cannot say these words for him. Turn to the end of [the speech Gregory made when he had to leave a congregation](#/read/last-farewell-12). What can he promise them then?',
      ['syPs107','The assembly and the elders · Psalm 107.32','23107032'],['nvAge','A father’s blessing · Sirach 3.9','28003009'],['ngAssembly','Firstborn · Hebrews 12.22–23','66012023'],['nzMouth','A right hand · Psalm 73.23–24','23073023'])
  }
} satisfies Batch

export const flightNotes:Record<number,[string,string,Citation[]]>={
  0:['Two things promised','He promised God a life of quiet. To his parents he promised [a support for their old age](#/read/flight-parents). Ordination might seem an excellent way of keeping the second promise. It puts the first beyond his reach. In the poem [he remembers going to Basil](#/read/gregory-poems-7).',
    [['nvLife','Lines 337–355 · the one man who could help','page=533']]],
  1:['The work of a mirror','Light added to light. If purity were the final purpose of his retirement, he might as well shut the door and sit in the dark. What he most desires is that the life of another be visible in him. In the Greek, listen to the two participles ὂν and γινόμενον, being and becoming. You can already be the mirror and still have to become it.',
    [['npGreek','The mirror at the foot of col. 413, continued in 416','page=213'],['nzVeil','Being transformed · 2 Corinthians 3.18','55003018'],['geGain','Two ways of seeing · 1 Corinthians 13.12','54013012']]],
  4:['Who knows?','The witnesses are the people whose sufferings were in question, ὧν καὶ τὰ πάθη. Before judging which kind of help to give, imagine asking one of them to describe the last help they received.',
    [['npGreek','The witnesses in the last lines of col. 437','page=225']]],
  5:['In secret','The word translated “sympathy” is συμπάθεια, a sharing of feeling. It can matter, all one’s life, that a person who was right about one’s fault chose to speak of it in private. This is a different question from asking someone who has suffered harm to keep quiet about it.',
    [['npGreek','Near the end of section 31 · col. 440','page=226'],['scM18','The first approach · Matthew 18.15','48018015']]],
  6:['A choice of performances','The adviser who thinks he can safely simulate despair may be very much mistaken. The person who receives it has no access to the private reservoir of hope. There is a better question here for someone who habitually corrects others. When did you last see something quite clearly and decide to let it pass?',
    [['nvFlight','The sequence in full, from the different patients to the tightrope · pp. 211–212','page=285']]],
  10:['The word he nearly gave up','For “stay” he has βακτηρία, the stick you lean on to walk. For “philosophy” he means the disciplined life of someone who loves wisdom. With one small revision to his sentence he has made the willingness to be mistaken for a man with no interest in philosophy the first exercise of a philosopher. His mother taught him the faith. He may learn to practise it by [giving her an arm](#/read/gregory-poems-6).\n\nThen Jacob in a disguise, with a meal for his father. You can go to very great lengths indeed to secure a father’s blessing. See [what Gregory finally asks for](#/read/flight-return).',
    [['npGreek','The staff of old age and the correction · col. 504','page=258'],['npIsaac','The goatskins and the meal · Genesis 27.16–25','01027016'],['nvFlight','For the double “that” see p. 225, left column','page=299']]],
  13:['Who wanted to be believed?','If the city believed Jonah, the people would change their lives. If they did, his prediction would never come true. Gregory can imagine a man who cares so much for the credit of prophecy that he would rather say nothing. Which reputation would be injured by the failure of this prophecy, Jonah’s or God’s?',
    [['syNine','God sees a change · Jonah 3.10','40003010']]],
  15:['Already there','At the far end of the sea the psalmist finds that a hand is already there to hold him. Stay with the movement from pursuit to support as Gregory returns to the image of a hand in [the last prayer](#/read/flight-return).',
    [['taNight','On the wings of dawn · Psalm 139.9–10','23139009']]],
  16:['What the prophet said','Gregory turns a place name into an allegory of lost joy. He also adopts a teacher’s account of a transfer of prophecy from Israel. In Jonah the prophet knows from the beginning that God is merciful. There is nothing in that confession to imply that mercy for Nineveh must be paid for with the loss of God’s gifts to Israel. Read Paul on the permanence of those gifts. Gregory will return to Jonah with [a different purpose in Constantinople](#/read/gregory-poems-34).',
    [['avJon','He knew even at home · Jonah 4.2','40004002'],['nnRom','The gifts and the call · Romans 11.29','53011029']]],
  21:['Two pairs','Were the biblical stories examples to be imitated, how would one choose between the examples? There is an act of worship in the hesitation of one man and in the readiness of another. The possibility of recognising both seems to give Gregory some room to move.',
    [['nvFlight','The fear and the examples · pp. 226–227','page=300']]],
  22:['What the reasoning needed','Time, χρόνος. He had all the arguments on both sides, including some he thought decisive, and still it took time. Between the words of obedience and the final request the little “if” allows him to leave the judgement of his conduct to another.',
    [['npGreek','Iron and time · col. 512','page=262']]],
  23:['From you all to you','“Here am I” is a good way of hearing Isaiah again. But notice ἔχετε, ἔχετε, ἔχεις. You have me, you have me, you have me. The third time he says it the verb has changed from plural to singular. He stands before his father. One more singular follows. You have my obedience. Give me the blessing.',
    [['npGreek','The change of address · col. 513','page=263'],['taIsa','The different reply in Isaiah 6.8','29006008']]]
}
