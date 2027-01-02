import {s,webText,type Batch} from './batch.ts'
const title='La terre qui guérit'
const author='Patrizia Cattaneo'
const life='Saint Rafqa, The Lebanese Nun'
const by='Paul Sfeir'
const first='rafqa-cattaneo'
const second='rafqa-sfeir'
const coast=webText('Sister Ursula Doumit suffered from arthritis')
const wound=webText('On a Thursday, the feast of the Blessed Sacrament')
const school=webText('She was sent to the seminary in Ghazir')
export default {
  sources:{
    rafV:s('The canonisation of five blesseds · Trinity Sunday','John Paul II','10 June 2001. See paragraph 1 for the names and paragraph 6 for Rafqa and the Middle East.','https://www.vatican.va/content/john-paul-ii/en/homilies/2001/documents/hf_jp-ii_hom_20010610_canonizzazione.html'),
    rafLife:s('Biography · Saint Rafqa','St Joseph Monastery, Jrabta','The community’s account. The section on the house at Aito contains a distressing description of an operation on her eye.','https://www.rafqa.com/Biography-Saint-Rafqa'),
    rafText:s(title,author,'Éditions du Parvis, December 2012. French extract from the Life, with the contents at the back. In the body of the Life the printed pages run two ahead of the file.','https://www.parvis.ch/pdf/extraits_livres/F1257_extrait.pdf','Preview','French'),
    rafChild:s('A pupil remembers','Narine Fares Agle','Two sentences from the recollection in Patrizia Cattaneo, La terre qui guérit, p. 18. Translated for this guide. See the end of the long paragraph in the French sample.','https://www.parvis.ch/pdf/extraits_livres/F1257_extrait.pdf','Free','English extract · source in French'),
    rafCat:s(title+' · Biographie de sainte Rafqa, religieuse libanaise maronite',author,'Hauteville, Éditions du Parvis, 2012. 96 pp. and 8 of illustrations. ISBN 9782880223380.','https://www.parvis.ch/fr/livres-et-brochures/la-terre-qui-guerit','Purchase','French'),
    rafBook:s(life,by,'English paperback, 4 January 2011, 160 pp. Direct publication record at Lulu. No substantial sample verified.','https://www.lulu.com/shop/fr-paul-sfeir/saint-rafqa-the-lebanese-nun/paperback/product-1vkqyk4q.html','Purchase')
  },
  art:{
    rafAr:{file:'rafAr.jpg',size:[720,477],title:'A sister with Rafqa at Jrabta',maker:'Photographer unknown',date:'by 1914',collection:'Archives of St Joseph Monastery, Jrabta · via Wikimedia Commons',licence:'Public domain · anonymous Lebanese photograph, as recorded by Commons',url:'https://commons.wikimedia.org/wiki/File:720_Ste_Rafka_real_pic.jpg',checked:'2026-12-26',alt:'At the foot of a narrow bed a seated sister holds a sheet of paper. Rafqa lies on her side. A rosary hangs down in front of the bed.'}
  },
  books:{
    [first]:{title,by:author,scope:'Life, testimony and the devotion at the tomb · 96 pages',art:'rafAr',genre:'Life',
      note:'For a first reading in French, this is the one I would choose. Begin with the author’s short account of how we know what happened to the young woman. In six pages you can hear both Rafqa and someone who knew her as a teacher. The full book goes on to the healing stories. Read the early pages before deciding whether to follow it that far.',
      editions:[['rafText','Start at Les étapes d’un appel on p. 12. Stop on p. 18 after the pupil’s account. There is a table of contents on file pages 20–21.','page=10'],['rafChild','A few words from the schoolroom, in English here.','page=16'],['rafCat','Publisher’s page for the complete volume.']]},
    [second]:{title:life,by,scope:'Book-length English treatment · 160 pages',genre:'Life',
      note:'The longer English option for a reader who wants to stay with one woman. I could confirm the print edition only. Read the sisters’ much shorter English account first. On going further, look for the sources used for the years at Aito, especially the boundary between Rafqa’s memories and the testimony of those around her.',
      editions:[['rafBook','The print edition, under the spelling Rafqa.'],['rafLife','Separate free account. Read from Himlaya to the burial, pausing at the change of order in 1871.']]}
  },
  extras:{
    'rafqa-shelter':{person:'rafqa',title:'A child ran towards her',note:'Cattaneo prints a first-person memory of a child fleeing soldiers in 1860. Rafqa says she wrapped him in her habit. Read the sentence just outside the quotation too. Here the nuns need protection and a Muslim hides them in his stable. Who has remembered whom?',
      reading:{source:'rafText',span:'Les étapes d’un appel · p. 17',minutes:2,anchor:'page=15',cue:'French. Begin at En 1860. Go past the closing quotation mark to the end of the sentence about the stable. Stop before Après avoir passé.',second:{source:'rafLife',span:'The Mariamettes',anchor:school,cue:'In English, read from Ghazir through the founding of the school at Maad. Notice which rescue is recalled.'}}},
    'rafqa-coast':{person:'rafqa',title:'A foundation for the sake of a sister’s health',note:'An illness helps determine where a whole community will live. Observe what the sisters expect Rafqa to be able to contribute after twelve years of pain.',
      reading:{source:'rafLife',span:'St Joseph Monastery · 1897',anchor:coast,minutes:1,cue:'Read the two paragraphs on Sister Ursula’s arthritis and the departure of the six. Stop before the date 1899.'}},
    'rafqa-shoulder':{person:'rafqa',title:'The sixth wound',note:'We learn how the sisters normally got her to church from an occasion on which they could not. Then notice where on Christ’s body she wants them to look. Consider whose hands have to take the weight of someone who cannot stand.',
      reading:{source:'rafLife',span:'St Joseph Monastery · the Thursday',anchor:wound,minutes:2,cue:'From the feast of the Blessed Sacrament through the sisters’ instructions for prayer. Stop before the account of her death.'}}
  },
  people:[
    {id:'rafqa',name:'Rafqa of Jrabta',aliases:['Rafka','Rafqa Pietra Choboq Ar-Rayès','Rafqa Rayess','Boutroussieh','Boutrossieh','Rebecca of Himlaya','رفقا'],dates:'1832–1914',century:19,setting:'Catholic',region:'Lebanon',place:'Maad, Aito and Jrabta, Lebanon · Maronite Church',states:['Domestic worker','Teacher','Nun','Founder'],themes:['Care','Illness','Disability','Pain','Passion of Christ','Prayer','Teaching','Vocation','Authority','The Eucharist','Discernment'],art:'rafAr',extended:true,
      recognition:[['Catholic','rafV','Lebanese Maronite Order · canonised by John Paul II on 10 June 2001']],
      discovery:'A schoolgirl tells us how her teacher corrected a class. The teacher, grown old and blind, tells the story of her life to another woman.',
      title:'How soon would it be morning?',
      scene:'In Maad in the 1860s two women lodged with an elderly couple and went out to teach the village girls. Narine Fares Agle, one of the pupils, says the children could hardly wait for morning to get back to school. She remembered very well how one of those teachers dealt with a mistake.',
      question:'What does a child have to know about her teacher before she can afford to get something wrong?',
      reading:{source:'rafChild',span:'Maad · p. 18',anchor:'page=16',minutes:1,local:['rafqa',0,0],cue:'Read the two sentences. For the surrounding recollection in French, find Narine Fares Agle on p. 18.'},
      sections:[
        ['Two names','The children knew her as Boutrossieh. Her mother Rafqa died when she was seven. As a girl she worked in service in Damascus to help her father. At home in Lebanon two branches of the family had different marriages in mind for her. She chose the Mariamettes, a congregation in which she worked in a seminary kitchen, taught catechism and helped build up the school at Maad.',
          'Narine remembers a teacher who did visit the sick, especially the parents of her pupils, but declined invitations to lunch. There were limits to how far the village could draw her in. After years of renewing her vows she wanted to make them for life. Through upheaval in her congregation she found her way to the Lebanese Maronite Order at Aito. In 1872 she took her mother’s name.'],
        ['Where her own story ends','In October 1885, after years in the quiet of St Simon’s, she asked Christ for a share in his Passion. This is almost exactly where the autobiography breaks off. According to Patrizia Cattaneo, Rafqa dictated it in spoken Arabic to Mother Ursula two years before she died. For the long years of pain in her head and eyes, the loss of her sight and eventually of almost all movement, we are largely in the hands of other people.',
          'Read what they tell us about action to relieve pain. Her superior insisted that she see a doctor. The monastery’s alarming account of an operation is a reason to grieve over what happened to her. When Ursula herself was advised to live nearer the coast, a new foundation became possible. In 1897 the two women and four others went to Jrabta.'],
        ['What the cross rested on','There the sisters carried her to church in a sheet. Rafqa had a wound on her shoulder. She asked her companions to remember a sixth wound of Christ, where he had borne the weight of the cross. Their account preserves even the number of prayers she said for the wounds.',
          'She understood love to include the freedom to ask for a share of another’s pain, even God’s. In the Incarnation the Son had already assumed a body in which a burden could hurt. That thought could bring her very near to him. It gives no one the right to ask a sick person to hurt more. What would it mean for a whole house to pray about Christ’s shoulder while learning how to lift her?']
      ],
      response:'Stay for a moment with the two women in the photograph. What might the one at the foot of the bed be able to tell us?',
      evidence:[['rafText','Cattaneo on the dictation, its end point, the subsequent additions and the witnesses, p. 12. The two-page offset applies to the Life, not to the contents at the back.','page=10'],['rafText','The story about her family begins on p. 14. The pupil, the visits and the desire for permanent vows are on p. 18.','page=12'],['rafLife','School and convent. The monastery puts the move to Maad a year later than Cattaneo’s September 1863. Both give seven years there.',school],['rafLife','The prayer in October, the journey for treatment, Ursula’s health, the years at Jrabta, devotion to the shoulder wound and death on 23 March 1914.',webText('On the first Sunday of October 1885')],['rafV','Paragraph 6 gives John Paul’s interpretation of her suffering. He ends with a plea for peace.']],
      books:[first,second,'australia-jubilee'],deeper:[first,'Read another memory preserved in French. An account of a rescue in 1860 has a second, easily missed ending.','rafqa-shelter'],next:['vannini','A superior in Rome writes to an ailing sister in Argentina. In whose company can one learn to take proper care of oneself?']}
  ]
} satisfies Batch
