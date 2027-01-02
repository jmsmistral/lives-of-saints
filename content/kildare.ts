import {pdfDownload, s,webText,type Batch} from './batch.ts'
import type {GuidePart,Reading} from './model.ts'

const preacher='Anonymous Middle Irish homilist'
const visit='On the Life of Saint Brigit'
const three='Three Middle-Irish Homilies on the Lives of Saints Patrick, Brigit and Columba'
const identity='Brigit (Brighid, Bríd, Bride, Bridget)'
const making='Making St Brigit real in the early middle ages'
const author='Elva Johnston'
const institute='University College Cork, CELT'
const title='Bethu Brigte'
const oldIrish='Old Irish and Latin'
const translation='Ed. and tr. Donnchadh Ó hAodha. Dublin Institute for Advanced Studies, 1978.'
const life='brigit'
const shelf='Betha Brigte · Leabhar Breac'
const label='insular-relics'
const study='Relics and the Insular World, c. 600–c. 800'
const smith='Julia M. H. Smith'
const sources={
  bgIns:s(study,smith,'Kathleen Hughes Memorial Lecture 15, University of Cambridge, 2017. ISBN 9781909106154. PDF. Add 6 to the printed page. The lecture transcribes the label. For its photograph use the National Museum of Ireland.','https://www.asnc.cam.ac.uk/publications/Hughes/KH%20Vol%2015%202017%20Smith.pdf','Free','English','2026-12-27'),
  bgTag:s('Vellum fragment · CHN 64/2/88','Abbaye de Saint-Maurice d’Agaune','Detail from Evidence for the earliest relic of St Brigid? National Museum of Ireland. Direct link to the photograph reproduced there with permission. About the size of a large postage stamp in the original.','https://source.museum.ie/getmedia/f9ab760b-a162-4d95-b75d-c0ba3b29f657/CHN-064-002-088-0000-0001.jpg?width=1280','Free','Latin','2026-12-27'),
  bgMuseum:s('Evidence for the earliest relic of St Brigid?','National Museum of Ireland','Photograph and explanation of CHN 64/2/88, Saint-Maurice d’Agaune. See also the two images at the foot of the essay.','https://source.museum.ie/en-IE/Collections-Research/Irish-Antiquities-Division-Collections/Irish-Antiquities-Articles/Test/Evidence-for-the-earliest-relic-of-St-Brigid','Free','English','2026-12-27'),
  bgDar:s('Darlugdach (Der Lugdach)','Ailbhe Mac Shamhráin','Dictionary of Irish Biography, Royal Irish Academy. On the tradition of a second abbess and the difficulty of identifying her.','https://www.dib.ie/biography/darlugdach-der-lugdach-a2412','Free','English','2026-12-27'),
  bgRte:s('Will the real St Brigid please stand up?','Niamh Wycherley','RTÉ Brainstorm, 29 January 2026. An argument for a historical founder, including the evidence of the family and the Swiss label.','https://www.rte.ie/brainstorm/2026/0129/1349669-st-brigid-kildare-ireland-evidence-identity/','Free','English','2026-12-27'),
  bgStPdf:s(visit,preacher,'English and facing Irish in '+three+', ed. and tr. Whitley Stokes, privately printed, Calcutta, 1877, pp. 50–87. Here with the translator’s corrections on pp. 138–140. Kelly Library, Toronto. PDF, 8 MB. Add 18 to the printed page number.','https://archive.org/download/threemiddleirish00unknuoft/threemiddleirish00unknuoft.pdf','Free','English and Middle Irish','2026-12-27'),
  bgSt:s(three,'Whitley Stokes, ed.','University of Toronto copy of the 1877 volume at Internet Archive. For Brigit see the middle homily. His opening essay reflects the assumptions of his own period.','https://archive.org/details/threemiddleirish00unknuoft','Free','English and Middle Irish','2026-12-27'),
  bgCoPdf:s(three,'Whitley Stokes, ed.','Cornell copy at Internet Archive. The same translation. Turn to p. 138 and the next two pages for his changes. In this PDF too add 18 for the pages of the homily. About 9 MB.','https://archive.org/download/cu31924024691093/cu31924024691093.pdf','Free','English and Middle Irish','2026-12-27'),
  bgLeb:s(shelf,'Whitley Stokes, ed.',institute+', G201010. Irish with the Latin. The words are divided differently in the electronic edition. Some tags show in the text. For a clean page compare the print.','https://celt.ucc.ie/document/G201010/','Free','Middle Irish and Latin','2026-12-27'),
  bgBreac:s('An Leabhar Breac · MS 23 P 16','Royal Irish Academy, Dublin','Early fifteenth century. Vellum. Irish Script on Screen, Dublin Institute for Advanced Studies. Use the numbers marked p. over each image. Two sides of a note intervene between 62 and 63.','https://www.isos.dias.ie/RIA/RIA_MS_23_P_16.html','Free','Middle Irish and Latin','2026-12-27'),
  bgMix:s('Codeswitching in the Irish-Latin Leabhar Breac · Mediæval homiletic culture','Tom ter Horst','LOT, Utrecht, 2017. ISBN 9789460932342. See p. 68 for John’s words at the beginning of this sermon and the sentence in Latin after the gift of the sword. PDF, about 6 MB.','https://www.lotpublications.nl/Documents/452_fulltext.pdf','Free','English','2026-12-27'),
  bgBethu:s(title,'Anonymous',translation+' '+institute+', T201002. Its header also names Elisabeth Janney under translation and electronic edition. An incomplete Life, originally in Irish and Latin. Numbered sections 1–46.','https://celt.ucc.ie/document/T201002/','Free','English','2026-12-27'),
  bgOld:s(title,'Anonymous',translation+' '+institute+', T201002. Earlier layout of the same electronic text.','https://celt.ucc.ie/published/T201002/text001.html','Free','English','2026-12-27'),
  bgCod:s(title+' · Old Irish Life','CODECS · A. G. van Hamel Foundation','Catalogue of early Irish literature. The manuscript, the uncertainty over dating and the distinction between the text and its appendix.','https://codecs.vanhamel.nl/Bethu_Brigte','Free','English','2026-12-27'),
  bgBook:s('Saint Brigid of Kildare · Life, legend and cult','Noel Kissane','Four Courts Press, 2017. 360 pp. ISBN 9781846826320. Publisher’s description.','https://www.fourcourtspress.ie/books/2017/saint-brigid','Purchase','English','2026-12-27'),
  bgDib:s(identity,'Noel Kissane','Dictionary of Irish Biography, Royal Irish Academy. See Annalistic evidence and Hagiography. Read the account of the family alongside his later book.','https://www.dib.ie/biography/brigit-brighid-brid-bride-bridget-a0961','Free','English','2026-12-27'),
  bgRia:s(making,author,'Proceedings of the Royal Irish Academy 124C (2024), pp. 39–64. DOI 10.1353/ria.2024.a941740. Journal record. Project MUSE may ask for a browser check.','https://doi.org/10.1353/ria.2024.a941740','Uncertain','English','2026-12-27'),
  bgStudies:s(making,author,'Author’s copy at Academia, published online 1 February 2024. Abstract and opening consulted. Notice the very different births in the opening comparison. Verification or account prompts can block the text.','https://www.academia.edu/115916671/Making_St_Brigit_real_in_the_early_middle_ages','Uncertain','English','2026-12-27'),
  bgWidow:s('1 Kings 17','New American Bible, Revised Edition','United States Conference of Catholic Bishops.','https://bible.usccb.org/bible/1kings/17','Free','English','2026-12-27'),
  bgWoman:pdfDownload(s('This Woman Alone · Approaches to the Earliest Vitae of Brigit of Kildare','Thomas Torma','PhD thesis, University of Edinburgh, 2001. See especially pp. 242 and 250 on dairy work and the visits of bishops. Large PDF, about 46 MB.','https://era.ed.ac.uk/bitstream/1842/23227/1/TormaT_2001redux.pdf','Free','English','2026-12-27'))
}

