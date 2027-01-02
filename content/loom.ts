import {s, type Batch} from './batch.ts'
import type {GuidePart, Reading} from './model.ts'

const book='syncletica', source='synlifeOriginal'
const text=(from:number,to:number,start:number,minutes:number,cue:string):Reading=>({
  source,minutes,cue,span:(from===to?'Section '+from:'Sections '+from+'–'+to),local:['synlife',from-1,to-1],anchor:'page='+start
})

function part(movement:string, rows:[number,number,number,number,string,string,string][]):GuidePart[] {
  return rows.map(([a,b,page,minutes,title,cue,pause])=>({movement,title,pause,reading:text(a,b,page,minutes,cue)}))
}
const life:GuidePart[]=[
  ...part('What could be seen',[
    [1,8,753,8,'A wedding for two brides','Read the first three sections as an account of how much the writer could find out. From Macedonia follow the family to Alexandria. At the wedding linger over what the guests have to wear.','Which of these details could the writer have heard from people of her own age? Where did the others come from?'],
    [9,16,755,7,'An empty building site','From the windows go down into the house. Notice precisely when she is allowed a new name. Let the last two sections trouble the confidence with which her conduct has been described.','If the money had to go, why did the anger have to go with it?'],
    [17,20,757,6,'The second thing to save','Read the language of war with care. On the very edge of shipwreck there is something to be saved besides the sailor. Pause over the place of almsgiving in section 18.','Can a person who has nothing still give things away? Where would the impulse have to go?'],
    [21,21,758,4,'A talent of gold','Listen first for a voice low enough to be missed. Count the initiatives the women take. Read to the moment when Syncletica is ready to say something of her own.','Who is teaching whom to read Scripture? What has love made the women put in second place?']
  ]),
  ...part('What the women ask',[
    [22,25,759,5,'The count that never ends','Begin with the two commands she thinks everybody knows. Then ask whom she is speaking to when she ranks the states of life. Stop at the market.','What does it do to this ranking if a person who reaches a hundred must begin again?'],
    [26,29,760,6,'The windows shut again','Listen for a word about consent. Follow the grain of wheat and the trap hidden beneath it. The last section contains a disturbing image. It can be passed over.','Which does she fear more, danger from outside or the face that comes back into an empty room? How far can a thought take us against our will?'],
    [30,35,762,6,'The cost of owning nothing','Begin at the drinking party. Hear the echo of section 14 in the words she gives Christ about learning to read. Follow her inventory of losses through to the last thing the enemy might be able to touch.','Why did Christ ask the rich man a question to which he already knew the answer?']
  ]),
  ...part('The care of different souls',[
    [36,40,763,6,'What praise can cost','Follow the money as far as the shipwreck. Then take the other treasure out into the light. Read through to the two sorts of grief.','Can you see how a person who began by admiring the good would end up claiming faults they did not have? Would you trust their judgement?'],
    [41,47,765,7,'A boat on quiet water','Hear whom the speaker means to address. When she divides the sailors into two companies on the last page, let the wind change before you decide about either one.','What hope does the woman listening to this have of hearing a cry for help from the other boat?'],
    [48,51,767,6,'The forgetful athlete','The words about someone standing come twice. Look for the part of a life which pride needs you to forget and the two things that then become very hard to say.','In the campaign against pride, who is meant to read the lives of the saints? And who has been asked to keep the lesson in proportion?'],
    [52,55,768,6,'The two gardeners','Read these as replies to two different people. Try exchanging the answers. Take your measure of the damage from the closing image of new growth cut back.','Why might the memory of an offence help one person and push another to despair?'],
    [56,61,770,6,'The nails in the ship','Listen for an ordinary thing that holds the whole vessel together. At section 60 the women come into view again. Read on from the smoke to the noise of the cymbal.','What can love do that no amount of self-denial can do for it?']
  ]),
  ...part('Life with a neighbour',[
    [62,67,771,6,'What is left after the anger','Read about a wound that is almost too small to see, and a conversation that goes on even in prayer. Watch what passes from the ear to the eye.','Who would benefit if a story going round stopped with you? When would it be wrong to stay quiet?'],
    [68,71,773,5,'A house on fire','First a prisoner, then a twist in a psalm, then three sorts of neighbour. The teller changes the order of the neighbours. See if you can still tell one from another.','By what right does anyone believe they are ready to help? Is there someone whose judgement about the risk you would trust?'],
    [72,76,774,6,'The use of alms','Listen to the objections that make her defend herself. Linger over Abraham waiting on his guests. What if these women had already done what the Lord asked of the rich man? Read through to the sin without a witness.','If the intention can be as real as the deed, where does that leave the person who is hungry?']
  ]),
  ...part('Learning to see',[
    [77,80,775,6,'A second house','Begin with a master who owns servants and fields. Notice the change in what the leaves are for. In the second house look first for the guest, then underneath the hair.','Can anyone be trusted to teach? Remember the hesitation of the woman whose words you are reading.'],
    [81,85,777,8,'Could a star make me a thief?','Ask which of the creatures in the storeroom has the power of making a life go wrong. Take a little time with the argument about who came first. Read Matthew 1.18 in the light of the quarrel over one Greek word.','A favourable horoscope can make doing good all but impossible. How does the teacher reach that judgement?'],
    [86,89,779,6,'Something more certain than a forecast','The alphabet comes back. Start at the letter alpha. Listen for two ways of counting and finish the sitting with the sheep that is missing.','What can be learnt from the time of day at which a thought comes? How does she keep the man who sits counting from abandoning his post?'],
    [90,93,780,6,'Where the next light comes from','Try to imagine a life without sunlight as the whole of existence. From the birthplace to the marriage feast, look out for what she does with the body. Listen in particular to the words about being able to sing.','Are her two accounts of life in the body compatible? How would you put the baby beside the two buckets?'],
    [94,97,782,4,'A mountain in a city','A hen, a cook and a cycle of three things. Listen to the last saying here as a reply to the first.','What sort of staying does the person in the city manage? How would you recognise it?']
  ]),
  ...part('The company in the sickroom',[
    [98,102,783,8,'The hands within','Keep the fever, the song and the two faces of a coin together. Take care with the demands she makes at the end. See what options she allows the sailors, and when she first says we.','She has called the body armour. What would spending all your armour in one rush look like under the conditions she has just described?'],
    [103,109,785,7,'The father lets go','Listen for the return of the writer’s voice. The reckoning of pains against those of Job can be hard to bear. Read on for another measure in the child learning to walk.','Who gets the use of the word medicine here? Does the voice you heard before return?'],
    [110,112,786,7,'For the sake of the company','The writer has just said that speech gives way to sight. Look, though, for the three questions Syncletica can still put to the women, and the single reply of the physician. These pages are graphic.','Which person understood what had to change before she could accept care? What did the physician ask to bury?'],
    [113,113,788,2,'The women who call her','Read to the Amen. Take time to remember the company of women who laid siege to the teacher for a word. In this last room there are women on both sides of the threshold.','If you could tell one of them what you most hoped to hear from Syncletica, what would you say?']
  ])
]
for(const part of life.slice(-3,-1)){
  part.skip=[book+'-'+life.length,'Pass over the account of bodily suffering and go straight to the last scene'] satisfies NonNullable<GuidePart['skip']>
}

