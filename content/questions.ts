import type {Path} from './model.ts'

const paths: Record<string,Path> = {
  desert:{
    title:'The school of the desert',
    question:'What were these men and women trying to become free for?',
    art:'nile',
    intro:'A man sits down at his work and gets up from it. A woman wrings out a piece of washing. The people who kept these stories could have saved a great deal of trouble by handing down a list of rules. Watch what would have been lost.',
    steps:[
      ['antony-rope','Take the first two appeals to God together. Antony longs for help with his thoughts, then for an explanation of the way the world is run. What sort of answer does each receive?'],
      ['syncletica','A woman wants to settle once for all whether it is good to own nothing. Syncletica’s reply depends on how much wringing a piece of cloth can stand. How could the very practice that frees one person ruin another?'],
      ['moses-smoke','We have heard the argument for making distinctions. Now try making one from a distance. The neighbours can see smoke. How much can they know of Moses’ obedience to God?'],
      ['poemen-knees','Keep the anger in the first saying in mind when the elders ask a small question about keeping awake in church. What might pass for zeal in an angry man?'],
      ['poemen-mother','Keep the picture of the sleeping brother in mind. Follow the same teacher home to a door he shuts in his mother’s face. Let her speak to the very end.']
    ],
    together:{
      theme:'Cloth and smoke',
      passages:[
        ['syncletica','Syncletica asks the women to think of what happens in a wash. One garment comes out white and clean. Another comes to pieces. The very same hands have wrung them both out.'],
        ['moses-smoke','The neighbours see smoke. Moses has been cooking during a fast. When the clergy speak in public about the command he has broken they mention another command which he has kept.']
      ],
      question:'How much do I need to know about a person before I can judge whether a discipline is doing any good?',
      bridge:'The cloth tells us about the strength of the person who undertakes a fast. The smoke invites us to look for someone else who might have a claim on the kitchen.'
    },
    difficulty:['Two claims on the same hands','The men mean to see their mother again. She goes away glad of that promise. To discount her joy would be a curious way of honouring her. But she has asked what harm there could be in seeing them now, and has had no answer. Does hope of the resurrection give a son the right to ask this of her? A story told in praise of renunciation gives us no leave to abandon a dependant.'],
    returnTo:['poemen-knees','Listen again for who first breaks the silence with the man who cannot bring himself to speak. Perhaps one freedom the desert offered was the freedom to be the one who has to move. Who had to move in the story at the door?'],
    longer:['syncletica','Stay with one teacher long enough for the question to come back to her. What happens when the woman who knows which cloth will tear is herself so ill that others must decide how to care for her?']
  },
  absence:{
    title:'Prayer when God seems absent',
    question:'Is the loss of consolation a loss of faith?',
    art:'alP',
    intro:'A woman writes about the silence of God and sends the letter to someone who can reply. A biographer can turn the page and tell us how a long ordeal ended. Someone writing a letter from inside it cannot do that.',
    steps:[
      ['alphonsa-march','In Kerala, Alphonsa tries to account for a silence. Follow her enquiry into what she might have done wrong. When the search turns up nothing, is she any freer?'],
      ['teresa','A woman who teaches prayer spends some of the time allotted to it watching the hourglass. Read section 7 very slowly. Who can be counted upon to keep this friendship alive?'],
      ['therese-night','Now take a question quite different from how to stay in the room. What if death takes you nowhere? Listen for the change from telling a story to praying for the company at the table.'],
      ['silent-answer','Take just the opening of Sophrony’s portrait of Silouan. Months of prayer, a cry of despair, a look which lasts a lifetime. What might we forget about the months if we knew the end in advance?'],
      ['silouan-hope','Years later Silouan reported a word about hell. The abbot of the Essex monastery begins at the other end of that saying. Read him for the relation between memory and hope. Leave this account of severe self-accusation aside if it would trouble you.']
    ],
    together:{
      theme:'While the answer is still missing',
      passages:[
        ['alphonsa-march','Alphonsa looks hard for an offence which might account for the silence. She can think of none she has committed deliberately. At the foot of the page she has one wish. It takes a turn of the leaf to find out what it is.'],
        ['silent-answer','Sophrony begins with Simeon, the future Silouan, praying until he is exhausted. At the very point at which he accuses God of being incapable of pity he sees Christ. The narrator has the rest of a life to tell us what it meant.']
      ],
      question:'If Alphonsa’s letter had reached you that March, which parts of Simeon’s story could you have told her with a clear conscience?',
      bridge:'She wants to be at peace before she dies. The letter ends with her still distressed. The speed with which a narrator can take us from one moment to another in a Life can make the wait in a letter very hard to bear.'
    },
    difficulty:['One of them saw a face','If it was the gentleness of Christ’s gaze that sustained Silouan, what help is that to a woman to whom God seems to have closed his eyes? We cannot lend her someone else’s experience. Nor have we grounds to tell her that God has withdrawn to teach her something. Even Thérèse’s belief that her own ordeal came when she could bear it gives no measure for the endurance of another. If we want to know what faithfulness might look like, we could begin at the other end of the correspondence.'],
    returnTo:['alphonsa-march','Read again as the recipient. Where does she move from the state of her conscience to what is happening to her body? If your reply were to include a prayer, what else would it need to include?'],
    longer:['story-of-a-soul','Read the whole story Thérèse tells, and notice how often a person in the room can answer her back. Compare her prayer for heaven late in the book with the child’s confidence at the beginning.']
  },
  household:{
    title:'A household as a place of holiness',
    question:'Who makes time for another person’s prayer?',
    art:'zelie',
    intro:'A letter goes home to Alençon. Someone in the family has been able to get away to church and light a candle for the others. The letter brings them good news about money too. It will mean more work.',
    steps:[
      ['errands','Listen to Louis tell Zélie in 1863 how worried he is about her. Only a few words separate his advice about rest from the news about the lace.'],
      ['zelie','Six years or so later, on another trip to Paris, it is Zélie we hear. She has her own idea of who has been looking after Louis. How late has she herself been up looking after the shop?'],
      ['louis','Now it is November 1877. Their mother has died and the five girls are in Lisieux. Keep an eye on the pace at which the lace has to be finished. Who can afford to slow down on Sunday?'],
      ['olga','Two things made in a house in Kwethluk will find their way to the altar, bread and the priest’s clothes. Then read what his wife asks of the children. What part can a child have in the work of giving?'],
      ['juliana','Go back several centuries to a Russian household. The short Life tells us how readily Juliana could find time for prayer. What does it say about the one change to her time that she actually requested?'],
      ['juliana-village','Look again at the widow. In a longer account, what she wants is to go to church. What stands in her way now?']
    ],
    together:{
      theme:'A few orders from Paris',
      passages:[
        ['errands','Writing from Paris, Louis is worried by how tired Zélie sounds. He urges her to take things more easily, especially at work. Then he tells her he has obtained a few orders for lace.'],
        ['zelie','On another trip to Paris Louis has managed to do business against the odds. Zélie credits Our Lady of Victories. By the end of her letter she is so happy to be seeing her husband again that she can get no work done.']
      ],
      question:'If an answer to a family’s prayer means more work, who should have a say in what they ask for next?',
      bridge:'There are years between these letters. They are not two halves of a single exchange. In each of them see how long it takes thoughts of trade to give way to the wish for the other person’s company.'
    },
    difficulty:['What Marie might have said','Louis counts on Marie to be an example. Juliana’s husband counts on her to stay. They have good reasons. If we praise the devotion of wife or daughter, whose account are we accepting of what that devotion cost? A person can freely offer a great deal. It is a serious matter to spend that offering in advance. Even to call work prayer can be a way of leaving someone without a moment in which to pray.'],
    returnTo:['louis','Read the last line as a prayer. His wife can no longer assemble a piece of lace or take a child off Marie’s hands. What does Louis still believe he can ask of her? What could he be asking of himself?'],
    longer:['juliana-of-lazarevo','Follow a household into a famine. Make a little room for the woman who carries the gifts and the servants who leave. Your first encounter in this Russian account will be with two married women in Egypt.']
  },
  desire:{
    title:'What is a human being?',
    question:'Can a person be changed at the level of desire?',
    art:'augustine',
    intro:'A man lies in bed wanting to get up and wanting to go on lying there. It will not do to call one of these the real man and be done with the other. Augustine knows what it is like to have made the very chains he wants broken.',
    steps:[
      ['augustine','Begin in the middle of a conversation with God. In paragraph 11 Augustine gets as far as wondering whether the person who wants the old pleasures is really himself. What does he have to admit in the very next sentence?'],
      ['dos-again','Watch a carer get up off the floor. Notice that God’s help is spoken of in the future. How much of that future does the story of the next outburst allow us to see?'],
      ['garden','Return to Augustine, this time under the fig tree at the end of Book VIII. Look at the word Augustine finds for what comes into his heart when he stops reading. What can he tell Monica now?'],
      ['mary-of-egypt','Mary has already crossed the Jordan. At the old monk’s insistence she goes back in memory to what came with her. What does it cost to remember a song? The account includes severe bodily penance.'],
      ['sales','Put the several years of Mary’s struggle beside the seconds it takes a person to become angry about having been angry. Francis de Sales writes out two ways of addressing oneself after a fall. Try hearing them as a child would.'],
      ['anger','Turn back a chapter. Read to the end for the people who have the best chance of knowing whether all this kindness to oneself has made any difference.']
    ],
    together:{
      theme:'On getting up',
      passages:[
        ['dos-again','The attendants know when Dorotheos is needed in the cell. Dositheos has lost his temper again. His teacher waits until the young man has cried himself out, asks God to forgive him and tells him to get up. He gets ready to go back to work.'],
        ['sales','Francis de Sales has imagined making a splendid public exhibition of his vanity. He tries out two ways of speaking to his heart. By the second he is down in the ditch with it, talking about how the two of them are going to get up.']
      ],
      question:'Who is included when I say that we shall have to get up and begin again?',
      bridge:'The patient is still in the infirmary. Follow Francis back one chapter and see to whom, quite apart from his own heart, he thinks a person who has just lost his temper owes an act of gentleness.'
    },
    difficulty:['The patient’s afternoon','If Christ himself has been hurt by a word spoken in anger, why is the story so much more interested in the man on the floor than in the one in the bed? Even a true story about grace can leave someone out. To be forgiven might let the carer go back into the room. The sick man may have good reason to hope that someone else will come in his place.'],
    returnTo:['dos-again','This time follow the other attendants. They go in after him. They go for the elder. Between them they make it possible for him to come back. Where might the grace for which Augustine asks at the end of his chapter be at work in this room?'],
    longer:['mary-of-egypt','Begin with a monk who has done just about everything a monk could do. Follow the changes in what he wants from the stranger he sees in the distance. Who is still to be converted at the end?']
  },
  sharing:{
    title:'What does it mean to share in God’s life?',
    question:'If only Christ is holy, how can there be a single saint?',
    art:'paten',
    intro:'Just before Communion the people hear themselves called holy. The choir answers that one alone is holy. A Greek bishop found a way into this exchange by telling a story about his own hand.',
    steps:[
      ['iakovos','Paul looks back over twenty years of friendship with Iakovos. Listen for the words of the Liturgy. Read them again in the service book. What do the people stand to receive from the one person the choir calls holy?'],
      ['panel','Take Paul’s astonishing claim about becoming God back to Alexandria. In section 14 of Athanasius, who is the Image and who is made in his likeness? Let the picture help with section 54.3. Notice which way the inheritance passes.'],
      ['mountain','You might expect the light on two faces to mean much the same thing. In a sermon on the Transfiguration, Gregory Palamas distinguishes the case of Moses from that of Christ. Now see what happens to the eyes of the disciples.'],
      ['palamas','Follow Gregory through an ordinary week of prayer before reading the Orthodox account of the dispute. On his understanding of theosis, or deification, the creature can never grasp the Creator’s essence. Why does it matter so much to him that the divine energies, God at work, are themselves uncreated?'],
      ['dijon','Come indoors on a Sunday in Dijon. Elizabeth is reading Paul the Apostle. She thinks her sister is particularly well placed to understand adoption. What can Guite learn from the weight of a child in her arms?'],
      ['dijon-grace','Read two Catholic accounts of the gift Elizabeth is writing about. In paragraph 1997 follow the work of Father, Son and Spirit in Baptism. Does the warning about experience in paragraph 2005 trouble you after the sermon on the mountain? Look closely at what Joan is being asked to certify about herself.'],
      ['dijon-prayer','Go back to the previous November. Elizabeth asks the Father to see his Son when he looks at her. How far does she dare to take the analogy with the Incarnation? Read as far as her last address to the Three.']
    ],
    together:{
      theme:'The hand and the letter',
      passages:[
        ['iakovos','The deacon Paul goes to kiss the elder’s hand. Iakovos takes his hand firmly and gets in first. When Paul tries to explain what he learnt in this friendship, he turns to the moment in the Liturgy when the Church confesses that Christ alone is holy.'],
        ['dijon','Elizabeth has been reading about God adopting us as his children. She needs a large sheet of paper. Of all the people to whom she might explain the mystery she chooses her sister Guite, who knows something about it from being a mother.']
      ],
      question:'Why should what passes between two human beings help us to believe that a creature can share in the life of God?',
      bridge:'Paul takes the exchange at the monastery back to the Incarnation. Elizabeth begins with love she thinks God has already put into her sister’s heart. Try saying why the initiative belongs to God in each account.'
    },
    difficulty:['What becomes of Guite?','It is one thing for a woman to ask Christ to take her place and another to wish it for her sister. If God sees Christ alone in a person, is there anyone left to love? In the prayer Elizabeth still calls herself a creature. Athanasius has gone to some trouble to explain why the wood itself is dear. But what would you hope to hear the Father say?'],
    returnTo:['dijon','Listen to the voice Elizabeth gives the Father in the middle of the letter. He sees his Christ. Whom does he address? Then let the little girls come back into the picture. They can tell one pair of arms from another.'],
    longer:['praise-of-glory','Follow Elizabeth through the recollections of the Carmel. There is a chapter in which a sister needs help in a hurry. Look for the relation between that interruption, a life given to praise and the later account of what happened on 21 November 1904.']
  },
  creation:{
    title:'Is creation a gift?',
    question:'What would it mean to have water for a sister?',
    art:'hNOAA',
    intro:'A river leaves a garden buried under stones. Far to the north a man carries a little of the sea home to put on his soil. Before coming to Francis of Assisi, spend a little time in the company of these gardeners.',
    steps:[
      ['neo-river','Begin with Neophytos in Cyprus. Pause over the question that opens the passage. What does he want to make sure the brothers will be allowed to keep?'],
      ['herman-soil','Cross to Spruce Island. Follow the seaweed and the salt as far as a winter meal. In the Life of Herman of Alaska, who else owes something to the sea?'],
      ['clare','Stay with the salt. At the end of a letter to Agnes of Prague, Clare finds something else that needs seasoning. Hear her letter first as a woman trying to decide what to put on the table, then as the person whose fasting worries her.'],
      ['francis-table','Clare has been trying to recall the instructions of Francis. Now let him remember the beginnings of his own community. The brothers can give away all their possessions. Can they afford to have no neighbours?'],
      ['canticle','From the brothers in their patched tunics to Brother Sun. Read through the whole family. Is there a single line about the beauty of the earth in which we could forget our dependence on her?'],
      ['francis-wall','Now let the words be heard through a wall. The Mirror tells us of praises sung to comfort laymen, without specifying the song in this passage. Consider the particular anxiety that keeps these men up at night. Who expects to own what?']
    ],
    together:{
      theme:'Two uses for salt',
      passages:[
        ['herman-soil','On Spruce Island Herman salts mushrooms against the winter. He has taken the salt from the sea and carried seaweed from the shore to feed the soil. The Life follows the work of his hands as far as books for his pupils.'],
        ['clare','Agnes has written to ask about the sisters’ food. At the end of her reply Clare asks her to give up a severity she cannot bear. She wants the sacrifice Agnes offers God to be seasoned with salt.']
      ],
      question:'What is each of them trying to preserve?',
      bridge:'In one account the sea goes on feeding people in winter. In the other, an instruction about offerings in Leviticus enters a very delicate conversation about what one woman is doing to her body.'
    },
    difficulty:['A word for foul weather','Every kind of weather has a place in the song. Can I thank God for rain on the day it ruins my neighbour’s garden? The singer includes those who endure distress. He offers no explanation of how it came to them. It is quite possible to be ready to praise God for a world of water and sunlight and unwilling to put a hand to the stones. What kind of praise would that be?'],
    returnTo:['neo-river','Look again at what Neophytos puts under God’s providence. Does he mean the flood? Which would be the greater disaster, another flood or a decision to take the garden away? At a meal today you might wonder whose labour has brought water to your table and kept it out of your house.'],
    longer:['enclosure','Read the Rule of Neophytos, beginning with his account of how he came to be looking for a cave. Lay chapter 18 about the garden beside the eighteenth canon in chapter 23. Who has a right to the food? Who might go away hungry?']
  },
  neighbour:{
    title:'The neighbour I would avoid',
    question:'What if the person I helped yesterday is at the door again?',
    art:'mariaPhoto',
    intro:'Go first to a small room off a kitchen in Paris. A woman who has given much of her life to keeping the door open has come to the end of her strength. We will leave her there for a little while. When we come back, try to decide what to say to her.',
    steps:[
      ['maria-paris','From the number of dinners served at the house to the number of people who have spoken to Maria. Which figure would a visitor be more likely to know?'],
      ['martin','Go back to the gate at Amiens. The soldier has a decision to make that will be over in a moment. Why might he still be thinking of it the next morning?'],
      ['king','Hear the claim in the dream again, this time in a story about the last judgement. The king has a list. Ask which of the needs on it can be dealt with once and for all.'],
      ['elizabeth','At her own table Elizabeth of Hungary has been told off for serving very poor people. In the words her confessor remembers, who received what?'],
      ['elizabeth-linen','Now hear two women who worked with her. Stay for the night. What could it mean to put the Lord to bed for the person carrying that little boy back to bed the sixth time?'],
      ['camillus','There is more linen to be found in Milan. Let the man who scrapes the floor show you when a complaint might be the most useful thing a person could offer. To whom has Camillus become the unwelcome caller?'],
      ['camillus-music','Catch up with him in Rome. Listen to the sounds he misses while he is at church. What might it cost an exhausted person starting a night’s work to be told that these calls should sound like music?'],
      ['vannini','Nearly three centuries later, in a community that wears the cross of Camillus, a letter arrives from a superior who has been made to rest. Give the two sentences of Josephine’s reply as much time as you gave the complaints about the broth.'],
      ['two-loves','Let Maria speak for herself. Read on to the extraordinary claim she makes for ordinary human speech. If the Word of God took flesh, can I despise the voice I am about to hear and expect to recognise his?']
    ],
    together:{
      theme:'What a servant thought',
      passages:[
        ['elizabeth-linen','A witness recalls what Elizabeth did in Marburg. She tore up a linen hanging for the poor after their baths. A servant has her doubts about calling this good for everyone.'],
        ['camillus','Camillus takes up an iron scraper to clean the floor where patients put their feet. He also speaks to the people in charge about the linen, the wine, the tough meat and the broth. He acquires a reputation as a very difficult man.']
      ],
      question:'Which complaints in these two hospitals might it have been a work of mercy to take seriously?',
      bridge:'The writers want us to admire Elizabeth and Camillus. The servant has her own view of things. So do the priors responsible for the hospital supplies. Who would trouble to write down their opinions if they had agreed?'
    },
    difficulty:['When everybody is tired','A patient needs to have her feet warmed. A woman at the end of a shift needs to get home. To praise the first woman as an image of God and to treat the second as a piece of hospital equipment would be a very strange reading of the Gospel. Yet both women can be cold while I am getting my thoughts right about this. What change would let somebody go home on time and leave the ward in good hands? Who could press for it?'],
    returnTo:['maria-paris','Begin at the market this time. If you are the visitor and she tells you she can take no more in, what might be the first thing to take off her hands? Would you ask her before doing it?'],
    longer:['open-door','Read Jim Forest’s whole account. In the seventh sitting listen to Evdokia, who has come to join the community. Whose prayers and whose idea of a religious life might have to give way to keep the door open?']
  },
  freedom:{
    title:'A different freedom',
    question:'How can someone resist an injustice without surrendering to hatred?',
    art:'anhPhat',
    intro:'A clerk asks a woman whether she consents to do a thing which has already been done to her by force. A governor reads out a sentence of death from a tablet. What would we know of these people’s freedom if we had only the paperwork? Some of these accounts describe torture and killing. You can skip ahead to [the letters from Compiègne](#/paths/freedom/dimitri).',
    steps:[
      ['ane-cross','In Nam Định a woman is dragged over a cross. Her bishop thinks he knows what Anê’s cries meant. By the end we can check his account against her answer. Listen for the person who takes a risk before then.'],
      ['speratus','Here the clerk would have had plenty to write. Read all the way through the short hearing at Carthage. Listen to the woman who says she wants to be what she is. What becomes of her sentence when the official reads out his?'],
      ['felicity','A generation later in the same city. Felicity is enslaved, under sentence and in labour. We depend on a narrator who interprets her pain for us. Who undertakes to look after the life she has brought into the world?'],
      ['perpetua-gate','At the gate of the arena the prisoners win an argument over clothes. Notice which word the woman uses for what is at stake. A few lines later the men are threatening the crowd. Can you tell from their gestures whether they hate the man who condemned them?'],
      ['certificates','From a Roman court to a parish in occupied Paris. This time the man making the record knows just who is going to come looking at it. Read the reason Father Dimitri gives for the false entry.'],
      ['dimitri','The priest is now a prisoner. Compare his quite ordinary remark to his wife about the church in the camp with the extraordinary thing Yura tells his friends about life there. Who can still go with them to the altar?'],
      ['kolbe','Take a few seconds over what a prisoner in Auschwitz tells his mother through the censor. If God cares about everyone, is there anyone at all in that camp whom the sentence leaves out?'],
      ['kolbe-boxer','Listen to a man who tried to stop someone hurting Kolbe. Give the boxer a hearing. Would you have let go?'],
      ['kolbe-roll','This time Kolbe is in a position to intervene. Hear the other man out first. He wants to live. Imagine trying to interrupt a killing by asking a question.'],
      ['romero-brother','In El Salvador a bishop at a funeral speaks to murderers who may be listening to the radio. What does he want for them? What has he already asked the authorities to do?'],
      ['silouan-enemies','John Breck brings us to a monk of Athos. Silouan thinks I could spend a lifetime rightly denouncing an injustice and miss something essential about God. Whose help would I need even to begin to pray for an enemy?']
    ],
    together:{
      theme:'What went on the record',
      passages:[
        ['speratus','At Carthage the governor reads from a tablet. The prisoners have admitted they are Christians. When he orders the sentence to be proclaimed, the herald is to name twelve people.'],
        ['certificates','In occupied Paris Jews come to the door asking for certificates of baptism. Father Dimitri puts their names in his parish register too. He reckons with the possibility that the police may come to check.']
      ],
      question:'What can it cost to put a name beside the word Christian, and who has to bear the cost?',
      bridge:'In Carthage the prisoners are speaking for themselves. In Paris a priest is using the power of his office for the safety of people hunted as Jews. His belief about what Christ would do gives us no grounds for attributing a Christian profession to them.'
    },
    difficulty:['The man with the printing press','Before his arrest Kolbe had printed an antisemitic lie about a Jewish conspiracy. In [an exchange of letters about his publications](#/read/kolbe-paper) there is a dispute over the importance of what he wrote. What is the use of asking whether he loved the men who killed him if we never ask how he used the power he had over other people’s good name? We have very little access to the last thoughts of a dying man. Some of us have a good deal of say over what gets repeated about our neighbours.'],
    returnTo:['ane-cross','Suppose the catechist had decided to wait for Anê to speak for herself. This time read the question about civil protection especially slowly. Is there a danger to someone else I have the power to interrupt? No one owes an abuser a meeting, silence or another chance to do them harm.'],
    longer:['passion','In the second sitting, hear what it was like to be questioned in Carthage as Perpetua herself remembers it. What does she feel when her father is struck? Read to the last blow of the whole account. Consider how much the narrator wants us to believe about freedom.']
  },
  discernment:{
    title:'Can I trust an extraordinary experience?',
    question:'What could I judge if I were the one listening?',
    art:'geWood',
    intro:'A sick man tells you that a face drew near to him and a voice told him to get up. Here he is, on his feet and still ill. What do you ask him? The readings include wounds and frightening experiences. You could also [start with Teresa’s account of prayer](#/paths/discernment/teresa-right).',
    steps:[
      ['io-half','The doctor could have described a change in the patient. The fragrance, the voice and the promise of half a recovery come to us by another route. What is the man asked to do with the strength he has?'],
      ['antony-donkey','The brothers have a good reason for being impressed. Things they see in visions actually happen. Watch how Antony makes the most of an awkward incident on the road to show them what that proves.'],
      ['life-of-antony-9','Now listen to Antony teaching in the Life written by Athanasius. Distinguish being frightened at first from being left in fear. By the end he has turned from judging the visitor to judging the monk. How highly should we think of someone who can heal?'],
      ['teresa-right','What would a woman with the strongest possible sense of someone standing beside her be able to tell you about his appearance? A first moment of fear gives way to peace. Is that enough for her confessor?'],
      ['gemma-portrait','Now there is a picture. Instead of imagining a stranger finding it, read as the man whose face it shows. How might it affect your judgement to learn that Jesus is said to have chosen you as the person able to understand her?'],
      ['gemma-illusion','In a letter the same woman asks her director an agonised question about deception. Are you being asked to establish the origin of the wounds? What else is at stake for her?'],
      ['ioannikios','Go back to the man who was half healed. He is hearing confessions. There are other people waiting. Find the qualification in the advice his elder gives him. What would you need to know before it was possible to act on that advice?'],
      ['one-word','John of the Cross takes up a different question. If God has spoken to people before, why should it be wrong to ask him to do so again? Stay with the extraordinary claim John makes about how much God can give us in a human body.'],
      ['io-direction','An Orthodox answer to an enquirer starts with a fairly easy case. Someone claims to have been told to sin deliberately in order to repent. What about the more usual difficulty of waiting for direction? Who, in the end, might be able to give it?'],
      ['gemma-nihil','Read four questions that a Catholic bishop may have to consider, then a question he will not ordinarily be called upon to settle. For the distinction in the case of Gemma herself, follow note 16 under paragraph 13.']
    ],
    together:{
      theme:'What does a confessor hear?',
      passages:[
        ['gemma-illusion','A story about another woman’s wounds has reached Gemma. She is afraid she may be deceiving people. She asks her director to explain what deceit really is.'],
        ['ioannikios','Ioannikios tells his elder that some of the women who come to confession take up his time with stories of visions. He thinks they are showing off. He is glad when they go to other priests.']
      ],
      question:'How would you tell the difference between someone anxious to be thought holy and someone desperately afraid that you think her holy?',
      bridge:'The two accounts are independent. What one woman in Lucca could put in a letter might take someone at the lectern an hour to get out. There is still the matter of the people behind her.'
    },
    difficulty:['When the listener has power','The brothers can walk away from Antony. A woman who fears that a mistake might cost her eternal life is much more dependent on the person she consults. The tests of peace and distress in an ancient Life are no warrant for declaring a frightened person deceived. Nor can someone’s certainty that God has spoken give them authority over another person’s safety, body or conscience. It can be right to seek independent help, including medical care, while a judgement is still open. In [the Roman documents](#/read/gemma-decree) the refusal to settle one question about Gemma survives a decisive judgement on another.'],
    returnTo:['io-half','Read only the words of the voice this time. The listener is to serve his neighbours. When it comes to the work of listening to them, does the writer of the Life leave us free to wonder how well he did?'],
    longer:['holy-mountains','Meet the boy who tried to walk into a church on the common which vanished when he touched the lock. Follow him to two calls to the dying. In the second he has to listen to a young mother explain why she is standing in front of a mirror.']
  },
  communion:{
    title:'Dying, grieving and communion',
    question:'If I shall see her again, why is it unbearable to see her face for the last time?',
    art:'benDeath',
    intro:'Gregory of Nyssa goes to see his sister because their brother has died. She is dying too. Follow the bed she lies on all the way into the church. The second reading concerns a death after childbirth. You can [begin with the lamp](#/paths/communion/macrina).',
    steps:[
      ['teacher','Begin with the book in which Gregory can ask his sister questions. Let him take his time describing what happens to the senses at death. Listen to the question Macrina thinks she hears.'],
      ['io-mirror','An extraordinarily short account of a death, told by the priest who arrived in time to bring communion. How late in the story does he allow the woman any authority about what is happening to her own body?'],
      ['macrina','Now open Gregory’s Life of his sister. When she can no longer speak, how does he know what to do for her? Stay until you can hear the other women.'],
      ['vestiana','A brother would like to make one more gift. Two women have to help him decide whether he may. Look for the head covering and the shoes, then for something the deaconess has put by.'],
      ['life-of-macrina-9','Carry the bed out of the house. Follow it into the church. Who is the first person to say aloud what it will mean to close the grave? Read on until two bishops have put a daughter back beside her mother.'],
      ['ilya','At a cemetery many centuries later a friend notices the widower trying to smile. What has made it so easy for other people to tell Ilya their troubles? Does it work both ways?'],
      ['monica','Set that smile beside the dry eyes of Augustine at his mother’s funeral. Hear her wish about the place of burial and his delight at her change of mind. What has become of the wish to lie together by the time he comes to write the last paragraph?'],
      ['cabasilas','Imagine responding to Monica’s request. This fourteenth-century account of preparing the bread for the Byzantine Eucharist comes from another shore and time. What can the people who pray for their dead give thanks for already?'],
      ['mac-face','The woman who cried out at the burial wanted to be able to see a face. In his other book Gregory asks a very awkward question about recognition. Would a whole crowd have to rise for each of us?'],
      ['mac-seed','Macrina the Teacher is reading a letter of Paul. A seed has been put in the ground. Trace the course of this particular grain all the way up the stalk. What does the comparison let her say about the work of God?']
    ],
    together:{
      theme:'Getting dressed',
      passages:[
        ['io-mirror','A young mother adjusts her scarf at a looking glass. The priest who has come to her house thinks her perfectly well. She tells him how she would like to look when she receives Christ.'],
        ['vestiana','Gregory proposes fine linen. Vestiana wants to know what Macrina would have wanted. The last thing to cover the body is a dark robe which had belonged to her mother.']
      ],
      question:'How do you recognise the care a person is taking over her meeting with God?',
      bridge:'One woman can still say what she wants. In the other room a brother needs help even to frame the question. What might each man have done had he been left to judge by appearances?'
    },
    difficulty:['A stranger with the right name','It is possible to believe that God will make a world full of happy people and still fear that the person one loved has gone for ever. The woman in the church would be very poorly answered by the arrival of someone else, however radiant. Yet to be exactly as we were on the day we died could itself be a terrible prospect. Gregory’s comparison with the seed keeps hold of both ends of that difficulty. It cannot show us how to recognise one another. For now someone needs to recognise a man in the street. Read [what Ilya told Teffi](#/read/ilya-crossing), if you can follow the French. Since his wife’s death people have been crossing to the other side.'],
    returnTo:['teacher','Go back to the beginning, as far as Gregory’s journey. When Basil dies, whom does Gregory choose, out of all the people who miss him, to go and see? How much of who we are to one another would have to survive death for the three of them to be together again?'],
    longer:['life-of-macrina','Long before Gregory goes to see his dying sister, news has to be broken to their mother about another of her sons. Read from the beginning for the change in the work of the household and the complicated history of who is allowed to weep.']
  }
}
export default paths
