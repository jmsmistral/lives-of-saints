import {s,type Batch} from './batch.ts'
import type {Citation,Special} from './model.ts'
import {nyssen,fifth,fifthEdition,pg46} from './nyssa-texts.ts'

const day='2026-12-27'
const work='nyssa-letters'
const city='To Ablabius'
const caseTitle='To Cynegius'
const pilgrim='On Pilgrimages'
const women='To Eustathia, Ambrosia and Basilissa'
export const ogle=fifthEdition.replace('William Moore','H. C. Ogle')
function old(title:string,url:string,part:string){
  return s(title,nyssen,'Wikisource, Nicene and Post-Nicene Fathers, second series, V. '+part+' For notes check the printed volume.',url,'Free','English',day)
}
function type(title:string,url:string){
  return s(title,nyssen,'Migne Reading Room, transcription of Patrologia Graeca 46. The column numbers differ in places. Check against print.',url,'Free','Greek',day)
}
const sources={
  yxSilvas:s('Gregory of Nyssa: The Letters',nyssen,'Introduction, translation and commentary by Anna M. Silvas. Supplements to Vigiliae Christianae 83, Brill, 2006. E-book ISBN 9789047410539. Publisher’s record.','https://www.degruyterbrill.com/document/isbn/9789047410539/html','Purchase','English',day),
  yxCity:fifth('Letters','Letters III and IV, pp. 529–530.',ogle),
  yxJerusalem:fifth(pilgrim,'Printed separately, pp. 382–383.'),
  yxWomen:fifth(women,'Letter XVII, pp. 542–545.'),
  yxPG:pg46('Letters II, III, VI and VII','Cols. 1009–1024 and 1033–1037.'),
  yxWSCity:old(city,'https://en.wikisource.org/wiki/Nicene_and_Post-Nicene_Fathers:_Series_II/Volume_V/Letters/To_Ablabius','Letter III, tr. H. C. Ogle.'),
  yxWSCase:old(caseTitle,'https://en.wikisource.org/wiki/Nicene_and_Post-Nicene_Fathers:_Series_II/Volume_V/Letters/To_Cynegius','Letter IV, tr. H. C. Ogle.'),
  yxWSPlace:old(pilgrim,'https://en.wikisource.org/wiki/Nicene_and_Post-Nicene_Fathers:_Series_II/Volume_V/Ascetic_and_Moral_Treatises/On_Pilgrimages','Tr. William Moore.'),
  yxWSWomen:old(women,'https://en.wikisource.org/wiki/Nicene_and_Post-Nicene_Fathers:_Series_II/Volume_V/Letters/To_Eustathia,_Ambrosia,_and_Basilissa','Letter XVII, tr. William Moore.'),
  yxGrCity:type('Epistle VI','https://mignereadingroom.org/PG/46/epistola_06/1033-1035'),
  yxGrCase:type('Epistle VII','https://mignereadingroom.org/PG/46/epistola_07/1035-1037'),
  yxGrPlace:type('Epistle II','https://mignereadingroom.org/PG/46/epistola_02/1009-1015'),
  yxGrWomen:type('Epistle III','https://mignereadingroom.org/PG/46/epistola_03/1015-1024'),
  yxAll:s('Letters I–XVIII',nyssen,'From Nicene and Post-Nicene Fathers, second series, V. Revised by Kevin Knight for New Advent. The pilgrimage letter is printed separately.','https://www.newadvent.org/fathers/2911.htm','Free','English',day),
  yxPlace:s(pilgrim,nyssen,'From Nicene and Post-Nicene Fathers, second series, V. Revised by Kevin Knight for New Advent.','https://www.newadvent.org/fathers/2913.htm','Free','English',day),
  yxSacred:s('Basil of Caesarea’s and Gregory of Nyssa’s Attitudes toward Pilgrimage','Brouria Bitton-Ashkelony','Chapter 1 of Encountering the Sacred, University of California Press, 2005, pp. 30–64. Free chapter from the publisher.','https://content.ucpress.edu/chapters/10231.ch01.pdf','Free','English',day),
  yxPGH:s('Archpastoral Letter in Response to the Tragic Murders at Pittsburgh’s Tree of Life Synagogue','Metropolitan Tikhon','Orthodox Church in America, 30 October 2018. On recognising a neighbour of another faith.','https://www.oca.org/holy-synod/statements/his-beatitude-metropolitan-tikhon/archpastoral-letter-in-response-to-pittsburgh-synagogue-tragedy','Free','English',day)
}
function pg(column:number,where:string):Citation{
  return ['yxPG',where+' · col. '+column,'page='+(6+Math.ceil(column/2))]
}
function letter(id:string,title:string,source:string,last:number,page:number,span:string,minutes:number,lead:string,cue:string,note:string,...references:Citation[]):Special{
  return {person:'gregory-nyssa',title,note,reading:{source,work,minutes,lead,span,cue,local:['nyssa-'+id,0,last],anchor:'page='+(20+page),references}}
}

