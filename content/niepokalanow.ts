import {s,webText,type Batch} from './batch.ts'
const id='kolbe', by='Maximilian Maria Kolbe', works='The Writings of St. Maximilian Maria Kolbe'
const testimony='A Man for Others · Maximilian Kolbe, Saint of Auschwitz, in the Words of Those Who Knew Him'
const archive='Pisma, Niepokalanów · online edition 2.1.16'
const nr='Nerbini International, second edition, 2022'
const historian='Teresa Wontor-Cichy'
const boxing=webText('When he was in Babice')
const bread=webText('I mentioned before Tadeusz Pietrzykowski')
const family=webText('The last person we should also talk about')
const early=webText('Father Kolbe, together with another four friars')
const questions=webText('We know some details of the event')
const pair='Polish text and notes'
const photo={collection:'Wikimedia Commons',checked:'2026-12-26',maker:'Photographer unknown'}
export default {
  sources:{
    koHoly:s('Massimiliano Maria Kolbe (1894–1941) · presbitero, martire, O.F.M. Conv.','Holy See','Short Life for the canonisation, 10 October 1982.','https://www.vatican.va/news_services/liturgy/saints/ns_lit_doc_19821010_massimiliano_kolbe_it.html','Free','Italian'),
    koMil:s('Biography · Saint Maximilian Kolbe','Kolbe Mission','A brief account of the Marian association and its spirituality.','https://www.kolbemission.org/en/saint-maximilian-kolbe/biography/'),
    koCamp:s('The sacrifice and death of father Maximilian Kolbe',historian,'Auschwitz Memorial Research Centre. Interview, with a full English transcript. The researcher retells the prisoners’ accounts. Some numbers for the blocks vary in this transcript.','https://www.auschwitz.org/en/education/e-learning/podcast/the-sacrifice-and-death-of-father-maximilian-kolbe/'),
    koGemma:s('Do Marii Kolbe',by,archive+', no. 42. A postcard to his mother from Zakopane, 1 March [1921]. See notes 1, 7 and 9 on the date, the book and the postmark.','https://pisma.niepokalanow.pl/42-do-marii-kolbe','Free','Polish'),
    koWords:s('Pisma',by,archive+'. Updated from the 2007–08 print edition. See the note on the incomplete survival of the letters and the numbered pages at the foot.','https://pisma.niepokalanow.pl/','Free','Polish and other languages'),
    koMama:s('Do Marii Kolbe · 839',by,archive+'. German transcription from the manuscript, description of the envelope and Polish translation. See also the 3 notes.','https://pisma.niepokalanow.pl/839-do-marii-kolbe','Free','German and Polish'),
    koKubit:s('Do o. Anzelma Kubita · 634',by,archive+'. 22 June 1937, Niepokalanów. From the typescript.','https://pisma.niepokalanow.pl/634-do-anzelma-kubita','Free',pair),
    koWill:s('Wola Boża – a Wola Niepokalanej · 1147',by,archive+'. On the will of God and the will of Mary. Corresponds to no. 1232 in English.','https://pisma.niepokalanow.pl/1147-wola-boza-a-wola-niepokalanej','Free',pair),
    koDeceit:s('Okpieni · 1044',by,archive+'. Rycerz Niepokalanej, September 1926. This article reproduces antisemitic propaganda.','https://pisma.niepokalanow.pl/1044-okpieni','Free',pair),
    ko1939:s('Milicja Niepokalanej a czasy dzisiejsze · 1149',by,archive+'. Article for the 1939 calendar, printed in October 1938. Contains an antisemitic conspiracy theory.','https://pisma.niepokalanow.pl/1149-milicja-niepokalanej-a-czasy-dzisiejsze','Free',pair),
    koDebate:s('Kolbe & Anti-Semitism','Daniel Schlafly and Warren Green, with a reply by John Gross','The New York Review of Books, 14 April 1983. Letters after a review of Treece.','https://www.nybooks.com/articles/1983/04/14/kolbe-anti-semitism-2/'),
    koContext:s('An Antisemitic Conspiracy · The Protocols of the Elders of Zion','United States Holocaust Memorial Museum','Holocaust Encyclopedia. On the origins, uses and exposure of the forgery.','https://encyclopedia.ushmm.org/content/en/article/protocols-of-the-elders-of-zion'),
    koVol1:s(works+' · I',by,nr+'. Letters. ISBN 9788864347080. Shop in Italian.','https://www.nerbini.it/prodotto/the-writings-of-st-maximilian-maria-kolbe/','Purchase'),
    koVol2:s(works+' · II',by,nr+'. ISBN 9788864347097. Shop in Italian.','https://www.nerbini.it/prodotto/the-writings-of-st-maximilian-maria-kolbe-volume-ii/','Purchase'),
    koPr:s('Preface to '+works,'Marco Tasca','Minister General of the Conventual Franciscans, pp. 57–58. Sample from Nerbini.','https://www.nerbini.it/wp-content/uploads/13-Kolbe_vol-1-Preface.pdf','Preview'),
    koIdx:s('Contents · Writings I',by,'Nerbini. English table for the letters with place, date and addressee.','https://www.nerbini.it/wp-content/uploads/13-Kolbe_vol-1-Indice.pdf','Preview'),
    koIdx2:s('Contents · Writings II',by,'Nerbini. English table for the retreat notes, articles and other writings.','https://www.nerbini.it/wp-content/uploads/14-Kolbe_vol-II-Indice.pdf','Preview'),
    koTreece:s(testimony,'Patricia Treece','Harper & Row, San Francisco, 1982. ISBN 9780060670696. Internet Archive, restricted scan. Loan depends on availability.','https://archive.org/details/manforothersmaxi0000tree','Borrow'),
    koOSV:s(testimony,'Patricia Treece','Our Sunday Visitor, Huntington. Corrected edition with minor additions, ISBN 9780879735197. Internet Archive, restricted scan.','https://archive.org/details/manforothersmaxi00tree','Borrow')
  },
  art:{
    ko39:{...photo,file:'ko39.jpg',size:[525,680],title:'Fr Maximilian Kolbe',date:'c. 1940',alt:'Kolbe in a dark habit. Light catches the rims of his round glasses.',licence:'Public domain · Polish photograph. The file is named for 1939. Its catalogue description gives 1940, citing the Our Sunday Visitor edition of Treece, p. 198.',url:'https://commons.wikimedia.org/wiki/File:Fr.Maximilian_Kolbe_1939.jpg'},
    ko36:{...photo,file:'ko36.jpg',size:[701,945],title:'Kolbe in the year of his return from Japan',date:'1936 · reproduced in Seibo no Kishi, January 1983',alt:'A grainy photograph of Kolbe with a long, greying beard.',licence:'Public domain · Japanese photograph',url:'https://commons.wikimedia.org/wiki/File:Fr.Maximilian_Kolbe_1936.jpg'}
  },
  books:{
    'kolbe-works':{title:works,by,genre:'Own words',art:'ko36',scope:'The letters and other writings · two volumes',borrow:'For a first English volume borrow I. Start with the last seven letters, pp. 1510–14. The Polish numbers differ. Find the recipient and date before ordering a volume for a particular piece.',note:'For the double edge of missionary zeal read II, nos. 1232 and 1237. Only a few pages separate them. What would have to happen between giving your will to God and knowing whether something you want to print is true? Check how he had used a forgery in no. 1130.',editions:[
      ['koWords','Free archive. Use page 27 for the 1937 letter and page 49 for the calendar article. Direct selections follow.'],
      ['koGemma','The card about reading a Life. In English use no. 58, p. 436, listed in the contents on file p. 7.'],
      ['koMama','I, no. 961, p. 1514 in English corresponds to this German letter, no. 839.'],
      ['koWill','II, no. 1232, p. 2138 in English. Read especially the objection at the start.'],
      ['koVol1','Recommended in English. The print volume contains the letter from Auschwitz.'],
      ['koIdx','Check the last seven letters. For the earlier letter to Kubit turn back to file p. 38, no. 728.','page=49'],
      ['koPr','How the translators used Cristoforo Zambelli’s Italian edition.'],
      ['koVol2','For his reflections on consecration and his work as a journalist.'],
      ['koIdx2','No. 1237 on p. 2143. For the earlier article, no. 1130, see file p. 10.','page=16']
    ]},
    'for-others':{title:testimony,by:'Patricia Treece',genre:'Life',art:'ko39',scope:'A life told through recollections',note:'Read to listen to people who were there. For the question of how the editor chose her material, keep the exchange in the New York Review close by. Gross thinks the book lets the publisher’s antisemitism disappear. Test what you read about the last weeks against Wontor-Cichy’s distinctions between record, memory and inference.',editions:[['koTreece','For the edition published in the year of his canonisation. Search by ISBN if a loan is unavailable.'],['koOSV','A second library option. Match the photograph credited on this page with p. 198 of this edition.'],['koDebate','A necessary companion. Read the reply as well as the letter.'],['koCamp','An independent historical account, free to read or hear.']]}
  },

  extras:{
    'kolbe-gemma':{person:id,title:'An Italian book of 563 pages',reading:{source:'koGemma',span:'No. 42 · the paragraph about Gemma',minutes:2,anchor:webText('Zapewne Mama nie miała'),cue:'From the news of Edmund to his request for prayer. In English look for I, no. 58, p. 436. Compare the contents under 1 March 1921.',second:{source:'koIdx',span:'Vol. I · contents, p. 13',anchor:'page=7',cue:'File p. 7, no. 58. The English reference, not the text. The Polish editors correct the year against Kolbe’s Mass diary.'}},note:'The doctor has told him to go to bed early. There is still time to tell his mother what she has missed. The Polish book is out of print, the little one in Kraków is for children. Of the Italian Life of [Gemma Galgani](#/lives/gemma) he writes, in my translation, “I’m reading it for the third time now and I like it very much. It’s done me more good than a retreat.” There are several editions of Germano’s book. The 1949 printing in the editors’ note is much too late to have been the one in his hands.'},
    'kolbe-boxer':{person:id,title:'A man intervenes',note:'Pietrzykowski had stopped a beating. Let his anger at the man he had helped have its full force. Why did Kolbe change the subject to Japan? Notice whose decision it finally was to step back.',reading:{source:'koCamp',span:'Auschwitz Memorial · the boxer at Babice',anchor:boxing,minutes:4,cue:'Begin at the place name Babice. The man who intervenes is Tadeusz Pietrzykowski, a boxer. Read through the whistle and the return to camp. The man with glasses was Kolbe.',second:{source:'koCamp',span:'Two later encounters · Japan and the bread',anchor:bread,cue:'Near the end, one long paragraph beginning with a reminder about Tadeusz Pietrzykowski. Stop at the question about how the news of Kolbe’s death travelled.'}}},
    'kolbe-roll':{person:id,title:'The line he stepped across',note:'The historian distinguishes what survivors remembered from a possible explanation of the decision of the SS. Why would the very fact of being able to say anything at all have surprised the men around him?',reading:{source:'koCamp',span:'The selection and the question about permission',anchor:webText('This is how he started to be in block number 13'),minutes:5,cue:'Begin with the long paragraph about block number 13. Continue through the question about the reaction of the SS and both paragraphs of the answer. Stop when the interviewer lists the three known names. Describes death by starvation and killing by injection.'}},
    'kolbe-family':{person:id,title:'Two boys in Rawa Mazowiecka',note:'The account is hard to hear. What had the father been asking for at the roll call? Read the story to the end if you can. Think of the journey his wife had already made.',reading:{source:'koCamp',span:'The last question and the answer',anchor:family,minutes:3,cue:'Begin with the question about Franciszek Gajowniczek, near the end. Read the three paragraphs on the man’s life after the selection. Includes the death of his sons.'}},
    'kolbe-record':{person:id,title:'Nine missing names',note:'Try to hold a place in the story for the other prisoners even if you cannot name them. What evidence remains for dating the selection?',reading:{source:'koCamp',span:'The limits of the record',anchor:questions,minutes:2,cue:'Read the paragraph naming three men and the next paragraph on the gaps in the documentation. Stop before the question about the eleven weeks.'}},
    'kolbe-paper':{person:id,title:'What the editor put in print',note:'The correspondents agree on some of the words he published and sharply disagree about their weight. What would a young reader of his paper have learnt to suspect of a Jewish neighbour?',reading:{source:'koDebate',span:'Letter and reply · 14 April 1983',minutes:9,cue:'Begin with the reference to Schindler’s List. Read past the signatures through Gross’s reply. Contains antisemitic language. The Polish articles are linked in the notes on this life.',second:{source:'koContext',span:'Holocaust Encyclopedia · opening and Key Facts',cue:'Read the introduction and points 1 to 3 about the Protocols. What purpose did the forgery serve?'}}},
    'kolbe-will':{person:id,title:'Whose will?',note:'His reader imagines two masters. Kolbe thinks of a creature wholly dependent on God. How could the comparison with a reflection help here?',reading:{source:'koWill',span:'Pisma 1147 · first six paragraphs',minutes:4,cue:'Polish, or use Writings II, no. 1232, p. 2138. Begin with the two familiar expressions, stop after the praise of God’s power. Watch how he moves from the word union to the word will.'}}
  },
  people:[
    {id,name:'Maximilian Kolbe',aliases:['Rajmund Kolbe','Maksymilian Maria Kolbe',by,'Raymond Kolbe','Maximilian of Auschwitz'],dates:'1894–1941',place:'Zduńska Wola, Niepokalanów and Auschwitz, Poland · Nagasaki, Japan',region:'Central Europe',setting:'Catholic',century:20,states:['Friar','Franciscan','Priest','Missionary','Editor','Martyr'],themes:['Martyrdom','Violence','Conscience','Discernment','Love of enemies','Mary','Intercession','Mercy','Death'],art:'ko39',extended:true,
      recognition:[['Catholic','koHoly','John Paul II proclaimed the Conventual Franciscan a saint and martyr on 10 October 1982. See the final sentence.']],
      title:'What he could tell his mother',
      scene:'A form with spaces for a name, a date of birth and a number. Rajmund Kolbe, 8 January 1894, 16670. From Auschwitz the priest writes to Kraków under the name his mother gave him. He asks her to wait for his next letter before she writes.',
      question:'When he tells her where God is, how much does he ask her to believe?',
      reading:{source:'koMama',span:'Letter to Maria Kolbe · 15 June 1941',minutes:1,local:['kolbe',0,0],cue:'His reason for telling her not to worry about him. In the German look for weil after the word for health. Below his signature there is a censor’s mark.'},
      sections:[
        ['The sentence above it','He has just told her that all is well with him. Imagine the weight that sentence can bear, given who was going to read the letter on its way to his mother. Then read his claim about the attention of God. The letter passed the censor. It is the last of his correspondence known to survive.',
          'There is another message in the editors’ notes. On 26 February, nine days after his arrest, twenty of his brothers had asked the police in Warsaw to take them as hostages in his place. The petition failed. The editors print all twenty names.'],
        ['What else he wrote','In Rome the young Franciscan had helped found the Militia of the Immaculata. His way to Christ went through Mary. He thought the more closely a human will was united to God, the more surely we could trust its owner to show us what God wanted. Consider the distance between what he says about Mary and what anyone could claim for an editor.',
          'In 1922 he started a monthly, the Knight of the Immaculata. Five years later came a friary and publishing house outside Warsaw. Within weeks of reaching Nagasaki in 1930 he had an issue out in Japanese.',
          'In his own Polish writing he used the Protocols of the Elders of Zion, an antisemitic forgery, as evidence against Jews. In a letter of 1937 he objected to the virulent antisemitism of a priest whose work came across the editorial desk. Yet in the calendar for 1939 he himself blamed Jews collectively for a fictitious conspiracy. The article starts with Augustine on the restless heart and ends with an appeal to help one’s neighbour.',
          'During the war the friars at Niepokalanów received displaced people, including a large group of Jews. How could a man understand so well what a stranger needed at his door and so poorly what his printed words could do to that stranger?'],
        ['An interruption','At Auschwitz Tadeusz Pietrzykowski, a boxer, drew a man beating a prisoner in glasses into a bout with him. The man in glasses caught his hand, asking him to stop. It took more than one attempt. In the account preserved from the boxer, the two prisoners spoke again about how to resist violence.',
          'At a roll call late in July a prisoner was missing. The SS picked ten men to starve to death in reprisal. Franciszek Gajowniczek pleaded for his family. Kolbe broke ranks and spoke directly to Karl Fritzsch, the SS officer in charge. Fritzsch accepted him in Gajowniczek’s place. After about two weeks in the cellar Kolbe was still alive. He was killed by injection on 14 August.',
          'The Church honours what he freely gave. Gajowniczek’s plea for life deserves our whole sympathy too. A father was trying to get home. The story gives nobody the right to ask another person to endure violence or to die.'],
        ['Afterwards','Gajowniczek survived. In January 1945 his two sons, Bogdan and Janusz, had died in artillery fire. His wife had gone to look for them and found their bodies. She was there when he came home.',
          'Read the last clause of the letter once more, this time with the mother of those boys in mind. What could Christians possibly mean by saying that the love of God reached her there?']
      ],
      response:'If you have passed on something false about other people, go back to the people who heard it from you. Make the correction as public as the error.',
      evidence:[
        ['koGemma','The card about reading a Life. In English use no. 58, p. 436, listed in the contents on file p. 7.'],
      ['koMama','The printed form, the two censorship marks, the request to wait. Note 2 on the last surviving letter. Note 3 ends with the twenty names.'],
        ['koMil','The foundation in Rome and the aim of consecration.'],['koWill','On Mary as creature, reflection of God’s holiness and the union of wills.'],
        ['koHoly','Look for 1922, 1927 and 1930 for the press and the friaries. For his arrest and the account of his death see the last five paragraphs.'],
        ['koDeceit','The use of the forgery, in particular the appeal to protocol 11. Writings II, no. 1130, p. 1978.'],
        ['koContext','Read this alongside the 1926 article. The document was a fabrication.'],
        ['koKubit','The paragraph on Trzeciak, at note 4. Distinguish the editorial footnote from the letter. Writings I, no. 728, p. 1291.'],
        ['ko1939','First and last paragraphs and notes 1–3. The agent named in Polish in the first paragraph is broader than the translation in the New York Review. Writings II, no. 1237, p. 2143.'],
        ['koDebate','For the dispute about his editorial responsibilities.'],
        ['koCamp','First answer for the circumstances in which the friars received refugees.',early],
        ['koCamp','Pietrzykowski’s intervention in the work detail at Babice and, towards the end of the interview, the conversation about Japan.',boxing],
        ['koCamp','For the roll call read the introduction, then the account of the selection and gaps in the register. The death certificate allows an estimate of the date of the selection.',questions],
        ['koCamp','Last question for the account of Gajowniczek, his wife and sons.',family]
      ],
      books:['kolbe-works','for-others'],deeper:['for-others','Begin with a man who disagreed with him. Then listen to the voices Treece collected.','kolbe-boxer'],next:['stein','In April 1933 Edith Stein asked a pope to consider the responsibility of Christians for what was being done to Jews. Read her before returning to Kolbe’s articles.']}
  ]
} satisfies Batch
