import {s, webText, type Batch} from './batch.ts'
import type {Art, GuidePart, Sources} from './model.ts'

// Each sitting begins with a new chapter. The numbering of paragraphs restarts in each book.
type Sitting = [chapter:number, endParagraph:number, page:number, minutes:number, title:string, pause:string]
const order:[book:string, theme:string, stops:Sitting[]][]=[
  ['I','The child in the room',[
    [1,6,45,8,'Making room','He manages to call on God several times before he has worked out how it is possible. Watch the room change size. Heaven and earth cannot hold God. His own soul needs enlarging and repairs.'],
    [6,12,47,11,'Someone else’s infant','The first goodness he knows has come through women’s bodies. How does it benefit the women to feed him? Pause over the jealous baby at the breast. Whose baby is it? There are limits to what anyone can know of the beginnings of desire.'],
    [8,16,49,7,'A prayer against a beating','Words give the boy admission to the world of adults. They let him make a request of God which makes the adults laugh. Try telling the difference between the teacher who has lost an argument and a boy who has lost a game of ball.'],
    [11,19,50,5,'Now that he is well','If baptism cleanses, when is the best time to receive it? First consider his mother’s reasons for waiting. Then see how he makes the case against delay out of the very illness which nearly brought about his baptism.'],
    [13,24,51,8,'Crying for Dido','A child weeps for a woman in a poem. What would he have to see to be able to weep for himself? Just as you think you know what Augustine thinks of his schooling, listen to him pray for the future of the words he learnt there.'],
    [16,27,52,5,'Putting words into Juno’s mouth','Two boys borrow a voice from the gods. One is a character in a play who wants an excuse. The other is an actual schoolboy asked to write a speech. Who listens to the second boy and what do they reward?'],
    [18,31,53,7,'Dropping an H','The missing letter in paragraph 29 is deliberate. Read the sentence aloud. Then give some weight to the pleasures of the little boy in the last paragraph. If every one of them is good, what is left for him to confess?'],
  ]],
  ['II','Among friends',[
    [1,4,55,5,'Two desires','Try to distinguish the wish for friendship from the wish for sexual satisfaction. Can he? At the end of this first account of his sixteenth year another desire emerges. What did the household hope the boy’s voice would do for them?'],
    [3,8,56,7,'A lie about himself','A father finds money for another year of study. A mother tries to warn her son. Their ambitions overlap. Among his friends, what has he discovered is the best way to make sure nobody thinks too little of him?'],
    [4,11,57,5,'Even Catiline','The pears go to the pigs. Augustine has set himself an almost impossible piece of detective work. Even in the case of a man notorious for his crimes he thinks he can see what was in it for the criminal. What was in it for him?'],
    [6,14,58,5,'An imitation of freedom','Pick just one of these imitations of God. Try the lazy person’s liking for rest. How far can Augustine get by supposing that when we do wrong we want something that really does belong to God?'],
    [7,18,59,6,'A laugh shared','Before he can work out why he needed the other boys there, he interrupts his enquiry to speak to the innocent reader. What would that person have to be grateful for? Listen for the change from I to we when he goes back to the tree.'],
  ]],
  ['III','Learning to read in Carthage',[
    [1,6,60,9,'An audience for tears','What is the difference between the sorrow of a spectator and the pain of feeling for someone in trouble? Watch him edge away from his fellow students as they jeer at strangers. How far does he go?'],
    [4,9,61,4,'Turning the pages of Cicero','Put the two disappointments of this reading beside each other. The book which excites him has something missing. The book which might have supplied it strikes him as altogether beneath him.'],
    [6,11,62,6,'The taste of truth','A word about his new teachers before reading further. They followed Mani and claimed to be able to explain the world’s mixture of light and darkness. Try to hear through his bitter account of how they fed him to what it was he had been so hungry for.'],
    [7,14,63,5,'A visit to the armoury','Why would anyone take a piece of armour meant for the leg and try it on the head? Augustine wants one standard of justice to account for very different ways of behaving. Which objection to the biblical patriarchs would his illustration leave unanswered?'],
    [8,17,65,7,'Who can read an action?','Augustine makes sweeping judgements about conduct, including sexual conduct, in paragraph 15. By paragraph 17 a person watching someone else provide for the future or punish a wrongdoer is in difficulties. Which motives could an onlooker recognise with any confidence?'],
    [10,21,66,7,'The tears of a tree','Start with his indignation at the thought of fruit being withheld from a hungry man. Then meet a bishop who declines to give a woman the help she asks of him. What is there in his past to account for his refusal? Notice who keeps the memory of this conversation alive.'],
  ]],
  ['IV','A death at Thagaste',[
    [1,6,68,9,'Two professions','He makes a living out of persuasion. The physician who tries to talk him out of astrology has had to consider an awkward question about making a living too. Listen for the difference between the two men’s ideas of an honest trade.'],
    [4,10,70,6,'A joke that falls flat','For a moment the sick man recovers. He can still set a condition on their friendship. After his death, look for the place where Augustine finds his own eyes behaving in a way he can hardly understand.'],
    [6,14,71,8,'Living in half','As an expression of grief the thought of one soul shared between two bodies is almost too painful. Go on to the account of life among friends, down to the occasional disagreement. Did you expect him to include an enemy in his definition of happiness?'],
    [10,17,72,5,'The cost of hearing a sentence','Try to keep the first syllable whilst listening to the next. This is his way into a question about the passage of everything we love. How much of his answer would have been any comfort to the young man at Thagaste?'],
    [12,19,73,4,'Someone who came looking','In paragraph 18 the voice seems to address anyone willing to listen. Follow Christ into the world and out of it again. Decide where Augustine thinks you would have to go to help someone find him.'],
    [13,23,74,6,'To a man he had never met','The book is lost but we know the dedication. Set his admiration for the orator beside the pleasure he took in an actor. Which of them would he have liked to be? Change what people say about the orator and see what happens.'],
    [15,27,75,5,'Trying to see the mind','As long as he can picture something he can work on it. What goes wrong as soon as he tries to account for the mind that does the picturing? Compare the light and the lamp in paragraph 25.'],
    [16,31,77,6,'A brilliant pupil','It takes an attempt to teach other people for him to see just how quick he was. In paragraph 29 you can watch that very gift prove a hindrance. Could God ever be less beautiful and still be God?'],
  ]],
  ['V','Teachers worth hearing',[
    [1,2,79,3,'What escapes the sun?','If Augustine is right, fleeing from God makes precisely one person invisible to the other. Take your time over who can see whom in paragraph 2. What then does it mean to come back?'],
    [3,7,80,8,'Measuring the sky','Imagine two people looking up at the Great Bear. What does each know that the other may have missed? Notice how much weight Augustine is still prepared to give an astronomer’s calculation when it contradicts a religious teacher.'],
    [5,9,81,4,'A limit to patience','He can listen quite patiently to a Christian speaking nonsense about the heavens. Find the moment at which his patience runs out. Would he be justified in the same anger at Mani?'],
    [6,13,82,8,'A delightful disappointment','At last a conversation with Faustus. Notice the unexpected effect of hearing a clever lecturer admit he cannot answer. Who ends up giving lessons to whom?'],
    [8,17,84,10,'A night by the sea','Read the account of the lie slowly. What difference does it make that the man now telling it has a theory about how God answered his mother’s prayer? Leave room for the time when she had no means of knowing if the son who sailed without her was alive.'],
    [10,21,85,8,'A way out of saying I','Try putting the account of sin in paragraph 18 into the mouth of the man leaving his mother behind. What sort of thing would evil have to be to provide so convenient an excuse? Follow the consequences all the way to what he imagines about the body of Christ.'],
    [12,25,87,7,'A very particular kind of listener','His students have found a way round paying their fees. The search for another post leads him within earshot of Ambrose. Can a teacher of rhetoric really listen to the way something is said without hearing what is being said?'],
  ]],
  ['VI','Making plans in Milan',[
    [1,2,89,7,'A woman at a door','In Africa a visit to the memorials of the saints involved taking something along. Now a doorkeeper stops Monica. What does she bring instead? Try to imagine Augustine telling this story about a bishop his mother did not particularly like.'],
    [3,6,91,8,'Waiting for a word','Ambrose reads in silence while people with questions wait. Try out Augustine’s several explanations of the silence. Then notice how many of his questions have been answered by listening in public.'],
    [5,8,92,4,'The evidence of others','Imagine trying to get through an ordinary day accepting as true only what you have established for yourself. His last example takes us all the way back to his infancy. Does this argument establish the authority of any particular book?'],
    [6,10,93,5,'The speech and the few coins','Look in turn at the beggar and the man preparing a speech of praise for the emperor. Each is after a little happiness. Read the argument twice. The second time, ask how much Augustine knows about the beggar.'],
    [7,13,94,8,'What got through to Alypius','Once it is a passing remark in a lecture. Another time it is the noise a crowd makes. On both occasions something enters through his ears and changes what he wants to see. Who hoped for that result?'],
    [9,17,96,8,'The privilege he almost used','Once mistaken for a thief, Alypius has become the person other people rely on for a just decision. A senator tries to influence him. It takes something as ordinary as the price of having books copied to give his conscience any serious trouble.'],
    [11,22,98,9,'The trouble with the afternoon','Try to clear a little time in the schedule he sets out in paragraph 18. Then listen to the friends discussing marriage. What one of them regards as an impediment to freedom begins to sound rather exciting to the other.'],
    [13,26,99,7,'Taking the women into account','Count the women whose lives will be changed by the decisions made in these few paragraphs. One plan for living together falls apart almost at once. A household which has existed for years is broken up. Of whom does Augustine say he was incapable of following the example?'],
  ]],
  ['VII','Trying to imagine God',[
    [1,3,102,7,'An elephant and a sparrow','Getting rid of a mental picture of God in human shape hardly solves the difficulty. If God fills everything in the way Augustine still imagines, how much of God would a large animal get? Then try to answer the question his friend asks about a battle with darkness.'],
    [3,7,103,10,'An ocean with a sponge in it','Start with one thing he knows from the inside. He knows when he is willing something. What he wants to know is how a will created good could come to want evil. Stay with the sponge in the sea until you feel the pressure this puts on his picture of the world.'],
    [6,10,105,7,'The messengers meet','A story of two births settles the question of the stars for Augustine. Try working out what the messengers travelling between the two households could establish. One of the children grows up enslaved. You will find it very much easier to learn the other’s name.'],
    [7,12,106,4,'The swollen face','The man with a mind full of questions struggles to communicate even a little of his distress to a close friend. He is also proud of what he knows. Look at the way the image of a swollen face changes the meaning of being unable to see.'],
    [9,15,107,6,'Two columns on a page','You could put what he read in the books of the Platonists down one side of a page and what he could not find there down the other. It is Augustine who is doing the comparing, by now thoroughly familiar with John and Paul. What would it mean for the Word to take a servant’s place?'],
    [10,18,109,5,'What harm proves','Try slowing the argument in paragraph 18 right down. Something has been damaged. It must therefore have possessed some good which it could lose. How does he get from this observation to the conclusion that everything which exists is good?'],
    [13,22,110,5,'Bread and sore eyes','He has changed his mind about the place of a viper in creation. Has he simply changed the scale at which he looks? Consider the difference between describing something as ill suited to us and describing the wrong a person does.'],
    [17,25,111,7,'Food he can smell','Do not hurry past the return to his old habits in paragraph 23. Augustine can catch the scent of something he has no strength to eat. In the next paragraph the Word becomes flesh. Look for the return of the milk that fed him at the very beginning of the book.'],
    [20,27,113,6,'The view from the hill','What can he see quite clearly now and still be unable to reach? Go back over the order in which he found his books. Why is it a good thing in his eyes that the first books he read did so little to cure his pride?'],
  ]],
  ['VIII','The difficulty of getting up',[
    [1,2,116,5,'Looking for an old man','Simplicianus has years of experience behind him and knows Ambrose well. Read through the alternatives Augustine hopes to put to him. Why might someone who believes in the goodness of marriage be looking for a way to live without it?'],
    [2,5,117,6,'Do the walls make a Christian?','Victorinus can be a Christian in the privacy of his house. The man telling the story wants to see him in church. Stay with the sound the congregation makes as it recognises him. Then ask what changed when the people who already knew his name heard his profession of faith.'],
    [3,9,119,7,'Why the party?','The sea is calm again. Someone has got well. A woman has recovered a coin. Follow the rather alarming suggestion that fear of losing a good thing increases the pleasure of having it. Does this explain the joy over a famous man?'],
    [5,12,120,5,'Another minute','Slavery and sleep offer two accounts of the hold a habit can have on us. The second lets him admit to a pleasure almost anybody can understand. Where does the speaking voice of the person who wants to get up first become audible?'],
    [6,15,121,8,'What the visitor picked up','Take a moment over the object Pontitianus expected to find and the one he found. By the end a second book in another country has changed at least four lives. Only one reader gets a long speech.'],
    [7,18,123,4,'Turned round','Augustine is quite capable of feeling admiration for two men he has never met. How is it that while Pontitianus is still talking he can no longer avoid the sight of a third? Return to the prayer he made as a young man.'],
    [8,21,124,6,'The obedient fingers','At first he and Alypius are talking. Soon almost the only evidence we have of what is happening is a series of gestures. Consider how readily he can clasp his own knee. What sort of command cannot get past the person who gives it?'],
    [10,24,125,6,'Three good ways to spend an evening','Give him time to press his opponents’ argument to an absurd conclusion. Wanting to do two contrary things would be evidence for two different natures. What then of wanting to read Paul, enjoy a psalm and talk about the Gospel?'],
    [11,27,126,5,'At her open hands','The familiar pleasures have voices. Continence, the freedom to abstain, has a multitude of people to show him. What is she asking him to trust when she tells him he cannot stand by himself?'],
    [12,30,127,5,'One sentence further','Where did he get the idea that the voice might be meant for him? Notice just where he stops reading. Now stay with Alypius. There is more than one way to read a passage in company.'],
  ]],
  ['IX','A voice remembered',[
    [1,4,129,6,'How to give up a job','The sweetness of the first paragraph is almost immediately followed by calculations about the end of term. Why does Augustine mind how his resignation might look? Notice when he starts to be grateful for the weakness of his lungs.'],
    [3,6,130,4,'The use of a house','One friend, afraid of losing their company, lends them his house in the country. Another used to have questions for Augustine. Now that the latter is dead, where does Augustine picture him drinking his fill of answers?'],
    [4,12,131,11,'A prayer overheard','He wishes his old companions could have heard him say Psalm 4 without his knowing they were listening. Why does that condition matter? By the end of the chapter the man of so many words has to write down a request for prayer.'],
    [5,16,133,6,'Learning what to sing','Ambrose’s reading recommendation proves too difficult. Then a father tells us of his son’s intelligence. You can almost miss the account of their baptism between two stories about learning. How did the people in the church at Milan come to sing together?'],
    [8,18,135,6,'Who taught his mother?','Here is a girl being taught to manage thirst by a woman who had carried her father on her back. Compare the elaborate precautions of that first teacher with the one wounding word from another member of the household.'],
    [9,22,136,6,'A disturbing account of peace','Listen for the different rules about who may speak in this household. Augustine admires his mother’s conduct in a violent marriage. Attend also to the women who are punished and to the people whose worst words she quietly withholds.'],
    [10,26,137,5,'Above a garden','First the speaker names all the things whose sound would have to die away. Then even the speaker would have to fall silent. Read to the point where you can hear Monica on her own again. What is she still doing here?'],
    [11,28,138,4,'A change of mind','The wish about where to be buried had been so strong. Mark precisely how much her son knows about when it changed. Some of the most memorable words he gives us are from a conversation he missed.'],
    [12,33,139,7,'Before he could cry','A child cries out and a friend begins a psalm. Follow the long interval between the first rush of tears and the moment Augustine can let them fall. Try to recall the words of a song learnt from someone you miss.'],
    [13,37,140,5,'Two names for the reader','Augustine thinks God has already granted his prayer. Why go on asking? In paragraph 37 the circle of those who might remember his mother grows wider whilst the name of the man she wanted to be buried beside takes its place next to hers.'],
  ]],
  ['X','The man writing now',[
    [1,4,142,6,'The curiosity of a reader','The account of his past has reached an ending. Try taking the questions in paragraph 3 personally. What entitles us to be told about the present condition of a stranger’s soul?'],
    [4,7,143,5,'A little incense','Think of a reader distressed by what the writer has just disclosed. What if that person were a vessel in which incense could burn? Watch Augustine, having made a case for telling us everything, explain why this will be impossible.'],
    [6,11,144,7,'An interview with the sea','When Augustine asks the world a question, what exactly does he do? When the world answers, what happens? Take time over his account of the work of the senses. You will need all five again in paragraph 38.'],
    [8,15,145,7,'In the dark','See how many different things he can do in silence with his eyes shut. Try calling up the sound of a particular voice. The marvel at the end of this passage is how easily we can travel a very long way to marvel at something else.'],
    [9,20,146,8,'What can come in by the ear?','The sound of a lesson can come in that way. What about its truth? Try following the example of a number all the way from the teacher’s mouth into the pupil’s mind. His play with Latin words in paragraph 18 is a way of picturing thought as a gathering.'],
    [14,23,147,5,'Remembering a sorrow gladly','The mind has a stomach. It is a peculiar picture and he knows it. Stay with it until you can see both how it works and where it breaks down. Try it against the moment in Book IX when a grieving man remembers some lines of a hymn.'],
    [16,26,148,6,'What does forgetting leave behind?','It would be easy enough to recognise the sound of the word. It is much less easy to explain how a thing whose very presence erases things from the memory can itself be remembered. Notice who else has a memory before he leaves this difficulty.'],
    [18,29,149,7,'Is this it?','In Book VIII a woman was delighted to find her lost coin. How did she know she had found it? Listen for the moment at which he applies the question to his own search for God.'],
    [21,32,150,4,'The happiness we already know','Carthage, numbers, the ability to speak well. Try each in turn as a model of the way we remember happiness. Notice what he does with the fact that two people might have quite opposite inclinations.'],
    [23,34,151,4,'Being found out','He has known plenty of people willing to deceive. How many has he known who wanted to be deceived? Read the note to paragraph 34 if Pilkington seems to have changed his mind. Follow the change in the direction of the light.'],
    [24,38,152,4,'When the senses come back','Stay with the successive places in memory which cannot be God’s dwelling. Then read paragraph 38 quite slowly. Let each of the five senses tell you something about what he means by being late.'],
    [28,42,153,6,'The next morning','The famous request that God give what he commands comes just before an account of sexual dreams. How much of our waking resolve goes with us into sleep? Listen to what he can say in the morning about responsibility and about sorrow.'],
    [31,47,154,8,'The passage from hunger to fullness','He cannot stop eating. He cannot find a way to leave pleasure out of eating. See why this makes the table such a perplexing place for him. His scruples belong to this account of his conscience and need not govern a reader’s meals.'],
    [32,50,156,5,'A song he might have banned','He is fairly confident about perfume. With the psalms he cannot make up his mind. Read his recollection of the tears at Milan beside the account he has heard of Athanasius. How serious a mistake might be made by being too exacting?'],
    [34,53,156,5,'Looking at a pair of shoes','At what point could one take too much pleasure in the things people make? Trace the beauty of an object back through the skill of its maker. Why should it matter to Augustine that a craft involves inward as well as outward work?'],
    [35,57,157,7,'At the roadside','On principle he can keep away from a spectacle. What if the spectacle comes to him? Ask where he draws the line between delight in a creature and a curiosity which leaves him unable to pray.'],
    [36,59,158,4,'The danger of being useful','His position in the world requires him to be both loved and feared. How will he recognise the moment at which the love and fear of other people become the whole point of holding office?'],
    [37,64,159,8,'Being pleased about modesty','He tries to devise a test for his indifference to praise. Find the point at which even a willingness to forgo admiration might make a person very pleased with himself. How would you tell a true confession of this difficulty from another bid for praise?'],
    [40,66,161,3,'Gravity','There are a few lines here about a sweetness he cannot describe. Then with remarkable speed we are back in the predicament we thought he had left behind in the garden. What difference does it make to the way you read Book VIII?'],
    [42,70,161,5,'The flight he did not take','After all that looking into himself, why is the question now one of finding somebody to stand between? Read as far as the food which he eats and hands to others. Remember how this book began, with a reader wondering what the man is like now.'],
  ]],
  ['XI','The time it takes to sing',[
    [1,4,163,7,'The drops of time','He could go on to tell us how he came to preach and celebrate the sacrament. Instead he asks for time to read. See how many other people have a claim on the time he wants to spend with his Bible.'],
    [3,7,164,5,'If Moses were here','Assume for the moment, as Augustine does, that Moses wrote Genesis. Suppose he could come back to explain exactly what he meant. What would Augustine still have to learn from someone else? Then watch a human craftsman at work.'],
    [6,11,165,6,'After the last syllable','A voice speaks out of a cloud. There is silence after it. Try applying the description of that voice to the Word through whom the cloud itself exists. If that is impossible, what are we to make of the beginning in Genesis?'],
    [10,16,167,6,'The joke he refuses to tell','He tells it all the same. Take the enquiry more seriously than the joke does. Could anything new ever occur to God? It matters here that a creator of the world would also have to be the maker of time.'],
    [14,21,168,8,'A very short present','Watch a hundred years dwindle to almost nothing. The next time you have to say that something has taken a long time, consider which of his difficulties you would have to clear up first.'],
    [17,26,169,6,'Before sunrise','Find three things. The sky as it is now. The sunrise he imagines. The sun rising. Which two are here already? See why he would like us to speak of three different ways of being present.'],
    [21,28,170,4,'An ordinary turn of phrase','It took time to say that. How much plainer could the words be? In the middle of the question he has to stop and make it a prayer. Notice how many times he has already spoken of time without the least uncertainty.'],
    [23,31,171,6,'The potter at work','Let the heavens come to a halt and the potter go on turning the wheel. Could we still distinguish a slower from a faster turn? What could we say about the length of time the wheel stood still?'],
    [25,33,172,4,'How long is a line?','Look for the difference between counting the parts of a verse and measuring the time taken to say it. Read a short sentence slowly and a longer one quickly. Keep the question about the mind itself open for a few more pages.'],
    [27,36,172,6,'The line that came to him in bed','The first words of Ambrose’s hymn came back to him as he lay awake after his mother’s funeral. Now one long syllable has to be measured against a short one which has fallen silent. What survives the sound?'],
    [28,39,173,4,'Halfway through a psalm','In a psalm you know by heart, what have you got more of at the end than you had at the beginning? Follow him outwards from a single syllable to the life of the whole human race. Then listen for his longing to be gathered in.'],
    [30,41,174,3,'Does God know a psalm like that?','It has taken a book’s worth of effort to put a convincing image together. Now he asks us to surrender it. What would God have to lose, and to gain, in hearing a psalm as we do?'],
  ]],
  ['XII','Room for another reader',[
    [1,6,176,7,'Trying to picture nothing','The first few words of Genesis have led him to an almost unimaginable kind of heaven. Now follow his attempt to imagine an earth entirely without form. What did he keep putting in the picture?'],
    [7,10,177,6,'Two beginnings','Something could be so close to nothing that there is no sequence of changes to mark out time. Or so near to God that it never turns away. Why is neither of these things eternal in the way that God is?'],
    [11,14,178,4,'A mind at peace','Think of a mind so intent on God it never needs to look elsewhere. Has Augustine found a name for this creature in the opening line of Scripture? Hear what happens when he tries to speak of it as a place to live.'],
    [12,17,179,4,'An interruption','Look for a detail usually passed over when telling the story of creation. On which day was the formless earth made? As he comes to the end of his account a group of readers quite as devoted to Scripture as he is want to object.'],
    [15,23,180,9,'The terms of a disagreement','He puts a series of questions to these people and supplies the answers. Notice how much he can get them to agree to. Who has already been excluded from the conversation by the time they come to their real difference?'],
    [17,28,182,7,'The use of a law','For now try granting one of the alternatives proposed by his fellow readers. What sort of error would do real harm to someone listening? See what Augustine wants the law of love to do to the way we read.'],
    [20,31,183,8,'When was the water made?','Take one pair of words, heaven and earth, and follow the various things they could include. It is worth persevering through the lists for the beautiful water in paragraph 31. Is Genesis bound to tell us when God made everything he made?'],
    [23,35,185,8,'Whose truth?','A person who can say with great confidence that something is true may be in a very poor position to say that this is what a writer meant. Watch the person who has been arguing about the meaning of Moses appeal to the duty of loving a neighbour. Who is that neighbour now?'],
    [26,39,186,7,'The fountain and the nest','If you were asked to write a few lines for an enormous number of readers, what would you ask God to make possible? Give some thought to the reader so little esteemed by the learned that there is a danger someone will step on him.'],
    [29,40,187,5,'Which comes first?','Listen to the sound of a song. Could you make the sound first and turn it into a song afterwards? Try taking that difficulty back to the opening words, where almost everything hangs on what it means to be first.'],
    [30,43,188,5,'A wish for the author','Imagine that Moses has read the preceding pages. How much does Augustine now hope he had in mind? Resist the temptation to let this generous ending dissolve the very definite limits he placed on a truthful reading.'],
  ]],
  ['XIII','A week that has no end',[
    [1,5,190,7,'What use could God have for us?','For the last time a book opens with the question of what it could mean to call on God. Was there something he lacked that the making of a world might supply? See how early in the history of anything at all the question of deserving a gift becomes absurd.'],
    [5,9,191,6,'A presence over the water','What was the Spirit doing there before anything had learnt to pray? Trace the way from a few words about water to a question about the happiness of an angel.'],
    [9,12,192,5,'Oil and water','Try the experiment in paragraph 10 in both directions, in imagination. What would it mean if the weight of a person were love? Now pay close attention to Augustine’s warning about how little even his favourite human comparisons can tell us of the Trinity.'],
    [12,15,194,6,'An old voice in the creation story','The account of light and darkness has become an account of people being made new. Try reading it with your ear open for the voice of the man who keeps finding himself back where he started. Now a psalm comes to his aid.'],
    [15,19,195,5,'What the angels read','He pictures the sky stretched out over us like a skin. Beneath it, people live by reading the words of people who have died. Who could do without a book?'],
    [17,23,196,6,'By the light of a loaf','Stay with him through the change of subject in paragraph 22. He is still praying for lights in the sky. How has breaking bread for a hungry person become part of the answer to that prayer?'],
    [19,25,198,4,'A man who went away sad','You may recognise a sentence Antony heard one day in church. What would selling anything have to do with the appearance of light? Pay attention to which comes first in Augustine’s reading of the story of creation.'],
    [20,28,199,3,'Things that travel','Now that he has started populating the sea and the sky, try following a word or a sign from the person who offers it to the person who receives it. Why does an account of things with wings have so much to say about the needs of the body?'],
    [21,31,199,6,'Life on dry land','Which of the creatures of Genesis would he like to keep alive in a person who has been baptised? Watch for the difference between a passion under good government and something that has ceased to live.'],
    [22,34,200,7,'The limits of dominion','Near the middle of paragraph 33 he takes a very wide view of the people who can make a spiritual judgement. Read to the end of paragraph 34 for some surprisingly definite limits on what it is any of their business to decide.'],
    [24,37,202,6,'More than one way of saying it','How much of what he has done in these last books can he justify by a blessing given to fish and birds and human beings? See what multiplication might mean both to a speaker and to a listener.'],
    [25,42,203,9,'The widow and the raven','One man needs feeding. Two acts provide food. Only one, on this reading, bears fruit. Take the distinction back to the letter in which Paul tries to explain what gave him joy about a gift he could have managed without.'],
    [28,46,204,7,'Counting the good things','When you count the times God saw that something was good, have you learnt anything about the number of times God looked? Take seriously the new possibility in paragraph 46. Whose pleasure might we be taking in the world?'],
    [32,49,205,6,'Two accounts of the same week','Follow the review of the visible world in paragraph 47, then read its companion in paragraph 49. Stop between them to ask how much of the account of the relationship between husband and wife is owed to the society in which Augustine lives. Go back to the people in paragraph 33.'],
    [35,53,207,3,'An evening missing','Which day can never come to an evening? Listen to the use of the little word through in paragraph 52. Then give the opening prayer of Book I another hearing. How much of the rest we look for could already be present in the work God does through us?'],
  ]],
]

