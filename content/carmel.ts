import {s,webText,type Batch} from './batch.ts'
import {lewis} from './lewis.ts'
const name='John of the Cross'
const book='john-lewis'
const by='David Lewis'
const title='Life of St. John of the Cross of the Order of Our Lady of Mount Carmel'
const asc='The Ascent of Mount Carmel'
const dark='The Dark Night of the Soul'
const works='The Collected Works of St. John of the Cross'
const cw='Tr. Kieran Kavanaugh and Otilio Rodriguez OCD. Introductions by Kavanaugh. Revised ed., ICS Publications, Washington DC, 1991.'
const rev='Tr. David Lewis, corrected by Benedict Zimmermann OCD. London, Thomas Baker, '
const snap=(topic:string,link:string)=>s('Saint John of the Cross · '+topic,'Kieran Kavanaugh OCD','From the biographical introduction to '+works+'. '+cw,link)
export default {
  sources:{
    juanL2Pdf:s(title,by,'Compiled, translated and edited by Lewis. Thomas Baker, London, 1897. Cornell copy via Internet Archive, PDF about 6 MB. Add 14 to the page number. Local extract without footnote, paragraph breaks added.','https://archive.org/download/cu31924029422908/cu31924029422908.pdf'),
    juanL2:s(title,by,'1897. Cornell University Library copy at Internet Archive. Page images and other formats. Check the images before relying on the automatic transcription.','https://archive.org/details/cu31924029422908'),
    juanA:s(asc,name,rev+'1906. PDF via Internet Archive. II.22.3–4 is transcribed here with reading breaks, punctuation spacing normalised and footnote marks omitted.','https://archive.org/download/TheAscentOfMountCarmel/TheAscentOfMountCarmel.pdf'),
    juanD:s(dark,name,rev+'1908. PDF via Internet Archive. For Book I, chapter IX add 32 to printed page numbers.','https://archive.org/download/TheDarkNightOfTheSoul1908/TheDarkNightOfTheSoul1908.pdf'),
    juanCo:s(works,name,cw+' 814 pp. ISBN 9780935216141.','https://www.icspublications.org/collections/john-of-the-cross/products/the-collected-works-of-st-john-of-the-cross','Purchase'),
    juanHardy:s('John of the Cross · Man and Mystic','Richard P. Hardy','ICS Publications. 192 pp. ISBN 9781939272270.','https://www.icspublications.org/collections/ics-titles/products/john-of-the-cross-man-and-mystic','Purchase'),
    juanYouth:snap('Biographical Sketch','https://www.icspublications.org/pages/saint-john-of-the-cross-biographical-sketch'),
    juanIdeal:snap('The Teresian Ideal','https://www.icspublications.org/pages/saint-john-of-the-cross-the-teresian-ideal'),
    juanConf:snap('Conflicts of Jurisdiction','https://www.icspublications.org/pages/saint-john-of-the-cross-conflicts-of-jurisdiction'),
    juanBio:snap('A Portrait of the Saint','https://www.icspublications.org/pages/saint-john-of-the-cross-a-portrait-of-the-saint'),
    juanLit:s('Saint John of the Cross','Benedict XVI','General audience, 16 February 2011. The reform, the major writings and the poverty behind John’s teaching.','https://www.vatican.va/content/benedict-xvi/en/audiences/2011/documents/hf_ben-xvi_aud_20110216.html'),
    juanWord:s('Christ Jesus · Mediator and fullness of all Revelation','Catechism of the Catholic Church','Part I, section I, chapter 2, article 1, paragraphs 65–67. Includes a quotation from Ascent II.22 in a different translation.','https://www.vatican.va/content/catechism/en/part_one/section_one/chapter_two/article_1/iii_christ_jesus_mediator_and_fullness_of_all_revelation.index.html'),
    hebHead:s('The Letter to the Hebrews','New American Bible, Revised Edition','USCCB. Introduction, especially the first paragraph on authorship.','https://bible.usccb.org/bible/hebrews/0'),
    heb1:s('Hebrews 1','New American Bible, Revised Edition','USCCB. Read vv. 1–4 beside Ascent II.22.','https://bible.usccb.org/bible/hebrews/1')
  },
  art:{
    gijon:{file:'juan.jpg',size:[1220,1739],title:'Saint John of the Cross',maker:'Francisco Antonio Gijón',date:'1675',collection:'National Gallery of Art, Washington · Patrons’ Permanent Fund · 2003.124.1 · painted and gilded wood',licence:'CC0 · NGA Open Access',licenceUrl:'https://creativecommons.org/publicdomain/zero/1.0/',url:'https://commons.wikimedia.org/wiki/File:Francisco_Antonio_Gij%C3%B3n%2C_Saint_John_of_the_Cross_%28San_Juan_de_la_Cruz%29%2C_1675%2C_NGA_128354.jpg',checked:'2026-12-26',alt:'The wooden figure of a friar looks upwards, one hand held out and an open book resting on the other. Gold catches the folds of his mantle.'}
  },
  books:{
    [book]:{title,by,genre:'Life',art:'gijon',scope:'A nineteenth-century compilation · preface and all 22 chapters, 300 pages of narrative',
      note:'Lewis tells the life of a man who went hungry in more than one house, who had authority over other people’s food and who became utterly dependent on the goodwill of other men. Follow the route of supplies. The compiler is committed to the reform and to the truth of extraordinary stories. Watch for occasions when he identifies his informant.',
      editions:[['juanL2Pdf','Use this 1897 printing for the guide. Begin with the preface on file page 9. Chapter VI starts on printed p. 87, despite the contents. The sittings run through The End on 300, before the index.','page=9'],['juanL2','For the same edition in a page turner or to find a particular word.'],['juanYouth','For a modern Carmelite introduction in four pages online, start with the early years and follow Continue Reading.']]},
    'john-hardy':{title:'John of the Cross · Man and Mystic',by:'Richard P. Hardy',genre:'Life',scope:'A short modern biography',art:'gijon',
      note:'An alternative for a first reading if the older Life’s many religious houses and changes of authority prove hard to follow. Try Kavanaugh’s portrait of John first. Keep one small incident from it to compare with the man you meet in Hardy.',
      editions:[['juanHardy','Publisher’s description and edition. Choose this for an introduction in a single volume.'],['juanBio','A different, free introduction by Kavanaugh. Try the story of the woman sweeping the floor.']]},
    'ascent':{title:asc,by:name,genre:'Own words',scope:'The unfinished treatise in three books · includes commentary on the poem of the night',
      note:'Start with a single chapter, II.22. John is far more interested in what God has already said than in sorting remarkable experiences by kind. Go back to his poem before starting Book I. Later compare the commentary on the same lines in the Dark Night.',
      editions:[['juanCo','Use Kavanaugh and Rodriguez for reading the treatises together with John’s poetry and letters. Paragraph divisions may differ from Lewis.'],['juanA','For the open older edition, II.22 begins on printed p. 182. Paragraphs 3–4 are on pp. 183–185.','page=223'],['juanWord','The Catechism on public and private revelation, paragraphs 65–67.']]},
    'john-night':{title:dark,by:name,genre:'Own words',scope:'Two books on the night of sense and the night of spirit',
      note:'Try I.9 as a question about interpretation. A loss of pleasure on its own tells John too little. Read the chapter to the end before taking up I.10, addressed to people already understood to be in this particular passage of prayer. The tests are historical spiritual counsel. They cannot diagnose someone’s distress.',
      editions:[['juanD','Free older version. Begin with printed pp. 34–40, then go back to the opening stanzas and Book I.','page=66'],['juanCo','The revised ICS edition for the relation to the Ascent and the rest of his writing.']]}
  },
  guides:{[book]:lewis},
  extras:{
    'one-word':{person:'john-cross',title:'What more could God say?',note:'The argument is about seeking a further revelation. Read the list of ways Christ belongs to us, from brother to reward. Which would you have expected in an answer about visions? John follows the traditional attribution of Hebrews to Paul. The letter itself names no author.',
      reading:{source:'juanA',span:'II.22.3–4 · pp. 183–185',anchor:'page=224',local:['ascent',0,1],minutes:7,cue:'Begin at paragraph 3, the reply to a question about the prophets. Read to the end of 4 on p. 185, where the last reference is to Colossians 2.9. Compare Hebrews 1.1–4 and Matthew 17.5.'}},
    'senses':{person:'john-cross',title:'A single sign will not do',note:'John distinguishes a change in the way a person prays from several other causes of distress, and allows them to coincide. The language about illness is of his time. His distinctions should never be used to postpone care.',
      reading:{source:'juanD',span:'Book I, chapter IX · pp. 34–40',anchor:'page=66',minutes:12,cue:'Read the entire chapter, beginning on 34 with the possible causes of dryness. Do not miss the third sign on 39 or the qualifications on 40. Stop before the advice in chapter X.'}},
    'gaoler':{person:'john-cross',title:'Paper and ink',note:'Later readers can give the gaoler credit for helping a poet. How little of the future of these poems could he have known?',
      reading:{source:'juanConf',span:'Toledo · from the seizure to the escape',anchor:webText('On the night of December'),minutes:6,cue:'In Conflicts of Jurisdiction find 2 December 1577. Read the four paragraphs from the arrest to John’s care in hiding. Stop at the new nuncio. The account includes physical abuse.'}},
    'shoes':{person:'john-cross',title:'A woman sweeping the floor',note:'A reform called barefoot and a nun without shoes. What could an observer have got wrong?',
      reading:{source:'juanBio',span:'A Portrait of the Saint · three paragraphs',anchor:webText('One day, entering the convent'),minutes:3,cue:'Start with the woman sweeping. Read on through the visit to the sick and the note on his humour. Stop before his responsibilities as prior.'}}
  },
  people:[
    {id:'john-cross',name,aliases:['Juan de Yepes','San Juan de la Cruz','John of Saint Matthias','Jean de la Croix','Juan de Santo Matía'],dates:'1542–1591',century:16,place:'Medina del Campo, Toledo and Úbeda, Spain',region:'Iberia',setting:'Catholic',states:['Carmelite','Priest','Carer','Poet','Prisoner','Spiritual guide','Doctor of the Church'],themes:['Detachment','Illness','Care','Discernment','Visions','Spiritual dryness','Contemplation','Poverty','Prayer','Scripture','Union with God'],art:'gijon',extended:true,
      recognition:[['Catholic','us26','Latin Church in the US · 14 December, PDF p. 48','page=48']],
      title:'What a little relief was worth',
      scene:'The doctors offer a poor Carmelite house a very expensive remedy for a lay brother. They can promise very little. John, a hard man to persuade when the friars in charge of supplies want to go out begging, has to decide whether to pay for it.',
      question:'Who is entitled to be detached from another man’s pain?',
      reading:{source:'juanL2Pdf',span:'XI · last paragraph, pp. 168–169',minutes:2,anchor:'page=182',local:['juan',0,0],cue:'Begin on file page 182 with the apparent contradiction of a man living on alms who discouraged begging. Read through the three lines of the next page. The procurators looked after the house’s material needs.'},
      sections:[
        ['Who is barefoot?','His mother Catalina earned money by weaving after the death of his father. In Medina del Campo Juan worked at a hospital and collected alms. He went on to study at Salamanca as a Carmelite friar. In 1567, newly ordained and considering a more solitary life, he met Teresa of Ávila. She wanted his help with a reform of the friars. The following year he made a monastery out of a farmhouse at Duruelo.',
          'The name of the reform, Discalced, means unshod. In Kavanaugh’s portrait, John comes upon a nun sweeping without shoes and goes out to raise money for a pair. Someone has noticed why her feet are bare. A person who thinks of deprivation as a good in itself might not even have seen a need.'],
        ['When the sensible world goes dark','A struggle over authority in Carmel led to his capture by other Carmelites in 1577. In confinement at Toledo he composed poetry. A more sympathetic gaoler provided writing materials. John used the little freedom he was given to plan an escape. After his return to ministry he wrote about prayer, partly in the form of commentaries on verse.',
          'It is tempting to identify the dark night of the poem with the prison. In the treatises John has a more particular question. If God is beyond anything the senses can offer, why should loss of the pleasure once found in prayer mean loss of God? A person may be learning a new way to receive, to love even without the reward of feeling devout. In the Dark Night John spends a chapter on the dangers of mistaking one kind of dryness for another. The poem should never be made an explanation of someone else’s suffering.'],
        ['What God has given','In the Ascent he imagines God answering the person who would like a new revelation. What could God possibly give that was withheld in giving the Son? John directs attention to the humanity of Christ. To relinquish the desire for some secret knowledge need take one no distance at all from the body.',
          'During his own last illness at Úbeda the superior resented the trouble and expense of caring for him. In Lewis’s account a friar removed from responsibility for the sick still manages to send word to the provincial superior. Keep him in view when the dying man asks pardon for the trouble he has caused. Forgiveness here has room for somebody who objects to bad care.']
      ],
      response:'Consider a small expense that would make another person’s day less painful. If the benefit would be modest, who is best placed to judge whether it would be worth having?',
      evidence:[['juanYouth','The early years, his family, the hospital and university.'],['juanIdeal','Teresa and Duruelo. The two accounts differ in detail about the first community.'],['juanLit','Benedict XVI on the meeting in 1567, Toledo, the writings and John’s death.'],['juanConf','Imprisonment and escape. For the prior at Úbeda see Final Years.'],['juanBio','The nun and the cost of care. The modern account adds that he administered the medicine himself.',webText('One day, entering the convent')],['juanL2Pdf','Lewis, a later compiler of Carmelite Lives, names his sources in the preface. For the infirmarian and his message see XIX, p. 271.','page=285'],['juanA','II.22.3–4. Compare Zimmermann’s reading of the poem in the introductory essay, XVI.','page=224'],['juanD','I.9, on alternative accounts of dryness and the possibility of overlap.','page=66'],['heb1','The beginning of Hebrews as read by John.'],['hebHead','On the traditional ascription to Paul.']],
      books:[book,'ascent','john-night','john-hardy'],deeper:['ascent','Read II.22.3–4. Follow what happens to the argument about visions when John turns to Christ’s human body. Then read on in the chapter for the place he makes for the judgement of other people.','one-word'],next:['isaac','An earlier recluse bows to an apparent visitor from heaven. For many months afterwards his brothers have to care for him.']}
  ]
} satisfies Batch
