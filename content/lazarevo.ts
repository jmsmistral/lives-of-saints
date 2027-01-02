import {s,oca,webText,type Batch} from './batch.ts'
import type {Access,Reading} from './model.ts'

// One page per PDF at the Fundamental Electronic Library. Keep the page
// references with the variants, separate from the edition translated here.
const ref=(title:string,by:string,where:string,url:string,language='Russian',access:Access='Free')=>
  s(title,by,where,url,access,language,'2026-12-28')
const krit=(ns:number[],prefix:string,title:string,by:string,info:string,volume:string)=>Object.fromEntries(
  ns.map(n=>[prefix+n,ref(title+' · p. '+n,by,'Труды Отдела древнерусской литературы '+info+'. One page at FEB.',
    'https://feb-web.ru/feb/todrl/'+volume+'/'+n+'.pdf')]))
const passage=(first:number,last:number,minutes:number,pages:string,cue:string,lead?:string):Reading=>({
  source:'jlEdition',minutes,span:(first===last?'Section '+first:'Sections '+first+'–'+last)+' · '+(pages.includes('–')?'pp. ':'p. ')+pages,
  anchor:'page='+(12+Number(pages.split('–')[0])),cue,lead,local:['lazarevo',first-1,last-1]
})

export default {
  sources:{
    jlEdition:ref('Повесть об Ульянии Муромской','Attributed to Druzhina (Kallistrat) Osoryin','N. Kostomarov, ed., Памятники старинной русской литературы, I, St Petersburg, 1860, pp. 63–67. The whole short narrative, in two columns. Digitised volume, PDF pp. 75–79. Section numbers supplied here.','https://upload.wikimedia.org/wikipedia/commons/8/87/%D0%9F%D0%B0%D0%BC%D1%8F%D1%82%D0%BD%D0%B8%D0%BA%D0%B8_%D1%81%D1%82%D0%B0%D1%80%D0%B8%D0%BD%D0%BD%D0%BE%D0%B9_%D1%80%D1%83%D1%81%D1%81%D0%BA%D0%BE%D0%B9_%D0%BB%D0%B8%D1%82%D0%B5%D1%80%D0%B0%D1%82%D1%83%D1%80%D1%8B_%D0%92%D1%8B%D0%BF%D1%83%D1%81%D0%BA_1_%D0%A1%D0%BA%D0%B0%D0%B7%D0%B0%D0%BD%D0%B8%D1%8F%2C_%D0%BB%D0%B5%D0%B3%D0%B5%D0%BD%D0%B4%D1%8B%2C_%D0%BF%D0%BE%D0%B2%D0%B5%D1%81%D1%82%D0%B8%2C_%D1%81%D0%BA%D0%B0%D0%B7%D0%BA%D0%B8_%D0%B8_%D0%BF%D1%80%D0%B8%D1%82%D1%87%D0%B8_%D0%9A%D0%BE%D1%81%D1%82%D0%BE.pdf'),
    jlCommons:ref('Памятники старинной русской литературы · I','Wikimedia Commons','File record and public domain notice for the 1860 volume.','https://commons.wikimedia.org/wiki/File:%D0%9F%D0%B0%D0%BC%D1%8F%D1%82%D0%BD%D0%B8%D0%BA%D0%B8_%D1%81%D1%82%D0%B0%D1%80%D0%B8%D0%BD%D0%BD%D0%BE%D0%B9_%D1%80%D1%83%D1%81%D1%81%D0%BA%D0%BE%D0%B9_%D0%BB%D0%B8%D1%82%D0%B5%D1%80%D0%B0%D1%82%D1%83%D1%80%D1%8B_%D0%92%D1%8B%D0%BF%D1%83%D1%81%D0%BA_1_%D0%A1%D0%BA%D0%B0%D0%B7%D0%B0%D0%BD%D0%B8%D1%8F%2C_%D0%BB%D0%B5%D0%B3%D0%B5%D0%BD%D0%B4%D1%8B%2C_%D0%BF%D0%BE%D0%B2%D0%B5%D1%81%D1%82%D0%B8%2C_%D1%81%D0%BA%D0%B0%D0%B7%D0%BA%D0%B8_%D0%B8_%D0%BF%D1%80%D0%B8%D1%82%D1%87%D0%B8_%D0%9A%D0%BE%D1%81%D1%82%D0%BE.pdf','English'),
    jlCat:ref('Житие Юлиании Лазаревской. Повесть об Ульянии Осорьиной','T. R. Rudi, study and texts','R. P. Dmitrieva, responsible editor. St Petersburg, Nauka, 1996. 237 pp. ISBN 5020282758. CiNii Books, BA30212067. Library record and holdings in Japan.','https://ci.nii.ac.jp/ncid/BA30212067','Russian','Borrow'),
    jlUrfu:ref('Житие Юлиании Лазаревской · первая треть XVII в.','Ural Federal University','Life of the author, transmission, opening passage through the couple’s prayer. Text from T. R. Rudi, 1996.','https://commonwealth.urgi.urfu.ru/dataset/concepts/smirenie/zhitie-yulianii-lazarevskoi','Russian','Preview'),
    jlEnc:ref('Иулиания Иустиновна Осорьина','A. V. Kuzmin and O. A. Sukhova','Православная энциклопедия. Sources, biography, veneration and iconography. See the account of the famine near the end of Биография.','https://pravenc.ru/text/1237859.html'),
    jlAuthor:ref('Осорьин Дружина (Каллистрат) Георгиевич','A. V. Kuzmin','Православная энциклопедия 53, pp. 448–449. Petitions in the 1640s. The heading of an expanded Life names the son.','https://pravenc.ru/text/%D0%9E%D1%81%D0%BE%D1%80%D1%8C%D0%B8%D0%BD%D1%8B%D0%BC.html'),
    jlUvar:ref('Три поколения Осорьиных в опубликованных документах конца XVI – первой половины XVII века','O. A. Titova','Уваровские чтения XI, Murom Historical and Art Museum, 2019, pp. 224–227. Documents concerning three generations of the family. See the grant and the sons on p. 226.','https://museum-murom.ru/assets/files/uvarov_xi.pdf'),
    jlShort:ref('Краткая редакция «Повести об Ульянии Осорьиной» и «Обретение мощей преподобной Ульянии» · p. 287','T. R. Rudi','Труды Отдела древнерусской литературы XLV (1992), pp. 286–304. One page at FEB. Six witnesses to the short narrative.','https://feb-web.ru/feb/todrl/t45/287.pdf'),
    ...krit([272,273,276,277,278,279,280,281,282,283,284],'jlSkr','Повесть об Улиянии Осорьиной (Комментарии и тексты)','M. O. Skripil','VI (1948), pp. 256–323','t06'),
    ...krit([135,136,137,138,139,140,141,143],'jlMotif','О композиции и топике «Жития Юлиании Лазаревской»','T. R. Rudi','L (1997), pp. 133–143','t50'),
    jlEbs:ref('Juliana Lazarevskaya · A Lay Saint at the Dawn of Modern Times','Elisabeth Behr-Sigel','Tr. Sarah Hinlicky Wilson, in A Communion in Faith and Love, ed. Wilson and Aikaterini Pekridou, WCC Publications, 2017, chapter 11, pp. 158–162. Publisher’s PDF, pp. 172–176.','https://www.oikoumene.org/sites/default/files/File/Elisabeth-Behr-Sigel-Communion-of-Faith-Love.pdf','English'),
    jlFrench:ref('Sainte Juliana Lazarevskaia','Élisabeth Behr-Sigel','Pages orthodoxes La Transfiguration. From Prière et sainteté dans l’Église russe, Bellefontaine, 1982. Compare the paragraph beginning with the final illness.','https://www.pagesorthodoxes.net/sainte-juliana-lazarevskaia','French'),
    jlUcl:ref('Secularizing Tendencies in Medieval Russian Hagiography of the Sixteenth and Seventeenth Centuries','Rosalind Y. McKenzie','PhD thesis, School of Slavonic and East European Studies, University of London, 1998. UCL Discovery. Chapter 3 begins on p. 137. The PDF follows the printed pagination.','https://discovery.ucl.ac.uk/id/eprint/1366897/1/369085.pdf','English'),
    jlFeast:ref('Righteous Juliana of Lazarevo, Murom · Troparion',oca,'2 January, tone 4. The hymn which asks for her prayers.','https://www.oca.org/saints/troparia/2026/01/02/100010-righteous-juliana-of-lazarevo-murom','English'),
    jlCrown:ref('Marriage','Thomas Hopko','The Orthodox Faith II, Worship, The Sacraments. Orthodox Church in America.','https://www.oca.org/orthodoxy/the-orthodox-faith/worship/the-sacraments/marriage','English'),
    jlNik:ref('Saint Nicholas the Wonderworker, Archbishop of Myra in Lycia',oca,'Lives of the Saints, 6 December.','https://www.oca.org/saints/lives/2026/12/06/103484-saint-nicholas-the-wonderworker-archbishop-of-myra-in-lycia','English'),
    jlSorok:ref('Сорокоуст','A. A. Lukashevich','Православная энциклопедия. The opening and the sections on early Russian practice.','https://pravenc.ru/text/2875599.html')
  },
  books:{
    yuliania:{title:'The Life of Juliana of Lazarevo',by:'Attributed to her son Druzhina (Kallistrat) Osoryin',genre:'Testimony',art:'juliana',scope:'The whole short narrative · 1860 text, pp. 63–67',
      note:'Read this one for the moments when the family speak in their own person. A hand continues to work in sleep. A frightened woman comes back into the room. Something has happened that the children will be told on condition they keep quiet.\n\nThe early Life survives in several forms. This is the short one, from her father’s place at the court of Ivan to a hesitation over testimony at her grave. The five pages translated here do not include the separate collection of miracles. For the conversation between husband and wife about their children, open [the later Life](#/books/juliana-of-lazarevo), sitting 3.',
      editions:[
        ['jlEdition','Read here in English with the Russian alongside. The print calls it the Tale of Juliana of Murom. The short form goes straight to her family. The 28 sections and the notes on different readings are ours.','page=75'],
        ['julSon','For a published English translation in a library, try Zenkovsky’s revised anthology. Look for The Life of Yuliania Lazarevsky, under Kallistrat Druzhina-Osoryin. I have verified the listing only.'],
        ['julContents','The contents put the selection on p. 391. I cannot tell from the listing which Russian text it follows or how much is included.'],
        ['jlCat','For study in Russian, seek Rudi’s 1996 edition. This record gives the Russian title, the ISBN and two university libraries that hold it.'],
        ['jlUrfu','Read the beginning of that edition at Ural Federal University. Watch what becomes of the two sentences about the grandmother.'],
        ['jlCommons','Scan record and rights for the St Petersburg volume used here.']
      ]},
    'juliana-lay':{title:'Juliana Lazarevskaya',by:'Elisabeth Behr-Sigel',genre:'Commentary',scope:'A Lay Saint at the Dawn of Modern Times · one essay, pp. 158–162',
      note:'How far can a house become a monastery? An Orthodox theologian reads the terrible winter and the thwarted vocation together. The last paragraph gives the Jesus Prayer a surprising name.\n\nRead the chronology with care. On p. 160 the English has ten days where the French has ten years. Both put the final illness in December 1605 and name Druzhina as the son who died. In [the short Life](#/read/yuliania-9) she is already buried in January 1604 and the son is George. Druzhina was still petitioning the tsar in the 1640s.',
      editions:[['jlEbs','Wilson’s translation is chapter 11 of the volume. Start at the heading on p. 158, read through the last paragraph and note 5 on p. 162.','page=172'],['jlFrench','Read the French online. Compare “Dix ans plus tard” in the account of the burial.',webText('Dix ans plus tard, quand meurt son fils')]]},
    'juliana-mckenzie':{title:'Secularizing Tendencies in Medieval Russian Hagiography',by:'Rosalind Y. McKenzie',genre:'Commentary',scope:'Doctoral study of the sixteenth and seventeenth centuries · 264 PDF pages',
      note:'What if we have become so used to hearing stories about saints that we miss the effect of an aunt who thinks her niece needs breakfast? Read the two pages on how the narrative works first. Then turn back to p. 145 for the forms of the text and pp. 169–170 for the extra things a reader learns about the children and the marriage. Some of the passages under discussion appear here in Russian.',
      editions:[['jlUcl','UCL’s scan opens at p. 175. For the whole comparison with Feodosiia Morozova turn back to the start of chapter 3 on p. 137. The letter forms are quite clear if you enlarge the scan.','page=175']]}
  },
  extras:{
    'juliana-hands':{person:'juliana',title:'Someone to undo her boots',note:'It is easy to pass over what this says about work. Who would have been expected to help her wash? Whom does she wash herself?',reading:passage(7,7,2,'64','Begin with the widows. Read through her appeal to Nicholas.','Her husband is often away for years. These are some of the ways the family remembers the running of the estate.')},
    'juliana-breakfast':{person:'juliana',title:'A request for breakfast',note:'Try telling the incident from the older woman’s point of view. How would it feel to find out afterwards what had become of the food?',reading:passage(9,9,2,'64','Read from the first famine to the secret destination of the meals.','In a famine, the food in this household holds out. The writer’s praise of going hungry asks to be read with care.')},
    'juliana-we-saw':{person:'juliana',title:'The knots in her sleep',note:'Listen for “we”. What could somebody else have seen of the prayer of Jesus, and what have they had to imagine?',reading:passage(17,18,2,'65–66','From the prayer rope through the request to keep silent.','In the middle of an account of a demon threatening Juliana the teller pauses to speak of her hands. The threat resumes immediately afterwards.')},
    'juliana-loaf':{person:'juliana',title:'The neighbours ask for bread',note:'Listen first to those who go from village to village. What do they know about a loaf that the neighbours have to find out for themselves?',reading:passage(21,23,3,'66','Start with the release of the servants and finish with her cheerfulness.','The family has run out of grain. We are about to hear from two groups of visitors who ask for food for quite different reasons.')},
    'juliana-longing':{person:'juliana',title:'The habit she never wore',note:'Perhaps we have supposed that enough years at home had disposed of the desire to be a nun. Hear her say what she still wanted, then attend to the order of the next things she does.',reading:passage(24,25,3,'66–67','From her illness after Christmas to her burial beside her husband.','Juliana had asked long ago to enter a monastery. Now she has sent for her priest.')},
    'juliana-singing':{person:'juliana',title:'A change of tense',note:'The hymn puts work, fasting, vigil and care for the sick into the past. What particular work does it believe Juliana can do at this moment?',reading:{source:'jlFeast',span:'Troparion · tone 4',minutes:1,cue:'Read the single hymn under the heading Troparion. At the last line go back to the first person called a servant.'}},
    'juliana-two-prayers':{person:'juliana',title:'The nourishment of a householder',note:'Behr-Sigel ends with a bold comparison between two kinds of food. What difference does it make that Juliana also wanted to go to church?',reading:{source:'jlEbs',span:'Chapter 11 · pp. 160–162',anchor:'page=174',minutes:5,cue:'On printed p. 160 pass over the opening chronology and start with the paragraph on the message of the Life. Read through the last paragraph on the Jesus Prayer on p. 162. The PDF opens at leaf 174.'}},
    'juliana-manner':{person:'juliana',title:'Who gets to doubt the miracle?',note:'A modern reader can feel like the only person at the table with reservations. See how much work the neighbours have done for us already. Find the aunt, the bread and the myrrh in [the short Life](#/books/yuliania).',reading:{source:'jlUcl',span:'Chapter 3 · pp. 175–176',minutes:4,anchor:'page=175',cue:'On printed p. 175 start with the paragraph about the real things in the story, “The use of realia”. Stop on p. 176 before the new paragraph on Morozova.'}}
  },
  guides:{
    yuliania:[
      {movement:'Who teaches her?',title:'The girl without a teacher',
        reading:passage(1,4,4,'63','From the court of Ivan through the village without a church.'),
        pause:'The first woman to take Juliana in will have to find someone else to do the same. How much of what a small girl learns from a grandmother could be included in the last sentence about her education?'},
      {movement:'Who teaches her?',title:'The entrusting of a house',
        reading:passage(5,8,5,'63–64','Begin with the wedding. Finish with the door still locked after the visit of Nicholas.'),
        pause:'People test the young bride with questions. Then we hear how she treats people to whom she owes no answer. How far has the power to decide how much they should do been entrusted to her?'},
      {movement:'What can a family give?',title:'The pleasure of sending food',
        reading:passage(9,11,4,'64–65','From the first famine through the remembrance of her husband’s parents year by year.'),
        pause:'The woman who once pressed her to eat now has no difficulty making more food available. What sort of return does the daughter-in-law make for it once the older woman has died?'},
      {movement:'What can a family give?',title:'The bed she made for him',
        reading:passage(12,14,4,'65','Read through the loss of two sons, the change in the marriage and the first account of her winters as a widow.'),
        pause:'Set the bed prepared for another person beside the place where she herself lay down. What would it have been like to be one of the children giving her money to buy warm clothes?',
        skip:['yuliania-5','Pass over the deaths and the severe treatment of her body. Rejoin the widow in the cold winter.']},
      {movement:'What can a family give?',title:'A change of voice',
        reading:passage(15,18,4,'65–66','From the winter when the earth cracked to a confidence entrusted to the family.'),
        pause:'Which parts of this account could the writer have seen? Notice the moment he needs an answer from the woman he has been watching.'},
      {movement:'Hunger',title:'Another two measures of road',
        reading:passage(19,20,3,'66','From the reckoning of nine years to the memory of Cornelius.'),
        pause:'The provisions run out. The distance that kept a girl from church has become impassable again. Why might remembering another person in a house a long way off be of help to her?',
        skip:['yuliania-7','Pass over the description of death by famine. Begin again with no grain left in the house.']},
      {movement:'Hunger',title:'Testing a loaf',
        reading:passage(21,23,3,'66','From the release of the household workers through the two years in poverty.'),
        pause:'Why send for some of the bread if you have plenty? Take seriously what the neighbours discover and what the narrator says they fail to discover. What do we learn about either from the people who made it?'},
      {movement:'What the family saw',title:'One last lesson',
        reading:passage(24,25,3,'66–67','From 26 December to the burial on 10 January.'),
        pause:'The person who still wants to be a nun is teaching the household how to live. Compare the word for what she gives them with the work she once tried to do when they quarrelled.'},
      {movement:'What the family saw',title:'The women wait for the guests to leave',
        reading:passage(26,28,4,'67','From the building of a church over the grave to the sentence in which the writer hesitates.'),
        pause:'Two delays in telling. First the women wait for the guests to go. Then the writer tells us what he dared not put in writing. Does it matter that his mother too had once asked him to keep a secret?'}
    ]
  }
} satisfies Batch
