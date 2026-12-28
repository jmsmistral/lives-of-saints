import {silver} from './matthew-50.ts'
import {s,oca,webText,type Batch} from './batch.ts'

export default {
  sources:{
    chrO:s('Saint John Chrysostom, Archbishop of Constantinople',oca,'Lives of the Saints, 13 November.','https://www.oca.org/saints/lives/2026/11/13/103292-saint-john-chrysostom-archbishop-of-constantinople'),
    chrV:s('Saint John Chrysostom (1)','Benedict XVI','General audience of 19 September 2007. Formation, illness and preaching in Antioch.','https://www.vatican.va/content/benedict-xvi/en/audiences/2007/documents/hf_ben-xvi_aud_20070919.html'),
    chrV2:s('Saint John Chrysostom (2)','Benedict XVI','General audience of 26 September 2007. The years in Constantinople and exile.','https://www.vatican.va/content/benedict-xvi/en/audiences/2007/documents/hf_ben-xvi_aud_20070926.html'),
    chrKelly:s('Golden Mouth · The Story of John Chrysostom, Ascetic, Preacher, Bishop','J. N. D. Kelly','Cornell University Press, 1995. 310 pp. ISBN 9780801485732. Google Books record.','https://books.google.com/books/about/Golden_Mouth.html?id=t2TNPY3qjlIC','Borrow'),
    chr50:s('Homily 50 on Matthew','John Chrysostom','Tr. George Prevost, revised by M. B. Riddle. Nicene and Post-Nicene Fathers, first series, vol. 10, 1888. Revised by Kevin Knight at New Advent.','https://www.newadvent.org/fathers/200150.htm'),
    chrPoor:s('On Wealth and Poverty','John Chrysostom','Tr. Catharine P. Roth, foreword by Hank Hanegraaff. St Vladimir’s Seminary Press, Popular Patristics 9, second edition, 2020. 136 pp. ISBN 9780881416732.','https://svspress.com/on-wealth-and-poverty-second-edition-pps9/','Purchase'),
    olyO:s('Holy Woman Olympias (Olympiada) the Deaconess of Constantinople',oca,'Lives of the Saints, 25 July.','https://www.oca.org/saints/lives/2026/07/25/102087-holy-woman-olympias-olympiada-the-deaconess-of-constantinople'),
    olyN:s('Sainte Olympiade','Nominis, Catholic Church in France','Local feast on 25 July, including the Roman Martyrology notice.','https://nominis.cef.fr/contenus/saint/274/Sainte-Olympiade.html','Free','French'),
    olyHist:s('Ecclesiastical History · Book VIII','Sozomen','Tr. Chester D. Hartranft, Nicene and Post-Nicene Fathers, second series, vol. 2, 1890. Revised for New Advent by Kevin Knight.','https://www.newadvent.org/fathers/26028.htm'),
    olyLetter:s('Letters to Olympias','John Chrysostom','Five letters. Tr. W. R. W. Stephens, Nicene and Post-Nicene Fathers, first series, vol. 9, 1889. Revised for New Advent by Kevin Knight.','https://www.newadvent.org/fathers/1916.htm'),
    olyBook:s('Letters to Saint Olympia','John Chrysostom','Tr. David C. Ford. St Vladimir’s Seminary Press, Popular Patristics 56. 172 pp. ISBN 9780881415582.','https://svspress.com/saint-john-chrysostom-letters-to-saint-olympia/','Purchase'),
    olyPal:s('The Dialogue of Palladius concerning the Life of St John Chrysostom','Palladius','Tr. Herbert Moore, 1921, pp. 1–199. Roger Pearse’s transcription.','https://www.tertullian.org/fathers/palladius_dialogus_02_text.htm'),
    olyWomen:s('Women in Early Christianity · Translations from Greek Texts','Patricia Cox Miller','Catholic University of America Press, 2005. Paperback, 340 pp. ISBN 9780813214177.','https://www.cuapress.org/9780813214177/women-in-early-christianity/','Purchase')
  },
  art:{
    chrysostom:{file:'chrArt.jpg',size:[1230,1460],title:'John Chrysostom',maker:'Byzantine mosaic, artist unknown',date:'medieval',collection:'Hagia Sophia, Istanbul · detail via Wikimedia Commons',licence:'Public domain',url:'https://commons.wikimedia.org/wiki/File:Johnchrysostom.jpg',checked:'2026-12-26',alt:'A bishop in white carries a jewelled Gospel book. Greek letters flank his halo against a burnished gold ground.'},
    olympias:{file:'olyAr3.jpg',size:[1600,1200],title:'Sheep on a frieze from the later basilica of Theodosius II',maker:'Photograph by Gryffindor',date:'July 2007 · fifth-century carving',collection:'Beside Hagia Sophia, Istanbul · Wikimedia Commons',licence:'Public domain, released by the photographer',url:'https://commons.wikimedia.org/wiki/File:Hagia_Sophia_Theodosius_2007_005.jpg',checked:'2026-12-26',alt:'A long row of sheep carved in stone. Half the surviving block lies in shadow.'}
  },
  books:{
    'golden-mouth':{title:'Golden Mouth · The Story of John Chrysostom, Ascetic, Preacher, Bishop',by:'J. N. D. Kelly',genre:'Life',art:'chrysostom',scope:'Historical biography · 310 pages',
      note:'Choose this for the whole career. The demands of running a church make a difficult test of the teaching of an admired preacher. Keep the account of Olympias in Sozomen beside it to see who else was caught in the struggle over the bishop.',
      editions:[['chrKelly','Use the Cornell record for a library request. For a free narrative from inside John’s party, take up Palladius.']]},
    'wealth':{title:'On Wealth and Poverty',by:'John Chrysostom',genre:'Own words',scope:'Six sermons on the rich man and Lazarus · 136 pages',
      note:'A small book for a long argument. Read Luke 16:19–31 before the first sermon and watch how much a preacher can ask of a listener through a single story. Allow a break between sermons. The repetitions matter when an audience is liable to go home unchanged.',
      editions:[['chrPoor','Roth’s revised volume. These six sermons on Luke are distinct from the free homily on Matthew used for the first reading.']]},
    'olympia':{title:'Letters to Saint Olympia',by:'John Chrysostom',genre:'Own words',scope:'Seventeen letters from exile · 172 pages in Ford',
      note:'Begin with a practical commission. Then hear John urge a sick friend to recover and judge how that exhortation might have sounded to her. These letters let us infer what she had written to him. We cannot turn that inference into a text in her hand.',
      borrow:'For an exchange interrupted by exile. Read all seventeen in Ford, after the short free selection.',
      editions:[['olyLetter','In Stephens’s selection find Maruthas in the fourth letter, §5. Finish the paragraph with the widow’s gift.',webText('Do not cease to pay attention to Maruthas')],['olyBook','Choose Ford for the full correspondence from John’s side. The order and numbering of the online selection belong to that selection.']]},
    'dialogue':{title:'The Dialogue of Palladius concerning the Life of St John Chrysostom',by:'Palladius',genre:'Testimony',scope:'A defence in dialogue · 199 pages in Moore',
      note:'Open XVII about halfway through, at The Life of Olympias. Follow the exchange over who paid for the bishop’s bread. For the longer narrative go back to the bishop and deacon at the beginning. Suspicion of the motives of John’s accusers pervades this defence.',
      editions:[['olyPal','Moore’s complete text. The links at the top lead into the chapters. Begin with XVII.','C17']]},
    'miller':{title:'Women in Early Christianity · Translations from Greek Texts',by:'Patricia Cox Miller',genre:'Testimony',scope:'A collection in translation · 340 pages',
      note:'A sourcebook for comparing the different kinds of authority available to a widow, a teacher and a deaconess. Look up Olympias and consider what another writer can disclose about her work even where her own voice is hard to hear. Sample by subject.',
      editions:[['olyWomen','Publisher’s description and paperback details. For an unabridged exchange about her freedom to give, start with Palladius.']]}
  },
  extras:{
    maruthas:{person:'olympias',title:'News from Persia',note:'The deaconess is trusted with difficult negotiations. At the end of the instructions John has a word about what it will mean if they come to nothing.',
      reading:{source:'olyLetter',span:'Fourth letter here · §5',minutes:4,anchor:webText('Do not cease to pay attention to Maruthas'),cue:'Find Maruthas. Continue through the comparison with the widow in the Gospel at the end of §5. Keep separate the requests concerning Persia and the Goths.'}}
  },
  people:[
    {id:'chrysostom',name:'John Chrysostom',aliases:['John of Antioch','John the Golden-Mouthed','Ioannes Chrysostomos','Ἰωάννης ὁ Χρυσόστομος'],dates:'c. 349–407',century:4,region:'Middle East',place:'Antioch and Constantinople',setting:'Early',states:['Preacher','Bishop','Writer','Exile'],themes:['Almsgiving','Worship','Eucharist','Hunger','Wealth','Mercy'],art:'chrysostom',
      recognition:[['Catholic','mci','Byzantine Ruthenian calendar · 13 November'],['Eastern Orthodox','chrO','OCA · 13 November']],
      title:'A table covered in silver',
      scene:'Imagine a man waiting for his dinner. Someone comes and covers the table in silver. The man is still waiting. In a sermon on Matthew, John invites his congregation to supply the man’s reply.',
      question:'Who is entitled to say whether a gift honours Christ?',
      reading:silver,
      sections:[
        ['A voice learnt in solitude','As a young man from Antioch, John had withdrawn into the hills. He learnt to live with the words of Scripture while living apart even from other hermits. Illness made him dependent on other people. The man who returned to the city became a deacon and then a priest. The nickname later attached to this preacher means “golden-mouthed”.',
          'In the homily he is teaching people to hear one voice in two places. They trust the word of Christ about the bread offered to them at the Eucharist. What authority do they allow the speaker when he says, in Matthew 25, that he has gone hungry?'],
        ['A good intention meets a refusal','There is room in John’s church for a beautiful cup. There is a question first about how the money was earned, and another about the order in which things are done. Peter thinks it intolerable that his Lord should wash his feet. His reverence could actually prevent him receiving what Christ wishes to give. Here it might prevent the giver learning what Christ wishes to receive.',
          'As bishop of Constantinople John had to give advice about actual gifts. Sozomen says he rebuked a wealthy benefactor for giving to people already rich. Conflict over his leadership ended in exile. Olympias, the woman he had corrected, remained one of the people on whom he most depended.']
      ],
      response:'Read back from the prison to the table. Which cost would be met by giving money and which by going somewhere?',
      evidence:[['chr50','§§3–5, especially Peter and the cup of cold water'],['chrV','Silpius, illness and service as a priest'],['chrV2','Opposition and banishment'],['olyHist','VIII.9, the advice about gifts'],['olyLetter','The fourth letter here, §5']],
      books:['matthew-50','golden-mouth','wealth','dialogue','olympia','meletius-antioch'],deeper:['golden-mouth','Follow the changes in the authority of the man who gave this advice, and in the opposition it brought him.'],next:['olympias','Meet the woman whose gifts he questioned, answering questions from a very different authority.']},
    {id:'olympias',name:'Olympias the Deaconess',aliases:['Olympia','Olympiada','Olympiade','Olympias of Constantinople'],dates:'4th century – c. 410',century:5,region:'Asia Minor',place:'Constantinople, Cyzicus and Nicomedia',setting:'Early',states:['Widow','Deaconess','Founder','Exile'],themes:['Almsgiving','Freedom','Discernment','Wealth','Friendship','Illness','Exile','Hospitality'],art:'olympias',extended:true,
      recognition:[['Catholic','olyN','Roman Martyrology · Nominis lists a local feast on 25 July'],['Eastern Orthodox','olyO','OCA · 25 July']],
      discovery:'Read the woman on the receiving end of a celebrated preacher’s advice. Bishops also took advice from her.',
      title:'Who is to judge the case?',
      scene:'After the fire in Constantinople the prefect asks Olympias why she burnt the church. He knows her record as a benefactor, he says. That gives her an opening.',
      question:'What can a woman who has given up her claim on a fortune still insist is owing to her?',
      reading:{source:'olyHist',span:'chapter 24 · Olympias before the prefect',minutes:3,anchor:webText('Great fortitude was evinced'),cue:'Find the paragraph beginning with her fortitude. Read through her departure for Cyzicus. Stop before the account of the torture of Tigrius. Notice when the question changes.'},
      sections:[
        ['A proposal from the emperor','Palladius calls Olympias an orphan and says that her marriage lasted less than twenty months. The Orthodox Church in America’s Life puts her loss at the stage of betrothal. On the crucial next decision they agree. A second match was out of the question for her.',
          'In Palladius’s dialogue the emperor Theodosius has a candidate in mind. When she resists, her property is put in trust and even access to church is obstructed. Her reply as Palladius gives it has a dangerous edge of comedy. What a kindness to take this worry from her. Would he now give the money away to the poor? She might otherwise grow vain about the business of distributing it.'],
        ['A book she asked for','We could come away with the impression that Olympias was always being told what to do. Gregory of Nyssa remembers her [giving him an assignment](#/read/olympias-request). She wanted a study of the Song of Songs. He had heard it from her in person as well as by letter.',
          'At the end of his preface we find him at work on notes other people had taken in church. Jean Daniélou thought the first hearers were the women of her community. Richard Norris argues for an ordinary congregation at Nyssa. The sermons were given on days of fasting. I would like to have her side of the correspondence. Which part of this love poem did she want to hear him preach on?'],
        ['Two ways of reckoning','Control of her estate came back to her. Nectarius, bishop of Constantinople, made her a deaconess. Among the visiting clergy she supplied with necessities were men later hostile to her cause. She took in monks whom the bishop of Alexandria had driven out. In a dispute about their welcome, Palladius’s speaker appeals to the sun which God causes to shine on just and unjust alike.',
          'Turn to chapter 9 in Sozomen. John, who succeeded Nectarius, thinks some of her giving wasteful. A gift to the wealthy can deprive someone else of relief. Here are two claims that can both be made in the name of God. Mercy need never ask whether its recipient is a friend. Stewardship has to ask who else might need the money.'],
        ['A change of subject','The fire came as John was being driven out. The fifth-century church historian Sozomen gives us a shaped confrontation, far from a verbatim court record. The judge who knows so much about her can stand down and take the part of accuser, Olympias suggests. Then the prefect introduces another question. Will she receive communion with the new bishop?',
          'The answer could make her troubles go away. She insists that the accusation against her be dealt with on its own terms. The fine and departure follow. The OCA Life takes her on to confinement at Nicomedia and dates her death to 409.'],
        ['The letters still arriving','In exile John writes as an anxious friend. He urges her to accept care and ease the severity of her discipline. His insistence on recovery as a sign that she has overcome distress makes uncomfortable reading. No sick person owes a correspondent that proof.',
          'Read on until he asks her for news from Persia. Here the person he has been trying to encourage is someone whose judgement he needs. At the end of an extraordinary list of requests he allows that all her efforts may achieve nothing. Can the gift of labour be complete even when the work has failed?']
      ],
      response:'Set the prefect’s second question beside the first. Where have you seen someone asked to prove loyalty in place of receiving a hearing?',
      evidence:[['olyHist','VIII.9 and 22–24, gifts, fire and hearing'],['olyPal','XVI–XVII, the monks, marriage and charities','C17'],['olyLetter','Second letter in this selection, §§3–4, and fourth, §5'],['olyO','Betrothal, appointment, last years and commemoration'],['olyN','Widowhood and death about 410'],['zaSong','The address and the request, p. 3.','page=57'],['zaSong','What others had taken down, p. 13.','page=67'],['zaIntro','Norris discusses the date and audience on pp. xx–xxii.','page=20']],
      books:['olympia','dialogue','nyssa-song','miller'],deeper:['olympia','Read the request about Persia first. Then try to hear how much of this friendship remains invisible in the surviving side of a correspondence.'],next:['juliana','Another woman has to decide what she can give away when other people in her household have a claim on her.']}
  ]
} satisfies Batch
