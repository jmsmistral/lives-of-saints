import {webText} from './batch.ts'
import type {Citation} from './model.ts'

type Notes=Record<number,[title:string,note:string,sources:Citation[]]>
const council: Citation=['steinCouncil','Nostra aetate · 4',webText('the Jews should not be presented as rejected')]
const dialogue: Citation=['nnPat','Bartholomew · A Journey of Dialogue',webText('Embracing Our Jewish Brothers and Sisters')]

export const kartliIntroductions:[number,string][]=[
  [4,'Her father calls Nino an orphan as he leaves her. The devotion of a parent gives no permission to abandon a child.'],
  [5,'The Christian narrator assigns blame to Jews for the death of Jesus. Collective guilt is a charge to reject. See the note on the teacher’s story.'],
  [7,'The king wants a young woman as his wife without her consent. The fugitives’ penance puts no responsibility for his acts on them.'],
  [10,'The book takes us into the fear and exhaustion of someone on a long journey. Leave the stone pillow to the story.'],
  [17,'The vision about giving earth to a couple grieving their childlessness belongs to the Life’s account of the garden. Do not imitate it or take it as a promise of children.'],
  [18,'The night watches and healing stories in this passage give no rule for sleep or advice for treating illness.'],
  [19,'The words ascribed to Jews in this chapter include a terrible judgment on their own people. The passages that follow cannot be used to charge any people with the death of Christ.'],
  [21,'Two people die in this and the next passage. One of them is made to pronounce a curse on her people.'],
  [24,'The story gives its Christian account of the Jewish people to a Jewish speaker. Read with the caution below.'],
  [26,'The first cure is of a seriously ill child. The story gives no grounds for delaying treatment or for blaming anyone if a child does not recover.'],
  [27,'The Life tells of a cure after a long illness. Prayer and the work of caring for someone can go on together.'],
  [30,'The account of an evil spirit is no warrant to diagnose another person or to attempt an exorcism. In distress seek care and appropriate pastoral help.'],
  [31,'Here a king is ready to put his wife and other Christians to death.'],
  [35,'Visions of catastrophe and violence follow, including a threat against the Jewish community.'],
  [37,'This begins in the last moments of a vision of the city under attack.'],
  [38,'Healing is a gift in this story. Christian faith requires no particular outcome for a person who lives with illness or disability.'],
  [47,'There are accounts here of childlessness and of the death of a child. No one owes a vigil to a loved one who has died. The account of a child restored is no measure of the faith of a grieving parent.'],
  [49,'Nino objects to forced conversion. After her protest the writer reports violence and punitive taxes.'],
  [52,'The reading takes us to the bedside of a dying woman.'],
  [56,'The king bequeaths a command to persecute other worshippers. A reader can refuse the command even as the narrator crowns his son.']
]