const opening='I · The day of the feast'
const kitchen='II · Counting the portions'
const gift='III · The veil and the office'
const road='IV · Companions on the road'
const church='V · A house in Kildare'
const ending='VI · What she desired'

// The translation is on the odd pages and Stokes prints the Irish opposite.
// First and last English page of each section, including his corrected readings.
const pages=['51–53','53','55','57','57–59','59–61','61','61','61–63','63','63','63–65','65','67','67','69','69','69–71','71','71–73','73','73–75','75–77','77','77','77–79','79','79–81','81','81','83','83','83','83–85','85','85–87']
export function brigit(first:number,last:number,minutes:number,cue:string,lead?:string):Reading{
  const start=pages[first-1].slice(0,2),end=pages[last-1].slice(-2)
  return {source:'bgStPdf',work:life,minutes,span:start===end?'p. '+start:'pp. '+start+'–'+end,anchor:'page='+(Number(start)+18),local:[life,first-1,last-1],cue,lead}
}
const order:GuidePart[]=[
  {movement:opening,title:'The singers',
    reading:brigit(1,1,3,'Start at Hi sunt. Read down to the date of the feast. Stokes puts dots or “etc.” where he leaves things out. The headings in this reader are new.',
      'Somebody is preaching in two languages. The first few words of a Latin sentence may be all the congregation need to hear. Try the passage in [Revelation](#/read/brigid-song) first if you like. A quire is a choir. The reward of the singers will sound exclusive. By the time the preacher has finished, who does he hope will be there?'),
    pause:'What was missing from the lamps of the young women in the Gospel? At which point does this preacher think the oil might have run out?'},
  {movement:opening,title:'Whose is the woman?',
    reading:brigit(2,3,5,'From the announcement of the story to the arrival of a buyer from Conaille.',
      'Broicsech is the mother. Men trade her and discuss what to do with her unborn child. The language about marriage cannot tell us whether she was free to consent. “Gillie” here means a servant. Stokes uses “wizard” for the druid. Keep track of two different men with this title.'),
    pause:'Listen for the difference between asking someone a question and asking about her. In whose hearing does Mél rebuke the mistress of the house? What sale is he prepared to let go ahead?',
    skip:['brigit-4','Pass over the sale and the account of the two births in the next passage. Meet Brigit with her father in Offaly.']},
  {movement:opening,title:'One foot over the threshold',
    reading:brigit(4,5,5,'Begin with the next sale and go as far as the three things the growing girl did for others.',
      'This passage describes the birth of a child who has died and the hope invested in the breath of another baby. The two households are keeping time by the same sunrise. “There” and “then” have become “still” by the time the storyteller gets to the stone.'),
    pause:'How does a reader learn what that fire means? Find the neighbours, then find the druid and the woman stretching out their hands.',
    skip:['brigit-4','Go on to Offaly and the request for ale.']},
  {movement:kitchen,title:'What does her father reckon?',
    reading:brigit(6,7,4,'From Brigit’s wish to go home to the title given her on the plain of the Liffey.',
      'First it is a matter of paying a fine, then of losing part of a meal. Look for the same instruction to count. Then the terms of the story change. Someone has been looking for the mother of Jesus.'),
    pause:'Why might her father find himself praising the very thing that will make him want to sell her?'},
  {movement:kitchen,title:'A small measure again and again',
    reading:brigit(8,11,4,'Read from the visit to her mother in bondage to the moment when the druid goes with her. Stop before they return to her father.',
      'The sermon has brought Brigit home without her mother. Now it brings the two women back together, with one of them still enslaved. Kine are cattle. Attend to the places where Brigit says something and to the one where she may say the same thing many times.'),
    pause:'Read the third and fourth lines of the prayer again. Does it make a difference to bless the room rather than what is to come out of it?'},
  {movement:kitchen,title:'The quern and the sword',
    reading:brigit(12,12,3,'Begin when the two women reach her father’s house. Stop at the Latin sentence about freedom.',
      'There is a threat of enslavement. A quern is a hand mill. The work Dubthach has in view for his daughter makes the journey with him in his chariot a particularly cruel echo of an earlier one.'),
    pause:'The king is trying to work out what it would cost him to buy this woman. In her answer, how much of his kingdom would be his to keep?'},
  {movement:gift,title:'A claim on her body',
    reading:brigit(13,13,2,'From the offer of marriage to Deo gratias, thanks be to God.',
      'A graphic story of injury to the eyes under pressure to marry. It is a terrible picture of the price of a hearing. No one owes proof of a vocation by injuring themselves. Her first refusal should have been enough.'),
    pause:'How far back in the story would you have to go to find someone asking Brigit what she wanted?',
    skip:['brigit-8','Go straight to the women waiting for the veil.']},
  {movement:gift,title:'A place in the line',
    reading:brigit(14,15,4,'From Telcha Mide to the second batch of Easter ale.',
      'To sain is to bless. The other women are beside her when the bishop calls Brigit forward. Where are they when she has work on her hands? The discrepancy between this story of the veil and [the older Latin one](#/read/brigid-veil) is worth following.'),
    pause:'Look back at what was done to her at the altar and at what is now being asked of a whole community. Where does the preacher think some part of that honour can still be found?'},
  {movement:gift,title:'Whose word counts?',
    reading:brigit(16,17,3,'Begin in Teffia with the washing of feet. End at the assembly when the bishop is cleared.',
      'Two startling stories of speech, with the old translator’s terms for illness and disability. The second concerns a claim of paternity against a bishop. This story of a woman silenced cannot tell us whether anyone making an allegation is to be believed. A person bringing a concern about abuse deserves a hearing and protection.'),
    pause:'Which of these two voices is a surprise to Brigit herself? Whose story have we lost the power to ask about by the end?',
    skip:['brigit-10','Continue with the vision of the ploughs.']},
  {movement:gift,title:'The kingdom he can see',
    reading:brigit(18,19,5,'Begin with Patrick preaching. End with an overdue gift of armour.',
      'It is a little startling to be told what Brigit missed when she fell asleep. Listen for the person Patrick says is doing the sowing with him. Then hear a man give his reasons for having no particular use for Heaven.'),
    pause:'Brigit makes two requests. Are we actually told how the king answered either one? What does the preacher make sure to tell us about the battle?'},
  {movement:road,title:'Three requests and a broken cup',
    reading:brigit(20,21,3,'From news of a battle in Leinster to Mél’s words after the restoration of the vessel.',
      'One man sees more than he would have liked. Others want something that cannot wait until the end of Mass. The preacher’s ungenerous aside about the British is his own. How does Brigit respond to the visitors?'),
    pause:'Bishop Mél has failed at his first request. What room for manoeuvre is there in asking for something broken?'},
  {movement:road,title:'An uninvited guest',
    reading:brigit(22,22,2,'Begin with the visit to the other Brigit. End with the account of repentance.',
      'Frightening imagery at dinner. A demon is made to speak about the desire to keep people from God. The preacher sees a danger in nursing a desire as fondly as one might raise a child. Keep the claim about the spirit within the telling. It gives us no means of identifying such a presence at another table, or in someone struggling with food.'),
    pause:'Why is it so hard for the visitor to refuse to speak to her? Compare the man on the mountain in the next reading.',
    skip:['brigit-13','Go to the journey through Teffia.']},
  {movement:road,title:'Where are you off to?',
    reading:brigit(23,25,4,'From the quarrel on the road to the Lord’s Prayer said with a student.',
      'There is violence on the way and the language about the man on the mountain can be painful to hear. He is given a sermon to preach. See how carefully it fits the person who has asked to hear it.'),
    pause:'Brigit can get a man out of chains. Can she catch up with the student? Remember what he promises to ask for her. You will meet him again.'},
  {movement:church,title:'What can be offered?',
    reading:brigit(26,27,3,'From the marking out of the city to the crossing of the Barrow. The short poem in the middle has gaps.',
      'Some gifts are extracted by force. A harsh story ends in drowning. The preacher reads the state of a man’s soul off his reception of a gift. That man also has something to say about the difficulty of making any use of it.'),
    pause:'Is there anything in his complaint that could have been understood earlier, when both men were still at the door?',
    skip:['brigit-15','Leave the river and return to the women at home.']},
  {movement:church,title:'Food and raiment',
    reading:brigit(28,29,4,'From the queen’s offering of a chain to the sparks under the skin.',
      'Some women in the house have been taking precautions against their superior’s charity. They need clothes. Watch the change of feeling about perfectly clean clothing in the very next story of a gift refused. The preacher uses disgust and a frightening reversal of a cure to make his point. Illness is no measure of a person’s guilt.'),
    pause:'In the church Brigit sends the women to the place where she prays. What place does she take when one man refuses to wash another?',
    skip:['brigit-16','Continue with Brigit at the chalice.']},
  {movement:church,title:'What can she see?',
    reading:brigit(30,30,2,'From the chalice to a nun’s craving for salt.',
      'A troubling image appears at Communion. Stokes’s corrections at the back of his book give this episode a different setting. Keep the questions of the bishop distinct from the one very modest claim made by Brigit.'),
    pause:'We hear what was eaten and what happened afterwards. Just what the young man had done wrong is harder to establish.'},
  {movement:ending,title:'The widow’s fire',
    reading:brigit(31,32,2,'Begin with a shepherd cutting wood. End with the calf and its mother.',
      'The tales come very quickly now. In the first one listen for what happens to the fox, then try to find out what happened to the man. Take the same care with Lassair’s belongings.'),
    pause:'Which of the things restored to the widow would you have thought to ask for?'},
  {movement:ending,title:'Drying two coats',
    reading:brigit(33,34,3,'From Brenainn’s visit to the remark about how many more miracles there are to tell.',
      'Watch what happens to the cloak on Brenainn’s third attempt. How far has the storyteller let him go in repeating what Brigit has just done? Once again God’s answer comes quickly. This time the preacher tries to tell us why.'),
    pause:'What might giving one’s mind to God have to do with the three things Brigit most desires?'},
  {movement:ending,title:'A place to rest',
    reading:brigit(35,36,3,'Begin at the description of her modesty. Read through Amen.',
      'If the woman in the first few lines seems to be a stranger after so much travelling together, listen for the word for bringing up a child in another house. Who has been bringing up this one?'),
    pause:'The sun and the stars have been here since the first journey in the chariot. Where is the sun now? Where does the preacher hope you will be?'}
]

