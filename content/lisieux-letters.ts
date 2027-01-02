import {s,webText,type Batch} from './batch.ts'
import type {Access} from './model.ts'

const carmel='Archives du Carmel de Lisieux',therese='Thérèse of Lisieux',marie='Sister Marie of the Sacred Heart · Marie Martin'
const maurice='Maurice Bellière', book='The Letters of St. Thérèse of Lisieux and Those Who Knew Her'
const archive='https://archives.carmeldelisieux.fr/'
const source=(title:string,by:string,edition:string,url:string,access:Access='Free',language='English')=>
  s(title,by,edition,url,access,language,'2026-12-27')
function letter(title:string,by:string,path:string,french=false){
  return source(title,by,carmel+'. '+(french?'French transcription.':'English web text. Compare the French for ambiguous wording and occasional typographical slips.'),
    archive+(french?'':'en/')+'correspondance/'+path+'/','Free',french?'French':'English')
}
const letters1='de-soeur-marie-du-sacre-coeur-a-therese-17-septembre-1896'
const letters2='lt-197-a-soeur-marie-du-sacre-coeur-17-septembre-1896'
const paris='de-marie-guerin-a-therese-29-mai-1889'
const parisAnswer='lt-92-a-marie-guerin-30-mai-1889'
const image='lt-258-a-labbe-belliere-18-juillet-1897'
const likeness='de-labbe-belliere-a-therese-21-juillet-1897'
const returnImage='de-labbe-belliere-a-mere-marie-de-gonzague-et-a-therese-29-juillet-1897'
const last='oeuvres-de-therese/dernieres-paroles-de-therese/'
const whose=last+'les-dernieres-paroles-de-therese-sont-elles-de-therese/'

