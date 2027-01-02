import {s,webText,type Batch} from './batch.ts'
import type {GuidePart,Reading} from './model.ts'

// Same volume, two works. Retain the original shelf mark for the anonymous Life.
const cog='cogitosus', first='two-lives'
const acta='Acta Sanctorum · Februarii I'
const editors='Jean Bolland and Godefroid Henskens, eds.'
const irht='Institut de recherche et d’histoire des textes, CNRS'
const codecs='CODECS · A. G. van Hamel Foundation'
const cam='Cambrai, Le Labo · 865 (768)'
const om='Saint-Omer, Bibliothèque d’Agglomération · 715, vol. 1'
const witness=(book:string,opening:string,place:string,url:string)=>
  s(book+' · '+opening,irht,place+' Photograph of a two-page opening at ARCA. Opens the image directly. Zoom in to read.',url,'Free','Latin','2026-12-27')
const bible=(title:string,key:string)=>s(title,'New American Bible, Revised Edition','United States Conference of Catholic Bishops.','https://bible.usccb.org/bible/'+key,'Free','English','2026-12-27')
const volume=s(acta,editors,'Paris reprint, Victor Palmé. Copy at Internet Archive, large PDF, about 82 MB. Add 48 to the page number printed in the book. Anonymous Life on pp. 119–135, Cogitosus on pp. 135–141.','https://archive.org/download/actasanctorum04unse/actasanctorum04unse.pdf','Free','Latin','2026-12-27')
const fromVolume=(title:string,by:string,bhl:string,pages:string)=>({
  ...volume, title, by,
  edition:'BHL '+bhl+'. In '+acta+', '+editors+', 1658, pp. '+pages+'. Paris reprint, Victor Palmé. At Internet Archive, PDF, about 82 MB. Add 48 to a printed page number.'
})
const sources={
  bgAa:s(acta+' · 1 February',editors,'Antwerp, 1658. Transcription at the Ökumenisches Heiligenlexikon. Very long page. Search for BHL Number: 1457 for Cogitosus and 1455 for the anonymous Life. The numbers are from the Bibliotheca Hagiographica Latina.','https://www.heiligenlexikon.de/ActaSanctorum/1.Februar.html','Free','Latin','2026-12-27'),
  bgAA4Pdf:volume,
  bgCogLife:fromVolume('Vita II · Life of Saint Brigid','Cogitosus','1457','135–141'),
  bgFirstLife:fromVolume('Vita prima · First Life of Saint Brigid','Anonymous','1455','119–135'),
  bgCogD:s('Cogitosus','Aidan Breen','Dictionary of Irish Biography, Royal Irish Academy. On the writer, place and purpose. His references follow another system of numbering.','https://www.dib.ie/index.php/biography/cogitosus-a1809','Free','English','2026-12-27'),
  bgGender:s('The Sexual Shame of the Chaste · “Abortion Miracles” in Early Medieval Saints’ Lives','Zubin Mistry','Gender & History 25.3 (2013), pp. 607–620. DOI 10.1111/1468-0424.12040. Open access at University College London. PDF. Includes discussion of pregnancy loss and sexual violence.','https://discovery.ucl.ac.uk/1422121/1/gend12040.pdf','Free','English','2026-12-27'),
  bgChurch:s('Romanitas and Realpolitik in Cogitosus’ Description of the Church of St Brigit, Kildare','Carol Neuman de Vegvar','In The Cross Goes North, ed. Martin Carver. Boydell, 2002, pp. 153–170. Cambridge Core. The publisher lists the volume editor. Summary and account of earlier editions.','https://www.cambridge.org/core/books/abs/cross-goes-north/romanitas-and-realpolitik-in-cogitos-description-of-the-church-of-st-brigit-kildare/17501BD7A896BD4113C575FF8A0DB782','Preview','English','2026-12-27'),
  bgHoch:s('Untersuchungen zu den ältesten Vitae sanctae Brigidae','Karina Hochegger','Diplomarbeit, University of Vienna, 2009. DOI 10.25365/thesis.4797. English summary. The Latin texts are accompanied by variant readings and a German translation. See especially pp. 54–57 and 192–193.','https://utheses.univie.ac.at/detail/4271','Free','German and Latin','2026-12-27'),
  bgMss:s('Vita sanctae Brigitae · Cogitosus',codecs,'Dates, manuscripts, editions and translations. This record concerns BHL 1457. The two words at the beginning come in a different order in some versions.','https://codecs.vanhamel.nl/Vita_sanctae_Brigitae_(Cogitosus)','Free','English','2026-12-27'),
  bgTrans:s('Cogitosus’ Life of St Brigit · Content and value','Seán Connolly and J.-M. Picard','Journal of the Royal Society of Antiquaries of Ireland 117 (1987), pp. 5–27. Bibliographical record at CODECS. Use these details to request the article.','https://codecs.vanhamel.nl/Connolly_and_Picard_1987a','Borrow','English','2026-12-27'),
  bgFirst:s('BHL 1455 · Vita adscripta S. Ultano',irht,'Légendiers latins. Manuscript witnesses including the copy at Saint-Omer. The catalogue title records a traditional attribution.','https://legendiers-latins.irht.cnrs.fr/4734','Free','French','2026-12-27'),
  bgCamb:s(cam,irht,'ARCA catalogue. Latin, tenth to eleventh century. Photographs in black and white. The Life ends on f. 122v.','https://arca.irht.cnrs.fr/ark:/63955/md90dv14027t','Free','French','2026-12-27'),
  bgF125:witness(cam,'ff. 115v–116r','Beginning of the Life by Cogitosus.','https://iiif.irht.cnrs.fr/iiif/ark:/63955/v8tcydgu7cbb/full/2400,/0/default.jpg'),
  bgF126:witness(cam,'ff. 116v–117r','See f. 117r on the right for the sheep, the beer and the account of a pregnancy.','https://iiif.irht.cnrs.fr/iiif/ark:/63955/vt5a0lgkn220/full/2400,/0/default.jpg'),
  bgF127:witness(cam,'ff. 117v–118r','First word at the upper left, restituit.','https://iiif.irht.cnrs.fr/iiif/ark:/63955/v7nx0k3xaf63/full/2400,/0/default.jpg'),
  bgF131:witness(cam,'ff. 121v–122r','Right page for the interior of the church and the fitting of the door.','https://iiif.irht.cnrs.fr/iiif/ark:/63955/v68avtmw837n/full/2400,/0/default.jpg'),
  bgF132:witness(cam,'ff. 122v–123r','Last plea of Cogitosus on the left, followed by a different Life on the right.','https://iiif.irht.cnrs.fr/iiif/ark:/63955/v6znwtpmvfby/full/2400,/0/default.jpg'),
  bgOmer:s(om,irht,'ARCA catalogue. Latin collection of Lives of the saints, twelfth century. The anonymous Life of Brigid occupies ff. 108r–119v.','https://arca.irht.cnrs.fr/ark:/63955/md22h702sr5c','Free','French','2026-12-27'),
  bgO116:witness(om,'ff. 108v–109r','Left page for the birth, top right for the visit to her mother.','https://iiif.irht.cnrs.fr/iiif/ark:/63955/viu57lvpicbq/full/2800,/0/default.jpg'),
  bgO126:witness(om,'ff. 118v–119r','The refuge of the girl on the left and the fox on the right.','https://iiif.irht.cnrs.fr/iiif/ark:/63955/vlfbsehxa6io/full/2800,/0/default.jpg'),
  bgO127:witness(om,'ff. 119v–120r','The anniversary. Follow the first column on the left.','https://iiif.irht.cnrs.fr/iiif/ark:/63955/vttb5d92g9za/full/2800,/0/default.jpg'),
  bgKings:bible('2 Kings 4','2kings/4'),
  bgObey:bible('Acts 5','acts/5'),
  bgCana:bible('John 2','john/2'),
  bgLight:bible('John 8','john/8'),
  bgSeed:bible('Mark 9','mark/9'),
  bgChild:bible('Mark 10','mark/10'),
  bgJob:bible('Job 31','job/31')
}

