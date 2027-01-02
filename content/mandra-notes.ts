import {webText} from './batch.ts'
import type {Citation} from './model.ts'

const page=(source:string,p:number,label:string):Citation=>[source,label+' · p. '+p,'page='+(p+622)]
const paris=(p:number,label:string)=>page('syAn',p,label)
const vat=(p:number,label:string)=>page('syAnX',p,label)
const lat=(p:number,label:string)=>page('syAnL',p,label)
const monk=(p:number,label:string)=>page('syLTPdf',p,'Theodoret · XXVI.'+label)
const editor=(p:number)=>page('syAnKey',p,'The 1908 editors')
type Notes=Record<number,[string,string,Citation[]]>

// Keyed by paragraph in this copy. The six numbered sections between 21 and 28 belong to other copies.
export const mandraNotes:Notes={
  0:['An invitation to listen','We are about to hear what Antony can grasp. Who was he? Later in this story an “I” climbs the pillar. We have good reason to hesitate before treating the whole as one disciple’s testimony. Charles Kuper dates the Life in its developed form to the later sixth or early seventh century. Symeon died in 459. Keep an eye on the church mentioned in section 32.',
    [paris(20,'Title and name'),['syPna','Kuper · pp. 82–84','page=4'],['syHV','Boero · p. 321 and note 3','page=3']]],
  1:['The pleasure comes first','The Apostle here means a reading in church, usually from a letter. No verse is given. For the kind of restraint the boy is asking about, enkrateia, think of Paul watching an athlete in training. [Theodoret](#/read/symeon-snow) remembers a different reading, the Gospel, and says the source of that information is Symeon.',
    [monk(1,'2'),['abraamRace','1 Corinthians 9.24–25','54009024']]],
  2:['The third hour','Count from daybreak. In the middle of an answer about times of prayer the old man breaks off. I have left the “if” unfinished as in the Greek. He next says something it would be dangerous to overlook. The boy must expect to get well again too.',
    [paris(22,'The unfinished sentence · lines 3–8'),vat(23,'Another form of the answer')]],
  3:['The parents he will not name','Remember that the narrator gave us the father’s sheep. In the monastery all that Symeon will disclose about his family is that he was born free. The archimandrite’s other questions will outlive this conversation. [Visitors arriving later](#/read/symeon-city) will hear the question about origins addressed to another man.',
    [paris(24,'The answer · lines 1–5'),vat(51,'The robber’s answer')]],
  4:['Two ropes or one?','In [Theodoret](#/read/symeon-order) we are told what the rope felt like in the hand. We are also told how very quickly somebody noticed blood. Here we get the history of a communal object. The brothers know at once that it is missing. The reason for its absence is hidden from them for a year.',
    [monk(4,'5'),paris(24,'The bucket · lines 14–25')]],
  5:['The charge','Diaballein can mean to slander. The narrator sounds unfriendly to the informer even though he has just told us enough to substantiate much of the complaint. How would you answer a brother who said he could no longer sleep beside this bed?',
    [paris(26,'The monk’s report · lines 5–17')]],
  6:['Job again','Job’s skin is struck in the presence of an unseen adversary. His friends will have to answer for what they say to him. Here a comparison with Job and the accusation that a man might be a phantom are barely a breath apart. A biblical name in someone’s mouth is no guarantee he can read the situation rightly.',
    [['syJob','Job 2.6–13','22002006'],paris(26,'The comparison · line 21')]],
  7:['An answer out of the Psalter','His parents were the point at issue a moment ago. Symeon borrows the psalmist’s words about his mother. Then he turns the thing that is cutting into him, a covering nobody else can see, into an image of sin. However apt his answer strikes the superior, the doctors are still sent for. Read on in the psalm as far as the prayer for a clean heart.',
    [['syPs51','Psalm 51.7–12 · 50 in the Greek numbering','23051007'],paris(30,'The quotation and the doctors')]],
  8:['At the lip of the pit','The seal is a sign of belonging to Christ. The story expects danger from the spirits as well as the creatures below. Theodoret calls the pit shallow and puts singing there. This writer gives us someone hiding in its side.',
    [monk(5,'6'),paris(32,'A hiding place · lines 1–6')]],
  9:['The last day','An abbot who doubted where his novice came from is given a glimpse of how the two of them might stand at the judgement. The Life presents the dream as a rebuke to one man. Fright is a precarious basis for decisions concerning other people.',
    [paris(32,'The question and the judgement'),['syPna','The question in the dream · strophe 10, p. 90','page=12']]],
  10:['Who falls at whose feet?','Compare the opening of section 4 with the last sentence here. Each of these two men now knows what the monastery floor looks like at the other man’s feet. In [the earlier telling](#/read/symeon-order) the rescuers bring a rope. Here we have five men dangling from ropes themselves.',
    [paris(22,'The arrival'),paris(34,'The return'),monk(5,'6')]],
  11:['How tall?','Theodoret gives a succession of heights up to thirty-six cubits. Here the sequence is four, thirty and, in section 17, forty. In section 28 the author claims forty-seven years on pillars. Do not build a chronology by adding up the stops. Read for what people near him can no longer do, and what they now have to do for him.',
    [monk(8,'12'),paris(42,'Another height'),paris(64,'The total · Section 28')]],
  12:['A dangerous offer','The same speaker who warns against lying offers his name even to someone compelled to swear falsely. Compare the plain yes and no of the Sermon on the Mount. [The Latin version](#/read/symeon-weep) makes no such offer. Read back to this moment after the men have met the doe.',
    [['philMatthew','Matthew 5.33–37','48005033'],lat(37,'The instruction · lines 7–14')]],
  13:['Which hand?','The mother longs for the blessing of his hands. Symeon asks God to stir his own right hand. The prayer calls on the one who gave David strength and brought Lazarus out after four days. This time he asks for peace for the dead. Read [the other Greek prayer](#/read/symeon-torch), then [the Latin](#/read/symeon-weep). Which version would you least like to lose?',
    [['syPs80','The enthroned shepherd · Psalm 80.2–3','23080002'],['syPs18','The rider · Psalm 18.11','23018011'],['syGiant','1 Samuel 17.45–47','09017045'],['avJohn11','John 11.38–44','51011038'],paris(38,'Her desire and his prayer')]],
  14:['How long does repentance take?','The Greek χρόνον ἱκανόν, a considerable time, occurs twice. The skin stays on view. The men stay to repent. In [the Latin](#/read/symeon-weep) the visit ends in a cure on the spot. Notice that Symeon has no words in this entire Greek story. His name has already been used to dreadful effect.',
    [paris(40,'The repeated phrase · lines 10–13'),lat(41,'The immediate cure · lines 1–8')]],
  15:['A mouthful of water','A problem of scale runs through the story. Something too small to see becomes large enough to endanger a life. An ordinary drink begins the trouble and another ends it. The railing in the last sentence is a feature of this telling. A syllable of the Greek for it is supplied in the edition. The story offers no account of how illness works on which to base treatment.',
    [paris(40,'The jar'),paris(42,'The spring · lines 1–8')]],
  16:['What is absent here','In the smaller type marked B a chariot appears. Symeon begins to step up into it. Read [the hymn](#/read/kontakion-1) if you would like to see how a poet can make the chariot a key to the whole life. Saracens is the writer’s term for Arabs. Keep the fifth-century setting in mind.',
    [paris(42,'B below A · the variant at line 14'),['syPna','Proem · p. 86','page=8'],monk(10,'13')]],
  17:['How he treats an outsider','The last words resemble Christ’s reply to the centurion at Capernaum. They have been extended to the children of the man who came. The king has asked nothing for them. [Theodoret](#/read/symeon-chief) remembers a chief asking on somebody else’s behalf.',
    [['syMt8','Matthew 8.5–13','48008005'],monk(11,'15'),paris(46,'The blessing · lines 2–6')]],
  18:['A creature in pain','Drakōn can name a great serpent. I have kept “dragon” for the creature whose presence can prevent even grass from growing. What might it mean for a house of prayer to be safe even for this? One might also remember a teacher who spoke about a piece of wood in the eye. Here it comes out without a hand being raised.',
    [paris(46,'The eye and the piece of wood'),['dvMatt','Matthew 7.3–5','48007003']]],
  19:['The other condemned man','In Luke, the man who admits his guilt asks Jesus to remember him. The robber here dies with words closer to those of Jesus himself. When Antony comes to tell of Symeon’s death, someone will ask to be remembered. For the odd interlude at the inn compare the Latin, where the man explicitly starts singing, and [the other Greek account](#/read/symeon-city) for the conversation at the pillar.',
    [['scLk23','Luke 23.39–46','50023039'],lat(49,'At the inn · line 8'),paris(66,'The final request · line 18')]],
  20:['People and animals','The problem is as old as the memory of going thirsty in the wilderness. In Exodus too the speakers bring the cattle into the argument. Here water needs a distribution system. The seven openings the people build are called mouths in Greek.',
    [['syEx17','Exodus 17.1–6','02017001'],paris(54,'Seven days and seven mouths'),editor(206)]],
  21:['My face, your hand','First he hides his face in his own hands. Only later does he put his teacher’s hand on his eyes. Some copies muddle these gestures or make both into blessings. There is more. This text puts the perfume on “my body” and “his clothes”. In [another copy](#/read/symeon-monday) the body and clothes both belong to Symeon. How intimate can a blessing be?',
    [paris(66,'The pronouns · lines 8–13'),vat(67,'The other reading · lines 8–12'),editor(201),editor(202)]],
  22:['A kiss and a hair','“Gave him love” is the expression. The kiss is my understanding of the greeting, in the light of a very old Christian usage. The bishops are free to offer it. Nobody may remove anything, however little. How would the bishop who reached for the beard hear someone say “blessing” now?',
    [['sy1Peter','1 Peter 5.14','68005014'],paris(70,'The greeting and the promise'),['syEvI','Compare the request of an emperor · I.13',webText('The emperor also demanded possession of the body')]]],
  23:['The one word he knew','Until now we have heard one voice say Amen three times. Here the word belongs to singing and the narrator can distinguish it from everything else sung. The visitor’s height and the narrator’s fear may make us ready to call him an angel. Compare the other Greek version on this point. The text here calls him a man.',
    [paris(72,'The last line before section 31'),vat(71,'The opening words of section 30')]],
  24:['Left unspoken','There are two bodies on this road whose treatment matters. The narrative has just spent a good many lines on respect for one of them. Here we should grant at least as much attention to the woman. Speechlessness in this story has been made to mean something particular about one crime. We have no right to read guilt into deafness or loss of speech.',
    [paris(70,'The promise of the bishops'),paris(74,'What happened at the tomb')]],
  25:['A building out of time?','The name Cassianus matters because the first evidence we have for that church in Antioch comes from 513, decades after Symeon died. That alone would not prove it was new then. Read Boero on the name and Kuper on the larger problem. Another account to read at this point is [the city’s request in Evagrius](#/read/symeon-wall).',
    [['syHV','Boero · p. 321 note 3','page=3'],['syPna','Kuper · p. 83','page=5'],paris(76,'The three destinations')]],
  26:['In whose reign?','The date given here is also a day of commemoration. For another reckoning see the close of [the Syriac Life](#/read/telneshe-61). A governor and an officer have figured in one telling or another. Here the writer dates his last sentence by the reign of the one who gave Symeon the grace to heal.',
    [paris(78,'End of A · first six lines'),['syLentPdf','The Syriac ending · p. 198','page=97'],['simeO','The feast on 1 September']]]
}

