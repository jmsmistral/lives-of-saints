import {s,type Batch} from './batch.ts'
const name='Camillus de Lellis'
const title='The Life of S. Camillus of Lellis'
const by='Sanzio Cicatelli and Pantaleone Dolera'
const book='minister'
const text='camE'
const letter='Testamentary Letter'
const sister='A Sister of Mercy'
const lyons='Camillus de Lellis, the Hospital Saint'
export default {
  sources:{
    camE:s(title,by,'Founder of the Clerks Regular, Ministers of the Sick. T. Richardson and Son, 1850, pp. 1–386. Translator unnamed in the preface, p. xii. Google scan via Internet Archive. Add 29 for the PDF page.','https://archive.org/download/LifeOfSCamillusOfLellis/LifeOfSCamillusOfLellis.pdf'),
    camIA:s(title,by,'Catalogue and alternative viewer. See the contents in the book itself, pp. xv–xviii. The catalogue transcription has errors in the page numbers.','https://archive.org/details/LifeOfSCamillusOfLellis'),
    camIt:s('Vita del P. Camillo de Lellis','Sanzio Cicatelli','Piero Sannazzaro, ed. Rome, Curia Generalizia, 1980. The manuscript Life and material from the printed Lives. Camillian General Archive.','https://archiviogenerale.camilliani.org/repository/file/pdf/cicatelli.pdf','Free','Italian'),
    camT:s(letter,name,'Rome, June and July 1614. English pamphlet edited by the Office of Communication of the Fourth Centenary. The editor describes separately signed copies for the houses. Translator not specified.','https://www.camilliani.org/wp-content/uploads/2014/07/TestamentoSanCamilloINGLESE.pdf'),
    camFriars:s('The conversion of St. Camillus','Camillian Communications Office','1 February 2021. On the observance of 2 February in the Order.','https://www.camilliani.org/en/the-conversion-of-st-camillus-2/'),
    camRules:s('Audience with the Camillian family','Pope Francis','18 March 2019. Quotes the Rules of the Company of the Servants of the Sick, 1584, XXVII.','https://press.vatican.va/content/salastampa/en/bollettino/pubblico/2019/03/18/190318d.html'),
    camH:s(lyons,sister,'Benziger Brothers, 1917. New York Public Library copy, Google scan via Internet Archive. The title page is anonymous.','https://archive.org/download/CamillusDeLellis/CamillusDeLellis.pdf'),
    camHI:s(lyons,sister,'Internet Archive catalogue, attributing the book to Sister Mary Camilla Lyons. Includes the chapter list and a viewer.','https://archive.org/details/CamillusDeLellis')
  },
  art:{
    camillus:{file:'camillus.jpg',size:[1087,1800],title:'Camillus points to the ward at San Giacomo',maker:'Unidentified engraver',date:'English Life, 1850',collection:'Frontispiece · University of California copy, Google scan via Internet Archive, file p. 13',licence:'Public domain',licenceUrl:'https://creativecommons.org/publicdomain/mark/1.0/',url:'https://archive.org/details/LifeOfSCamillusOfLellis',checked:'2026-12-26',alt:'Camillus kneels between a crucifix and an open doorway into a hospital ward. One hand points towards the row of beds. Christ reaches down towards him.'}
  },
  books:{
    [book]:{title,by,genre:'Life',art:'camillus',scope:'Three books · narrative to the death, then studies of the virtues',
      note:'Choose the English volume for a sustained reading. I and II tell the story in order, with some fierce judgements along the way. Then turn to III, IV on service in the hospitals and XVII on prayer. The English book draws on two writers of the order. For the voice of a man who actually took vows alongside Camillus read Cicatelli in Italian.',
      editions:[[text,'Start at Book I, chapter I. Use the printed pages. After the opening account of the family, give special attention to the right leg.','page=30'],['camIA','Use the second viewer if the scan is slow. The preface identifies the two Italian authors.'],['camIt','A different text. The manuscript runs to 1609. Sannazzaro supplies an ending from the 1624 edition and records changes between versions in his notes. See especially the introduction, p. VIII.','page=8']]},
    'camillian-letter':{title:letter,by:name,genre:'Own words',scope:'A final charge to the men of the order · two pages of text',
      note:'Read the whole. The repeated warnings can be trying until one grasps how easy it might be for a community to free its priests for duties apparently more sacred. He will not have it. The letter ends with his own need for the priests.',
      editions:[['camT','Begin at the greeting to fathers and brothers on the second page. Finish with the blessings on the third. The English is at times awkward.','page=2']]},
    'hospital-saint':{title:lyons,by:sister,genre:'Life',scope:'A shorter English retelling · 1917',
      note:'For a reader who wants an uninterrupted narrative and finds the three books too long. Look at the note on p. 13 before starting. The author acknowledges her debt to the 1850 book, so agreement between the two is of little value as independent confirmation.',
      editions:[['camH','Start with chapter I, p. 17, after the note and contents. Page images.','page=26'],['camHI','For the attribution and table of contents.']]}
  },
  extras:{
    'camillus-music':{person:'camillus',title:'After Vespers',note:'It matters that he too enjoys church music. Which word describes what the callers in the ward have in common? Read it with the story of Thérèse and the distant music. Her ear can hold two sounds together.',
      reading:{source:text,span:'III, XVII · pp. 384–385',minutes:2,anchor:'page=413',local:['camillus',1,1],cue:'Begin with the visits to the stations and listen through his answer to his companion after evening prayer. Stop before the Jubilee of 1600.'}},
    'camillus-bed':{person:'camillus',title:'After the medicine',note:'A bit of orange or pomegranate appears on the same page as the examination before communion. Find the two questions the attendant must ask before doing anything for the communicant.',
      reading:{source:text,span:'II, XIV · pp. 170–172',minutes:4,anchor:'page=199',cue:'Start when he has finished his long prayer and goes round the beds again. Follow him from winter to summer. Stop with his own bandage and the return to the hospital for Mass.'}},
    'camillus-charge':{person:'camillus',title:'One name for them all',note:'Camillus is close to death. Listen to the two things he will not have separated. Who must now take care of him, and what does he ask them to do as soon as he dies?',
      reading:{source:'camT',span:'Letter · second half',minutes:4,anchor:'page=3',cue:'On file page 3 start with his appeal for union between fathers and brothers. Read to his blessings and the date. A bull here is a formal papal document. Suffrages are prayers for the dead.'}}
  },
  people:[
    {id:'camillus',name,aliases:['Camillo de Lellis','Camillus of Lellis','Camillo di Lellis'],dates:'1550–1614',century:16,place:'Abruzzo, Rome and Milan, Italy',region:'Italy',setting:'Catholic',states:['Soldier','Carer','Founder','Priest'],themes:['Care of the sick','Conversion','Work','Authority','Illness','Prayer','Care for the dying','Obedience','Poverty','The body'],art:'camillus',extended:true,
      recognition:[['Catholic','us26','Latin Church in the US · 18 July in the proper calendar, file pages 11 and 34','page=34']],
      title:'A complaint about the broth',
      scene:'In Milan the men responsible for the hospital had a difficult visitor. He told them about the meat. He had opinions about the wine. Camillus had recently given up the government of his order. Apparently no one had relieved him of the duty of making a nuisance of himself.',
      question:'Why did a man who could clean the floor himself keep going back to the men in charge?',
      reading:{source:text,span:'II, XIII · opening of p. 167',minutes:2,anchor:'page=196',local:['camillus',0,0],cue:'Begin when the writers return to Milan. Stop after the change of wards, just before the summons to Genoa. The priors here have responsibility for supplies.'},
      sections:[
        ['The other side of the bed','At San Giacomo in Rome a young soldier had looked for treatment for a persistent wound above the ankle. Taken on as a servant, he quarrelled and gambled and left sick people unattended. The superintendent found playing cards under his pillow. That was the end of the job.',
          'Camillus went back to soldiering. Destitution brought him to building work for the Capuchins. His order dates his conversion to a journey back to Manfredonia on 2 February 1575, the day after counsel from a friar. He tried hard to become a friar himself. The wound repeatedly got in the way. At San Giacomo he rose to be superintendent. Now he was the man hiding between beds to see how long a patient had to wait for an answer.'],
        ['From watching to speaking up','The old Life blames paid attendants with a readiness that ought to give us pause. What provision was made for their rest? Surveillance had its limits even for Camillus. In 1582 he began looking for men willing to give the care of a mother to her sick child. He became a priest in 1584. At their profession in 1591 the men promised lifelong service even in times of plague.',
          'When he resigned as superior in 1607, the habit of noticing stayed with him. Sanzio Cicatelli, one of the men who took the vows, says that he had almost become the advocate and agent of the poor. Read the list again. A scraper he could procure. To alter a building he had to keep asking someone with the power to say no. Cicatelli locates the little rooms in Naples and the question of the women’s ward in Milan. The English Life brings them together and makes the outcome sound much more certain.'],
        ['What could a priest be spared?','Shortly before his death Camillus wrote to the houses of the order. He insisted that spiritual care should never be offered alone, apart from care of the body. The same name, Ministers of the Sick, belonged to the priests and the brothers. His leg still needed dressing. Soon someone would be asking him whether he could take a little refreshment.',
          'It would be easy to say that God cared for these people’s souls and therefore wanted them well enough to pray. That would leave us very little to say about the feet of a person too ill ever to pray again. What if, in Christ, God’s concern for those feet goes all the way down to the roughness of the floor?']
      ],
      response:'Remember a small discomfort someone has mentioned twice. If the remedy is out of your hands, could you help them get a hearing?',
      evidence:[[text,'I, II–III, pp. 8–9. The wound and the cards.','page=37'],['camFriars','The work, the friar and the return journey.'],[text,'I, VI–IX, pp. 20–30. Watch the role of the hospital servant change.','page=49'],[text,'I, XII, pp. 40–41, ordination and first Mass.','page=69'],['camRules','For the mother and child in the rule.'],[text,'I, XXVIII–XXIX, pp. 104–108, including Cicatelli among the professed.','page=133'],[text,'II, XII–XIII, resignation and the visit to Milan.','page=190'],['camIt','P. 226, paletta di ferro. Note Avocato and the distinction between Naples and Milan.','page=238'],['camIt','P. 405, note 636. The music after Vespers, from the printing of 1615, p. 235.','page=417'],['camT','Second page of the letter, on the work of the priests and brothers.','page=3'],[text,'II, XX, pp. 211–212. The last offer of refreshment.','page=240']],
      books:[book,'camillian-letter','hospital-saint'],deeper:['camillian-letter','A dying man is anxious about a possible division of labour. See which words in their common name Camillus still has to defend.','camillus-charge'],next:['porphyrios','In an Athens clinic a priest who was often ill himself had to find out how to pray in the midst of other people’s distress.']}
  ]
} satisfies Batch
