import {pdfDownload, s,type Batch} from './batch.ts'
import type {Reading,GuidePart} from './model.ts'

const person='nino'
const book='kartli'
const by='Anonymous Georgian Life'
const title='Life of St. Nino'
const sub='The Conversion of King Mirian, and of all Georgia with him, by our holy and blessed Mother the Apostle Nino'
const wardrops='Marjory Wardrop and J. O. Wardrop'
const vol='Studia Biblica et Ecclesiastica V, part I. Oxford, Clarendon Press'
const geo='საქართველოს სამოთხე'
const editor='Gobron (Mikhail) Sabinin, ed.'
const sab='St Petersburg, 1882. National Science Library, Tbilisi State University.'
export const inWardrop=(part:string,author:string,details:string)=>s(part,author,details+' In '+wardrops+', '+title+'. '+vol+', 1900. Cornell copy at Internet Archive. PDF, 14 MB. Add 8 to printed pages.','https://archive.org/download/cu31924092344732/cu31924092344732.pdf','Free','English','2026-12-27')
const sources={
  nnWardPdf:s(title,by,sub+'. Tr. '+wardrops+'. '+vol+', 1900. Cornell copy at Internet Archive. PDF, 14 MB. Add 8 to printed pages. Introduction on pp. 3–6. Main text on pp. 7–58, followed by comparisons in Latin and English.','https://archive.org/download/cu31924092344732/cu31924092344732.pdf','Free','English','2026-12-27'),
  nnWard:s(title,wardrops,'Scan of the Oxford volume at Internet Archive. See the separate title page and the first page of the preface. The record gives a date for the series.','https://archive.org/details/cu31924092344732','Free','English','2026-12-27'),
  nnSecondPdf:s(title,by,'Tr. '+wardrops+'. '+vol+', collected volume dated 1903. Princeton Theological Seminary copy at Internet Archive. PDF, 19 MB. Add 10 to printed pages. Some lines, especially on pp. 53 and 57, are much clearer here.','https://archive.org/download/studiabiblicaess05univ/studiabiblicaess05univ.pdf','Free','English','2026-12-27'),
  nnSabPdf:pdfDownload(s(geo,editor,sab+' PDF download, 39 MB. The collection used by the Wardrops. Item 6. Plate on file page 130. For the Life add 12 to the printed page, 119–155.','https://openlibrary.ge/bitstream/123456789/6558/1/Sakartvelo%20samotkhe%20-1882.pdf','Free','Georgian','2026-12-27')),
  nnOpen:s(geo,editor,sab+' Record and link to scan.','https://openlibrary.ge/handle/123456789/6558','Free','Georgian','2026-12-27'),
  nnWBio:s('Wardrop Marjory Scott and John Oliver','Georgian Encyclopedia','Biographical notice on the translators and the collection at Oxford.','https://georgianencyclopedia.ge/en/form_eng/77','Free','English','2026-12-27')
}

const pages='7 7 7–9 9 9–10 10–12 12 12–14 14–15 15–16 16–17 17 17–18 18 18–19 19–21 21–22 22–23 23–24 24–25 26–27 27–28 28–29 29 29–30 30–31 31–32 32 32–33 33–34 34–35 35–36 36–37 37–38 38 38–39 39–40 40–41 41–42 42 42–43 43–44 44–45 45–46 46–47 47–49 49–50 50–51 51 51–53 53–54 54 54–55 55–56 56–57 57 57–58'.split(' ')
function visit(first:number,last:number,minutes:number,cue:string,lead?:string):Reading{
  const a=pages[first-1].split('–')[0], b=pages[last-1].split('–').at(-1)
  return {work:book,source:'nnWardPdf',span:a===b?'p. '+a:'pp. '+a+'–'+b,minutes,cue,lead,local:[book,first-1,last-1],anchor:'page='+(Number(a)+8)}
}