const ws='https://en.wikisource.org/wiki/Nicene_and_Post-Nicene_Fathers:_Series_I/Volume_I/Confessions'
const oxford='https://faculty.georgetown.edu/jod/conf/'
const npnf='Tr. J. G. Pilkington, Nicene and Post-Nicene Fathers, first series, vol. 1, ed. Philip Schaff.'
const author='Augustine of Hippo'
const editor='James J. O’Donnell'
const stoa='Oxford, 1992. Encoded by Anne Mahoney for the Stoa Consortium, 1999. Georgetown University.'
const sources:Sources={
  confessionsOriginal:s('The Confessions of St Augustine',author,npnf+' Wikisource. Index, preface and links to the chapters with notes.',ws),
  pilkScan:s('Confessions · Pages of the 1886 edition',author,npnf+' Buffalo, Christian Literature Company, pp. 45–207. University of Toronto copy, Internet Archive via Wikimedia Commons. PDF, 69 MB. Add 12 to the printed page number.','https://upload.wikimedia.org/wikipedia/commons/0/0d/A_Select_library_of_the_Nicene_and_post-Nicene_fathers_of_the_Christian_church_%28IA_aselectlibraryof01unknuoft%29.pdf'),
  augJOD:s('Confessions · Latin text and commentary',editor+' (ed.)',stoa+' Choose a book in the left column for the text and on the right for notes.',oxford+'noframe_entry.html','Free','Latin and English'),
  augHelp:s('Augustine of Hippo','Christian Tornau','Stanford Encyclopedia of Philosophy. First published 2019, revised 26 April 2024.','https://plato.stanford.edu/entries/augustine/'),
  augAmbrose:s('Letter 22 · To his sister','Ambrose of Milan','Tr. H. de Romestin, E. de Romestin and H. T. F. Duckworth, Nicene and Post-Nicene Fathers, second series, vol. 10, 1896. Revised by Kevin Knight for New Advent.','https://www.newadvent.org/fathers/340922.htm'),
  augCity22:s('City of God · Book XXII',author,'Tr. Marcus Dods, Nicene and Post-Nicene Fathers, first series, vol. 2, 1887. Revised by Kevin Knight for New Advent.','https://www.newadvent.org/fathers/120122.htm'),
  augPs19:s('Psalm 19','Book of Psalms','New American Bible, Revised Edition, at the US Conference of Catholic Bishops. The sun’s course in verses 5–7.','https://bible.usccb.org/bible/psalms/19'),
  benInst:s('Benozzo Gozzoli’s images from the life of St Augustine in San Gimignano','Augustijns Historisch Instituut','A hagiography in colourful images. An illustrated account of all seventeen scenes, with the same numbering as the Web Gallery of Art.','https://www.augustiniana.be/public/?page_id=1692'),
  augGoz:s('Gozzoli’s Augustine',editor,'Georgetown University. Photographs from the choir of Sant’Agostino, San Gimignano, with brief identifications.','https://faculty.georgetown.edu/jod/augustine/gozzoli.html')
}
const guide:GuidePart[]=[]
let offset=0
order.forEach(([roman,theme,rows],i)=>{
  const n=i+1, book='Confessions · Book '+roman
  sources['augLatin'+n]=s(book+' in Latin',author,'Ed. '+editor+'. '+stoa,oxford+'text'+n+'.html','Free','Latin')
  sources['augNotes'+n]=s(book+' commentary',editor,stoa,oxford+'comm'+n+'.html','Free','English and Latin')
  let start=1
  for(const [ch,end,page,minutes,title,pause] of rows){
    // Keep the original identifiers of the three separate passages in the life of Augustine.
    const legacy=n===8&&[5,6,12].includes(ch)
    const source=legacy?'augW'+ch:'np'+roman+ch
    if(!legacy)sources[source]=s(book,author,npnf+' Chapter '+ch+' on Wikisource. Reading copy compared with the 1886 printing.',ws+'/Book_'+roman+'/Chapter_'+ch)
    const location=n+'.'+ch+'.'+start, id='B'+n+'C'+ch+'S'+start
    const cue='Book '+roman+', chapter '+ch+', paragraph '+start+'. '+(start===end?'Read just this paragraph.':'Continue through paragraph '+end+'. Follow the next chapter links on Wikisource as needed.')
    guide.push({movement:roman+' · '+theme,title,pause,reading:{
      source,minutes,cue,span:start===end?'Paragraph '+start:'Paragraphs '+start+'–'+end,
      local:['confessions',offset+start-1,offset+end-1],
      references:[
        ['pilkScan','Begin on p. '+page+' (PDF page '+(page+12)+').','page='+(page+12)],
        // Book IV of the online Latin edition has lost its named anchors.
        ['augLatin'+n,'Text at '+location+' (book, chapter, paragraph).',n===4?webText(location):'T'+id],
        ['augNotes'+n,'Notes on '+location+' and following.', 'C'+id]
      ]
    }})
    start=end+1
  }
  offset+=start-1
})

