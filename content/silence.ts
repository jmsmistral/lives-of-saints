import {s,webText,type Batch} from './batch.ts'
import {chapter,day,speaker} from './gregory-texts.ts'
import type {Citation,GuidePart,Reading} from './model.ts'

const work='silence-fast'
const sources={
  nsLent:s('Poems of Silence and Easter',speaker,'Poems II.1.34–38. Editorial title for On silence in the fast, three further poems and the Hymn to Christ after silence, at Easter. J. P. Migne, Patrologia Graeca 37, Paris, 1862, cols. 1307–1329. Greek with Latin below, Toronto copy. PDF, 71 MB. Pages 660–671.','https://archive.org/download/patrologiaecursu37mignuoft/patrologiaecursu37mignuoft.pdf','Free','Greek and Latin',day),
  nsAegean:s('Carmina de se ipso · Poems on himself',speaker,'Δρόμοι της Πίστης, Ψηφιακή Πατρολογία. Cultural Heritage Management Lab, Department of Cultural Technology and Communication, University of the Aegean, © 2006. PDF at Matia. For 34–38 see PDF pp. 32–35. Use the scan to recover verse lines.','https://www.matia.gr/pisth/pdf/pg_migne/Gregory_of_Nazianzus_PG_35-38/Carmina_de_se_ipso.pdf','Free','Greek',day),
  nsWhite:s('On silence at the time of fasting (II 1.34)',speaker,'Gregory of Nazianzus, Autobiographical Poems, ed. Carolinne White, pp. 165–182. Cambridge University Press, 1996. DOI 10.1017/CBO9780511519673.005. Public chapter record with access options.','https://www.cambridge.org/core/books/gregory-of-nazianzus/on-silence-at-the-time-of-fasting-ii-134/916BE7BCB6780C9BD87DCAFFBB85ACD9','Borrow','Greek and English',day),
  nsPoulos:s('Callimachus and Callimacheanism in the Poetry of Gregory of Nazianzus','Matthew Alexander Theris Poulos','Doctoral dissertation, Catholic University of America, 2019. PDF from the author, 1.8 MB. See pp. 72–85, 192 and 206–219. Add 11 to the printed number.','https://alexpoulos.com/wp-content/uploads/2019/08/poulos_callimachus-and-callimacheanism-in-the-poetry-of-gregory-of-nazianzus_2019-06-24.pdf','Free','English and Greek',day),
  nsRing:s('The History of Herodotus · Book III','Herodotus','Tr. George Rawlinson. Internet Classics Archive at MIT. III.39–43. Find the letter from Amasis to Polycrates.','https://classics.mit.edu/Herodotus/history.3.iii.html','Free','English',day),
  nsFire:chapter('Leviticus 10','leviticus/10'),nsArk:chapter('2 Samuel 6','2samuel/6'),nsEar:chapter('James 1','james/1')
}
const door='On silence in the fast'
const youth='One more word of silence'
const bars='Three more on the same subject'
const hymn='Hymn to Christ after silence, at Easter'

