import {source as s, type Sources, type Book, type Person, type Pair, type Art} from './model.ts'
import {pdfDownload} from './batch.ts'

const wiki = 'https://en.wikisource.org/wiki/Nicene_and_Post-Nicene_Fathers:_Series_II/Volume_IV/Life_of_Antony'
const oca = 'Orthodox Church in America'
const ancient = 'Nicene and Post-Nicene Fathers, second series, IV (1892)'
export const sources: Sources = {
  ell: s('Life of St Anthony', 'Athanasius of Alexandria', 'Tr. H. Ellershaw, '+ancient+'. Revised for New Advent by Kevin Knight.', 'https://www.newadvent.org/fathers/2811.htm'),
  ellOriginal: s('Life of Antony', 'Athanasius of Alexandria', 'Tr. H. Ellershaw, '+ancient+'. Wikisource transcription. Here the numbers are sections, not the forty-four web chapters.', wiki+'/Vita_Antoni'),
  ellPreface: s('Life of Antony · Preface', 'Athanasius of Alexandria', 'Tr. H. Ellershaw, '+ancient+'. Wikisource, including the textual note on the attendant.', wiki+'/Vita_Antoni/Preface'),
  ellIntro: s('Introduction to Vita S. Antoni', 'Editors of the Athanasius volume', ancient+'. An older account of the evidence for authorship, with credit to the translator.', wiki+'/Introduction'),
  gregg: s('Athanasius: The Life of Antony and the Letter to Marcellinus', 'Athanasius of Alexandria', 'Tr. Robert C. Gregg, Classics of Western Spirituality. 166 pp. SVS Press bookshop.', 'https://svspress.com/athanasius-the-life-of-antony-and-the-letter-to-marcellinus/', 'Purchase'),
  anoca: s('Venerable and God-bearing Father Anthony the Great', oca, 'Lives of the Saints, 17 January', 'https://www.oca.org/saints/lives/2026/01/17/100216-venerable-and-god-bearing-father-anthony-the-great'),
  anusc: s('Memorial of Saint Anthony, Abbot', 'US Conference of Catholic Bishops', 'Lectionary, 17 January 2025', 'https://bible.usccb.org/bible/readings/011725.cfm'),
  well: s('Venerable Moses the Ethiopian of Scete', oca, 'Lives of the Saints, 28 August. Short calendar Life.', 'https://www.oca.org/saints/lives/2026/08/28/102414-venerable-moses-the-ethiopian-of-scete'),
  mosDates: s('Saint Moses the Black', 'Holy Trinity Orthodox Church, Rahway', 'Parish life of the saint, 28 August.', 'https://www.orthodoxrahway.org/saints/saint-moses-the-black/', 'Free', 'English', '2026-12-29'),
  mosRegnault: pdfDownload(s('Moses the Black, Saint', 'Lucien Regnault', 'The Coptic Encyclopedia, 1681a–1681b. Claremont Colleges Digital Library. PDF.', 'https://ccdl.claremont.edu/digital/api/collection/cce/id/1396/download', 'Free', 'English', '2026-12-29')),
  laus: s('The Lausiac History', 'Palladius of Helenopolis', 'Tr. W. K. Lowther Clarke, SPCK, 1918. Roger Pearse’s transcription.', 'https://www.tertullian.org/fathers/palladius_lausiac_02_text.htm'),
  lausWort:s('The Lausiac History','Palladius of Aspuna','Ed. and tr. John Wortley. Cistercian Studies 252. Cistercian Publications, Liturgical Press, 2015. Paperback, 176 pp. ISBN 9780879072520.','https://litpress.org/Products/CS252P/The-Lausiac-History','Purchase','English','2026-12-28'),
  lausWortSample:s('The Lausiac History · opening pages','Palladius of Aspuna','John Wortley’s translation from G. J. M. Bartelink’s edition. Publisher’s sample. Contents, introduction, note on the text and translation through printed p. 9.','https://litpress.org/Products/GetSample/CS252P/9780879072520','Preview','English','2026-12-28'),
  lausIntro: s('The Lausiac History · Introduction', 'W. K. Lowther Clarke', 'SPCK, 1918. On Palladius, his travels and the date and transmission of his book.', 'https://www.tertullian.org/fathers/palladius_lausiac_01_intro.htm'),
  ward: s('The Sayings of the Desert Fathers', 'The alphabetical collection', 'Tr. Benedicta Ward. 269 pp. ISBN 978-0-879-07959-8. SVS Press bookshop.', 'https://svspress.com/the-sayings-of-the-desert-fathers/', 'Purchase')
}
export const books: Record<string, Book> = {
  'life-of-antony': {
    title: 'Life of St Anthony', by: 'Athanasius of Alexandria', genre: 'Life', art: 'blessing',
    scope: 'Complete Life · 94 sections · about 2½ hours',
    note: 'Read the whole letter if you are curious about solitude. The long stretch of teaching in the middle can sound remote until you ask which fears a young monk might bring to his elder. Keep a finger in the prologue. Who, by the end, has been given the job of telling the story?',
    borrow: 'For a first encounter with the desert, choose Gregg’s paired volume. Read the letter on the Psalms after you have heard Antony sing in the fort.',
    editions: [['ell','The reference edition for this guide. Search for a numbered section under its heading. New Advent modernises some wording and places Bible references in the text.'],
      ['ellOriginal','Read the original English version here or consult its notes at Wikisource. Our reading copy omits footnotes and divides long paragraphs.'],
      ['gregg','Another translation for a paper copy. The companion letter explains how to make the words of a psalm one’s own. Our stops follow Ellershaw.'],
      ['anVivian','To hear the story twice. Vivian and Athanassakis translate the Coptic Life and the Greek Life, with help from Greer. Read the introduction on how the two are related. The volume also brings in the voices of John of Schmun and Serapion of Thmuis.']]
  },
  'lausiac-history': {
    title: 'The Lausiac History', by: 'Palladius of Helenopolis', genre:'Testimony',
    scope: 'Collection · 71 chapters · begin with XIX',
    note: 'For readers who would like to meet the people on either side of a monastery wall. Palladius moved among the monks of Egypt, but he also passes on stories. Look for the change from what he saw to what people said. Read XIX on Moses, then XX on Paul, whose counting of prayers gets a wonderfully awkward answer.',
    editions: [['laus','For a free complete reading use Clarke. The contents at the head of the page lead to numbered chapters. In XIX you can follow the encounter at the well across sections 8–11.'],['lausWort','For a copy to keep I would choose Wortley. Look under Palladius of Aspuna, the same author by another see. The opening of chapter 19 is on p. 47, under Moses the Ethiopian.'],['lausWortSample','The contents on p. viii locate the chapter. For the reason why two copies can tell rather different stories, turn to A Brief Note on the Text, PDF p. 23. The sample ends before Moses.','page=8'],['mosHar','For XIX alone, Harland adapts Clarke and follows it with two of the sayings. Compare the words chosen for Moses’ position in the household at the very beginning.']]
  },
  sayings: {
    title: 'The Sayings of the Desert Fathers', by: 'The alphabetical collection', genre:'Testimony',
    scope: 'Alphabetical by Greek name · 123 pieces in English here',
    note:'A book for a reader who wants to hear questions as well as answers. The austerity of a reply can be disconcerting. Try reading several encounters under one name before deciding what an elder meant for one particular visitor. Keep the longer narratives in Palladius to hand. For a first evening, try Antony 1–3, Moses 2 and Poemen 91–93. Our free English selection gives every saying under Antony, Moses, Sarah and Syncletica in the 1864 printing, with a stretch under Poemen. Read Isaac of Thebes and Ammonas beside the two stories in Dorotheos.',
    borrow:'Choose Benedicta Ward for a single volume to carry. If you want to follow the questions about the text, ask for Tim Vivian’s two volumes. The numbering and the number of pieces for each name can vary.',
    editions:[['ward','Choose Ward for its compact alphabetical arrangement. The bookshop describes the volume. It does not offer the full text.'],
      ['apophVivian','Tim Vivian in two volumes for the Greek setting, other readings of the text and an extensive glossary.'],
      ['apophSecond','If you already have the first, this is the volume from theta to omega. Look here for Moses, Poemen, Sarah and Syncletica.'],
      ['sayingsOriginal','Greek and facing Latin. The file is large. Use the printed columns, two per page.']]
  }
}
export const art: Record<string, Art> = {
  wilderness: {
    file:'wilderness.jpg',size:[1183,1620], title:'Saint Anthony the Abbot in the Wilderness', maker:'Sano di Pietro', date:'c. 1440',
    collection:'The Metropolitan Museum of Art, New York · Robert Lehman Collection, 1975 · 1975.1.27',
    licence:'Public domain · The Met Open Access', url:'https://www.metmuseum.org/art/collection/search/458967', checked:'2026-12-26',
    alt:'An elderly Antony, his halo bright against the hillside, draws back on a winding road. Behind him the sky is streaked with gold.'
  },
  blessing: {
    file:'blessing.jpg',size:[1200,1641], title:'Saint Anthony Leaving His Monastery', maker:'Master of the Osservanza', date:'c. 1430–35',
    collection:'National Gallery of Art, Washington · Samuel H. Kress Collection',
    licence:'Public domain · NGA Open Access', url:'https://www.nga.gov/artworks/41631-saint-anthony-leaving-his-monastery', checked:'2026-12-26',
    alt:'A young Antony bows on the steps as an older monk raises a hand in blessing.'
  },
  nile: {
    file:'420448.jpg',size:[1600,878], title:'View on the Nile near Cairo', maker:'Thomas Seddon', date:'c. 1855',
    collection:'The Metropolitan Museum of Art, New York · Purchase, Brooke Russell Astor Bequest, 2013 · 2013.75',
    licence:'Public domain · The Met Open Access', url:'https://www.metmuseum.org/art/collection/search/420448', checked:'2026-12-26',
    alt:'Boats and palm trees reflected in the Nile. A much later view of the river in Palladius’s story of Moses.'
  }
}
export const people: Person[] = [
  {
    id:'antony', name:'Antony of Egypt', aliases:['Anthony the Great','Anthony the Abbot','Antony the Great','Antonius','Ἀντώνιος'],
    dates:'c. 251–356', place:'Egypt', century:4, region:'North Africa', setting:'Early', states:['Hermit','Monastic'], themes:['Attention','Manual labour','Prayer','Discernment','Silence','Hospitality'],
    recognition:[['Catholic','anusc','Latin Church in the United States · 17 January'],['Eastern Orthodox','anoca','Orthodox Church in America · 17 January']],
    art:'wilderness', extended:true, title:'Learning from his neighbours',
    scene:'Before Antony went into the desert, he went visiting. In one neighbour he noticed a freedom from anger. In another, a gift for prayer. Athanasius compares him to a bee, gathering a little from each.',
    question:'Which gift could none of his teachers have shown him alone?',
    reading:{source:'ell',span:'Sections 3–4',lead:'Antony and his sister have lost both parents. In section 2 he kept back a little money for her. Notice where each of them goes.',cue:'Begin at “His early ascetic life”. Stop when the villagers welcome Antony as a son or a brother, just before section 5.',minutes:4,anchor:':~:text=His%20early%20ascetic%20life',local:['ell',3,4]},
    moment:'Antony goes out looking for an example. He discovers that the people he admires love one another. By the end of the paragraph they have made a place in that affection for him.',
    sections:[
      ['A son or a brother',
       'Try reading the list in section 4 aloud. You can keep the same rhythm almost to the end. One man keeps watch, another studies. Then the sentence needs a plural. All of them love Christ, and they love one another.',
       'A man could go home and try to keep a vigil on his own. How would he go home and practise mutual love? Look at the last line. While Antony has been watching these people, they have been watching him. Some have come to regard him as a son, others as a brother. He has acquired relatives.'],
      ['The sister who disappears',
       'There is a difficulty in taking pleasure in this new family. Antony has just lost both parents. Still very young, he has inherited land and responsibility for a little sister. Twice he hears the Gospel in church as if addressed to him. The first time he keeps something back for her. The second time he gives that away too. He entrusts her to women living a consecrated life. We hear nothing of what she wanted.',
       'Keep her place in the story. In section 54, as people welcome the ageing Antony back from the mountain, he sees her again. She has grown old and leads other women. There was another school of holiness in this family. We have a book about only one of them.'],
      ['Bread on the road',
       'Antony works with his hands, buying bread and giving some of his earnings away. As he moves further into solitude, somebody else has to bring the bread. An acquaintance finds him badly hurt among the tombs. Loaves are let down into a deserted fort. Travellers bring food to the mountain.',
       'By section 50 Antony has noticed what a journey the monks are making on his account. He asks for tools and grain. The little plot that is to save his friends the trouble of visiting soon has vegetables growing on it to refresh the visitors. His desire to be alone has taught him something about the length of a road.',
       'What if the grace of Christ can pass between people in this almost embarrassingly material way? A man learns to pray in secret. A traveller gets something to eat. Athanasius sees Christ at work even in the long struggle with desire (section 5). It is a large claim. No inventory of the garden could prove it. The garden does give us somewhere to look for what that claim would mean.'],
      ['A bishop writes in a hurry',
       'Athanasius, bishop of Alexandria, answers monks abroad who want to imitate Antony. In the prologue the sailing season is closing and the carrier is waiting. The bishop has met Antony, yet he asks his readers to question other travellers too. Even the line about who used to pour water over Antony’s hands differs between manuscripts.',
       'The bishop wants his readers to trust Christ in the face of the powers they fear. He describes attacks by demons and gives Antony a long address on how to judge them. Read the warning about pride in remarkable gifts alongside the remarkable events. The dangers and deprivations of this desert belong to the story. They would make a perilous rule for somebody else.'],
      ['A man alone with a neighbour',
       'Now put down the bishop’s book. We have [seven letters](#/books/antony-letters) under Antony’s name, written or dictated if they are his. Jerome knew of seven by the end of the fourth century. He even mentions one addressed to the people of Arsinoe. The second in this Latin collection greets the women and men who live there.',
       'Halfway through, a man sits alone. [He is judging his neighbour](#/read/antony-thief) with considerable satisfaction. It is all the easier because the neighbour is nowhere near him. Meanwhile somebody has got into his house. Everything he owns is being moved about.',
       'I know the pleasure of such a trial. I can make a very good case, even imagine the generous terms on which I would settle. Where would I look for the theft? A few lines on, the letter asks us to picture [a head talking to its feet](#/read/antony-heirs). What has been taken from me is the knowledge that I need the person I am trying.',
       'The reason the letter gives goes very deep. We belong to one another because Christ has come looking for the injured members of his own body. Suppose that were true. When my feet carry me round to see my neighbour, how much of the journey is mine? Try the thought against [the last few lines about hands and feet](#/read/antony-hands) in the first letter. The writer thinks a part of the resurrection can happen here.']
    ],
    response:'Think of a quality in someone that you can describe only by naming a second person. Who becomes a little less afraid in their company?',
    evidence:[['ell','Prologue, sections 1–5, 8, 12–14, 38, 49–50, 54 and 94. The household, conflicts, journeys and teaching.'],['ellPreface','Final note on the variant reading about the attendant.'],['ellIntro','Opening discussion of attribution and date. The introduction belongs to the nineteenth-century edition.'],
      ['anJerome','On Illustrious Men 88. Seven letters and the people of Arsinoe. No autograph is before us.'],
      ['anPappas','Tikhon Pino, I–II, on the two Lives, the letters and the question of dictation. See IV before attributing a rule to Antony.'],
      ['anMigne','I.6, cols. 980–981. What the hands and feet may receive already.','page=497'],
      ['anMigne','II.5, cols. 983–984. The empty room and the thief.','page=499'],
      ['anMigne','II.9, col. 986. The head, the feet and the origin of love.','page=500'],
      ['anFirst','Brooks Hedstrom, chapter 3. The different parts Antony plays in the stories of others.']],
    books:['life-of-antony','sayings','antony-letters','desert-ascetics'], deeper:['life-of-antony','Return to the prologue and read on through the closed door of the fort. Who wants a pattern to follow, and who carries the food?'],
    next:['moses','Another man in the Egyptian desert notices the journey somebody else has to make. This time it is for water.']
  },
  {
    id:'moses', name:'Moses of Scetis', aliases:['Moses the Black','Moses the Ethiopian','Moses the Robber','Moses of Scete','Abba Moses','Murin'],
    place:'Scetis, Egypt', dates:'c. 330–c. 405', century:4, setting:'Early', region:'North Africa', states:['Monastic','Priest','Convert'],themes:['Repentance','Manual labour','Confession','Mercy','Prayer','Discernment','Fasting'],
    recognition:[['Eastern Orthodox','well','Orthodox Church in America · 28 August'],['Catholic','mci','Byzantine Catholic Church of Pittsburgh · 28 August']],
    discovery:'The story usually told about a robber changing his life leaves out the long interval when he could change his conduct more readily than his dreams.',
    art:'nile', extended:true, title:'The distance to the well',
    scene:'At night Moses went round the cells of the older monks. He took their water pots away, filled them and brought them back. In the morning someone coming to draw water found Moses himself lying at the well.',
    question:'What could an elder give a man who was determined to go on struggling?',
    reading:{source:'well',span:'The water jars and the well',minutes:2,cue:'Begin at “Saint Moses drove himself to additional labors”. Stop when the elder sends him back to his cell in peace. The Holy Mysteries here mean Communion.',anchor:':~:text=Saint%20Moses%20drove%20himself%20to%20additional%20labors'},
    moment:'Moses takes the older men’s water pots away in secret. One morning it is his body that has to be carried. When he is ready to start again, Isidore sends him to receive Communion.',
    sections:[
      ['Two journeys for water',
       '[Palladius tells a terrible story about the Nile](#/read/moses-river). A shepherd’s dogs have frustrated a robbery. Moses swims across the flooded river to kill the shepherd. The man gets away. Moses kills four of his rams and swims back with them.',
       'Later in the same chapter the distances are measured again. One old man lives half a mile from water, another as much as five. The man who once went so far to settle a grievance now makes the journey that somebody else would have to make. A strong back has found another use.'],
      ['The things that come back in sleep',
       'The calendar Life describes Moses as formerly enslaved. Even in English we can lose sight of this. At the opening of Palladius’s account Clarke gives us a house-servant. Harland, adapting the same translation, makes the slavery explicit. His master dismisses him. Both the early writer and the later Church remember a feared leader of robbers who became a monk in Egypt. Palladius tells us why he includes the worst of what he has heard. He wants to show how much repentance can change a person. Even the allegation of murder comes to him as a report.',
       'Moses has entered a community. His nights still belong, it seems, to desires he has renounced. He keeps returning for advice. In Palladius it is a second elder who recommends keeping watch. The calendar Life gives that counsel to Isidore. Neither makes the vigils an immediate success.',
       'Watch the change of direction. Moses thinks up the errand with the pots himself. In the midst of a struggle with what he cannot govern in his sleep he can still choose what to do about another person’s thirst.'],
      ['Someone must carry him',
       'Both texts understand the blow at the well as an assault by a demon. Palladius says that Moses himself knew nothing of who or what had struck him. That small gap between a man’s knowledge and his biographer’s confidence is worth keeping open. The point of the story for these writers is that an enemy can injure Moses without having the last word over him.',
       'It takes a year for him to recover. Where the calendar Life has the brothers take Moses to his cell, [in Palladius he is carried to the church](#/read/moses-river). Isidore actually tells him to stop provoking the demons. Moses objects. The elder’s answer takes away even the satisfaction of having won. Christ can give him release, and he can come to the Eucharist. There is food in the Church for a man who cannot make himself whole.',
       'If grace makes freedom possible, might one sign of it be the freedom to lay down an undertaking that once did real good? That question requires company. Exhaustion, missed sleep and injury are reasons to seek help. Nobody needs to repeat this ordeal.'],
      ['What an elder remembers',
       'Palladius wrote around 420 for a man at court. He had lived among Egyptian monks. He marks some stories as hearsay, others as things Moses recounted. His chapter ends with a priest and his disciples. The much later Church account also tells of racial insults imposed as a test of humility.',
       'The [two stories in the Greek sayings](#/read/moses-council) are harder still to read. In the first, only one part of Moses’ response is visible to the men who devised the test. When they ask him they learn how much the insult troubled him. In the second, the teller lets us hear a man repeating their contempt to himself. We have no way to ask Moses whether that is what he thought. A community’s admiration for him gives no superior the right to administer such a test.',
       'It would be a pity if this were our last sight of him in council. In [the story of the basket](#/read/moses-basket), the priest is waiting for him. Nobody can begin without him. What he carries on his back changes what the council is able to say to another man.']
    ],
    response:'Notice one burdensome errand that somebody quietly repeats. Ask whether it would help if you took a turn. Let their answer settle the matter.',
    evidence:[['well','Water, injury, recovery and Communion. Also the accounts of enslavement, ordination and abuse.'],['laus','XIX, especially 1–4 and 8–11. The river, the distances, the finder and the disagreement with Isidore.','C19'],['lausIntro','Biographical notice of Palladius and the dedication to Lausus.'],['sayingsOriginal','Moses 2–4, the basket and the two tests. Read from the foot of col. 281 into col. 284.','page=146'],['mosHar','Harland and Kotrosits distinguish the accounts of the bandit and of his mistreatment and give references to research on race in these texts.',':~:text=On%20the%20other%20hand%2C%20further%20materials%20that%20claim%20to%20know'],
      ['mosDates','The parish Life gives 330–405. Both years are approximate. The Orthodox Church in America gives his age as seventy-five.'],
      ['mosRegnault','Regnault places the death of Moses in 407. The accounts differ on the year.']],
    books:['lausiac-history','sayings'], deeper:['lausiac-history','Open chapter XIX. Follow the two crossings of the Nile before returning to the well. Notice who has to be carried in each half of the chapter.','moses-river'],
    next:['antony','Antony starts a garden because bringing bread up a mountain is hard on the people who love him.']
  }
]
export const pairs: Pair[] = [
  {id:'learning-to-see',theme:'Learning to see',people:['antony','moses'],question:'How did a man intent on his own conversion come to notice the distance someone else had to walk to a well?',bridge:'Put the two journeys beside one another. Antony goes out to find something he lacks. Moses goes out because of something an older man lacks. In each story it matters very much who comes back to help.'}
]