guide[2].skip=['confessions-4','Pass over the beatings at school and go to the childhood illness']
guide[37].skip=['confessions-39','Pass over the violence in the arena and meet Alypius in the marketplace']
guide[40].skip=['confessions-42','Pass over the marriage arrangements for a young girl and the separation of a family']
guide[65].skip=['confessions-67','Pass over the violence in the household and go to the window at Ostia']
guide[67].skip=['confessions-70','Pass over the deathbed and the first day of grief and go to the prayer']
guide[81].skip=['confessions-84','Pass over the account of sexual dreams and the struggle over food']
guide[82].skip=['confessions-84','Pass over the struggle over food and go to Augustine on music']

const art:Record<string,Art>={}
const scenes:[string,Art['size'],string,string,string,string][]=[
  ['ben285',[922,1100],'The school at Thagaste','1, north wall',
    'A teacher takes a little boy’s face between his hands. Across the square another child is held across an older boy’s back, facing the watching pupils.',
    'https://commons.wikimedia.org/wiki/File:Benozzo_Gozzoli_-_The_School_of_Tagaste_(scene_1,_north_wall)_-_WGA10285.jpg'],
  ['ben287',[750,1018],'Studying at Carthage','2, north wall',
    'A young man kneels with both hands lifted. One of the seated men points to the writing on a page. Much of the right side of the scene has been lost.',
    'https://commons.wikimedia.org/wiki/File:Benozzo_Gozzoli_-_St_Augustine_at_the_University_of_Carthage_(scene_2,_north_wall)_-_WGA10287.jpg'],
  ['ben288',[700,1115],'Augustine leaves his mother','3, east wall',
    'Monica in a dark red veil kneels before an altar. She appears again outside with two children. Only part of the scene survives here.',
    'https://commons.wikimedia.org/wiki/File:Benozzo_Gozzoli_-_St_Augustine_Leaving_his_Mother_(scene_3,_east_wall)_-_WGA10288.jpg'],
  ['ben290',[900,1065],'Augustine teaching at Rome','6, south wall',
    'Augustine sits high above his pupils. Some have their books open, several are talking and one small dog looks straight at the teacher.',
    'https://commons.wikimedia.org/wiki/File:Benozzo_Gozzoli_-_St_Augustine_Teaching_in_Rome_(scene_6,_south_wall)_-_WGA10290.jpg'],
  ['ben301',[910,847],'Scenes with St Ambrose','9, north wall',
    'Augustine stands before the seated Ambrose. Behind him, Monica kneels. The figures of another gathering are just visible in the damaged plaster to the right.',
    'https://commons.wikimedia.org/wiki/File:Benozzo_Gozzoli_-_Scenes_with_St_Ambrose_(scene_9,_north_wall)_-_WGA10301.jpg'],
  ['ben302',[640,1093],'Augustine reading the epistle of St Paul','10, east wall',
    'Under a tree Augustine rests his cheek against one hand. The fingers of his other hand run over the page. A friend in a golden cloak holds out his hand towards the book.',
    'https://commons.wikimedia.org/wiki/File:TolleLege.jpg'],
  ['ben303',[679,1172],'Baptism of Augustine','11, east wall',
    'Augustine bows his head in the font as Ambrose tips a shallow bowl. A man on the right holds a folded white garment. Above the group, two lines of lettering begin the Te Deum.',
    'https://commons.wikimedia.org/wiki/File:AugustineBaptism.jpg'],
  ['ben304',[900,1073],'The parable of the Holy Trinity','12, south wall',
    'A child scoops water beside a pool in the sand. Augustine extends his hand towards the child. Further to the right he points to an open book held between two kneeling friars.',
    'https://commons.wikimedia.org/wiki/File:Benozzo_Gozzoli_-_The_Parable_of_the_Holy_Trinity_(scene_12,_south_wall)_-_WGA10304.jpg'],
]
for(const [key,size,title,where,alt,url] of scenes){
  art[key]={file:key+'.jpg',size,title,alt,url,maker:'Benozzo Gozzoli, fresco',date:'1464–65',
    collection:'Sant’Agostino, San Gimignano · scene '+where+' · Web Gallery of Art via Wikimedia Commons',
    licence:'Public domain · PD-Art',checked:'2026-12-26'}
}

export default {sources, art, guides:{confessions:guide}} satisfies Batch