export const kartliNotes:Notes={
  0:['At the head of a Life','The Wardrops translate the text printed by Sabinin. Their notes give readings marked A.V. from a different edition associated with the Shatberdi collection. Compare the very beginning. In Sabinin the short date of the feast comes after some lines of verse. In the English we move from the title straight to the feast.',
    [['nnSabPdf','Plate before the Life and opening in Georgian · p. 119','page=130'],['nnWardPdf','Translators’ preface · p. 3','page=11'],['nnWBio','The brother and sister who translated the book']]],
  2:['Provisions','The prisoners have received Communion. At the end of the book the language of food for the road will do the same work in the [request from Budi](#/read/kartli-27).',
    [['nnWardPdf','Food for the journey · pp. 8 and 53–55','page=16']]],
  5:['What the girl is told','The Christian account gives Nino a teacher who can find a home for every garment in the Passion story. Follow one thread back to John. His soldiers divide the clothing. He names no country to which the tunic travelled. He cannot be made to support a charge against the Jews as a people. Read Paul’s own answer to the question whether God has rejected his people.',
    [['taJohn','John 19.23–24','51019023'],['nnRom','Romans 11.1 and 28–29','53011001'],council,dialogue]],
  6:['The blessing','It is Nino who asks to go. Look at the words spoken over her. In what sense could the wanderer become a haven? Compare the account in which the Mother of God herself gives the young woman a cross.',
    [['ninoO','The vision before the journey'],['nnWardPdf','Nino’s own cross · p. 23','page=31']]],
  7:['Three verbs to compare','Here, before reaching Kartli, Nino baptizes. On p. 23 a group of disciples must wait because no priest is there. On p. 42 it is harder to tell what part Nino has in the baptism of the king. The difficulty is in the text. These lines do not give a rule for the Church’s practice.',
    [['nnWardPdf','Riphsime and the community · p. 13','page=21'],['nnWardPdf','Abiat’har and the women · p. 23','page=31'],['nnWardPdf','King and queen · p. 42','page=50'],['nnLom','Lomidze’s argument · pp. 61–62','page=53']]],
  10:['Inside the brackets','The notes trace a break in the variant the translators call A.V. Look for the sign of its return on p. 18, beside the end of the list and Nino’s prayer. On that page even the quarter where she lodges can be different. The translators give a Roman quarter in one copy.',
    [['nnWardPdf','Note 3, near the foot · p. 16','page=24'],['nnWardPdf','Notes 1 and 2 · p. 18','page=26']]],
  12:['One saying, twice over','A foreign woman has just said that she cannot speak to strangers. Look where the storyteller puts the words of Paul about male and female. In the letter itself the line also joins Jew to Greek, slave to free person. In a Life of a woman who calls herself captive, all three pairs bear reading together.',
    [['anGal','Galatians 3.27–29','56003027'],['nnWardPdf','The second saying · p. 17','page=25']]],
  15:['A prayer for the people in the street','See how late the hail falls. If the crowd were still outside, how would that alter the meaning of the prayer? Look again at what Nino thinks God sees in the people as they pass.',
    [['nnWardPdf','The end of the prayer and the flight · pp. 20–21','page=28']]],
  17:['The interpreter','Read note 4 on p. 22 in the scan. Even the information given to the interpreter about captivity depends on which copy one follows. In the royal garden the first message needs no interpreter.',
    [['nnWardPdf','Shroshana · p. 22, last note','page=30']]],
  18:['Two places to begin','One can read this as a practice of learning. Nino takes time to stand before the cross. She also walks to a part of town where people know more about the subject of her prayer than she does. The brambles and the altar are two moments in the history of one place as this Christian narrator imagines it.',
    [['nnLc','Urbnisi, Mtskheta and Jerusalem · p. 60','page=79'],['nnWardPdf','Tent and altar · p. 23','page=31']]],
  19:['Who speaks for whom?','The letter that Abiat’har says he receives makes Jews accuse themselves. Giving a character the first person can make an accusation sound like evidence even when the voice comes to us inside a much later Christian story. Nothing in that story entitles us to repeat its charges. For a Jewish speaker speaking in his own letter read Paul on the gifts and calling of God.',
    [['nnRom','Romans 11.28–29','53011028'],council,dialogue]],
  21:['How far back?','At the foot of p. 27 the narrator calls Eliozi his father. On the next page he calls him his father’s father. The same family seems to be present both at the Crucifixion and in Nino’s day, three centuries later. Treat the family’s hearing of a hammer blow as a way of bringing the Passion home.',
    [['nnSecondPdf','The two accounts of kinship · pp. 27–28','page=37'],council]],
  22:['Three griefs','A woman longs to have been present at the Crucifixion, has lost her mother and mourns Jesus. The alternative in the translators’ second note makes one of these a longing for the tunic itself. Hold the two readings together when the king wants the garment.',
    [['nnWardPdf','Note 2 · p. 28','page=36'],['taJohn','The soldiers’ lots · John 19.24','51019024']]],
  23:['A way to find a church','Another traveller, another stone where someone rests his head. Jacob wakes to discover where he has spent the night. Here a story of sleep gives a way to find a house of prayer in a city. See the suggestion in the fourth note on the page.',
    [['nnGenesis','Genesis 28.11–19','01028011'],['nnWardPdf','The editors on the altar · p. 29','page=37']]],
  24:['Inside and outside the dream','Notice where the feathers change colour. Christians reading a river as a sign of baptism can also ask what happens when Sidonia is made to describe the condition of the Jews outside the dream. Can the life of the garden be celebrated without taking joy in someone else’s loss?',
    [['nnRom','Romans 11.1','53011001'],council,dialogue]],
  26:['Whose mother?','An infant prince in [Socrates](#/read/nino), a boy of high birth here, a child whose mother goes from house to house in [Rufinus](#/read/nino-rufinus). Notice what the additional detail about the mother’s opposition brings to the scene on the cloth.',
    [['nn2Pdf','Socrates · I.20','page=58'],['nnGPdf','Rufinus · X.11','page=478'],['nnReport','Sterk · note 69']]],
  27:['The rest of the day','The servants arrive at the sixth hour, about noon. The text gives no measure for the length of the prayer except the time the attendants must have waited. The close of the paragraph takes us into a longer work. Who among the new teachers has been a pupil of Nino herself?',
    [['nnWardPdf','Queen Nana · p. 32','page=40']]],
  30:['One spark','Let the first list set the scale of the gift. What might change in a man required to see his own power within the height of the heavens, the breadth of the earth and the depth of the sea? Look for the spark again when the [cross stands on the hill](#/read/kartli-24).',
    [['nnWardPdf','The furnace · pp. 34 and 49','page=42']]],
  32:['Who else is in the dark?','Compare [Theodoret’s hunt](#/read/nino-theodoret). He has answered the question the king asks here. There the other hunters are in sunlight. In this Life the man praying is unable to tell.',
    [['nn3Pdf','I.23 · p. 59','page=79']]],
  37:['Who kept watch?','In the earlier accounts the woman stays alone. Here the last wakeful disciple tells the story of the light and the rising of the pillar. What is this other person able to tell us about the saint’s own bewilderment?',
    [['nnGPdf','The woman on her own · p. 976','page=480'],['nnWardPdf','Sidonia · pp. 40–41','page=48']]],
  38:['Before the cure','There are dots just after Nino’s question. A reader of this page has to make room for an answer. The third note supplies the young man’s actual reply in a different text of the Life.',
    [['nnWardPdf','Note 3 · p. 41','page=49']]],
  40:['Who stood over the king?','Under someone’s hand is an intimate way of placing the king in relation to the woman who taught him. Read the first note on this page as well. It shortens our view of events dramatically. In another account the answer to the question about hands would have to come from somewhere else.',
    [['nnWardPdf','Ambassadors and clergy · p. 42, note 1','page=50'],['nnLom','Lomidze on how a woman’s mission was remembered · pp. 60–62','page=52']]],
  42:['What the king owes','First the good news travels by way of people he calls strangers. Then Nino, within a paragraph, is blessing God for the very different form of kinship that David’s name makes audible. Come back to that name when you read the king’s judgment about the people who brought the garment.',
    [['nnWardPdf','Prayers of Mirian and Nino · pp. 44–45','page=52'],dialogue]],
  45:['One of the women has a cross','Find Salome at the start of the paragraph. Follow her to the [deathbed](#/read/nino-salome). What two things does the writer think can be entrusted to this woman?',
    [['nnWardPdf','Salome of Ujarma · pp. 47 and 55','page=55']]],
  49:['How much time?','The translators place Abibos in the sixth century, long after Nino. Within a single paragraph the story looks ahead from the expeditions into the mountains to the continued existence of communities outside the Church in the writer’s day.',
    [['nnWardPdf','Note 10 · p. 52','page=60'],['nnLoos','A historian on the distance between memory and copy · p. 63','page=3']]],
  52:['What Nino has said so far','She calls herself a captive or a stranger. The hearers have already named her one who frees captives. Which part of her story do they think is missing? Which part do they already know by heart?',
    [['nnSecondPdf','The women’s questions · p. 55','page=65'],['nnLom','A captive and a pilgrim · p. 61','page=53']]],
  53:['The place where she asked to stay','Budi in the old translation. The church account calls it Bodbe. The author has a date for Nino’s death. A date given in a Life has a different force from the feast kept by a living community.',
    [['ninoO','The place of burial at the end of the notice'],['ninoN','The Roman commemoration under Ninon']]],
  56:['What the king leaves behind','Look down at the note about the ashes on p. 58. The parallel in a story of war explains a detail. It does nothing to justify the cruelty. On p. 52 Nino has already told the king what she thinks of using a sword to preach the gospel.',
    [['nnSecondPdf','The end of Mirian’s reign · pp. 57–58','page=67'],['nnWardPdf','Nino’s answer to the king · p. 52','page=60']]]
}