const first='Before the journey'
const road='On the road to Mtzkhet’ha'
const tunic='The robe and the garden'
const house='Nana and Mirian'
const church='In the place of the cedar'
const wood='At the crosses'
const letter='What the women wrote down'
const order:GuidePart[]=[
  {movement:first,title:'Who is going to write?',
    reading:visit(1,2,2,'Read the title and the day of the feast. Begin the story and go as far as the two orphans in Jerusalem.',
      'Kart’hli is Kartli in eastern Georgia. The town written Mtzkhet’ha is Mtskheta. Let the other names wait. One to mark now is Salome of Ujarma. If you have come from [the earlier story](#/read/nino), you are about to meet a woman who can ask the captive her name.'),
    pause:'At the beginning of a story that promises to tell how a king came to believe, whose faith is mentioned first? Keep a finger here for the last pages.'},
  {movement:first,title:'On the way to execution',
    reading:visit(3,4,4,'Begin when Zabulon arrives at court. Stop after his farewell at the river.',
      'Zabulon will be Nino’s father. The old account sends him to war against the Branji. The people about to be executed ask for baptism. No freedom of choice can be taken for granted with a sword so close.'),
    pause:'How does the prayer of the captives change as they approach the executioner? Listen for the fathers thinking of their children. What does their grief do to their captor?',
    skip:['kartli-4','Continue in Jerusalem with a prayer for Nino. Her parents have parted and she has been studying with a woman from Armenia.']},
  {movement:first,title:'What Nino learns to look for',
    reading:visit(5,6,6,'From the marriage arranged for Zabulon to the news about the distant town of Mtzkhet’ha.',
      'A parting in the name of God costs a child both her parents’ company. Listen for the change of scale when her teacher likens her to an eagle. Let the parents’ devotion leave room for their daughter’s loss. The story turns to the Passion. It puts collective guilt for Christ’s death on Jews. Read that accusation with the note here.'),
    pause:'Nino’s teacher imagines an eagle high enough to see a whole country at once. Which of all the objects in the Passion story catches the attention of the girl? What question might start her on her way?',
    skip:['kartli-4','Join Nino when she asks for permission to go. She has heard that the tunic of Christ reached Kartli.']},
  {movement:first,title:'A request to be sent',
    reading:visit(7,8,5,'From the visitor out of Ephesus to the flight of the community and its work in the wine-presses.',
      'Distinguish Elene, the queen whom Nino asks to visit, from Riphsime, the woman she meets. The king chooses a wife on the strength of a portrait. The convent has to leave its home.'),
    pause:'Who makes a decision about a life on somebody else’s behalf? Go back to Nino’s mother and her farewell. How many different ways of blessing a journey does the Life remember?'},
  {movement:first,title:'The woman who survived',
    reading:visit(9,10,5,'Read the letter to Trdat, the killing of the women who refuse him and the vision beside the bush. End with the voice addressing Nino.',
      'The letter is given to us by the storyteller. The emperor thinks he knows what love is. The women have very little room for speech. The word “martyred” covers an act of violence for which the man who ordered it bears responsibility.'),
    pause:'The smoke seems to hide the very place Nino longs to enter. Listen to her protest at being left. Does the voice answer her question about the death of her friends?',
    skip:['kartli-6','Leave the deaths and meet Nino after her escape, in the mountains.']},
  {movement:road,title:'What little she knows',
    reading:visit(11,14,5,'From the journey out of Armenia to the month in Urbnisi. Count the ten sayings inside the brackets.',
      'The brackets are the translators’. Several sayings on the scroll sound very familiar. They need not agree word for word with the Bible on your shelf. Listen first to Nino’s reasons for thinking the message has come to the wrong person.'),
    pause:'Which language gets her as far as the shepherds? Which does she use in Urbnisi? She has a commission to deliver swiftly. What does she do for a month on the way?'},
  {movement:road,title:'Waiting for the streets to clear',
    reading:visit(15,16,6,'Begin with the people going into town to buy and to worship. Stop when the storm has passed.',
      'Look at what moves and what stays still. Armaz, Gatzi and Gaim are names of gods. This is a Christian telling of the destruction of their images. It can show us something of the hopes and fears of the storyteller. Take care about inferring how others understood their worship.'),
    pause:'Nino asks two things of God that might seem to pull in opposite directions. When in the course of the storm can you first tell what becomes of the people whose prayer horrifies her?'},
  {movement:road,title:'A guest at two doors',
    reading:visit(17,18,5,'From the morning search through the birth of the gardener’s children.',
      'The royal household has an explanation of its own for the fate of the images. Then the scene narrows to one woman offering a stranger a home. You will meet two hosts here. Shroshana has the advantage of an interpreter. The second household is grieving its childlessness. What happens after a dream here is no practice to copy and no promise of children.'),
    pause:'Which woman learns that Nino is a captive? Which knows what to do about a pair of feet? The gardener’s wife seems to have known Nino for years. How long has she had?'},
  {movement:road,title:'A tent of thorns',
    reading:visit(19,19,3,'From the end of the nine months through the expedition against the Greeks.',
      'The Life moves between the time of the story and the present of someone who knows the city. Find where the altar is as the author writes. Then take a walk with Nino to the Jewish quarter. An all-night vigil belongs to the account of her life, with no expectation that we keep her hours.'),
    pause:'What company does she need in order to stay up and pray? For which part of her search does she go out into the street? Consider asking somebody nearby about a name or a place you have taken for granted.'},
  {movement:tunic,title:'The first change of speaker',
    reading:visit(20,20,4,'Read the account headed with the name of the priest Abiat’har. Stop at his prayer and the mention of miracles.',
      'Abiat’har is Jewish. A Christian writer puts into his hands a letter from Antioch that makes the loss of land and temple a punishment for the death of Jesus. The writer has given Jewish people a part in a Christian argument about them. We have no warrant here for treating these as their own words.'),
    pause:'Listen beyond the letter. What did Abiat’har want Nino to tell him about the Son of God? Which books did she have to know by heart in order to answer him?',
    skip:['kartli-12','Leave the accusations in the letter and in the Passion narrative. Return for the burial of the tunic.']},
  {movement:tunic,title:'The reach of a hammer blow',
    reading:visit(21,22,4,'From Abiat’har’s second heading through the words of the mother of Eliozi.',
      'The Magi come into the story by way of a rumour about an invasion. The first person to understand the meaning of the Crucifixion is a woman hundreds of miles away. In the Life her last words are an accusation against her own people.'),
    pause:'Who is Eliozi to the person telling this story? Try to answer from the end of one page and the beginning of the next. How far can this imaginative account of a family take us as history?',
    skip:['kartli-12','Meet Eliozi on his return from Jerusalem.']},
  {movement:tunic,title:'Too dear to give up',
    reading:visit(23,24,3,'Begin with the casting of lots. Stop at the bridge of the Magi.',
      'A sister and a brother meet after a long journey. The woman dies in the act of greeting him. Keep her distinct from the daughter of Abiat’har, who is going to have a good deal to say.'),
    pause:'Count the answers to the question of where the robe lies. One has to do with trees, one with a bridge. How would you look for a place if the only directions you had were what you might hear there?'},
  {movement:tunic,title:'Who can interpret a dream?',
    reading:visit(25,26,4,'From the first flight of the birds to the opposition of Queen Nana.',
      'Here the disciple has to help her teacher understand something. In Sidonia’s speech, the gathering of the nations is made to depend upon the supposed disgrace of the Jews. There is also a threatened stoning.'),
    pause:'Jerusalem becomes a bird too. Where is there room for all those other birds? When the king comes to choose a site for his church, listen for the morning sound of this garden.',
    skip:['kartli-14','Go to the boy and his mother. In a dream Nino has seen birds bathe in a river and gather in a garden.']},
  {movement:house,title:'A place on the cloth',
    reading:visit(27,28,4,'From Nino’s life of prayer to the last person to teach Queen Nana.',
      'The bramble bush is by now a very public place. One woman comes from door to door. The other sends people. Look for the hour at which they find Nino. A child’s illness comes first. Both accounts of healing are acts of testimony. Neither gives us grounds to delay care or blame someone when there is no cure.'),
    pause:'What happens in the very spot where Nino has been praying? Notice how the boy’s mother is described before she needs help. Which of the two women is said to become Nino’s friend?'},
  {movement:house,title:'An offer the king can understand',
    reading:visit(29,30,4,'Begin with Mirian questioning Nana. Read through his command to the healer.',
      'Nebrot’hi is Nimrod. Put the prophecy in the book attributed to him beside the king’s very practical offer of a place and an income. The patient this time is a relative of the royal couple.'),
    pause:'How much of the story of Christ can the king take in without changing sides? Try to name the one thing he will not allow this foreigner to do in return for a home.'},
  {movement:house,title:'The king’s need',
    reading:visit(31,31,3,'Read Nino’s reply and the account of the Persian prince in the garden.',
      'Listen for a prayer addressed to someone who is there in the room. This is an account of deliverance from an evil spirit. The narrative cannot tell us what a person with similar signs is suffering from today.'),
    pause:'The king has asked her to cure his kinsman. How far does Nino take the king himself, up into the sky and down to the bottom of the sea, before she agrees to help? What does she want for him?'},
  {movement:house,title:'Show me the world again',
    reading:visit(32,33,5,'Begin with the heading in Sidonia’s name. Stop when Mirian tells the people whom to praise.',
      'There is a threat against Nana’s life here. By the end of the passage even the king has lost sight of his companions. Notice the scruple that enters into his prayer. He does not know how far the darkness extends.'),
    pause:'At the beginning Mirian knows how everybody else ought to see. Listen now to how tentatively he speaks about his own sight. What would it mean for the ordinary world, unchanged, to come back as an answer to prayer?',
    skip:['kartli-18','Continue with Nana coming out to meet the king after his prayer on the mountain.']},
  {movement:house,title:'While the stranger is at prayer',
    reading:visit(34,35,3,'From the royal welcome through the choice of a building site.',
      'Sidonia has told us things that happened when the king was alone. Now listen for the first person plural. For a moment you know exactly where the speaker is standing.'),
    pause:'How many people could already say “we” when the king arrived? And how does the place where they were keeping the evening hour figure in the plans for a church?'},
  {movement:church,title:'The town has gone to sleep',
    reading:visit(36,37,4,'From the carpenters at work to the women with the swordsmen closing in. End when the speaker calls Nino an apostle.',
      'This night holds two terrible visions, including a threat to kill every Jew. Listen carefully to Nino’s first words to the women about their sleeping neighbours. The charge about sacrificed children belongs to her interpretation in the Life.'),
    pause:'What can the women still do together once the lifting machinery has failed? The narrative calls their fear real and the people safe. What is the smallest action by which they could take Nino at her word?',
    skip:['kartli-20','Pass the two visions and return to the women beside the pillar as the night ends.']},
  {movement:church,title:'Two women rise from the ground',
    reading:visit(38,39,4,'From Nino’s challenge to the apparition through the completion of the church.',
      'Nino has a very down-to-earth question about travelling time. The column that seems to move between heaven and earth comes at last to rest where the cedar grew.'),
    pause:'Who else is awake to see Nino fall on her face? Put the movement of the column beside the movements of the two women. What does it mean that they stand up together?'},
  {movement:church,title:'Where the river divides people',
    reading:visit(40,41,4,'Begin before Constantine. Stop at the closing remark about P’heroz and his people.',
      'The account rejoices in the haste to be baptized. Read the details of rank, reward and royal command slowly. Bishop Ioane, the priests and deacons have arrived. Watch where the king and the queen are placed in relation to them.'),
    pause:'Who gets the name of their class attached to the place of their baptism? Whose desire to be baptized can you discern from the crowd? And who can obey the king and still refuse?'},
  {movement:church,title:'Someone else has the nails',
    reading:visit(42,43,4,'Read from the request for a piece of the cross through Nino’s confession of faith.',
      'Mirian thinks the capital has been slighted. He has to ask the Jewish community to tell him its story again. Even as he gives thanks for the gift his words diminish the people through whose hands it has come.'),
    pause:'Does he ever get to see the garment? Find the name David in Nino’s prayer. What history is involved in being born of his line?'},
  {movement:wood,title:'A tree the animals know',
    reading:visit(44,45,5,'From the account of the tree to the report from Budi.',
      'A different tree now. Watch it through the changes of the season. The dates belong to this account of making the crosses. There is one tree, then three crosses and a sign which sends people off in different directions.'),
    pause:'Who first finds healing here? What difference does it make that the storyteller lets the reader see this tree alive and in leaf before anyone knows what it will be used for?'},
  {movement:wood,title:'What to do with a stone',
    reading:visit(46,47,5,'From Nino’s instructions about the crosses through Rev’s vow and the healing of his child.',
      'Budi will return in the story of the burial. At the stream notice what Nino does with her hand before she asks the bishop to bless the stone.'),
    pause:'The people hear that heaven is open above a hill. It takes a father frightened for his child to think of putting a roof there. What does he undertake to do once, and what does he go on doing?'},
  {movement:wood,title:'From a distance',
    reading:visit(48,48,3,'Read from the blind young man to the praise of the Trinity before the next heading.',
      'The series of healings includes the death of a small boy and his return to life. People try to tell the mother when to go home. This account can be especially hard to read after a bereavement.'),
    pause:'Some petitioners are a long way from the cross. Why might a narrator who has spent so much time describing particular places also wish us to know that?',
    skip:['kartli-26','Go to the arrival of the deacon and the letters from abroad.']},
  {movement:letter,title:'The governor’s sword',
    reading:visit(49,50,4,'From the heading about the two letters to the baptism of Queen Suji and her household.',
      'Nino and the king disagree. Read the account right through the taxing of people who decline baptism. The language about the mountain people is itself an act of contempt. There is a gap of generations under the word “last”.'),
    pause:'Mark the exact point where the person holding the sword changes. Who actually pays a price for refusing to follow the king? Is it possible to tell what Nino did when the governor drew it?',
    skip:['kartli-27','Meet Queen Suji in her new role as a messenger.']},
  {movement:letter,title:'What the letter asks for',
    reading:visit(51,52,4,'Read Nino’s letter and the story of its delivery. Stop with the king in tears.',
      'A request for care at the end of a life has to cross a river. The Life compares Suji with Peter. Take the story as a confession of faith, never as a reason to go into dangerous water.'),
    pause:'Nino has sent the king news of another queen. What does she make sure he knows about the very person he will see standing before him with the letter?'},
  {movement:letter,title:'The paper and the hem',
    reading:visit(53,54,5,'Begin with the bishop’s errand. Stop after the building of the church in Budi.',
      'At last we reach the circumstances in which the book says it came to be written. Return to the [first lines](#/read/kartli-1). There are two women with writing materials here. Listen for the future readers for whom Nino agrees to speak.'),
    pause:'The women want to hear about her life. Whose faith does Nino want their children to know about? When the crowd can no longer be addressed, how does the book let her will for her burial be heard?'},
  {movement:letter,title:'A son sent home',
    reading:visit(55,56,3,'From Mirian’s work after Nino’s burial to his last request of Nana.',
      'The two kings speak a common language in this coda. Each remembers having been held prisoner. One of them has the power to release an actual captive.'),
    pause:'Why might the place where Nino lies need protection precisely because it was the place she wanted? What part of a royal treasury will Mirian put at her disposal?'},
  {movement:letter,title:'The crown and the cross',
    reading:visit(57,57,3,'Read the king’s address to Bakar and the last two paragraphs. Stop before the Latin account by Rufinus.',
      'The same king who has just spoken of being freed gives his son a command of terrible cruelty towards people who worship fire. Read it beside [Nino’s answer](#/read/kartli-26) when Mirian first proposed violence.'),
    pause:'By what route does the crown reach Bakar’s head? What would the cross from which he receives it require him to refuse? For an earlier ending, read [the request to Constantine](#/read/nino-rufinus).',
    skip:['nino-rufinus','Leave Mirian’s injunction unread. Bakar receives the crown. Return to the end of the earlier account.']}
]

