/** Original editorial prose based on the witnesses and locators in each life.
 * The retelling is used only when the edition itself opens elsewhere. */
export type Portrait = {
  opening:string
  legacy:string
  before:string
  bridge:string
  retelling?:string
}

export const portraits:Record<string,Portrait>={
  "antony":{
    opening:"Antony was a young Egyptian landowner when he heard Jesus’ invitation to the rich young man read aloud in church. He and his sister had just been orphaned. What would it mean to give away the land on which they both depended? The rest of his life would be spent discovering how much one person needs another.",
    legacy:"He learnt to pray near his village, lived for years in a deserted fort and eventually withdrew to a mountain. People followed. In the Life written by Athanasius, the man whom friends once had to carry home from the tombs becomes a peacemaker, a comfort to the bereaved and a teacher of monks. His solitude gave other people a claim on his time.",
    before:"Monks overseas have asked Athanasius, bishop of Alexandria, how Antony began. They want to try this life for themselves. The bishop takes them back to a time when there was no great community in the desert for a young man to join.",
    bridge:"The bishop’s readers might have expected a rule for a monastery. He has given them a village instead. Read the last sentence of the passage again, this time with Antony’s new family and the sister he has just left in mind."
  },
  "moses":{
    opening:"Moses had been enslaved in Egypt. Palladius remembers him as a robber who once swam the Nile to take revenge on a shepherd. He became a monk at Scetis, one of the settlements of scattered cells in the Egyptian desert. His strength went into carrying water for men who could no longer manage the journey.",
    legacy:"The sayings gathered under his name remember an elder reluctant to sit in judgement. Summoned to consider another monk’s fault, he arrived carrying a leaking basket of sand. His own sins were running out behind him, out of sight. A community that knew the story of his violence came to trust his judgement about mercy.",
    before:"At Scetis a monk might live alone and still answer to an elder. Moses has gone to Isidore in distress over the desires and memories that pursue him. The Orthodox Church in America tells the next episode for the day on which it commemorates him.",
    bridge:"The calendar account lets us see two acts of obedience. Moses willingly accepts the labour of a long walk. It will take another person to tell him when to stop. Keep the second command in view as we turn to an earlier account of the same night.",
    retelling:"At night Moses made a circuit of the monks’ cells. The older men had the furthest to go for water. He would take their vessels to the well and return them full. One night, as he knelt to draw, a blow struck him across the back. The Church’s account understands this as an attack by the demons. He lay there until daylight.\nHis brothers carried him home. A year passed before he could take up his old labours again. He told his elder that he meant to persevere. Isidore gave him his blessing and a different instruction. He was to receive Communion and go home to his cell in peace."
  },
  "therese":{
    opening:"In the Carmel at Lisieux, a young woman who had lost her mother in childhood found herself writing about love for readers who had known her as a little girl. Several of Thérèse Martin’s sisters had entered the same convent. Their requests for her memories helped give us the manuscripts later published as Story of a Soul.",
    legacy:"Thérèse called her way little. Its measure might be the speed at which she helped someone walk, or whether she could bear to sit beside a sister whose habits irritated her. In her last illness the consolation of believing in heaven almost deserted her. She could still choose whose company to seek.",
    before:"In an exhortation about confidence in God, Pope Francis turns to a winter evening Thérèse described to her prioress in Manuscript C. She had volunteered to help an older, infirm nun reach the refectory. The two had to negotiate every step.",
    bridge:"We have been inside Thérèse’s imagination. The other sister had an equally exact sense of how the journey ought to go. The longer manuscript preserves some of her instructions, and they make a difference to the meaning of charity.",
    retelling:"On a cold evening, supporting the sick sister as usual, Thérèse caught the sound of music from somewhere beyond them. In an instant she could see the company gathered round it. There was gold on the walls. The women, beautifully dressed, had delightful things to say to one another.\nShe lowered her eyes. The little light in the cloister scarcely showed the brickwork. The voice near her was complaining. Thérèse remembered an extraordinary happiness breaking in on her then. Given the choice, she would have kept those few minutes with her companion in preference to centuries of pleasure in the room she had imagined."
  },
  "juliana":{
    opening:"Orphaned as a child, Juliana grew up in other people’s houses. Marriage to George Osoryin put her in charge of a substantial household near Murom. In a season of scarcity the ability to decide who ate, and how much, was a formidable power.",
    legacy:"Her son remembered a woman ingenious at finding reasons to ask for more food so that she could give it away. The household also depended on people whose labour was owed to it. When Juliana could no longer feed them she gave them permission to leave. Her story makes freedom a question for the person who holds the keys to the storeroom.",
    before:"The Orthodox Church in America compresses a long family history into a reading for Juliana’s feast. One of its witnesses is her son. As the account passes from childhood to marriage and widowhood, attend to the changing reasons she has for remaining at home.",
    bridge:"There are two decisions about property here. During the marriage Juliana managed goods belonging to a household. As a widow she could give away her own share. The fuller accounts complicate even the question of how many people she had to feed.",
    retelling:"Juliana lost her parents early. Relatives took her in and laughed at her devotions. She learnt to make clothes for those who needed them and to tend sick people. When she married, her husband’s parents entrusted the household to her. During a famine she gave away even the food she needed herself. Disease followed hunger and she went on nursing.\nAfter two sons died she wanted to enter a monastery. Her husband asked her to stay for the other children. Their son records the severity of the nights of prayer and fasting that followed. Widowed, she gave her inheritance away. The Church remembers her gratitude amid poverty, recounts heavenly help and tells of healings associated with the discovery of her relics ten years after her death."
  },
  "martin":{
    opening:"Martin grew up in Italy, the son of a soldier. Military service took him to Gaul. While still preparing for baptism he divided his cloak with a man at Amiens. A dream in which Christ wore the discarded half became the best-known episode of his life.",
    legacy:"The soldier became a monk and later bishop of Tours. He continued to live among monks at Marmoutier. In the controversies of his episcopate he tried to keep the state from executing people whose teaching he opposed. The instinct to shield a vulnerable body had consequences in the presence of an emperor as well as at a city gate.",
    before:"Sulpitius Severus knew Martin as a bishop and wrote a Life to put an example of Christian conduct before his readers. In this early scene the bishop is still a young soldier. He has already given away almost everything he can spare.",
    bridge:"The story has two audiences. One sees a soldier in a ridiculous coat. The other hears Christ identify the person who clothed him. The distance between those two judgements is the space in which Sulpitius invites his reader to stand."
  },
  "olga":{
    opening:"Olga, whose Yup’ik name was Arrsamquq, made her home in Kwethluk on the Kuskokwim River. She and Nicolai Michael raised a family there. When Nicolai became an Orthodox priest, people knew her as Matushka Olga. Women also knew the way to her door when they needed a midwife or a listener.",
    legacy:"She made garments for other households and taught her children to keep quiet when they recognised something they had once worn. It takes only a word to turn someone else’s coat into a public record of need. In the memories of her neighbours, Olga’s care for the body extended to what a person could bear to have known.",
    before:"The Church’s Life uses the word matushka for a priest’s wife. In a small community the work that goes with that name can be hard to distinguish from the work of a mother or a neighbour. Here the account draws those strands together. It mentions survivors of abuse.",
    bridge:"The Church can name whole kinds of work that Olga did. A neighbour can remember the tea. A child can remember being told what to do on seeing a particular coat. We need those smaller witnesses to understand the limits Olga placed on giving.",
    retelling:"In the account of the parish at Kwethluk, the ordination of Olga’s husband brings the reader into their home. There are children to bring up and visitors to feed. Olga makes warm things for people who lack them and prepares the bread that will be offered in church.\nHer work as a midwife brings her close to women at moments of real danger. The Life remembers her listening to women who had suffered violence and abuse. It places such private encounters beside her presence at the services. Both belong to its account of a priest’s wife at prayer."
  },
  "elizabeth":{
    opening:"Elizabeth was sent from Hungary to the court of Thuringia as a child. She married Ludwig, had three children and was a widow by the age of twenty. The death of her husband put even her own place in the household in jeopardy.",
    legacy:"At Marburg she used the resources that remained to found a hospital and care for its patients. The Franciscan love of poverty had caught her imagination. Yet giving everything away at once could have deprived someone else of a meal. Her dealings with her director, Conrad, expose both the power and the dangers of letting another person judge the uses of love.",
    before:"In a general audience devoted to Elizabeth, Benedict XVI follows her through the loss of her husband. Then another voice enters. Conrad of Marburg, her confessor, has written to the pope about the woman he directed. We hear her answer through the man who corrected her.",
    bridge:"Conrad had a reason for wanting Elizabeth to retain an income. He also had an opinion about who ought to sit at her table. Listen for the moment when the woman under his direction claims an authority he cannot exercise for her.",
    retelling:"Ludwig died of fever on his way to the Crusade. In Benedict’s account a struggle over the government of Thuringia left Elizabeth searching for shelter. Eventually she recovered an income and made her home in Marburg.\nConrad remembered her laying her hands on an altar on Good Friday. She wished to surrender even her possessions. He argued that poor people needed what she had. Soon she was looking after sick people in a hospital of her own founding. When she gave some of the neediest a place at her table, Conrad objected. Elizabeth told him what she had received from these guests. God had given her grace and taught her humility in their company."
  },
  "bakhita":{
    opening:"Kidnapped as a child in Darfur, Bakhita was sold repeatedly. A household that brought her to Italy entrusted her with the care of a little girl. In Venice the two stayed with the Canossian sisters. When the time came to leave, Bakhita insisted on remaining.",
    legacy:"She was baptised Josephine and eventually made her profession among the sisters. In Schio she cooked, sewed and answered the convent door. Memories of captivity returned painfully as she lay dying. Her delight in belonging to God and the lasting injuries of enslavement both have a place in a truthful account of her freedom.",
    before:"This Vatican biography was prepared for the public celebration of Bakhita’s sanctity. It tells her story in the language of providence. Keep track of who has the power to move her from place to place, and listen for the first decision about a journey that is hers to make.",
    bridge:"The notice can move from captivity to baptism in a few lines. Bakhita’s own recollections take much longer. Begin again with the name her captors gave her and ask what a voice that has passed through several hands can still tell us.",
    retelling:"The child taken from her family in Sudan could no longer recall her given name. Her captors called her Bakhita. After years of sale and mistreatment she came into the household of an Italian consul and later into the care of the Michieli family. She went with their daughter to the sisters in Venice.\nWhen Mrs Michieli returned, Bakhita made it known that she wanted to stay. The account recalls how often she returned to the font where she had become a child of God. She joined the Canossians. For years in Schio people met her at the door or knew her through the ordinary work of the house. Near death she could feel the restraints of slavery again. The sisters were with her when she died."
  },
  "mariam":{
    opening:"In Puthenchira, Kerala, Mariam Thresia and three friends made a practice of visiting households in distress. Crossing a threshold could mean crossing an entrenched division of caste or religion. People who would never have sought out a convent could be reached in their own homes.",
    legacy:"At the same time Thresia pressed for a place to pray alone. The house she eventually received became the beginning of the Syro-Malabar Congregation of the Holy Family. Her letters and the testimony of other sisters let us hear how difficult it could be to decide where she belonged on any particular day, beside a sick person or at prayer.",
    before:"The account prepared for Thresia’s beatification looks back on a decade of discernment. Her bishop could send her to try an existing religious community. The women already making visits together had yet to find a name for the life they were leading.",
    bridge:"The foundation has an exact date in the Church’s records. The habit of visiting one another’s neighbours began much earlier. One sister’s memory of a visit that never happened helps us ask what the public story of a foundation leaves out.",
    retelling:"In 1903 Thresia asked the bishop of Trichur to let her build a house for solitary prayer. He suggested the Franciscan Clarists. Later she went to live with the Carmelites at Ollur. They would have welcomed her as a member, but she remained convinced that her calling lay elsewhere.\nPermission came in 1913. Three other women soon joined her. Their days included demanding penances and long prayer, and they continued to visit those who needed help across divisions of caste and religion. In May 1914 the bishop established the Congregation of the Holy Family. The house intended for solitude now had a community and a chaplain."
  },
  "porphyrios":{
    opening:"A Life of a saint sent a working boy from Evia to Mount Athos. He went secretly, while still a child, and learnt the ways of two elderly monks. Illness brought him back to the island. There he became the priest and confessor later known to thousands as Father Porphyrios.",
    legacy:"For thirty-three years his place of prayer was in and around an Athens hospital. Those who sought him out speak of an uncanny knowledge of their circumstances. Some of his most searching advice concerns an ability open to anyone at a bedside, the willingness to turn one’s attention from the fear of an illness to the person who is ill.",
    before:"Evangelos had taken the monastic name Niketas on Athos. The Church’s short Life gives him another name in the following paragraphs. They cover the years in which the young monk had to give up the place where he had expected to spend his life.",
    bridge:"An appointment can occupy one line in a biography and most of a lifetime in the memory of the person who took it. A more personal account of the move to Athens lets us put the question of choice back into the story.",
    retelling:"At nineteen the young monk fell seriously ill. He left Athos for Evia, where the monastery of Saint Charalambos became his home. The archbishop who ordained him in 1926 gave him his own name, Porphyrios. Within two years the new priest was hearing confessions.\nThe account pauses over a village parish, years of receiving people at Saint Charalambos and a further stay in a deserted monastery. Then, in 1940, came an appointment in Athens. The monk who had sought out two elders in a remote hermitage would serve as a priest at the Polyclinic in the centre of the city."
  },
  "teresa":{
    opening:"Teresa entered the Carmel of the Incarnation at Ávila when she was twenty. Illness interrupted her early years there. So did a long difficulty in reconciling friendships, the attractions of conversation and the hours she meant to spend alone with God.",
    legacy:"She founded smaller communities in which poverty, friendship and time for prayer would be shared commitments. Travelling across Castile to establish them meant dealing with money, officials and bad roads. Her books repay anyone who has tried to pray with a distracted mind. She can describe a great grace and remember, with embarrassing precision, the clock.",
    before:"Teresa’s confessors wanted an account of the favours she believed she had received from God. In this part of her autobiography she writes for someone close to giving up on prayer. She knows that temptation from the inside.",
    bridge:"Teresa has changed her audience several times within a few paragraphs. At one moment we are being given advice. At another we are overhearing a conversation already in progress. That change of address is itself an instance of the friendship she describes."
  },
  "palamas":{
    opening:"Gregory left the prospect of a career at the court in Constantinople for the monasteries of Athos. He learnt to gather his attention in prayer, served at table, sang in church and became a priest. As archbishop of Thessalonica he would have to explain to a city what monks did in silence.",
    legacy:"Could a creature really share in the life of God? Gregory defended the monks who spoke of an encounter with divine light. He distinguished God’s unknowable essence from the energies by which God gives himself. The distinction matters to anyone who wonders whether the God encountered in prayer is truly present.",
    before:"Glossia was a small settlement on Athos. Here the Church’s Life locates Gregory’s apprenticeship in hesychasm, the practice of stillness in prayer. Danger forces a move to Thessalonica. Lay the account of the young priest’s week beside the explanation of his theology that follows.",
    bridge:"Gregory’s hearers knew him by his voice. The monks whose prayer he defended knew the discipline of silence. A sermon on Christ’s Transfiguration brings those two audiences close together by asking what the disciples were able to see.",
    retelling:"At Glossia Gregory made the prayer of stillness his own. In 1326 the threat of attack sent him and his companions to Thessalonica. He was ordained there. For five days at a time he prayed in seclusion. At the weekend he came among the people to celebrate the services and to preach. Some listened in tears.\nHe also joined the discussions of young people studying theology in the city. After a journey to Constantinople he found a place near Bereia where he could live in solitude. Other monks gathered round him. For five years he guided them there."
  },
  "macrina":{
    opening:"Macrina was the eldest child of a remarkable Christian family in Asia Minor. After the death of the young man to whom she was pledged, she chose to remain unmarried. At the family estate in Pontus she persuaded her mother to share a common life with women who had served them.",
    legacy:"The work of feeding and teaching others continued through bereavement and famine. Her younger brother Gregory of Nyssa presents her as his teacher even at the end of her life. A conversation about resurrection has a different weight when the person conducting it is dying and the pupil is afraid to lose her.",
    before:"Gregory has travelled to see his sister after the death of their brother Basil. He finds her ill, lying close to the floor. In the Life he later wrote for another monk, he lets us into the room as the prayers of the community and his sister’s last prayer draw together.",
    bridge:"The brother who gives us the words of a long prayer finally has to read a gesture. A small difference between the Greek and the English matters here. It changes what Gregory understood his sister to be asking him to do."
  },
  "monica":{
    opening:"Monica raised her children in Thagaste in Roman Africa. Married to Patricius, a man whose temper her son remembered, she learnt to negotiate a difficult household. She was capable of a tenacity that Augustine found both sustaining and hard to escape.",
    legacy:"She followed him to Italy and lived to see him baptised in Milan. At Ostia, as the family prepared to sail home, they spoke together about eternal life. Within days she was dying. The woman who had spent years carrying a son in prayer asked her sons for one thing they could do for her in any country.",
    before:"Augustine is addressing God when he tells us about his mother. The Confessions were written years after her death, by a man who could now examine his conduct at her bedside and ask other people to take part in the prayer he began there.",
    bridge:"Two sons hear a request about a burial. By the end of the book, an unknown reader can grant it. Augustine has made his most private account of grief into an invitation to pray for two people the reader has never met."
  },
  "perpetua":{
    opening:"Perpetua was a young mother in Carthage, preparing for baptism when she was arrested. Her father could see the danger to his daughter and grandson. She could see no way to satisfy him without denying who she was.",
    legacy:"The Passion preserves a first-person prison narrative under her name. Here is a martyr who worries about feeding her baby, asks for a dream and argues with a relative. To read her is to hear how a confession of faith could divide people bound by real affection.",
    before:"An editor introduces the prisoners by name and condition. Then Perpetua takes up the account. Her father has come to persuade her to abandon a decision that could cost her life.",
    bridge:"The vessel is still there after the argument. Her father’s fear is still there too. As the account moves into prison, watch how often being able to call herself a Christian depends on the help of other people."
  },
  "felicity":{
    opening:"Felicity was enslaved and pregnant when she was imprisoned with Perpetua and their companions at Carthage. Roman law delayed the execution of a pregnant woman. Her approaching labour had become a matter of terrible consequence for the whole group.",
    legacy:"An unnamed editor preserves her reply to a prison attendant who heard her cry out. She expected Christ to share what she would suffer. Her daughter lived, entrusted to another woman. The story of martyrdom opens, almost out of sight, onto years of care for a child.",
    before:"The prisoners fear that Felicity will be separated from them at the arena. Here the editor of their Passion describes what they prayed for together and what happened when labour came.",
    bridge:"The editor has fitted a birth into the story of a death. Read the exchange with the attendant beside the sentence about the baby. Two very different kinds of dependence on another person come into view."
  },
  "blandina":{
    opening:"In 177 Christians in the Roman city of Lyon were arrested and tortured. Among them were an enslaved woman named Blandina and the woman who owned her. Their fellow Christians feared that Blandina would be the first to break.",
    legacy:"In the letter sent east after the persecution, the prisoners draw courage from her. Seeing her suspended in the arena, the writers remembered Christ on the cross. The woman they had measured by her physical frailty became the person through whom they recognised their Lord.",
    before:"Eusebius, writing a history of the Church generations later, preserves a letter from the Christians of Lyon and Vienne to churches in Asia. These two extracts record what the survivors thought they saw in the arena. The letter describes torture.",
    bridge:"The people writing the letter have admitted how badly they misjudged Blandina. Their testimony concerns a change in their own sight as much as the words of the woman they watched."
  },
  "syncletica":{
    opening:"A Greek Life tells of a woman of means in Alexandria who parted with her property and withdrew with her blind sister to a tomb outside the city. Women came to ask Syncletica how they too might learn to live for God.",
    legacy:"Her teaching is full of observations about work, clothing and the body. Severe in her own habits, she could be exquisitely attentive to differences of strength in others. Her warning about washing a garment is a small masterpiece of spiritual direction.",
    before:"The Life circulated under the name of Athanasius. Its author is unknown. Here the writer lets us listen as women who have come seeking instruction receive advice about the danger of instructing others.",
    bridge:"A teacher has given her listeners an image they can test against their own experience. Keep the two fabrics in mind when the biographer turns to the extraordinary things Syncletica herself endured."
  },
  "poemen":{
    opening:"Poemen, also called Pimen, went into the Egyptian desert with his brothers. We meet him most vividly in the questions monks brought him. What should one do, for instance, about a brother who falls asleep at the long night service?",
    legacy:"Poemen would have the man’s head on his own knees. That tenderness sits uneasily beside the story of his refusal to let his mother see him. The sayings preserve a teacher for whom silence could be vicious, conversation peaceful and a moment of anger more revealing than a week without food.",
    before:"The feast-day account gathers the sayings of a desert teacher into a sketch of his character. First we hear the answers Poemen gave to other people. Then a grievance against Poemen himself puts the teaching to work.",
    bridge:"The jealous elder has a door he can close. Elsewhere in these stories Poemen has the same power. The question of who gets to come in will take us back to his family.",
    retelling:"Poemen heard that a monk who had managed a week without food had lost his temper. What a pity, he thought, that the man could not go even a day without anger. He judged silence by a similar test. A man could keep his lips shut and spend the day accusing someone in his heart.\nAt Scetis an elder resented the attention Poemen attracted from his disciples. Poemen took his brothers and a gift of food to the elder’s cell. Refused admission, they waited outside until the man received them. The visit won the elder over."
  },
  "pachomius":{
    opening:"Pachomius first encountered Christians as a conscript under guard. Strangers brought the recruits food and explained that God required this of them. After his release he was baptised. He learnt to live as a solitary before gathering monks at Tabennisi in Upper Egypt.",
    legacy:"A whole network of houses grew from the experiment. Shared prayer meant organising work, food and care for the sick. How could a rule be fair to a strong man and a frail one at the same table? The answer could depend on what the cook had done that morning.",
    before:"The Church’s Life takes us into a monastery large enough for one person’s private decision to determine what many others can eat. Watch the change of scale from a sick man’s needs to the stores of the whole house.",
    bridge:"There are two shortages in this account. The first is made in the kitchen. The second brings Pachomius to prayer. His own introduction to Christian faith had come through people who knew how to remedy hunger.",
    retelling:"Pachomius made a point of seeing the sick. During an absence he discovered that the cook had decided the monks liked fasting enough to dispense with cooked meals. The man had spent his time weaving instead. Five hundred mats were destroyed by fire at the abbot’s order.\nWhen the community ran short of grain, Pachomius prayed through the night. The Life reports that in the morning a gift of bread came from the city. It remembers him too as a healer."
  },
  "dorotheos":{
    opening:"Near Gaza a keen student of books found himself responsible for sick monks. Dorotheos had to learn when to feed someone, when to speak and when to ask for help. His questions to the elders John and Barsanuphius preserve the uncertainties of the young man behind the celebrated teacher.",
    legacy:"Later, at the community he founded, he taught monks to distinguish seeing a wrong from claiming to know the whole person who committed it. He was prepared to supply examples of his own mistakes. That makes his talks unusually good company for anyone entrusted with another person’s care.",
    before:"In his sixth instruction Dorotheos is speaking to monks who live close enough to witness one another’s failures. He reaches back to a desert story about a spectator whose groan could easily be misunderstood.",
    bridge:"The teacher has made his listeners reconsider what they thought they heard. The next witness to consult is the younger Dorotheos, writing to his elders when his own duties left him uncertain of his motives."
  },
  "dositheos":{
    opening:"A picture of the Last Judgement in Gethsemane changed the course of a young pilgrim’s life. In the Life of Dositheos the woman who explains it is identified as the Mother of God. He made his way to the monastery of Seridos near Gaza.",
    legacy:"His schooling took place in the infirmary under Dorotheos. He could be conscientious, lose his temper with a patient and disappear in tears. The work of repentance included coming back into the room. When he was dying, his teachers would ask for his prayers.",
    before:"This calendar notice condenses an early monastic Life. It begins with the young man’s terror of judgement and ends with an exchange of messages between his bed and the cell of another monk.",
    bridge:"A short account makes obedience look like a steady ascent. The longer Life remembers colleagues who knew exactly where the young man was hiding after a bad day on the ward.",
    retelling:"The young pilgrim learnt from the woman beside the image that the way he lived mattered. Looking for a place to begin again, he was entrusted to Dorotheos. In the infirmary his teacher adjusted his food little by little. A sharp word to a sick man, he told him, reached Christ himself.\nWhen Dositheos could bear his illness no longer, he sent word to Barsanuphius. The elder asked him to wait. A second message brought a blessing to depart and a request that he remember the brothers before God."
  },
  "mary-of-egypt":{
    opening:"The Life of Mary of Egypt places a woman beyond the Jordan, far from the company in which she grew up in Alexandria. Her dates are uncertain. A pilgrimage to Jerusalem and a promise made before an image of the Mother of God stand at the turning point of her story.",
    legacy:"Years later the priest Zosimas comes looking for an example of holiness and finds a woman willing to tell him about desire. She still needs him to bring her Communion. Her story has become a reading for Lent, when a whole congregation can take the place of the old monk listening.",
    before:"The Life attributed to Sophronios gives Mary a long stretch of direct speech. Zosimas has heard about her past and the crossing of the river. Now he asks how it felt to be alone with her memories.",
    bridge:"Zosimas began with a practical question about provisions. The answer has brought back an entire city. Pay attention to the part played by memory both in temptation and in Mary’s return to prayer.",
    retelling:"Mary told him how long the bread she brought across the Jordan had lasted and how she found food afterwards. Asked about the struggle itself, she hesitated. Even telling it might bring back what she had fought for years.\nThe taste of food in Egypt came back to her. So did wine and the songs she had known. She remembered her promise and turned in prayer to the Mother of God. The place she had left behind could still be present to her with extraordinary force."
  },
  "theodora":{
    opening:"An Alexandrian woman enters a men’s monastery under the name Theodore. In the tradition that preserves her story, Theodora has left a marriage in grief over her own infidelity. Her fellow monks know little about the person who works beside them.",
    legacy:"The community expels her when a child is brought to the gate and she is accused of fathering him. She raises the boy. The story sets a real wrong beside a false accusation and asks where, amid other people’s confident judgements, a new relation of care can begin.",
    before:"A monastic disguise shapes everything the other characters can know. Read the Church’s account with particular attention to the superior. He hears the same allegation twice and reaches different conclusions.",
    bridge:"The child is the one person in this story who cannot say what happened. Yet his arrival seems to settle the case for the superior. The longer Greek account gives us another opportunity to listen to that man questioning a stranger.",
    retelling:"On a journey for the monastery, Theodore refused a young woman’s advances. She later named the monk as the father of her child. The superior at first accepted Theodore’s denial. When the infant was brought to him he changed his mind. He sent the monk away with the baby.\nTheodora found shelter outside the monastery and milk from local shepherds. She cared for the child through the years of exclusion. Only after her death did the community discover the truth about the monk they had condemned."
  },
  "benedict":{
    opening:"Gregory the Great remembers a young Italian who left his studies in Rome and sought obscurity at Subiaco. The solitary became responsible for communities of monks. At Monte Cassino the demands of other people would become part of the very life of prayer he had sought in seclusion.",
    legacy:"The Rule associated with Benedict asks the monastery’s steward to treat its utensils with the reverence due to vessels of the altar. In the stories told about the abbot, even a lost piece of iron and the fear of the man who lost it deserve his undivided attention.",
    before:"In the second book of his Dialogues, Pope Gregory tells a questioning companion about Benedict. Here he sets two miracles beside one another. Each begins with an ordinary difficulty encountered by the men working at Subiaco.",
    bridge:"The two incidents have changed the relation between water and human work. Gregory’s readers could hear an older biblical story in the second. It is worth asking why a miracle like that should happen to this particular workman."
  },
  "scholastica":{
    opening:"Scholastica comes into view near the end of Gregory the Great’s Life of her brother Benedict. Consecrated to God from childhood, she met him once a year outside his monastery. The account tells us very little about the days between those meetings.",
    legacy:"It gives us one evening almost hour by hour. Scholastica wanted more time to speak about the life to come. When Benedict refused to stay, her prayer was followed by a storm. Gregory uses the story to put the judgement of a woman almost absent from his book above that of its hero.",
    before:"The meal is over and the monks intend to return to Monte Cassino. Gregory’s companion in the Dialogues has been hearing how much Benedict could do through prayer. Now the storyteller wants to show him a limit.",
    bridge:"Both brother and sister are accustomed to praying. Only one gets what was asked. The narrator’s explanation is especially striking after the story he has just told about a grieving father."
  },
  "nonna":{
    opening:"Nonna was already a Christian when she married a landowner in Cappadocia. Her husband Gregory would become bishop of Nazianzus. Their son Gregory credits his mother with a decisive part in bringing his father to baptism.",
    legacy:"She raised three children and lived through the deaths of two of them. In the family’s funeral orations she emerges as a teacher, an exacting worshipper and a woman who sometimes needed help to eat. Her son learnt to take seriously what she said she had received in prayer.",
    before:"Gregory is praising his father before a grieving congregation. The thread of his argument leads unexpectedly to his mother’s sickroom, where the preacher himself was once an embarrassed visitor.",
    bridge:"The women caring for Nonna know something her son does not. Before deciding what sort of event he has recorded, consider what they feared might happen if he corrected his mother."
  },
  "gregory-nazianzus":{
    opening:"Gregory of Nazianzus was a Cappadocian who loved the company of books, the life of prayer and his friend Basil. He was often reluctant to accept the public offices that his father and his friend thought he should undertake.",
    legacy:"As a preacher in Constantinople he helped Christians find words for the divinity of the Holy Spirit. As a poet he examined the injuries of his own career. Reading the poems beside the sermons lets us hear what the effort to speak truthfully about God cost a man acutely sensitive to ridicule.",
    before:"Speaking after Basil’s death, Gregory goes back to their student days in Athens. He explains an initiation custom to his listeners before telling them why one newcomer escaped it.",
    bridge:"The friend who remembers protecting Basil also chose which parts of their friendship to tell in public. Behind the affection of the oration lies a history of competing loyalties and a painful episcopal appointment."
  },
  "basil":{
    opening:"When famine struck Caesarea, Basil persuaded people with stores of grain to open them. He knew the education of a privileged Cappadocian household and the discipline of a community of prayer. Both the power of speech and the work of his hands were needed to feed a city.",
    legacy:"As bishop he helped establish a place outside Caesarea where strangers and people with serious illnesses could find care. His teaching about possessions gives the hungry a disturbing kind of authority. They have a claim on goods the owner may have considered entirely his to give.",
    before:"Basil’s friend Gregory of Nazianzus is speaking in his praise after his death. A famine gives the orator an opportunity to measure Basil against the biblical figures who fed a multitude.",
    bridge:"We have seen where the grain came from. Watch now how close Basil comes to the people eating it. Gregory’s language of miracles has consequences for what the owner of a full storehouse might do tomorrow."
  },
  "gregory-nyssa":{
    opening:"Gregory taught rhetoric before becoming bishop of Nyssa. He belonged to a family of formidable teachers, among them his brother Basil and their elder sister Macrina. His writings return to the question of how a finite person can go on growing towards an infinite God.",
    legacy:"In his account of Macrina’s death the bishop takes the place of a pupil. His sister is ill, yet she can still alter the way he understands his own disappointments. His theology of resurrection has to answer to the grief of losing someone whose voice he longs to hear.",
    before:"Gregory has come to the family estate in Pontus after a long separation. He has just been talking with his sick sister. In his account of the visit an interval in the garden separates two quite different conversations.",
    bridge:"A messenger has given Gregory a reason to hope. Writing after Macrina’s death, he can give the same message another meaning. Keep both moments in mind as we follow the brother back into the house."
  },
  "caesarius":{
    opening:"Caesarius studied medicine at Alexandria. In Constantinople his skill opened the way to a career at court. His brother Gregory, who had spent his own student years in Athens, remembered a younger man who could walk away from dazzling offers to keep a promise to his family.",
    legacy:"He did return to public service. Gregory takes special pride in his brother’s profession of Christianity before the emperor Julian. A physician in the service of a ruler had to decide which parts of himself an employer could command.",
    before:"In a funeral speech Gregory recalls a coincidence that meant a great deal to his mother Nonna. Her two sons, educated in separate cities, might after all come home together.",
    bridge:"The speaker has a personal interest in making the attractions of the capital as splendid as possible. It increases the value of the gift he received when his brother left."
  },
  "gorgonia":{
    opening:"People sought Gorgonia out for advice. Her brother Gregory, himself a preacher in Cappadocia, remembers a house where people in need could count on hospitality and where a husband and wife learnt faith from each other.",
    legacy:"At her death the family gathered round to catch what she might say. Gregory’s account of the familiar psalm on her lips offers a glimpse of a life of prayer mostly lived beyond the sight of a congregation. What others remembered as her own last words had belonged to generations of worshippers.",
    before:"Gregory of Nazianzus has praised his sister’s judgement and her care for the poor. At the very end of his funeral speech he returns to a room in which several people were trying to hear her.",
    bridge:"Two witnesses bend towards Gorgonia. Her brother has to depend on what someone else heard. The limits of the orator’s knowledge will matter as we reconstruct the life he praises."
  },
  "athanasius":{
    opening:"Athanasius spent much of his episcopate away from Alexandria. Disputes over the teaching of the Council of Nicaea and successive interventions by emperors repeatedly drove him into exile. His letters and defences let us hear how a bishop fought for the trust of a divided city.",
    legacy:"He argued that the Word through whom human beings were made had himself become human to restore them. His Life of Antony carries that conviction into the desert, where the effects of Christ’s victory become visible in what one person can do for another.",
    before:"Athanasius writes in his own defence. Soldiers have come to arrest him during a night service. For readers who think a bishop should have stayed to face danger, he reconstructs the order in which people left the church.",
    bridge:"His opponents and his congregation could agree that the bishop survived. They could disagree about what his survival meant. Attend to the part given to the people singing the response.",
    retelling:"Athanasius says that when the soldiers encircled the church he sat down and called for a psalm. The people were to answer each verse with the refrain about God’s abiding mercy, then go home. When the soldiers entered, those around him pressed him to leave. He says he insisted on the congregation going first.\nClergy and monks finally got him through the crowd. To call the escape cowardice, he argues, would be to reproach him for a deliverance for which he owed God thanks."
  },
  "augustine":{
    opening:"A gifted teacher from Thagaste, Augustine went to Carthage, Rome and Milan in pursuit of a career in rhetoric. A father himself, he was still arguing with his mother Monica about the faith in which she wanted him to live. At Milan he received baptism from Ambrose.",
    legacy:"Back in Africa he became bishop of Hippo. In the Confessions he turned his skill with language upon a problem he knew intimately. How can someone honestly desire a change of life and spend years finding excellent reasons to postpone it?",
    before:"An older Christian has told Augustine the story of Victorinus, a distinguished teacher who publicly professed his faith. Augustine now has to explain to God why another man’s freedom made him so miserable.",
    bridge:"The man telling the story already knows what happened in the garden at Milan. His younger self knew only how good it felt to put off getting up. Stay for a moment in that interval."
  },
  "chrysostom":{
    opening:"John learnt to preach in Antioch after years of ascetic experiment in the hills nearby. His eloquence earned him the name Chrysostom, the golden-mouthed. As bishop of Constantinople he made powerful enemies and died in exile.",
    legacy:"He could bring a hungry person into the imagination of a worshipper admiring the vessels of the altar. He also used the same formidable gifts to preach viciously against Jews. Taking responsibility for what words do to one’s neighbours is part of reading this preacher closely.",
    before:"In a homily on Matthew, John speaks to people who want to honour Christ with costly gifts. He gives the congregation a little scene to act out in their heads. Someone is waiting to be fed.",
    bridge:"John has moved his hearers from a place of worship to a prison. Trace the movement back to the table. The force of his argument depends on how seriously he takes the presence of Christ in both places."
  },
  "olympias":{
    opening:"A wealthy young widow in Constantinople, Olympias resisted an imperial attempt to arrange a second marriage. Once she recovered control of her property she used it to sustain churches, visitors and a community of women. She was ordained a deaconess.",
    legacy:"Her friendship with John Chrysostom survived his removal as bishop and her own exile. Letters he wrote to her reveal how grief could overwhelm someone on whose practical judgement so many people depended. The woman receiving consolation was also capable of facing down a magistrate.",
    before:"John Chrysostom has been forced from Constantinople. Fire has damaged the church and suspicion falls on his supporters. The historian Sozomen recounts an interrogation in which the prefect and Olympias have quite different ideas of what is being tried.",
    bridge:"The official knows the history of the accused. Olympias knows the duties of a judge. Her readiness to correct him is easier to understand once we see how often other people had tried to decide what she could do with her life.",
    retelling:"Asked why she had set fire to the church, Olympias appealed to the money she had spent restoring churches. The prefect said he knew her history. In that case, she replied, he could take the accuser’s place and leave the judgement to someone else.\nUnable to establish the charge, he questioned the women about their refusal to worship with the new bishop. Olympias held her ground. Sozomen follows her as she left the city for Cyzicus."
  },
  "ephrem":{
    opening:"Ephrem grew up in Nisibis, on a frontier contested by Rome and Persia. When the city passed to Persian rule in 363 he went to Edessa. He served as a deacon and taught Christians in Syriac, often by giving them words to sing.",
    legacy:"His poems approach a mystery by placing two familiar things side by side. A woman has milk for a baby. The baby is the one who gives food to the world. Singing both lines requires the worshipper to take the child’s hunger as seriously as his divinity.",
    before:"The eighth hymn on the Nativity addresses Christ directly. Ephrem leads the singers through the bodily changes of pregnancy, birth and nursing. Listen to the verbs as mother and child take turns giving and receiving.",
    bridge:"A succession of reversals can sound like an exhibition of wit. Try lingering over the plainest explanation the poet gives for a feeding. What would be lost if the baby only seemed to need his mother?",
    retelling:"Mary receives the honours of motherhood. The child within her gives her the milk with which she will feed him. As she carries him, a look from him relieves her of the weight. She feeds him because he is hungry.\nThe poet keeps bringing the two sides together. The shepherd goes in and a lamb comes out. The voice that thunders is quiet. The one who clothes creation emerges from the womb with nothing on."
  },
  "nino":{
    opening:"Georgian Christians remember Nino as the woman who brought the Gospel to the royal household of Kartli. An early Greek account knows her as a captive. Later Georgian works give her a name and a much fuller history, with Mtskheta and Bodbe among the places marked by her life.",
    legacy:"In the early telling her first audience consists of people looking for help with a sick child. The person with least standing in the household is the one who can tell the king and queen whom to thank.",
    before:"Socrates Scholasticus includes this account in a history of the Church. Iberia here means a kingdom in the Caucasus. The historian names the man from whom the report came but leaves its central figure unnamed.",
    bridge:"The story has travelled from a household to a royal court and from there into a Greek history. Now we can ask what happens when we read it beside the memories of the community that calls the captive Nino."
  },
  "simeon-stylite":{
    opening:"Simeon once tended sheep in northern Syria. A reading of the Gospel drew him towards monastic life. In time he took up residence on a column, an experiment in solitude so conspicuous that a multitude gathered below.",
    legacy:"People came to seek healing, to ask for counsel and to settle disputes. The bishop Theodoret wrote about him while he was still alive. For those watching, the problem was how to tell whether a spectacular discipline had left Simeon capable of hearing an unwelcome word.",
    before:"The Church’s Life describes the crowds that prompted Simeon to seek a little distance above them. Other ascetics, troubled by the novelty of his undertaking, send messengers to test it.",
    bridge:"The messengers have judged a spiritual practice by a movement that hardly begins. A witness who knew Simeon can help us recover something of the young shepherd behind the astonishing public figure.",
    retelling:"As people seeking healing and blessing pressed in on him, Simeon went up onto a pillar. Even there he received visitors. His way of life troubled elders accustomed to other forms of solitude.\nThey sent men to order him down. If he refused, they were to make him descend. If he obeyed, they were to let him stay. Simeon began to come down as soon as he heard the command. That was enough. The messengers told him to remain where he was."
  },
  "patrick":{
    opening:"Patrick was taken from Roman Britain at about sixteen and enslaved in Ireland. He remembers learning to pray while tending sheep in the open. After his escape he found his way home, only to become convinced that he must return to the country of his captivity.",
    legacy:"As a missionary bishop he had to defend his conduct before other Christians. In his Confession the case for his vocation rests partly on words he heard in dreams. He describes prayer beginning inside him before he understood whose voice it was.",
    before:"Patrick is home with parents who want him to stay. He writes as an older man explaining why he went back. Three accounts of what he heard at night follow one another in rapid succession.",
    bridge:"The first voices can be placed on a map. The last is harder to locate even within Patrick’s own body. When he wakes he needs the language of Paul’s letters to explain the experience.",
    retelling:"His family welcomed him and begged him to go no more. In a night vision a man brought Patrick letters from Ireland. As Patrick began to read, he heard people near the western sea asking him to walk among them again. He woke before he could finish.\nOn another night he heard words whose source he could hardly place. Then he tells of seeing someone praying within him. Awake again, he remembered what Scripture says about the Spirit helping people who do not know how to pray."
  },
  "brigid":{
    opening:"Brigid is remembered as the founding abbess of Kildare. The accounts of her childhood and her dealings with kings, herdsmen and other religious women come to us through generations of storytelling. Even the details of a single gift can change from one telling to the next.",
    legacy:"In story after story she gives away what another person expects her to guard. Butter, cattle and the labour of people held in slavery come into question. The miracles of abundance keep returning the reader to a very practical dispute about who has enough.",
    before:"An Irish preacher takes us into a dairy. Brigid has gone against her father’s wishes to relieve her enslaved mother of work. Someone will have to account for the produce at the end of the day.",
    bridge:"Several narrators know a version of this miracle. They agree about the astonishing supply of food. The differences in what they remember about Brigid’s mother tell us what else was at stake."
  },
  "francis":{
    opening:"Francis, the son of a cloth merchant in Assisi, had gone to war and known captivity. Back in Umbria, he found that the hardest journey before him was the short distance to a neighbour with leprosy. Near death he would date the beginning of his conversion from that encounter.",
    legacy:"Other men joined him. The little brotherhood lived by work and begging, preached peace and grew large enough to give its founder considerable trouble. Francis went as far as the camp of the sultan. He left his brothers a more intimate measure of change. What has happened to the things we find unbearable?",
    before:"In 1226 Francis looks back for the sake of the brothers who will have to live together without him. Before he says anything about their common life, he remembers what the mere sight of another human being could do to him.",
    bridge:"Put the two accounts side by side. The later biographer can tell a striking story of a single meeting. In Francis’s own reckoning of time, how long might it take to become a brother?",
    retelling:"Francis recalls how his repentance began. In those days he could scarcely bear to look at people suffering from leprosy. He attributes to the Lord his finding himself in their company. There he began to show them mercy. When he came away, the very experience that had been so bitter had become sweet to him, bodily as well as inwardly. A little time passed before he left his former life."
  },
  "clare":{
    opening:"Clare left a noble household in Assisi and the marriage it envisaged for her. At San Damiano she became the mother of a community of women determined to share the poverty of Christ. She spent much of her life defending their freedom to live without property.",
    legacy:"Her letters to Agnes of Prague give some idea of what it was like to be under her care. She can turn in a few lines from the wonder of Mary carrying the Creator of the world to the danger of a particular woman eating too little. Both bodies matter to her theology.",
    before:"Agnes, herself responsible for a community, has asked for guidance about fasting. Clare is one of the people still able to tell her what Francis actually said. Listen for the point at which the abbess becomes a worried friend.",
    bridge:"Agnes could copy the dates into a calendar for everyone to use. The closing appeal is addressed to her alone. Think back to the space Clare has made within the human body for God.",
    retelling:"Mary carried within her the one whom the heavens cannot contain. Clare tells Agnes that a soul faithful in love can also make a dwelling for him. She then remembers the arrangements Francis made for the sisters’ food, the days of exception and the needs of the weak. For Agnes she has a particular request. She begs her to ease the severity of her fast and asks to be remembered in prayer."
  },
  "zelie":{
    opening:"Zélie Martin made Alençon lace. She set up in her parents’ house, organised the work of other women and saw pieces through the difficult last stages of manufacture. The correspondence she left lets us hear a businesswoman thinking aloud in the midst of family life.",
    legacy:"Four of her nine children died young. When Zélie herself became gravely ill, one reason she wanted more time was her daughter Léonie, whose troubles she had been slow to understand. There is a kind of hope peculiar to a parent who has discovered how much she has missed.",
    before:"Louis is away in Paris on business for the lace firm. In a letter the family archive can date only tentatively, Zélie gives him a glimpse of what goes on in Alençon while she waits for the post.",
    bridge:"The joke between two craftspeople depends on Zélie knowing what counts as rubbish to Louis. Her letters about Léonie will make it much harder to assume that love always knows what matters.",
    retelling:"Zélie has at last heard from Louis about his business with the lace houses. Now she has a project for his absence. She means to put his watchmaker’s bench in order. Even the tiniest pieces of spring might be precious to him, and she enjoys imagining his response. For all this talk of industry she admits how little work she could do while she was waiting for his news."
  },
  "louis":{
    opening:"Louis Martin, a watchmaker in Alençon, once kept a garden retreat where he could be alone. He married Zélie, worked with her in the lace trade and, when she died, moved to Lisieux with their five surviving daughters to be near her family.",
    legacy:"Three of his daughters entered Carmel while he was alive. In the years of his own illness the direction of care changed again. The letters of this household raise a delicate question for families in which everyone wants to give. Who will consent to be looked after?",
    before:"On 25 November 1877, three months into his widowhood, Louis is back in Alençon attending to the lace. He writes to all five girls together. In their new home there is something they would like him to bring them.",
    bridge:"The letter travels between the two towns where the family has lived. Its last appeal crosses a more difficult distance. Consider how naturally Louis still counts Zélie among those caring for the girls.",
    retelling:"Louis tells his daughters how busy he is, even on Sunday, getting the lace work along. He has their errand in mind too, the moss they have asked for. As his thoughts go back to the girls in Lisieux he has one more person to turn to on their behalf. He entrusts them to their mother, dead since August, and sends his love to all five."
  },
  "zita":{
    opening:"Zita came to Lucca at about twelve to work in the Fatinelli household. She spent her working life in domestic service. Her neighbours remembered a woman who somehow made room in a house belonging to others for the needs of people outside its doors.",
    legacy:"The stories gathered after her death keep returning to the question of what a servant may give away. Even the celebrated miracle of the cloak turns on a promise to bring it back. Zita’s generosity can be understood only if we take her obligations as seriously as she did.",
    before:"The anonymous writer in Lucca invokes Martin of Tours, the soldier who cut his cloak in two for a beggar. Listen for the complication that enters this Christmas story before Zita even leaves the house.",
    bridge:"The narrator invites us to rejoice at a marvel. Linger first in the interval when the man has vanished and Zita still owes her employer a cloak.",
    retelling:"Her employer lends Zita a warm cloak for the night service at Christmas and warns her to return it. At church a shivering man touches the fur. She lends him the cloak until she comes out. By then both man and garment have disappeared. Zita goes home to face the consequences. The biographer tells how the stranger brings the cloak back and how the household shares her delight."
  },
  "isidore":{
    opening:"Isidore worked for a yearly wage on land outside Madrid. He was a husband and father, remembered in the city for his visits to its churches and for sharing food. We know him chiefly through a collection of wonders passed down by his neighbours.",
    legacy:"One story gives the closest view of his work to a man bent on catching him neglecting it. By the end the employer can hardly account for what he has seen. Isidore’s own account of the help he receives is one any labourer might give in prayer.",
    before:"The author of the Madrid Life begins this prodigy with Adam and Eve and the work of cultivating the earth. The immediate question is a matter of wages. Is the owner getting the labour he pays for?",
    bridge:"The observer and the ploughman give different reports of the same field. Keep both in view, especially the offer Isidore makes before anyone has seen anything extraordinary.",
    retelling:"Accused of losing working hours to his rounds of prayer, Isidore offers to make good any loss to his master. The owner decides to watch him. To his astonishment he sees two additional teams of white oxen ploughing alongside Isidore’s team. As he approaches, they vanish. Isidore knows of no assistance beyond God’s. The owner takes his account of the day back to the neighbours."
  },
  "maria-cabeza":{
    opening:"María de la Cabeza is remembered in Madrid and Torrelaguna as the wife of Isidore the Farmer. In the early account of their household she appears without a name. She is the person who knows whether there is enough food left for one more meal.",
    legacy:"Later tradition follows María on her own journeys to tend a lamp at a shrine. It takes some care to see her in the earlier stories told in honour of her husband. In one of them the first witness to a miracle is the woman who has just emptied the pot.",
    before:"A writer celebrating Isidore’s charity recalls the biblical advice of Tobias to his son about giving. At the end of a meal the story passes into the keeping of someone else. Follow the movements of Isidore’s wife.",
    bridge:"How much of this event could Isidore have described from his own experience? The distinction between an empty vessel and a full one depends on the testimony of the person who served the meal.",
    retelling:"Isidore has shared out the food when another hungry person arrives. He asks his wife to see what she can give. She has already used up the last of it. To show him, she goes to the pot. According to the Life she finds it full of food. For a moment she cannot speak. Then the unexpected guest too can eat."
  },
  "maria-paris":{
    opening:"Maria Skobtsova was a Russian poet, a mother of three and a refugee in Paris. After the death of her youngest child, Nastia, she began to imagine a motherhood open to strangers. As an Orthodox nun she made a house in the rue de Lourmel a place to eat and live.",
    legacy:"During the Occupation the house helped shelter Jews. Maria was arrested and died at Ravensbrück. Her writings ask a searching question of people drawn to works of mercy. Can we love someone who puts our cherished idea of ourselves as charitable people in danger?",
    before:"Jim Forest has been following the growth of Maria’s household. In this account of an ordinary day in Paris in 1937 he moves from the scale of the catering to the experience of one person coming in at the door.",
    bridge:"Remember the visitor’s first impression of the woman in the armchair. The effort of making herself available began long before that knock, among people with things to sell and things to throw away.",
    retelling:"By 1937 the house is serving some 120 dinners. There is bread to obtain from a baker and a daily expedition to the market at Les Halles for whatever the traders can spare. A visitor finds Maria exhausted in the little room beneath the stairs. She reckons she has already received about forty people that day and has reached her limit. There is still a welcome for this one."
  },
  "dimitri":{
    opening:"Dimitri Klepinin grew up in the Russian Empire and became an Orthodox priest in exile. With his wife Tamara and their young family he shared the life of Mother Maria’s community in Paris. During the Occupation he issued baptismal certificates to help protect Jews from persecution.",
    legacy:"Arrest took him from the parish to Compiègne and eventually to his death at Dora. In captivity he and his companions managed to furnish a church. Letters sent home let us see how far the responsibilities of a parish priest could follow him beyond the parish.",
    before:"Jim Forest brings together letters from two prisoners transferred to Compiègne in 1943. Yura is Mother Maria’s son. Father Dimitri, writing to Tamara, has news of an unexpected building project inside the camp.",
    bridge:"A table and a bench have been put to unfamiliar uses. So have the names that a priest writes down. Consider whom he has been willing to count among his people.",
    retelling:"During the April transfer Yura climbs through a window. In letters home he describes life with the other prisoners. Father Dimitri has his own report for Tamara. With the beds as supports, the men have made an icon screen out of the furniture at hand, arranging tables and benches to set apart a place of worship. The priest thinks very highly of the church they have made."
  },
  "yuri":{
    opening:"Yuri Skobtsov, called Yura at home, was a student and Orthodox subdeacon in Paris. His mother Maria’s house fed people who could come to the canteen. When one elderly woman could no longer manage the journey, Yuri carried the food to her.",
    legacy:"Under the Occupation the work of the house included helping Jews in danger. Yuri was arrested and eventually deported with Father Dimitri to Germany. His letters home give a young man’s account of what it cost, and what it meant, to share the fate of people he loved.",
    before:"Among the things returned from Compiègne to the rue de Lourmel was a letter written before deportation. Jim Forest places it near the end of his narrative. Dima, whose blessing Yuri carries, is the priest who will go with him.",
    bridge:"The confident assurances are for people who have good reason to be frightened. Listen too for the unexpected request at the end. Yuri still has unfinished business with people outside the camp.",
    retelling:"Opening a suitcase sent back from the camp, the household discovers Yuri’s farewell. He passes on Father Dimitri’s blessing and names the companions going to Germany with him. Sharing his mother’s fate gives him a measure of pride. He hopes to bear it well and trusts that they will be reunited. He says his fear has gone and asks the forgiveness of anyone he has wronged."
  },
  "ilya":{
    opening:"Ilya Fondaminsky was a Russian revolutionary and an editor of a major literary review in exile in Paris. A Jewish émigré with friends across bitter political divisions, he went to church for years before receiving baptism in an internment camp.",
    legacy:"Friends remembered his extraordinary gift for finding out what an opponent most wanted to protect. One friend also saw the strain involved in sparing others pain. His account opens a question often left out of praise for kindness. Can we let a friend be the one who consoles us?",
    before:"In this church Life a colleague, Georgy Fedotov, remembers the man he knew in Paris. It is an assessment made after the war, with one visit to the grave of Ilya’s wife Amalia still sharply in mind.",
    bridge:"At the cemetery the man with the greatest reason to grieve is looking after his visitor. Read Fedotov’s hesitation as carefully as his admiration.",
    retelling:"Fedotov takes us from what he had heard about Fondaminsky in Russia to the experience of knowing him. He remembers a remarkable care for other people’s feelings. After Amalia died there were people who found it difficult to approach her husband in his grief. At her grave Fedotov saw Ilya make a great effort to smile for him. Even here he was trying to put his friend at ease."
  },
  "alexis-ugine":{
    opening:"Alexis served a poor country parish in Russia for more than twenty years, visited an orphanage and helped open schools. Arrest, exile and widowhood lay between that ministry and his last parish among Russian families in the steel town of Ugine in Savoy.",
    legacy:"His parishioners disagreed about him. The services took too long, the priest had troubles of his own, and some of his most faithful hearers were children. Near death he spoke of a hidden Church whose members might escape the notice even of the people worshipping beside them.",
    before:"Jim Forest introduces Alexis to readers meeting several Orthodox saints of the Russian emigration together. We join the priest in widowhood, as an invitation to France opens the possibility of serving a parish again.",
    bridge:"The children whom adults might barely have counted in an assessment of this parish loom very large in the priest’s last conversation. Keep their place in mind when you meet another assessment of his ministry.",
    retelling:"Alexis accepts the invitation to France and comes to Ugine. His long services try the patience of some worshippers. Afterwards he stays to commemorate the dead and attend to people who need him. A visitor near the end of his life remembers him speaking of the children as the heart of his parish. He speaks of a Church hidden within the visible one, known by the lives of those who do God’s will."
  },
  "silouan":{
    opening:"Simeon Antonov came from a peasant family in Tambov. After military service he entered the Russian monastery of St Panteleimon on Mount Athos in 1892. There, as the monk Silouan, he worked in the mill and on the farm and took responsibility for other men’s work.",
    legacy:"He spoke of a moment when he had despaired of mercy and of the gentleness with which Christ looked at him. He proposed a remarkably public test of the truth of such a private experience. What becomes of the person whom the one praying regards as an enemy?",
    before:"Silouan had asked to give up the stewardship to give his attention to prayer. Alexandros Christodoulou follows him back to the workshops after a spell away from them. Listen for the change in his experience of solitude.",
    bridge:"The list of people grows longer as the paragraph proceeds. Think about the distance from a man whose work the steward can see to a person he might have good reason to fear.",
    retelling:"Called back to be steward, Silouan finds himself praying more intensely than in retreat. In the morning he goes from workshop to workshop giving out the work. Once alone he weeps in prayer for the men and for the families they support. His prayer extends to the dead and to the human family. For Silouan the love of enemies is a way of recognising the work of the Holy Spirit."
  },
  "sophrony":{
    opening:"Sophrony came to Paris from Moscow as a painter. The desire to meet the Creator came to occupy the hours he had given to painting. On Mount Athos he became a monk, knew Silouan and spent years in solitude and in the priestly service of other monks.",
    legacy:"Back in France he brought Silouan’s writings to print. Later he founded a monastery in Essex. His own letters show how an artist’s attention to his materials survived the change of vocation. A prayer learnt so well that he could say it without listening was a problem to be solved.",
    before:"In France in September 1958, Sophrony writes to his sister Maria about what it means to have become an author. A memory of watching a poet at work leads him to explain the prayers he is sending her.",
    bridge:"Maria has been offered a way of getting to know her brother across a long separation. Notice how much of this most personal enclosure she might recognise from a service in church.",
    retelling:"Sophrony once wondered how a poet could compose at a typewriter. Now his own hand cannot keep pace with his thoughts. The familiar words of prayer can come so readily that he hardly hears them. He has tried writing prayers that answer to his present need and encloses some for Maria. Much of their substance, he acknowledges, comes from Scripture and the services of the Church."
  },
  "sales":{
    opening:"Francis de Sales, a Savoyard whose father had other plans for him, became a priest in 1593 and Bishop of Geneva in 1602. Living in Annecy, outside his episcopal city, he wrote for people whose work and families made a monastic rule quite impracticable.",
    legacy:"With Jane Frances de Chantal he founded the Visitation. His Introduction to the Devout Life takes spiritual direction into the privacy of an ordinary day. The flash of anger we feel at having lost our temper can teach us a good deal about the virtue we thought we wanted.",
    before:"Francis addresses his reader as Philothea, a lover of God. Here he offers her a demonstration. If the bishop were to make a spectacle of his own vanity, what ought he to say to himself afterwards?",
    bridge:"Both speeches acknowledge the same fault and both want it corrected. Compare the picture of God that the heart is left with after each hearing.",
    retelling:"Francis observes how readily one fault breeds another when we become angry at ourselves for having fallen. He imagines himself guilty of vanity. He could abuse his heart for breaking its promises again. Or he could speak to it as to someone in his care, acknowledge what happened, turn back to God and consider how to avoid the next occasion. He recommends the steadier correction."
  },
  "jane":{
    opening:"Jane Frances de Chantal learnt to run a large estate at Bourbilly and to feed people during a famine. A widow with children, she met Francis de Sales and went on to found the Visitation with him in Annecy.",
    legacy:"Their first plans made room for women who could not bear a demanding physical rule. Her letters make room for a different frailty. In the same breath a woman of profound trust in Providence can admit that she is nearly in despair about one of her children.",
    before:"Jane’s daughter Marie Aimée has died at the Visitation monastery, soon after the death of her infant. On 6 November 1617 Jane writes from her sickbed to a nephew who may be able to help her reach another member of the family.",
    bridge:"The little notes supplied by the editor recover the names behind the family terms. Read the change of tone between the two children in light of what this mother can still do for one of them.",
    retelling:"Jane fears news of the death may have gone astray. She misses her daughter terribly and takes comfort in the way she died. Anxiety about a living child now all but overwhelms her. Too ill with fever to travel, she tries to arrange a visit through her family. She asks her nephew for help and for the prayers of others. Tears make it hard to keep writing."
  },
  "symeon":{
    opening:"Sent to Constantinople to find a place at court, Symeon came under the guidance of an older monk. Years separated an early experience of divine light from his own entry into monastic life. As an abbot and a poet he insisted that Christians could know the presence of God for themselves.",
    legacy:"That insistence troubled some of his hearers. To see what he means by experience, follow him away from the altar after Communion. The dignity of a body joined to Christ has become so real to him that he wonders where he can put his hands.",
    before:"In his second hymn Symeon speaks directly to Christ after receiving the Eucharist. The extract begins in the middle of his thanksgiving. The startling language about blood is his attempt to say what has just happened at the chalice.",
    bridge:"The poem has brought an immense claim about union with God down to the height of a chair. The story of Symeon’s first experience of light will take us into another ordinary room.",
    retelling:"Symeon imagines his own blood mingled with Christ’s and understands himself to share in the divine life. Even a single member of his body seems to him radiant with holiness. He looks back in wonder at the person he used to be. Then come the practical difficulties of moving about in such a body. Where can he sit down? What can he touch?"
  },
  "cabasilas":{
    opening:"Nicholas Cabasilas grew up in fourteenth-century Thessalonica and entered the world of Byzantine public affairs. He knew Constantinople as a man involved in political life. He is remembered above all for helping Christians understand what they take part in at the altar.",
    legacy:"His Commentary on the Divine Liturgy attends even to movements much of the congregation cannot see. A priest cuts pieces from loaves and remembers people by name. In these small portions of bread Nicholas sees a family already coming into possession of its inheritance.",
    before:"Nicholas has described the preparation of the bread before the Eucharistic prayer. In section ten he pauses over the commemorations. Why should a priest bring together in one offering people in such different conditions?",
    bridge:"Hold the image of the family together for a little longer. What belongs already to one of its members can become a reason for hope when another member has died.",
    retelling:"Nicholas distinguishes two movements in the offering. The Church gives thanks for God’s gifts and asks that people may receive them. In remembering the Mother of God and the saints she has before her people in whom the promise has been fulfilled. For others, among both the living and the dead, she still asks forgiveness and a share in the kingdom."
  },
  "isaac":{
    opening:"Isaac was a prosperous merchant of Toropets who gave his wealth away and became a recluse at the Caves Monastery in Kyiv. According to the chronicle he spent years in a dark cell, receiving his food through a small opening in the wall.",
    legacy:"A terrifying encounter left him dependent on his brothers even to turn over in bed. The chronicle follows him back to work in the kitchen. His history has much to say to anyone who fears that a grave error of spiritual judgement must be the last word about a life.",
    before:"Under the year 1074 the chronicler recalls an earlier disaster. Isaac has bowed before what he took for an appearance of Christ. The narrator calls the visitors demons and describes their assault on him. At dawn Anthony brings his food.",
    bridge:"We have heard the brothers’ account of a time when Isaac could say little for himself. As the chronicle celebrates their persistence, pay attention to the power they have acquired over him.",
    retelling:"Receiving no answer, the monks break into the cell. Anthony takes care of Isaac until he has to flee Kyiv. Theodosius takes the sick man into his own quarters. For a long time Isaac cannot even change position without help. The brothers wash him and take him to church. Gradually he begins to eat for himself again. He decides to face the struggle among the brothers. After the morning office he goes to the kitchen to see to the fire, the water and the wood before the other cooks arrive."
  },
  "theodosius":{
    opening:"Theodosius left home against his mother’s wishes to become a monk in Kyiv. As abbot of the Caves Monastery he cared for sick brothers in his own quarters and had the ear of a prince. Even a judge might reconsider a decision at his request.",
    legacy:"He wanted the community to trust God for tomorrow’s food and to have something to give the poor today. His Life preserves the uneasiness of living under such a rule, as well as a delicious account of the day a driver mistook him for a man of no consequence.",
    before:"The Orthodox Church in America’s account has brought the abbot into the company of Prince Izyaslav. On the way home his clothes give the driver quite a different idea of the standing of his passenger.",
    bridge:"The exchange of places lasts only until the men are recognised. Consider what the driver might expect to happen next, especially once we learn how much influence the abbot has outside the monastery.",
    retelling:"The driver protests that monks have an easy life and proposes that his passenger take a turn with the horses. Theodosius obliges. As people begin to bow to the man holding the reins, the driver grows frightened. At the monastery Theodosius sees that he gets a meal. The Life goes on to describe the abbot’s care for the poor and his interventions with judges."
  },
  "seraphim":{
    opening:"Prokhor came to Sarov from Kursk in 1778 and learnt to bake the bread for the Liturgy. Years of community life and service at the altar preceded the solitude in the forest for which the monk Seraphim became famous. An assault there left him walking bent over.",
    legacy:"In old age he received a great stream of visitors and took particular care of the women at Diveyevo. He spoke about the action of the Holy Spirit in terms a visitor could put to the test. Others remembered the joy of Easter in his greeting at any season of the year.",
    before:"The Church Life brings us to the end of fifteen years in the wilderness. A change of superior and the difficulty of the walk to Sunday worship force a decision. A second decision about solitude will come years later.",
    bridge:"A child has had the last word about the old man. The distance between their ages seems to disappear. Go back now to the long apprenticeship that made such a meeting possible.",
    retelling:"Asked to come in for Sunday services or return to the monastery, Seraphim moves back in 1810. He remains secluded there. The Life tells of a vision in 1825 in which the Mother of God calls him to give himself to others. Now pilgrims can come to him. He welcomes them with Easter joy. A girl tells her companions that under his elderly appearance he is a child like them."
  },
  "alexandra":{
    opening:"Agatha Melgunova was a widowed landowner with a small daughter when she went to a women’s monastery in Kyiv. As Mother Alexandra she became the founder of a community at Diveyevo, near the church she built in honour of the Kazan icon of the Mother of God.",
    legacy:"The monastery remembers her both for parting with estates and for washing other women’s children while their mothers worked. The two stories belong together. What does it mean to give up property in a society where other people’s freedom depends on its owner?",
    before:"The community at Diveyevo tells this part of its founder’s story with the blessing of the elders of Sarov still in view. Watch how the scale of the work changes between the disposal of an estate and the return of a mother from the fields.",
    bridge:"Alexandra could avoid the thanks of the adults more easily than she could prevent the children recognising her. Another group appears much more briefly in the account of the property changing hands.",
    retelling:"With the elders’ blessing Alexandra sets about parting with her property. The account recalls serfs obtaining their freedom for a small payment. At harvest time she slips into homes while the women are away working, sees to the cooking and washes and changes the children. She would prefer to go unrecognised. The children, however, can point her out to the grateful mothers."
  },
  "martha":{
    opening:"Maria came to the community at Diveyevo with close family ties to the people around her. She helped prepare the site and timber for a mill. She was only nineteen when she died in 1829. The name Martha by which the Church remembers her was a surprise even to her sister.",
    legacy:"The account of her burial turns on the hands of two women who have come to ask for a coffin. Through them we glimpse how an early monastic community understood kinship, and how much the living could still hope to receive from the dead.",
    before:"The Church Life has been calling the young woman Maria. After her death on 21 August her sister Praskovya goes with Aquilina to Seraphim of Sarov. He has news of a monastic profession they know little about.",
    bridge:"Seraphim has given Praskovya a sister and spoken of what the sister she has lost can still do for the family. Keep the two relationships distinct as we return to their beginnings.",
    retelling:"The community mourns Maria. Seraphim wants a coffin hollowed from oak for her. He comforts Praskovya, joins her hand to Aquilina’s and declares the two sisters with himself as their spiritual father. He tells them that he gave Maria the name Martha in the great monastic profession. He assures Praskovya that Martha is with God and that her whole family will be saved through her."
  },
  "elena":{
    opening:"Elena Manturova came from a landowning family near Sarov. After years of seeking a way to keep her vow to remain unmarried, she entered the community at Diveyevo. Among women few of whom could read, her literacy became a form of service.",
    legacy:"As sacristan she could spend six hours reading the Psalter aloud. There was another service she wanted to keep well out of hearing. If the bread given her went missing, she would sooner be thought greedy than have the sisters know who had eaten it.",
    before:"In the monastery’s account of Elena two of the sisters’ daily tasks meet. One woman bakes for the house. The other can keep the psalmody going almost single-handed. The baker has a reasonable complaint.",
    bridge:"One sister’s gift has made unrecorded demands on another’s work. Try listening to the exchange from the baker’s side before following Elena into the church where her own work was so much in demand.",
    retelling:"Elena finds ways to pass gifts on without taking credit for them. The baker keeps filling a bag on her porch, only to find the bread gone. Elena begs indulgence for her appetite. Given charge of the newly consecrated churches, she reads the psalms for hours because so few others can take a turn. Sometimes she stays the night, sleeping on the bricks."
  },
  "catherine":{
    opening:"Catherine grew up in a large household in Siena. As one of the Mantellate, laywomen attached to the Dominicans, she made a life of prayer and service in the city. Her correspondents ranged from tradespeople’s families to a pope whom she urged to return from Avignon to Rome.",
    legacy:"She could bring the mystery of God taking flesh into a discussion of what a tired woman could manage in hot weather. Her counsel about fasting is all the more poignant beside letters in which she asks for help with her own difficulty in eating.",
    before:"Agnese lives in Florence with her husband Francesco, a tailor. Catherine is trying to help her find time for prayer among the claims of a household. She begins a long way back, with what God desired in creating human beings.",
    bridge:"The same woman who has described the reach of divine love has made allowances for weather, strength and work. A second letter will let us hear what happens when Catherine herself is the object of someone’s concern."
  },
  "john-cross":{
    opening:"Juan learnt early what it cost a family to live by the work of one pair of hands. His widowed mother wove for a living. He worked in a hospital at Medina del Campo before studying at Salamanca and helping Teresa of Ávila reform Carmelite life.",
    legacy:"Imprisoned by other friars in Toledo, he became one of the great poets of longing for God. His teaching on detachment can sound forbidding in isolation. Set it beside the decisions he had to make about money when a brother in his care fell ill.",
    before:"David Lewis has been describing the economy of a Carmelite house dependent on gifts. John is reluctant to send the brothers out for more. A medical proposal with little prospect of success brings his thinking about poverty into focus.",
    bridge:"The value of the proposed treatment is uncertain. John has been quite definite about the value of the patient. Behind that decision lies a family history of precarious work and illness."
  },
  "dijon":{
    opening:"Elizabeth Catez won a first prize for piano at the Dijon Conservatoire. At twenty-one she entered the Carmel of the same city. Her sister Marguerite married and had children. The two women kept up a conversation about the life with God possible in each of their homes.",
    legacy:"Elizabeth wrote of Father, Son and Holy Spirit dwelling in a human being. For a way into this teaching she turned to what her sister knew better than she did, the way a mother looks at her children. Her letters make the traffic of spiritual understanding between convent and family run both ways.",
    before:"In August 1905 Elizabeth is on duty at the revolving hatch through which the enclosed sisters exchange things with the world outside. She has been reading Paul. The convent’s memoir gives us part of the letter she now writes to Guite, her sister Marguerite.",
    bridge:"Keep track of the places in this little family scene. The woman invited to think about her own children is asked to become a child herself. Much of Elizabeth’s reading of Paul turns on that exchange."
  },
  "stein":{
    opening:"Edith Stein, born into a Jewish family in Breslau, studied how we come to know the experience of another person. A philosopher, translator and teacher, she became a Catholic and entered Carmel in Cologne as Teresa Benedicta of the Cross.",
    legacy:"In April 1933 she wrote to Pius XI about the persecution of Jews in Germany. Later taken from the Carmel of Echt and murdered at Auschwitz, she left an exacting account of the responsibility of those who hear about suffering while it is still possible to speak.",
    before:"Stein is still teaching in Münster. With public reporting restricted she brings the Pope accounts reaching her through personal contacts. Watch the terms in which she establishes her right to speak both as a Jew and as a Catholic.",
    bridge:"The signature locates the writer among those whose livelihoods are in danger. Her earlier philosophical work offers a way of thinking about the distance information has to travel before another person’s distress makes a claim on us.",
    retelling:"Stein introduces herself to Pius XI as a daughter of the Jewish people and a Catholic. She describes the effects of the boycott in Germany, the despair reaching her notice and the difficulty of getting news out. She holds those who allow hatred to spread responsible too. She appeals for the Church to speak openly against the abuse of Christ’s name and warns of the danger to Catholics themselves."
  },
  "castello":{
    opening:"Margaret grew up blind and with other disabilities at Metola. The early Lives tell of an isolated childhood and of begging in Città di Castello. Received into a household there, she worshipped with the Dominicans and wore the habit of a lay penitent.",
    legacy:"Her biographer marvels that a woman unable to read a book could know the Psalter by heart. He also lets us watch her teach. Listening to schoolchildren repeat their lessons, Margaret knows just when to stop them and put something right.",
    before:"The Vatican account draws together episodes told at greater length in medieval Lives. We meet Margaret on the streets of Città di Castello and follow her through several attempts to find a place to live.",
    bridge:"A room set apart sounds like a simple kindness. Its meaning changes once you know about the space set aside for Margaret as a child and who controlled the door.",
    retelling:"Margaret, reduced to begging, finds a place with a community of nuns but cannot stay there. Grigia and Venturino receive her and provide a room upstairs where she can sleep and pray. She shares in the religious life of the Dominicans. The household also comes to depend on her learning. When the children return from school she listens to their lessons and corrects mistakes."
  },
  "frances":{
    opening:"Frances had hoped to enter a convent. Married very young into a wealthy family in Trastevere, she found in her sister-in-law Vannozza a companion in prayer and in the care of sick Romans. She lost two of her own children in an epidemic.",
    legacy:"She founded a community of Benedictine oblates at Tor de’ Specchi and eventually joined them as a widow. Stories of her prayer preserve the sound of people calling her away from it. One of the most loved of them makes a husband’s repeated interruptions part of a miracle.",
    before:"Georgiana Fullerton is telling a nineteenth-century readership about obedience in a Roman household centuries earlier. Vannozza is present as Frances tries to pray the office in honour of Mary. An antiphon is the short text that frames a psalm.",
    bridge:"Look again at the line Frances and Vannozza can see on the page. Other stories kept by her community allow us to hear how much effort it could cost Frances to put the book down."
  },
  "philothei":{
    opening:"Revoula Benizelos belonged to a prominent family in Ottoman Athens. Widowed after a harsh marriage, she became the nun Philothei and founded a community whose hospitality extended to the sick and to people in danger of enslavement. She died after a violent attack.",
    legacy:"The sisters left an unusually concrete account of the price of sanctuary. Facing a raid and crushing debts, they appealed to Venice for help. The inventory includes the vessels used at the altar. In this history the fate of a stranger and the means of celebrating worship are bound together.",
    before:"Youli Evangelou reads a petition dated 22 February 1583 alongside other records of the monastery. The account is addressed to people with the means to help. Notice exactly whom the sisters say the searchers found.",
    bridge:"A petition for money, an official investigation and a Life for worshippers each preserve different people in the house. It matters which witness we are following when we try to name those who took refuge there.",
    retelling:"The sisters tell the Venetian authorities of a search that uncovered a man they were trying to free and three Turkish women who had become nuns. Money had already been borrowed to meet the danger. Another eighty thousand aspers were needed. Philothei pledged church vessels and property to raise the loan and sent a representative to Venice to seek assistance."
  },
  "xenia":{
    opening:"After the sudden death of her husband Andrew, Xenia took to wearing his clothes and answering to his name. The people of St Petersburg came to know the young widow as a fool for Christ, a beggar whose strange public life grew out of grief for one particular person.",
    legacy:"Among the traditions kept about her is an account of work done secretly at the Smolensk cemetery. A woman to whom people offered alms was helping build their church at night. Her story makes it hard to be sure who is keeping a city going.",
    before:"The Church Life returns Xenia to a poor part of Petersburg after an interval about which little can be said with confidence. Most of what follows comes from the impression she made on people who saw her in the streets.",
    bridge:"The city comes to want the very attention Xenia has tried to escape. Behind the stories about the good fortune of meeting her lies an earlier, more private hope for her husband.",
    retelling:"Back in Petersburg Xenia lives among the poor and goes apart to pray. While a church is being built in the Smolensk cemetery she brings bricks to the site under cover of darkness. Stories of her foresight spread. Parents hope she will take notice of their children. Even after her death people continue to seek her help, making their way to her grave."
  },
  "camillus":{
    opening:"Camillus de Lellis was a soldier with a persistent wound above the ankle. At the hospital of San Giacomo in Rome he was by turns a patient and an unreliable attendant. The man who had once left sick people unattended became a priest and founded an order to care for them.",
    legacy:"He wanted each patient served with the tenderness a mother would show her only sick child. In a hospital the test of that tenderness might be the quality of the meat or the wine. His early biographers remember just how awkward he could make a visit for the administrators.",
    before:"Camillus has given up the government of his order. In this episode from the early Life he is in Milan, where responsibility for the hospital’s provisions belongs to other men. Listen for what he still feels obliged to tell them.",
    bridge:"The sharp eye for what is put in front of a patient has a history. Camillus knew a hospital from both sides of the bed and had himself once given the authorities cause for complaint."
  },
  "vannini":{
    opening:"Giuditta Vannini lost both parents as a child in Rome and grew up with the Daughters of Charity. Her health repeatedly stood in the way of the religious life she hoped for. With Luigi Tezza she founded the Daughters of St Camillus to serve the sick, taking the name Josephine.",
    legacy:"Her sisters travelled as far as Argentina. In the letters that crossed the Atlantic, Josephine had to contend with an awkward consequence of their generosity. A woman quick to recognise illness in a stranger could be curiously deaf to her own cough.",
    before:"Writing from Brescia in June 1909, Josephine answers a long letter from Sister Gerarda Legrand in Argentina. An order to rest has finally given Gerarda time to write. Her superior has questions about how she came to be so exhausted.",
    bridge:"Gerarda might easily have won praise for carrying on. Before deciding what to make of Josephine’s rebuke, consider how often others had taken decisions about Josephine’s future on grounds of health."
  },
  "porres":{
    opening:"Martín was born free in Lima to Ana Velázquez, a woman of African descent who had been enslaved, and a Spanish father. Trained as a barber, he knew how to treat wounds. He entered the Dominican house of the Rosary in a subordinate position and later made profession as a brother.",
    legacy:"He taught his trade to a man who came to him sick and homeless. He also got into trouble for taking a wounded man inside the convent. His biographer preserves a remarkable exchange about how much obedience a superior may ask when someone is bleeding at the gate.",
    before:"José Manuel Valdés tells this story as the numbers seeking help at the convent increase. Martín answers to the provincial, the friar in charge of the order in the region. The account includes corporal punishment.",
    bridge:"The small dish Martín carries from the kitchen can seem to settle the dispute. Look again at who was free to offer hospitality, who could punish it and where Martín had found room before."
  },
  "moscati":{
    opening:"Giuseppe Moscati helped care for an injured brother as a boy in Naples. As a physician at the Incurabili he helped evacuate patients during the eruption of Vesuvius in 1906. His working life stretched from the bedside to research on glycogen and the teaching of physiological chemistry.",
    legacy:"He regarded clinical knowledge as something owed to the next generation of doctors. Among his private papers is evidence of another apprenticeship. In the face of a patient he might have found it easy to judge, he was trying to recognise the image of Christ.",
    before:"Antonio Tripodoro draws on two scraps of writing never prepared for a biographer. One came to light in a biology book after Moscati’s death. His sister Nina retrieved the other after he had discarded it.",
    bridge:"Both notes are the doctor’s. The people he describes in severe moral terms in one have a claim to the beauty he recognises in the other. The Gospel will complicate his position still further.",
    retelling:"Moscati reflects on the people who come within a doctor’s reach, including some whose conduct he condemns. He sees providence at work in the opportunity to help them find salvation. In the second fragment, a prayer dated 5 June, his gaze moves from the beauty of Christ to the beauty of the human beings who bear Christ’s image."
  },
  "gianna":{
    opening:"Gianna Beretta practised medicine in Mesero in Lombardy and trained in paediatrics. For a time she studied Portuguese in the hope of joining her brothers at a hospital in Brazil. She remained in Italy, married Pietro Molla and brought the claims of her patients into the life of a growing family.",
    legacy:"Her correspondence lets us follow decisions while they are still open. She can tell her brother with delight that she believes she has found her vocation and in the very next breath explain how she means to find out. What becomes of the work we do for a future that never comes?",
    before:"The introduction to Gianna and Pietro’s letters takes us back before their courtship. Father Alberto and Francesco, two of Gianna’s brothers, are building a hospital at Grajaú. We hear her response to that possibility in September 1952.",
    bridge:"There is a difference between the question Gianna takes into retreat and the judgement her family remembers hearing. Think about who gets to interpret a limitation in someone else’s body.",
    retelling:"Gianna sets out principles for medical work, including honesty, tenderness towards patients and care for their spiritual lives. While preparing for work with mothers and children, she learns Portuguese. On 12 September she writes joyfully to Alberto about joining him, subject to what she discerns on retreat. Her family has reservations about her strength for the work, a concern a brother remembers the bishop sharing."
  },
  "luke":{
    opening:"Valentin Voyno-Yasenetsky had wanted to paint. He studied medicine in Kyiv and became a surgeon, a husband and the father of four children. Widowed in Tashkent, he was ordained a priest in 1921 and later became the monk and bishop Luke.",
    legacy:"Through prison and exile he continued to exercise his surgical gifts. In his recollections we meet Sofia, a nurse who knew which instrument he would need before he asked. In his testament we learn what he believed his children owed to her answer to a much greater request.",
    before:"Luke looks back for his children on public attacks on faith in Tashkent and the death of their mother Anna in 1919. He wants them to understand how a surgeon with four children came to accept a ministry that could take him away from them.",
    bridge:"The testament gives the care of four children a place in a story of providence. In his autobiography Luke remembers the morning he stood at Sofia’s door to ask for her help. The difference between the two accounts matters.",
    retelling:"After hearing the surgeon speak at a church congress, Bishop Innocent tells him he should become a priest. Luke recalls accepting at once. His children had lost their mother eighteen months earlier. He looks back on that loss as opening the way to his becoming a monk and bishop. During imprisonment and exile Sofia cared for the children. In her sacrifices and in the education they received, Luke sees God’s provision for the family."
  },
  "theophan":{
    opening:"George Govorov became a monk in Kyiv and served in Jerusalem and Constantinople before becoming a bishop in Russia. In 1866 he received permission to retire to Vysha. His years of seclusion there produced books, translations and an extraordinary correspondence.",
    legacy:"One young correspondent was worried about her wandering attention. Theophan could give very particular advice about what to do with a prayer book. He was equally alert to the possibility that the person who could teach her most about prayer was her grandmother.",
    before:"An older bishop and a young woman have agreed to discuss the spiritual life by post. The thirty-first letter takes up an experience common to monks and beginners alike, discovering in the middle of a prayer that the mind is elsewhere.",
    bridge:"Notice how readily the events of an ordinary evening can furnish the words of a prayer. The very beginning of the correspondence gives us an example of a domestic interruption and the use Theophan makes of it.",
    retelling:"Theophan distinguishes a thought straying of its own accord from the choice to follow it. On noticing the distraction he advises returning at once. A little preparation may help. He encourages his reader to pray in words of her own, giving thanks in the evening for what the day has brought, asking forgiveness for what went wrong and entrusting herself to God."
  },
  "paisios":{
    opening:"Driven from Cappadocia as an infant with his family, Paisios learnt carpentry in Greece and served in the army before becoming a monk. His search for solitude took him to Athos and the neighbourhood of St Catherine’s monastery on Sinai.",
    legacy:"At Sinai the carpenter faced a question about the hours of the day. Children came visiting, and the biscuits he wanted for them had to be earned by carving. The story of where he found the time sheds light on what a monk is doing when he prays for the world.",
    before:"The Orthodox Church in America’s Life pauses among the Bedouin families near the monastery. Paisios can turn a piece of wood into something a pilgrim will buy. Feeding his young visitors regularly will require a change in his day.",
    bridge:"The children’s visits enter the very timetable that had made it possible to give his attention to God. His first training for this decision may have begun years before he went to Sinai.",
    retelling:"Paisios sells small wooden crosses to pilgrims and uses the proceeds to help his neighbours. For the children who come to see him he wants biscuits from the monastery. To obtain enough he is told he will have to supply more of his handiwork. He makes room for the extra carving by shortening the time allotted to his prayers."
  },
  "arsenios":{
    opening:"Arsenios grew up in Pharasa in Cappadocia, studied in Smyrna and returned home as a deacon to teach. As priest and monk he prayed for sick neighbours across the religious divisions of the village. In old age he accompanied his people into exile in Greece.",
    legacy:"He was remembered for fasting on behalf of people who lacked the strength to fast for themselves. On the refugee ship his first concern was that the families should eat. His example gives a bodily meaning to the conviction that one person can stand before God for another.",
    before:"Paisios was a baby on this journey. Baptised by Arsenios, he grew up hearing the memories of older villagers. His account follows the families displaced by the compulsory exchange of populations between Greece and Turkey.",
    bridge:"The priest has made it possible for others to eat without quite eating the same meal himself. Listen for the voices through which this moment aboard ship reached the child he had baptised.",
    retelling:"Paisios pictures the families as clusters on a vine under the priest’s care. Some are going hungry because the food aboard ship contains fat forbidden by the fast. Arsenios tells them to eat what is served and take up the fast again once settled. He keeps them company over the meal with a barley cake from his cassock, explaining his own practice by his life as a monk."
  },
  "iakovos":{
    opening:"Iakovos fled Asia Minor with his family as a small child. Poverty cut short his schooling in Evia. He helped his father, sang in church, served in the army and saw to the care of a sister before pursuing his hope of monastic life.",
    legacy:"At St David’s Monastery he became an abbot sought out for spiritual counsel. One young clergyman went to him prepared to show an elder the customary signs of respect. The difficulty of doing so gave him a lesson in the freedom obedience might allow another person.",
    before:"Metropolitan Paul is recalling his first encounter with Iakovos when he himself was a young deacon. The gesture of kissing a hand is a recognised way to seek a blessing. Here both men are intent on performing it.",
    bridge:"It is Paul who tells us how bewildering the exchange was. Before following the elder’s explanation of obedience, consider the many people to whom Iakovos had already had to defer in his life.",
    retelling:"At the monastery Paul approaches Iakovos to kiss his hand. The elder seizes the deacon’s hand and gets there first. Paul is troubled by the reversal and by the question of how one ought to behave in the presence of a holy man. Iakovos finds a generous interpretation of the younger man’s predicament. By allowing the elder to do as he wished, Paul has been obedient."
  },
  "rafqa":{
    opening:"Rafqa was known to her pupils in Lebanon as Boutrossieh. She had worked in domestic service in Damascus as a girl. With the Mariamettes she taught catechism and helped establish a school for girls at Maad. Later, in the Maronite monastic life, she took her mother’s name.",
    legacy:"Illness and failing sight came to dominate her later years. At Jrabta the sisters carried her to church in a sheet. A former pupil gives us a chance to see her earlier, still on her feet, making the prospect of a morning at school delightful to children liable to make mistakes.",
    before:"In Maad in the 1860s two women teachers lodged with an older couple. Narine Fares Agle knew them as a schoolgirl. Her memory offers something a record of the school’s foundation could never supply, the atmosphere in a lesson.",
    bridge:"The child has preserved the teacher’s response to a mistake. Keep that small exercise of authority in view as the story returns to a girl whose own future several adults intended to decide."
  },
  "charbel":{
    opening:"Youssef Makhlouf grew up in a farming family at Bekaa Kafra in Lebanon. As the Maronite monk and priest Charbel he lived at St Maron’s, Annaya, before spending twenty-three years in a hermitage. His reputation for solitude has travelled far beyond the mountain.",
    legacy:"A fellow villager remembered where Charbel had sometimes slept in the monastery. If an elderly monk had no one from home able to tend him, Charbel could be found on the floor beside him. That particular night watch gives a different depth to the hours he later spent alone.",
    before:"Hanna Skandar collects the testimony of people who knew Charbel. Here Ephrem Nakad explains an arrangement that depended on ties with home. Moussa Ehmej needed help and the man from his village was himself too old to provide it.",
    bridge:"Ephrem knows what happened through a mark on the back of a habit. It is worth recovering the ordinary system of care that had failed before anyone could have noticed this detail.",
    retelling:"When a monk grew old, Ephrem explains, a relative or a fellow villager would usually care for him. In Moussa’s case the arrangement broke down. Charbel spent the night on the floor beside him. On his way to celebrate Mass in the morning he was stopped by Ephrem, who noticed spittle on the back of his habit and advised him to change it."
  },
  "nimatullah":{
    opening:"Nimatullah al-Hardini learnt to read Syriac and Arabic as a boy in Lebanon. A Maronite priest and teacher of moral theology, he was also a tailor and a bookbinder. Even during his terms in the government of the order he returned to the books at Kfifan.",
    legacy:"One book he bound was the Syriac volume he used to pray the hours. It is a particularly good place to begin thinking with him about work. A community that asks its members to pray several times a day needs someone who knows how to make a book stand up to daily use.",
    before:"On the sixth day of a novena the monastery at Kfifan invites readers to address Nimatullah. It is a prayer written by those who remember the monk. Notice which tools and trades they choose to bring into it.",
    bridge:"In the prayer, work passes from the hands of named people in Scripture to those of a community today. Look more closely at one of the crafts through which Nimatullah makes that connection.",
    retelling:"The people praying recall Nimatullah at the plough, sewing and binding books while keeping up the life of prayer. They remember the workshop at Nazareth and Paul making tents. They ask for his prayers that the work they owe their households and communities, and their encouragement of one another, may become a way to holiness."
  },
  "joseph-damascus":{
    opening:"Joseph of Damascus had to leave school to weave silk. He went on studying, married Mariam and became a priest, translator and teacher. In 1836 he took the pupils he had taught at home into the patriarchal school. He was killed during the violence of 1860.",
    legacy:"He helped establish regular pay for teachers. A Russian visitor, curious about Joseph’s own income, left a record of what it took to keep such a man in a classroom. The education of children in Damascus depended in part on the work of his sons.",
    before:"Ammar Awad brings a private diary into the story of a much loved priest. On 10 November 1843 Porphyrius Uspensky recorded an encounter with Joseph. The visitor is in a position to ask an awkward question about money.",
    bridge:"There are two ways of accounting for the teacher’s livelihood in the sources. The story of how he came to know the value of an education helps us hear what is at stake in both.",
    retelling:"Porphyrius describes a priest eager to persuade parents to send their children to school and willing to teach the children himself. For this work Joseph receives no salary. His children support him by their labour. He also finds time to compare manuscripts and translations with the Greek. Porphyrius marvels at how little recognition Joseph receives. As Joseph speaks about the work, God’s grace and the short time he has left, the record breaks off, then mentions tears."
  },
  "alphonsa":{
    opening:"Annakutty lost her mother in infancy and was brought up by relatives in Kerala. As Sister Alphonsa in the Syro-Malabar Church she taught school and catechism. Much of the last decade of her short life was spent ill among the sisters at Bharananganam.",
    legacy:"She tried to obtain comforts for other sick women and hesitated to say what she needed herself. In her letters she admits that even cheerfulness could cause misunderstandings. Her story invites particular attention to the people who did the work of looking after her.",
    before:"K. C. Chacko is gathering examples of charity in a religious house. The bathroom is shared. Preparing water for a sick sister takes work, and the last person to speak in this small episode has had to do it several times.",
    bridge:"Two women have very different accounts of the cost of the same generous act. The person who has had to start the work over again deserves a hearing of her own.",
    retelling:"Water is made ready for Alphonsa to bathe. By the time she reaches the bathroom another sister has used it. This can happen repeatedly in a single day. Alphonsa takes the loss patiently and is willing for others to have the benefit. The woman responsible for preparing the water finally tells her how weary she is of this generosity."
  },
  "chavara":{
    opening:"Kuriakose Elias Chavara remembered his mother teaching him to pray in Kerala by pointing upwards and saying the holy names. As a Syro-Malabar priest, poet and founder of religious communities, he worked to put a school within reach of children in every parish.",
    legacy:"Some pupils had a long walk and a day of lessons ahead of them. The chronicle at Mannanam brings the reader from a schoolroom at midday to a kitchen where someone puts aside a handful of rice. The history of who could learn together is also a history of who ate together.",
    before:"A rice collection intended to support work such as feeding pupils is in trouble. In March 1868 a priest receives a new appointment. The editors point out a distinction between the hand that wrote the instructions and the name at the foot.",
    bridge:"The job outlasts the journey. Why should a scheme built around so small a gift need this much of a priest’s attention? The house chronicle takes us behind the instructions to the people doing the giving.",
    retelling:"Father Thomas Kizhakethayyil is to leave his parish duties and travel north and south explaining the collection. Each place must have someone responsible and a book in which to record the gifts. Back home he is to keep in touch by letter, see that collections take place and call everyone together at New Year. The letter of 25 March is in Chavara’s hand. Father Philip signs it."
  },
  "euphrasia":{
    opening:"Rose Eluvathingal went to school at the convent in Koonammavu in Kerala. Ill health nearly put an end to her hope of religious life. As the Carmelite sister Euphrasia at Ollur she would have a voice in decisions about whether other young women could stay.",
    legacy:"She wrote out short prayers for the novices and carried their troubles into her correspondence with the bishop. One letter shows an unusual form of foresight. She can imagine a woman rejected today having to exercise authority tomorrow over the very people who voted against her.",
    before:"A vote in the Ollur convent has been entered in the house chronicle. The bishop to whom Euphrasia writes for spiritual direction can act on what she tells him. For one novice the departure of a vehicle in the morning sets the deadline.",
    bridge:"Euphrasia has tried to give one young woman a future beyond a single entry in a book. Another sister appears in the proposed solution. Her own wishes are much harder to hear.",
    retelling:"All but one of the beads in the vote have gone against a novice. Euphrasia asks for time. A later decision in her favour, recorded in the same house, would matter if the young woman should one day hold office there. Euphrasia asks the bishop to keep Germana at Ollur for now and send Rosamariam instead. She needs an answer before the morning journey."
  },
  "herman":{
    opening:"Herman came from Valaam on Lake Ladoga to Kodiak in 1794, among monks invited into the Russian fur trade’s troubled settlements in Alaska. On Spruce Island he named his hermitage New Valaam. There he grew food and helped provide for children who had lost their parents.",
    legacy:"In the little company gathered for worship, girls sang and the monk read the Gospel. A letter home to a friend lets us hear how much this company cost a man drawn to solitude, and how astonished he was when a stranger took what he taught seriously.",
    before:"On 20 June 1820 Herman writes to Simeon Yanovsky, who has left Kodiak. Having discussed matters of faith, he turns to the continuing toll of an epidemic and an encounter after Easter that has changed the arrangements on his island.",
    bridge:"Herman can give an account of the Incarnation. His visitor has drawn a conclusion about where she should live. To understand why space has become a difficulty, look back at the history of this hermitage.",
    retelling:"Herman lists losses in the epidemic, especially the young mothers whose children survive them. After Easter a young woman he had never met heard him teach about Christ taking flesh and asked to stay. He explained the difficulties and his preference for solitude. More than a month later she is still there. Others would like to follow her example. He is running out of room."
  },
  "innocent":{
    opening:"John Veniaminov travelled from Siberia with his wife and young son to serve the parishes of the Aleutian Islands. Priest, schoolteacher and translator, he worked with local speakers to put Christian teaching into words people could take home after his boat had gone.",
    legacy:"Widowed, he became Bishop Innocent and eventually Metropolitan of Moscow. His instructions to a missionary insist on care in answering even a single question. Read beside his judgements about Indigenous communities, they invite us to ask just how much a teacher was ready to learn from his hearers.",
    before:"Innocent is preparing the priest Theophan to travel. Earlier he has cautioned against giving a shirt as an inducement to baptism. Here he considers promises of advantage and the conversation that follows a sermon. Some of his language about Indigenous people is demeaning.",
    bridge:"An unanswered question could outlast a missionary’s visit by months. Another kind of answer could stay in a household for years. Consider what it took to produce a page a family could read for itself.",
    retelling:"Innocent directs the priest to take care over what a prospective Christian might understand as a reward for baptism. He must hold out no prospect of tax relief. He should attend closely to questions and take the trouble to answer them. A difficulty that seems trivial to the teacher may be the very thing keeping the listener from understanding what has been taught."
  },
  "jacob-atka":{
    opening:"Jacob Netsvetov was born on Atka to Maria, an Unangax̂ woman, and Yegor, who came from Tobolsk. A married priest and later a widower, he taught and translated in the islands and then travelled the Yukon, working with pupils who became collaborators.",
    legacy:"Faced with a catechism his parishioners struggled to follow, Jacob found a way to let the language of Atka stand beside that of Unalaska. His preface gives readers a rare chance to watch a translator decide whose experience of a word is to count.",
    before:"In November 1837 Jacob addresses readers of a catechism in Unangam Tunuu. John Veniaminov and Ivan Pan’kov had worked with the eastern form of the language. News of a new edition reaches Jacob just as he is considering a fresh translation.",
    bridge:"There is a great deal of local knowledge behind the modest form of a note on a printed page. The two priests lived within a colonial order that also put people into categories on paper."
  },
  "nicholas-japan":{
    opening:"Nicholas crossed Siberia as a young Russian priest to serve the consulate at Hakodate. In Tokyo he and the scholar Pavel Nakai spent evening after evening finding words in which Japanese Christians could pray. He became a bishop in 1880.",
    legacy:"War between Russia and Japan in 1904 made the wording of a public prayer an immediate matter of conscience. Nicholas stayed with his people in Japan. He also told them quite plainly which words they would have to say without him.",
    before:"These diary entries belong to two Sundays more than a year apart. First the Japanese faithful ask their Russian bishop to remain as war approaches. Then comes a line written at Pascha, the Orthodox celebration of Easter. Each date is given in two calendars.",
    bridge:"The bishop and his people ordinarily shared words they had taken great pains to choose together. That history of translating the prayers gives particular weight to the words he now finds himself unable to say."
  },
  "andrew-kim":{
    opening:"Andrew Kim Taegon came from a Korean Church founded by lay readers of Christian books. Sent to Macao to study, he had to learn how to bring priests across a guarded frontier. In Shanghai in 1845 he became the first Korean to be ordained a Catholic priest.",
    legacy:"He was executed the following year. His letters preserve an extraordinary record of the practical intelligence behind the journeys that sustained his community. A map, a pair of spectacles and the judgement of fishermen all had a bearing on whether people at home would see a priest again.",
    before:"In the first letter to Libois in Macao, Andrew is still a deacon in Seoul preparing for a voyage with eleven companions. The next letter gives us the other end of the crossing. Look for what the writer knows he cannot see clearly.",
    bridge:"We have heard the requests of the man organising the voyage. Behind the handful of men at sea lay a much older undertaking by Christians on shore, with a history of journeys that had cost lives."
  },
  "teresa-kim":{
    opening:"Teresa Kim Im-i earned her living by sewing and working in other people’s homes in Seoul. She spent years with Barbara O, whose adopted son feared arrest. Later she served in the household of the priest Andrew Kim and was herself taken prisoner in 1846.",
    legacy:"She died in prison that September. For a Christian community dispersed by persecution, the question of who could take in a woman left alone was urgent. The households Teresa moved between give us a way to reconstruct some of the Church that survived between visits from priests.",
    before:"Charles Dallet’s history gives Teresa only a short notice. The missionaries’ chronology is difficult to reconcile with Andrew Kim’s movements. Keep the date of her arrival in his house in mind for comparison with the Korean accounts.",
    bridge:"The ages and years give an impression of precision. The testimony of another woman will tell us something different about the length of Teresa’s stay in a household and why she was needed there."
  },
  "joseph-im":{
    opening:"Joseph Im Ch’i-baek grew up in a prosperous family by the Han River. He studied Chinese characters, enjoyed poetry and excelled at archery. News of the arrest of his son sent him by boat to Ongjin. He too was taken into custody.",
    legacy:"In prison in Seoul he learnt the prayers from Andrew Kim and was baptised. Asked to preserve his life for the sake of his children, Joseph answered as a son. The meaning of the word Father had changed for him in the short interval since his arrest.",
    before:"The Korean bishops’ account says Joseph first claimed to be a Catholic to reach his son. In the scene Charles Dallet records, the claim has become true. The judge now wants to know what Joseph understands of the faith he professes.",
    bridge:"Take seriously Joseph’s account of what he knows and what he does not know. It sounds different once we hear what he had studied before prison and how he came to be travelling under guard."
  },
  "kateri":{
    opening:"Kateri Tekakwitha grew up in the Mohawk Valley. Smallpox took her parents and brother and damaged her sight. Taken in by relatives, she later moved to the Christian community on the St Lawrence. Her work and prayer continued through the seasonal movements of a hunting household.",
    legacy:"In the woods she found a place beside the water where she could pray. We know about the cross she made there because another woman knew how to find it. The earliest accounts of Kateri’s solitude keep leading us back to her friendships with women.",
    before:"The Jesuit Claude Chauchetière is describing a winter away from the church. His information about Kateri’s mornings by the stream came from someone else who had reason to leave the cabin for the water. Attend to his aside about his informant.",
    bridge:"The cross on the tree marks a place of private prayer that someone else could recognise. Behind the Jesuit’s telling of it we can begin to distinguish the women who kept the memory alive."
  },
  "charles-lwanga":{
    opening:"Charles Lwanga grew up in Buddu and came to the royal court of Buganda through the service of a chief. Responsible for young pages in Mwanga’s household, he protected them from the king’s sexual demands and taught those preparing for baptism.",
    legacy:"Baptised himself on the day Joseph Mukasa was killed, Charles baptised five others when they faced death in 1886. He was killed at Namugongo. His account of loyalty to the king puts a difficult question to anyone responsible for the safety of another person. What must a faithful servant refuse?",
    before:"Aylward Shorter follows Charles from the death of a fellow servant in November 1885 to the royal courtyard at Munyonyo the following May. Father Lourdel, who baptised Charles, is close enough to watch what happens to the pages.",
    bridge:"Lourdel can describe the men going in and coming out of the courtyard. The decisive work of preparing the younger pages has already taken place inside a household to which the priest has limited access.",
    retelling:"After Joseph Mukasa’s death Charles and others seek baptism from Lourdel. They stand together under threats from the king. Charles insists that he would give his life in the king’s service. At Munyonyo he protects the pages and baptises five. On 26 May Lourdel watches as the young men enter the courtyard. Catholics and Anglicans acknowledge their faith and come out bound."
  },
  "joseph-mukasa":{
    opening:"Joseph Mukasa Balikuddembe entered the service of Muteesa I of Buganda as a boy. Baptised in 1882, he taught the young Catholics at court while the missionaries were away. The next king, Mwanga, retained him and gave him charge of the household.",
    legacy:"Joseph understood his duties to include warning the king when he was doing wrong. He tried to prevent the killing of an Anglican bishop and was himself put to death in 1885. His life makes the freedom to offer unwelcome counsel a precious and precarious part of friendship.",
    before:"Aylward Shorter begins this part of Joseph’s story with a long absence. For safety the Catholic missionaries have withdrawn to the far end of Lake Victoria. The young men at court have to find a teacher among themselves.",
    bridge:"Teaching fellow pages and advising a ruler appear side by side in this short account. To understand how one man came to be trusted with both, go back to his first years in royal service.",
    retelling:"Between November 1882 and July 1885 the missionaries live away from the court. Joseph takes charge of the young Catholics’ instruction and welfare. Close to Muteesa until his death, he continues in the service of Mwanga. He is given responsibility for the household and liberty to correct the king. Christian instruction carries on within the court itself."
  },
  "kizito":{
    opening:"Kizito came from Waluleeta in Buganda. He grew up in the household of an official and served as a page in the private quarters of King Mwanga. A familiar errand was to fetch cattle for the royal table. He also found his way to the Catholic mission with a request of his own.",
    legacy:"Considered too young for baptism by the priest, he kept asking. Charles Lwanga baptised him at Munyonyo shortly before the pages were condemned. Kizito was about fourteen when he was killed at Namugongo. His persistence lets us hear something of a child’s wishes amid decisions made for him by adults.",
    before:"The shrine at Namugongo commemorates many people put to death together. Its short notice of Kizito distinguishes the boy by his work, his disposition and the difficulty he had persuading a priest to give him a date for baptism.",
    bridge:"The account can be read in less than a minute. Slow it down by considering the different kinds of authority that the king, the priest and the older page had over this child.",
    retelling:"The shrine remembers a cheerful boy from Waluleeta running errands for the king. He asks Father Lourdel for baptism again and again. The priest holds back on account of his youth. On 26 May Charles Lwanga baptises him just before the sentence is passed. On 3 June 1886 Kizito is killed with the other martyrs at Namugongo."
  },
  "peter-to-rot":{
    opening:"Peter To Rot grew up in Rakunai on New Britain, the son of parents who had become Christians as adults. A catechist and teacher, he married Paula Ia Varpit and raised a family. During the Japanese occupation he assumed responsibility for a community cut off from its priests.",
    legacy:"People gathered in homes and tunnels to pray. Peter helped them follow the prayers of the Mass, leaving a place for what they could no longer celebrate together. Killed in captivity in 1945, he is remembered for holding a scattered church together under threat.",
    before:"Bishop Leo Scharmach was himself interned. In his account of the occupation he describes what the people at Rakunai did in the absence of a priest. Listen particularly for the sound that marks the moment of consecration.",
    bridge:"The sound of a bell can call to mind an action that no one in the room can perform. The distinction between receiving Communion and making a spiritual Communion mattered to the people listening.",
    retelling:"With the priests removed, Peter arranges for people to gather in small groups. They follow the order of the Mass in prayer. A bell marks the point of consecration. They ask forgiveness and welcome Christ in a spiritual Communion. Scharmach goes on to recall that the practice extended beyond this one community."
  },
  "laura-montoya":{
    opening:"Laura Montoya grew up in poverty in Colombia after her father was killed in war. She trained as a teacher and went with companions to Dabeiba to live and work among Indigenous people. As founder, writer and editor she spent years revising the instructions she gave her sisters.",
    legacy:"She had once longed for a Carmelite enclosure. How could women far from a church continue a life of adoration? Laura, who remembered following a procession of ants as a child, asked her companions to attend closely to the life of the creatures at their feet.",
    before:"The Holy See’s account preserves a brief instruction Laura gave her sisters about prayer on their journeys. A tabernacle is where the Eucharist is reserved in church. Listen for the qualification she makes as she invites them to look outside.",
    bridge:"There is a theological distinction inside that very short instruction. To understand why Laura needed to make it, imagine the choices open to a woman drawn both to prolonged adoration and to a school far from a church."
  },
  "romero":{
    opening:"Óscar Romero learnt to preach in parish work in San Miguel and wrote for the press. As archbishop of San Salvador during mounting political violence he made the Sunday homily a place where families could hear public acknowledgement of things that had happened to their own people.",
    legacy:"He was killed while celebrating Mass in 1980. His diary preserves the less visible labour behind his preaching. Religious sisters, priests and friends read letters, compared accounts and sometimes went out late under threat of curfew so that he could speak responsibly in the morning.",
    before:"A coup has taken place in El Salvador. On the weekend of 20 and 21 October 1979 Romero records the last preparations for his Sunday homily. Martial law is about to come into force for the night.",
    bridge:"The diary lets us follow the movements of some papers. The homily lets us hear the voices of parents searching for their children. We need to be careful about how closely we can connect the two.",
    retelling:"At the end of Saturday’s work, after coffee with the sisters, Romero discovers that Father Moreno has gone away with material gathered for the homily. He asks Salvador Barraza to fetch it from the Jesuit house before midnight. The diary moves on to Sunday and the archbishop’s public task of speaking about the situation after the change of government."
  },
  "kolbe":{
    opening:"Rajmund Kolbe took the name Maximilian as a Franciscan. A priest and editor, he helped found the Militia of the Immaculata and built communities around the work of publishing in Poland and Japan. He wanted the printed word to carry his devotion to Mary very far indeed.",
    legacy:"At Auschwitz he volunteered to take the place of a fellow prisoner selected to die. A surviving letter to his mother shows another scale of communication. The man who had organised printing presses had to fit what he could tell her into the spaces allowed on a prison form.",
    before:"On 15 June 1941 Kolbe writes to his mother Maria in Kraków. The name on the form is Rajmund, the one she gave him. She is one of at least two people who will read what he writes.",
    bridge:"The mark below the signature belongs to the other reader. Take account of that presence as you consider what confidence a mother could place in her son’s assurances and what else he might be telling her."
  },
  "mackillop":{
    opening:"Mary MacKillop worked as a clerk and a governess to help support her family in Australia. In 1866 her brother John converted a stable at Penola into a school. With Julian Tenison Woods she founded the Sisters of St Joseph to teach children whose families had few resources.",
    legacy:"Mary knew what one daughter’s earnings could mean at home. In her letters to her mother Flora the cost of making a family of other people’s children comes into view. Even the question of how often a daughter could write was now subject to a rule.",
    before:"In Adelaide on Sunday 24 November 1867, Mary is late with the monthly letter she has permission to send. The recipient knows her so well that Mary can picture a movement of her mother’s head as she reads.",
    bridge:"Mary can offer God her own separation from home. She also speaks about offering her mother’s loneliness. Remember what the family had once counted on their eldest daughter to provide.",
    retelling:"Mary assures Flora that the delay in writing means no lessening of affection. She speaks of laying her mother’s loneliness before God and wonders whether another daughter might be with her. Bedtime interrupts the letter. Mary knows how Flora might respond to her arguments. After signing with her religious name she asks for a reply and sends a request for her father to write too."
  },
  "andre-bessette":{
    opening:"Alfred Bessette was orphaned at twelve. After trying several trades and working in textile mills he entered the Congregation of Holy Cross. As Brother André he kept the door of a college in Montreal. People in illness and distress began to seek him out.",
    legacy:"The little shrine to St Joseph on Mount Royal drew pilgrims from far beyond the city. André insisted that petitions for healing belonged to Joseph. Even a letter with scarcely an address could find its way into the prayers of a whole congregation.",
    before:"George Ham, who knew André, writes of the change in scale from the college porter’s duties to the work of the Oratory. His figures for the daily post help explain the need for four secretaries.",
    bridge:"A letter passes from the hands of a secretary to the hearing of an old man and then to people gathered for worship. Compare this well organised circulation with André’s own difficulty in finding an address.",
    retelling:"Ham reckons that about a hundred letters arrive on an ordinary day, sometimes several times as many. Four secretaries help. The requests are read to André and brought before the people at the services so they can pray together. One letter finds him by identifying him only as the brother responsible for miracles. André smiles. He gives the credit to St Joseph."
  },
  "ane":{
    opening:"Anê Lê Thị Thành farmed and raised a family in Vietnam. A daughter remembered a household in which people asking for food were fed. In 1841 the question of hospitality became particularly dangerous when soldiers came to Phúc Nhạc looking for priests.",
    legacy:"Anê and her daughter Nụ tried to conceal a priest under straw. Arrested and imprisoned at Nam Định, Anê died that year. The account of a visit from Nụ lets us see how a mother carried on caring for her family from the other side of a prison yard.",
    before:"Bishop Pierre Retord writes in 1843 to a parish priest in France about the visit of Anê’s youngest daughter. Nụ also left an account of seeing her mother in restraints. Listen for the judgement the bishop makes about tears.",
    bridge:"The bishop is writing about the duration of a mother’s grief. Her daughters can tell us about the habits of a lifetime. Their evidence takes us back to the house Nụ was sent home to look after."
  },
  "sava":{
    opening:"Rastko, youngest son of the Serbian ruler Stefan Nemanja and Ana, left land and authority in Hum to become the monk Sava on Mount Athos. His father followed him there. Together they made Hilandar a home for Serbian monks.",
    legacy:"Sava became the first archbishop of the independent Serbian Church. He also wrote one of its most intimate family documents. In the Life he left at Studenica the son who had once run away from his father stays by his bed to listen for his last words.",
    before:"Sava is writing for the monks of Studenica about the death of their founder at Hilandar. The monk he calls Simeon is his father. Matins, the early service in the church, can be heard in the room where the two are keeping vigil with a priest.",
    bridge:"The last voice in the room has taken its words from Psalm 150. It may help to go back to a time when this father and son had sharply different ideas of what the younger man should do with his life."
  },
  "simeon-serbia":{
    opening:"Stefan Nemanja, the ruler of Raška, founded churches and monasteries and fought to secure power for his family. He eventually relinquished the throne, took the name Simeon and went from Studenica to join his youngest son Sava on Mount Athos.",
    legacy:"Two sons wrote accounts of their father. One preserves the force with which he exercised authority against religious opponents. The other shows him asking to be laid on the ground to die. Reading both is a demanding exercise in remembering the whole life of a ruler venerated as a monk.",
    before:"In the Life written for Studenica, Sava remembers the last requests his father made at Hilandar. The younger man has already chosen poverty for himself. Now he must decide how literally to obey the old ruler’s instructions for his bed.",
    bridge:"Listen to the language of command and entreaty in the room. Beyond the monastery there were people who had very different experiences of what it meant for Stefan Nemanja to give an order."
  },
  "peter-korisa":{
    opening:"Peter grew up in Hvosno and became a hermit on the mountain above Koriša near Prizren. The monk who wrote his Life traces his longing for solitude back to the effect of listening to other saints’ stories read aloud.",
    legacy:"His younger sister wanted a life of prayer too. The writer gives her a searching question about the marriage Peter proposes for her and avoids himself. Her voice makes this an unusually good Life in which to consider what one person’s renunciation may ask of someone else.",
    before:"Teodosije of Hilandar has placed the words of Christ about loving one’s family before us. Deaths in Peter’s household have left him responsible for a younger sister. Now the two must work out whose future can be given away.",
    bridge:"We have heard the same request twice on the way to Altin. Before we follow Peter to the mountain, listen again for the difference between the Gospel he hears and the answer his sister gives him."
  },
  "theodora-arta":{
    opening:"Theodora of the Petraliphas family married Michael II, ruler of Epirus. Her Life remembers a time when she and her child were driven from the security of his household. Later a founder of religious houses in Arta, she became a nun in widowhood.",
    legacy:"Her biographer admires her patience. He also preserves the moment when a priest comes upon her looking for food and insists on learning who she is. Her safety turns on the willingness of someone outside a powerful family to take her account seriously.",
    before:"The Life attributed to Job tells the story of a broken marriage from Theodora’s side. We have no account from the other woman whom he blames. Outside the household a priest of Preniste finds a mother gathering greens with a child in her arms.",
    bridge:"The writer tells us of prayer without giving us its words. He is much more forthcoming about what the priest says and does. The contrast is worth remembering as the narrative moves towards a public settlement."
  },
  "thomais":{
    opening:"Thomaïs came from Lesbos and lived in Constantinople. Her husband Stephen earned a living at sea. She wove cloth and made her way through the city at night to pray at the church of the Mother of God at Blachernai. Her mother Kale prayed in a convent cell.",
    legacy:"The Life tells of Stephen’s violence and his efforts to keep Thomaïs from church. It also lets us watch her put a psalm into effect at the loom. In a household where so much was decided for her, she found a way to feed people beyond its walls.",
    before:"An anonymous Byzantine writer has been considering how a person might resist vice. At the end of the sixth section the scene shifts to the work of weaving. The author expects a hearer familiar with the psalms to recognise what is happening.",
    bridge:"The author gets us very quickly from a length of woven cloth to a meal. To follow the movement more slowly it helps to listen to a word that occurs twice in the Greek."
  },
  "tamar":{
    opening:"Tamar ruled Georgia with an authority memorably pictured at Vardzia, where she appears beside her father in royal dress. Her historians describe councils of churchmen, the mobilisation of armies and a reckoning of the share of the kingdom’s income owed to the poor.",
    legacy:"When the army went out, provision was made for people who would otherwise be too busy earning a living to pray. The same account finds the ruler alone with her sewing. A queen responsible for the distribution of wealth wanted to have something of her own making to give.",
    before:"The historian traditionally identified as Basili has just accounted for the tenth of the royal revenues set aside for the poor. The short passage that follows asks us to picture Tamar when she has a little time to herself.",
    bridge:"The same hands have made an object and passed it on. The Georgian stresses both actions. Return to that detail as we consider how a ruler so often represented in public chose to spend her unobserved hours."
  },
  "ketevan":{
    opening:"Ketevan, a widowed queen of Kakheti in eastern Georgia, helped lead resistance to a man who had killed members of her family and tried to force her to marry him. She later went with a grandson to the court of Shah Abbas as a guarantee of her son’s loyalty.",
    legacy:"Detained in Iran, she was killed in Shiraz in 1624 after refusing to abandon her faith. Her son Teimuraz made a poem of her martyrdom. One stanza lets a political hostage speak as a grandmother waiting for news of children whose safety was meant to secure a kingdom.",
    before:"Teimuraz I writes both as king and as father of Alexander and Levan, the boys taken from Ketevan. In stanza twenty-five he imagines the passing of a year from the point of view of the woman waiting for news.",
    bridge:"The voice we hear seems to be Ketevan’s. Her son has put the question into verse. Consider what it cost him to ask it in her name before turning to other witnesses to her captivity."
  },
  "john-rila":{
    opening:"John’s Lives trace a path from the village of Skrino into the mountains of Bulgaria. There the search for solitude brought him companions and eventually the attention of a king. The monastery of Rila remembers the hermit as its founder.",
    legacy:"One story has John keep a cup sent by Peter but return the gold inside it. Another brings the two men just close enough for each to recognise a sign from the other. The hermit’s reserve is tempered by concern for the men sent to find him.",
    before:"Mirosław Leszka is studying medieval portraits of the Bulgarian ruler Peter. He singles out a meeting in the anonymous Folk Life of John. The inset passage is the older storyteller’s account of what the king and hermit can see.",
    bridge:"Both men have bowed. Before thinking about what that means for a king, go back to the men given the task of finding a hermit who has gone to considerable trouble to disappear.",
    retelling:"Nine men sent to find John have reason to fear going back unsuccessful. The hermit allows himself to be found. Peter comes in person but a barrier of rock prevents him reaching John. Two men carry a message. The king sees smoke from the hermit’s fire and John can see the royal tent. Across the distance each bows to the other and Peter departs."
  },
  "blandina-iasi":{
    opening:"Blondina Gobjilă, remembered as Blandina of Iași, grew up in Bessarabia, sang in her father’s church and became a teacher. She married Gheorghe, an agronomist, and had a son. Imprisonment at Kazan and years of exile in Siberia broke up their home.",
    legacy:"She learnt of her husband’s presence in the same prison while carrying out a bucket. In recollections that include a dream of the wounded Christ she gives great weight to the movement of a pair of hands. What can love do when it cannot reach the injured person?",
    before:"These are fragments of Blandina’s own recollections of Kazan. She and a cousin have found a task that gets them briefly out of the cell. Keep in mind the separation from Gheorghe when the account passes from prison routine to a dream.",
    bridge:"The answer given by Christ has understandably attracted attention. Stay for a moment with the action that precedes it and with what the woman in that cell knew of the injuries suffered by her husband."
  },
  "mitrofan":{
    opening:"Mitrofan grew up in the Orthodox community in Beijing and became a catechist, translator and priest. A husband and father, he knew the worship of the congregation from the inside. He was killed during the Boxer rising in 1900.",
    legacy:"Long before the rising, a Russian colleague recorded the division of labour involved in translating a Sunday service. Mitrofan had to find a written Chinese form for words spoken aloud to him. The account makes a useful distinction between being able to pronounce a prayer and being able to pray it.",
    before:"Nikolai Adoratskii describes a translation workshop in which he took part. There is a Greek book, spoken Chinese, a priest doing the writing and a teacher revising it. Follow the text from one pair of hands to the next.",
    bridge:"Nikolai can identify the person responsible at each stage. The one thing this chain of checks cannot establish on its own is what the man reading in church has understood."
  },
  "marina-xu":{
    opening:"Marina Xu was a widowed teacher at the Orthodox mission’s girls’ school in Beijing. Much of what survives about her concerns a few hours of the Boxer rising in 1900. She was forty-four when she was killed.",
    legacy:"We can follow her and her sister-in-law taking children from one place to another as the danger closes in. At every door the safety of the people arriving has to be weighed against the danger to those already inside. Her story preserves decisions easily lost in an account of a crowd.",
    before:"The mission’s account follows Marina through the neighbourhood of Shizijie with her sister-in-law and three children. The people in the house disagree about the risk of gathering there. Notice when the women decide to move and when they stop.",
    bridge:"The writer has found room for tea and washing in a story of flight. These small particulars are among the few means we have of recognising the teacher apart from the circumstances of her death."
  },
  "neophytos":{
    opening:"Neophytos came from Lefkara in Cyprus. At eighteen he could not read. While tending vines for a monastery he learnt the Psalter so thoroughly he could carry it in his memory. A search for someone to teach him stillness took him as far as the Jordan.",
    legacy:"Back in Cyprus he made a place of retreat in the rock near Paphos. He became a priest, a prolific writer and the founder of a community. In the rule he left his monks he explains how much of his education consisted in looking unsuccessfully for a teacher.",
    before:"Chapter four of Neophytos’s ordinance for his community is autobiographical. The older writer is explaining how he came to live where he did. His account of acquiring the means to write anything at all goes by in a few words.",
    bridge:"The journey towards the Jordan is easy to picture. A quieter journey has already taken place in the vineyard. The boy from Lefkara can now spend hours with words that were once closed to him."
  },
  "euphrosyne":{
    opening:"A daughter of the princely house of Polotsk, Euphrosyne became a nun against her father’s hopes. She copied books in a room at the cathedral of Holy Wisdom, founded religious houses and taught other young women. Her last journey took her to Jerusalem.",
    legacy:"The anonymous Life tells us more about what she did with the money from copying than about the books themselves. A piece of work done in solitude could feed another person. When she taught a girl to read, the capacity to do the work passed into another pair of hands.",
    before:"The Life and Praise has invited young and old to a feast of stories. Its author now asks us to leave a grieving father and follow his daughter into a stone chamber at the cathedral. Watch for two ways of passing something on.",
    bridge:"The writer seems quite certain of the father’s feelings and gives us very few details of the daughter’s working day. Consider the distance between that day and the surviving copies of the story."
  },
  "john-valamo":{
    opening:"John lived the monastic life on Lake Ladoga, served as abbot at Petsamo and spent his later years at New Valamo in Finland. Letters made him accessible to people who could never have followed him into an island hermitage.",
    legacy:"He taught his correspondents to pay attention to the heart. A winter walk gave him other things to notice, among them the extraordinary thinness of a bird’s legs in the cold. The way he moves from one kind of attention to the other is part of his teaching on prayer.",
    before:"On 4 December 1946 John writes to two women who have sent him food. It is the feast of the Entry of the Mother of God into the Temple. The shorter English letter puts some very different thoughts close together.",
    bridge:"The hare seems to arrive almost on the heels of a dragon. The longer Russian text lets us see a few more of the steps by which John got from his own heart to the creatures out in the cold.",
    retelling:"John thanks his friends for pies and asks them to send no more. Turning to the heart, he compares the evil within to a creature with many heads. He recalls the two choirs singing for the feast. Outside, a white hare pauses to listen and birds find food despite the cold. The monk’s delight in watching them turns into prayer."
  },
  "sarah":{
    opening:"Sarah appears among the women whose words were preserved with those of the desert fathers of Egypt. We have little with which to reconstruct a chronology of her life. We can still hear a teacher who knew how exhausting it was to try to please everyone.",
    legacy:"She imagined a person spending a lifetime going from door to door to make amends. In another saying she recognised where a group of visitors had been trained by watching them choose from a basket. For Sarah a community’s habits could say more than its name.",
    before:"The alphabetical collection places four short sayings side by side under Sarah’s name. There is no continuous story between them. Listen for changes of speaker as the old woman moves from imagining a life governed by approval to receiving visitors from Scetis.",
    bridge:"We learn very little about what the basket held. We have learnt something quite precise about how to look at the people who came to it. Try that same attention on Sarah’s earlier imaginary round of visits."
  },
  "abraam":{
    opening:"Būlus learnt the Psalms in an Egyptian village and entered the monastery of al-Muharraq at nineteen. As Abraam, bishop of Fayoum, he made his house a place where people in need could come for food. Visitors from a considerable distance sought his blessing.",
    legacy:"One day he decided to eat with the people at his door. The discovery that he had been eating better than they had led to a painful confrontation with the woman managing the household. Even admiring witnesses leave us room to ask what justice to everyone at that table would require.",
    before:"An early Life appears within an English visitor’s account of Egypt. A nun from Cairo has taken responsibility for the people coming to the bishop’s house. The writer tells us what happens when the bishop asks to share their meal.",
    bridge:"The author’s comparisons with people in Scripture invite admiration. The nun’s silence leaves a question about the encounter that is worth carrying to the testimony of a priest who knew the bishop."
  },
  "walatta-petros":{
    opening:"Walatta Petros was born into the Ethiopian nobility and married a counsellor of Emperor Susenyos. Her three children died. Ethiopian and Jesuit witnesses disagree about the end of her marriage. Both remember her as a nun at Zäge on Lake Tana.",
    legacy:"When the emperor tried to bring his people into communion with Rome, she became a leader in resistance to his policy. To hear what her protection meant to others we can turn to a poet who asks her, in the hearing of a whole community, for the reassurance of a mother.",
    before:"In a Geʿez poem called a mälkəʾ the poet greets the saint part by part. We join this portrait at the elbows. Praise for what Walatta Petros did in life becomes a series of requests for help now.",
    bridge:"The poet has supplied the words he longs to hear from Walatta Petros. A painted portrait gives us another way to look at the hands he has just described.",
    retelling:"The poet imagines Walatta Petros’s arms as supports strong enough to hold up a building. Moving along the arms to the palms and nails, the speaker asks her to intercede. Memories from Scripture furnish images of shelter in danger. At last the poet asks her to say aloud, before the assembled people, that she has made room for him with her in heaven."
  },
  "tekle-haymanot":{
    opening:"Tekle Haymanot, the son of a priest in Shewa, is remembered in the Ethiopian Church as a monastic teacher and the founder of the house later called Debre Libanos. Stories of his travels and years of prayer grew up in several communities, each with its own memories to keep.",
    legacy:"In one account his monks cultivate vegetables and discover that they have provided a feast for the local rodents. The old man is interested in who was living there first. It is an unexpected question about ownership from the founder of a great monastery.",
    before:"The monks of Debre Libanos tell the story of their founder in this version of the Life. At the point we join them the brothers have begun growing food. Their neighbours have taken to helping themselves.",
    bridge:"The claims of the creatures in the garden and the needs of the brothers have both been heard. Another encounter preserved in a painting makes it equally difficult to say just who is approaching whom."
  },
  "gregory-narek":{
    opening:"Gregory grew up with his brother Hovhannes at the monastery of Narek on the southern shore of Lake Van. Their relative Anania, the abbot, taught him. Gregory became a monk, a priest and a teacher there in his turn, writing in Armenian about Scripture and the deepest movements of the heart.",
    legacy:"In the Book of Lamentations he brings before God words that other people can make their own. Even his name becomes material for prayer. Called to wakefulness every time someone addresses him, he knows how much of his life he has spent asleep.",
    before:"In the seventy-second prayer Gregory remembers what happened when he was given his name in baptism. Its Greek root has to do with staying awake. Words of praise from other people have made the distance between the name and the man painful to him.",
    bridge:"Follow the turn from hearing a name to asking God for protection. A manuscript copied long after Gregory’s death gives us a picture of the man who could make that request."
  },
  "gregory-tatev":{
    opening:"Gregory studied and taught in the Armenian monastic schools of Syunik and the country north of Lake Van. A student called Atom pressed him to finish his Book of Questions in 1397. Another copied it under his eye. Even a work of this size began in the persistence of a pupil.",
    legacy:"His students remembered a man capable of arguing a prince’s case before a conqueror. One of them also remembered an old man at Gregory’s side and the distribution of bread or apples. The detail opens a question for anyone who teaches. Which part of a lesson will live in someone else’s memory?",
    before:"Tovma of Metsop is writing a history of war and its aftermath. Gregory was his teacher. In the midst of public events he recalls a visit to Metsop, distinguishing what he knew at first hand from what others told him.",
    bridge:"Tovma has set an appeal to a powerful man beside a recollection of food changing hands. Hold on to the uncertainty about who gave out the apples. It will matter when we turn to Gregory’s own teaching."
  },
  "jacob-serugh":{
    opening:"Jacob belonged to the Syriac-speaking country near the Euphrates. Educated at Edessa, he travelled and taught as a priest in the district of Ḥawra. His years of preaching and writing were nearly over when he became bishop of Batnan in Serugh.",
    legacy:"He was a poet with an acute ear for the conversations going on inside a congregation. Just as the moment for prayer arrives, an elusive piece of business becomes perfectly clear. Jacob can make us laugh at the divided worshipper before asking what it would mean to come to church whole.",
    before:"In this homily on receiving the Eucharist, Jacob is speaking to people physically present at worship. He imagines a merchant who has managed to bring only part of himself. The rest is still very busy with the accounts.",
    bridge:"Keep the merchant in view when the language of spiritual warfare begins. The distraction has arrived at a particular moment in a service, just as a group of people are about to make a common request."
  },
  "febronia":{
    opening:"The churches remember Febronia as a teacher and martyr of Nisibis on the Roman–Persian frontier. Her Life sets her in the persecution under Diocletian. Its picture of an established convent of fifty women probably owes much to the later world in which the story was told.",
    legacy:"Women from the town come on Fridays to hear her read from behind a curtain. One young widow wants to talk to her in person. Their night together gives a rare place in a martyr’s Life to the pleasure two women take in learning from one another.",
    before:"The narrative speaks in the name of Thomais, one of the women of the community. Hieria is under pressure to marry again. She comes seeking the reader whose voice is known in the town but whose face the visitors cannot see.",
    bridge:"The habit has made a meeting possible under false pretences. By morning both women have used a word for their relationship that no disguise could guarantee. Consider what each has learnt from the other."
  },
  "gregorios-parumala":{
    opening:"Geevarghese became a reader at ten and a priest while still in his teens. Monk, teacher and eventually bishop, he helped students in Kerala make the journey between Syriac and Malayalam. At Parumala he is remembered as a teacher of prayer.",
    legacy:"In 1895 he made a pilgrimage to Jerusalem and wrote about it for people at home. He took almost as much trouble over the boatmen who got him safely aboard ship as over the places he had travelled so far to see. Their hands belong to his account of divine protection.",
    before:"The bishop has already brought his account to what sounds like an ending. Then he returns to the dangerous transfer from a small boat at Joppa to a ship. His readers in Kerala are to know what the crossing felt like.",
    bridge:"The second blessing brings the journey all the way home to the reader. As you trace the images of hands in it, remember the extra payment to the men on the ladder."
  },
  "dionysius-vattasseril":{
    opening:"Geevarghese of Vattasseril grew up in Mallappalli in Kerala, studied English at Kottayam and read Syriac with Gregorios of Parumala. Long before he was known as Metropolitan Dionysius he was a teacher working to bring the prayers of the Church into Malayalam.",
    legacy:"With Konattu Mathan he prepared Sunday prayers that people could sing to melodies they already knew. In their opening pages the translators confront a difficulty that survives any change of language. How can someone with a day’s work to do keep the hours of prayer?",
    before:"The names on this little book are those of two priests. Their preface has to explain both the translation of the songs and the arrangements by which a household might pray them. Listen for a distinction between the number of offices and the times of gathering.",
    bridge:"The familiar tunes have survived. The timetable has required a different kind of fidelity. Behind both decisions lie the beginnings made by another teacher who could give the translation only part of the time it needed."
  },
  "speratus":{
    opening:"On 17 July 180 Speratus and his companions stood before the Roman governor in Carthage. We cannot locate their home of Scilli with confidence. We can follow a conversation in which the governor struggles to understand why people prepared to obey the law will refuse a particular oath.",
    legacy:"Speratus speaks of paying what is due when he buys something. He also names some of the writings the prisoners carry with them. A brief record of a capital trial has given us a glimpse into the daily business and reading of Christians in Roman Africa.",
    before:"The record opens by dating the hearing in the names of the Roman consuls. Saturninus, the governor, offers a way out. Listen for the exchanges in which prisoners other than Speratus speak for themselves.",
    bridge:"The sentence gathers a number of people into one formula. Go back to the separate voices and to the interruption in the questioning that allows us to look into their box."
  },
  "ioannikios":{
    opening:"Trofim came to the Holy Mountains on the Donets in 1845 after a pilgrimage to Kyiv. From work in the kitchen and service to an older monk he came in time to the priesthood. As Ioannikios he heard the confessions of great numbers of pilgrims.",
    legacy:"Faced with someone who needed longer at the lectern than the queue seemed to allow, he went to his own confessor for advice. The experience of this much sought priest gives the person waiting in line a reason to remember that a spiritual guide still needs guidance.",
    before:"Nikodim of Belgorod has gathered recollections of the priest at a busy place of pilgrimage. A woman wants to describe her visions. At the same time the priest can see how many people are waiting for him to hear them.",
    bridge:"The advice Ioannikios receives requires him to learn something about the person in front of him. Before considering how the older priest learnt to listen, meet the child for whom getting to church was so difficult."
  },
  "theophil":{
    opening:"Feodor Sharonin came from Sevsk and worked as a blacksmith’s assistant at the Holy Mountains on the Donets. People knew him as Fedya. His monastic profession was secret, and even a reader looking for the monk Theophil in a contemporary account has to search the footnotes.",
    legacy:"He is remembered as a fool for Christ. Among the jokes his friends kept was a quite inaccurate form of address for a monk who came to see him. Years later it looked uncannily exact. Much of what we can recover of Theophil lies in the history of this friendship.",
    before:"Andrei Kovalevsky is writing about the confessor Ioannikios. In the infirmary in 1882 another man briefly takes over the story. Read down into the note for the name of the patient and the history of the title he gives his visitor.",
    bridge:"Two witnesses have something to tell us about Fedya’s smile. Before deciding what either could have seen, follow the curious name he used for his friend back to a time before the man was ordained."
  },
  "gemma":{
    opening:"Gemma Galgani grew up in Lucca, the daughter of a pharmacist. Her mother and her brother Gino died of tuberculosis. In the years of her own illness and recovery she turned with particular intensity to the Passion of Christ. She lived as a laywoman and left letters and an account of her early life.",
    legacy:"Asked to write about her spiritual experience, she could be disarmingly frank about the advice she received. One confessor’s comparison of love with learning to write puzzled her for a long time. The page on which she records that difficulty is itself a small part of the answer.",
    before:"Gemma is writing for a priest about conversations with an earlier confessor. She remembers the force of two desires, to love Jesus and to suffer. In the paragraph that follows she is trying to learn how to begin with the first.",
    bridge:"We have heard how little help Gemma found in the answer. There is a photograph of her manuscript. Looking closely at a word near the foot of the page gives us a way to try the confessor’s comparison for ourselves.",
    retelling:"Gemma remembers wanting intensely to love Jesus and to suffer. She asks her confessor to teach her to love. He has her consider how she learnt to read and write, by doing those very things. She is to learn to love by loving. The comparison leaves her at a loss about where to start. When she asks again, she gets the same answer."
  }
}
