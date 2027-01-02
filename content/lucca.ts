import {s,webText,type Batch} from './batch.ts'
import type {GuidePart} from './model.ts'

const sections:[number,number,string,number,string,string][]=[
  [0,2,'Prologue',7,'What the writer needs','Before you look for a miracle, see who needs help with the writing of this Life. Compare the request for words in the prologue with what the girl is to do with her hands. How much do we learn of her choice of an occupation?'],
  [3,6,'a certain',9,'A chest of beans','Take section 4 very slowly. When does a gift become repayment? Look at the people who come to ask for help as food grows dearer. What difference is there between parting with one’s own dinner and giving away what belongs to the house?'],
  [7,9,'Zita',5,'The fur cloak','Read once for the man at the door. Read again for the owner of the cloak. Where exactly in the account does he change? Put a mark against each of the two answers to prayer Zita hopes for.'],
  [10,15,'Happy',10,'A traveller in need','The author praises some severe deprivations here. Notice the reversal on the way back from Pisa. Who is now offering help? On the journey to Sant’Angelo listen for a change to the first person plural. How close does that bring us to the event?'],
  [16,20,'Zita',10,'A place of her own','One person is seeking a private place for prayer. Other people report seeing light. Count the witnesses to the making of the loaves in section 19. The reasoning that takes the author from an absence to a presence deserves a second look.'],
  [21,24,'We',10,'Sent out in the rain','This part includes a sexual assault and a cruel joke. Ask how differently the author judges Zita’s resistance in section 22 and her compliance in section 24. No one’s safety or integrity depends on being silent about harm. Take a break here if you need it.'],
  [25,27,'Zita',6,'Calling someone Mary','What does another woman’s name have the power to bring about? Then ask why the writer, who has been demonstrating considerable learning, spends so much time on the perils of being learned.'],
  [28,30,'The zeal',6,'When the bells ring','Compare the violence of the language about saving souls with the action of this one woman at the sound of an execution bell. How long does it take for her part in the event to end?'],
  [31,34,'When',8,'A different arrangement','The family have begun to serve Zita. Read the invitation to the weary in section 33 against the relentless demand for work in section 2. Notice the first people to announce her death in the streets. There is a difficulty with the year, discussed in the portrait.'],
  [35,37,'Again',7,'Counting the sick','A crowd, a tomb and an attempt to keep a record. What questions could a professor of law help the community answer? Where do numbers leave you with the same questions as before?'],
  [38,39,'Within',5,'The voice of a child','The text has a gap at the beginning of section 38. Follow Peter to Provence. Which version of Zita does he recognise? After the last account of healing, it is the author who is asking to be rescued. Turn back to the request at the end of the prologue.']
]
const guide:GuidePart[]=sections.map(([a,b,first,minutes,title,pause])=>({
  title,pause,movement:a<7?'In a household':a<21?'Prayer and journeys':a<31?'How to live with others':'Lucca remembers',
  reading:{source:'zitaLife',span:a?'Sections '+a+'–'+b:'Prologue and sections 1–2',minutes,anchor:webText(a?a+'. '+first:first),
    cue:(a?'Begin at the numbered paragraph '+a+'. ':'Read the Prologue, then continue into Chapter One. ')+(b===39?'Read through the final Amen before the notes.':'Stop at the end of '+b+'. The numbers in brackets lead to notes at the foot of the page.') }
}))

