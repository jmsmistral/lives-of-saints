import {webText} from './batch.ts'
import type {Citation} from './model.ts'

type Notes=Record<number,[title:string,note:string,sources?:Citation[]]>
const other=(n:string,page:number):Citation=>['doAmple','Compare Ampleforth · '+n,'page='+page]
const greek=(n:number,where:string):Citation=>['do88','PG 88 · '+where,'page='+n]
const verse=(id:string,title:string,anchor:string):Citation=>[id,title,anchor]
const authority:Citation=['prSafetyO','OCA · Abuse in Family and Society',webText('Positions of authority in family and society')]

export const gazaNotes:Notes={
  0:['Whose dead?','One disconcerting phrase. What has gone dead in me, while I have been watching my neighbour? “Study” at the beginning suggests turning the old men’s words over and over. His listeners are already doing something like it with what the visitor said. He would change the material on which they practise.',
    [greek(887,'col. 1685'),other('Section 69',1)]],
  1:['What was wrong with his prayer?','In Luke the comparison begins early. Dorotheos lets the Pharisee say a surprising amount before he finds fault. It is only when the man can point to an actual person that the beam drops into place. Luke’s own opening gives the reader another place to look for the trouble.',
    [verse('doBeam','Luke 6.41–42','50006041'),verse('doPharisee','Luke 18.9–14','50018009'),other('Section 70',1)]],
  2:['Can a forgiven person be comfortless?','In [the story about Isaac of Thebes](#/read/gaza-isaac) the angel bars the way into a cell. Here he brings the very person whose fate is at issue. The elder is unnamed. The account goes on long after the angel has left. Take particular care over the difference between what the elder has been promised and what he can feel. His inability to feel forgiven does not undo the forgiveness.',
    [greek(888,'col. 1688'),other('Section 71',2)]],
  3:['There are two buyers','At the beginning God alone knows enough to judge even one person. How far does the speaker himself keep to this when he tells us all he thinks he knows about a woman of the theatre? He never questions the first buyer’s right to own a child either.\n\nThe argument turns on what each girl could be held responsible for in later life. Neither can be blamed for being bought or for any abuse done to her. Their lives outside the choices imagined for them are lost to us.',
    [greek(889,'col. 1689'),other('Sections 72–73',2)]],
  4:['A small word before righteousness','He nearly says it. How much of the man’s costly resistance to a wrong have we been able to see? Read on to the explanation in terms of God’s mercy. The possibility that God has already been at work in someone’s repentance leaves the injured person free to tell the truth about the injury.',
    [greek(889,'cols. 1689–1692'),other('Section 74',3)]],
  5:['Who is being given a drink?','The first sentence is difficult. For dealing with one’s own defects we follow the Latin “cut away”. The Greek as printed might suggest stumbling. The murky draught is from the Greek of Habakkuk, with a small change of wording. See what the man pouring it hopes to see. Dorotheos gives the cup to the person who listens to a story. What happens to the listener’s sight?',
    [greek(890,'col. 1692'),['doLxxUK','Habakkuk 2.15 · Greek','V15'],['doLxx','Compare verse 15 in English',webText('the thick lees of wine')],other('Section 75',3)]],
  6:['Whose hand does he take?','“Covers” first sounds like a description of love. By the end a bishop is literally sitting on a hiding place. Compare [the other account](#/read/gaza-ammonas). There the searchers intend to drive the man out. Here Dorotheos adds the effect on the man’s heart. How much can either teller know about the woman?\n\nStopping a crowd from punishing someone is intelligible. Making a rule of secrecy out of a story like this could put someone in terrible danger. Read [the chancellor on investigations](#/read/gaza-sheep).',
    [verse('doCover','1 Peter 4.8','68004008'),verse('geGain','1 Corinthians 13.5–7','54013005'),verse('dvJames','Compare James 5.20','67005020'),other('Section 76',4),authority]],
  7:['Two congregations in one sentence','“Members of one another” comes from Romans. The suffering comes from the first letter to Corinth. Paul goes straight on to say what happens to everyone when one member is honoured. Read that into the monastery too. Who could be honoured there today?\n\nThe Greek says to seal the wound and to give something holy. We have made the sign of the cross explicit. For the “head” the printed Greek is difficult. We follow the Latin and the instruction to take charge a little further down.',
    [verse('scilLove','Romans 12.5','53012005'),verse('anCor12','1 Corinthians 12.26','54012026'),greek(892,'col. 1696'),other('Section 77',5)]],
  8:['The second movement','The point of the compasses and the centre share a word, kentron. Follow a single radius and two things happen. Then Dorotheos reads the whole figure the other way about. He is quite prepared for love of one’s neighbour to be the road to God.\n\nThe diagram has limits. Drawing nearer in love need not involve physical proximity. A person can need a great deal of distance from another person in order to live.',
    [greek(892,'col. 1696'),other('Section 78',5),['doTaize','Taizé · Humility and Communion']]],
  9:['What can an elder give him?','It looks like a request for information, but he has the information already. Dorotheos understands the origin of a thought to matter even when its content is identical. Does he also want someone to share responsibility for his decision? Listen for the rather tender last exchange about a line in Acts. To go looking for pain in order to fulfil that line might itself be a mistake.\n\nThis is his account of one relationship. It gives a director no licence to speak for God or to call every disagreement demonic.',
    [greek(885,'col. 1681'),verse('doActs','Acts 14.21–22','52014021'),authority]],
  10:['The one thing we know','She is carrying water. Everything else comes from him. In the Greek it is his logismos, his thought, that supplies him with a complete account of her. He calls this kind of invention a lie before it has even been uttered. Try setting her beside [the two buyers](#/read/gaza-girls) in his own teaching.',
    [greek(913,'col. 1717')]],
  11:['What the cook knew','There is no name, no office, no account of the relationship. Dorotheos need not give orders. The man knows what he likes. The dependence of the reader upon him comes out almost by accident.\n\nNotice the two lights. Lychnikon is the office at the lighting of the lamps. Lychnos is the lamp he lights himself. When [Macrina’s brother](#/read/macrina) watches her in the evening, what tells him that she too is taking part in that prayer?',
    [greek(917,'col. 1725'),['doVita','The reading desk in the OCA account',webText('When I sought worldly knowledge')],['doEduPdf','Champion on the student · pp. 15–17','page=26']]],
  12:['The helpers he almost worshipped','A word for reverence does double duty here. The second time, the “almost” lets us hear a stronger sense. He has enough humour to recognise what he must have sounded like when he thanked the brother so well and went straight back to sleep. The distress that followed was real too.\n\nIn [the story of his young assistant](#/read/dositheos-6), nobody even wakes the boy until two parts of the vigil have passed. The other monks notice. How might they have received a request to get him up?',
    [greek(926,'col. 1744'),['dos389','Life of Dositheos · Section 16']]]
}

