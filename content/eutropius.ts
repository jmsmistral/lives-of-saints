import {s,webText,type Batch} from './batch.ts'
import type {Citation,GuidePart,Reading,Sources} from './model.ts'
import {olympiaSources} from './olympia-texts.ts'
import {protection,council,jew} from './harm-texts.ts'

const work='eutropius'
const day='2026-12-28'
const author='John Chrysostom'
const title='On Eutropius, the Eunuch, Patrician and Consul'
export const eutropiusLicence='https://www.matia.gr/pisth/pdf/pg_migne/John_Chrysostom_PG_47-64/In_Eutropium.pdf#page=1'
const bible=(title:string,url:string)=>s(title,'New American Bible, Revised Edition','United States Conference of Catholic Bishops.','https://bible.usccb.org/bible/'+url,'Free','English',day)
const sources:Sources={
  zyVol:{...olympiaSources.zcPress,title,edition:'Tr. W. R. W. Stephens. Nicene and Post-Nicene Fathers, first series, IX, 1889, pp. 249–252. The first of the two sermons printed under the name of Eutropius. University of Toronto copy, PDF, about 56 MB. Add 12 to the printed page.'},
  zyHom:s(title,author,'Stephens, 1889, Homily I. Wikisource transcription with the notes.','https://en.wikisource.org/wiki/Nicene_and_Post-Nicene_Fathers%3A_Series_I/Volume_IX/Two_Homilies_on_Eutropius/Homily_I','Free','English',day),
  zyGr:s('Εἰς Εὐτρόπιον · On Eutropius',author,'Δρόμοι της Πίστης, Ψηφιακή Πατρολογία, Cultural Heritage Management Lab, University of the Aegean, 2006. Four pages. Compare PG 52, cols. 391–396.','https://www.matia.gr/pisth/pdf/pg_migne/John_Chrysostom_PG_47-64/In_Eutropium.pdf','Free','Greek',day),
  zyNa:s('Homily I on Eutropius',author,'Tr. W. R. W. Stephens, revised by Kevin Knight for New Advent.','https://www.newadvent.org/fathers/1914.htm','Free','English',day),
  zyCpg:s('On Eutropius','Fourth Century Christianity','Wisconsin Lutheran College, CPG 4392. Incipit, date after Kelly and reference for Mayer and Allen.','https://www.fourthcentury.com/on-eutropius/','Free','English',day),
  zyCpg2:s('On the Arrest of Eutropius','Fourth Century Christianity','Wisconsin Lutheran College, CPG 4528. On the disputed identity of the refugee and questions of authorship.','https://www.fourthcentury.com/on-the-arrest-of-eutropius/','Free','English',day),
  zyAllen:s('John Chrysostom','Wendy Mayer and Pauline Allen','The Early Church Fathers, Routledge, 2000. ISBN 9780415182539. For the translation of this sermon see the entry for CPG 4392.','https://www.routledge.com/John-Chrysostom/Mayer-Allen/p/book/9780415182539','Purchase','English',day),
  zyFarag:s('What Makes a Church Sacred? Legal and Ritual Perspectives from Late Antiquity','Mary K. Farag','University of California Press, 2021. See pp. 79–80, 87–92 and p. 234, notes 136–142. Add 23 to the printed page. Open access PDF, about 49 MB.','https://webfiles.ucpress.edu/oa/9780520382015_WEB.pdf','Free','English',day),
  zyVU:s('Church Asylum in Late Antiquity, Concession by the Emperor or Competence of the Church?','Jan Hallebeek','In E. C. Coppens, ed., Secundum Ius, Gerard Noodt Instituut, 2005, pp. 163–182. See pp. 168–170. Vrije Universiteit Amsterdam repository, PDF.','https://research.vu.nl/ws/portalfiles/portal/2064588/church%20asylum.pdf','Free','English',day),
  zyEnt:s('Chrysostom, Eutropius, and Gainas (395–400)','Glen L. Thompson','Comparison of the church histories, 2019, 6.1. See Socrates VI.5 and Sozomen VIII.7 on facing columns. Fourth Century Christianity, PDF.','https://www.fourthcentury.com/wp-content/uploads/2019/07/6.1-Chrysostom-Eutropius-and-Gainas.pdf','Free','English',day),
  zySmoke:bible('Psalm 102','psalms/102'),
  zyMurder:bible('Exodus 21','exodus/21'),
  zyMercy:bible('1 Kings 1','1kings/1'),
  zyJoab:bible('1 Kings 2','1kings/2'),
  zyStranger:bible('Deuteronomy 10','deuteronomy/10'),
}