const pages=['135','135','135','135','135–136','136','136','136','136','136','136','136','136','137','137','137','137','137','137','137','137','137–138','138','138','138','138','138–139','139','139','139','139','139','140','140','140','140','141','141','141','141']
const selected=[1,2,3,4,5,13,14,15,16,100,104,106,113,114]
const firstPages=['119','119','119','120','120','120–121','121','121','121','133','133','134','134','134–135']
function section(work:string,from:number,to:number,minutes:number,cue:string,lead?:string):Reading{
  const a=work===cog?from-1:selected.indexOf(from),b=work===cog?to-1:selected.indexOf(to)
  const loc=work===cog?pages:firstPages
  const x=loc[a].slice(0,3),y=loc[b].slice(-3)
  const span=(from===to?'Section '+from:'Sections '+from+'–'+to)+' · '+(x===y?'p. '+x:'pp. '+x+'–'+y)
  return {source:work===cog?'bgCogLife':'bgFirstLife',work,local:[work===cog?cog:'vita-prima',a,b],minutes,span,anchor:'page='+(Number(x)+48),cue,lead}
}
const one='I · An order from the brothers'
const two='II · What the Lord gives away'
const three='III · The animals'
const four='IV · Promises and claims'
const five='V · The way to the monastery'
const six='VI · The house of prayer'
const read=(a:number,b:number,minutes:number,cue:string,lead:string)=>section(cog,a,b,minutes,cue,lead)
const order:GuidePart[]=[
  {movement:one,title:'A bishop called out of solitude',
    reading:read(1,2,6,'Begin at Me cogitis. Stop at the promise to tell the deeds out of order. This edition numbers the prologue as two sections.',
      'We shall not hear the writer’s name until his last appeal. We shall hear almost at once what he believes his church has the right to be called. Listen for the words he gives to Brigid’s work of government. The Irish are the Scotti of his Latin.'),
    pause:'He calls his learning inadequate. How much ground does he ask for, when the subject changes from himself to his church?'},
  {movement:one,title:'The other women finish their work',
    reading:read(3,4,4,'Begin with the parents. Read to the wonder of those present when the butter is weighed.',
      'Keep a hand in the [Irish sermon](#/read/brigid) if you know it. In this story the mother sends the girl out. No one has come looking for her. Who is afraid of whom?'),
    pause:'The requirement was the same for every woman. Can you see why that matters to a storyteller who is going to claim an exception?'},
  {movement:one,title:'A green piece of timber',
    reading:read(5,5,2,'Begin at the bottom of p. 135. Stop at the report about the wood up to the writer’s own day.',
      'This is the whole account of how she came to take the veil. There is no word here from either of the parents about her decision. Which of the actions in these two paragraphs might someone still imitate by going to the altar?'),
    pause:'When does Cogitosus begin to write in the present tense?'},
  {movement:one,title:'A day set for reaping',
    reading:read(6,9,5,'Read from the cauldron to the garment left hanging up to dry.',
      'Follow the weather as well as the animals. The farmer who can get in a whole harvest on a day of rain can also come home wet from looking after the sheep. Both conditions prompt a story of divine help.'),
    pause:'Compared with the account of the butter, how much effort has she made to obtain the help of God by the end of this reading?'},
  {movement:two,title:'Numbers that will not add up',
    reading:read(10,11,3,'Read from the shepherd’s field to the promise of another wonder after Cana. A wether is a male sheep.',
      'Count the visits and count the animals. See if you can account for the number that end up in the fold. Then go on to the guests who want something in particular to drink.'),
    pause:'Why might a reader especially need to be reminded who acts in the story of the beer? The next sitting deals with the disappearance of a pregnancy. You can go on to the gift of salt in the seventh sitting.'},
  {movement:two,title:'A pregnancy disappears',
    reading:read(12,12,2,'This short account concerns a vow, a pregnancy and its disappearance. It stands on its own here. The next sitting begins with the salt.',
      'Please pass on to the next sitting if this would be painful. Cogitosus does not say that the woman asked for this. He tells what he believes was done by a blessing. He offers no account of her feelings. This story cannot tell us what a woman today should do, or what any loss means before God.'),
    skip:['cogitosus-7','Pass over this account and begin at the salt.'],
    pause:'Read the last words about the woman slowly. To what is she restored? Whose voice might you have expected to hear at the end?'},
  {movement:two,title:'The answer of a child',
    reading:read(13,15,5,'Begin with the request for salt. Stop when the daughter begins to speak.',
      'There is a short passage here of quite exceptional importance for reading this book. Cogitosus puts two sayings of Jesus beside one another. Look for the change of pronoun. Keep the salt in mind until the two visitors arrive.'),
    pause:'The girl is twelve. Does her reply tell you what she wants? What can a storyteller want to know about a child and still forget to ask?'},
  {movement:two,title:'Who can be trusted?',
    reading:read(16,18,4,'From a dog’s month of keeping watch through the cow’s long walk behind the chariot.',
      'If you remember the dog and the cauldron, you may be as doubtful about this next story as the author expects. He seems surer still of his judgement of the character of the man who asks for a cow.'),
    pause:'Which of the man’s needs does Brigid think of without being asked?'},
  {movement:two,title:'Between two assemblies',
    reading:read(19,20,3,'Begin at the theft of cattle. Stop after the address to the people. The river carries away the thieves.',
      'One group of people loses control of the animals. Then it happens again, this time to a woman on her way to teach. Pay attention to what can be seen by others as she arrives.'),
    pause:'If you had only this description to go on, could you tell whether contemplation was a kind of work that required a particular place?'},
  {movement:three,title:'The wrong herdsmen',
    reading:read(21,22,3,'Begin with the wild boar, ending with the second day of the journey to collect a gift.',
      'A man is trying to make a donation. He has thought ahead about how many people might be needed to bring it in. The boar in the first story has already been shown to be less dangerous than it looks.'),
    pause:'At what point in the work can the men take over?'},
  {movement:three,title:'A very sober passenger',
    reading:read(23,23,5,'Read the story of the fox entire. There is a death sentence and a threat of enslavement.',
      'The king threatens a man with death and his family with slavery. Two quite different kinds of knowledge will be required of this animal, the quickness to learn a trick and the wit to know when to keep very still. Which of the two is of most use to the fox?'),
    pause:'How much of the force of this story would be lost if it ended the moment the king let the man go?'},
  {movement:three,title:'What a promise can cost',
    reading:read(24,25,5,'Begin with the ducks. The second incident includes a violent attack on the likeness of a man. Stop at the conversion of the nine.',
      'There is a violent attack in the second story. A flock will come at a call and a group of men will not. The men even seem to understand what she is asking. They have made a promise that they believe has the first claim on them.'),
    skip:['cogitosus-13','Leave the attack aside and meet a man with a great appetite.'],
    pause:'Whose lives does she hope to save? Try to answer from the words in which he describes her prayer.'},
  {movement:four,title:'The work of twelve',
    reading:read(26,27,4,'Read from Lugid’s request to the news that the tree has been moved.',
      'Lugid wants something very precise for himself. The workmen at the tree seem to have given up asking for anything at all. A story of superhuman labour says little about what anyone can safely eat or lift.'),
    pause:'In one story a man still does his work and in the other a whole company is relieved of it. Where did you expect to see God at work?'},
  {movement:four,title:'A woman seeks asylum',
    reading:read(28,28,4,'A man plans to enslave a woman for sex. Read as far as her deliverance and Brigid’s return home, or leave this episode aside.',
      'A man plans to enslave a woman for sex. The writer compares Brigid to a place. Read for the kind of security that a place of refuge ought to offer a woman whose word may weigh very little in public against a man of good family.'),
    skip:['cogitosus-15','Begin again with the visit to a weaver.'],
    pause:'Once the jewellery is found, what still has to happen in front of witnesses?'},
  {movement:four,title:'Two households changed',
    reading:read(29,30,4,'From Brigid’s arrival on the plain of Breg to the three men going home with the silver.',
      'Someone goes to considerable trouble for a guest and loses much of what she needs to make a living. A little later someone else will take the fate of a valuable household possession into her own hands.'),
    pause:'Which objects have to be given back whole? Why would an intact silver dish be a poor gift?'},
  {movement:four,title:'What Christ wears',
    reading:read(31,32,3,'Read the two accounts of a gift needed there and then, vestments and honey.',
      'The comparison with Job is close to the [reading proposed for Brigid’s feast](#/read/brigid-job) in Ireland. Pick out who gives to whom here. It can be hard to tell at first because the same person occurs twice.'),
    pause:'Does identifying Christ with the poor man tell us where the second set of vestments came from?'},
  {movement:five,title:'The stretch of bad road',
    reading:read(33,33,4,'Begin with the king’s order. Stop at the empty river bed.',
      'When the last workers walked away from a job the angels came to do it. This time somebody has already thought of a way to get out of doing the work. Listen for who actually belongs to Brigid’s family.'),
    pause:'The river is said to leave its course. Where, precisely, must the water go for justice to be done?'},
  {movement:five,title:'Off the mountain',
    reading:read(34,34,5,'Read from the change in what the writer can claim to the fitting of the stone at the mill.',
      'We have passed the death of Brigid without a death scene. Cogitosus begins to speak of seeing. He also points out just how little thought has gone into choosing a place to cut a millstone. The danger is part of the wonder. Leave the expedient of the superior firmly in this story.'),
    pause:'What do you suppose it means to say that a stone sent down a mountainside on its own travelled in company?'},
  {movement:five,title:'Who may come in?',
    reading:read(35,36,3,'Read both further adventures of the millstone, ending with its place in the gateway.',
      'The story about the grain is hard to hear from a man who so lately praised the desire for everyone to be saved. Notice who discovers the identity of its owner and who interprets the stoppage.'),
    pause:'Outside a church, which of all these stories about the stone might a person coming in with an illness want to hear?'},
  {movement:six,title:'Two ways to the altar',
    reading:read(37,37,4,'Start at the two tombs and stop at the prayer of the whole people. The repair itself comes next.',
      'If you have a pencil you could try to draw just the two walls inside the building. Put yourself first with the people coming in from outside, then beside the abbess and the widows. The Latin alongside the English corrects one word with the help of an old copy in Cambrai.'),
    pause:'How does the word “one” come to sound by the end of this very exact account of divisions?'},
  {movement:six,title:'An old door',
    reading:read(38,38,3,'Begin when the door is hung, ending with what any visitor can see.',
      'A repair is needed. It is easy to understand why the workmen think of making a new door. The opening lines should help you see why even a well-made replacement might be a terrible loss.'),
    pause:'What does the master ask of Brigid, and what is the first thing he tries in the morning?'},
  {movement:six,title:'A city without walls',
    reading:read(39,40,4,'Read to the last sentence of section 40. On the printed page stop before the Life in verse.',
      'Recall the description of Brigid herself when the woman in fear of enslavement came to her. The author has given himself time to show us two walls and an entrance on either side of a church. Now what has become of the walls?'),
    pause:'Some of the visitors only came to see the crowd. What does Cogitosus think can be asked even of someone who has done nothing more than read?'}
]