export default {
  sources:{
    lsGaucher:source('Saint Thérèse of Lisieux · Story of a Life','Guy Gaucher, OCD','Ignatius Press, San Francisco, 2019. Paperback, 275 pp., ISBN 9781621642985. Page count from the publisher.','https://ignatius.com/saint-therese-of-lisieux-stslp/','Purchase'),
    lsGaucher87:source('The Story of a Life · St. Thérèse of Lisieux','Guy Gaucher','Tr. Sister Anne Marie Brennan, OCD. Harper & Row, 1987. ISBN 9780060630959. OCLC 15860175. Bibliographic record at Google Books.','https://books.google.com/books?vid=ISBN0060630957','Borrow'),
    lsGaucherRecord:source('Review of General Correspondence, 2 and The Story of a Life','Joann Wolski Conn','Horizons 17.1, Spring 1990, pp. 176–178. Title and preview at Cambridge Core. Full review restricted.','https://doi.org/10.1017/S0360966900020065','Preview'),
    lsGaucherIndex:source('Saint Thérèse of Lisieux · Story of a Life','Guy Gaucher, OCD','Contents and bibliographic record, Google Books. Same ISBN as the Ignatius paperback. The length here is given as 269 pp.','https://books.google.com/books/about/Saint_Th%C3%A9r%C3%A8se_of_Lisieux.html?id=pxL5DwAAQBAJ','Borrow'),
    lsGaucherReview:source('Reissued biography shows saint’s complexity, contradictions','Diane Scharper','The Pilot, 6 December 2019. Review of the Ignatius edition.','https://www.thebostonpilot.com/article.php?ID=186472'),
    lsIndex:source('Thérèse’s letters by number',carmel,'Index of letters sent, with dates and recipients. LT is the archive number of a letter by Thérèse. Some early dates are garbled in the web rendering. Check the individual pages.',archive+'en/correspondance/lettres-de-therese-par-numero/'),
    lsByName:source('Thérèse’s letters by recipient',carmel,'The same letters arranged by the person addressed. See the separate lists for Marie Martin and Marie Guérin.',archive+'en/lettres-de-therese-par-destinataires/'),
    lsLetters1:source(book+' · General Correspondence, 1','Thérèse of Lisieux and correspondents','Tr. John Clarke, OCD, from the critical edition. ICS Publications, 700 pp. ISBN 9780960087693. April 1877 to September 1890.','https://www.icspublications.org/collections/ics-titles/products/the-letters-of-st-therese-of-lisieux-and-those-who-knew-her-general-correspondence-vol-1','Purchase'),
    lsLetters2:source(book+' · General Correspondence, 2','Thérèse of Lisieux and correspondents','Tr. John Clarke, OCD, from the critical edition. ICS Publications, 1988, 688 pp. ISBN 9780935216103. September 1890 to September 1897. Includes the indexes for both volumes.','https://www.icspublications.org/collections/therese-of-lisieux/products/the-letters-of-st-therese-of-lisieux-and-those-who-knew-her-general-correspondence-vol-2','Purchase'),
    lsMarie:letter('To Thérèse · 17 (?) September 1896',marie,letters1),
    lsMarieFr:letter('À Thérèse · 17 (?) septembre 1896',marie,letters1,true),
    ls197:letter('LT 197 · To Sister Marie of the Sacred Heart, 17 September 1896',therese,letters2),
    ls197Fr:letter('LT 197 · À sœur Marie du Sacré-Cœur, 17 septembre 1896',therese,letters2,true),
    lsCousin:letter('To Thérèse · 29 May 1889','Marie Guérin',paris),
    lsCousinFr:letter('À Thérèse · 29 mai 1889','Marie Guérin',paris,true),
    ls092:letter('LT 092 · To Marie Guérin, 30 May 1889',therese,parisAnswer),
    ls092Fr:letter('LT 092 · À Marie Guérin, 30 mai 1889',therese,parisAnswer,true),
    lsEucharist:source('Sœur Marie de l’Eucharistie',carmel,'Marie Guérin (1870–1905). Family relationship and later entry into Carmel.',archive+'au-carmel-du-temps-de-therese/la-communaute/soeur-marie-de-leucharistie/','Free','French'),
    ls258:letter('LT 258 · To Abbé Bellière, 18 July 1897',therese,image),
    ls258Fr:letter('LT 258 · À l’abbé Bellière, 18 juillet 1897',therese,image,true),
    ls21:letter('To Thérèse · 21 July 1897',maurice,likeness),
    ls21Fr:letter('À Thérèse · 21 juillet 1897',maurice,likeness,true),
    ls29:letter('To Mother Marie de Gonzague and Thérèse · 29 July 1897',maurice,returnImage),
    ls29Fr:letter('À Mère Marie de Gonzague et à Thérèse · 29 juillet 1897',maurice,returnImage,true),
    ls5r:source('Autobiographical manuscripts · B, leaf 5 recto',therese,carmel+'. Direct photograph. From the bird that cannot lift itself up to the invocation of the saints.',archive+'wp-content/uploads/2022/08/MsB5r.png','Free','French'),
    lsPhotos:source('Photos of Thérèse',carmel,'No. 43. Céline, the third pose in the courtyard of the sacristy, 7 June 1897. The archivists identify this as the print sent to Bellière.',archive+'en/photos-de-therese/'),
    ls43:source('Thérèse with two holy pictures · 43','Céline Martin, Sister Geneviève','Courtyard of the sacristy at the Carmel of Lisieux, 7 June 1897. Direct link to the photograph at the '+carmel+'.',archive+'wp-content/uploads/2022/08/sainte-Therese-de-Lisieux_43.jpeg','Free','Photograph'),
    lsLast:source('St. Thérèse of Lisieux · Her Last Conversations','Thérèse of Lisieux as remembered by her sisters and others','Revised edition. Tr. and ed. John Clarke, OCD, drawing on Derniers Entretiens, 1992. ICS Publications, 418 pp. ISBN 9781939272195.','https://www.icspublications.org/products/st-therese-of-lisieux-her-last-conversations','Purchase'),
    lsLastIndex:source('St. Thérèse of Lisieux · Her Last Conversations','Thérèse of Lisieux as remembered by her sisters and others','Tr. and ed. John Clarke, OCD. Revised edition, ICS Publications, 2024. Google Books lists a second ISBN, 9781939272942. 418 pp.','https://books.google.com/books/about/St_Th%C3%A9r%C3%A8se_of_Lisieux_Her_Last_Convers.html?id=imD5EAAAQBAJ','Borrow'),
    lsYellow:source('Yellow Notebook','Mother Agnes of Jesus · Pauline Martin',carmel+'. Month by month, arranged under 1897. One of the witnesses in Last Conversations.',archive+'en/'+last+'carnet-jaune-bis/'),
    lsApril:source('Yellow Notebook · April 1897','Mother Agnes of Jesus · Pauline Martin',carmel+'. 6 April, item 3. See the link above the story to Words found.',archive+'en/archive/cj-avril-1897/'),
    lsWords:source('Paroles retrouvées',carmel,'6 April 1897. The first item here appears as the third in the archive’s English presentation of April.',archive+'archive/paroles-retrouvees/','Free','French'),
    lsWhose:source('Are Thérèse’s last words by Thérèse?','Claude Langlois',carmel+'. See especially 5–8. The English web rendering sometimes turns words into lyrics. Compare the French.',archive+'en/'+whose),
    lsWhoseFr:source('Les dernières paroles de Thérèse sont-elles de Thérèse ?','Claude Langlois',carmel+'. See section 8 on the making of the surviving notebook.',archive+whose,'Free','French')
  },
  books:{
    'lisieux-letters':{title:book,by:'Thérèse of Lisieux and correspondents',genre:'Own words',scope:'General Correspondence · two volumes · selected exchanges online',art:'therese',
      partSources:['lsMarie','ls197','lsCousin','ls092','ls258','ls21','ls29'],
      note:'Some of the most interesting pages in this collection are written by people who think they have understood Thérèse. Begin with her sister Marie’s urgent request for a very short answer. Try a second exchange before following one correspondent through the books. The person who wrote first often has something to teach the writer of the reply.',
      borrow:'For one volume, choose II. You will meet Marie the Carmelite as well as Maurice Bellière, a man Thérèse calls her brother. For the letters of a child and the thoughts of a very young novice, start earlier.',
      editions:[
        ['lsLetters2','My first choice in English. Read LT 197 with the note to which it replies. For the line about confidence which opens Pope Francis’s letter see p. 1000. Use the second volume to find names across the set.'],
        ['lsLetters1','Childhood, the struggle to enter Carmel, then the novitiate. Keep Marie Guérin and Marie Martin apart. The first is a cousin. The second, an elder sister, is also her godmother.'],
        ['lsIndex','Open the number of an outgoing letter at the Carmel. The individual exchanges above include incoming letters too. The web English is uneven. Read Clarke for close study.'],
        ['lsByName','Choose a person and stay with that correspondence. Look for a nun under the name of her family as well as her name in religion.']
      ]},
    'gaucher-therese':{title:'Saint Thérèse of Lisieux · Story of a Life',by:'Guy Gaucher, OCD',genre:'Life',scope:'A full biography · 275 pages in the Ignatius paperback',
      note:'A way to find your bearings if the notebooks left you wondering what happened when. Gaucher reads letters, poems, plays and prayers alongside the autobiographical manuscripts. Read straight through. Keep track of the people who would later have the task of telling her story. The book continues beyond the burial.',
      borrow:'Look for Story of a Life. Story of a Soul is the book by Thérèse herself. The two became particularly easy to confuse when the life was reissued with the saint’s name first.',
      editions:[
        ['lsGaucher','Choose this for a paper copy. For an older library copy search by Gaucher and the title below. The pagination differs.'],
        ['lsGaucher87','An earlier English edition of Histoire d’une vie. The ISBN and translator here refer to this printing. Ignatius does not name the translator of the reissue.'],
        ['lsGaucherIndex','For the order of the chapters in the reissue. Look under Contents for the turn from Thérèse’s illness to the accounts of her influence.']
      ]},
    'lisieux-last':{title:'Her Last Conversations',by:'Thérèse of Lisieux as remembered by her sisters and others',genre:'Testimony',scope:'Testimony from the last months · revised English volume · 418 pages',
      partSources:['lsApril'],
      note:'What would you write down at the bedside of a sister you had helped to bring up? Read selectively. The words have passed through people who loved her, compared memories and had reasons of their own for wanting particular things remembered. Begin with the story of an apron. Keep the name of the witness beside the date.',
      borrow:'Choose the revised Clarke. Three of the principal witnesses, Pauline, Céline and Marie, were her sisters twice over. The Yellow Notebook lets us follow one of them. To understand the interval between the bedside and the surviving text, read Langlois in the notes to the passage.',
      editions:[
        ['lsLast','An English selection from a much larger critical apparatus. Clarke gives the accounts of the three principal witnesses, with further recollections and words quoted in letters.'],
        ['lsYellow','Free. Follow one witness, Mother Agnes, month by month. Choose April. Avoid the concluding pages if accounts of severe illness or death are too hard to read at present.'],
        ['lsLastIndex','Look under Contents for the separate accounts by Geneviève and Marie of the Sacred Heart. An earlier edition of Clarke appeared in 1977. Ask for the revision.']
      ]}
  },
  extras:{
    'therese-marie':{person:'therese',title:'Can I love as you do?',reading:{
      source:'lsMarie',action:'Open Marie’s note',span:'Complete note · date uncertain',minutes:8,
      cue:'Read the whole note, including the request at five o’clock. Marie has just read the pages we know as Manuscript B. The archive puts a question mark beside the date.',
      second:{source:'ls197',action:'Read the reply',span:'LT 197 · 17 September 1896',cue:'Read the long reply down to the striking of nine and the signature. The sisters imagine martyrdom. Their question is whether an attraction to suffering can tell you how much someone loves God. Leave the imagined ordeal on the page.'},
      references:[['lsMarieFr','Marie’s note in French'],['ls197Fr','Thérèse’s answer in French'],['trust','The opening of the exhortation and note 1, which gives p. 1000 in Clarke’s second volume.'],['lisB','See B 4v–5r on the bird.']]},
      note:'Marie asks for a few words. How easy does her sister find it to stop writing? Look for the point at which Thérèse stops trying to persuade Marie and wonders whether she has explained herself badly. Now try [the little bird](#/read/therese-bird) as if the little bird were Marie.'},
    'therese-cousin':{person:'therese',title:'Somewhere to rest her eyes',reading:{
      source:'lsCousin',action:'Open Marie’s letter',span:'From Paris · complete letter',minutes:8,
      cue:'Read the whole letter from Paris. This Marie is Thérèse’s cousin. Looking at an unclothed figure, and then remembering the sight, has left her afraid to receive Communion.',
      second:{source:'ls092',action:'Read the reply',span:'LT 92 · 30 May 1889',cue:'Read to the signature of the novice. Keep this personal counsel in its place. Bring sacramental questions to your own priest. Persistent anguish deserves compassionate help, including professional care where needed.'},
      references:[['lsCousinFr','Marie’s letter in French'],['ls092Fr','The reply in French'],['lsEucharist','The cousin who would enter the same Carmel.']]},
      note:'Marie says she will be a nuisance before she risks saying what troubles her. Attend to the very first thing her cousin writes back. What freedom would be lost if every sight or memory had to be treated as a deliberate choice?'},
    'therese-portrait':{person:'therese',title:'The third pose',reading:{
      source:'ls258',action:'Open the letter',span:'Closing lines · after the family news',minutes:3,
      anchor:webText('I would gladly give you'),
      cue:'From the wish to give Bellière what he has asked for, read to the signature. The English stumbles over grand air. Thérèse means she looks very grand or solemn in the portrait.',
      second:{source:'ls43',action:'View the photograph',span:'Photograph 43 · 7 June 1897',cue:'Look at the two images in her hands. Then, before reading the reply, decide for yourself whether Thérèse is smiling.'},
      references:[['ls258Fr','The French of the last paragraph, especially grand air.'],['lsPhotos','Nos. 41–43. The third pose and the note on who received it.',webText('third pose')]]},
      note:'She can give a promise for eternity more readily than she can give away a picture. What does the vow of poverty mean for this particular exchange? Then open [the reply from Langrune](#/read/therese-likeness).'},
    'therese-likeness':{person:'therese',title:'A face for a letter',reading:{
      source:'ls21',action:'Read Bellière’s reply',span:'From Langrune · first two paragraphs',minutes:5,
      cue:'From the greeting, read two paragraphs. Stop before he tells her of his approach to love through trust. He takes up her phrase grand air. Read it as a solemn expression.',
      second:{source:'ls29',action:'Open the later note',span:'To the prioress and Thérèse · 29 July',cue:'The first paragraph after the greeting will do. He is sending a likeness on loan. Look for the person who already has a claim on it.'},
      references:[['ls21Fr','21 July in French'],['ls29Fr','29 July in French'],['ls43','The photograph he has just seen.']]},
      note:'[In the photograph](#/read/therese-portrait) he can see something she thought was missing. His difficulty is with nearness after death. How much of a person could be present in a life in which that person could no longer be seen or felt?'},
    'therese-apron':{person:'therese',title:'The time it takes to untie an apron',reading:{
      source:'lsApril',span:'6 April · third entry',minutes:2,
      anchor:webText('how we should never pass judgments'),
      cue:'Read item 3 only. The bell rings twice. Stop at the sentence about merit, before 7 April. The French has branches for the Christmas crib where the English has trees.',
      references:[['lsWords','Paroles retrouvées, 6 April, 1. This is the same anecdote.'],['lsWhose','Langlois, paragraphs 5–8 on the history of the surviving copy.',webText('The yellow notebook was written')],['lsWhoseFr','Langlois, original French · Paragraph 8',webText('Le carnet jaune a été rédigé')]]},
      note:'Who is the slowest person here? Three women know the answer. How many know why? It takes very little time for one sister to make a judgement. It took considerably longer for the account of her mistake to reach us.'}
  }
} satisfies Batch