const comparison:Citation=['zyEnt','Two accounts of the sermon · PDF p. 19','page=19']
const debate:Citation=['zyEnt','The terms of the law in the histories · PDF p. 18','page=18']
const outcome:Citation=['zyVU','Hallebeek · the end of the story, p. 169','page=8']
const former:Citation=['zyVU','An enslaved man at court · p. 168','page=7']
const law:Citation=['zyVU','The people named in the law of 398 · p. 170','page=9']
const time:Citation=['zyFarag','The time allowed for appeal · p. 79','page=102']
const trial:Citation=['zyFarag','What his accusers said · pp. 87–88','page=110']
const light:Citation=['zyFarag','Farag on the ornament · p. 91','page=114']
const gold:Citation=['zbPages','Silver for a table · Matthew, Homily 50 section 4, p. 313','page=341']
const pentadia:Citation=['olyHist','What Sozomen says about Pentadia · VIII.7',webText('He treated Pentadia')]
const soc:Citation=['zdSocChr','What some people heard · Socrates VI.5',webText('while Eutropius trembling with fear')]
const bread:Citation=['anMatt','Two petitions · Matthew 6.9–15','48006009']
const passion:Citation=['scLk23','A prayer from the cross · Luke 23.34','50023034']
const meal:Citation=['avBethany','At table with Simon · Luke 7.36–39','50007036']
const page=(n:number,label:string):Citation=>['zyVol',label+' · p. '+n,'page='+(n+12)]
const gr=(n:number,label:string):Citation=>['zyGr',label+' · p. '+n,'page='+n]
const pg=(n:number,label:string):Citation=>['zcPg',label+' · col. '+n,'page='+(n<393?9:n<395?10:13)]

