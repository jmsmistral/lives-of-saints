import {s,type Batch} from './batch.ts'
const name='Martín de Porres'
const title='Vida admirable del bienaventurado fray Martín de Porres'
const val='José Manuel Valdés'
const old='porres-vida'
const text='porresValdes'
const surgeon='Martín de Porres, cirujano'
const doc='Hermilio Valdizán'
const history='Black Saint of the Americas · The Life and Afterlife of Martín de Porres'
const historian='Celia Cussen'
const english='St. Martin de Porres · Apostle of Charity'
const nun='Giuliana Cavallini'
export default {
  sources:{
    porresValdes:s(title,val,'Huerta y C.ª, Lima, 1863 reprint. Author spelt Valdez on the title page. Graduate Theological Union copy via Internet Archive. Add six to the printed page. Selected passages translated here.','https://archive.org/download/vidaadmirabledel0000vald/vidaadmirabledel0000vald.pdf','Free','Spanish · English selections here'),
    porresIA:s(title,val,'Internet Archive record and viewer. The library notes creasing, some torn leaves and a sticker near the end of this copy.','https://archive.org/details/vidaadmirabledel0000vald','Free','Spanish'),
    porresSkill:s(surgeon,doc,'Rome, Vespasiani, 1913. Duke University Libraries, bound with other papers. The title page is at file page 267, the narrative starts at 273. The testimonies on p. 23 are translated here.','https://archive.org/download/martndeporrescir01vald/martndeporrescir01vald.pdf','Free','Spanish · English selection here'),
    porresBurial:s(history,historian,'Cambridge University Press, 2014. The first ten pages of the introduction and their notes.','https://assets.cambridge.org/97811070/34372/excerpt/9781107034372_excerpt.pdf','Preview'),
    porresHistory:s(history,historian,'Cambridge University Press, 2014. ISBN 9781107034372. Publisher record, contents and institutional access.','https://www.cambridge.org/core/books/black-saint-of-the-americas/5FA3666334DB2995C2992D03D04817EA','Purchase'),
    porresArchive:s('Cross and Crown Series of Spirituality','Archives of the Province of St Albert the Great, USA','Volume 26 (1963) for Cavallini and the English translator Caroline Holland. Collection description, with restrictions on consulting originals.','https://archives.opcentral.org/repositories/2/archival_objects/2134','Uncertain'),
    porresCav:s(english,nun,'TAN Books and Publishers, 1979 reprint, 254 pp. ISBN 9780895550927. Google Books record and description.','https://books.google.com/books/about/St_Martin_de_Porres.html?id=YS1CPgAACAAJ','Uncertain'),
    porresJohn:s('Rito de canonización del beato Martín de Porres','John XXIII','Homily, 6 May 1962. The Saint’s charity in relation to the cross.','https://www.vatican.va/content/john-xxiii/es/homilies/1962/documents/hf_j-xxiii_hom_19620506_martino-porres.html','Free','Spanish')
  },
  art:{
    porresG2:{file:'porresG2.jpg',size:[1600,1214],title:'The great cloister at Santo Domingo, Lima',maker:'Marie Thérèse Hébert and Jean Robert Thibault',date:'2013',collection:'Flickr via Wikimedia Commons',licence:'CC BY-SA 2.0 · resized',licenceUrl:'https://creativecommons.org/licenses/by-sa/2.0/',url:'https://commons.wikimedia.org/wiki/File:Lima%2C_Peru_Monastery_of_Santo_Domingo.jpg',checked:'2026-12-26',alt:'An arcade in two storeys around a sunlit garden. The bell tower rises beyond the orange arches of the cloister.'},
    porresMap:{file:'porresMap.jpg',size:[1600,1131],title:'Planta de la muy yllustre ciudad de los Reyes',maker:'Bernardo Clemente Príncipe',date:'1674',collection:'Library of Congress · map of Lima, via Wikimedia Commons',licence:'Public domain',licenceUrl:'https://creativecommons.org/publicdomain/mark/1.0/',url:'https://commons.wikimedia.org/wiki/File:Plano_antiguo_de_Lima_01.jpg',checked:'2026-12-26',alt:'The gridded streets of Lima, with a bridge across the river and smaller settlements under the hills on the other side.'}
  },
  books:{
    [old]:{title,by:val,genre:'Life',scope:'Peruvian devotional biography · nineteenth-century reprint',art:'porresG2',
      note:'Read a few episodes first. The author, a physician, can be both attentive to a dressing and certain of a miracle. In the prologue he tells us what he believes he has in common with Martín. He also explains his reliance on a printed collection of testimony. For the whole book go on from there through his defence of the holy life as a subject for history.',
      editions:[[text,'Begin with Prólogo del autor, then the introduction and chapter I. Use the page images. The automatic transcription often confuses the letters.','page=15'],['porresIA','The other reader for the same copy. Look under Valdés.']]},
    'black-saint':{title:history,by:historian,genre:'Commentary',scope:'Historical biography and the history of his cult · eight chapters',art:'porresMap',
      note:'My choice for a long reading in English. The opening asks a good deal of anyone unaccustomed to relics. Stay for the change of scale as Cussen turns to a whole city’s investment in Martín’s reputation. After Part I, try chapter 5 on the making of a written Life alongside the prologue of Valdés.',
      editions:[['porresBurial','Free beginning, pp. 1–10 of a 16-page introduction. For the question about whose testimony counts, see p. 10.','page=1'],['porresHistory','Full edition through the press or a subscribing library. See Part I, especially chapter 3 on healing and faith, pp. 64–84.']]},
    'porres-surgeon':{title:surgeon,by:doc,genre:'Commentary',scope:'A study of his work by a Peruvian historian of medicine · 1913',
      note:'Begin at the end. A pupil remembers learning a trade. Work back through the evidence on the infirmary and the duties of a barber. The writer’s language about race and his romantic treatment of the parents at the outset need a critical reader.',
      editions:[['porresSkill','Read the two witnesses at 23, then pp. 10–13 with the notes that follow the essay. The scan contains several unrelated works before this one.','page=291']]},
    'porres-charity':{title:english,by:nun,genre:'Life',scope:'An English devotional Life arranged by episode',
      note:'For someone who would like to read a little at a time. The description explains that the author drew together episodes from witnesses to the cause. Do not expect a chronological account or a transcript of the proceedings. Look for the whole book by ISBN.',
      editions:[['porresCav','Reprint and description. This is a catalogue entry, without an open text.'],['porresArchive','For the 1963 English translation, look for volume 26.']]}
  },
  extras:{
    'porres-pupil':{person:'porres',title:'On whom did he practise?',note:'Watch the grammatical subject change inside the second deposition. The sick man becomes the apprentice. The master barber offers something more intimate than an explanation. Why might that be the man’s first visit on coming back to Peru?',
      reading:{source:'porresSkill',span:'p. 23 · the first two full paragraphs',minutes:2,anchor:'page=291',local:['valdizan',0,0],cue:'Read from the evidence of Esplana through Juan Vásquez’s return from Chile. A Licenciado held a degree. The author quotes only part of the second deposition.'}},
    'porres-dish':{person:'porres',title:'A place at the dish',note:'On p. 63 the author has argued that animals have the same maker and sustainer as we do. Here the first act of mercy is to notice an animal that has not come out of its hole. Which of the three creatures is most in need of persuasion?',
      reading:{source:text,span:'p. 65 · second paragraph',minutes:2,anchor:'page=71',local:['porres',3,3],cue:'Read the incident of the cat, the dog and the mouse, up to the amusement of the witnesses. It belongs to the hagiographic tradition. The friars’ enjoyment is part of the story.'}},
    'porres-grave':{person:'porres',title:'Who can touch the grave?',note:'The historian can recover the names of the friars, officials and a man who reported a cure. Look at what a friend could build and at the restrictions on a single candle. What makes someone a saint in the eyes of a city?',
      reading:{source:'porresBurial',span:'Introduction · pp. 1–2',minutes:4,anchor:'page=1',cue:'Begins with a vivid account of the exhumation in March 1664. Read the reported healing of Juan Criollo as testimony. Continue through the explanation of the chapel on p. 2 and stop before the paragraph on Martín’s parentage.'}}
  },
  people:[
    {id:'porres',name,aliases:['Martin de Porres','Martín de Porras','Fray Escoba','Martin of Lima'],dates:'1579–1639',century:17,place:'Lima, Viceroyalty of Peru',region:'South America',setting:'Catholic',states:['Barber','Carer','Dominican','Religious brother','Teacher'],themes:['Racism','Care of the sick','Slavery','Authority','Obedience','Work','Poverty','Prayer','Animals','Healing','Relics'],art:'porresG2',extended:true,
      recognition:[['Catholic','porresJohn','Canonised by John XXIII, 6 May 1962'],['Catholic','us26','Latin Church in the US · 3 November, file page 44','page=44']],
      title:'What he took to the provincial',
      scene:'Martín has been punished for bringing a wounded man into the convent. He goes to the kitchen. A little later he takes a dish of roasted roots to the superior who punished him. The man who tells us this thinks they may have been cassava.',
      question:'Is Martín going to apologise?',
      reading:{source:text,span:'pp. 61–63 · the wounded man',minutes:4,anchor:'page=67',local:['porres',0,2],cue:'Start at the foot of p. 61 with the growing numbers at the gate. Read through the exchange with the provincial, the superior responsible for the order in the region. Stop at the head of 63. The Life describes corporal punishment.'},
      sections:[
        ['A trade practised on a teacher','There was a time when Martín was the man on whom a beginner could practise. Hermilio Valdizán quotes a witness, Juan Vásquez, who came to him sick and with nowhere else to go, learnt barbering in his cell and began to exercise the art on the master. It is a wonderfully awkward detail for anyone who thinks the sick came only to receive things.',
          'Martín himself had learnt the trade as a boy in Lima. It included treating wounds. His mother Ana Velázquez, born in Panama, was a woman of African ancestry who had been enslaved. Martín was born free. His father Juan de Porras had social standing. It did not pass undiminished to the son of an unmarried couple in a city so minutely concerned with ancestry and colour.'],
        ['Work within the enclosure','He entered the Dominican house of the Rosary as a donado, a man who gave his service to the house without the standing of a professed lay brother. Valdés tells us that his father objected, that Martín preferred the lower place and that after nine years he was admitted to profession in 1603. The author’s certainty about Martín’s humility leaves little room to ask what a young man in his position could have expected to be offered.',
          'The infirmary served people enslaved by the convent as well as the friars, paid servants and Indigenous workers. Martín spent much of his life there. The person he sought in prayer before the crucifix was a man whose own wounds were inflicted under authority. That should give us some difficulty with the ease with which the Life passes over the punishment of Martín.'],
        ['Two sorts of urgency','The first time, he finds room in his sister’s house. We hear nothing of what looking after the patients there cost her. The second time, even the interval needed to get a man across to that house is too long. Only after the wound has been dressed and the man sent on does Martín have time to reason with the provincial.',
          'For Valdés the healing is miraculous. Yet the argument he gives Martín would still stand if the patient had died. It rests entirely on what love required when a man lay bleeding. Why should the command to love a neighbour have less force than a command issued in a religious house?'],
        ['A place on the map','Martín died in 1639. A quarter of a century later a friend had a chapel built where his cell had been. In her history of his cult Celia Cussen follows the movement of the bones and even the earth from his grave. People of very different stations wanted to be near him. It would be a mistake to assume that the inequalities of the city had been healed.']
      ],
      response:'Read the words assigned to Martín once more. How much of what he says to his superior could he have said without bringing the food?',
      evidence:[['porresBurial','Pp. 1–2 and 10, the burial, parents and racial categories in colonial Peru.','page=1'],[text,'Title page and author’s prologue. Valdés, a professor of medicine, drew on earlier Lives and on testimony printed in 1721. This is his telling, including the dialogue.','page=15'],[text,'I–II, the trade, entry and disputed chronology of profession. Compare the conflicting accounts named on 26.','page=23'],['porresSkill','P. 11, who was treated in the infirmary.','page=279'],['porresSkill','P. 23. The physician’s account includes the testimony of Luis Bernardo de Esplana and part of Juan Vásquez’s deposition.','page=291'],[text,'Pp. 61–65, the provincial and the beginning of the section on animals. I have kept the phrase about administering discipline, a form of physical punishment.','page=67'],[text,'P. 160, the crucifix and the death on 3 November.','page=166'],['porresJohn','The cross and the provision of clothing, food and medicine.']],
      books:[old,'black-saint','porres-surgeon','porres-charity'],deeper:['porres-surgeon','Return to the cell with someone able to speak about what he learnt there. Watch where Juan goes first on his return from Chile.','porres-pupil'],next:['philothei','An Athenian nun also had a room put to an unauthorised use. People fleeing enslavement needed a place where no one would think to look.']}
  ]
} satisfies Batch
