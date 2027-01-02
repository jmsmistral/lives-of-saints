import {s,webText,type Batch} from './batch.ts'
import type {Citation,GuidePart,Reading} from './model.ts'

const work='matthew-50'
const by='John Chrysostom'
const title='Homily 50 on Matthew'
const day='2026-12-28'
const sources={
  zbPages:s(title,by,'Tr. George Prevost, revised by M. B. Riddle. Nicene and Post-Nicene Fathers, first series, X, 1888, pp. 310–314. University of Toronto copy. To find a printed page add 28 in the PDF, about 66 MB.','https://archive.org/download/selectlibraryofn10auguuoft/selectlibraryofn10auguuoft.pdf','Free','English',day),
  zbWords:s(title,by,'Prevost and Riddle, 1888. Wikisource transcription, including the notes. Check the line about mercy in note 25 against Matthew 9.13.','https://en.wikisource.org/wiki/Nicene_and_Post-Nicene_Fathers%3A_Series_I/Volume_X/The_Homilies_of_St._John_Chrysostom/Homily_50','Free','English',day),
  zbGreek:s('Εἰς τὸ κατὰ Ματθαῖον · Homily 50',by,'J. P. Migne, Patrologia Graeca 58 (Paris, 1862), cols. 503–510. Greek on PDF pages 37, 38, 41 and 42. The Latin has the same numbers. About 76 MB.','https://archive.org/download/PatrologiaGraeca/Patrologia%20Graeca%20Vol.%2058.pdf','Free','Greek and Latin',day),
  zbCols:s('Homilies on Matthew 45–90',by,'Migne Reading Room, PG 58. Searchable machine transcription. Our sermon is Νʹ. For exact wording use the print.','https://mignereadingroom.org/PG/58/in_matthaeum_hom_45_90/%5Biv%5Da-794.html','Free','Greek',day),
  zbTrouble:s('2 Corinthians 1','New American Bible, Revised Edition','United States Conference of Catholic Bishops.','https://bible.usccb.org/bible/2corinthians/1','Free','English',day)
}
const alone:Citation=['nzLift','People sent home and a boat sent ahead · Matthew 14.22–27','48014022']
const sleep:Citation=['syMt8','The other crossing · Matthew 8.23–27','48008023']
const peter:Citation=['nzLift','Out of the boat · Matthew 14.28–33','48014028']
const search:Citation=['nzLift','People looking for their neighbours · Matthew 14.34–36','48014034']
const touch:Citation=['ngHem','Who thought of it first? Matthew 9.20–22','48009020']
const supper:Citation=['nzCup','The bread · Matthew 26.26','48026026']
const hunger:Citation=['matt25','What was withheld · Matthew 25.42–45','48025042']
const feet:Citation=['anJohn13','The washbasin · John 13.5–10','51013005']
const woman:Citation=['nzCup','The woman’s gift · Matthew 26.6–13','48026006']
const edge:Citation=['zbGreek','Look for ὅταν after the question about the wind · col. 506','page=38']
const hand:Citation=['zbGreek','Whose hand? Last third of col. 507','page=41']
const honour:Citation=['zbGreek','One speaker in two places · col. 508','page=41']
const chain:Citation=['zbGreek','Silver and a prison · col. 509','page=42']
const prison:Citation=['matt25','A visit · Matthew 25.35–36','48025035']
const unrest:Citation=['zbTrouble','Beyond our strength · 2 Corinthians 1.8–10','55001008']
const correction:Citation=['ngHem','Mercy · Matthew 9.13','48009013']
const gp=[37,37,38,38,41,41,42,42]
function part(a:number,b:number,pages:string,cols:string,section:string,minutes:number,lead:string,cue:string,...refs:Citation[]):Reading{
  const first=Number(pages.split('–')[0]), c=Number(cols.split('–')[0])
  const extent=(pages.includes('–')?'pp. ':'p. ')+pages
  return {source:'zbPages',work,anchor:'page='+(first+28),local:[work,a-1,b-1],
    span:section+' · '+extent,minutes,cue,lead,
    references:[['zbGreek','Greek · '+(cols.includes('–')?'cols. ':'col. ')+cols,'page='+gp[c-503]],...refs]}
}
export const silver:Reading=part(21,26,'313','508–509','Section 4 · from the golden vessels to the prison',5,
  'At the beginning of section 4 John has asked what a jewelled cup might cost a widow or an orphan. Listen for the person he allows to be angry.',
  'Begin at honest earnings just after the warning about Judas and Simon. Stop at the prisoner, before section 5. Watch Peter try to honour Jesus.',
  supper,hunger,feet,['chr50','In the New Advent revision begin at honest earnings.',webText('Let not this therefore be our aim')])