export const eutropiusNotes:Record<number,[string,string,Citation[]]>={
  0:['An occasion for an old text','The first word in Greek is Ἀεί, always. The fourth is νῦν, now. A sentence one could have said any day has become unavoidable today. In Ecclesiastes hear it twice, once before the preacher begins and again after the song about growing old.',[pg(391,'The opening'),['ynEmpty','Ecclesiastes 1.1–4','25001001'],['nvDust','Ecclesiastes 12.7–8','25012007']]],
  1:['What is left on the tree?','Now follow the wind. There is a point at which the sermon could end with the man stripped of office and everyone considerably wiser. Instead, the roots are beginning to move. There is still something very much alive here which can be lost.',[gr(1,'The wind'),outcome]],
  2:['An absence of friends','The man who had been able to feed a crowd has found a place where it is still possible to gather one. He has to be there himself. Who will have come out to see him this time?',[pg(391,'The cooks and their master'),pg(394,'Who left home to come')]],
  3:['Smoke or fruit?','At this point the English has smoke dispersing. Both Greek texts linked here have καρπός, fruit, where we might expect καπνός, smoke. There actually is smoke in section 2. See if you can hear how quickly the images are being used up.',[gr(1,'After the shadow'),pg(391,'Near the foot of the first column'),page(249,'The list in Stephens'),pg(393,'The second list')]],
  4:['Put it on the door','In Deuteronomy the words that go on the doorposts are to be repeated to the children of the house. John gives the words of another book that kind of presence in the house, then takes them out with us as far as the market. What would change if the words were on the inside of the door?',[['syDeut','Deuteronomy 6.4–9','05006004'],pg(391,'Where to write')]],
  5:['A voice from the next seat','Even saying the words over to oneself every day is insufficient. There are words of warning we can afford to address to someone else only if we are within earshot when they say the same thing to us.',[pg(391,'The exchange at the meal'),['syLe19','Who may reprove a neighbour? · Leviticus 19.15–18','03019015']]],
  6:['A runaway','Wealth has become a slave who can leave his owner in the lurch. There is a particular sting in using this comparison at the expense of someone who had himself been enslaved. When we get to the law about fugitives, notice the first category of persons it names.',[former,law,pg(392,'The word δραπέτης')]],
  7:['What does a friend owe?','The proverb comes from the same chapter of Proverbs as the honeycomb John will [serve to a rich man](#/read/harm-water) in another work. Read back one line. Which is more dangerous when you have made an enemy of the court, being rebuked in public or being loved in secret?',[['zxProverbs27','Three sayings · Proverbs 27.5–7','24027005'],pg(392,'The claim of a friend')]],
  8:['A dangerous means of securing oneself','It is a long way from having nothing more to do with someone who has fallen from favour to becoming safer by actively contributing to their distress. At the end of the sentence another course comes within reach. One could stay and look after them.',[page(249,'Near the foot of the page'),['scilLove','Romans 12.14–18','53012014']]],
  9:['A comparison between buildings','Think of the theatre as a place where a great man could expect a welcome. Imagine the church as a place where he knew he would be rebuked. Which of the two has just provided him with a door he can get through?',[pg(392,'The Church and the theatres'),outcome]],
  10:['How many people make a church?','The Church in this one image can run in all directions at once. The psalm of the broken snare celebrates something that has already happened. Who is to break this net, and is there still time?',[['ymSnare','Psalm 124.6–8','23124006'],gr(2,'The end of the sentence')]],

  11:['A protest which can be tested','Socrates says some people did hear this as a further injury to a man already down. Listen to the three things John says he is trying to do. For whom is he prepared to make a case as a physician here?',[soc,comparison]],
  12:['The use of another man’s fear','He has changed the direction of his address. Until just now he spoke to the man who had lost everything. Find the people in the room who can afford to make use of that loss as an education.',[page(250,'The change of address'),['scilKing','A charge to the rich · 1 Timothy 6.17–19','62006017']]],
  13:['Less than nothing','Stephens prints the Greek at the foot of the page. Read the list once taking it as a description of the world itself. Read it again as an account of what can be depended upon in public life. Does the last sentence make sense on both readings?',[page(250,'Note 1'),pg(393,'The second list'),['ncGardens','The things I made · Ecclesiastes 2.4–11','25002004']]],
  14:['Who was he?','Eutropius had been a slave. He became grand chamberlain and consul. The man whom John describes as having made everyone afraid had helped to bring John himself to the capital. Sozomen gives the story of the appointment an unusual amount of political detail.',[former,['olyHist','The choice of a bishop · VIII.2',webText('When John had arrived at Constantinople')],['zyEnt','The election as told by the historians','page=11']]],
  15:['How to see in the dark','We have heard about the lights of the procession. Now it is noon, and the man in whose honour the torches once burned can hardly make out the sun. Who is entitled to tell us what he is seeing? Listen for John acknowledging the limits of a description.',[pg(393,'The light at midday'),page(250,'The limit of speech')]],
  16:['A living image','Eutropius has done the drawing, if we take the grammar seriously. His own body has set an image before the congregation. It is still the preacher who has decided what constitutes a likeness and who should be made to look.',[gr(2,'Look for ἐν εἰκόνι'),light]],
  17:['Two times and several places','Yesterday and now. Stephens explains the “holy furniture” as the altar. The Greek σκεύη can include vessels. In section 4 John points to a column. In the histories the man is under the table. We can be fairly confident of the trembling. A precise plan of where he was at every point would take us beyond the evidence.',[page(250,'Note 2'),pg(393,'The interrupted voice'),pg(395,'The column'),comparison]],

  18:['A second disclaimer','The point of exhibiting someone in such distress has changed since the beginning of section 2. There the patient was still standing and the request was that he should look after himself. Who is to benefit from this next part of the treatment?',[pg(393,'Two protests in one column'),soc]],
  19:['The wings and the shield','John moves back and forth between two things that his enemy is to learn about the Church. In the psalm, a single verse about the protection of God has room for a bird and for armour. Try dividing the verse between power and love as he does. Where would you make the break?',[['scPs91','Psalm 91.2–4','23091002'],['nrLime','The city under the wings · Matthew 23.37–39','48023037'],light]],
  20:['A strange victory','The Greeks and the Jews have been conscripted as defeated spectators at an act of mercy. Compare Israel’s law of love for the stranger, grounded in a people’s experience of being at the mercy of strangers. There is an unexpected turn even within this triumphal picture. Look where the trophy is to be placed.',[pg(394,'Look for Ἕλληνας and Ἰουδαίους'),['zyStranger','Deuteronomy 10.17–19','05010017'],council,jew]],
  21:['The direction of a touch','The host in Luke knows something about the woman. The preacher supplies an occupation the evangelist leaves unspecified. His whole case now turns on which way the power runs between someone doing the touching and the body touched. For the comparison of the scene at the altar with the story at the meal see Farag, p. 91. The Gospel scene is in Luke 7. The reference to Luke 23 belongs to the next sentence.',[meal,['avBethany','What the host did not supply · Luke 7.44–48','50007044'],light,passion]],
  22:['The words of the servants','Might the speaker be asking too much of those who have suffered? Listen carefully to whose lips he gives the words and to whom the petition is addressed. The brackets in the edition of Luke here matter. See the note at the foot of the chapter on the textual evidence for the prayer.',[passion,pg(394,'The crucified speaker'),protection]],
  23:['What was the law?','Both historians tell the story to heighten the irony. Compare the much more particular list of people who could be claimed back and the question of the time allowed for an appeal. The man at the altar has made a public admission of the need for refuge. It does not follow that he had legislated for precisely his own case.',[debate,law,time,pentadia]],
  24:['Who is in the portrait?','The king in purple becomes more splendid if defeated men lie at his feet with their hands tied. Now put the lion back in front of the altar. Is the radiance of this place coming from the power to hold a man captive, or the power to keep him alive?',[pg(394,'The captured lion'),light,['zyMercy','The condition set by Solomon · 1 Kings 1.49–53','11001049'],['zyJoab','Another man at the altar · 1 Kings 2.28–34','11002028'],['zyMurder','Why the altar could not always protect · Exodus 21.12–14','02021012']]],
  25:['The congregation at Easter','John compares the size of the gathering to the crowd at Pascha. What kind of festival has this one man made possible? In a moment the people watching him will be given quite a precise part to play.',[page(251,'The comparison and the application'),pg(396,'An offering asked of the emperor')]],
  26:['Who is being watched?','People have come from rooms and a market place. For a moment the whole human race is on view. Then the preacher narrows the focus to a woman’s ageing face and exploits a contempt he can count on some of his listeners sharing. A [later piece of writing](#/read/on-harm-9) will use that same imagined face to expose the self-deception of a powerful man.',[pg(394,'The sponge'),['zcHarm','On harm · Section 9, p. 8','page=8']]],

  27:['Less visible','John is being very exact about the difference between having been famous and being worth looking at. Here is the least significant man in the world. It has taken a church to hold the people who want to see him.',[pg(394,'The last lines of the column')]],
  28:['No chain','Follow the movement that takes us from an entire inhabited world shaking to a single body held in one place by fear. We could take the column as one more bit of decoration in a magnificent building. To the man who cannot move away from it, what is it?',[gr(3,'The pillar'),pg(395,'The first few lines')]],
  29:['Give the verses back their endings','In the sermon the texts about the grass and the smoke run together. In Isaiah the grass is followed by a word that stands. In Psalm 102 the person who is vanishing is speaking to someone. What would happen to the sermon if the congregation were to hear the petition as well as the description?',[['anIsaiah','Isaiah 40.6–8','29040006'],['philPsalm','Psalm 37.1–4','23037001'],['zySmoke','Psalm 102.2–6','23102002'],['yaSeeing','The flower and the good news · 1 Peter 1.23–25','68001023']]],
  30:['The beggar has a harbour?','In section 2 this same preacher reached for a beggar wasting away for want of food to make us understand extremity. Now he is quite sure a poor man seeing this would prefer the safety of his present condition. Try the argument on the person whose table he has [covered with silver](#/read/chrysostom).',[pg(393,'The earlier comparison'),pg(395,'The haven'),gold]],
  31:['A remedy for everyone','Hear the confidence with which the speaker says what each member of the congregation will carry home. In the next sentence he is going to have to check. It will take more than one question.',[page(251,'Where the questions begin')]],
  32:['Can you see a changed mind?','He believes the water on their faces is evidence. For a different picture, keep the judgments reported by Socrates in view. A congregation can be of more than one mind about a sermon. What else might make someone cry?',[soc,comparison,pg(395,'The springs of tears')]],
  33:['An amended proposal','It ought to be clear already what the fruit of their pity must be. Watch the direction of the appeal change as soon as the emperor is mentioned. Who can reach a man beyond the reach of the people gathered here?',[pg(395,'The word μᾶλλον'),['scilLove','An enemy’s need · Romans 12.14–21','53012014']]],
  34:['A different audience','The emperor too has had to find a way of asking for mercy from an angry crowd. The speaker who tells us about it has an interest in securing more of that mercy. Notice the grounds on which he represents the emperor asking that an account be taken.',[page(251,'The reported speech'),outcome]],
  35:['Another man in tears','It is the emperor’s tears this time. John has arranged his two scenes so that the people in church have something in common with the man they are about to petition. What finally seems to have restrained the soldiers in this telling?',[pg(395,'The table at the foot of the column'),page(252,'Across the turn of the page')]],

  36:['Another pair of hands','A moment ago someone was protesting at the wrong hands touching holy things. Now John asks about the hands of the people who will receive Communion. Follow the change in the direction of his question all the way into the plural pronouns of the Lord’s Prayer.',[pg(394,'A hand on the altar'),pg(396,'The mysteries'),bread,['scHead','1 Corinthians 11.27–29','54011027']]],
  37:['The person with a claim','First he told them they had suffered no such thing. Now he can hear someone saying that they have. What might it mean to suspend a demand for judgement during the hours when a man’s life is in danger? What would still have to be done for those with a claim against him?',[pentadia,['ncGods','Psalm 82.1–4','23082001'],protection]],
  38:['An offering that can walk away','Listen for the request John wants taken to the emperor. There is to be a gift made to the holy table. The difference between the emperor possessing this particular treasure and the Church receiving it will be that the man gets to go on living. Read Farag on the part the congregation must take in making him an ornament.',[light,pg(396,'One man for the table'),gold]],
  39:['The order of approval','The emperor’s response matters urgently. For a few words, just as one might begin to wonder whether this will work, the preacher lets someone else’s decision about the petitioners take precedence.',[gr(4,'Before the praise of the emperor'),['anMatt','Who sees? · Matthew 6.1–4','48006001']]],
  40:['A fellow servant','Anyone with power to plead for a life can imagine themselves a patron. The Greek ὁμόδουλος puts them beside the fugitive in the service of someone else. In the other story about fellow servants look at the people who have to report what happened.',[pg(396,'The reward of sympathy'),['scM18','What the witnesses do · Matthew 18.28–35','48018028']]],
  41:['A verse learned over dinner','The printed note points to Hosea. Read what God desires there and then listen to Jesus telling his critics to go and learn what the words mean. It is another argument about who may be at table. Which of the people concerned in this sermon is in a position to make a sacrifice?',[page(252,'Note 2'),['ngRaise','Hosea 6.4–6','36006004'],['ngHem','Matthew 9.9–13','48009009'],['syMk2','Mark 2.15–17','49002015']]],
  42:['What became of the applause?','The voice from the hippodrome has been silent for almost the whole of this short sermon. Here it is again. We are going to be famous. Could someone be drawn to an act of love by the very appetite that brought this man to the ground?',[pg(391,'Where is the applause?'),pg(396,'Who will applaud us?'),['anMatt','Matthew 6.1–4','48006001']]],
  43:['What the words did','A sequence of verbs in the first person plural. The Amen leaves the next act in the hands of the congregation. The man survived the immediate threat. After exile in Cyprus he was executed. The defence of his life would itself be held against John. When Paul urges the Romans to overcome evil with good, what can he promise them about the result?',[outcome,comparison,trial,light,['scilLove','Romans 12.17–21','53012017']]]
}


