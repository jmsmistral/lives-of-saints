import type {Citation} from './model.ts'

type Entries=[string,string,...Citation[]][]
type Notes=Record<number,[string,string,Citation[]]>
const text=(id:string,label:string,at:string):Citation=>[id,label,at]
const rigo=(p:number,description:string):Citation=>['pgRigo',description+' · p. '+p,'page='+(p+10)]
const columns=['9','9, 12','12','12–13','13','13','13, 16','16','16','16','16–17','17','17–18']
const citations:Entries=[
  ['Who belongs in the first sentence?',
   'Try stopping before Adam. We are related even to what cannot feel. The reason Gregory gives is that one and the same God made us. Each successive reason for calling one another brothers includes fewer people. By the end he can be speaking of the people in just one city. Which of these circles of kinship could civil war undo?',
   rigo(176,'The opening in the later text')],
  ['Brothers returning to Galilee',
   'He has gone straight to the day of the Resurrection. The last time most of these men had a chance to stand beside Jesus they left him. What does he call them now, in the message entrusted to the women? In Gregory’s second example the language of taking hold of someone comes from the Letter to the Hebrews.',
   text('syMt28','The message at the tomb · Matthew 28.10','48028010'),
   text('nzTested','Children and brothers · Hebrews 2.14–18','66002014'),
   text('anCor12','One body · 1 Corinthians 12.12–13, 26–27','54012012')],
  ['Where the sermon changes',
   'There is another way through this paragraph. Stop after hatred drives love out. The text in the Athens manuscript goes on to say that hatred undid our union with God, tore the members apart and made them enemies. The hearers were worse off than the paralysed men in the Gospel. Go straight from there to section 4. The whole riddle about the city has gone.',
   rigo(178,'Later form, lines 46–54. Earlier account in the apparatus'),
   text('perStature','The bond of peace · Ephesians 4.3–6','57004003')],
  ['A sermon Gregory shortened',
   'The man at the door and the man whose door is coming down belong to the same city. He has made us give the same answer twice. Then he divides the city into better and worse citizens. Whose account of these events are we hearing?\n\nAntonio Rigo shows how Gregory cut the detailed accusation when preparing his book. The explanation for the cut remains open. Distance from the events, a change in politics and the demands of a new audience are different things. The earlier form survives in the nineteenth-century printing read here.',
   rigo(175,'The revision and its possible motives'),rigo(178,'The words about the houses below the shorter text'),
   ['pgConflict','A reading from within the theology of stillness · pp. 134 ff.','page=8']],
  ['Carrying the bed',
   'Listen to the two gifts. There is recovery and there is the strength to carry something away. Anyone who wants an end to fighting has to imagine what a community could actually do on the day after it ends. In the next paragraph Gregory presses the comparison with illness much further.',
   text('syMk2','The friends and the mat · Mark 2.3–12','49002003'),text('neoJohn','A man carries his bed · John 5.7–10','51005007')],
  ['There are two pools',
   'Gregory names Siloam twice. In John 5 the man at the pool is at Bethesda in the English version linked here. Siloam belongs to the healing of the man born blind in John 9. There Jesus refuses the choice between blaming the man and blaming his parents.\n\nGregory explicitly connects the two cases of paralysis with sin. The stories give us a word about forgiveness in one case and a warning after healing in the other. Neither gives us leave to tell a person that illness is evidence against them. Even the pronoun deserves attention. Mark tells us that Jesus saw their faith. Who is included in that plural?',
   text('neoJohn','Bethesda and the warning · John 5.2–14','51005002'),text('arsJn','The question of blame and Siloam · John 9.2–7','51009002'),
   text('syMk2','Whose faith? Mark 2.5','49002005'),rigo(181,'Rigo’s note 4')],
  ['What keeps the wick warm?',
   'Take the lamp apart. Gregory puts doing good where we might have expected a feeling of love. The doing is the oil. Love is the wick. The light which rests on it is the grace of the Spirit. What happens to love for an enemy when one stops doing anything for him?\n\nNow listen to the shift from the lamp to the emperors. The preacher is the bishop whose arrival the city resisted. Does opposition to his authority deserve to be mentioned in the same breath as murder? His image of the lamp can still search us if we question his use of it.',
   text('sySigns','Love growing cold · Matthew 24.12','48024012'),
   rigo(168,'The earlier refusals and the eventual arrival')],
  ['No one to put me in',
   'Gregory finds a place for himself inside the story. In John the man has no one to put him in the water. In Thessalonica the bishop says the people have had no shepherd to gather them. Does this make it easier or harder to hear the contrast with the four friends of the other man?\n\nIn the printing here, the Lord turns towards you, and grace comes to rest on us, ἐφ’ ἡμᾶς. In the Athens text it is on you, ἐφ’ ὑμᾶς. Both give the same word for coming to rest as the picture of light on the wick.',
   text('neoJohn','The absence of a helper · John 5.7','51005007'),rigo(182,'The pronoun in line 107')],
  ['Who is making the appeal?',
   'At first it sounds as if he were announcing his own arrival. In the next breath he has become Paul writing to Corinth. In Paul’s words it is God himself who begs to be reconciled with the people who have given offence. Which party has taken the first step?',
   text('nzInBody','Ambassadors · 2 Corinthians 5.20','55005020'),text('scilLove','The last words of Romans 12','53012021'),
   text('geLove','The brother in sight · 1 John 4.20','70004020')],
  ['The barrier in the letter',
   'In Ephesians it is Jews and Gentiles whom Christ has made one. The bishop borrows the language to address those who were already baptised into one Church. Reread the word work at the start of the paragraph. The people are asked to work with Gregory at the very thing that brought Christ down from heaven.',
   text('syEph2','The two made one · Ephesians 2.14–18','57002014')],
  ['An inheritance',
   'Ask what happens to an inheritance when more than one person has a claim on it. Could anyone possess this particular bequest alone? Gregory brings together what Jesus leaves the disciples and what Jesus asks of the Father for them.',
   text('avStJohn','What he leaves · John 14.27','51014027'),text('avJohn17','What he asks · John 17.21','51017021')],
  ['Who shuts the door?',
   'It is a disturbing turn. The prayer for all to be one has become a warning about being left outside. He is weaving words of judgement into a sentence of his own. The indictment is against those who cause others to stumble. Be wary of using this paragraph to demand reconciliation from someone still in danger.',
   rigo(184,'The warning and its scriptural echoes')],
  ['Without which?',
   'In Hebrews 12.14 the Greek οὗ looks back to holiness. Gregory’s ἧς is feminine. It reaches past holiness to peace, εἰρήνη. His next question makes the connection unmistakable. We have made it audible by repeating the word peace in English. Both forms of the sermon have this reading. We cannot tell from the words alone how the difference arose.\n\nHe has spoken of seeing the Lord in the age to come. Where does he expect his hearers to find Christ in the meantime?',
   text('ngAssembly','Peace and holiness · Hebrews 12.14','66012014'),['pgHebrew','Greek New Testament · Hebrews 12.14'],
   rigo(186,'The relative pronoun in line 179'),text('scM18','Already in their midst · Matthew 18.20','48018020')]
]
export const peaceNotes:Notes=Object.fromEntries(citations.map(([label,body,...links],i)=>{
  const column=columns[i]
  const print:Citation=['pg151','Greek · PG 151, '+(column.length>2?'cols. ':'col. ')+column,'page='+Math.ceil(parseInt(column)/2)]
  return [i,[label,body,[print,...links]]]
}))

