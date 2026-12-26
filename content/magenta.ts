import {s,webText,type Batch} from './batch.ts'
const name='Gianna Beretta Molla'
const couple='Gianna Beretta and Pietro Molla'
const letters='The Journey of Our Love'
const bio='Saint Gianna Molla · Wife, Mother, Doctor'
const main='gianna-letters'
const husband='Pietro Molla and Elio Guerriero'
const italian='Le lettere di Gianna'
const edition='Elio Guerriero, ed. Ann Brown, tr. Pauline Books & Media, Boston, 2014.'
export default {
  sources:{
    giaSample:s(letters,couple,edition+' English translation of Lettere. Sample PDF with both family prefaces, documents and the beginning of the biographical introduction.','https://api.pageplace.de/preview/DT0400.9780819845689_A23738633/preview-9780819845689_A23738633.pdf','Preview'),
    giaPublication:s(letters+' · The Letters of Saint Gianna Beretta and Pietro Molla',couple,edition+' ISBN 9780819845658. Daughters of St Paul catalogue entry. Use the ISBN for a library request.','https://www.paoline.org/site/editorial-products/the-journey-of-our-love-the-letters-of-saint-gianna-beretta-and-pietro-molla/','Uncertain'),
    giaLove:s(italian,name+' with recollections by Pietro Molla','Fondazione Santa Gianna Beretta Molla. Engagement letters, including the parts omitted from Pietro’s quotation of 9 April. Also cites the preface to the 1999 Italian edition.','https://www.giannaberettamolla.org/gialettere.htm','Free','Italian'),
    giaNotes:s('Gli appunti di Gianna',name,'Extracts from manuscript notes found after her death. Material on the medical vocation on a prescription pad, tentatively dated 1950–51. Fondazione Santa Gianna Beretta Molla.','https://www.giannaberettamolla.org/giaappunti.htm','Free','Italian'),
    giaBio:s(bio,husband,'Ignatius Press, 2nd ed., 2025, 170 pp. ISBN 9781621647980. Use the Holy See and the letters for the dates and medical history. The shop description gives a different birth year and refers to cancer.','https://ignatius.com/saint-gianna-molla-stgm2p/','Purchase'),
    giaV:s('Gianna Beretta Molla · 1922–1962','Holy See','Biographical profile for the canonisation. Includes medical training, marriage, the operation and the seven months before the birth.','https://www.vatican.va/news_services/liturgy/saints/ns_lit_doc_20040516_beretta-molla_en.html'),
    giaCanon:s('Canonisation of six blesseds','John Paul II','16 May 2004, §§1 and 7. Reads a letter to Pietro alongside John 13.1.','https://www.vatican.va/content/john-paul-ii/en/homilies/2004/documents/hf_jp-ii_hom_20040516_canonizations.html')
  },
  art:{
    giannaArt:{file:'giannaArt.jpg',size:[234,332],title:'Gianna Beretta and Pietro Molla on their wedding day',maker:'Photographer unknown',date:'1955',collection:'Wikimedia Commons · via cpcontainer, SAFFA',licence:'Public domain as recorded by Commons · Italy and US',url:'https://commons.wikimedia.org/wiki/File:Matrimonio_Gianna_Beretta_Molla_e_Pietro_Molla.jpg',checked:'2026-12-26',alt:'The couple stand smiling, glasses in hand. Gianna in a long white veil has turned to face the camera.'},
    giaPhoto:{file:'giaPhoto.jpg',size:[390,451],title:'Gianna Beretta Molla with a child',maker:'Photographer unknown',date:'Before 1962',collection:'Wikimedia Commons · via the Dicastery for the Causes of Saints',licence:'Public domain as recorded by Commons · Italy and US',url:'https://commons.wikimedia.org/wiki/File:Gianna_Beretta_Molla.jpg',checked:'2026-12-26',alt:'In a grainy black and white photograph Gianna holds up a small child in bright light beneath a tree.'}
  },
  books:{
    [main]:{title:letters,by:couple,genre:'Own words',scope:'Four groups of letters · from engagement to a household interrupted by travel',art:'giannaArt',
      note:'Choose the 2014 English edition if you can. The earlier Love Letters to My Husband lets us hear one end of the conversation. Here even the prefaces tell a family story. For the correspondence itself begin on p. 45, move to the first years of marriage at 83 and allow plenty of time for the separation of Part III (157). Read through the letters of maturity from 251 to the chronologies.',
      editions:[['giaSample','Start with Pietro’s preface at xiii (file p. 14). When you reach his signature, keep going to the image of an actual letter.','page=14'],['giaPublication','The complete English volume. The record lists the editor under authors. The English title page identifies both correspondents.'],['giaLove','For Gianna’s words about prayer read the letters of 10 June and 4 September.',webText('Il 10 giugno')],['giaNotes','Separate notes on her professional life, especially La missione del medico.',webText('Bellezza della nostra missione')]]},
    'gianna-pietro':{title:bio,by:husband,genre:'Life',scope:'A husband’s perspective · illustrated biography',art:'giaPhoto',
      note:'Read Pietro’s two-page preface to the letters before taking up the book. It gives an idea of the particular kind of evidence he has to offer. Keep an eye out for his work and the demands it made on both of them.',
      editions:[['giaBio','For a book-length account from within the family. Check the details of Gianna’s last pregnancy against the Vatican biography.'],['giaV','Free short Life. Read from the work with the young to the paragraph on the birth of Gianna Emanuela.'],['giaSample','For the circumstances of the interviews see Guerriero’s opening on pp. 1–2 and p. 10 n. 12.','page=22']]}
  },
  extras:{
    'gianna-pietro-reads':{person:'gianna',title:'How Pietro remembered strength',note:'When Gianna calls herself weak, her husband demurs. The evidence he produces comes from the industrial disputes of the first few years of their marriage. What was he able to do because of where she agreed to live?',
      reading:{source:'giaSample',span:'Preface to My Wife’s Letters · xiii–xiv',anchor:'page=14',minutes:3,cue:'Read Pietro’s preface in full. Go just far enough beyond it to see the letter on the next page.'}},
    'gianna-ink':{person:'gianna',title:'Green ink',note:'The baby who outlived Gianna writes a letter to her own dead father. There is a precise time of day, a ring binder, a decision about privacy. Where does the work of editing end and the work of mourning begin?',
      reading:{source:'giaSample',span:'Preface to My Father’s Letters · xvii–xx',minutes:6,anchor:'page=18',cue:'From Gianna Emanuela’s greeting to the very end of her letter. Stay with the last time she asked for his blessing.'}},
    'gianna-offertory':{person:'gianna',title:'Two places at Mass',note:'On 10 June she tells Pietro what she does at the Offertory. In September she writes with a proposal for three days on which the two will go to Mass in different places. In what sense would they be praying together?',
      reading:{source:'giaLove',span:'10 giugno and 4 settembre',minutes:2,anchor:webText('Il 10 giugno'),cue:'Italian. Read the two brief passages, ending with the suggestion for the days before the wedding. Stop as Pietro comments. His English preface gives 3 September for the proposal.'}}
  },
  people:[
    {id:'gianna',name,aliases:['Gianna Molla','Gianna Beretta','Gianna Beretta Molla of Magenta'],dates:'1922–1962',place:'Magenta and Mesero, Lombardy',setting:'Catholic',century:20,region:'Italy',states:['Laywoman','Married','Mother','Physician','Teacher'],themes:['Discernment','Prayer at work','Care of the sick','Marriage','Family','Intercession','The Eucharist','Bereavement','Illness','Creation','Work'],art:'giannaArt',extended:true,
      recognition:[['Catholic','giaCanon','Canonised by John Paul II on 16 May 2004']],
      title:'A letter about Brazil',
      scene:'By September 1952 the young doctor in Mesero had been studying Portuguese. Two of her brothers were building a hospital in Brazil. In a letter to one of them, Father Alberto, she speaks with delight about coming out to join him. There was still the matter of a retreat.',
      question:'How certain of her vocation would you judge her to be at the end of the letter?',
      reading:{source:'giaSample',span:'Introduction · pp. 9–10',minutes:3,anchor:'page=30',cue:'Begin on 9 at the date of her medical degree. Read the four points, then her letter of 12 September and the family discussion that follows. Stop at the heading Pietro on 10.'},
      sections:[
        ['What became of the Portuguese?','The family feared for her health. The bishop thought that a call to such a mission would have come with the physical strength to bear it. The editor traces this judgement to a recollection by another brother, a priest. One can respect their care for her and still have questions about the bishop’s theology. What room does it leave for a person who becomes ill on the mission?',
          'There is a clue in her list for doctors. The first obligation is to know the work. Her preparation for Brazil had included training in obstetrics. In Italy she had a surgery, a specialisation in paediatrics and years of experience with girls in Catholic Action who sometimes needed money as well as someone to listen. How much of the answer to her prayer could be given before she knew the country in which she would work?'],
        ['A place beside the factory','She loved the mountains. In March 1955 she wrote to Pietro about the hours she could spend in the snow contemplating the beauty of creation. In June she told him how, at the offering of the gifts at Mass, she brought his work before God along with her own. They married in September.',
          'For a glimpse of what that intercession embraced, notice the address. They lived on the industrial premises he managed. Looking back on the strikes of 1956–58, Pietro remembered that she never asked to move. In his account we hear the cost to a manager’s family. The women and men on strike might have written very different letters home.'],
        ['Another correspondent','Three children were born in the first four years. Early in a later pregnancy a uterine fibroma made surgery necessary. Gianna asked the surgeon to safeguard her child. Seven months separate the operation from the birth of Gianna Emanuela on 21 April 1962. Her mother died a week later, despite efforts to save her.',
          'John Paul II reads her fidelity in the light of John 13, where Christ loves his friends to the end. That reading gives no one the right to decide how much danger another woman should accept. There is a voice still missing from the story. In 2011 Gianna Emanuela finished transcribing her father’s part of the correspondence. Listen to her address him as if she could put the letter into his hand.']
      ],
      response:'Bring to prayer one thing about someone else’s working day that you know only because they told you.',
      evidence:[['giaSample','Elio Guerriero, pp. 8–10 and nn. 7–12. Notice where the testimony of a young woman from Catholic Action has been preserved.','page=29'],['giaLove','23 March from Sestrière, 10 June on the Offertory and the September preparation. Also Pietro on the factory.'],['giaNotes','The material on a prescription pad is distinct from the four points in Guerriero. Read the comparison between what doctors and priests touch.',webText('Bellezza della nostra missione')],['giaSample','The two prefaces at xiii–xiv and xvii–xx.','page=14'],['giaV','Birth, training, the children and the chronology of 1961–62. The profile calls the growth a fibroma.'],['giaCanon','§7 evokes the beginning of John 13.']],
      books:[main,'gianna-pietro'],deeper:[main,'Read the letter Gianna Emanuela places before her father’s letters. Look for the difference between knowing she is loved and being able to decipher his handwriting.','gianna-ink'],next:['juliana','A bereaved woman in Russia longed for a monastery. How should we weigh her husband’s opinion of her vocation?']}
  ]
} satisfies Batch