function part(start:number,end:number,p:string,first:number,c:number,span:string,minutes:number,lead:string,cue:string,...refs:Citation[]):Reading{
  return {source:'zyVol',work,local:[work,start,end],anchor:'page='+(parseInt(p)+12),
    span:span+' · '+(p.includes('–')?'pp. ':'p. ')+p,minutes,lead,cue,
    references:[pg(c,'Printed Greek'),gr(first,'Greek file'),...refs]}
}

const fall='The fall of a minister'
const refuge='An ornament for the altar'
const guide:GuidePart[]=[
  {movement:fall,title:'The words to say over dinner',
    reading:part(0,5,'249',1,391,'Section 1 · the torches',4,
      'Constantinople in 399. Eutropius, the grand chamberlain who had risen to be consul, has fallen from favour and fled to church. He had a hand in getting the present preacher appointed bishop. Listen to what the bishop thinks fit to say to him.',
      'From the first words of Ecclesiastes to the instruction about what to say to your neighbour. Try to tell which questions need someone in the church to answer them and which only need someone to look about.',
      ['zyEnt','The appointment · PDF p. 11','page=11'],['ynEmpty','Ecclesiastes 1.1–4','25001001'],['syDeut','Deuteronomy 6.4–9','05006004']),
    pause:'How can something be true always and only become possible to understand now? Try one of the questions beginning with “Where” on something you took for granted until very recently.'},
  {movement:fall,title:'The last friend',
    reading:part(6,10,'249–250',1,392,'Section 1 · the wounds',4,
      'The warning has reached the point where someone can claim to have given it in time. What is the difference between a friend and a person enjoying the satisfaction of having been proved right?',
      'From the runaway slave to the Church setting out to rescue a man caught in a net. Listen for the first action John can say he has taken on behalf of the man in front of him.',
      ['zxProverbs27','Proverbs 27.5–6','24027005'],former,['ymSnare','Psalm 124.6–8','23124006']),
    pause:'There is a test in the proverb for a person receiving a rebuke. What test might apply to the person delivering it, especially if the thing he feared has already happened?'},
  {movement:fall,title:'What words cannot do',
    reading:part(11,17,'250',2,393,'Section 2',5,
      'Some of the congregation may have felt they had heard quite enough. John has been taking the man’s prosperity apart in public. Now he wants to explain how words like these might actually protect someone.',
      'Read to the end of the description of the body. Note which people are still standing at the beginning of the paragraph. Ask what has changed in the room by the time the preacher comes to a voice that cannot hold together.',
      soc,comparison),
    pause:'At what point did you want to look away? Whose needs did the wish take account of? Try the question again with the knowledge that people have come to take him away by force.'},
  {movement:refuge,title:'Who may touch the altar?',
    reading:part(18,22,'250–251',2,393,'Section 3 · the mother and the captive',5,
      'The preacher tells us what he wants to happen to the people listening. Then he puts an objection into the mouth of someone who thinks the altar has just been desecrated.',
      'From the second denial that he means to insult Eutropius to the prayer of the crucified Christ. Listen for the moment when triumph at sheltering an enemy becomes an occasion to humiliate other people. Try the description of the Church again with the line about shaming Jews and Gentiles left out.',
      meal,passion,jew,light),
    pause:'A holy thing can be in need of protection. John also thinks a holy thing has power to change what is brought into contact with it. When he wants the congregation to know which way that power flows, he takes them to a pair of human feet. Why there?'},
  {movement:refuge,title:'Where have all the spectators gone?',
    reading:part(23,31,'251',3,394,'End of section 3 and beginning of section 4',6,
      'There is a further objection. Eutropius himself had worked to restrict the protection churches could offer. Now John wants those who came to see him to think of a picture of an emperor in glory.',
      'From the protest about the law to the claim that everyone will go home cured. The comparison with a woman’s face uses both her sex and her age against her. Find the man and the woman in the audience to whom John has just given the mastery of a great official by the simple act of looking at him.',
      pentadia,law,['zySmoke','Psalm 102.2–6','23102002']),
    pause:'The Church can fill a building as surely as a chariot race can. What kind of delight in seeing another’s downfall might a witness have to relinquish to take the next step with this preacher?'},
  {movement:refuge,title:'A gift in the emperor’s power',
    reading:part(32,43,'251–252',3,395,'End of section 4 and all of section 5',8,
      'First the congregation cries and then we hear about tears shed by someone else. A petition many in this room could say from memory is about to acquire the weight of a human life.',
      'From the questions about the effect of the sermon to the first Amen on p. 252. Listen to how much he asks of the emperor, how much of the people and how much of God. Read the account of the outcome only after you have heard the request.',
      bread,['ngRaise','Hosea 6.4–6','36006004'],['ngHem','Matthew 9.9–13','48009009'],light,comparison,outcome),
    pause:'Go back to the [silver on another table](#/read/chrysostom). There someone could have supplied a meal. Here the proposal is to spare a life. What sort of honour does the one who gives his body at this table ask to receive in return?'}
]

