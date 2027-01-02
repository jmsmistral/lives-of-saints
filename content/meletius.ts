import {s,webText,type Batch} from './batch.ts'
import {chapter,day} from './gregory-texts.ts'
import {fifth,nyssen,pg46} from './nyssa-texts.ts'
import type {Citation,GuidePart,Reading} from './model.ts'

const work='for-meletius'
const title='Funeral Oration on Meletius'
const sources={
  ymDeath:fifth(title,'Pp. 513–517. See the caution about note 6 on p. 515.'),
  ymWiki:s(title,nyssen,'Tr. William Moore. NPNF, second series, V. Wikisource transcription, including the notes.','https://en.wikisource.org/wiki/Nicene_and_Post-Nicene_Fathers%3A_Series_II/Volume_V/Oratorical_Works/Funeral_Oration_on_Meletius','Free','English',day),
  ymAudio:s(title,nyssen,'Read by a LibriVox Volunteer. Catalogue date 8 May 2015. One track, 24 min 24 s. Credited to William Moore.','https://librivox.org/funeral-oration-on-meletius-by-gregory-of-nyssa/','Free','English audio',day),
  ymGreg:s('A Funeral Oration for Meletius, Bishop of Antioch',nyssen,'English version and introduction by Richard McCambly, OCSO. Lectio-Divina.org. Oration on PDF pp. 9–14, with page and column references. See the note on the Greek edition on p. 8.','https://www.lectio-divina.org/images/nyssa/Funeral%20Oration%20for%20Bishop%20Meletius.pdf','Free','English',day),
  ymOration:pg46('Εἰς τὸν μέγαν Μελέτιον · Funeral Oration','Cols. 852–864.'),
  ymOrGr:s('Oratio funebris in Meletium Antiochiae episcopum',nyssen,'Searchable Greek from Patrologia Graeca 46 in Migne Reading Room. Check the last column against the scan.','https://mignereadingroom.org/PG/46/in_meletium/851-864','Free','Greek',day),
  ymCritical:s('Sermones · Pars I',nyssen,'Gregorii Nysseni opera IX. Gunterus Heil and others, eds. Brill, 1967. See the oration edited by Andreas Spira, pp. 441–457. CiNii Books catalogue.','https://ci.nii.ac.jp/ncid/BA04547840','Borrow','Greek',day),
  ymJacob:chapter('Genesis 50','genesis/50'),
  ymHigh:chapter('Hebrews 9','hebrews/9'),
  ymJoseph:chapter('Exodus 13','exodus/13'),
  ymBonds:chapter('Psalm 116','psalms/116'),
  ymSnare:chapter('Psalm 124','psalms/124')
}