function passage(start:number,end:number,span:string,columns:string,minutes:number,lead:string,cue:string,...references:Citation[]):Reading{
  return {work,source:'nsLent',local:['silence',start,end],anchor:'page='+Math.floor((parseInt(columns,10)+13)/2),
    span:'II.1.'+span+(columns.includes('–')?' · cols. ':' · col. ')+columns,minutes,lead,cue,references}
}
const guide:GuidePart[]=[
  {movement:door,title:'An instruction to his pen',
    reading:passage(0,1,'34, lines 1–24','1307–1309',3,
      'In Lent, probably in 382, Gregory tries going without speech. He wants an audience for his silence. See how many parts of him are still in touch with you by the end of the first two lines. The working English translation here follows the old Greek printing. Line numbers are for the Greek.',
      'Begin with the tongue. Stop when he has told us what he hopes will no longer happen at his mouth.',
      ['anPsalm','A guard at the door · Psalm 141.3','23141003'],['taMatt','Forty days and the answer about bread · Matthew 4.1–4','48004001'],['nsPoulos','The occasion of the poems · pp. 206–207','page=217']),
    pause:'A ship captain might have doubts about the safety of the short trip into harbour. Have you ever found it easier to keep quiet for a whole evening than to stop one sentence short?'},
  {movement:door,title:'How far can a word go?',
    reading:passage(2,3,'34, lines 25–46','1309–1310',3,
      'The thief has to wait for night. Even a rich man has trouble getting his hands on money. Let Gregory show you the one powerful person in the room who need never wait.',
      'From the horse that runs ahead to first prize. Look at the hand as it goes from the river to the bow.',
      ['anJames','The horse and the ship · James 3.2–5','67003002'],['perMother','An account of an idle word · Matthew 12.34–37','48012034']),
    pause:'People yet to be born are among the possible casualties. Think of the way a child comes to know a dead grandparent. What can a single story told at table do?'},
  {movement:door,title:'A laugh and a hymn',
    reading:passage(4,5,'34, lines 47–92','1310–1314',5,
      'Something unpleasant is coming up. Gregory will use much the same verb for the first word of his hymn at Easter. Here watch what the tongue can do with an audience. Halfway through, one man stands up to say what he is for.',
      'Begin with the man making a fool of himself. Stop at the warning to priests. Give the list of things he sings a little room.',
      ['anJames','Who made the people we curse? · James 3.9–10','67003009'],['nzGod','Sharing in the divine nature · 2 Peter 1.4','69001004'],['nsPoulos','On his choice of subjects · pp. 210–212','page=221']),
    pause:'The singer who has just shown how quickly a person can be made ridiculous believes that a human being can come to share in the life of God. What has the man had to forget about himself to get that laugh?'},
  {movement:door,title:'The taste of the water',
    reading:passage(6,7,'34, lines 93–118','1314–1315',3,
      'As a priest at the Eucharist Gregory will need his tongue again. He remembers two frightening deaths in Scripture. Then into his prayer for purity comes a small, rueful wish. If only the mind had reins.',
      'Read from the offerings to the word that never comes back. Notice where he changes from the good he would like to do to the harm he may yet prevent.',
      ['anJames','The spring · James 3.11–12','67003011'],['philMatthew','What to do first at the altar · Matthew 5.21–24','48005021']),
    pause:'Take the smaller claim first. Someone in a fury holds their tongue for the space of a breath. Who has already benefited? For Gregory even that familiar moment has a bearing on how a whole people can come before God.'},
  {movement:door,title:'The hand on the branch',
    reading:passage(8,10,'34, lines 119–150','1315–1318',4,
      'He bends a branch and stops up the mouth of a lake. Try to predict the result of each experiment in the second after he takes his hands away.',
      'From the crooked shoot to the wind that will bring somebody else home. Keep the place of Christ in view at lines 139–142.',
      ['nsEar','Speed in listening · James 1.19–20 and 26','67001019'],['anJohn15','What gives life to a branch? · John 15.4–5','51015004']),
    pause:'Take him at his last word about the wind. For someone practised in swallowing every objection, the first discipline may be to tell a person they trust what has been going on.'},
  {movement:youth,title:'Two ways of bending a back',
    reading:passage(11,12,'34, lines 151–176','1318–1319',3,
      'Another beginning. What could he do in his youth? Almost anything, if we are to believe him. These severe practices belong to a poet’s memory of his younger body. Look for what has become impossible with age.',
      'From the invitation to friends and enemies to the grief he is about to name. Watch who bends his back the first time and who the second.',
      ['nsPoulos','Where to begin a second poem · p. 206, note 549','page=217'],['nsPoulos','The comparison with his other account of youth · p. 213','page=224']),
    pause:'He could once decide when to straighten up. Can he still offer God his body when he has lost the power to do that? Save the question for the last hymn.'},
  {movement:youth,title:'A ring returns',
    reading:passage(13,14,'34, lines 177–210','1320–1322',4,
      'There is a distinction Gregory very much wants to make. A man may suffer for his eloquence without ever having used it against anyone. How far do you believe him? A fish from the Aegean has a part to play in his defence.',
      'From the name of the trouble to the keepsake. Listen for the first words of the poem coming round again.',
      ['nsRing','Polycrates in Herodotus III.39–43 · from the letter of Amasis',webText('Amasis to Polycrates thus sayeth')],['nsPoulos','Who is being asked to stop? · pp. 214–215','page=225']),
    pause:'The ring comes back. Suppose the gift he most fears losing is returned to him intact. Has he asked God for anything that could help him know what to do with it?'},
  {movement:bars,title:'A fear behind bolts',
    reading:passage(15,16,'35–36, in full','1322–1324',3,
      'Two little poems of twelve lines each. A man tries to protect himself against theft, then turns on a crowd whose applause he no longer wants. Behind the locked door what can still get in?',
      'Read from the walls to the question addressed to the great Mind. There is a change of pace when he begins to write on something more delicate than paper.',
      ['nsLent','The end of 35 on the left, 36 across both columns','page=668'],['nzVeil','The face and the mirror · 2 Corinthians 3.16–18','55003016']),
    pause:'The word “worse” has changed its meaning. Once it meant what his enemies could do to him. By the end of the first poem it means what he might become.'},
  {movement:bars,title:'A very long way away',
    reading:passage(17,17,'37, in full','1324–1325',2,
      'The children are the people of the church he has left in Constantinople. His opponents can attack them now. Before you ask how well he has kept his silence, listen to what he says to himself.',
      'Read all twelve lines. Hear the change from “me” to “you” to the sound of a name.',
      ['nvOr42','His public account of leaving · Oration 42.20–24','page=466'],['scilLove','A much harder use for a tongue · Romans 12.14–18','53012014']),
    pause:'Here are the arrows again, this time in other hands. How far away do you feel from the man at the bow in [the earlier poem](#/read/silence-fast-2)?'},
  {movement:hymn,title:'Giving a word to the air',
    reading:passage(18,18,'38, lines 1–18','1325–1326',3,
      'Easter. For the first time someone out of sight could tell you where Gregory is. Speak the first verse aloud if you can. Who gets the first breath?',
      'Start with Christ’s name. Follow the names the poet finds for him as far as the returning moon.',
      ['syKepha','In the beginning · John 1.1–3','51001001'],['heb1','What a seal leaves behind · Hebrews 1.3','66001003']),
    pause:'The air carries the syllables of Christ’s name to an ear. Gregory thinks Christ is carrying the air, the ear, the speaker and the sound all the while. What sort of attention would we have to pay to hear a voice that way?'},
  {movement:hymn,title:'What he has left to bring',
    reading:passage(19,20,'38, lines 19–38','1327–1328',3,
      'The stars keep time, the angels sing. Then one of the singers is introduced as mortal. Read as if you knew this man when he was young and strong.',
      'Begin with the zodiac. Stop when he hangs up his first fruits as an offering. Try to hear the difference between the two kinds of birth.',
      ['nzImage','All things hold together · Colossians 1.15–17','59001015'],['scilLove','A living sacrifice · Romans 12.1–2','53012001'],['nsPoulos','The return of a surprising verb · pp. 215–216','page=226']),
    pause:'The stars have already been giving glory to God without words. Has the singer anything left to do for them? Gregory once took [much longer over a similar question](#/read/theological-orations-17).'},
  {movement:hymn,title:'Four times today',
    reading:passage(21,21,'38, lines 39–52','1328–1329',2,
      'Before he tells us what he has done today, Gregory has three other announcements to make. Give each its own voice. Leave a little breath for the last two lines.',
      'From Christ among the dead to the unfinished business with the Holy Spirit. At what point does Gregory begin speaking to Christ again?',
      ['anCor15','The sting · 1 Corinthians 15.54–57','54015054'],['avCol','Raised with Christ · Colossians 3.1–4','59003001'],['nsLent','The six lines at the top left, before the poem about writing verse','page=671']),
    pause:'A man’s lips come apart. Gregory is willing to put that small event in a list with the breaking of the gates of death. Try [his note to Palladius](#/read/naz-raise) before deciding whether he means it.'}
]

