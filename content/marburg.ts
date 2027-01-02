import {s,type Batch} from './batch.ts'
import type {GuidePart,Reading} from './model.ts'

// Inclusive print pages, with a 24-page offset in the Harvard scan.
// A page break sometimes falls within a sentence, even a name.
const leaves=[
  [112,112],[112,113],[114,114],[114,114],[114,115],[115,116],[116,117],[117,117],[117,117],[117,118],[118,118],
  [118,119],[119,120],[120,120],[120,121],[121,122],[122,122],[122,123],[123,124],[124,125],[125,126],[126,127],
  [127,127],[127,128],[128,128],[128,128],[128,129],[129,129],[129,130],[130,130],[130,132],[132,133],[133,133],
  [133,134],[134,135],[135,136],[136,136],[136,136],[136,137],[137,137],[137,138],[138,139],[139,139],[139,140]
]
function passage(start:number,end:number,minutes:number,cue:string):Reading{
  const a=leaves[start-1][0], b=leaves[end-1][1]
  return {source:'dictaLatin',span:(a===b?'p. '+a:'pp. '+a+'–'+b),minutes,anchor:'page='+(a+24),cue,local:['marburg',start-1,end-1]}
}
const wartburg='Guda and Isentrud at court'
const rooms='Where to live'
const marburg='Two witnesses in Marburg'
const gifts='An answer to prayer'
const sister='Living with Elizabeth'
const last='The sound in the room'
const guide:GuidePart[]=[
  {title:'Keeping up with a child',movement:wartburg,
   reading:passage(1,3,6,'Begin at Guda virgo religiosa. Stop after Guda receives the grey tunic.'),
   pause:'Put your finger on the point where we need the grown Elizabeth to explain a game. Until then what could another little girl have known of the bargains she was making with God?'},
  {title:'The women get their dinner',movement:wartburg,
   reading:passage(4,6,7,'Start at Ysentrudis. Stop with the efforts to get compensation.'),
   pause:'The servants were indignant even at being outstripped on the way to church. Now they are going hungry. Where do we hear what they themselves wanted? Consider the small share in the decision that the man at the head of the table is prepared to take.'},
  {title:'One of them is awake',movement:wartburg,
   reading:passage(7,7,2,'Start in the lower half of p. 116 with the prayers at night. End at the rug.'),
   pause:'Why tell the commissioners about a mistake with a foot? A hand holding another hand tells us something too, though it is hard to tell quite what the landgrave wants his wife to do with it.'},
  {title:'Behind a closed door',movement:wartburg,
   reading:passage(8,8,1,'A brief account of beatings follows the story of the rug.'),
   pause:'The author carefully distinguishes what happened before and after Elizabeth met her director. Who was in a position to say no to this request?',
   skip:['elizabeth-hearings-5','Pass over the beatings and go to the visitors']},
  {title:'The old linen',movement:wartburg,
   reading:passage(9,11,5,'From the women who visited her to the refusal of a cow.'),
   pause:'Notice how a question about the value of things passes from Elizabeth’s own clothes to a shroud for somebody else. On a visit to a sick person, what might she learn that nobody would think to mention at court?'},
  {title:'Missing a sermon',movement:wartburg,
   reading:passage(12,12,1,'The incident straddles the turn of the page. The last words are about a beating.'),
   pause:'Another woman has come to see her. The cost of failing to please two people falls on more shoulders than hers. Who here could be heard in their own defence?',
   skip:['elizabeth-hearings-7','Pass over the punishment and go to the famine']},
  {title:'A ring made of glass',movement:wartburg,
   reading:passage(13,15,7,'Begin at the general famine, end at Guda’s confirmation.'),
   pause:'What decision was made on behalf of the little ones before anything wonderful happened to the trinkets? Put that beside the shoes for people going to work in the stubble. How many different things might a person be hungry for?'},
  {title:'Thanking the walls',movement:rooms,
   reading:passage(16,18,6,'From the death of the landgrave to the vision Elizabeth will not describe.'),
   pause:'The compiler takes us past the walls of a house, the stones in a lane, a wall in church and finally a window. By the end we have seen another person’s face from very close indeed. Can her friend go on seeing what she sees?'},
  {title:'A vow with no conditions',movement:rooms,
   reading:passage(19,19,2,'The bishop’s intentions and a frightening declaration to the women.'),
   pause:'She has looked for a way to make a decision about her own future that even her uncle must honour. What becomes of her power to refuse once her husband is dead?',
   skip:['elizabeth-hearings-10','Pass over the threat of self-injury and go to Bamberg']},
  {title:'What does a widow look like?',movement:rooms,
   reading:passage(20,21,4,'Begin on the journey to Pottenstein and go as far as the reproach about forgetting her husband.'),
   pause:'She would beg all her life to have him back. She would give almost nothing to have him back. Stay in the company of both these thoughts before you decide what to make of the verdict on her grief.'},
  {title:'When she says “me”',movement:rooms,
   reading:passage(22,23,4,'From Conrad’s teaching on contempt to the end of the joint evidence.'),
   pause:'Isentrud gives reasons in Conrad’s favour. She also tells us exactly how he meant to cause pain. How would a judgement about Elizabeth’s faithfulness differ from a judgement about the man who took her friends away?',
   skip:['elizabeth-hearings-12','Leave the account of separation and violence and come to the hospital']},
  {title:'How many times in one night?',movement:marburg,
   reading:passage(24,26,3,'Start again with Elizabeth the servant. Read through the reply at the baths.'),
   pause:'A second witness takes the oath. At first it looks as though we are to hear the same thing twice. Where does Irmgard tell you something you would never have guessed? Try the two readings of the servant’s reply.'},
  {title:'Untying her shoes',movement:marburg,
   reading:passage(27,27,2,'There is a short account of a woman with leprosy. Stop at what the poor wished for.'),
   pause:'Why did she want to keep her shoes on? The woman is being cared for very intimately. See how far a reader, even one moved by the care she receives, is from knowing what she wants.'},
  {title:'Against her will',movement:marburg,
   reading:passage(28,28,1,'Two short paragraphs about baptism and confession, including violence.'),
   pause:'An elderly woman has been hurt. We are given a judgement about her slowness. What would you need to know even to begin such a judgement? Why can no amount of force bring about repentance?',
   skip:['elizabeth-hearings-15','Pass over the assault and go to the spinning']},
  {title:'A penny returned',movement:marburg,
   reading:passage(29,30,4,'Begin with her brother-in-law’s house and read to the return of a little wool.'),
   pause:'At court Elizabeth was concerned with what it would be just to take. Now who sets a fair price for her time? Imagine the astonishment of the count giving way to a question about her wages.'},
  {title:'Berthold’s second request',movement:gifts,
   reading:passage(31,31,3,'A new statement by Elizabeth the servant begins on the last line of p. 130. Read to the report of other such cases.'),
   pause:'His first words lead two people to prayer. What do his next words ask of the other person praying? Look particularly at the moment when a woman’s hands enter the evidence.',
   skip:['elizabeth-hearings-17','Pass over the young man’s distress and continue at the distribution of alms']},
  {title:'A girl looking for her sister',movement:gifts,
   reading:passage(32,32,3,'From the gathering of the poor to the parish priest’s corroboration.'),
   pause:'How much of Hildegund’s life after that day do we learn? The writers can tell us what she said on oath and what they had in their hands. What would admitting the justice of the bystanders’ complaint have required of Elizabeth?',
   skip:['elizabeth-hearings-18','Pass over the humiliation and go to the evening of the same day']},
  {title:'Fires in the moonlight',movement:gifts,
   reading:passage(33,33,2,'Stay on p. 133 from nightfall to the singing.'),
   pause:'The distribution is over. What do the people still lying by the hedges lack? How does it happen that the person who first thought of giving them something extra receives the very thing she wanted them to have?'},
  {title:'An extra pair of shoes',movement:gifts,
   reading:passage(34,35,5,'From the child’s birth until the mother leaves for a second time.'),
   pause:'One woman asks for prayer out of fear of a man who is elsewhere. Another says there is only one thing she knows how to ask for. In how many ways could that prayer have been answered? We are given the decision of the onlookers. Then something else happens.'},
  {title:'What the river leaves behind',movement:sister,
   reading:passage(36,37,4,'Irmgard on the choice of a director, a key and the story of a beating. End at the grass.'),
   pause:'What word did Conrad give the women when they asked permission? It is possible to hear the image of the river as a woman’s hope that another person’s violence cannot finally undo her. Compare the way the grass looks afterwards with the marks Irmgard could still see.',
   skip:['elizabeth-hearings-21','Leave the beating unread and go to the shared bowl']},
  {title:'Close enough to share a bowl',movement:sister,
   reading:passage(38,39,3,'From the doctor to the tortoise.'),
   pause:'In one sentence Elizabeth needs help in order to know how much she can do without. In the next someone tries to tell her the cost to other people of going without her title. Which piece of advice seems to have had more effect?'},
  {title:'One sentence about a child',movement:sister,
   reading:passage(40,40,1,'A single report of a separation on p. 137.'),
   pause:'What kind of love is feared? Is the danger to a mother’s freedom the only danger to consider? The account gives no word from the person who looked after the child.',
   skip:['elizabeth-hearings-23','Pass over this separation and go to Irmgard on tears']},
  {title:'Where to keep an image',movement:sister,
   reading:passage(41,41,2,'Begin with Irmgard on weeping and stop at Elizabeth’s question.'),
   pause:'Look at the face we are given to admire. Can you imagine Elizabeth using the money for the needs of people whose faces did crumple when they cried? What would it be to keep a picture of one of them where she kept her holy images?'},
  {title:'A voice next to the wall',movement:last,
   reading:passage(42,42,3,'After the remark about keeping the account short read up to the last breath.'),
   pause:'There are two women called Elizabeth in the room. Who heard the little bird? Listen to the change from what the dying woman called her attendants to what she thought God would call his own.'},
  {title:'The press of people',movement:last,
   reading:passage(43,43,1,'One paragraph on what was done to her body before burial.'),
   pause:'Compare the desire of so many people to keep something of her with her own care of the bodies of people who died poor. What does someone owe the dead?',
   skip:['elizabeth-hearings-26','Pass over the taking of relics and go to the vigil']},
  {title:'The abbess goes outside',movement:last,
   reading:passage(44,44,2,'From the grief of the poor to the end of the account at the top of p. 140.'),
   pause:'Follow the abbess out of the church. Now look where the compilers take us in the very last sentence, where we might have expected them to speak of heaven. Do you remember what Elizabeth once did with a length of cloth?'}
]
export default {
  sources:{
    dictaLatin:s('Dicta quatuor ancillarum','Guda, Isentrud, Elizabeth and Irmgard','Anonymous redaction. Albert Huyskens, ed., Quellenstudien zur Geschichte der hl. Elisabeth, Landgräfin von Thüringen, Marburg, N. G. Elwert, 1908, pp. 112–140. Harvard copy, digitised by Google, Internet Archive. In the scan add 24 to the page number.','https://archive.org/download/quellenstudienz00huysgoog/quellenstudienz00huysgoog.pdf','Free','Latin'),
    dictaVersions:s('Libellus de dictis quatuor ancillarum s. Elisabeth confectus','Bavarian Academy of Sciences and Humanities','Geschichtsquellen des deutschen Mittelalters, work 5394, BHL 2493. See the distinction between the short and long versions under Beschreibung.','https://geschichtsquellen.de/werk/5394?s=en','Free','German'),
    dictaReber:s('Elisabeth von Thüringen: Landgräfin und Heilige. Eine Biografie','Ortrud Reber','Regensburg, Pustet, 2006. ISBN 9783791720142. Karlsruhe Institute of Technology library record.','https://katalog.bibliothek.kit.edu/bib/1063909','Borrow','German'),
    dictaLamb:s('Leviticus 12','New American Bible, revised edition','Purification after childbirth. United States Conference of Catholic Bishops.','https://bible.usccb.org/bible/leviticus/12'),
    dictaTemple:s('Luke 2','New American Bible, revised edition','The presentation in the Temple. United States Conference of Catholic Bishops.','https://bible.usccb.org/bible/luke/2'),
    dictaRog:s('Directory on Popular Piety and the Liturgy','Congregation for Divine Worship and the Discipline of the Sacraments','Vatican City, December 2001. See paragraph 245 on processions.','https://www.vatican.va/roman_curia/congregations/ccdds/documents/rc_con_ccdds_doc_20020513_vers-direttorio_en.html'),
    dictaPsalm:s('Mercy blots out sin at the root','Pope Francis','General audience, 30 March 2016. The Miserere, Psalm 51 [50].','https://press.vatican.va/content/francesco/en/audiences/2016/documents/papa-francesco_20160330_udienza-generale.html'),
    dictaMerit:s('Merit','Catholic Church','Catechism of the Catholic Church, paragraphs 2006–2011. Read especially paragraphs 2008 and 2010.','https://www.vatican.va/content/catechism/en/part_three/section_one/chapter_three/article_2/iii_merit.html'),
    dictaFreedom:s('Code of Canon Law · Religious institutes','Catholic Church','Latin Church, Book II, Title II, canon 630 paragraphs 1 and 5. Modern law. For comparison with medieval ideas of obedience.','https://press.vatican.va/archive/cod-iuris-canonici/eng/documents/cic_lib2-cann607-709_en.html'),
    dictaActs:s('The acts of the penitent','Catholic Church','Catechism of the Catholic Church, paragraphs 1450–1460. On contrition and confession.','https://www.vatican.va/content/catechism/en/part_two/section_two/chapter_two/article_4/vii_the_acts_of_the_penitent.html')
  },
  books:{
    'elisabeth-reber':{title:'Elisabeth von Thüringen: Landgräfin und Heilige',by:'Ortrud Reber',genre:'Life',art:'elizabeth',scope:'A full biography in German',
      note:'For a German reader who wants to stay with Elizabeth’s whole life after hearing the witnesses. Keep a list of the people who had a claim on her as landgravine, the wife and then widow of a territorial lord. For whom was she still responsible after she left the castle? The catalogue verifies the book. This question comes from the women’s account.',
      editions:[['dictaReber','Ask for the 2006 biography, subtitled Eine Biografie. This is a German university library record. The four women’s earlier account is available here in English.']]}
  },
  guides:{'elizabeth-hearings':guide},
  extras:{
    'elizabeth-bread':{person:'elizabeth',title:'A word at dinner',reading:passage(5,6,5,'Go from the promise of obedience to the attempt to secure compensation.'),note:'The landgrave finds the opinion of his household hard to bear. Look for what he can still do to help. If the remedy for theft were only to eat less, whose plate would still be empty?'},
    'elizabeth-foot':{person:'elizabeth',title:'Who is pretending to sleep?',reading:guide[2].reading,note:'See what the landgrave does with his hand, then with his foot. Isentrud knows how an evening of prayer looks to the woman given the task of waking her mistress.'},
    'elizabeth-need':{person:'elizabeth',title:'The new harvest',reading:passage(13,14,5,'Go from the general famine to the fear about the woman who fell.'),note:'How did she know that the harvest was coming for some people but would never come for others? The difficulty with the last gift on this page catches her unprepared.'},
    'elizabeth-vision':{person:'elizabeth',title:'Isentrud looks at Elizabeth',reading:passage(18,18,3,'Begin with the wall of the church one day in Lent. Read to the answer about the host.'),note:'Keep the two places apart. Something has happened in church. We are allowed to hear what Elizabeth says of another encounter in her lodging. Does answering one question put her under an obligation to answer the next?'},
    'elizabeth-bones':{person:'elizabeth',title:'Meeting him on the road',reading:guide[9].reading,note:'If grief were reckoned in what it would be worth to have him back, what value would you set on the love of this woman? In her next breath she seems willing to pay almost nothing.'},
    'elizabeth-linen':{person:'elizabeth',title:'For us or for you?',reading:guide[11].reading,note:'Try saying the last two sentences aloud. Is the servant joining in? If Christ has received each of those small acts of care in his own person, does that settle what they have cost the women here?'},
    'elizabeth-shoes':{person:'elizabeth',title:'The woman keeps her shoes',reading:guide[12].reading,note:'One of the people in this story is said to take great delight in the other. How much do we know of the other side of this friendship? Listen for what [Conrad leaves unsaid](#/read/summa-bed).'},
    'elizabeth-moon':{person:'elizabeth',title:'People left by the hedges',reading:guide[17].reading,note:'The stronger people have all gone. What is it that Elizabeth finds words for only after she has given the others bread and money?'},
    'elizabeth-merit':{person:'elizabeth',title:'What about us?',reading:passage(38,38,2,'The conversation follows the image of grass in a river and ends with Irmgard on Elizabeth’s lap.'),note:'Elizabeth lowers herself by making the servants her equals. In Irmgard’s reckoning, who is going to gain from this, and who is going to lose? Where would you seat the two of them?'},
    'elizabeth-song':{person:'elizabeth',title:'What the servant heard',reading:guide[23].reading,note:'The woman in the bed asks a question. There is already someone close enough to answer. What does the other Elizabeth think she has heard her mistress doing?'}
  }
} satisfies Batch