export default {
  sources,
  books:{
    [work]:{title:'Letters of Gregory of Nyssa',by:nyssen,genre:'Own words',scope:'Four complete letters here · thirty-seven in Silvas',
      note:'How much can we learn about someone from the end of a letter? With the prayers in church just over, Gregory writes very fast. He is thirsty.\n\nBegin with [the wheel in the mud](#/read/nyssa-home) and keep an ear out for the two things he does in company. Turn the page in the printed book to [a young man’s danger](#/read/nyssa-case). Suddenly one of those things seems impossible.\n\nFor a second evening, take [the case against a pilgrimage](#/read/nyssa-pilgrim) to [three women in Jerusalem](#/read/nyssa-women). Read at least the greeting and the first paragraph before you decide how Gregory felt about his own visit. The longer letter contains an explicit defence of hatred of Jews and others. The note there reads it against his own account of who our neighbour is.',
      borrow:'Ask for Anna Silvas. There is a life of Gregory, an account of how he wrote his letters, a chronology and a much larger collection in English. To find these four in a different order, use the titles and the names below. Look also for Hierius under the plea for Synesius.',
      editions:[
        ['yxSilvas','For sustained reading and the family history. The number of letters comes from the publisher.'],
        ['yxAll','Eighteen letters in the old English selection, revised. Choose 3 for the return, 4 for Synesius and 17 for the three women.'],
        ['yxPlace','The pilgrimage letter stands on its own here too.'],
        ['yxCity','For the text used here and the questions of date and recipient. Ogle, III and IV, pp. 529–530.','page=549'],
        ['yxJerusalem','Moore, On Pilgrimages, pp. 382–383.','page=402'],
        ['yxWomen','Moore, XVII, pp. 542–545.','page=562'],
        ['yxPG','Greek and Latin. II on pilgrimage and III to the women begin in columns 1009 and 1016. VI on the return and VII on Synesius begin in columns 1033 and 1036.','page=511'],
        ['yrContents','The translators · see the letter numbers under part VI and the note at the foot.','page=17']
      ]}
  },
  extras:{
    'nyssa-home':letter('home','A wheel on dry ground','yxCity',2,529,'Letter III · To Ablabius, pp. 529–530',4,
      'Did the journey go well? A bishop who has been prayed for sends back a little account of the weather.',
      'Begin at The Lord, read down the second column of p. 529 and turn the page. Stop at his thirst. The heading gives the name by which to find the letter in English.',
      'In the town the sound of a wheel can bring a crowd running. What can a letter do for the one person whose prayers have reached Gregory and who must wait for news? Take the joy and the tears straight on to [the appeal for Synesius](#/read/nyssa-case).',
      pg(1033,'Greek · VI, with a note on two possible dates'),['yxWSCity','English transcription with notes'],['yxGrCity','Search the Greek by word']),
    'nyssa-case':letter('case','The right to plead','yxCity',2,530,'Letter IV · To Cynegius, p. 530',2,
      'A young man’s life is at stake. Listen for the moment when the bishop who can put his case to the authorities discloses his own interest in it.',
      'Read from We have a law to the refusal to go into details. The printed heading is disputed. See note 8 at the foot of the left column.',
      'What could it cost the official to say no to this man of God? There is another silence here. We have only Gregory’s word about the mishap. How might the request sound to somebody with a case against Synesius?',
      pg(1036,'Greek · VII, with a different name in note 29'),['yxWSCase','English transcription'],['yxGrCase','The appeal in Greek']),
    'nyssa-pilgrim':letter('pilgrim','How far to Jerusalem?','yxJerusalem',5,382,'On Pilgrimages · pp. 382–383',10,
      'Does a Christian who has seen the tomb have an advantage over one who has never left Cappadocia? Gregory’s correspondent has a community to advise. Gregory, inconveniently, has been to Jerusalem himself.',
      'Read the whole letter, from the question to the distribution of the gifts. At his objection to helping a woman mount, keep a place for the account of his own transport.',
      'Try listening from the roadside. What would the answer sound like to a woman unable to make the journey? And to a woman who could? Gregory offers real freedom from one kind of spiritual contest. Then he manages to get another under way between two places. Now [meet three people he saw there](#/read/nyssa-women).',
      pg(1009,'Greek · II'),['yxWSPlace','English transcription with notes'],['yxGrPlace','The argument in Greek'],['yxSacred','Bitton-Ashkelony on the scope of the objection · pp. 61–62','page=32']),
    'nyssa-women':letter('women','Three women in Jerusalem','yxWomen',11,542,'Letter XVII · pp. 542–545',16,
      'Gregory writes of a joy he said very little about in his advice on pilgrimage. Then he takes the women into a dispute. The fourth section explicitly defends hatred of Jews and others. Read the note there with the Gospel open. The first two sections can also be read on their own.',
      'Begin with the names. Read through the wish for their health to the final prayer. At the new altars go back to the beginning and ask where he has already seen Christ.',
      'What can he ask of these three women on the strength of having recognised something so beautiful in them? It matters that one of his requests concerns their allegiance in a quarrel. Try [his advice to a friend in Cappadocia](#/read/nyssa-pilgrim) again. How much of this letter could you have guessed from that one?',
      pg(1016,'Greek · III'),['yxWSWomen','English transcription with notes'],['yxGrWomen','The letter in Greek'],['yxSacred','Reading the two accounts together · pp. 51–53','page=22'])
  }
} satisfies Batch