export default {
  sources,
  books:{[work]:{title:'Poems of Silence and Easter',by:speaker,genre:'Own words',art:'naz',scope:'II.1.34–38 · 298 Greek lines',
    note:'A man who has given up talking for Lent has no intention of being left unheard. Begin with [his instructions to a pen](#/read/silence-fast-1). For a short reading together, have one person read [the third little poem](#/read/silence-fast-9), the other [the opening of the Easter hymn](#/read/silence-fast-10). Do they sound like the same man?',
    borrow:'The title here is ours. These are five consecutive entries in the printed collection of his poems about himself, each given whole. For the long first poem read Carolinne White, with Greek and English facing. Some editors make two poems of it. We keep the old line numbers and start afresh at 151. The local English is a working translation from that printing, with free line breaks. Use the Greek numbers to find a verse.',
    editions:[
      ['nsLent','The first couplet, poem 34 · col. 1307','page=660'],
      ['nsLent','The second beginning · 34.151, col. 1318','page=665'],
      ['nsLent','The three short poems · begin 35 on the right, col. 1322','page=667'],
      ['nsLent','Hymn to Christ · 38 begins on the left, col. 1325','page=669'],
      ['nsAegean','Searchable Greek from the University of the Aegean. Begin at ΛΔ on PDF page 32.','page=32'],
      ['nsWhite','White, pp. 165–182, on poem 34. Check library access from the chapter record.'],
      ['nazCW','The Cambridge volume. The other poems here, 35–38, are outside White’s selection.'],
      ['nsPoulos','Poulos on the design of the two parts of 34 and the hymn, pp. 206–218. For the division see note 549.','page=217'],
      ['nzLent','What he told his friends. Correspondence during the fast, from Letter 107.','page=110']
    ]}},
  guides:{[work]:guide}
} satisfies Batch