export default {
  sources:{
    synHealth:s('Respect for health','Catechism of the Catholic Church','Paragraph 2288 on reasonable care for health and responsibility for the conditions in which people live.','https://www.vatican.va/content/catechism/en/part_three/section_two/chapter_two/article_5/ii_respect_for_the_dignity_of_persons.html'),
    synFast:s('Fasting and Fast-Free Seasons of the Church','Orthodox Church in America','Liturgics, outlines of the fasts. On allowance for illness, see the passage after the Saturday and Sunday instructions in Great Lent.','https://www.oca.org/liturgics/outlines/fasting-fast-free-seasons-of-the-church'),
    goldCoin:s('First Conference of Abbot Moses','John Cassian','I.20. Tr. C. S. Gibson, Nicene and Post-Nicene Fathers, second series, vol. 11, 1894. New Advent revision.','https://www.newadvent.org/fathers/350801.htm'),
    [source]:s('Life and Conduct of the Holy and Blessed Teacher Syncletica','An unknown Greek writer · Pseudo-Athanasius','J.-P. Migne, ed., Patrologia Graeca 28, Paris, 1857, cols. 1487–1558. Greek text with Latin opposite. Google Books copy at the Internet Archive, PDF pp. 753–788, about 78 MB. For the new English translation read here.','https://archive.org/download/patrologiae_cursus_completus_gr_vol_028/patrologiae_cursus_completus_gr_vol_028.pdf','Free','Greek and Latin')
  },
  guides:{[book]:life},
  extras:{
    'syncletica-question':{person:book,title:'A question put second',note:'She has been asked for something worth more than gold. Then, just once, the women can afford to put it second. What takes its place?',reading:text(21,21,758,4,'Read through the two long silences until the woman they have come to hear is ready to speak. Notice the first tiny piece of Scripture she chooses.')},
    'syncletica-calm':{person:book,title:'Sailing in the calm',note:'How much does this upset the order of holiness assumed by the opening comparison? Who stands to gain from being told that their waters are safe?',reading:text(47,47,766,2,'Begin at the foot of col. 1513. Listen for the difference between the day and the night and let her get right to the end of her comparison.')},
    'syncletica-fire':{person:book,title:'Next door to a fire',note:'When does caution take the place of love? Which of her three sorts of person turns out to be easiest to recognise?',reading:text(71,71,773,3,'Take the lists slowly. She numbers the third sort twice and changes the order. Watch what each neighbour does when a house catches fire.')},
    'syncletica-alms':{person:book,title:'An empty hand',note:'What would it cost this woman to get into a position to give alms again? Try to put into words what she could offer a stranger tomorrow morning.',reading:text(72,76,774,6,'Listen to the objection about giving. Look first at what love can learn by giving money, then at what alms can learn from love.')},
    'syncletica-room':{person:book,title:'A room full of people',note:'If the mind can travel so far, what does it mean to have gone out into the desert?',reading:text(97,97,782,1,'The soil, the altitude, the city and the mountain. Read right across the page break, which falls just before the people living in town.')},
    'syncletica-song':{person:book,title:'The hands within',note:'Which are the hands that hold a book of psalms, and which are the hands that hold on when the singing has to stop?',reading:text(99,99,783,2,'Begin with the prayer that someone is too weak to say. Go as far as the very last thing she thinks can still grow.')},
    'syncletica-doctor':{person:book,title:'A medicine for the company',note:'What is the difference, in this sickroom, between administering a remedy and laying someone to rest? What could the women do afterwards that had been so hard before?',reading:text(110,111,786,5,'Here the writer is speaking again. Follow the changes in the distance between the women and their teacher. Read up to her consent to what the doctor proposes.')}
  }
} satisfies Batch