const water='Out of the boat'
const hem='The hands of Christ'
const goods='The silver'
const guide:GuidePart[]=[
  {movement:water,title:'When the help is more alarming',
    reading:part(1,6,'310–311','503–505','Section 1',6,
      'At the very beginning Jesus has what John calls a harbour. The people most in need of one have been sent to sea. Read Matthew’s verse just before the ones at the head of the sermon.',
      'Read to the point where the disciples recognise a voice. The preacher will try out a very difficult explanation of the delay. Take it as an invitation to question him about the lives he names. No one can tell from a worsening situation how soon relief will come.',
      alone,sleep,unrest),
    pause:'John thinks one cannot suffer severely for long. Some of the people in the room could surely have told him otherwise. What does the story give them to hold on to even if this part of the sermon fails?'},
  {movement:water,title:'The preposition in Peter’s request',
    reading:part(7,12,'311','505–507','Section 2 · Peter',6,
      'Here are two miracles, either of which would be enough to astonish the other men in the boat. John can tell which one Peter wants by the way he finishes his sentence.',
      'From the moment Peter interrupts to the bird back in its nest. Notice the order of the rescue and the question Jesus puts to him.',
      peter,['syJn21','The second plunge · John 21.7','51021007'],edge),
    pause:'Try to picture the return trip. Has the wind dropped? Has Peter found his footing? Read the sentence about God coming to a standstill again, this time with the image of the mother bird beside it.'},
  {movement:hem,title:'How far can a touch travel?',
    reading:part(13,16,'312','507','End of section 2 and start of section 3',5,
      'The boat comes in. People go out looking for everyone they know to be ill. Someone has taught a whole district what it might be possible to ask of Christ.',
      'Read from the moment the wind drops to the hand held out by the priest. Watch for the first time the word “us” draws the people at church into the scene on shore.',
      search,touch,supper),
    pause:'In the sermon a woman from a previous chapter has taught the petitioners to ask for less. John asks his congregation to expect more. How does what they dare reach for change between the two scenes?'},
  {movement:hem,title:'The family likeness',
    reading:part(17,20,'312–313','507–508','End of section 3 and start of section 4',4,
      'Listen for the person who has to come to court in person, and then for the rather distressing thing about the way a lamb gets eaten.',
      'Begin with the second use of the priest’s hands, at baptism. Read as far as the question about a vessel of gold and a soul made of clay.',
      ['nrLime','Whom to call Father · Matthew 23.9','48023009'],['anRom','Whom did God spare? Romans 8.32','53008032']),
    pause:'Read the words about peace as far as the sentence about wealth. Where would you have expected John to end his list of the things you cannot hold on to if you mean to receive communion?'},
  {movement:goods,title:'The person entitled to say',
    reading:part(21,23,'313','508','Section 4 · from honest earnings',3,
      'Start by finding out what the cup at the Last Supper was made of, as far as John is concerned. Then listen to the man from the boat get things wrong again.',
      'From the golden vessels to the golden souls. In the printed English, the quotation mark before “This same” is in the way. Read those words as the preacher pointing to the speaker.',
      supper,hunger,feet),
    pause:'Imagine Peter obeying. He has to sit still long enough to have his feet washed. Whose idea of what is fitting has he had to give up? What has he been able to receive?'},
  {movement:goods,title:'The reply from the table',
    reading:part(24,26,'313','508–509','End of section 4',3,
      'John wants his congregation to give twice. His little drama tests which gift can wait.',
      'Begin at the first assurance that offerings are allowed. Notice when a question is put to you in person. Stop at the word about the prisoner.',
      prison,['towns','A drink of cold water · Matthew 10.42','48010042']),
    pause:'What is it about the timing that allows the recipient to suspect he is being made fun of? Try substituting an expensive gift you know he would like. Would it help? Then consider [another gift John wants for the altar](#/read/a-gift-alive).'},
  {movement:goods,title:'A defence of the woman',
    reading:part(27,29,'313–314','509–510','Section 5',4,
      'Somebody has thought of a good objection. Once, when the disciples protested about an expensive gift on just these grounds, Christ took the side of the giver.',
      'From the second assurance about offerings to the Amen. In the last paragraph “economy” has to do with what one particular person needed to hear.',
      woman,['syMt28','A final promise · Matthew 28.20','48028020'],correction),
    pause:'Perhaps the disciples, like Peter, meant to honour him. What might have gone out of the world if their good intentions had been allowed to prevail? Which of the two people at these tables is in danger of going home ashamed?'}
]