export default {
  sources,
  art:{
    nnPlate:{file:'nino-sabinin.jpg',size:[1118,1485],title:'Saint Nino, Equal of the Apostles',maker:'Mikhail Sabinin',date:'1882',collection:'Sakartvelos Samotkhe, plate facing p. 119 · via Wikimedia Commons',licence:'Public domain',url:'https://commons.wikimedia.org/wiki/File:Sabinin._St._Nino._1882.jpg',checked:'2026-12-27',alt:'A long scroll unrolls from Nino’s hand. The arms of the cross in her other hand bow down. At her feet, churches on opposite sides of a dark landscape.'}
  },
  books:{
    [book]:{title,by,genre:'Life',art:'nnPlate',scope:'Whole narrative · pp. 7–58 in the Wardrops’ translation from Georgian',
      note:'Choose this for the voices of the women. In one place the woman who has to be carried in is soon on her feet asking questions. In another, an entire army seems to be on its way before a woman notices how little time it has had to get there. Take a few pages at a time. The spelling of names is a first difficulty. Some of what the Life says about Jews and other neighbours is harder still.',
      borrow:'For a first evening, begin with [the two hosts](#/read/kartli-8) and stay for the bramble bush. Then go to the beginning. Look for the names the narrator gives to people who could testify to what happened, even to what no one else could see.',
      editions:[
        ['nnWardPdf','Read the Life here. For variants use this scan and look for A.V. in the notes. Latin and Armenian comparisons follow the text.','page=15'],
        ['nnSecondPdf','The same translation in another copy. Especially useful for the two requests at the end of Mirian’s life.','page=67'],
        ['nnWard','The Cornell scan in a page viewer. Use printed page 7 to begin the narrative.'],
        ['nnSabPdf','Turn to the engraved Nino with the cross and scroll, and the beginning on p. 119 opposite. Georgian edition used for the translation.','page=130'],
        ['nnOpen','Catalogue of the Georgian collection. See the sixth entry in the table of contents.']
      ]},
  },
  guides:{[book]:order},
  extras:{
    'nino-anastos':{person,title:'As if they had known one another for years',note:'One person has an interpreter. The other has water, oil, bread and wine. Look for the order in which the guest is welcomed and the hosts come to have a need of their own.',reading:visit(18,18,3,'Read from the visit from court on p. 22 to the secret disciples on p. 23.')},
    'nino-vine':{person,title:'A roof for the wakeful',note:'The words about an archbishop’s church date the act of telling the story to a time when the tent has long gone. Try picturing how somebody standing at that altar might hear this paragraph.',reading:visit(19,19,3,'On p. 23 begin when Nino leaves the house after nine months. End on p. 24 with the expedition.')},
    'nino-nana':{person,title:'A friend for the queen',note:'The narrator uses several different words for where Nino lives. What would each have suggested to the people who had to get a couch in there? Stay past the cure. It takes three people to answer Nana’s questions.',reading:visit(28,28,2,'On p. 32 read from the illness of Queen Nana until she knows the true God.')},
    'nino-sidonia':{person,title:'Almost dawn',note:'There are moments in this night for which Sidonia presents herself as the only other human witness. Listen for the first person singular and for the place it gives way to a plural.',reading:visit(38,38,2,'Start on p. 40 where Nino turns to face the army in the vision. Stop when the pillar comes to rest on p. 41.')},
    'nino-salome':{person,title:'Writing materials',note:'Read the two women’s question and Nino’s reason for answering. Then open [the first paragraph](#/read/kartli-1) again. What happened to one of the writers?',reading:visit(53,53,3,'From the attempt to send the bishop for Nino on p. 54 to the request about Jacob on p. 55.')}
  }
} satisfies Batch
