import {webText} from './batch.ts'
import type {Citation} from './model.ts'

const bible=(id:string,label:string,verse:number,phrase:string):Citation=>[id,label,verse+webText(phrase)]
const leaf=(n:number,label:string):Citation=>['blLakePdf',label,'page='+(62+n)]
const page=(n:number)=>leaf(n,'Lake · p. '+n)

// The position is a row of the reading copy. The two Roman numbers in the
// print are book and chapter. Arabic numbers begin again with each chapter.
export const lyonNotes:Record<number,[string,string,Citation[]?]>={
  0:['The wars of a historian','Read the sentence about the other historians as a promise. When we have finished this account we ought to be able to say what a victory looks like. Keep a finger on the thing about the collection. Eusebius will mention it again at the end.',
    [['blNPPdf','McGiffert’s Prolegomena · the lost collection, pp. 30–31','page=44']]],
  2:['A very short address','Citizenship will matter a great deal in the story that follows. The people writing are content to describe themselves as staying for a while in these two towns. Some people who live there will turn out to have very close ties with the places to which the letter is going. Look for Attalus and Alexander.'],
  3:['A borrowed ending','Beginning with the verb “prove”, try reading the last words as a quotation. In Romans the comparison is made in the first person. Here the writers can point to people they know. Read on in Paul to find out who else is waiting.',
    [bible('anRom','Romans 8.18–25',53008018,'I consider that the sufferings of this present time')]],
  5:['The old man and the young one','Look for the words Luke uses about the parents of John the Baptist. Elizabeth drops out of sight and the description fits a young man who makes a scene at a hearing. The letter says that he was and is a disciple. Lake takes this quite seriously as a way of speaking about someone who has died. There is no account here of the manner of his death.',
    [bible('blEcho','Luke 1.5–7',50001006,'Both were righteous in the eyes of God'),leaf(411,'Lake · notes 1–3')]],
  6:['Premature birth','They will keep trying out this comparison. If people were born at the wrong time, or even born dead, what could the other members of their family possibly do for them? Wait for the passage about the mother in I.45.'],
  7:['Two names from the theatre','Thyestes was fed his children without his knowledge. Oedipus married his mother. The names here are a way of saying what the writers are unwilling to spell out in their letter. The words about service to God come from the long farewell of Jesus to his friends.',
    [leaf(413,'Lake · note 1'),bible('blFestival','John 16.1–4',51016002,'when everyone who kills you')]],
  8:['Two words in the last lines','Find Χριστιανή εἰμι near the foot of [the Greek page](#/art/lyon-confession). The ending of the first word tells you that it is a woman speaking. Lake lets us hear it. A little higher up are two remarkable words about the men who tortured her. They are made to confess defeat (ὁμολογοῦντας) and to bear witness (μαρτυρεῖν).',
    [page(414),bible('xeniaCor','Compare 1 Corinthians 1.26–29',54001027,'God chose the weak of the world')]],
  9:['The next answer','Can you spot the difference? Χριστιανός εἰμι. Now it is a man speaking, even though in English Lake gives us only “I am a Christian”. We are expressly told that Sanctus actually spoke the words in Latin. This notice makes it worth asking what languages lie behind the other speeches.',
    [page(416)]],
  10:['The beast has swallowed her','Keep the devil’s confidence about Biblis in mind when you get to the end of the second chapter. For once the imagery of beasts will help explain what it means to get a friend back.'],
  12:['If you are worthy','Pothinus has been put on trial. It takes him only a few words to raise the question of the governor’s fitness for the knowledge he is asking about. A very old man who is scarcely able to breathe can still put the question.'],
  13:['An almost physical perfume','In the letter from Paul the fragrance of Christ is quite perceptible to two different groups. To some it smells like death. Try reading the passage here without deciding too soon whether any oil was used.',
    [bible('blPeace','2 Corinthians 2.14–16',55002015,'we are the aroma of Christ')]],
  16:['Through a sister','In the Greek of this line you can hear the little word “through” in διὰ τῆς ἀδελφῆς. Look back at the first mention of her in I.17 to see who is doing the showing. There are two good places to follow the image of getting dressed at the end of the paragraph. One recalls something already given. In the other there is something still to do.',
    [page(426),bible('anGal','Galatians 3.27–28',56003027,'have clothed yourselves with Christ'),bible('blClothed','Romans 13.11–14',53013014,'put on the Lord Jesus Christ')]],
  18:['A difficult birth','Read the Virgin Mother here as the church. Even this painful figure changes as the writers try to describe what happened. People can be conceived again after being given birth. One of the words about birth is itself uncertain. Lake tells us that he has accepted a proposed correction with some misgivings.',
    [leaf(429,'Lake · note 1'),['blLieu','Judith Lieu · pp. 278–279','page=19']]],
  19:['The man who makes signs','The letter knows him for his boldness in speaking. Here in the most public place in the story we watch him address people without saying a word. Even a man can go into labour for the sake of these prisoners. But listen to the severity of the judgement on those who stayed outside. Who is left to mourn them?'],
  20:['The accusation comes home','Go back to the story about a feast in I.14. The evidence Attalus produces is the thing everyone in the crowd can smell. There is a bitter echo of the perfume on the prisoners in I.35.'],
  22:['An age given and an age withheld','Ponticus is about fifteen. The writer gives no such figure for Blandina here. If the comparison with a mother puts you in mind of a woman of a particular age, try going back to the first impression you formed of her.'],
  24:['The care of the dead','The Christians have tried entreaties and money to get these bodies back. Nothing in their confidence in the resurrection lessens their grief at being unable to bury them. Compare Paul’s impatient response to the person who wants to know what kind of body could possibly return.',
    [bible('anCor15','1 Corinthians 15.35–44',54015035,'With what kind of body')]],
  25:['The word after the quotation','The quoted line from Philippians can sound very odd in this English. Read into verse 7. The one who has every right to the highest title takes the form of a slave. What does the letter expect a person to do who really believes that?',
    [bible('anPhil','Philippians 2.5–11',58002006,'taking the form of a slave')]],
  26:['A word in the making','Try “witness” where you see “martyr”. It brings Christ’s title in the Apocalypse into earshot. Lake explains the dilemma over this word at the foot of both pages. He adds a warning about the reading of the Greek at “confessors”. Listen for the difference the prisoners themselves want to maintain.',
    [bible('blWitness','Revelation 1.4–6',74001005,'the faithful witness'),leaf(438,'Lake · pp. 438–439, notes 1–2')]],
  27:['A prayer for two sorts of people','In Acts, Stephen prays for the very people who are killing him. Here that prayer makes it unthinkable to be severe with the people who let the community down. The move from enemies to friends is worth making slowly.',
    [bible('polotskActs','Acts 7.59–60',52007060,'do not hold this sin against them')]],
  28:['Where the quotation stops','The writers leave us with peace. Then, in a sentence of his own, Eusebius puts those words to use in another quarrel. For a different appeal to the authority of a Christian community to forgive, try Paul’s anxiety about someone in danger of being swallowed up by grief.',
    [bible('blPeace','Compare 2 Corinthians 2.5–11',55002007,'you should forgive and encourage him')]],
  29:['Food from the hand of God','What might the other prisoners learn from watching Alcibiades eat? Lake suggests that his rigour might lead someone to suppose that matter itself was bad. It is a suggestion about the danger of an example. The story gives us no account of the prisoner’s private reasons for [fasting](#/practices/fasting).',
    [leaf(443,'Lake · note 1'),bible('blAlle','Compare 1 Timothy 4.3–5',62004004,'everything created by God is good')]],
  30:['Another list of names','Leave the identity of the second Alcibiades open. The historian has turned to a controversy about how to recognise a prophet. He gives us his verdict on the advice from Gaul, but we cannot reconstruct that advice from what he quotes here.'],
  31:['The letter he carried','The prisoners recommend their brother Irenaeus to the bishop of Rome. That gives him a place in this history and a responsibility for a particular letter. It does not tell us who composed the account sent to Asia. On the last page the silence of a lost book is almost audible.',
    [['blNPPdf','McGiffert · note on the author, p. 212','page=226'],['blEmb','Behr gives more weight to the attribution · p. 415, note 7','page=3']]]
}
