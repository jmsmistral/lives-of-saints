import {s,webText,type Batch} from './batch.ts'
import {lietzmann} from './teleda.ts'
import type {Citation,Special} from './model.ts'

const person='simeon-stylite'
const work='letters-on-the-pillar'
const spring='monks-of-palestine'
const ed='Charles C. Torrey'
const title='The Letters of Simeon the Stylite'
const cyril='Cyril of Scythopolis'
const life='Life of Euthymius'
const day='2026-12-27'
const vat='Vatican Library · '
const incipit='Pinakes, Institut de recherche et d’histoire des textes, CNRS'
const chal='syFaithChal'
const bible=(t:string,path:string)=>s(t,'New American Bible, Revised Edition','United States Conference of Catholic Bishops.','https://bible.usccb.org/bible/'+path,'Free','English',day)
const bl=(id:string,d:string,url:string)=>s('London, BL, Add. '+id,'David A. Michelson and colleagues','Syriaca.org, 21 April 2023, after William Wright. '+d,url,'Free','English and Syriac',day)
const sources={
  syWrt12154:bl('12154','Late eighth or early ninth century. Items 149–153, leaves 199b–201a. The titles are given in Syriac.','https://bl.syriac.uk/ms/29'),
  syWrt12155:bl('12155','Eighth century. Items 153 and 154, leaf 229. A different title above the letter to Leo.','https://bl.syriac.uk/ms/30'),
  syLetHTML:s(title,ed,'Journal of the American Oriental Society 20 (1899), pp. 253–276. Web transcription by Roger Pearse, 2007. Some Syriac and notes omitted. For readings and spelling use the scan.','https://tertullian.org/fathers/simeon_stylites_letters_01_trans.htm','Free','English',day),
  syHilLet:lietzmann('Briefe des heiligen Herrn Symeon','Heinrich Hilgenfeld, translator','No. 6, pp. 188–192. The Syriac witnesses are described on pp. 211–212. See pp. 249–252 on attribution.','German'),
  syEph431:s('Third Ecumenical Council','Orthodox Church in America','The Orthodox Faith, volume III, Church History. Fifth century. On Ephesus in 431, John and Cyril, and the agreement of 433.','https://www.oca.org/orthodoxy/the-orthodox-faith/church-history/fifth-century/third-ecumenical-council','Free','English',day),
  syDioCopt:s('Pope Dioscorus I “Orthodoxy Champion”','Coptic Orthodox Church','Series on the popes of Alexandria, no. 25. A church’s remembrance of the man in the second letter.','https://copticorthodox.church/en/popes/pope-dioscorus-i/','Free','English',day),
  syOtt87:s(life,cyril,vat+'Ott.gr.373, 87v–88r. End of the left leaf and first lines of the right. The answer breaks at “wheat”. Personal study in DigiVatLib.','https://digi.vatlib.it/view/MSS_Ott.gr.373/0182','Free','Greek',day),
  syVat110:s(life+' · another copy',cyril,vat+'Vat.gr.1589, fol. 110r. Tenth century. Image 221, first column, lower half. Personal study in DigiVatLib.','https://digi.vatlib.it/view/MSS_Vat.gr.1589/0221','Free','Greek',day),
  syCotAbout:s('Vita S. Euthymii · BHG 647–648b',incipit,'CPG 7535. Opening words, manuscript list and reference to Eduard Schwartz, Kyrillos von Skythopolis, Leipzig, 1939, pp. 5–85.','https://pinakes.irht.cnrs.fr/notices/oeuvre/13527/','Free','French and Greek',day),
  syCyril:s('The Lives of the Monks of Palestine',cyril,'Tr. R. M. Price, introduction and notes by John Binns. Cistercian Studies 114, 1991. ISBN 9780879079147. Publisher’s page.','https://litpress.org/Products/CS114P/The-Lives-of-the-Monks-of-Palestine','Purchase','English',day),
  syCotPdf:s('Euthymii vita · 83–84','Metaphrastic Life of Euthymius','J. B. Cotelier, Ecclesiae Graecae monumenta II, Paris, François Muguet, 1681, pp. 270–271. See also the opening on p. 200, file page 226. Pagination shifts in this scan. PDF, 35 MB, Internet Archive.','https://archive.org/download/bub_gb_1Z5eE88JWfIC/bub_gb_1Z5eE88JWfIC.pdf','Free','Greek and Latin',day),
  syEuthMeta:s('Vita metaphrastica · BHG 649, 649b, 649e',incipit,'First and last words of the later Life. Reference to Patrologia Graeca 114, cols. 596–733.','https://pinakes.irht.cnrs.fr/notices/oeuvre/14597/','Free','French and Greek',day),
  syKat:s('Menologion · January 20, Euthymius','Symeon Metaphrastes','Greek at Katholikon, after Patrologia Graeca. An aid to finding the passage. Some accents in the transcription need checking against the print.','https://katholikon.org/symeon-metaphrastes/menologion/10','Free','Greek',day),
  syNiceph:s('Ecclesiastical History XV.13','Nicephorus Callistus Xanthopoulos','Patrologia Graeca 147, Paris, J. P. Migne, 1865, cols. 39–42. Text of the reply at the bottom right of file page 25 and the first line of page 26. PDF, 55 MB, Wikimedia Commons.','https://upload.wikimedia.org/wikipedia/commons/3/33/Patrologiae_cursus_completus-_seu_bibliotheca_universalis%2C_integra_..._%28IA_patrologiaecurs04hopfgoog%29.pdf','Free','Greek and Latin',day),
  syLk22:bible('Luke 22','luke/22'),syJ31:bible('Jeremiah 31','jeremiah/31'),syPentecost:bible('Acts 2','acts/2'),
  syAnchor:bible('Hebrews 6','hebrews/6'),sySigns:bible('Matthew 24','matthew/24'),syWell:bible('Psalm 36','psalms/36')
}
const a=webText('Simeon Stylites. Letters of Simeon Stylites')
const b=webText('Letter of Simeon Stylites to the emperor Leo')
const broad:Citation=['syWrt12154','The first heading · item 149',a]
const short:Citation=['syWrt12155','The other heading · item 153',b]
const doubts:Citation=['syPCanon','The disputed texts · Подложные','part_20']
const agreed:Citation=[chal,'The two churches speak together · Paragraphs 3–4 and 8–9']
const page=(n:number):Citation=>['syTorPdf','Torrey · p. '+n,'page='+(n-251)]
const lt=(n:number):Citation=>['syHilLet','Lietzmann · p. '+n,'page='+(n+622)]
const springA:Citation=['syOtt87','Ott.gr.373 · 87v and 88r']
const springB:Citation=['syVat110','Vat.gr.1589 · 110r, left column']
const longer:Citation=['syCotPdf','Cotelier · p. 271, left column','page=311']
const other:Citation=['syNiceph','Nicephorus · XV.13, cols. 40–41','page=25']
const kath='83'
const letter=(title:string,from:number,to:number,p:string,minutes:number,lead:string,cue:string,note:string,...references:Citation[]):Special=>({
  person,title,note,reading:{work,source:'syTorPdf',span:p,local:['torrey',from,to],anchor:'page='+(parseInt(p.split('. ')[1])-251),minutes,lead,cue,references}
})