export const socratesNotes:Notes={
  0:['What the historian finds strange','Look at who is experienced in medicine in this sentence. The chapter can put its “barbarians” at quite a distance from a Roman reader, then assume that if a prince is ill the sensible people to consult are the local women. See also the first footnote on p. 24 for doubt about the story of migration from Spain.',
    [['nn2Pdf','I.20 · p. 24, note 1','page=58'],['nnLoos','Kartli and Egrisi · pp. 61–63','page=1']]],
  1:['Where the gifts go','Who actually has to refuse the gifts? In [the earlier account](#/read/nino-rufinus) the queen speaks for the captive before the money has left home. Here something has to be sent back.',
    [['nnGPdf','Last line of p. 974 and first lines of p. 975','page=478']]],
  2:['The preachers','Follow the two speakers back to the room. What have they actually seen or felt? [Sozomen](#/read/nino-sozomen) puts one more person in front of the women.',
    [['nnReport','Sterk on the change of speakers · notes 71, 78–79']]],
  3:['A space below the column','The king sees part of the miracle. Most of the prayer has happened quite outside his sight. If someone told him that his prisoner had gone there after dark, Socrates does not say who. [Sidonia](#/read/nino-sidonia) will have a place in that interval in the Georgian account.',
    [['nnWardPdf','Before dawn · p. 40','page=48']]],
  4:['Two ways to name an informant','Read the [last paragraph of Rufinus](#/read/nino-rufinus). There Bacurius has a different title. Rufinus knows him in Jerusalem. Do the details about his later career in Socrates answer the question of how Bacurius knew what happened in the woman’s room?',
    [['nnGPdf','Rufinus · X.11, p. 976, lines 18–22','page=480'],['nnMission','Sterk on the identity of Bacurius · notes 65–67']]]
}