export default {
  sources,
  books:{
    [work]:{title,by:author,genre:'Own words',art:'chrysostom',scope:'Constantinople · 399 · one sermon in five sections',
      note:'There are two public speakers in church today. One is having difficulty getting his teeth to stop chattering. John maintains that this man is making himself heard all over the world. In a way he may have been right.\n\nRead the whole sermon in one go if you can. Resist the temptation to decide too soon what you think of the preacher. If you have time for a page, go to [the question of who may touch an altar](#/read/at-the-altar). It will be followed by a question about [your own hands](#/read/a-gift-alive).',
      borrow:'For the sermon alone, Stephens here with the Greek and the printed footnotes will serve very well. To hear a more recent translation in the company of other sermons and letters, borrow Mayer and Allen. Read Farag on the part the people are to play before deciding whether the preacher has done his job.',
      editions:[
        ['zyVol','W. R. W. Stephens, Homily I. Start below the title on p. 249. Stop above the second title on p. 252. See especially notes 2 and 3 on p. 250.','page=261'],
        ['zyHom','English with the footnotes collected at the end. Notes 2 and 3 on p. 250 are numbered 3 and 4 here.'],
        ['zyNa','New Advent revises the older English. Compare the appeal near the end.',webText('Let no one then be irritated')],
        ['zyGr','Four pages of Greek. Look for κόσμος across pp. 2–3. The figures in the margin here are Migne’s columns.','page=1'],
        ['zcPg','Patrologia Graeca 52, cols. 391–396. Use PDF pp. 9, 10 and 13 for the Greek.','page=9'],
        ['zyAllen','A selection with introductions. For this sermon see pp. 132–139, as listed by Fourth Century Christianity.'],
        ['zyCpg','Check the opening words and identify the translation.'],
        ['zyCpg2','Why the second sermon printed beside this one needs to be read separately. The identity of the suppliant and the attribution of the text are both in question.'],
        ['zyEnt','Read Socrates and Sozomen alongside one another. Turn from PDF p. 18 to 19.','page=18'],
        ['zyFarag','On the transformation of a fugitive into an ornament for an altar. See p. 91. For the woman at the meal use Luke 7.36–50.','page=114'],
        ['zyVU','Hallebeek on the men and women who could be removed from asylum. Compare pp. 169–170 with the historians.','page=8']
      ]}
  },
  guides:{[work]:guide},
  extras:{
    'at-the-altar':{person:'chrysostom',title:'A strange kind of ornament',
      reading:part(18,22,'250–251',2,393,'Section 3 · an objection to the bishop',4,
        'Eutropius had a hand in restricting asylum in churches. He has just fled into one himself. John has described the state of his face when men arrived to take him away. He wants to do something about the expression on the faces of the people looking on.',
        'Read from his disclaimer about reproach to the words from the cross. Notice who else he tries to put to shame in this very plea for mercy. When a new voice asks what kind of ornament this could possibly be, wait to see where the story moves.',
        meal,light,council,['zyStranger','Deuteronomy 10.17–19','05010017']),
      note:'Why does it matter to this preacher that the woman could actually touch Jesus? Read on to [the request for a gift](#/read/a-gift-alive).'},
    'a-gift-alive':{person:'chrysostom',title:'An offering of one man',
      reading:part(36,39,'252',4,396,'Section 5 · a petition',3,
        'A fallen minister has taken refuge by the altar. His life is in danger. The bishop has just told his congregation how the emperor defended the man against his soldiers. He wants more.',
        'Read from the turn to the congregation to the first mention of a recompense. Look at the use John makes of a prayer learned by heart. Ask yourself what could be given to an altar and what the emperor would have to do to give it.',
        bread,light,outcome),
      note:'One can have very good reasons for wanting a man brought to account. What kind of participation in the Eucharist could let someone keep those reasons and still find themselves asking for his life?'}
  }
} satisfies Batch
