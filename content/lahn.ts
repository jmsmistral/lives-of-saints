import {s,type Batch} from './batch.ts'
import type {Art,Citation,GuidePart,Reading,Special} from './model.ts'

const date='2026-12-28'
const writer='Conrad of Marburg'
const panel='Siegfried of Mainz, Raymond of Eberbach and Conrad of Marburg'
const print='Albert Huyskens, ed., Quellenstudien zur Geschichte der hl. Elisabeth, Landgräfin von Thüringen. Marburg, N. G. Elwert, 1908. Harvard copy, digitised by Google. '
const page=(print:number)=>'page='+(print+24)
const begins=[155,156,157,157,158,158,158,159,159,160,160]
const letter='summa-vitae', cases='marburg-commission'
function passage(a:number,b:number,minutes:number,cue:string):Reading{
  return {source:'etHuys',work:letter,span:'Summa vitae · '+(a===b?'§'+a:'§§'+a+'–'+b),minutes,cue,anchor:page(begins[a-1]),local:['summa',a-1,b-1]}
}
const first='How a letter begins', second='The women in the house', third='At the bed'
const guide:GuidePart[]=[
  {movement:first,title:'The archbishop is in a hurry',reading:passage(1,1,3,'Begin at the request for news. Stop when the writer promises a life.'),
    pause:'The story depends on who heard the sermon, who could come in the morning, even who had brought a seal. Of all the people Elizabeth met, whose account of her are we least likely to hear?'},
  {movement:first,title:'What the widow asks for',reading:passage(2,3,4,'Follow the change of scene from the confessional to the famine. Stop at the claims on the money.'),
    pause:'It costs her something to go on owning things. One of Conrad’s reasons for telling her to do it will matter even to people who never knew her husband had died.'},
  {movement:second,title:'A cure for a princess',reading:passage(4,5,2,'Watch the two of them apply a principle. Stop at the exchange of jobs.'),
    pause:'Elizabeth thinks she knows what will help her. Conrad has an idea too. In his account one woman has the good fortune to be looked down on. Good fortune for whom?'},
  {movement:second,title:'Who is still there?',reading:passage(6,7,2,'Begin with the boy beside the bed. Go as far as the other child who sat there at the end.'),
    pause:'The man who tells us how much she did to relieve one child at night cannot tell us who taught her to look after the skin of another. When he goes away, someone gets in.',
    skip:['summa-vitae-5','Pass over the punishment and go to the two forecasts']},
  {movement:third,title:'Two forecasts',reading:passage(8,9,3,'Begin with the judgement Conrad can make about her prayer. Read to the burial clothes.'),
    pause:'The priest who thought he would die first now has one more question about the property. When does she think it stopped belonging to her?'},
  {movement:third,title:'Someone singing with her',reading:passage(10,11,3,'Listen first for the words of a sermon. Stay for the first case he can report on oath and the date in brackets.'),
    pause:'We hear of the last people she commended to God. Has death put a stop to that work? Read the last two sentences before the date as Conrad’s answer and then ask what exactly the monk could swear to.'}
]
function visit(reading:Reading,title:string,note:string):Special{
  return {person:'elizabeth',reading,title,note}
}
function hearing(n:number,id:number,p:number,m:number,title:string,cue:string,note:string):Special{
  return visit({source:'etRecord',work:cases,span:'First commission · report '+id,minutes:m,cue,local:['marburg-cases',n,n],anchor:page(p)},title,note)
}
const leaf=(name:string,no:string,folio:string,title:string,alt:string):Art=>({
  file:'et-'+name+'-leaf.jpg',size:[1594,2503],date:'15th century',maker:'Cologne · Latin manuscript',
  collection:'Universitäts- und Landesbibliothek Darmstadt · Hs 128, f. '+folio,
  licence:'CC0 1.0',licenceUrl:'https://creativecommons.org/publicdomain/zero/1.0/',checked:date,url:'https://tudigit.ulb.tu-darmstadt.de/show/Hs-128/0'+no,title,alt
})
export default {
  sources:{
    etHuys:s('Summa vitae · Letter on the life of Elizabeth',writer,print+'The letter of 1232 as copied in the commissioners’ report, pp. 155–160. Add 24 for the file page.','https://archive.org/download/quellenstudienz00huysgoog/quellenstudienz00huysgoog.pdf','Free','Latin',date),
    etRecord:s('Epistola examinatorum miraculorum sancte Elyzabeth ad dominum papam',panel,print+'First papal commission, pp. 155–239. The numbered accounts start on p. 161.','https://archive.org/download/quellenstudienz00huysgoog/quellenstudienz00huysgoog.pdf','Free','Latin',date),
    etSum:s('Epistola ad papam de vita b. Elisabeth de Thuringia','Bavarian Academy of Sciences and Humanities','Geschichtsquellen des deutschen Mittelalters. BHL 2490. Date and survival of the letter.','https://geschichtsquellen.de/werk/1275','Free','German',date),
    etLinks:s('Report to Gregory IX · first commission','Bavarian Academy of Sciences and Humanities','Geschichtsquellen des deutschen Mittelalters. BHL 2491. Three parts, with the manuscripts and editions.','https://geschichtsquellen.de/werk/5378?s=en','Free','German',date),
    etWyss:s('Hessisches Urkundenbuch I.1','Arthur Wyss, ed.','Urkundenbuch der Deutschordens-Ballei Hessen. Leipzig, Hirzel, 1879. No. 34, pp. 31–35. Compare the last line of the letter.','https://archive.org/download/hessischesurkun01reimgoog/hessischesurkun01reimgoog.pdf','Free','Latin and German',date),
    etMs:s('De s. Elisabeth · the report to Gregory IX','Universitäts- und Landesbibliothek Darmstadt','Hs 128. Cologne, fifteenth century. Open at f. 154v. Select the next leaf to find the large V of Vestre.','https://tudigit.ulb.tu-darmstadt.de/show/Hs-128/0303','Free','Latin',date),
    etCah:s('Healing with Certain Conditions: The Pedagogy of Medieval Miracles','Gábor Klaniczay','Cahiers de recherches médiévales et humanistes 19 (2010), pp. 235–248. DOI 10.4000/crm.12009. See pp. 244–246 alongside Huyskens.','https://journals.openedition.org/crmh/pdf/12009','Free','English',date),
    etHung:s('A Sister in the World: Saint Elizabeth of Hungary in the Golden Legend','Linda Burke','Hungarian Historical Review 5.3 (2016). Read especially the comparison of married lives and the incident in bed, notes 43–47.','https://hunghist.org/archive/83-articles/381-2016-3-burke','Free','English',date),
    etLP:s('The Greatest of These Is Love: The Life of St. Elizabeth of Hungary','Lori Pieper','Second edition. Tau Cross Books & Media. Google Books lists 2014, 184 pp., ISBN 9780979668852. Description and record only.','https://books.google.com/books?id=FMW6oQEACAAJ','Borrow','English',date),
    etNR:s('Saint Elizabeth of Hungary: A Story of Twenty-Four Years','Nesta de Robeck','Milwaukee, Bruce Publishing Company, 1954. 211 pp. Google Books record for the Indiana University copy.','https://books.google.com/books?id=JJuKAAAAMAAJ','Borrow','English',date)
  },
  art:{
    etTableLeaf:leaf('table','305','155v','The table and the household','Two columns of dark writing. Partway down the right column Conrad describes the people Elizabeth took to her table.'),
    etReportLeaf:leaf('report','303','154v','The commissioners write to Gregory','A new heading and an initial S introduce the letter in the right-hand column, below the close of the preceding work.')
  },
  books:{
    [letter]:{title:'A life of Elizabeth · Summa vitae',by:writer,genre:'Life',scope:'Complete letter of 1232 · about 1,800 words',art:'etTableLeaf',
      note:'Choose this for a very short life by someone Elizabeth could contradict to his face. Read it right through before going back to mark the places where the priest comes into his own story. He can be astonishingly candid about the lengths to which he went to form her. His letter travelled twice to the pope.',
      editions:[['etHuys','Read the whole letter here in a working translation with the Latin. The eleven divisions are ours. The scan opens at the covering letter. Look down the page for the change of speaker.',page(155)],['elizBook','For an English edition in print, turn to p. 91 in Wolf. The preview gives the contents and his account of his sources. His divisions are independent.','page=18'],['etMs','Compare the fifteenth-century copy of the report in Darmstadt. The covering letter precedes Conrad’s own.']]},
    [cases]:{title:'At the tomb · the first Marburg inquiry',by:panel,genre:'Testimony',scope:'February 1233 · covering letter, a short Life and 106 cases · selections here',art:'etReportLeaf',
      note:'If you are curious what people meant when they said that Elizabeth was still helping them, begin with the boy and the coin. Four cases are here in full. Watch the questions change as one witness makes way for the next. Some speak of a dream or a promise. One was simply somewhere else for part of the time.',
      editions:[['etRecord','For all 106 reports in Latin start on p. 161. The covering letter on p. 155 endorses Conrad’s earlier account, also available here.',page(161)],['elizBook','Borrow Wolf for English. The first commission starts on p. 97. Go on to the second at p. 169. Only the preliminaries and a little of the essays are in the free sample.','page=11']]},
    'elizabeth-pieper':{title:'The Greatest of These Is Love: The Life of St. Elizabeth of Hungary',by:'Lori Pieper',genre:'Life',scope:'184 pages · second edition',art:'elizabeth',
      note:'My choice for someone who wants an English life to read through for the marriage as well as the years in the hospital. It brings a Franciscan reading of Elizabeth together with evidence from her household and prayers for use alone or in company. Try telling the story from Ludwig’s end of the table.',
      editions:[['etLP','Look for the second edition under this ISBN. The description specifies a translation of testimony as well as the biography. It does not establish which form of the four women’s account is printed.']]},
    'elizabeth-robeck':{title:'Saint Elizabeth of Hungary: A Story of Twenty-Four Years',by:'Nesta de Robeck',genre:'Life',scope:'211 pages including documents · 1954',art:'elizabeth',
      note:'A useful older library find for the reader who likes to turn from a narrative straight to its documents. The appendix includes the decree of canonisation. For the precise words attributed to a witness I would go to Wolf or the Latin. De Robeck moves into paraphrase and gives only a small part of the evidence at the tomb.',
      editions:[['etNR','The record for the Bruce edition gives a few contents headings. Use the library link to look for a copy.'],['elizBook','For a guide to what is in the appendix and the limits of the renderings, read the opening of Wolf’s On the Translations, p. xv.','page=16']]}
  },
  guides:{[letter]:guide},
  extras:{
    'summa-table':visit(passage(3,5,3,'Start at the widow’s question to Conrad. Stop when the dishes are washed.'),'What one household cost','Set the servant and the widow beside the people who came to eat. Is the same cure being tried on everyone? [Give Irmgard the last word](#/read/elizabeth-merit).'),
    'summa-bed':visit(guide[3].reading,'Company at the bedside','Elizabeth hides someone in her house. Listen to what Conrad himself asks of God when he comes to the punishment. Then [hear what the woman in the bed would let Elizabeth do](#/read/elizabeth-shoes).'),
    'summa-voice':visit(guide[5].reading,'The service of the dying','A roomful of people find themselves included in a sermon about Lazarus. Who comforts whom? [Listen again with the attendant](#/read/elizabeth-song).'),
    'marburg-letter':visit({source:'etRecord',work:cases,span:'To Gregory IX · p. 155',minutes:2,cue:'Read from the three names to the decision to leave the earlier letter as it stood.',anchor:page(155),local:['marburg-letter',0,0]},'We became I','Who was able to vouch for what Conrad had already written? Turn straight to [the letter they sent again](#/read/summa-vitae-1).'),
    'marburg-coin':hearing(0,1,161,5,'The penny and the pot','Read the mother’s description, then look for a man who can tell the judges less than they want. Stop at their own inspection.','What did Ludwig find out with his coin? Before deciding how much his word is worth, notice how frankly he draws the line at what he was able to see.'),
    'marburg-spring':hearing(1,3,163,4,'A mother loses patience','Follow the family out of town and back. Keep an eye on what they are carrying.','Ten days of asking, then a threat. The girl, meanwhile, is in pain. Whose experience do we have to take on trust even if we accept everything the neighbours saw?'),
    'marburg-widow':hearing(2,14,174,3,'What her son did not know','Begin with the heading. Stop with the priest of the hospital. Go back to the last words of the son.','Two things have happened in Guta’s life. The heading holds them together. Can any of those called to support her story tell us how they were connected?'),
    'marburg-hedge':hearing(3,28,183,2,'A hand on the hedge','Read both names in the first sentence. Follow the reported speech through the promise and out of the dream.','What counts as going under your own power? Even in a report of a miracle there is a long way between a promise in sleep and walking easily.')
  }
} satisfies Batch