const room='In Constantinople'
const home='What goes back to Antioch'
const silence='A voice and a hand'
const cortege='The procession'
const death:Citation=['nvAnti','The commemoration of 12 February · the council, the death and the oration']
const city:Citation=['nvExile','The competing bishops · Jennifer Barry, pp. 79–81','page=102']
const face:Citation=['ymOration','Eyes, mouth and the fingers of the right hand · col. 856','page=434']
const council:Citation=['nvLife','The eyes of the president of the council · lines 1513–1521, col. 1134','page=573']
const veil:Citation=['syAnchor','Going in first · Hebrews 6.19–20','66006019']
const ark:Citation=['ymHigh','Inside the sanctuary · Hebrews 9.3–7','66009003']
const procession:Citation=['nvSoz7','The grave · Sozomen VII.10',webText('deposited near the tomb of Babylas')]
function part(a:number,b:number,where:string,minutes:number,lead:string,cue:string,...references:Citation[]):Reading{
  return {source:'ymDeath',work,anchor:'page='+(parseInt(where)+20),local:['meletius',a-1,b-1],minutes,lead,cue,references,
    span:(a===b?'Section '+a:'Sections '+a+'–'+b)+' · '+(where.includes('–')?'pp. ':'p. ')+where}
}
const guide:GuidePart[]=[
  {movement:room,title:'The day we needed counsel',
    reading:part(1,3,'513–514',4,
      'Constantinople, 381. Bishops have gathered to settle matters of faith and government. Their president, Meletius of Antioch, has died. Gregory counts him in the company of the apostles. Listen for how quickly the preacher has to qualify the good news.',
      'Start with the increase in the apostles’ number. Read to the change of clothes. Our section numbers divide a continuous speech. In the older English, “conversation” can mean the way someone lives.',
      death,council,['avPhil','The two claims on Paul · Philippians 1.23–24','58001023']),
    pause:'Why would a man who has just heard several good speakers wish for the counsel of one in particular? What has their eloquence left undone?'},
  {movement:room,title:'Lend me a tear',
    reading:part(4,6,'514',4,
      'A lamp goes out, a ship sinks inside the harbour. The orator has described the scale of his loss. Now he names the very small thing he needs from the people in front of him.',
      'From the riches they came with to the two speakers Gregory calls Ephraim and Manasses. Hear the way he uses each half of one line of Paul.',
      ['nzBody','In earthen vessels · 2 Corinthians 4.7','55004007'],['scilLove','An exchange · Romans 12.15','53012015']),
    pause:'They had a wedding to celebrate. Who could return a tear that has to be freely shed? Keep the wreck in mind for [a different voyage](#/read/meletius-antioch-4).'},
  {movement:room,title:'Fingers that spoke',
    reading:part(7,9,'514',3,
      'The story of Job supplies all manner of ways a person can be hurt. Which of them will do for a whole Church? Watch an image of a body in pain give way to the memory of an actual face.',
      'Begin with the man from the East. Stay until Gregory tries to imagine breaking the news at Antioch. Mark what the hand used to do while the mouth was busy.',
      ['ngEast','Job’s goodness and the challenge · Job 1.1–12','22001001'],face),
    pause:'[A second Gregory](#/read/gregory-poems-27) remembers those eyes too. What does the poet tell you about the people who used to meet them?'},
  {movement:home,title:'A coffin in exchange',
    reading:part(10,11,'515',3,
      'The Church of Antioch is to receive a box. Gregory makes an inventory of its contents twice. Between the two lists he almost stops talking.',
      'Read from the question about the children through the permission to mourn. An ark is a chest. Follow the move from the chest that held the covenant to what a particular woman has put in this one.',
      ark,['nzVeil','How to write on a heart · 2 Corinthians 3.3','55003003'],['nzCup','Remembering the woman · Matthew 26.6–13','48026006']),
    pause:'He says there is only one thing left inside. What would you put on the list that the preacher has passed over? Who had to touch those bones?'},
  {movement:home,title:'A marriage with long absences',
    reading:part(12,14,'515–516',4,
      'For Gregory the bond between the bishop and the Church that loves him has the force of a marriage. His Antioch is so completely of one mind that every rival claimant looks like an intruder. See the note about Paulinus.',
      'Read the three departures and returns. When Gregory turns to the people in the room, ask which wedding they remember. Stop with the disciples handing on what they have received.',
      city,['bgCana','The water jars · John 2.6–7','51002006']),
    pause:'A city can have more than one memory. Would a Christian of Antioch attached to Paulinus know where to stand in this story?'},
  {movement:silence,title:'An empty mantle',
    reading:part(15,16,'516',3,
      'He would like to finish here, with a remembered voice still pouring out its wine. He asks instead for the women Jeremiah sends for when a community needs to learn how to weep.',
      'From the wish to end the speech to the Ninevites. Notice what is missing from each story of hope as it comes to his lips.',
      ['nzWindows','The women who know how to mourn · Jeremiah 9.16–17','30009016'],['perBanquet','The request for water · Luke 16.23–24','50016023'],['syChariot','Someone picks up the mantle · 2 Kings 2.11–13','12002011']),
    pause:'Meletius leaves no Elisha. In [another member’s account of the council](#/read/gregory-poems-28) we have already reached the question of succession. Could an election heal the wound the orator is describing?'},
  {movement:silence,title:'The right hand has forgotten us',
    reading:part(17,18,'516',2,
      'With no one to guide them through the flood, the mourners find themselves among the captives in Babylon. The tongue and the hand belong to the psalm. Whose do they become?',
      'Read the willows, then the change Gregory asks permission to make. Go back to the hand in the act of blessing in section 8.',
      ['nrLyre','Harps and a vow · Psalm 137.2–6','23137002'],['ymOration','The change of subject · col. 861','page=437']),
    pause:'He could have promised that he would never forget his friend. Why risk saying something that almost sounds like a reproach?'},
  {movement:silence,title:'What he thinks the dead man is doing',
    reading:part(19,20,'516–517',3,
      'There is a sudden change of tense. The man whose tongue has fallen silent has something to ask of God. Gregory goes from a sanctuary in which you cannot see the priest to a mountain where the ground itself is holy.',
      'From the request to wipe his eyes to the sandal of the soul. The bridegroom remains out of sight. Look for the people the priest takes with him into the sanctuary.',
      veil,['geGain','What it means to see face to face · 1 Corinthians 13.12','54013012'],['syEx3','Holy ground · Exodus 3.5','02003005']),
    pause:'He has just asked for help in weeping. Now he speaks as if he has wept too much. Which of his claims about Meletius could allow the tears and the confidence to be true at once?'},
  {movement:cortege,title:'The line of lamps',
    reading:part(21,23,'517',3,
      'A group is to travel home with the body. Gregory gives them a story to take with it. He has described the loss of one lamp. Now he wants the hearer to look as far as the eye will carry.',
      'Read the instructions to those carrying the bones to the Amen. Attend to all the different voices. At the very end Gregory gives the people who go home something to pour out for each other.',
      ['ymJoseph','Joseph’s bones travel · Exodus 13.19','02013019'],['nsArk','David and the ark · 2 Samuel 6.14','10006014'],procession),
    pause:'When the lamps have passed from view, what could a neighbour give to someone who stayed behind? Which of the things the preacher asks the travellers to tell would you pass on?'}
]