export const rufinusNotes:Notes={
  0:['An old word for the neighbours','There is a diminutive in the Latin, mulierculis. The writer can sound patronising about the very women on whose curiosity the whole encounter depends. And notice his repeated novitas. Which is stranger to the people who question her, the practice or the name?',
    [['nnGPdf','The beginning of p. 974','page=478']]],
  2:['To whom does the room belong?','The word cellula can suggest a very small room. A royal command could have the woman fetched. Here the command sends the queen herself through that little door. [Theodoret](#/read/nino-theodoret) even quickens her pace.',
    [['nn3Pdf','I.23 · p. 59','page=79']]],
  3:['A second witness','In [Socrates](#/read/nino) we hear what the woman would like for herself. Here compare the words before and after the direct speech. Does the king have the right to take this answer as the wish of his captive?',
    [['nn2Pdf','I.20 · top of the right column','page=58']]],
  4:['Day as a guide','The subject of the last verb in Latin is dies, the day itself. Daylight comes back to the whole world, and the daylight takes him home. What could “safety” have meant before he got lost?',
    [['nnGPdf','Rufinus · p. 975, lines 11–13','page=479']]],
  5:['Before baptism','Look at the word immediately before the instruction to build, tamen, “however”. The historian has indicated a limit to what the captive may say. He also thinks she can tell a king what a church looks like. When the word apostolus finally comes, who receives it?',
    [['nnReport','The word for an apostle · note 72'],['nnLom','The question of authority · pp. 61–62','page=53']]],
  7:['A small interval','A foot of air is left between the column and its base. In [the later anonymous history](#/read/nino-anonymous) look for what the woman is afraid will happen to the other people there if the column does not move.',
    [['nnAG3','III.10.14–18 · p. 11','page=11']]],
  8:['By name','Rufinus praises Bacurius a second time, in the next book. The man has become a character in the history himself. The kingly title in the first account and the Roman military titles have given historians some work to do. Keep to what Rufinus says about where they met.',
    [['nnGPdf','XI.33 · p. 1038, line 17','page=542'],['nnMission','Notes 65–68 on the man in two books']]]
}

export const sozomenNotes:Notes={
  1:['The religion of his fathers','Spend a moment with the grounds on which this man hesitates. How has the narrator described the woman’s continued loyalty to her inherited worship under other people’s rule?',
    [['nnSozPdf','II.7 · p. 263, compare the two columns','page=297']]],
  2:['Still beside her','Here the woman who first taught the queen is still beside her when she teaches others. In the English translation look for a single “and”. The two accounts are close enough for a conjunction to make a difference.',
    [['nnReport','Sterk · notes 78–79'],['nnGPdf','Compare p. 975, lines 20–21','page=479']]],
  3:['Like machinery','The comparison at the end reaches back to the beginning. What the witnesses see seems to be happening by means of the very thing the builders have had to give up using.',
    [['nnSozPdf','Either side of the page turn · pp. 263–264','page=297']]]
}