export const matthewNotes:Record<number,[string,string,Citation[]]>={
  0:['When and where','The prayer is deliberate. So, in Matthew, is the separation from the disciples. They have just fed a multitude. Who insists they get into the boat? John would have us look for the kind of quiet that time and place can give us. A few minutes with the door shut would already be quite a gift in some houses.',
    [alone,['zbGreek','The lesson beneath the end of the previous sermon · col. 503','page=37']]],
  1:['Two storms','Put the two crossings side by side. What must it be like to have thoroughly explored the boat and to know he is on shore? John seems to have Mark’s account in mind too. It is Mark who speaks of hardness of heart.',
    [sleep,alone,['polotskMark','After the loaves · Mark 6.52','49006052']]],
  2:['What they think they see','Prevost gives “a spirit”. Look at the note in the old volume. The word φάντασμα suggests an apparition. The evangelist has told us whose figure it is. What can the disciples see from where they stand?',
    [['zbPages','At the foot of p. 310 · note 3','page=338'],['nzLift','What the disciples cry out · Matthew 14.26','48014026']]],
  3:['When Job had company','John is thinking of a very particular kind of loneliness here. There are things a friend can say to a suffering person that may be harder to bear even than a great loss. It is worth asking if John himself has managed to avoid them, especially in his letters to [Olympias](#/lives/olympias).',
    [['zbGreek','Read after the brackets about fear · col. 505','page=38'],['olyLetter','Second letter in the selection, sections 3–4']]],
  4:['A limit on suffering?','There is a striking admission in Paul’s account of his own troubles in Asia. He thought he could not survive. He tells us what he believes he learnt about God. It is hard to see how anyone who heard him could then tell a neighbour what they could stand. If you are in danger, get help now. No trial of endurance is called for here.',
    [unrest]],
  5:['I am','Two words, ἐγώ εἰμι. Who else could say them and be recognised? Later on this same voice will be heard on a quite ordinary day, through somebody else’s mouth.',
    [['nzLift','What he says to them · Matthew 14.27','48014027'],['avBread','The same words in John 6.20','51006020']]],
  6:['An imperative','Why does John insist on the difference between asking and commanding? The question is who has authority over water. Then consider the difference between walking on water and getting to Jesus. The preacher has another visit to the water in mind. Look for a man getting dressed before he swims.',
    [peter,['syJn21','Recognition from a boat · John 21.7','51021007']]],
  7:['What depends on whom?','At first it is the wind that has to obey Jesus. Here another person can do something by his word. How much more surprising is the second gift than the first?',
    [sleep,peter]],
  8:['How far from shore?','It is easy to miss the change of narrator. The Gospel of John brings the boat into port at once. The preacher works back from that sentence in an attempt to place Matthew’s scene. For the beginning of section 2 in the Greek, look for βʹ here.',
    [['avBread','Where the boat comes to land · John 6.21','51006021'],edge]],
  9:['Water first, wind second','Which danger has Peter already overcome? Which frightens him? John sees something in the order that might put us on our guard just after a great success. Try [Moses and the water jars](#/read/moses) for a comparable moment of danger.',
    [peter]],
  10:['The two brothers','Read the request about seats. Perhaps John thinks the others are as anxious about their standing with Jesus as Peter is about reaching him.',
    [['syMt20','Their mother’s request and the anger of the ten · Matthew 20.20–24','48020020']]],
  11:['Held, in the wind','Read the verb in the sentence about God’s part, ἵσταται. It can mean “comes to a stop”. And yet the next image is of a creature that can contribute almost nothing to its own flight. Jesus has already caught Peter when he asks his question. Leave the two statements in their uncomfortable proximity. This is no warrant for attributing another person’s misfortune to a failure of faith.',
    [edge,['nzLift','In what order? Matthew 14.30–32','48014030']]],
  12:['A question answered','John has taken the last words from the first crossing and put them next to the last words from the second. See if you can find the question this way, before going back to look at the answer.',
    [['syMt8','After the calm · Matthew 8.27','48008027'],['nzLift','After the wind drops · Matthew 14.32–33','48014032']]],
  13:['Their teacher','The disciples have been slow to learn even from Jesus. The preacher gives the people on shore a remarkable teacher. Look back for the woman who decided that the edge of his clothing would be enough. Matthew himself leaves the reader to make this connection.',
    [touch,search]],
  14:['Where the present begins','A word of caution about “virtue” in this older English. The Greek is δύναμιν, power. John is talking about what the woman believed could reach her through a piece of cloth. How much more could reach the hearer through the Eucharist? He has gone from a story about visitors to a claim about this very congregation.',
    [touch,['zbGreek','Above γʹ · col. 507','page=41']]],
  15:['The hand held out','Compare ἐκτείνας in the story of the rescue with ἐκτεινομένην here. The hand is extended first in the storm, then in a church. What happens to the distance between the present meal and that supper when the person giving the food in each case is the same?',
    [edge,hand,supper]],
  16:['Adoption in person','The preacher imagines an important man sending a slave to court to adopt a child for him. The point of the example is to expose the indignity. There are things that cannot be delegated. The hierarchies of John’s city have entered the sermon along with the water of baptism. Compare [Gregory’s attack on ownership](#/read/price-of-a-person).',
    [['nrLime','One Father · Matthew 23.9','48023009'],hand]],
  17:['What wolves live on','The movement of taking food into oneself ought to work in reverse. If the one I receive is peace, why should my neighbour still have to be on guard against me? Watch the preacher include himself among the wolves.',
    [['zbGreek','The lamb and the wolves · col. 508','page=41']]],
  18:['The memory of a gift','John sets the rhythm of Jewish festivals beside Christian worship. His argument assumes what he could at other times speak of with terrible hostility. God gave Israel a way to remember his kindness. Read Paul’s warning to people tempted to look down on the branches of the tree into which they have been grafted.',
    [['nnRom','An olive tree · Romans 11.17–18','53011017'],['anRom','The gift of the Son · Romans 8.32','53008032']]],
  19:['Which Simon?','Read about the one who offered Peter money. Acts leaves us with Simon asking for prayer and gives us no report of his end. Now imagine a cup at the altar being traced to its previous owners. What if the gift was theirs, and nobody asked them?',
    [['syActs8','An offer refused · Acts 8.18–24','52008018'],['avJohn12','Judas and the common purse · John 12.6','51012006']]],
  20:['What was in the cup','“Injuriousness” is an odd word. The phrase τὰ χωρὶς πλεονεξίας points to earnings free of the desire to take more than one’s share. “Awful” here means a cause for awe. Neither Matthew nor John the evangelist tells us the price of the cup.',
    [supper,honour]],
  21:['The very same person','The hinge is οὗτος εἶπε, “this one said”. John has just made an immense claim for the power of the words spoken over the bread. Is there a reason to be less confident about the words spoken over someone hungry? Look also at the very different things for which the two bodies have need.',
    [honour,supper,hunger]],
  22:['An education in honour','Where the translation has “be strict in life”, John speaks of learning to philosophise, φιλοσοφεῖν. Watch the first lesson. Peter has to find out what would please someone else. What might that require of the person who wants very much to be the giver?',
    [feet,honour]],
  23:['Before','Try leaving out either “together with” or “before”. What has to go along with the offering has to come before it. Now count the people who stand to gain from each gift. Which gift makes it easier for me to admire myself?',
    [['zbGreek','After δʹ · μετὰ τούτων, καὶ πρὸ τούτων · cols. 508–509','page=41']]],
  24:['An angry guest','The scene about the meal asks you to imagine a reply. Listen to how much more we are allowed to hear from the second person, the one who is cold. If someone thought you were mocking them, what evidence would they have?',
    [chain,['towns','Something to drink · Matthew 10.42','48010042']]],
  25:['The chains','John leads the eye up from the floor past the tops of the columns to the hanging lamps. Now we learn what the same eyes have been unwilling to look at. In Matthew someone who has been bound can ask for something which requires quite a different use of our time.',
    [chain,prison]],
  26:['The safer treasury','Κυριώτερος is a comparative. John is prepared to let the building and the person make a claim to the same name, temple. Which of the two has the better claim? There is a calculation here for anyone still reluctant to part with their treasure.',
    [chain,['zbGreek','At the top of the second column · 510','page=42']]],
  27:['Her newly opened flower','In Matthew the disciples can put a good case for selling the perfume. John reads the reply as something Jesus says out of consideration for a woman whose faith he imagines could so easily be crushed. Read how firmly Jesus himself speaks of what she has done.',
    [woman,['avJohn12','A different voice for the objection · John 12.6–8','51012006'],['syMt28','With you always · Matthew 28.20','48028020']]],
  28:['Read all the laws','The invitation is to resist making what Christ said for one woman do duty for every occasion. The reference to Matthew 9 at the foot of p. 314 is wrong. Read verse 13 alongside Hosea. Then go back to the oil in the lamps. The claim that this is about almsgiving belongs to the preacher.',
    [['nzFinger','A cleansing · Luke 11.41','50011041'],['ngRaise','Mercy · Hosea 6.6','36006006'],correction,['nzCornelius','A memorial · Acts 10.4','52010004'],['matt25','The waiting women · Matthew 25.1–13','48025001']]]
}