export const meletiusNotes:Record<number,[string,string,Citation[]]>={
  0:['Better for whom?','In prison Paul wants to depart and be with Christ but thinks that staying alive would be better for the people he loves. The preacher has divided those two claims between the living and the dead. Remember the second one when he speaks about the prayer of Meletius.\n\nIn the opening list the English gives athlete to athlete. A few words are out of place in the Greek of the older print. Read οἱ ἀθληταί with τὸν ἀθλητήν.',
    [['avPhil','To depart or to remain · Philippians 1.23–24','58001023'],['ymOration','The first four lines of the right column · 852','page=432'],death]],
  2:['A wedding song','An epithalamium is a song for a wedding. The English editors understand this as a memory of the installation of Gregory of Nazianzus as bishop of Constantinople. Hear [the new bishop on the same occasion](#/read/gregory-poems-27). He would like us to know that he was protesting.',
    [['ymDeath','An identification proposed in note 2 · p. 513','page=533'],council]],
  4:['Whose thirty days?','The numbers in the story of Jacob’s funeral are awkward here. Genesis gives the mourning of the Egyptians seventy days. Later Joseph keeps seven days of mourning on the far side of the Jordan. Thirty days would suit the mourning for Moses. Gregory is on firmer ground in describing the sorrow of outsiders as real.',
    [['ymOration','Thirty days and as many nights · col. 853','page=433'],['ymJacob','Egypt and the later halt · Genesis 50.3 and 10–11','01050003'],['syD34','The mourning of Israel · Deuteronomy 34.8','05034008']]],
  5:['A free mother','Jacob’s grandsons have become speakers at a fourth-century funeral. Abraham’s sons by two women have entered the story too. Paul reads those women as figures for two covenants. The orator borrows the distinction between the child of the free woman and the child of the slave to insist that everyone in his audience belongs. It is a troubling way of saying it, especially from [this preacher](#/read/ecclesiastes-iv-1).',
    [['nnGalFour','The two mothers · Galatians 4.22–28','56004022'],['ymDeath','The editors consider who had just spoken · p. 514','page=534']]],
  7:['A hand that spoke','The Greek gives the fingers a movement that goes with the blessing. Try to distinguish what Gregory says here from what he is going to say about [the same hand in the psalm](#/read/meletius-hand). The later calendar account has the bishop raise three fingers and then withdraw two. We cannot identify its particular occasion with what sounds here like a familiar gesture.',
    [face,council,death]],
  9:['The contents of a person','Hebrews distinguishes between the ark and the tent in which it stood. Gregory lets almost everything in the sanctuary find a place inside one man. In the English, “chapters” represents the κεφαλίδες, the capitals or heads of the pillars. The Greek in Migne has an incense vessel between these and the lampstand which you will look for in vain in this English.',
    [ark,['ymDeath','The objects and note 8, left column · p. 515','page=535'],['ymOration','The list at the foot of col. 856 · look for θυμιατήριον','page=434']]],
  10:['One widow, two women','First the woman who provided what was needed for a funeral. Then the woman in the Gospel who anointed Jesus. Hear the promise he made about telling her story. The orator keeps it for a woman whose name he never gives. The English editors identify her as Flacilla, wife of the emperor. It is worth noticing the difference between the memorial he promises and the identification the editors add. And now a whole city is a widow. Gregory has borrowed Rachel, but he has to change the person she has lost.',
    [['ymDeath','The identification in note 9, left column · p. 515','page=535'],['nzCup','The promise · Matthew 26.13','48026013'],['syJ31','The voice at Ramah · Jeremiah 31.15','30031015'],['ymOration','A woman’s generosity · col. 857','page=435']]],
  12:['Who is the intruder?','Nobody is named in this sentence. Note 6 on p. 515 of the English edition names Paulinus and Demophilus and describes both as Arians. Do not rely on that identification. Paulinus was a rival of Meletius at Antioch and a supporter of the Nicene faith. The position of Meletius himself had been questioned. Read the political account by Jennifer Barry, then the address Gregory of Nazianzus puts into his own mouth [after the death](#/read/gregory-poems-29). The metaphor of the faithful bride would hardly settle the matter between them.',
    [['ymDeath','The claim in note 6 and the qualification in note 7 · p. 515','page=535'],city,['nvSoz7','Paulinus’s objection to the ordination · Sozomen VII.3',webText('his presence gave rise to great contention')]]],
  13:['Water at Cana','The Gospel says the stone jars were there for Jewish purification. Jesus asks for them to be filled. Gregory’s decision to make them containers of heresy comes from his own quarrel about Christian teaching. Pay attention to what the comparison makes it possible for him to imply about Jews. It has no warrant in the detail he borrows.',
    [['bgCana','What goes into the jars and on whose instructions · John 2.6–7','51002006'],['ymOration','The wedding and the full cup · col. 860','page=436']]],
  14:['The other side of the gulf','In Jesus’ parable the man asking for water has had a lifetime to attend to a poor man at his gate. Gregory wants the thirst, the separation and the thought of relief coming from the very person on the far side of the gulf. He leaves the question of blame alone.',
    [['perBanquet','Lazarus and the rich man · Luke 16.19–26','50016023'],['ymGreg','The gulf · pp. 12–13','page=12']]],
  17:['An alteration','The person singing the psalm will accept the loss of the use of his right hand if he forgets Jerusalem. For a moment try saying the line with Meletius as the singer. Then let the right hand be his, and the person forgotten be you. “Us” is the way this translator understands the Greek. Set Richard McCambly’s rendering beside it. The hand and the mouth belong together as they did in [the act of blessing](#/read/for-meletius-3).',
    [['nrLyre','The vow · Psalm 137.5–6','23137005'],['ymOration','A change in the written words · col. 861','page=437'],['ymGreg','The change in the right hand · p. 13','page=13']]],
  18:['Who is asking for whom?','The rebuke to himself relies on an easy association between grieving and being a woman. How do you hear that from the man who asked his listeners for a tear?\n\nKeep three pictures in mind. The high priest takes the people’s failings into the sanctuary. In Hebrews Jesus goes in ahead of us. In Paul a person who can barely make things out will one day see face to face. By putting these together Gregory can say why the dead bishop has a better opportunity to speak for the living now than he ever had as president of a council. The claim exceeds anything the mourners can see.',
    [ark,veil,['geGain','The mirror · 1 Corinthians 13.12','54013012']]],
  19:['A sandal for the soul','The garments come from the story of the first couple leaving the garden. The man who can approach holy ground without shoes is Moses. Between the two is a difficult line. The Greek printed beside this passage speaks of a breaking of limbs or members, μελῶν. “Bonds” in the English fits the line from the psalm that follows it.',
    [['perEve','Clothes of skin · Genesis 3.21','01003021'],['ymOration','μελῶν and δεσμούς · col. 861','page=437'],['ymBonds','Death and release · Psalm 116.15–16','23116015'],['ymSnare','The escaped bird · Psalm 124.7','23124007'],['syEx3','The command to Moses · Exodus 3.5','02003005']]],
  20:['The bones on the road','Joseph asked his people to take his bones with them when God brought them up out of Egypt. Gregory has a description for them to take to Antioch too. Listen to the imperatives now. What we are hearing is the story he asks them to tell. There is no way to count the lamps or to tell how many people did what he describes. Read [what John Chrysostom makes of the time on the road](#/read/meletius-antioch-7) when he addresses the people at the other end of the journey.',
    [['ymJacob','An oath · Genesis 50.25','01050025'],['ymJoseph','Moses remembers · Exodus 13.19','02013019'],['ketPaul','What to say to one another · 1 Thessalonians 4.13–18','60004013']]],
  21:['The cloths','A cloth that has touched a body can be a relic. The English word “amulets” brings out the expectation of protection. Gregory gives no instructions and records no cure here. Compare the account of the cloths taken from Paul in Acts. On this occasion the people have to take pieces from the coverings of the dead man’s face. What do they believe a body can still give?',
    [['ymOration','σουδάρια and φυλακτήρια near the foot of col. 861','page=437'],['syActs19','Cloths and healing · Acts 19.12','52019012'],procession]],
  22:['Undiluted','The English editors have a frank disagreement with the orator about his use of Scripture. They also tell us that they are reading a different Greek word at the end. Migne prints a greater mixture where this version offers wine undiluted. The point of the toast in either case is that the speakers should keep nothing back from one another. Think how differently wine went round the room in [the sermon about money](#/read/ecclesiastes-iv-8).',
    [['nfWise','Who is to receive wine? Proverbs 31.6','24031006'],['nzFish','What wine does · Psalm 104.15','23104015'],['ymOration','The right column · 864','page=438'],['ymDeath','Notes 5–6 · p. 517','page=537']]]
}