export default {
  sources:{
    zitaLife:s('Life of St. Zita of Lucca','Anonymous Lucchese biographer','Tr. Kenneth Baxter Wolf, 2008, from Latin. Fordham University, Internet Medieval Sourcebook. Prologue and five chapters, sections 1–39, with notes. Some slips in the online text.','https://sourcebooks.fordham.edu/source/1218zita.asp'),
    zitaJohn:s('Alle lavoratrici della casa','John XXIII','Address to domestic workers, 19 April 1959. The closing invocation includes Zita of Lucca. Holy See.','https://www.vatican.va/content/john-xxiii/it/speeches/1959/documents/hf_j-xxiii_spe_19590419_lavoratrici-casa.html','Free','Italian'),
    zitaLucca:s('Santa Zita','Archdiocese of Lucca','Diocesan calendar, 27 April. Includes the legend of the flowers.','https://www.diocesilucca.it/santa-zita/','Free','Italian'),
    zitaCult:s('Outlier Saints · The Case of Zita of Lucca','Mary Harvey Doyno','Hagiography Society. On the anonymous author and the singular character of Zita’s civic cult.','https://www.hagiographysociety.org/?p=1307'),
    zitaCity:s('Zita of Lucca (d. 1278)','Diana Webb','Saints and cities in medieval Italy, chapter V, pp. 160–190. Manchester University Press. Cambridge Core summary and chapter record, DOI 10.7765/9781526112743.00010.','https://www.cambridge.org/core/books/abs/saints-and-cities-in-medieval-italy/zita-of-lucca-d-1278/73124B9B9AE9D6F6CF406E7DA074D0C7','Preview'),
    zitaLay:s('The Lay Saint · Charity and Charismatic Authority in Medieval Italy, 1150–1350','Mary Harvey Doyno','Cornell University Press, 2019. 330 pp. ISBN 9781501740213. Google Books record.','https://books.google.com/books/about/The_Lay_Saint.html?id=3A2QDwAAQBAJ','Borrow')
  },
  art:{
    zita:{file:'zitaMir.jpg',size:[512,426],title:'The Miracle of Saint Zita',maker:'Bernardo Strozzi',date:'seventeenth century',collection:'Via Wikimedia Commons',url:'https://commons.wikimedia.org/wiki/File:ThemiracleofStZita.jpg',licence:'Public domain',checked:'2026-12-26',alt:'A man peers over his spectacles at the flowers in a woman’s gathered apron.'}
  },
  books:{
    'zita-lucca':{title:'Life of St. Zita of Lucca',by:'Anonymous Lucchese biographer',genre:'Life',art:'zita',scope:'Prologue and five chapters · about 13,000 words',
      note:'If you have time for one incident, take the borrowed cloak in sections 7–9. If you can give the writer a week, follow the whole Life. Its story of authority moving from one person to another only becomes clear when we see who appeals to the servant for help after her death.',
      editions:[['zitaLife','Wolf’s free English translation of the Latin. The final prayer completes the work. Notes follow.'],['zitaCity','For further study, Webb on the texts behind this Life. Her account points to material in the English manuscripts which the Italian witnesses lack.']]},
    'lay-saint':{title:'The Lay Saint',by:'Mary Harvey Doyno',genre:'Commentary',scope:'Historical study of medieval Italian cities · 330 pages',
      note:'Go straight to Zita before reading about other cities. How could a person with so little recognised authority come to stand for Lucca? Doyno is interested both in the devotion of the townspeople and in what seems to be missing from the saint’s story.',
      editions:[['zitaLay','Library details for the Cornell study of charity and authority.'],['zitaCult','The author’s free essay introduces the problem of the friars. It makes a good bridge to her book.']]}
  },
  guides:{'zita-lucca':guide},
  extras:{
    bells:{person:'zita',title:'The seventh day',note:'The city summons people to see a death. Zita lets the same sound call her to prayer. How far can the word neighbour stretch?',
      reading:{source:'zitaLife',span:'IV · Section 30',minutes:3,anchor:webText('30. Moreover'),cue:'Read from the ringing of bells for an execution to the end of the chapter, just before the account of Zita’s final illness.'}}
  },
  people:[
    {id:'zita',name:'Zita of Lucca',aliases:['Sitha','Sita','Cita','Zita di Lucca','Zita de Lucques'],dates:'c. 1218–1278',century:13,region:'Italy',place:'Lucca, Tuscany',setting:'Catholic',states:['Domestic worker','Laywoman','Single'],themes:['Prayer at work','Almsgiving','Justice','Mercy','Fasting','Intercession','Death','Discernment','Manual labour','The poor'],art:'zita',extended:true,
      recognition:[['Catholic','zitaLucca','Archdiocese of Lucca · 27 April']],
      discovery:'The author gives a servant a theory of justice, then shows what happens when she puts it into practice with somebody else’s property.',
      title:'A cloak to be returned',
      scene:'On Christmas night the flagstones of the church will be cold. The head of the house lends Zita his fur cloak on one condition. It must come back. At church a man whose teeth are chattering puts out his hand and touches the fur.',
      question:'What does she refuse to believe about him?',
      reading:{source:'zitaLife',span:'II · Sections 7–9',minutes:5,anchor:webText('7. Zita'),cue:'Begin Chapter Two with the reference to Martin of Tours. Stay for the return of the cloak and the shared joy at the end of section 9. Matins is the service of prayer in the night.'},
      sections:[
        ['Two possible answers','She has arranged a perfectly sensible loan. Wear this while we pray. Give it back when we finish, and then come home to the fire. Only when everyone else is leaving and she cannot find the man does the question of trust arise.',
          'The explanation Zita finds for his absence involves a theft. She thinks someone may have stolen the coat from him. The very shame she feels on the way home helps her imagine why he might be ashamed to meet her. She hopes God will soften her employer or move the man to bring the coat back. Each outcome would involve another person acting freely.',
          'In the event she gets both, and something else besides. The visitor comes into the house, thanks her and vanishes. The two people left behind, one of whom had been abusing the other a little earlier, find themselves sharing an entirely unfamiliar joy.'],
        ['What belongs to whom','Zita had come to Lucca at about twelve to work for the Fatinelli family near San Frediano. She stayed for the rest of her life. The Life has a great deal to say about the use of her hands, even in the time left over from her duties. She also found a place within the house where she could spend part of the night alone in prayer.',
          'Go back to section 4. The writer sees Christ’s image in a person in want. What comes next is an argument about ownership. To supply what someone needs is to restore what belongs to them already. We owe them something. How far can that argument go? Within two paragraphs Zita has been giving away beans without permission during a famine.',
          'In the painting she opens her apron to show flowers. That is another story told in Lucca, about being suspected of taking bread. In the account of the beans we have to live for a while with her very real expectation of a beating.'],
        ['What an employer could hear','Mary Harvey Doyno thinks a canon of San Frediano may have written this late thirteenth-century Life. The author admires the uncomplaining labour of a girl in service. A householder could find a great deal to like in this portrait, including the severe economies she practises on her own food. The account of her fighting off a sexual assault by another servant in section 22 is a reminder of how unsafe a house could be. The admiration for her reluctance to tell anyone is particularly troubling.',
          'Ask who has authority in the last pages. By section 31 her employers are serving her. In section 38 a young man of the family, dangerously ill far from home, calls on Zita after her death as he used to when he was little. Listen for the title with which he now addresses her.'],
        ['The public bell','There is a quieter claim about the dead in section 30. When Lucca called people to an execution, Zita is said to have gone on praying for the condemned person for a week. The writer gives several reasons for loving a neighbour. If one of them really is the image of God, what sentence could cancel it?']
      ],
      response:'Stay for a moment with the explanation Zita finds for the missing coat. Is there a story you have already finished telling yourself about an absent person?',
      evidence:[['zitaLife','Prologue, sections 2–9, 17, 22, 30–31, 33 and 38. The conversation and Zita’s thoughts belong to the narrator. The heading gives 1278, the text of section 33 gives 1272.'],['zitaLucca','For the flowers and the dates used here, including 1278'],['zitaJohn','Final invocation of the saints, including Zita'],['zitaCult','On the likely author, service and what makes Zita unusual'],['zitaCity','On the manuscript witnesses and the year of death']],
      books:['zita-lucca','lay-saint'],deeper:['zita-lucca','Follow the employer’s family through to the young man in Provence. What kind of help does he expect a dead woman to be able to give him?'],next:['martin','The Life names this soldier at the very start of the episode. Put the two coats side by side. Whose property, and whose risk, is each one?']}
  ]
} satisfies Batch
