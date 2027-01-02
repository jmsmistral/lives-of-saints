import {pdfDownload, s, webText, sequence, oca, type Batch} from './batch.ts'

const t='tamar', b='life-tamar', a='tamar-portraits', e='tamarEnglish', c='tamarSpeeches'
const life='The Life of Tamar, the Queen of Queens', author='Attributed to Basili Ezosmodzghvari'
const portrait='T’amar Bagrationi (1184–1210)', icon='Irakli Tezelashvili'
const speeches='Classical and Contemporary Rhetoric Review 1 (2021). Natia Kentchiashvili introduces the selections from Kartlis Tskhovreba. English from the edition of Stephen Jones, Tbilisi, 2014.'
const detail='Public domain · via Wikimedia Commons'
const checked='2026-12-26'

export default {
  sources:{
    tamarCalendar:s('14 მაისი · კეთილმორწმუნე ქართველთა მეფისა თამარისა','Georgian Patriarchate','Church calendar, 14 May 2026. Requires scripts.','https://patriarchate.ge/calendar/day/2026-05-14','Free','Georgian'),
    tamarO:s('Right-believing Tamara, Queen of Georgia',oca,'Lives of the Saints · 1 May','https://www.oca.org/saints/lives/2026/05/01/101261-right-believing-tamara-queen-of-georgia'),
    tamarOriginal:pdfDownload(s('ცხორება მეფეთ-მეფისა თამარისი',author,'Ivane Javakhishvili’s edition, prepared for publication by N. Javakhishvili and M. Kakhadze, Tbilisi, 1944. Tbilisi State University, National Science Library. Facsimile, 32 MB.','https://openlibrary.ge/bitstream/123456789/10474/1/Ckhovreba%20Mefet-Mefis%20Tamarisi.pdf','Free','Georgian','2026-12-27')),
    tamarIndex:s('ცხორება მეფეთ-მეფისა თამარისი',author,'National Science Library catalogue and two files, including a small searchable transcription with occasional errors.','https://openlibrary.ge/handle/123456789/10474','Free','Georgian'),
    [c]:s('Tamar and her historian · four speeches',author,speeches+' PDF, use file pages 119, 123, 127 and 133–135.','https://digitallibrary.tsu.ge/book/2023/March/shromebi/klasikuri-da-tanamedrove.pdf','Free','English and Georgian'),
    [e]:s('Kartlis Tskhovreba · A History of Georgia','Georgian chroniclers','The second history of Tamar, translated by Dmitri Gamq’relidze in the English edition edited by Stephen Jones, Artanuji, 2014, pp. 287–305, notes from p. 306. ISBN 9789941445521. Publisher’s record under The Georgian Chronicle. Check availability with a library.','https://artanuji.ge/book.php?id=99','Purchase'),
    tamarStudy:s('Queen Tamar','R. Metreveli','Georgian Encyclopedia, English text. Especially useful for passages from Katharine Vivian’s translation. Some English wording is hazardous, particularly the opening on the Trinity. Do not take it for Church teaching.','https://georgianencyclopedia.ge/index.php/en/form_eng/309'),
    tamarPortrait:s(portrait,icon,'Encyclopedia 2 (2022), pp. 1483–1493. Reprinted in Mirko Vagnoni, ed., Encyclopedia of Medieval Royal Iconography, pp. 169–179. Large PDF, about 56 MB.','https://mdpi-res.com/bookfiles/book/6324/Encyclopedia_of_Medieval_Royal_Iconography.pdf?v=1734055568')
  },
  art:{
    tamarCourt:{file:'tamV.jpg',size:[384,650],title:'Tamar and Giorgi III before the Mother of God · detail',maker:'Georgian painter, name unknown',date:'1180s · face of Tamar retouched in the 19th century',collection:'Church of the Virgin, Vardzia, Georgia',licence:detail,url:'https://commons.wikimedia.org/wiki/File:Vardzia_Chapel_fresco.jpg',checked,alt:'Tamar on the left holds a model church. Her father’s raised hands reach towards a figure outside the picture. The borders of their robes are almost identical.'},
    tamarHeir:{file:'tamKint.jpg',size:[383,565],title:'Tamar · detail of the royal panel',maker:'Georgian painter, name unknown',date:'Early 13th century',collection:'Church of Saint Nicholas, Kintsvisi, Georgia',licence:detail,url:'https://commons.wikimedia.org/wiki/File:Tamar_of_Georgia%2C_Q%27incvisi_mural.jpg',checked,alt:'A pale royal figure looks to the right, her crown still legible against a much worn halo. One dark pendant stands out against the surface.'}
  },
  books:{
    [b]:{title:life,by:author,genre:'Life',art:'tamarCourt',scope:'The second Georgian history of Tamar · six readings of the whole in print, four free extracts',
      note:'A ruler has to be shown both as the first among her people and as their servant. Read to the very end, where the historian tries to do both things at once. For English use Gamq’relidze. His notes on the constantly changing cast of courtiers are worth keeping a finger in the back of the book for. The free selections include the royal farewell and most of what follows the burial.',
      editions:[[e,'In the 2014 English edition go to p. 287. The other account begins on p. 227. See the foreword, p. 7, on Javakhishvili’s attribution of the second history.'],[c,'Start on p. 118. The four English passages are separated by Georgian text, glosses and editorial introductions.','page=119'],['tamarOriginal','Complete Georgian text, 1944.'],['tamarIndex','If the scan is too heavy, choose the smaller file. Check any doubtful words against the first.']]},
    [a]:{title:portrait,by:icon,genre:'Commentary',art:'tamarHeir',scope:'A study of the surviving royal portraits and their claims',
      note:'To see succession take shape, look at the north wall of one church after another. At Vardzia Tamar is the heir. At Kintsvisi her son is there too. Read the conclusion about whose interests each painting might serve.',
      editions:[['tamarPortrait','File p. 180. Compare figures 1 and 3 with sections 2 and 4. The glossary on p. 178 helps with the names of the garments.','page=180']]}
  },
  guides:{[b]:[
    ...sequence(e,'A disputed inheritance',[
      ['The second coronation','pp. 287–289',8,'Read from Giorgi to the end of Tamar’s address to the assembled clergy at the top of p. 289. Stop before their response.','Look for the distance between her seat and theirs. Recall the coronation. Can they really begin their investigation with her?'],
      ['The man they liked on sight','pp. 289–292',12,'From the clergy’s response through the birth of Rusudan early on p. 292. Stop before the account of the devastation of Persia. The account of the first marriage includes violence.','Notice whose judgement of character counts before the marriage. When the historian gives Tamar back her voice, what can she do about this marriage? Compare the arrangements for the second.']
    ]),
    ...sequence(e,'The price of victory',[
      ['The contents of a treasury','pp. 292–294',8,'Begin at the raids on Persia. Read through the return of the army and the two questions about pride on p. 294. Stop there for a moment.','Which people had to be given time to pray? Who can be counted among the spoils of war? Before hearing the answer about the queen’s pride, ask what one of the captives might want to know.'],
      ['A list of borders','pp. 294–297',10,'From the reply to those questions through the reply to the Caliph in the first paragraph of p. 297.','Read the long list of names slowly enough to recognise a frontier when you come to one. What does a knight’s leisure have to do with the safety of someone who lives here? What can the people on the other side ask for?'],
      ['A city asks for terms','pp. 297–301',14,'Start with the Sultan of Rum. Read to the invitation to look at the fortresses, just before the turn to grief at the foot of p. 301. Includes the abuse of prisoners.','Follow the hands. The queen holds the Cross, soldiers bind captives, monks lose what she has given them and a city hands over its key. What kind of protection does the historian think the city wants?']
    ]),
    ...sequence(e,'When the queen has gone',[
      ['A change of address','pp. 301–305',13,'Start with the writer’s lips turning from glad to sad news at the foot of p. 301. Finish with his decision to keep silence on p. 305. Read the endnotes as needed.','Tamar returns her people to Christ in prayer. The writer has almost four pages left to give them back to her. Find the barley again. How much faith can you put in the picture of a ruler whose desires are all in order?']
    ])
  ]},
  extras:{
    'tamar-begin':{person:t,title:'Who goes first?',note:'The two celebrations of her right to rule are scarcely over when the historian gives her this speech. Who is now in a position to judge whom?',reading:{source:c,span:'The speech to the clergy · p. 118',anchor:'page=119',cue:'Read the short address on file p. 119. The unusual word theomachy means fighting against God. Compare the smoother version near the opening of the OCA Life.',minutes:2}},
    'tamar-last':{person:t,title:'The kingdom returned',note:'Tamar has asked the nobles to receive her children in her stead. What then remains for her to give to Christ?',reading:{source:c,span:'The speech before the nobles · p. 126',anchor:'page=127',cue:'On file p. 127 read the two addresses, one to the nobles and one to Christ. Finish at the offering of her soul.',minutes:2}},
    'tamar-maid':{person:t,title:'A better claim to the throne',note:'The court historian knows what she did with her needle. Centuries later a feast-day account also knows a woman who had already done the same kind of work. How is a queen to catch up?',reading:{source:'tamarO',span:'The throne and the belt',anchor:webText('Once, exhausted from her prayers'),cue:'Read from the queen falling asleep at her work to the offering of the belt at Gelati. Stop before Vardzia.',minutes:3}}
  },
  people:[{
    id:t,name:'Tamar of Georgia',aliases:['Tamara','Queen Tamar','King Tamar','T’amar Bagrationi','თამარ მეფე','Thamar'],dates:'Died early 13th century · sole ruler from 1184',century:12,setting:'Eastern Orthodox',place:'Georgia · Tbilisi, Vardzia and Gelati',region:'Caucasus',
    states:['Ruler','Married','Mother'],themes:['Power','Justice','Work','Almsgiving','War','Death','Intercession'],art:'tamarCourt',extended:true,
    recognition:[['Eastern Orthodox','tamarCalendar','Georgian Orthodox Church · the first commemoration on 1 May, 14 May civil in this calendar. The name is თამარისა.'],['Eastern Orthodox','tamarO','1 May and the Sunday of the Myrrh-bearing Women.']],
    title:'A grain of barley',scene:'The reckoning is over. A tenth of all that comes into the kingdom has gone to the poor. Now, we are told, Tamar can be alone for a little while. She begins to sew.',
    question:'How much of the money the queen gives away belongs to her?',
    reading:{source:'tamarOriginal',span:'The care of the poor · p. 35, lines 19–25',anchor:'page=40',minutes:2,cue:'On file p. 40 take the short paragraph that ends at line 25. In the published English version below it comes just after the queen has made a bed for a sick man.',local:['tamar',0,0],
      second:{source:c,span:'A second translation · pp. 132–133',anchor:'page=133',cue:'On file p. 133 read the last four lines of the main text, above the notes, then the first two lines of the next page. Listen for the hands.'}},
    sections:[
      ['What could she give?','Her own hands occur twice in the Georgian. First in the making, then again in the giving. An English reader can lose the second touch in translation. She could put the work into the hands of someone she might otherwise have known only as an item in her accounts.',
        'The tenth is very precisely measured. We need overseers we can trust right down to the last grain. What a strange use of a sentence if the writer wants us to think the money of no importance. He seems to have two accounts open, one with the poor and one before God. In the first Tamar has seen to it that people get their due. In the second she enters nothing.',
        'There is a freedom hidden here for the person receiving. If a thing is mine already, I owe the ruler no performance of gratitude to get it. And if once the debt is paid she still wants to give me something, she has a quite ordinary way of going about it.'],
      ['The double crown','Look at the wall of the cave church at Vardzia. On the left the young woman holds a church. She and her father wear much the same clothes. The painted words identify her both as his daughter and as king of kings. An angel flies down with a sceptre. Follow it. It goes to her father.',
        'Giorgi III had faced a rival claim within his own family. He had Tamar crowned in his lifetime. When he died in 1184 the nobles insisted on crowning her again. They had a great deal to say about whom she should marry. In the second of the Georgian histories of her reign Tamar is the one person at court who seems to think it would be well to know a little about the character of the man from Russia before the wedding.',
        'Her judgement is vindicated in a terrible account of his cruelty. He is sent away. By her second husband, Davit Soslan, she has two children. Both will rule, her son Giorgi and then her daughter Rusudan.',
        'That is one use of an image of a woman holding a church. It makes her right to rule seem as natural as her father’s. There is another possibility in a speech her historian gives her. In a room full of churchmen she sits a little apart and asks that the work of putting things right begin with her.'],
      ['Time for other people to pray','When she calls out the army, the orders include money and provisions for the poor. The historian is very clear about the purpose. They too must have time to pray. What confidence in the value of their prayers, and what an exact understanding of the difference between the hours in one day and the hours in another.',
        'Read a little further before adopting this picture of a Christian kingdom. The army brings back so many prisoners that the estates of the nobility are full. After a later battle the writer tells how men were tied together by the hair. In the next few lines he credits victory to Tamar’s tears and faith.',
        'I would have liked to hear one prayer from the other side. What answer might a captive have hoped to receive from the God before whom the queen’s generosity counted for so little?'],
      ['In other hands','The last prayer in the Life is made before an image of Christ and the Cross. Tamar has just asked her nobles to take her children in her place. Now she gives the children to Christ too, with her people and her own soul. Here the word that arrests me is blood. The people were bought at the cost of his blood. Her rule over them has been on trust.',
        'The writer takes her body to Gelati. Where she lies today is uncertain. In the account read for her feast we have a quite different story of Gelati. A beggar comes while Tamar is fastening rubies to her belt before the Liturgy. She takes too long. By the time she is ready the visitor is gone.',
        'She takes the belt off and gives it to the icon of the Mother of God. The story ends there. We know what became of the belt. Who made time for the beggar?']
    ],
    response:'Think of one thing you have the power to give or withhold. Who already has a claim on it?',
    evidence:[
      ['tamarOriginal','p. 35, lines 19–25, especially თჳსთა ჴელთასა and თჳსითა ჴელითა, the second in the singular. A distaff holds the fibre for spinning.','page=40'],
      [c,'pp. 132–133, across the page turn. Compare the rendering of the second hand and the phrase about being alone in the 1944 text.','page=133'],
      ['tamarStudy','Search for “barleycorn”. Metreveli quotes Vivian and makes a comparison with David the Builder. This reading of two accounts is an interpretation. No ledger survives in the story.',webText('The giving away of property earned')],
      ['tamarPortrait','Sections 1–2, and figure 1 for the wider scene. The image here shows only the royal pair and the angel. See section 4 for her son.','page=180'],
      [e,'Foreword p. 7 on the attribution to Basili. For the marriages see pp. 289–290 and for the children pp. 291–292. The writer has good reason to show the ruler exercising better judgement than the court.'],
      [c,'pp. 116–118. The speech in its setting in the Life, pp. 288–289, is a literary witness. We have no transcript of the meeting.','page=117'],
      ['tamarO','First four paragraphs after the birth. For the dates I follow the regnal sequence rather than calculating a precise age from the feast-day Life.'],
      [e,'pp. 292, 294, 299. The prayer order precedes Shamkori. The second battle is Basiani. These are claims of a partisan narrator, including his explanation of victory.'],
      ['tamarO','The paragraph for 1195, and the account of the later campaign at Basiani.',webText('In 1195 a joint Muslim military campaign')],
      [c,'p. 126, the two addresses. For the burial at Gelati see the full Life in English, p. 303.','page=127'],
      ['tamarO','The story of the belt comes after the dream of the maidservant. I do not know how early either story is. For the grave see the penultimate paragraph.',webText('Once she was preparing to attend a festal Liturgy')],
      ['tamarCalendar','The Georgian calendar gives 1213. Tezelashvili argues from a different chronology, with 1210 for the death. See his introduction and reference 4.']
    ],
    books:[b,a],deeper:[b,'Read the last prayer in the printed translation, freely accessible in the selections. Ask why she hands over her children twice.','tamar-last'],
    next:['thomais','A weaver has to explain to her husband where the money went. How much of the work of her own hands belongs to her?']
  }]
} satisfies Batch