export default {
  sources,
  books:{[work]:{title,by:nyssen,genre:'Own words',scope:'A funeral address · 5 printed pages',art:'nyssa',
    note:'A bishop used to make a small movement with his hand. In the middle of a psalm Gregory feels the loss of it all over again. Read [those few lines](#/read/meletius-hand) alone. Then give the whole speech a hearing, from its protest at the timing of the death to its last offer of a drink.',
    borrow:'For hearing the speech at a stretch try the volunteer recording. Keep the older English open, with its long sentences. Its historical notes can be wrong about the parties at Antioch. For a closer reading use the translation by Richard McCambly with Spira’s numbers and compare the two versions of the passage about the right hand.',
    editions:[
      ['ymDeath','The text here, printed in two columns with Moore’s notes. Start at p. 513.','page=533'],
      ['yrContents','The footnote at the end of the contents identifies the translator of the oration.','page=17'],
      ['ymAudio','For a first hearing · the whole address in one track.'],
      ['ymGreg','Read the version on pp. 9–14. The letters M and J in the text refer to the editions described on p. 8.','page=9'],
      ['ymWiki','A searchable copy of the English with links to the notes.'],
      ['nvMeletius','New Advent revises the older English. Begin with the questions about the face.',webText('Where is that sweet serenity of his eyes')],
      ['ymCritical','For Spira’s edition ask a library for GNO IX, Sermones I.'],
      ['ymOration','A Greek text with the Latin alongside it. Watch where it differs from the English translation.','page=432'],
      ['ymOrGr','Find the lines in Greek by searching, then check the scan.','PG46-852'],
      city
    ]}},
  guides:{[work]:guide},
  extras:{
    'meletius-hand':{person:'gregory-nyssa',title:'A small change to a psalm',
      reading:part(17,18,'516',2,
        'At a funeral in Constantinople the bishop of Nyssa has been asking where the hand that used to bless his people has gone. He begins to speak about a song the exiles in Babylon could not sing.',
        'Begin at the saying Gregory attributes to Jeremiah. At the willows, watch for his request to change one line. Stop when the voice is gone.',
        ['nrLyre','The song in exile · Psalm 137.2–6','23137002'],face),
      note:'He has given us as complete an account of an absence as he knows how to give. Try [the very next paragraph](#/read/for-meletius-8). What is the man who is gone doing now?'},
    'meletius-lamps':{person:'gregory-nyssa',title:'As far as the eye could reach',
      reading:part(21,23,'517',3,
        'Meletius of Antioch has died at the council in Constantinople. His body is going home. People who could not be there will want to know what happened. Gregory has instructions for the bearers.',
        'From the people carrying the bones to the last prayer. Follow the lights and the hands reaching for the cloths.',
        death,procession),
      note:'Compare [the space another Gregory gives the procession](#/read/gregory-poems-28). What does each writer make time to notice? And what happens [at the tomb in Antioch](#/read/meletius-antioch-1) some years later?'}
  }
} satisfies Batch