export const twoEldersNotes:Notes={
  0:['How long did it last?','Here the last thing we hear is a warning for the future. [The story in the talk](#/read/gaza-angel) leaves us with the rest of a man’s life to think about. The resemblance is striking. It does not tell us which version Dorotheos knew or whether he meant to identify his elder with Isaac.',
    [['sayingsOriginal','Isaac of Thebes 1 · col. 240','page=125']]],
  1:['In or under?','In the Greek of this saying she is hidden in a pithos, a great storage jar. In [Dorotheos’s account](#/read/gaza-jar) she is underneath it. The hand is in both. The version here leaves us to imagine the effect of the bishop’s words. See also [a modern Orthodox response](#/read/gaza-sheep) on protecting people from harm.',
    [['sayingsOriginal','Ammonas 10 · the last lines in col. 124','page=67'],authority]]
}

const ru=(n:number):Citation=>['doRus'+n,'Russian · question '+n]
const sl=(n:number,p:number):Citation=>['do1852small','Slavonic · question '+n+', p. '+p,'page='+(p+21)]
const doctor:Citation=['doArticle','Modern numbering in notes 115–118','page=22']

export const correspondenceNotes:Notes={
  0:['Who comes to the monastery?','The sick come in from outside. John allows for the conversation that the work requires and even a question about buying something. What might a sick person need to say that the monk would find hard to hear in this brusque exchange?\n\nThe abba is the head of the monastery. This first question starts on the very last line of a page. The next printed page is 241.',
    [sl(312,240),ru(310),doctor]],
  1:['Giving and getting','An odd pair of words to put alongside trying to please people. A favour can make a creditor of you or put you in somebody’s debt. But think of what the Samaritan gives and of what he undertakes to pay. Which way will the young monk turn now?\n\nJohn has joined two Gospel passages and read the closing lines from Ephesians in reverse order.',
    [ru(311),verse('gregoryTravel','Luke 10.36–37','50010036'),verse('perMother','Matthew 12.7','48012007'),verse('doDays','Ephesians 5.16–17','57005016')]],
  2:['Does this settle the timetable?','The elder finds it impossible to name an hour in which one could safely dispense with humility. That leaves quite open what the timetable should be. For that read [the question about going to church](#/read/gaza-psalms). The paper edition here joins together two letters of Paul in the words about grieving with someone.',
    [ru(312),verse('scilLove','Romans 12.15','53012015'),verse('vatPeace','1 Thessalonians 5.11–14','60005011')]],
  3:['What was the interruption?','A modern account pictures hospital staff knocking on the door to consult Dorotheos at his prayers. Here he says he has found time to sit in his cell and monks and lay friends come by. If he stays out of sight, the sick lose his help. He is trying to work out how to have a few minutes to himself and get his work done. Notice the bodily language with which John answers him.\n\nThe letter is unusually hard on friendship. Compare [another reply from John](#/read/gaza-psalms) before deciding how literally to take his words about a substitute.',
    [sl(315,242),ru(313),['doroJ','Nam on letter 316 · p. 9','page=9'],verse('perBride','2 Corinthians 11.29','55011029'),verse('doPrison','Hebrews 13.3','66013003')]],
  4:['What if he still has doubts?','John finds a way of giving an ungrudging yes and a courteous no. Both depend on being sure of the other person’s need. Go back to the opening question. Is that quite the difficulty the young man has described?',
    [ru(314),sl(316,243)]],
  5:['Oil and flour','The alternative to books would still involve making remedies. It is the book learning which worries him. Set this beside [how he used to read](#/read/gaza-reader). His elder has an unexpected name for the work to which that reading might lead. It will occupy the place that weaving or plaiting might occupy in another monk’s day.\n\n“Who puts to death and gives life” comes from the song of Moses. The elders’ language about God and the remedies they knew belong to a historical exchange. It would be dangerous to use it to direct anyone’s treatment.',
    [sl(326,247),ru(324),verse('doHealing','Deuteronomy 32.39','05032039'),doctor]],
  6:['First the patient','Barsanuphius has nothing here about how to tell a patient that something has gone wrong. He is answering the man who fears that a mistake means he has preferred his own will to God’s. Look at the precise point at which the elder thinks that fear could be justified. The correction may come from someone with experience. No special spiritual authority is required.\n\nIn the same answer he borrows a line from John. How many years should there be between the putting out of leaves and the bearing of fruit?',
    [sl(327,248),ru(325),verse('doPower','Ephesians 6.10','57006010'),doctor]],
  7:['A pronoun at the end','Read the last sentence of the question against the last sentence of the answer. To whom are all things possible? Barsanuphius quietly drops one person from the list. He makes a very large claim to know another person’s good, all the same. The story of [Dositheos when he fell ill](#/read/dos-prayer) offers another way into this question about remembrance.',
    [ru(326),verse('doGod','Matthew 19.26','48019026'),['do1852small','The marginal references in this reply · p. 249','page=270']]],
  8:['What might the patient have heard?','Metanie is a bow from the waist according to the note at the foot of p. 251. John knows the danger of a splendid apology which draws attention back to the person making it. His fear that an angry man would take the bow as an admission leaves another possibility unattended to. A man may have walked out with a quite just grievance. Compare [the way Dorotheos is said to have treated a young carer](#/read/dos-again) after an outburst.',
    [ru(330),sl(332,251),authority]],
  9:['The brothers know','For the “holy offering” the Slavonic has Proskomidia. Dorotheos wants to join his community in worship. The elder takes up the word “know” from the question and gives permission in a very few words. Read the much longer answer [about leaving someone else in charge](#/read/gaza-cover).\n\nHere we can check the name of the questioner too. Turn one leaf in the scan. A note under question 337 marks the end of the questions of Saint Dorotheos.',
    [ru(331),sl(333,252),['do1852small','Attribution · foot of p. 253','page=274'],['doOptina','The translation and print history']]]
}