export const mandraLatin:Notes={
  0:['What may be said','The writer has supplied the Gospel scene and an explanation. Silence can protect a servant of God from vanity. But if asked a direct question, a person should name the physician. Compare [the Greek charge](#/read/stylite-5) about taking an oath and listen for which name may be used.',
    [['syMt8','Matthew 8.1–4','48008002'],lat(37,'The physician'),paris(36,'The oath')]],
  1:['The weight of a word','Impium. To a mother it could be enough to say “undutiful”. The word can also suggest impiety towards God. A son who wishes to keep his vow has to face the possibility that his mother may think him guilty of something very like the sin he fears to commit. The last word of the episode falls on the next page. Read it before going back to [the Greek](#/read/stylite-6).',
    [lat(39,'His defence · lines 8–9'),lat(41,'Compescuit · line 1'),editor(207)]],
  2:['One word on both sides of the wound','Virtus can name the power at work in a miracle. The writer announces that power in the first sentence. A man claims to wield it in the second. Now read [the Greek version](#/read/stylite-7) and look for what the men leave behind.',
    [lat(41,'The two uses of virtus'),paris(40,'The remains of the animal')]]
}

export const mandraVatican:Notes={
  0:['Turn with her','The Vatican Library link opens a different copy of this family of texts. Look down the second column of 4v to the last lines. Cross to 5r. In the lower part of the first column look for the prayer, beginning with ΚΕ, the shortened form of Κύριε, Lord. The smile comes near the top of the second column. The next story begins shortly afterwards with a round capital. “Solemn” for the unusual ἐνομότως in the printed text is tentative.',
    [['syYmother','DigiVatLib · 4v and 5r'],vat(39,'X above, changes in Y below'),paris(38,'Guide of Joseph in A')]],
  1:['Why give him these words?','The plea he makes at the pillar borrows language that Symeon himself used as a boy in [the Paris account](#/read/stylite-2). The two men want to come in. Is the most urgent thing to know about a man at the door where he comes from or what he is willing to leave?',
    [vat(51,'The words at the pillar · lines 5–16'),paris(22,'The words at the monastery · lines 20–22'),['syYcity','DigiVatLib · end of 6v and beginning of 7r']]],
  2:['How many Amens?','Find the top of the second column on 8r of Ott.gr.1. One Amen at the right edge of a line, two at the left of the next. In the printed edition the account here has two. The small note at line 14, “ἀμὴν dreimal”, records the difference. The “I” who went up on Monday is named here much more insistently than in [the Paris account](#/read/stylite-12).',
    [['syYamen','DigiVatLib · 8r'],vat(67,'X, with Y underneath'),paris(66,'Three in A')]],
  3:['Whose name?','A holy house could be a church. The gift might be a copy offered in Symeon’s name. The last sentence in Greek leaves room for questions about both giver and recipient. This blessing belongs to the ending marked X. The little paragraph numbered 34 higher up the page is a different one again, from the manuscript marked C.',
    [vat(78,'Compare the two endings numbered 34'),['syYend','DigiVatLib · 9r'],editor(206)]]
}