export default {
  sources,
  books:{
    [work]:{by:ed+', editor and translator',title,genre:'Testimony',art:'syToken',scope:'Four disputed letters and two ways of introducing them',
      note:'A friend asks for a few words spoken from the pillar to be put in writing. Copies could go everywhere. So says a document which itself asks us to trust a name at the head of a page. Compare the [reply preserved by Evagrius](#/read/symeon-basil). The rival claims about Chalcedon cannot both be true.',
      borrow:'Use the 1899 article for its texts. Torrey argues that none of the four letters printed here can be relied on. Test his reasons on pp. 269–273. For a different verdict on the third, open Lietzmann at p. 252. Neither writer’s terms for the churches should be taken as a guide to what those churches call themselves today.',
      editions:[
        ['syTorPdf','The translations begin halfway down p. 264. The second heading is on p. 267. For the fourth letter turn to p. 272.','page=13'],
        ['syLetHTML','A searchable text of most of the article. Look for TRANSLATION. Check ambiguous readings in print.',webText('The Letters of the Holy Mar Simeon')],
        ['syWrt12154','One catalogue entry for the group, then the four items. Read 149 through 153.',a],
        ['syWrt12155','Here the first and fourth are neighbours without the middle pair.',b],
        ['syHilLet','Compare Hilgenfeld’s German version. Start below the names of the makers of another book.','page=810'],
        ['syHilLet','Lietzmann’s conclusion at the turn of pp. 251–252.','page=873'],
        ['syEst','Robert Doran on the letter to Basil and the opposing tradition.'],
        ['syPCanon','For a modern argument about the whole group, see the section on spurious writings.','part_20'],
        [chal,'A remarkable page to read after the second letter. See what can be said together about Christ in paragraphs 3–4 and what remains impossible in paragraph 8.']
      ]},
    [spring]:{title:'The Lives of the Monks of Palestine',by:cyril,genre:'Life',art:'simeon',scope:'The Life of Euthymius, chapter 30 · three tellings of a reply',
      note:'An empress has a choice to make. She sends all the way to the pillar in Syria. In Cyril’s Life the man who can help her is living in the desert much nearer home. Stay to see what she decides to build there.',
      borrow:'Read the Life of Euthymius in the translation by R. M. Price with John Binns’s introduction and notes. Go to chapter 30 for Eudocia. For the short reading here I have gone to two Greek manuscripts and put two later retellings beside them.',
      editions:[
        ['syOtt87','The Greek used here. Begin near the foot of 87v. The turn of the page falls in the middle of a sentence.'],
        ['syCyril','Recommended complete English volume. Ask for Cistercian Studies 114.'],
        ['syVat110','Check the word “same” towards the foot of the first column. The page is quite worn.'],
        ['syCotAbout','The witnesses to Cyril. Compare the opening after the prologue with the one in Cotelier.'],
        ['syCotPdf','A later retelling, with Latin. Read the left column on p. 271.','page=311'],
        ['syEuthMeta','The Greek opening that identifies this later Life.'],
        ['syKat','Searchable Greek. Find the spring near the end of the highlighted section 83.',kath],
        ['syNiceph','A third telling, in a church history. Begin near the end of the page.','page=25'],
        ['syTorPdf','Torrey retells the church historian’s account and gives his reasons for hesitation on the next page.','page=8']
      ]}
  },
  extras:{
    'symeon-leo':letter('A name at the top of a page',0,2,'pp. 264 and 267 · to Emperor Leo',3,
      'These letters give Symeon a voice in a dispute over the Council of Chalcedon. Their headings are part of the evidence to be tested. The language of condemnation is fierce. Begin with a letter that asks an emperor to undo what a council has done.',
      'Read the heading, the letter to Leo and, last, the longer heading from a second copy. That last paragraph is about the letter.',
      'One scribe supplies a villain before you have read a word of the letter. Read it again without either title. Whose name could you have guessed? Then follow [the messenger Thomas](#/read/symeon-stone).',broad,short,doubts),
    'symeon-stone':letter('On this stone upon which I stand',3,6,'pp. 265–266 · to Jacob',4,
      'A disputed letter imagines a request for a curse to be made portable. The author writes against people who accepted Chalcedon. In language as passionate as the attack, he professes his faith in the Incarnation.',
      'Begin with the name of Jacob, the head of a monastery. Listen for a request for prayer at either end. Watch for a piece of signed evidence in the middle.',
      'If you heard only the last two paragraphs, what would you know of this man’s faith? What would you never have guessed about his enemies? Try [the letter about a different council](#/read/symeon-ephesus) before looking for the signature.',
      ['syWrt12154','Item 151 · leaf 200a',webText('To the abbat Jacob')],agreed),
    'symeon-ephesus':letter('The man who will be late',7,7,'pp. 266–267 · to John of Antioch',2,
      'Step back twenty years. The council in this letter is Ephesus in 431. The heading over the group concerned Chalcedon in 451. Could this letter possibly have settled that later question?',
      'Begin at “Third Letter”. Read to the promise of peace, just before Torrey turns to a second manuscript.',
      'The warning looks prophetic if the letter is early. If it is late, the author already knows the outcome. How would one tell? Now look at [the document attached to the group](#/read/symeon-voucher).',
      ['syEph431','John, Cyril and the agreement two years later'],lt(249),page(270)),
    'symeon-voucher':letter('Even if you saw them raise the dead',8,8,'p. 272 · a fourth letter',2,
      'This time two men are said to be writing about Symeon. The document follows the others in both collections. Only here does the reader get to hear what the supposed opponents say about the two friends.',
      'Read the title naming Alexander and Andreas and the short note below it. Stop before Torrey begins his argument.',
      'The writer of [the second letter](#/read/symeon-stone) promised evidence from his accusers. Here it is, apparently made to order. Yet the question this little document leaves us is real. Can astonishing gifts settle what a person says about Christ?',
      ['syWrt12154','Item 153 · leaf 201a',webText('A letter written by Alexander')],short,page(273)),
    'symeon-spring':{person,title:'The same water',
      reading:{work:spring,source:'syOtt87',span:'Section 30 · the reply to Eudocia and her tower, with two later versions',local:['eudocia',0,3],minutes:4,
        lead:'Empress Eudocia is caught up in the division over Chalcedon. She has asked Symeon for counsel. In the Life of Euthymius the storyteller has a reason to make the answer point to his own hero. What survives here is a report of a reply.',
        cue:'Begin at the foot of 87v with Symeon’s reply. Read on to the building of the tower. Two later tellings follow here so that you can hear what happens to the spring.',
        references:[springB,longer,other,['syPCanon','Theodosius of Jerusalem and the reported answer · item 3','part_19']]},
      note:'The water is the same. Only its distance from her has changed. And see how inventive Eudocia has to be to get near it. The answer to a prayer for guidance might be someone we already know how to find.'}
  }
} satisfies Batch