type Notes=Record<number,[string,string,Citation[]]>

export const homeNotes:Notes={
  0:['The signal to rain','He has framed a very short account of Providence. The country receives its water, the travellers keep dry and even the mules have a rest. What does it cost to recognise a kindness in so little? Gregory can tell you what he received in that hour. It would take quite a different knowledge to read off God’s intentions towards a traveller caught in the storm.\n\nThe Red Sea is Ogle’s way of spelling out what Gregory calls the Israelite wonder.',
    [pg(1033,'Look for Ἰσραηλιτικὸν θαῦμα'),['nzCloud','The crossing · Exodus 14.21–22','02014021']]],
  1:['Which return?','Editors have taken this for his return from exile or his coming back after the council at Constantinople. The English note prefers the first on the strength of the tears. Try the argument. How long must someone have been away to be greeted like this?',
    [['yxCity','The alternatives · p. 529, note 5','page=549'],pg(1033,'The Latin note above VI')]],
  2:['Before there was time for a drink','At first the river has a road running beside it. Follow the second stream. It goes indoors. It takes a moment for the eye to resolve it into women and the light of their torches. By the end the long description of the journey has to be reconciled with Gregory’s parting assurance that he is writing at top speed.\n\nLook for the wax tapers again in [his account of Macrina’s funeral](#/read/life-of-macrina-9). There the light shines in the hands of deacons and servants. Where have the women taken their places?',
    [pg(1036,'The stream · ῥύακα πυρός')]]
}
export const caseNotes:Notes={
  0:['Which half?','Paul gives two commands in a single verse. Gregory reverses their order. Ogle quietly puts them back again. Hearing the Greek in its own order, we reach the joy last, only to hear it is almost impossible to find. If you have just come from [the road into town](#/read/nyssa-home), you know at least one exception.',
    [['scilLove','Paul’s order · Romans 12.15','53012015'],pg(1036,'Start at κλαίειν, to weep')]],
  1:['How closely related?','The Greek is more forthcoming than “not unconnected”. He is one of Gregory’s own kin. The letter leaves the degree of kinship open. The writer is asking someone in power to make every effort on behalf of one of his own people. Who might have the same need and no such relation?',
    [pg(1036,'Look for γένους beside Synesius')]],
  2:['Who decides?','You can find this letter under two names. The Latin introduction hazards Cynegius. The note below reports a manuscript addressed to Hierius the governor. The English editors see the same evidence and are confident enough to rule out Hierius. Keep the office in view even if the name changes.\n\nGregory proposes a separate approach to the accusers. Nothing here tells us how they answered, or what became of the young man.',
    [pg(1036,'Compare fortasse above VII with note 29 below'),['yxCity','Ogle’s heading and note 8 · p. 530','page=550']]]
}
export const pilgrimNotes:Notes={
  0:['A missing beatitude','Listen for a tool in the first paragraph. A craftsman lays a straight edge against the work to discover where a correction is needed. Gregory takes two passages as his measure. In one, who is blessed? In the other, a visit does earn a mention. Whom does the visitor travel to see?',
    [['philMatthew','Matthew 5.3–12','48005003'],['matt25','The visits · Matthew 25.34–40','48025034']]],
  1:['Whose risk?','These men and women have chosen a life apart. Gregory fears what the journey may do to the habits they hope to preserve. Yet one person in particular stands to lose the freedom to travel. His assumption that a woman cannot mount without help slides into the judgement that for her to accept it would be a fault. The need of a hand to steady oneself carries no such disgrace.',
    [pg(1012,'The two possible helpers')]],
  2:['More of the Holy Spirit?','His way of testing the claim is to look first for signs of worship and then for the conduct one might hope to see as its fruit. His preference for home is unmistakable. These sweeping accusations against the people of Jerusalem tell us the temper of the dispute. They give us no means of comparing crime in the two places.',
    [['yxSacred','A historian on the local rivalry and its limits · pp. 61–62','page=32']]],
  3:['Who paid for the journey?','Gregory had the use of public transport supplied by the emperor. The two Greek verbs give him something else the lone traveller might have to do without. They sang the psalms together and they kept the fast together. A little mobile monastery, just where he has been telling his friend it would be almost impossible to lead such a life.\n\nHe had church business in the region. For a quite different reason to travel, see the vow in the [opening of his letter about Macrina](#/read/life-of-macrina-1).',
    [pg(1013,'The waggon and the two verbs'),['ymClarke','The meeting at Antioch · pp. 17–18','page=21']]],
  4:['Lodging for the night','One of the dangers of travel was the inn. Now he asks about the lodging God might find in a human being. It is a beautiful reversal, sharpened by the promise he draws on. Who is it that walks?',
    [pg(1013,'The guest quarters · καταγώγιον'),['nvPoor','Dwelling and walking · 2 Corinthians 6.16','55006016']]],
  5:['A journey without leaving home','The departure from the body borrows a turn of phrase from Paul’s longing to be with the Lord. In the same passage Paul insists on his desire to be clothed with life. This is a play on two sorts of absence, never a reason to hasten death. Watch how Gregory distinguishes the command given to a small company waiting for Pentecost from what is possible after the gift.',
    [['nzInBody','2 Corinthians 5.4–8','55005004'],['nclFeet','The wait · Luke 24.49','50024049'],['syPentecost','The fire · Acts 2.1–4','52002001'],['nzWaters','The wind · John 3.8','51003008']]]
}