export const heartNotes:Notes={
  0:['Being ready to receive',
    'He seems about to say that we come to share in God’s kindness by becoming kind ourselves. Then notice the very small distance he will let the likeness take us. Something has to happen between two living beings. Try the first sentence again, hearing mercy as a name for God himself.\n\nRead compunction here as the shock of recognising a sin as one’s own. The mourning that follows opens on to consolation. If a thought returns against your will, that fact alone says nothing about your consent to it or God’s willingness to hear you.',
    [['pg150','Opening chapter · col. 1117','page=587'],text('philMatthew','Mourning, mercy and purity of heart · Matthew 5.4–8','48005004')]],
  1:['What does the mind taste?',
    'One and the same mind is keeping watch, receiving that care and praying. The threefold life Gregory wants it to share belongs to the Father, the Son and the Holy Spirit. It takes almost the whole paragraph to reach his warning about how briefly even a practised person can sustain such attention.\n\nThere is a surprise in the printing. The mind knows that the Lord is good, χρηστός. Then in the very next line we read that the Lord is Christ, Χριστός. The Greek psalm has the first word. The Latin across the page has suavis, sweet. The Greek of the Philokalia linked here has the same change as Migne. Whether it came from Gregory, a copyist or a printer is a different question. We have kept both words.',
    [['pg150','Where chapter 2 begins · foot of col. 1117','page=587'],['pg150','The psalm in Greek and Latin · cols. 1119–1120','page=588'],['pgPsalm','Greek Psalm 33.9'],
     text('syPs34','Psalm 34.9 in English','23034009'),['pg1893','Compare the second chapter in the Philokalia'],
     text('anIsaiah','Those who wait · Isaiah 40.31','29040031')]],
  2:['A moment and a lifetime',
    'If someone has given me undivided attention for ten minutes, I have received a gift. It would take much longer to discover how far I could trust that person. The word mind, nous, can name both an activity and the capacity that makes it possible. Gregory thinks one of these can be purified very quickly.\n\nThe test he suggests is remarkably exact. A little light should help me see what still needs care. It tells me very little about the purity of the person standing next to me.',
    [['pg150','The two uses of nous · col. 1120','page=588'],['pg150','The three remedies · col. 1121','page=589'],
     text('philMatthew','The promise to the pure of heart · Matthew 5.8','48005008'),['pgCross','English Philokalia IV · pp. 343–345']]]
}