type Notes=Record<number,[string,string,Citation[]]>
export const torreyNotes:Notes={
  0:['What a heading can do','The first person to speak is the person arranging the letters. In one manuscript we are told what the group proves. In a second, we are told what provoked a particular letter. A catalogue will let you find these under Symeon’s name. The signature is still in question.',
    [broad,short,page(260),page(267)]],
  1:['What the old man is waiting for','The voice moves almost without a seam from Pentecost to the promise in Jeremiah. The emperor can set things right, it seems, but the hope that steadies this particular old man is that everyone, even the least, will know God. See Hebrews for the anchor.\n\nTorrey thinks there is little time for the writer’s long wait between Leo’s enquiry and Symeon’s death in 459. He admits it might just be possible. For the opposite account of the answer to Leo, see [the bishop’s letter](#/read/symeon-basil).',
    [['syPentecost','Acts 2.17','52002017'],['syJ31','Jeremiah 31.33–34','30031033'],['syAnchor','Hebrews 6.19','66006019'],page(270)]],
  2:['A second heading, in red','Theodoret is the bishop who wrote about Symeon during his lifetime. Look at [the day they were both in a crowd](#/read/symeon-beard). This heading accuses the bishop of leading the saint astray with the teaching of two natures in Christ. The word “Diophysites” is being used as a weapon. Read the council’s insistence on one and the same Son as well as on the distinction of his natures.',
    [short,page(267),['syFaithO','Chalcedon · an Eastern Orthodox explanation']]],
  3:['Who needs the address?','The request for patience on this particular stone seems to come from a particular body. The address is just what makes Torrey hesitate. Who in the recipient’s circle would need to be told where Symeon was? Later readers might have to distinguish several saints of that name who stood on pillars. That is a reason for caution, though an address could also have been supplied later.',
    [page(265),page(270),['simeO','The Elder in September']]],
  4:['Send it back in writing','Thomas is supposed to bring back an anathema, a solemn condemnation. The text lists two intended uses. One concerns the comfort of friends, the other the silencing of opponents. There is also a claim that the opponents have left a record. Keep that claim in mind for [the fourth document](#/read/symeon-voucher).',
    [page(265),page(272)]],
  5:['One name beside hundreds','Dioscurus is Dioscorus of Alexandria, deposed at Chalcedon and honoured by the Coptic Orthodox Church. The letter puts his name after a roll call of councils. The two Leos in these letters are different people. The one addressed is emperor. The one denounced here is bishop of Rome.',
    [['syDioCopt','Dioscorus in the memory of his church'],['syFaithO','Chalcedon · 451'],page(266)]],
  6:['What the condemnation is meant to protect','Even a document written in someone else’s name can be evidence of what its author loved. Could the one who came down, was born and suffered all this for us really be God? Read the profession of faith here, then read the fourth paragraph signed in 1984 by a bishop of Rome and a Syriac Orthodox patriarch. Paragraph 8 sets a real limit on what they could do together at the altar.',
    [page(266),agreed]],
  7:['A third voice?','Torrey hears a prediction written after the event. John arrived late and the two sides parted. Lietzmann accepts this letter even while rejecting the first two. The Orthodox Encyclopedia treats all four as spurious. One can be more certain of something simpler. Even an authentic letter about a meeting in 431 could not record Symeon’s judgement of the council of 451.',
    [page(270),page(271),lt(249),lt(252),doubts,['syEph431','What happened at Ephesus']]],
  8:['An obliging enemy','In both books this document is just where a reader looking for the promised corroboration might hope to find it. Torrey suspects that it was composed for that purpose. Read what it concedes about a miracle, then take the warning to the next story you read about a wonderworker. Which questions would a miracle leave unanswered?',
    [page(272),page(273),doubts,['dvMatt','Matthew 7.22–23','48007022'],['sySigns','Matthew 24.24','48024024'],['geGain','1 Corinthians 13.2','54013002']]]
}
export const eudociaNotes:Notes={
  0:['A woman in Simon’s place','Theodosius here is the churchman in Jerusalem who opposed Chalcedon. The harsh description belongs to the teller’s side of the dispute. Listen for someone else in the address to Eudocia. In Luke, Jesus speaks of wheat to Simon Peter, and prays that his faith may not fail. Who is charged with strengthening whom in the Gospel? Here a man named Simon gives a woman the words of reassurance.\n\nIn both these manuscripts of Cyril you can find τοῦ αὐτοῦ ὕδατος, “of the same water”. A person who has recognised the taste of the water might still miss the spring. In John’s Gospel what happens to the person who drinks?',
    [['syPCanon','The two sides and the report · item 3','part_19'],['syLk22','Luke 22.31–32','50022031'],springA,springB,['parumalaJohn','John 4.14','51004014'],['syWell','Psalm 36.10','23036010']]],
  1:['Building near the spring','A laura is a community of monks living for much of the time in separate cells. Notice what “near” asks of Eudocia. A journey, the means to build, a change of address. Now the tower belongs to the person asking for help. [In the story of the mother at the wall](#/read/stylite-6) what possibilities were open to the visitor?',
    [springA,['syCyril','Price · Life of Euthymius 30'],['syCotPdf','The tower in the later Life · Section 84','page=311']]],
  2:['A different verb','In the first telling she has failed to recognise the spring. Here she passes it by. The later rewriting is associated with Symeon Metaphrastes, a different Symeon. You can identify it by the first line printed on p. 200 of this book. Compare it with the two catalogue entries. An old reference to the Life of Euthymius can lead you to either text.',
    [longer,['syKat','Greek · end of section 83',kath],['syCotPdf','First words of the Life · p. 200','page=226'],['syEuthMeta','Beginning of the rewriting'],['syCotAbout','Beginning of Cyril’s Life']]],
  3:['My child','Nicephorus calls her “child”. In this account the water has lost the adjective “same”. Torrey’s English follows the church historian here, though he adds “close at hand”. A story about a decision to ask another person for counsel is now the setting for three slightly different ways of giving it. We cannot recover the words sent from the pillar simply by choosing the most beautiful.',
    [other,page(259),page(260)]]
}