export const cyrrhusNotes:Notes={
  0:['The change of country','Frumentius belongs to the preceding story about what the old version calls India. Theodoret has moved on to Iberia. Watch his generalisation about ignorance of medicine give way to quite a specific account of the value of a neighbour’s experience.',
    [['nn3Pdf','I.22 and 23 · p. 58','page=78']]],
  1:['What to build','The captive asks a queen to build a church before the king ever thinks of going hunting. The contrast with [the conversation in Rufinus](#/read/nino-rufinus) is easy to miss. There the queen has another suggestion about what to give.',
    [['nnGPdf','The gift · pp. 974–975','page=478']]],
  2:['Two names from Scripture','First the hunter becomes Paul on the road to Damascus. Then a woman who has been taken captive becomes Bezalel, the man filled by God with skill to make the meeting tent and its furnishings. The historian invites us to see the work of the Spirit in a plan somebody has to draw up.',
    [['acts9','Acts 9.3–9','52009003'],['nnTent','Exodus 31.1–11','02031001']]]
}

export const moktsevaiNotes:Notes={
  0:['Count the churches','Upper and Lower, brambles and garden. In a few sentences we have enough to picture our way from one church to the other in a city the writer expects us to know. In [the longer Life](#/read/nino-vine) we can stoop to look inside a much smaller building.',
    [['nnWardPdf','The altar · pp. 23 and 62','page=31'],['nnLc','Urbnisi and Mtskheta · p. 60','page=79']]],
  1:['Who finishes this prayer?','Read the last two notes on p. 62. There is a leaf missing. The editors supply the passage in brackets from another text, including the beginning of a prayer. The reader rejoins the manuscript in the middle of a sentence.',
    [['nnMok','Notes 1–2 · p. 62','page=70']]],
  2:['A little','In these four lines an act that must have been terrifying is measured by how far a sword moves. The [longer Life](#/read/kartli-26) lets us hear Nino herself object to the use of force. In Catholic teaching the freedom at issue belongs to the very act of believing.',
    [['nnWardPdf','Two tellings · pp. 52 and 63','page=60'],['nnDH','Dignitatis humanae · 10',webText('The act of faith is of its very nature a free act')]]],
  3:['To the same pillar','The affection shown at the end of the story has to be read in pieces, in the measurements of time and place. Who comes to Nino? Who receives the letter? And how long must we wait to learn where the queen will lie?',
    [['nnMok','What becomes of the pillar · p. 64','page=72']]]
}

export const nuneNotes:Notes={
  0:['The object of a promise','The Armenian at II.86.7 reads զԱստուածն Նունէի, “the God of Nuné”. The words “promising to worship Nuné” are in the Oxford print. The difference matters especially in a chapter devoted to the question of whom the people will worship.',
    [['nnArak','II.86.7 · Armenian with an English rendering','7'],['nnChor','The end of the second paragraph · p. 65','page=73'],['nnAboutAr','On the English at Arak-29']]],
  1:['The same roofs','Before a cross can be seen from the housetops, the account has to explain a visible change in the place of worship. Is there a corresponding change in the hour at which the people turn their eyes to it?',
    [['nnArak','II.86.10–15 · the worship from the roofs','10']]],
  2:['The nerve to say it','The writer breaks into the first person plural to say how bold a claim is about to be made. Which word is he preparing us for? Compare the title over the [first line in Georgian tradition](#/read/kartli-1).',
    [['nnArak','II.86.16–17 · the end of the chapter','16'],['nnWardPdf','The title · p. 7','page=15']]]
}

export const nouniNotes:Notes={
  0:['An open question','The question mark before Solomê belongs to the translation. If the woman here is the daughter of the king of Armenia named at the end, the last pages will send the reader back to the first.',
    [['nnDj','VIII and XI · pp. 71 and 87','page=79']]],
  1:['A dream full of letters','Here are two places in one letter of Paul, another in his writing to Corinth, and a woman running an errand in John’s Gospel. Try reading the answer to Nouni once without stopping. Then listen for the point at which the speakers in Scripture give way to the speaker in the dream.',
    [['anGal','Galatians 3.28','56003028'],['nnGalFour','Galatians 4.26','56004026'],['xeniaCor','1 Corinthians 1.24','54001024'],['avJohn20','John 20.17–18','51020017']]],
  2:['The end of VIII','For a moment we are left with a choice about whom to believe. Look at the first word of the next chapter and the name that follows it. How many people hear the priest speak?',
    [['nnDj','The change of chapter · p. 75','page=83']]],
  3:['One name in three forms','Nouni elsewhere, Nina and Ninau in these two paragraphs. Conybeare kept differences of spelling even where he could not explain their origin. Sidina is also called Sidonia.',
    [['nnDj','Conybeare’s note · pp. 83–84','page=91']]],
  4:['Who knows the rest?','The instruction about Solomê leaves most of the work to the people who have stayed around a sickbed. Look how little of the story needs to be given to them.',
    [['nnDj','XI · p. 88','page=96']]]
}