const at=(from:number,to:number,min:number,cue:string,lead?:string)=>section(first,from,to,min,cue,lead)
const person='brigid'
export default {
  sources, guides:{[cog]:order},
  books:{
    [cog]:{title:'Life of Saint Brigid · Vita sanctae Brigidae',by:'Cogitosus',genre:'Life',scope:'Whole Latin Life · BHL 1457 · 40 numbered sections in this edition',art:'brigid',
      note:'Read it all if you can. A man writing in the seventh century brings you in through the fields and the mill to a church with two great entrances. Listen especially for him telling you how he knows. The first account of Brigid in this book occupies a good deal less space than the story of a fox. For an afternoon with a physical book I would take Freeman’s two Lives and begin here.',
      borrow:'In another edition find the prologue, the meeting with the king over the fox and the fitting of a door near the end. Numbers can differ even when the stories come in the same order. The reading here is a new working translation with the Latin beside it. It includes the brief account of a pregnancy which disappears, absent from some printings. There is a way past it.',
      editions:[
        ['briH','Freeman’s Latin and English in Two Lives of Saint Brigid. Choose this for comparison with the anonymous Life. Publisher’s description.'],
        ['bgCogLife','The Latin behind this reading. Begin halfway down the first column on p. 135 at Vita II, after the notes.','page=183'],
        ['bgAa','For a searchable text. Begin with BHL 1457. Check doubtful words against the page images.',webText('BHL Number: 1457')],
        ['bgTrans','For the translation by Connolly and Picard, pp. 11–27, and a short introduction by Connolly. Catalogue entry.'],
        ['bgMss','For the manuscripts and for help identifying a translation from an older collection.'],
        ['bgCamb','A copy in Cambrai. Turn to f. 115v. Look for a new heading in capitals after the Life of a bishop.'],
        ['bgCogD','Start here for how much we can know about Cogitosus and the position of his church. Breen also describes the walls.']
      ]},
    [first]:{title:'Vita prima sanctae Brigidae · First Life of Saint Brigid',by:'Anonymous',genre:'Life',scope:'Latin Life · BHL 1455 · 14 of the 114 sections in nine readings',art:'brigid',
      note:'This is the place to read the story of Brigid and her mother at length, from the moment her mother is bought. Listen for speech. A king asks a question about a sword. A bishop objects to losing his vestments. We even hear what Brigid is supposed to have said to a pupil who wanted to die with her. First is a name for the book. Whether it was written before the work of Cogitosus is another question.',
      borrow:'Read the visit to the dairy first, then try the opening and the ending. To follow her on her journeys, borrow the complete text in Freeman’s volume. Compare the number of new places and names with the concern of Cogitosus for one church. The selections here follow the older Latin printing and include a few difficult passages with notice in advance.',
      editions:[
        ['briH','Freeman’s edition and English translation in Two Lives of Saint Brigid. The same volume as for Cogitosus.'],
        ['bgFirstLife','Bolland and Henskens. Begin on the right of p. 119 at Vita I. The notes sometimes give a strikingly different reading.','page=167'],
        ['bgAa','Searchable Latin. Begin at BHL 1455. The small letters in the text link to the editors’ notes.',webText('BHL Number: 1455')],
        ['bgFirst','Find older copies in the French catalogue. It records the attribution to Ultan. The editors of this Latin text leave the author unnamed.'],
        ['bgOmer','For a copy in colour. The sermon in Irish and this Life in Latin tell different stories even on the morning of the birth. Go to f. 108v.'],
        ['bgHoch','A study of both Lives with facing German and a record of different readings. Hochegger argues for a later date for this Life. Her divisions differ from those used here.']
      ]}
  },
  extras:{
    'brigid-veil':{person,title:'Wood still green',note:'Take a moment over the things the bishop puts on her head. The change the writer says you can still see for yourself has happened to something she touched with her hand.',
      reading:section(cog,5,5,2,'Read section 5 only. Begin at the foot of p. 135 and stop with the continuing report of healings.')},
    'brigid-weight':{person,title:'What the scales will show',note:'Brigid has to make a return in butter on the same terms as the other workers. Try this before you turn to the account in which [she has gone to work for her mother](#/read/brigid).',
      reading:section(cog,3,4,4,'Begin with the account of her family. Stop when the workers have handed in the butter.')},
    'brigid-fox':{person,title:'One of the Lord’s own foxes',note:'Try to identify the moment when the king’s condition is fulfilled and then keep going. Compare the much shorter [account of the shepherd](#/read/brigit-17).',
      reading:section(cog,23,23,5,'Read section 23 to the end, before the ducks.','The king threatens death and enslavement. Notice the difference between what he wants from an animal and what he expects from a man.')},
    'brigid-alms':{person,title:'What the bishop wore',note:'Who is wearing the bishop’s vestments when Brigid receives the second set? See how much the story owes to the words of Jesus about clothing someone.',
      reading:section(cog,31,31,2,'Begin at Job. Stop at the reference to the Head and his members, before the request for honey.')},
    'brigid-interior':{person,title:'Entering on the left',note:'In two paragraphs Cogitosus takes us from the tombs on either side of the altar to a question that could be put to a joiner. Take the way in that the abbess takes.',
      reading:section(cog,37,38,6,'Begin with the two who lie buried together. Stop when the reader is invited to look at the door.')},
    'brigid-guest':{person,title:'Whose feet has she washed?',note:'Compare the larger portion with the elaborate account of the [thirteen shares](#/read/brigid). Then watch for the two people to whom she gives something else before they start looking for the butter.',
      reading:at(13,13,3,'Begin at the visit to her mother and stop when they leave together. A druid in this translation is the magus of the Latin.')},
    'brigid-mother':{person,title:'The other passenger',note:'The author begins the Life with a sale and a sexual relationship between a master and his slave. Listen for the first person to ask the woman herself a question. What becomes of the bishop’s advice?',
      reading:at(1,3,5,'Begin at Dubtach’s purchase of Broetsech. Stop before the invitation to the king and queen.',
        'This account begins with the purchase of a woman and sex with her owner. The man’s feelings are recorded. Nothing here tells us that Broetsech could have said no. The narrative takes the trade in people for granted, even when it speaks of being moved by God.')},
    'brigid-threshold':{person,title:'Warm milk',note:'In the [sermon on her feast](#/read/brigit-3) there is a great deal of trouble over the time of day. Here a queen has her son and another woman gets home from work.',
      reading:at(4,5,3,'Read from the invitation to supper through the attempt to put out the fire in the cloth.')},
    'brigid-sword':{person,title:'What her hands can find',note:'Before she comes into the king’s presence the king has heard an account of her hands. Does the defence she offers for herself give him any reason to think her father is mistaken?',
      reading:at(14,14,2,'Read from the decision to sell a daughter to the return home with a second sword. There is a threat to her life.')},
    'brigid-sight':{person,title:'The eye of the soul',note:'Two different accounts of violence around a marriage survive. The [sermon](#/read/brigit-7) also describes an injury. You may prefer the [short account by Cogitosus](#/read/brigid-veil), which has no injury at all.',
      reading:at(15,16,3,'Warning for a graphic injury to an eye. Begin with the unwelcome suitor and stop with the invitation to make a home.',
        'This story describes an injury to an eye in graphic terms. The author imagines it as the only way to be heard by a family pressing a marriage. A woman’s refusal is enough in itself. No one has to suffer to establish the right to say no. You can leave this passage out entirely.')},
    'brigid-thanks':{person,title:'Four wonders in quick succession',note:'This includes a story about the disappearance of a pregnancy. There is [another telling](#/read/cogitosus-6) in Cogitosus. At the end of this one there are a few more words about the woman.',
      reading:at(100,100,3,'From a man pretending to be poor to a gift of salt.',
        'The third account describes a pregnancy ending by a blessing. It may be painful reading. We have no independent testimony from the woman and no reason to assume we know her mind. You may prefer to [go on to the supper](#/read/brigid-cloth).')},
    'brigid-cloth':{person,title:'The sister’s loom and the bishop’s vestments',note:'Two losses in one short paragraph. Which of these people loses the means of carrying on and which gets to object?',
      reading:at(104,104,2,'Begin with the religious woman and read through the restoration of the vestments for Mass.')},
    'brigid-refuge':{person,title:'The pursuit on horseback',note:'An account of threatened sexual abuse within a family. There is a serious difference between copies of the Life. Both agree that the girl can seek protection and that her father must stop.',
      reading:at(106,106,2,'Three rescues. Begin with a man sentenced to death and stop when the girl has escaped a forced marriage.',
        'The print and the copy at Saint-Omer suggest a father means to take his daughter for himself. Another version speaks of a marriage to which he tried to compel her. Her safety does not depend on his change of heart. She has already found refuge with Brigid. Feel free to [pass to the end of the Life](#/read/brigid-together).')},
    'brigid-together':{person,title:'A year in between',note:'A pupil who wants to die with her teacher hears an unexpected promise. Listen for the two occurrences of the word together. The story tells us how they will be remembered in church.',
      reading:at(113,114,2,'Read the two closing sections, from the approach of death through Amen on the next page.')}
  }
} satisfies Batch