type Notes=Record<number,[string,string,Citation[]?]>
export const summaNotes:Notes={
  0:['Why a second copy?','The three commissioners say in [their covering letter](#/read/marburg-letter) that further questioning has given them no reason to alter what one of them had sent earlier. The commission reported in February 1233. Conrad’s letter belongs to the previous year. The seals he misses here belong to an earlier attempt to put testimony on record. A penitentiary is a priest entrusted with hearing confessions.',[['etSum','Conrad’s letter · BHL 2490'],['etLinks','The three parts of the report · BHL 2491'],['elizBook','The two inquiries · Wolf, pp. x–xi','page=11']]],
  1:['What had she wanted?','The complaint as Conrad tells it belongs to the time of their first conversations. Hold it beside [a recollection of married life](#/read/elizabeth-foot) and [what she said over Ludwig’s bones](#/read/elizabeth-bones). A longing for virginity would not make her any less capable of missing a particular man. Linda Burke follows that first episode into a much later collection of saints’ lives.',[['etHung','The Golden Legend · see notes 43–47 and the incident before them']]],
  2:['Where do the children belong?','A pair of nouns can change places without moving an inch. Parentibus et pueris could be among those present, or among the things to which Elizabeth says goodbye. The English here takes the words with the renunciation, following the printed comma after fratribus. In the account used on [the opening evening](#/read/elizabeth) you will find relatives among those present. Benedict also mentions the children earlier. Neither reading tells us how it felt to be one of them.\n\nConrad gives two reasons for keeping the property. His first concern, omitted in the short retelling, is also a claim of justice. Other people are still owed money.',[['etHuys','Parentibus et pueris · p. 157',page(157)],['eliz','The paragraph beginning “It was he who reported”']]],
  3:['Who is the patient?','Contraria contrariis curare. To treat a condition by its opposite. She goes back over her own history before she uses the expression. What is supposed to change in the patient? She can compel her household to serve the guests. How could she ever oblige someone to give her humility?', [['etHuys','The end of the exchange · pp. 157–158',page(157)]]],
  4:['What did he cut away?','Read [Isentrud’s account of the separation](#/read/elizabeth-hearings-11). We can hear her voice quite suddenly through the third person of the report. She belongs to what he has just called excess.',[['dictaLatin','Isentrud · pp. 126–127',page(126)]]],
  5:['What came next to the bed?','[Two women in the household](#/read/elizabeth-linen) remember six journeys in a night too. They describe a boy with a skin condition. Is it safe to count the children in these narratives simply by matching the numbers? The women remember how she spoke to a child when she put him back to bed.'],
  6:['Did she get as far as the shoes?','Ad discalciandam tells us what Elizabeth stooped to do. The sentence leaves open how far she got. [The other account](#/read/elizabeth-shoes) gives the woman herself a say in the matter. It also lets us follow her care beyond the moment of refusal.\n\nParcat michi Dominus is a plea for mercy. Conrad can still plead fear of infection. He leaves us to ask what the woman he turned out could have feared.',[['dictaLatin','The woman and the ties of her shoes · pp. 128–129',page(152)]]],
  7:['Who saw her pray?','Conrad has told us what he himself thinks. Now look where he places the people who saw light. They can describe her face when she came out. In [the account of Isentrud](#/read/elizabeth-vision) we have the same difficulty getting any further.'],
  8:['Before the octave','The octave is the eighth day counting the feast itself as the first. Matins is the night office. The priest has just given an account of her prayer based on other people’s evidence. Here he has a particular reason to be able to use the word “I”.'],
  9:['A sermon in two voices','Conrad’s expression about the raising is curious. In John, Jesus weeps on his way to the tomb, before the call to Lazarus. Then Elizabeth takes the words Jesus spoke on his way to execution and gives them to people round a bed. Compare [the attendant’s recollection of the song](#/read/elizabeth-song). Attend to the question Elizabeth puts in each account.',[['avJohn11','At the tomb · John 11.32–44','51011032'],['scLk23','Daughters of Jerusalem · Luke 23.28','50023028']]],
  10:['The date in brackets','The line is absent from two of the copies in Huyskens’s note 15. He prints Obiit, “she died”. In Wyss the line begins Datum, a dating formula. Wolf places her death on the night of 16–17 November 1231. She was twenty-four. A date of commemoration is a different matter.',[['etHuys','The note at the foot of p. 160',page(160)],['etWyss','Compare document 34, top of p. 35','page=59'],['elizBook','Wolf, preface, p. ix, note 1','page=10']]]
}
export const commissionNotes:Notes={
  0:['A judgement about an earlier letter','Conrad is an examiner and a source of information. Notice the point at which the collective voice gives way to his. Read [the short Life that follows](#/books/summa-vitae), then go on to [the first boy](#/read/marburg-coin). The four women’s account belongs to the inquiry two years later.',[['etLinks','Description and list of manuscripts'],['elizBook','Wolf on the testimony, pp. x–xi','page=11']]]
}
export const caseNotes:Notes={
  0:['A familiar opening','A man born blind, a question, a handful of earth. John’s Gospel gives a Christian audience more than one reason to attend to this account. Remember which question Jesus refuses to let his disciples settle between them.\n\nMaundy Thursday is the day of the Lord’s Supper. “This year” refers to 1232 in the record, though the report went to Rome the following year. We have no first-person account from the little boy. [A second mother](#/read/marburg-spring) will tell us what her daughter said.',[['arsJn','Whose sin? · John 9.1–7','51009001'],['etRecord','Maundy Thursday · the marginal date on p. 161',page(161)]]],
  1:['A condition of healing?','Klaniczay listens to the bargaining. He also asks how much can be made of two unusual stories. In the printed Latin the mother has given up on the visit and the girl has been asleep a little while. The girl speaks of a lady. Notice who names Elizabeth. We hear no promise about what will happen to the next family at this spring.\n\nThe word for begging from door to door is the one [Conrad used of Elizabeth’s wish](#/read/summa-table). Beatrix was already doing it. How much do we know of her wishes?', [['etCah','Klaniczay, pp. 245–246 · note 70 gives the right case but the page numbers differ','page=12'],['etRecord','No. 3 in Huyskens, pp. 163–164. The brackets point ahead to a further hearing.',page(163)]]],
  2:['The enquiry has a history','Klaniczay sees the hand of Conrad here. One of the judges recording the cure was himself engaged in pursuing the Waldensians, the Poor of Lyons. The interpretation deserves attention. We cannot separate the widow’s exact words from the report. Her son can say very plainly what kept him from living with her and very little about her faith.\n\nBefore drawing a conclusion about the faith of somebody who stays ill, listen to [the question put to Jesus](#/read/ars-parents).', [['etCah','Klaniczay, pp. 244–245 · his note 67 calls it no. 18','page=11'],['etRecord','The number printed above Guta is 14 · p. 174',page(174)],['arsJn','Jesus and the man born blind · John 9.1–3','51009001']]],
  3:['Two men from Frankfurt?','Klaniczay calls the man Gerhard. The sentence introducing him on p. 183 says he is asked about Conrad and immediately names Conrad again. At the questions about walking and age on the next page, the writer slips into the form one would expect if asking the man himself. There is no fresh introduction. I have left the pronouns unexpanded there. Even the people who agree with the first witness have two qualifications to make.',[['etRecord','No. 28 · begin at the foot of p. 183',page(183)],['etCah','Klaniczay’s interpretation · p. 245','page=12']]]
}