export default {
  sources,
  books:{[work]:{title,by,genre:'Own words',art:'chrysostom',scope:'One whole sermon · Matthew 14.23–36',
    note:'[A hungry man and a silver table](#/read/chrysostom) come quite late in a sermon on walking on water. How did the preacher get there? For a first reading follow one hand. It takes hold of a man at sea and reaches out towards you at communion.\n\nThe argument moves fast. Peter has barely got back into the boat when people are running to find their sick friends. The preacher seems to expect you to remember a woman who touched a piece of cloth five chapters ago.',
    borrow:'Read the 1888 text here, with the Greek where a puzzle arises. The section numbers follow the English edition. We have numbered the shorter readings within them. Look for the Greek letters αʹ to δʹ in the parallel text. They divide the sermon in different places. For a second reading try the revision at New Advent.',
    editions:[
      ['zbPages','The five printed pages. Turn back to PDF p. 13 for the translators’ names.','page=338'],
      ['zbWords','The same version on a single page, with scripture notes at the foot.'],
      ['chr50','Revised at New Advent. Search for the silver chains near the end of section 4.'],
      ['zbGreek','Look below the ruling at the foot of col. 503. Continue on PDF pp. 38, 41 and 42.','page=37'],
      ['zbCols','For a search across the series in Greek. Try ἀργυρᾶς ἁλύσεις.']
    ]}},
  guides:{[work]:guide},
  extras:{
    'hand-in-the-wind':{title:'While the wind is still blowing',person:'chrysostom',
      reading:part(12,12,'311','506–507','Section 2 · the nestling',2,
        'Peter wanted to walk to Jesus. He has just had to ask to be saved from drowning. The preacher is interested in which part of the emergency Jesus deals with first.',
        'Read from the question about the wind to the end of the comparison with the bird. In Matthew read verses 30–32 in order.',
        peter,edge),
      note:'Does Peter have to learn his lesson before he can be saved? Now follow the same hand [on land](#/read/hand-at-supper).'},
    'hand-at-supper':{title:'The hand at supper',person:'chrysostom',
      reading:part(15,16,'312','507','Section 3 · the hem',2,
        'On the other side of the lake, the sick have asked to touch the fringe of Jesus’ clothing. John turns round to address his own congregation.',
        'Begin at the invitation to touch the hem. Stop at the hand of the priest. Listen for a voice on the way.',
        search,touch,hand,supper),
      note:'He has just compared Christ to a [mother bird](#/read/hand-in-the-wind). What work will the priest have to do to make it possible for somebody frightened to recognise him?'}
  }
} satisfies Batch