export const womenNotes:Notes={
  0:['A second Bethlehem','In [the other letter](#/read/nyssa-pilgrim) he could have believed in the birth without seeing Bethlehem. Here he goes much further. He has seen Bethlehem twice. Watch how carefully he fits a change in the person before him to each of the places. The weight of a stone goes into an account of what it is like to have been deceived for a long time.\n\nWhen you get to the cloud, has the body been left behind?',
    [['nnGalFour','Christ formed in you · Galatians 4.19','56004019'],['ncPaul','Walking in a new life · Romans 6.4','53006004'],pg(1016,'The opening and the signs')]],
  1:['A place with footprints','What sort of holiness in a place would require everyone in it to be good? See where Gregory takes us for evidence of how bad things are. He gives us the words as the Lord’s. Look for them in the first letter of John.',
    [['nzThree','The world · 1 John 5.19','70005019']]],
  2:['How many enemies?','He has found a use for the faculty of hatred. One can turn against evil, which comes in as many forms as there are markings on a snake. And everyone with whom one shares a human nature counts as a neighbour. Remember the word “all”. What would it take to hold to that reading when a neighbour actually opposes us?',
    [['perEve','Where the enmity begins · Genesis 3.15','01003015'],pg(1017,'The common nature and the turn that follows')]],
  3:['Read one verse further','Gregory has used a sentence from Matthew as a command. In the Gospel it is what the hearers have been told. Read on one verse for what Jesus tells them to do about their enemies.\n\nThe Greek does name Jews, people he calls idolaters and followers of Arius as people it pleases God to hate. The contradiction with the claim he has just made for every human neighbour is his. The plea for peace which follows can be heard without accepting its dreadful price. Jews have no need to establish their right to be our neighbours.\n\nAfter the murder of eleven Jews at prayer in Pittsburgh, Metropolitan Tikhon asked Orthodox Christians to recognise their neighbour in a person of another religion. Read that letter and the Catholic council’s rejection of antisemitism alongside this paragraph.',
    [['philMatthew','The two verses together · Matthew 5.43–44','48005043'],pg(1017,'The words ἐχθροὺς δὲ λέγω and the list'),['yxPGH','Tikhon on the Good Samaritan and the synagogue'],['steinCouncil','Nostra aetate · Paragraph 4, hatred and persecution']]],
  4:['One piece of cloth','There are two scenes here. At the cross, soldiers faced with a garment in one piece agree to keep it whole. In Corinth Christians who owe their faith to different preachers are on the point of dividing Christ. Why should the soldiers have the better of the comparison?',
    [['taJohn','The tunic · John 19.23–24','51019023'],['xeniaCor','The names · 1 Corinthians 1.12–13','54001012']]],
  5:['The limit of improvement','Suppose for a moment that the Son could be better tomorrow. Something good would then be missing today. Much of the weight of this paragraph falls on the assumption that a God who wanted for anything good would hardly be God. How, then, could this Son have had a childhood?',
    [pg(1020,'The two short questions')]],
  6:['A hand on a sick body','The beam can pass into darkness and change it. Now he wants an image in which someone actually touches another. In the comparison the doctor can cure without contracting the illness. Its point lies in what the touch can do for the patient. Doctors themselves know that contact can carry a risk.',
    [pg(1020,'Light and the doctor')]],
  7:['What belongs to us?','Luke gives him a child who grows. Gregory needs every sign of that growth to be real. And yet he cannot count sin among the things a child must acquire in order to be fully human. A person can be complete without it. That is a great deal to say about us all.\n\nHis comparison depends on an account of bodily impairment which can wound a reader. A disabled body tells us nothing about guilt, a person’s capacity for holiness or how much of our common humanity someone possesses. The question here concerns an injury to the power of choosing the good.',
    [['dictaTemple','The last line of the childhood story · Luke 2.52','50002052'],['yrMeeting','Francis on the gifts a community can fail to recognise']]],
  8:['At once','The crucial words in this paragraph are the ones that rule out an interval. Can we point to a time, even at the very beginning of the pregnancy, when the child is there and the Son of God has yet to come? Gregory’s answer has implications even for the title by which one might address Mary.',
    [['blEcho','The overshadowing · Luke 1.35','50001035'],['scilHonour','Without deceit · 1 Peter 2.22','68002022']]],
  9:['Held at both ends','A physician stoops to lift someone who is lying down. Imagine how that might be done. One end of a life is birth, the other death. At death there are two things to hold even at that one end. If Christ’s soul is with the thief, who keeps company with the body in the grave?\n\nHe couples the absence of decay at death with the absence of sexual pleasure at conception. It is worth asking how much of the argument about being held at both ends depends on his judgement about pleasure.',
    [['scLk23','The promise of Paradise · Luke 23.39–43','50023039'],['nzTested','Through death · Hebrews 2.14–15','66002014'],pg(1021,'The care of the physician')]],
  10:['What would another altar mean?','The dispute has reached the point where worshipping together is in question. For Gregory, to call Mary the Mother of God identifies the child. That is why a title for her comes here in the course of an argument about him. We have Gregory’s accusations, including his scorn for hopes he associates with Jewish sacrifice. We have no answer here from the people at the other altar.',
    [pg(1024,'The titles Θεοτόκον and Ἀνθρωποτόκον')]],
  11:['What he asks of them','A prayer for their souls and bodies comes readily after so much care to hold the two together. But notice what he has managed to ask them to carry before he prays. Their lives might confer prestige on a leader. Why should they trust this one?',
    [['yxWomen','End of the letter · pp. 544–545','page=564']]]
}