const old='bethu-brigte'
const kissane='brigid-kissane'
const paper='brigid-johnston'
export default {
  sources,
  books:{
    [life]:{title:visit,by:preacher,genre:'Life',art:'brigid',scope:'Whole sermon as translated by Stokes · pp. 51–87',
      note:'Choose this for the prayers, and for the resistance Brigit encounters from people at home. Her father, the cowherd and the women of her own house all have their say. The opening moves between Irish and Latin. Some of the Latin is left untranslated. Begin with the dairy if you want to hear the storyteller in full flow.',
      borrow:'Keep the scan close to the English. Look across the opening at the Irish whenever you see dots. Sometimes a whole sentence has beaten the translator. Sometimes there was a blank before ever he came to the page. Ten passages here have the Irish beside them.',
      editions:[
        ['bgStPdf','The English on the right, the Irish on the left. This is where the reading here begins.','page=69'],
        ['bgCoPdf','A second scan. Start at the foot of p. 138 to see the changes Stokes made after the sheets had been printed.','page=156'],
        ['briLife','For searching in English. The electronic text follows many of the corrections. A few copying errors have slipped in.','pb.51'],
        ['bgLeb','To find a phrase in Irish. Begin with the words over the first blank in the dairy.','pb.60'],
        ['bgBreac','The manuscript, p. 61. Look in the second column for the large dark letter at the beginning of the sermon.','65'],
        ['bgMix','Tom ter Horst on changing languages, p. 68. His first example is the song.','page=82'],
        ['bgSt','Library record for the Toronto volume.']
      ]},
    [old]:{title,by:'Anonymous',genre:'Life',scope:'Early Irish narrative · 46 sections in the electronic text',
      note:'If you have half an hour with a friend, try reading parts of this to each other. You could start at 11 and 12, where the promise attached to the site of Kildare and the longing to visit her mother sit so close together. Listen especially for the people who ask her why. The argument about storing butter is better here than anywhere else.',
      borrow:'Read the surviving text straight through if you can manage a story which begins in mid-air. Sections 14–16 contain pressure to marry and an injury to the eye. You can go directly from the sword in 13 to the search for the bishop in 17. End with the last song on the site, at 46.',
      editions:[
        ['bgBethu','Ó hAodha’s English. The girl is asleep when we come in. There is no birth story to read first.','1'],
        ['bgOld','The same text in a simple page without the university menus. Search for the word churnings.'],
        ['bgCod','For the text in '+oldIrish+', its incomplete state and the tentative ninth-century date. See also the manuscript entry and separate appendix.']
      ]},
    [kissane]:{title:'Saint Brigid of Kildare · Life, legend and cult',by:'Noel Kissane',genre:'Commentary',scope:'Historical enquiry and the afterlife of the saint · 360 pages',
      note:'A substantial choice if you have met Brigid in the name of a school or a well and wonder how the fame of one church travelled so far. Kissane argues for a historical woman. Start with the evidence he introduces for the dates in his much shorter reference article. How much weight can a date bear if we cannot be sure when it was first written down?',
      editions:[
        ['bgBook','The whole book. Publisher’s account of the argument and scope, including place names and wells.'],
        ['bgDib','A separate article by Kissane, free and more tentative in its opening. Read through the account of the Lives before borrowing.']
      ]},
    [label]:{title:study,by:smith,genre:'Commentary',scope:'Cambridge lecture and catalogue · one label on pp. 12–13 and 31',
      note:'For someone drawn to the three people associated with the house at Kildare. Start from a piece of parchment small enough to cover with a thumb and two fingers. One name on it is missing from the account by Cogitosus. Read the few pages on the Alpine crossing with the photograph beside you. Stay for the whole lecture if you want to pursue the question of who moved such things and why.',
      editions:[
        ['bgIns','The lecture. Read from the paragraph on travellers at Saint-Maurice. The appendix gives the measurements and the forms of the names.','page=18'],
        ['bgMuseum','For an introduction to the label and an image of the parchment. The relics are lost.'],
        ['bgTag','Open the photograph alone to follow the three lines.'],
        ['bgDar','For the pupil’s place in the traditions of Kildare, especially the account of the anniversary.']
      ]},
    [paper]:{title:making,by:author,genre:'Commentary',scope:'An argument about method and the early Lives · 26 pages',
      note:'Choose this after reading the early stories about the family. What is the evidence for the woman, and what is the evidence for a goddess? Johnston asks why historians have required a kind of proof here that they have been able to do without in the case of men. Even the first comparison repays reading. Who gets to have parents with names?',
      editions:[
        ['bgStudies','The opening pages, including the comparison. A browser check can prevent access.'],
        ['bgRte','If you cannot reach the article, try this different argument by Niamh Wycherley. Start where she wonders why anyone inventing ancestors would have chosen this family.'],
        ['bgRia','Record of the published article. Use the title and volume in a library if the site asks for verification.']
      ]}
  },
  guides:{[life]:order},
  extras:{
    'brigid-label':{person:'brigid',title:'Three names on a scrap of skin',note:'Look for the little line over the opening letters in each row. Each name is preceded by an abbreviated form of the word for a saint. Read down from Brigid past the pupil to the bishop. Now look back at the [two tombs in the church](#/read/cogitosus-20). Whose name is missing from the Life that describes them?',
      reading:{source:'bgTag',work:label,span:'Saint-Maurice · CHN 64/2/88, all three lines',minutes:1,action:'See the three names',cue:'Read the three lines as “of Saint Brigid, of Saint Darlugdach, of Saint Conleth”. The parchment itself is only about four centimetres across.',
        second:{source:'bgIns',anchor:'page=37',span:'Appendix 5 · p. 31',cue:'The short lines below the place for the photograph are the transcription. For the argument about date and origin read pp. 12–13.',action:'Check the transcription'},
        references:[['bgMuseum','The label at the National Museum of Ireland'],['bgIns','Smith on the three names · pp. 12–13','page=18']]}},
    'brigid-song':{person:'brigid',title:'Learning a song',note:'The preacher has been listening to the words about following. Read back a verse or two. What has someone had to learn? Notice that the men in the passage and the woman to whom the preacher applies it have changed places.',
      reading:{source:'scRev14',span:'Revelation 14.1–5',minutes:1,anchor:'74014001'+webText('the Lamb standing on Mount Zion'),cue:'Begin with the Lamb on Mount Zion. Read through the description of their speech. Compare the note on verse 4.'}},
    'brigid-centre':{person:'brigid',title:'In the middle of the butter',note:'Read this earlier account after the [sermon](#/read/brigid). Find the two places where someone asks why. Listen for the hope Brigit has about the number of guests. Where has the charioteer seen what normally happens to a day’s churning?',
      reading:{source:'bgBethu',work:old,span:'Section 12 · the charioteer and the baskets',minutes:2,anchor:'12',cue:'Begin at 12 with the wish to see her mother. Stop at the thanksgiving, before Dubthach sets off with his daughter.'}},
    'brigid-bridge':{person:'brigid',title:'The bridge to the bishop',note:'A bridge for the walk, a piece of ash for the altar. Which support might a later visitor hope to see? Compare the [three paragraphs at Telcha Mide](#/read/brigit-8).',
      reading:{source:'bgBethu',work:old,span:'Sections 17–19 · taking the veil',minutes:2,anchor:'17',cue:'Begin at 17 with the journey of the women. Stop at the fiery column in 19, before the next account. Section 15, further up the page, describes an injury to the eye.'}},
    'brigid-sheep':{person:'brigid',title:'Who will go out with the sheep?',note:'Brigit has come visiting. In a household full of women there is a job that no one is keen to undertake. Pay attention to what her host tries to prevent.',
      reading:{source:'bgBethu',work:old,span:'Section 46 · a storm at Cell Fhine',minutes:1,anchor:'46',cue:'Read from Fine’s invitation to the last line after the verse. Stop at the end of the narrative on this page.'}},
    'brigid-job':{person:'brigid',title:'Who had a share of the bread?',note:'For her feast in Ireland the Catholic reader is invited to put Job’s questions into the mouth of someone who has bread and wool to spare. What becomes of the fleece by the time the neighbour has felt its warmth?',
      reading:{source:'ireland',span:'1 February · p. 11, entrance, collect and Job 31',minutes:2,anchor:'page=12',cue:'Begin at the antiphon at the top of the page for Brigid. Read the opening prayer and the first choice of reading, stopping at the open door, before the alternative from Ephesians.'}},
    'brigid-running':{person:'brigid',title:'If you are going that way',note:'Read the conversation first, before you know what will become of the young man. Then see where the story has been keeping his name in reserve in [the last lines](#/read/brigit-19).',
      reading:brigit(25,25,1,'Find Ninnid running past. Stop at the account of what he did for her afterwards. A Paternoster is the Lord’s Prayer.')},
    'brigid-silver':{person:'brigid',title:'Something put away for a bad day',note:'The sisters are right to know what Brigit is capable of. Try to follow the chain as far as the place in the church where she prays.',
      reading:brigit(28,28,2,'Begin when the queen arrives with an offering. Stop at the rediscovery of the chain.')},
    'brigid-ridges':{person:'brigid',title:'Between one ridge and the next',note:'When it comes to giving his mind to God, Brenainn knows roughly how far he can walk without thinking of him. Listen to the answer from a woman who has left her sheep to greet him.',
      reading:brigit(33,33,1,'On p. 83 read the two paragraphs from Brenainn’s arrival out of the west to Brigit’s confession. Stop before the theft.')},
    'brigid-spirit':{person:'brigid',title:'Where does the Holy Spirit rest?',note:'A child brought up in more than one house has found a surprising set of relations by the time we get to the end of the sermon.',
      reading:brigit(35,36,3,'Begin at the account of her modesty on p. 85. Read to the final Amen.')},
    loom:{person:'brigid',title:'A beam from a loom',note:'This time Brigid is the person being fed. Look at what an act of hospitality can cost the host.',
      reading:brigit(32,32,1,'Find Lassair on p. 83 and read that one paragraph about a calf and the beam of a loom. Stop at the reunion of calf and mother.')}
  }
} satisfies Batch
