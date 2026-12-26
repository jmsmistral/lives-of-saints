import {s,sequence,webText,type Batch} from './batch.ts'
const book='chacko'
const name='Alphonsa of the Immaculate Conception'
const author='K. C. Chacko'
const title='Sister Alphonsa'
const volume='alBook'
const short='alKattady'
const other='alphonsa-beatitudes'
const friar='Aloysius Kattady'
const modern='St Alphonsa · A Woman of Beatitudes'
const art={collection:'Wikimedia Commons',licence:'CC BY-SA 4.0 · resized',licenceUrl:'https://creativecommons.org/licenses/by-sa/4.0/',checked:'2026-12-26'}
const edition='St Joseph’s Press, Trivandrum, fourth edition, 1956. Kerala Digital Archive, 153 scanned pages, around 25 MB. For the Life and letters add 34 to the printed page number.'
export default {
  sources:{
    alCanon:s('Canonisation of four blesseds','Benedict XVI','12 October 2008. Read from the citation of Isaiah 25.8 through the paragraph on Alphonsa.','https://www.vatican.va/content/benedict-xvi/en/homilies/2008/documents/hf_ben-xvi_hom_20081012_canonizzazioni.html'),
    alProfile:s(name,'Holy See','Biographical account for 12 October 2008. Includes the attempts to arrange a marriage, her injury and selections from her diary.','https://press.vatican.va/news_services/liturgy/saints/2008/ns_lit_doc_20081012_alfonsa_en.html'),
    alLocal:s('Life of St Alphonsa','St Alphonsa Shrine, Eparchy of Palai','The account from Bharananganam. It tells of the novena to Chavara and the recovery reported by the novices.','https://alphonsa.org/about/life'),
    alBook:s(title,author,edition,'https://artifacts.keraladigitalarchive.org/public/1956-sister-alphonsa/1956-sister-alphonsa.pdf'),
    alLetters:s('Letters to Father Aloysius',name,'Extracts in '+title+' by '+author+', pp. 91–103. '+edition,'https://artifacts.keraladigitalarchive.org/public/1956-sister-alphonsa/1956-sister-alphonsa.pdf'),
    alKattady:s(modern,friar,'St Pauls, Mumbai, paperback. ISBN 9788171097951. The publisher gives 132 pages.','https://stpaulsbyb.com/product/st-alphonsa-a-woman-of-beatitudes/','Purchase'),
    alKattadyCat:s('St. Alphonsa · A Woman of the Beatitudes',friar,'Google Books bibliographic record. St Pauls, 2008, 131 pp. The subtitle differs by one word. Match the ISBN. No full text at this link.','https://books.google.com/books/about/St_Alphonsa.html?id=stIYKFfmezIC','Uncertain')
  },
  art:{
    alP:{...art,file:'alP.jpg',size:[1600,1306],title:'A drawing of Alphonsa',maker:'Thankachen',date:'16 September 2014',url:'https://commons.wikimedia.org/wiki/File:St_Alphonsa_6.jpg',alt:'Stippled black marks form the planes of a young woman’s face beneath a dark veil.'},
    alT:{...art,file:'alT.jpg',size:[1200,1600],title:'At Alphonsa’s tomb, Bharananganam',maker:'Stalinsunnykvj',date:'13 January 2016',url:'https://commons.wikimedia.org/wiki/File:Tomb_of_Saint_Alphonsa.jpg',alt:'A line of fresh flowers crosses the inscriptions on the bright rectangular tomb.'}
  },
  books:{
    [book]:{title,by:author,genre:'Life',scope:'An early biography with extracts from letters and reports · chapters I–XIV',art:'alT',
      note:'Written close to the events. The preface tells us how much the author owes to a Malayalam account by her confessor and to friends who reworked his English. For a full reading use this fourth edition. The guide takes in the preliminary pieces, then every chapter and the separate letters and reports. Some readers will find the language about self-denial very hard. Keep the woman who prepares the bath on p. 61 in mind as you read. The large scan has no searchable text.',
      borrow:'For the years of illness. The letters after the narrative can overturn the impression left by a page of praise. Look for the fourth edition or use the open scan here.',
      editions:[[volume,'The preface starts on file page 11. For just the complete Life, begin with chapter I on file page 35 and finish on 117.','page=11'],['alLetters','The preamble begins on p. 87, after the Life. It explains how little remains in her own hand.','page=121'],['alProfile','For a short text you can search and enlarge. Look for the period 1930–35 and the account of her writing work.']]},
    [other]:{title:modern,by:friar,genre:'Life',scope:'A Franciscan reading her through the Beatitudes',
      note:'If you prefer a short modern book in print, try this one. According to St Pauls the author spoke to two of her companions. His starting point is the face of Jesus in the Beatitudes. Read Matthew 5.1–12 first, keeping track of what is promised to those who mourn. I have verified the publisher’s description and the catalogue record.',
      editions:[[short,'For the whole volume, in print from Mumbai.'],['alKattadyCat','For a library request, search with the longer subtitle and the ISBN.']]}
  },
  guides:{[book]:[
    ...sequence(volume,'I · Before the story',[
      ['A funeral sermon and a warning','Preface, declaration and foreword',8,'Read from Preface, file p. 11, through the end of the bishop’s foreword on file p. 22. Pass over the blank leaves.','The preacher imagines the crowd that might have gathered. How does the crowd that did gather later affect the way we read his words?','page=11'],
      ['An argument about pain','Introduction and appreciation',10,'Begin at the introduction to the second edition. End with C. C. Martindale on the fruits of the Spirit on file p. 32.','Which writer sounds most certain about what God asks of a particular person? What might either have said to someone whose pain left no room for speech?','page=23']
    ]),
    ...sequence(volume,'II · A choice and its cost',[
      ['A shawl seen in church','I · pp. 1–9',10,'Begin with the reflections on hidden lives. Read the whole chapter on childhood. At the family move, attend to whom the child calls mother.','Do the rules about food and the concern to dress her beautifully come from the same place? Listen for both fear and affection.','page=35'],
      ['The pressure to marry','II · pp. 10–17',9,'Read chapter II to the next chapter heading. It contains a description of deliberate injury. It is fine to pass over this account and take up the story at III.','The author praises a desperate act. What should an adult in the household have made possible for the girl without her having to hurt herself?','page=44'],
      ['Whether she could stay','III · pp. 18–25',9,'Start with the crucifix given to a novice. Follow the question of whether to send her home through to the notes she made.','Where do the voices of her superiors differ? How does the uncertainty about staying colour the resolutions she writes?','page=52'],
      ['Fever and suspicion','IV · pp. 26–32',8,'From the return to Bharananganam through chapter IV. The incident in December 1936 is on pp. 28–29.','A recovery, then a rumour that piety is a performance. Which people are in a position to judge either claim?','page=60'],
      ['When the attendant left','V · pp. 33–36',5,'Read the chapter about the intruder, including its aftermath and the account of spiritual Communion.','At the opening she does not want to keep the others from their work. What does their presence come to mean?','page=67'],
      ['The sisters she found difficult','VI · pp. 37–43',8,'Take the whole chapter on further trials. Near the end find her answer to a question about kindness to people who had accused her.','What does she say was once beyond her? Why might an attendant have a different judgement about the extent of her gifts to others?','page=71'],
      ['What it cost to watch','VII · pp. 44–49',7,'Begin with the account of three years. Stop before the change of subject to foreknowledge. There are descriptions of severe pain.','Look for what she feared about other people seeing her suffer. What help did she seek for herself?','page=78']
    ]),
    ...sequence(volume,'III · How they saw her',[
      ['The limits of a witness','VIII · pp. 50–53',5,'Take all of VIII, from the bells to the medal. Read the episode about Sister Seraphina’s mother twice.','Separate the report of what someone said at midnight from what was learned later. What does the author’s heading invite us to conclude?','page=84'],
      ['Sitting for a photograph','IX · pp. 54–58',6,'From her reluctance to face a camera through the recollections of teasing.','What might an image fail to show about the way she responded to other people?','page=88'],
      ['An objection to charity','X · pp. 59–63',6,'Begin with the work of her hands. Read past the missing water, to a night of apologies and the end of the chapter.','Who pays for each act of generosity? Take the servant’s objection as seriously as any of the sister’s answers.','page=93'],
      ['A king’s possessions','XI · pp. 64–68',6,'Take the chapter on sacrifice as a whole. Pay special attention to the marriage in the little story on pp. 64–65.','Why should the sufferings of Christ be considered wealth? What prevents the giver of a gift from demanding it of someone else?','page=98'],
      ['The notes that remained','XII · pp. 69–73',6,'Begin at the handwritten note on time before the Blessed Sacrament. Follow the practices in this chapter as far as the closing account of almsgiving.','Watch for a change of addressee. When is she asking for consolation and when does she imagine herself able to offer it?','page=103'],
      ['Those who left the room','XIII · pp. 74–79',7,'From the comparison with the flight of birds to the end of the account of her death. The last pages are difficult.','Notice who could stay near her and who found the sight of her distress too much. What can a witness to a smile tell us?','page=108'],
      ['Whose judgement?','XIV · pp. 80–83',5,'Read from the community’s grief to the credit to The Imitation of Christ. This is the end of the Life itself.','What does the author now ask of his reader? Return to his declaration on file p. 15 before receiving this as the last word.','page=114']
    ]),
    ...sequence(volume,'IV · What the book appends',[
      ['A request about her papers','Preamble · pp. 87–90',5,'Begin with Mother Ursula in April 1946. Read to the introduction of Father Aloysius.','She did not want people going through her box. Who tells us that? Notice the interpretive framework the editor offers before we hear her address her director.','page=121'],
      ['A difficulty with affection','Letters · pp. 91–94',5,'Read both the November 1943 and November 1944 extracts. Stop before 14 March.','When might the impulse to speak a word of comfort look to her like a temptation? Whose advice does she want?','page=125'],
      ['Asking for a cure','Letters · pp. 95–97',4,'From 14 March 1945 through the signature after the letter of 10 May. Stop before February 1946.','How do her petitions change between March and May? Leave room for both of these prayers in the same life.','page=129'],
      ['What the others could see','Letters · pp. 97–103',9,'Begin halfway down p. 97 at February 1946. Read to the signature after the last mention of Sister Gabriel. These pages describe anguish of body and mind.','What does she tell her director in writing that she had been unable to tell him in person? Who among the sisters could sometimes tell?','page=131'],
      ['Other people’s petitions','Reports · pp. 107–11 and the closing prayer',6,'From the visit to a school through the letter from Bangalore. Finish with the prayer on file p. 147. After the publishing matter, the back matter gives what it calls her favourite prayer.','The writers see answers to prayer. What can each have witnessed directly? Read the request for recognition beside the 2008 homily, written in a different moment.','page=141']
    ])
  ]},
  extras:{
    'alphonsa-march':{person:'alphonsa',title:'When there is no answer',note:'Her first guess is that God has turned away because she has done something wrong. Follow what happens when she actually examines her conscience. Does her conviction that she has offended him yield to the evidence? The sentences about sleep and appetite belong to this letter as much as the sentences about God.',
      reading:{source:'alLetters',span:'14 March 1945 · pp. 95–96',minutes:3,anchor:'page=129',cue:'Read from the date on p. 95 to the signature at the top of p. 96. Stop before 10 May.'}},
    'alphonsa-cure':{person:'alphonsa',title:'Permission to ask',note:'After a plea for guidance in love comes the quiet admission that she can ask to be well. Notice which qualification she adds to the request and what has stopped worrying her. How would you tell her story if you had only this paragraph?',
      reading:{source:'alLetters',span:'10 May 1945 · pp. 96–97',minutes:2,anchor:'page=130',cue:'Begin at the second date, 10 May, halfway down p. 96. Read through her reaction to news from Muttuchira and stop at her signature.'}},
    'alphonsa-silence':{person:'alphonsa',title:'After the conversation that failed',note:'There was an opening to speak to Father Aloysius, yet she let it pass. To whom did she think she might do harm by telling him the truth? Now consider what the act of writing this letter has made possible.',
      reading:{source:'alLetters',span:'February 1946 · pp. 97–98',minutes:3,anchor:'page=131',cue:'Begin at the February heading under the signature. Read the opening of this letter through to the sentence about recovering peace on p. 98.'}},
    'alphonsa-ursula':{person:'alphonsa',title:'Mary of Egypt and the box',note:'Mary of Egypt is Alphonsa’s example of a woman God could make known without anyone’s help. What happens to that argument when we ask how Alphonsa herself came to hear of Mary?',
      reading:{source:volume,span:'Preamble · pp. 87–88',minutes:3,anchor:'page=121',cue:'Begin on the first page after the divider Letters. Stop at the line of asterisks on p. 88.'}}
  },
  people:[
    {id:'alphonsa',name,aliases:['Anna Muttathupadathu','Annakutty','Alphonsa of Bharananganam','Alfonsa Muttathupadathu','അൽഫോൻസാ'],dates:'1910–1946',place:'Bharananganam, Kerala · Syro-Malabar Church',region:'South Asia',setting:'Catholic',century:20,states:['Religious sister','Teacher','Catechist','Letter writer'],themes:['Care of the sick','Illness','Suffering','Spiritual dryness','Discernment','Community','Charity','Letters','Patience','Doubt','Prayer','Freedom'],art:'alP',extended:true,
      recognition:[['Catholic','alCanon','Syro-Malabar Franciscan Clarist · canonised 12 October 2008']],
      discovery:'A sick woman’s patience is tested by the people with whom she lives. Someone who has to do the work again has a different word for it.',
      title:'The cost of another bath',
      scene:'By the time Alphonsa got to the bathroom, someone else had been there before her. The water prepared for her was gone. This could happen several times a day at the convent. K. C. Chacko gives us the patient words of the sick woman and then, almost in passing, a remark from the woman who prepared the bath.',
      question:'Whose patience has Alphonsa counted on in deciding to make no complaint?',
      reading:{source:volume,span:'X · Her Charity · pp. 61–62',anchor:'page=95',minutes:2,cue:'On p. 61 read the second paragraph, beginning with community life. Turn the page for the servant’s reply. Stop there. The scan is a large file. Use page 95 in the viewer.'},
      sections:[
        ['The memory of an aunt','Annakutty’s mother died in her infancy. After years with her grandparents she went to an aunt. There is a vivid memory in the Life of the pattern of a shawl catching her aunt’s eye in church. She wanted fine clothes for the girl, watched what she ate and demanded obedience. The Vatican account speaks of violence. A marriage was being arranged against Annakutty’s will. The girl deliberately injured herself to escape it. Chacko calls the act heroic. A reader can honour her refusal and mourn the failure to give her a safe way to say no.',
          'She went to the Franciscan Clarists’ school at Bharananganam. She became a teacher and catechist. Her fine hand was put to use writing official letters. Illness repeatedly threatened her hope of remaining. The shrine remembers an apparent recovery during the novices’ prayer for the intercession of Kuriakose Chavara. She made her final vows in August 1936.'],
        ['Two accounts of a smile','She spent much of the next ten years ill. There were nights on which she could still get to the bedsides of others with medicine. Chacko tells of her efforts to get them comforts she would not seek for herself. He also records the attendant’s exasperation. The woman who had got the water ready was tired of Alphonsa’s charity.',
          'In February 1946 Alphonsa wrote to her director about the effect of her cheerfulness. Other sick women assumed that nothing was troubling her. She had wondered about complaining occasionally. She had also let a chance to tell him her troubles go by, partly out of concern for the pain it would cause him. Now she needed consolation. The fact that she wrote matters. The letter did what her smile could not.'],
        ['What a bride shares','Father Aloysius had told her that a poor woman chosen in marriage by a rich man would share his sorrows as well as his joys. She applied the story to herself and Christ. The language of offering in her letters grew out of this desire to share what belonged to him. There is also a prayer to be cured.',
          'At her canonisation Benedict XVI spoke of a wedding feast. Read the promise from Isaiah with which he began that paragraph. God will wipe away the tears. The same desire for union with Christ that sustained her in pain points towards the end of pain. What might it have cost the other women to share her life as fully as she wanted to share his?']
      ],
      response:'If you are tempted to tell someone they never complain, consider making it easier for them to tell you what hurts.',
      evidence:[['alBook','Chacko’s preface, pp. v–vii, and his account of family life at pp. 4–7. His judgement on the injury is on p. 15.','page=11'],['alProfile','Upbringing, opposition to her vocation, teaching and correspondence. See also the profession on 12 August 1936 and death on 28 July 1946.',webText('The period 1930')],['alLocal','The novices’ prayer and the reported appearance of Chavara.',webText('Her condition remained crucial')],['alBook','Care at night, the bath and the servant’s reply on pp. 60–62. The report comes through Chacko, who does not give her name here.','page=94'],['alLetters','Her director’s comparison, 30 November 1943, pp. 91–92. For the petition for health see p. 96.','page=125'],['alLetters','Cheerfulness, complaint and the need for consolation, February 1946, pp. 97–100. These are extracts.','page=131'],['alCanon','The promise in Isaiah and the invitation to the feast.',webText('These words of the prophet Isaiah')]],
      books:[book,other],deeper:[book,'After chapter X, take a detour to the letter of February 1946. Then read the whole book with two different accounts of her silence in mind.','alphonsa-silence'],next:['moses','Moses carries other people’s water until he can carry no more. What does his elder hear in his determination to keep going?']}
  ]
} satisfies Batch
