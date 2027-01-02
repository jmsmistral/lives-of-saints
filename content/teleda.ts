import {s,webText,type Batch} from './batch.ts'
import type {Citation,Special} from './model.ts'

const person='simeon-stylite'
const work='syrian-monks'
const bishop='Theodoret of Cyrrhus'
const title='A History of the Monks of Syria'
const lit='Das Leben des heiligen Symeon Stylites'
const hand='Hans Lietzmann and the church history seminar at Jena'
const imprint='Leipzig, J. C. Hinrichs, 1908. Texte und Untersuchungen 32.4. PIMS copy, University of Toronto, at Internet Archive.'
const scan='syLTPdf'
const dictionary='Gorgias Encyclopedic Dictionary of the Syriac Heritage, electronic edition, Beth Mardutho.'
const scripture=(title:string,path:string)=>s(title,'New American Bible, Revised Edition','United States Conference of Catholic Bishops.','https://bible.usccb.org/bible/'+path,'Free','English','2026-12-27')
export const lietzmann=(name:string,by:string,ref:string,lang:string)=>s(name,by,ref+' In '+lit+', ed. Hans Lietzmann and colleagues. '+imprint+' PDF, 54 MB. In this part add 622 to the printed page.','https://archive.org/download/texteunduntersuc32akad/texteunduntersuc32akad.pdf','Free',lang,'2026-12-27')
const sources={
  [scan]:lietzmann('Historia religiosa XXVI · Συμεώνης',bishop,'Greek text on pp. 1–18, with an alternative ending in the apparatus.','Greek'),
  syLT:s(lit,hand,'With translations from Syriac by Heinrich Hilgenfeld. '+imprint+' This part has its own title and pagination. Find the contents on file page 622.','https://archive.org/details/texteunduntersuc32akad','Free','Greek, German and Latin','2026-12-27'),
  syfr:s('Histoire des moines de Syrie, II',bishop,'Critical text, translation and notes by Pierre Canivet and Alice Leroy-Molinghen. Sources chrétiennes 257. Cerf, 1979. ISBN 9782204013932.','https://www.editionsducerf.fr/librairie/sc-257-histoire-des-moines-de-syrie-ii/','Purchase','French','2026-12-27'),
  syEstTh:s(bishop,'Robert A. Kitchen',dictionary+' See the plan of the History, especially chapters 6 and 26.','https://gedsh.bethmardutho.org/entry/Theodoret-of-Cyrrhus.html','Free','English','2026-12-27'),
  syEst:s('Shemʿun the Stylite','Robert Doran',dictionary+' On the differing Lives and a judgment on the letters. The volume of Lent’s article is 35, as in the journal itself.','https://gedsh.bethmardutho.org/Shemun-the-Stylite','Free','English','2026-12-27'),
  syNETS:s('Iezekiel','J. Noel Hubler, tr.','A New English Translation of the Septuagint. Oxford University Press, 2007. University of Pennsylvania PDF. The introduction identifies the Greek edition used. For p. 950 turn to file page 5.','https://ccat.sas.upenn.edu/nets/edition/38-iezekiel-nets.pdf','Free','English','2026-12-27'),
  syE4:scripture('Ezekiel 4','ezekiel/4'),syE5:scripture('Ezekiel 5','ezekiel/5'),
  syPs126:scripture('Psalm 126','psalms/126'),syL5:scripture('Luke 5','luke/5'),
  syH1:scripture('Hosea 1','hosea/1'),syH3:scripture('Hosea 3','hosea/3'),
  syIs20:scripture('Isaiah 20','isaiah/20')
}

const pages=['1','1–2','2–3','3–4','4','4–5','5–6','6','6','6–7','7–8','8–10','10','10–11','11–12','12–13','13','14','14–15','15','15–16','16','16–17','17','17','17–18']
function section(title:string,i:number,j:number,minutes:number,lead:string,cue:string,note:string):Special{
  const p=Number(pages[i-1].split('–')[0]),q=Number(pages[j-1].split('–').at(-1))
  const span='XXVI.'+(i===j?i:i+'–'+j)+' · '+(p===q?'p. '+p:'pp. '+p+'–'+q)
  return {person,title,note,reading:{source:scan,work,minutes,span,local:['teleda',i-1,j-1],anchor:'page='+(p+622),lead,cue}}
}

export default {
  sources,
  books:{
    [work]:{title,by:bishop,genre:'Testimony',scope:'Thirty portraits · the whole of XXVI here in eleven readings',
      note:'For the sound of a bishop being interrupted. Theodoret sets out to write about Symeon and has to tell us which people pulled his beard. Begin with the fourth reading, Send for a smith, or follow all eleven passages in order. The first three include grave harm to the body. The portrait ends while Symeon is still alive.',
      borrow:'For the whole History choose Price. Compare the two men called Symeon in chapters 6 and 26. In 29 and 30 the bishop takes his reader to visit women.',
      editions:[
        [scan,'Open the Greek for XXVI. The independent working translation here follows its 26 sections. A few have the Greek on the page too.','page=623'],
        ['simePrice','The complete collection in English. For the chain and the first pillar read XXVI.10–12. Later the numbering divides. The last four paragraphs are 25–28 in Price, 23–26 here.'],
        ['syfr','Second volume of the critical edition for the later portraits in Greek and French. Use for study of the text.'],
        ['syLT','Page viewer for the older edition. Search for the title of the last part in the volume.'],
        ['syEstTh','For the structure and limits of the collection read Kitchen’s short account of the author.'],
        ['syEst','Read Doran on how the three Lives might be related. Which tradition does he find closest to this chapter?']
      ]}
  },
  extras:{
    'symeon-snow':section('Time off for snow',1,3,5,
      'Symeon is the man we call Simeon. The writer, a bishop, thinks that in a generation he will be very hard to believe. For the beginning of this story he says he can name his source.',
      'From the first sentence of XXVI to the remark after the dream about digging foundations.',
      'As a boy Symeon asked what he should do. It takes a snowfall, a church service, a conversation, a visit, a prayer and a dream to get this far. What is he still waiting to be told? [The first two years](#/read/symeon-order) follow.'),
    'symeon-order':section('A breach of order',4,6,6,
      'The next pages include self-injury and refusal of care. Do not imitate them. You can leave this passage and the fasting that follows and [join Meletius](#/read/symeon-smith).',
      'Begin as he finds ascetics near home. Read through the second thoughts of those in charge and the end of the search.',
      'In this house one can break the rule by doing too much. What makes the superior look round at the other men before deciding to send Symeon away? Two of them will need a rope before they can remedy the decision. [The next episode](#/read/symeon-bassus) is about another man with responsibility for others.'),
    'symeon-bassus':section('Bassus at the sealed door',7,9,5,
      'An account of life-threatening deprivation. Theodoret regards survival as a marvel of grace. This is dangerous to attempt. For a way past these details, [go on to the visit of Meletius](#/read/symeon-smith).',
      'Read from the move to Telanissus to the end of the twenty-eight years. Notice the short portrait in the middle.',
      'What does Bassus bring near the man first? It takes more than food to acknowledge the body of a Christian here. Compare the will of Bassus for his own community with [the judgment of Meletius](#/read/symeon-smith).'),
    'symeon-smith':section('Send for a smith',10,10,3,
      'An account of confinement and pain. Read for the exchange between Symeon and his visitor. Leave the chain and the tests of endurance to the story.',
      'Read section 10, the move to the summit, the conversation with Meletius and the detail he remembers about the leather.',
      'What has the mind already managed to do before Meletius arrives? It is Symeon who gives the instructions to the smith. [Look down the roads](#/read/symeon-rivers) as people begin to arrive.'),
    'symeon-rivers':section('The roads fill up',11,12,6,
      'The writer’s defence of a strange practice brings in the prophets of Israel. His language about the women in Hosea can wound. The comparison is his to defend.',
      'From the gathering crowds to the last sentence about the designs stamped on gold.',
      'In one account of the pillar a man wants to get away. In another God wants people to come closer. Theodoret needs both explanations. What has a coin to do with either? [Stay with the crowd](#/read/symeon-beard).'),
    'symeon-beard':section('The bishop’s beard',13,14,5,
      'The bishop calls Arab visitors Ishmaelites or Saracens. The account of their beliefs is his, coloured by the Roman prejudices in his use of “barbarians”.',
      'Read the gathering of the companies and both struggles over a blessing. Stop after the explanation of the quarrel.',
      'The story has almost got away from its teller. There is room for laughter here and for fright. Listen to the grounds for peace that he offers, then go back to the first thing he says about these people. [He saw another encounter](#/read/symeon-chief).'),
    'symeon-chief':section('Whom did he carry?',15,17,6,
      'Stories of healing, punishment, famine and disease. A medical condition cannot tell us what someone believes. The vow about food binds no reader.',
      'From the chief who speaks for a traveller to the prediction which most nearly concerned the writer.',
      'The man in Luke takes up his bed. Why should this man be given a heavier load? What claim about the continuing action of Christ does Theodoret hazard on the strength of the comparison? [A queen’s request](#/read/symeon-sheaf) follows.'),
    'symeon-sheaf':section('A sheaf at the gate',18,19,3,
      'A mother is refused access to the saint. Her story can be painful to read in the midst of longing for a child. It makes no promise of pregnancy.',
      'Begin at the decision to keep the account short. Stop at the Atlantic Ocean.',
      'The first woman requests oil. The second gives an account of prayer in which she, Symeon and God all have a part. What must she be able to send through that gate? Next, [another visitor](#/read/symeon-ravenna) is allowed a much closer view.'),
    'symeon-ravenna':section('A visitor from Ravenna',20,22,4,
      'Injury, fasting and a night without sleep. Read about the visitors and leave off counting when they do. Anyone who wishes to can [come back in the afternoon](#/read/symeon-ninth).',
      'From Theodoret’s expression of wonder at his endurance through the description of the all-night festival.',
      'One man wants to know if this is a human being. Look what he has to see and what he has to be told. Now [listen to the people](#/read/symeon-ninth) who already know.'),
    'symeon-ninth':section('After the ninth hour',23,24,3,
      'The ninth hour falls about mid-afternoon. Listen for the way Theodoret places a craftsman and a beggar alongside one another.',
      'Read sections 23–24 through the return to conversation with God. These are sections 25–26 in Price’s translation.',
      'Read the last line about sunset aloud. Does the word conversation sound different now that you have heard what the afternoon was for? The very next sentences will [trouble the ear](#/read/symeon-honey).'),
    'symeon-honey':section('A finger dipped in honey',25,26,3,
      'Theodoret’s approval of aggression towards other communities, especially Jews, has to be faced. See the note here. You can begin at the last paragraph, section 26.',
      'End with the writer’s petition on p. 18, above the notes. In Price the last two sections are sections 27 and 28.',
      'Who needs prayer in this last sentence? What kind of knowledge of the future does that little word “if” allow the writer? [Read his first worry again](#/read/symeon-snow).')
  }
} satisfies Batch

const scanAt=(pages:string):Citation=>[scan,'Lietzmann · p'+(pages.includes('–')?'p. ':'. ')+pages,'page='+(622+parseInt(pages))]
export const teledaNotes:Record<number,[string,string,Citation[]]>={
  1:['Two Gospels at the door','Try the blessings in Matthew and the blessings and woes in Luke. The boy needs a human being standing nearby to tell him what he might do with them. What has that person added to what was read?',
    [['doBeam','Luke 6.21 and 25','50006021'],['philMatthew','Matthew 5.4 and 8','48005004']]],
  2:['The first petition','The one addressed already wills for everyone what the boy asks for himself. Hear the old prayer in the letter to Timothy. Keep it by you when someone else asks for a blessing in section 14.',
    [['vatTimothy','1 Timothy 2.1–4','62002004']]],
  4:['Who ought to leave?','Listen to the superior alternate between reproof and appeal. The historian wants us to value the athlete’s strength. The house has to reckon with the effect of one person’s self-injury on the others. It is right to intervene for someone who is in danger.',
    [scanAt('3–4'),['syEstTh','Kitchen · Theodoret and the severity of the practices he reports']]],
  6:['The holy mysteries','That is, Communion. The sponge comes before it. Notice the word Bassus uses for the sort of death he fears and the word he uses afterwards for the fact that Symeon survived.',
    [scanAt('5–6')]],
  9:['What iron cannot hold','Look for the word γνώμη, here rendered “judgment”. It has the force of a decision. The birdlike motion of the mind comes before the visitor questions what the body needs. Who testifies to what was under the leather? Who interprets what it meant?',
    [scanAt('6–7'),['simePrice','Meletius · XXVI.10']]],
  10:['The workshop door','These are Roman names for peoples and places. Iberians here belong to the Caucasus, as in [the story of Nino](#/read/nino). Notice the slight change of warrant at Rome. The bishop tells us what people say is happening over the shop doors.',
    [scanAt('7–8'),['nn3Pdf','Theodoret on Iberia · Church History I.23','page=78']]],
  11:['The language of the prophets','A sign is supposed to awaken the hearer. The biblical image of a woman used to figure a people’s unfaithfulness needs care. It gives us no knowledge of her own account of the marriage. For the numbers in Ezekiel use the Greek Bible. Theodoret’s hundred and fifty days and quarters of hair make much better sense beside the Septuagint than beside the usual modern English text.',
    [['syIs20','Isaiah 20.2–4','29020002'],['syH1','Hosea 1.2','36001002'],['syH3','Hosea 3.1','36003001'],['syNETS','Iezekiel 4.4–6 and 5.1–2 · p. 950','page=5'],['syE4','Ezekiel 4.4–6','33004004'],['syE5','Ezekiel 5.2','33005002']]],
  13:['How far will a blessing stretch?','In section 13 Theodoret appeals to the very scale of the gathering to make his case. Here he has to admit what the crowd felt like. How near had people to get to the bishop to receive what the man on the lampstand had promised?',
    [scanAt('10–11'),['philMatthew','Matthew 5.15','48005015']]],
  14:['How much does Acts say?','In Luke the man takes his bed home. In Acts we hear what people hoped Peter’s shadow might do. Compare the bishop’s assurance here. Where does he think the power to do greater works comes from?',
    [['syL5','Luke 5.24–25','50005024'],['bgObey','Acts 5.15–16','52005015'],['avStJohn','John 14.12','51014012']]],
  18:['What grows out of tears','The queen in the account has some words of a psalm at her disposal. Read the last two verses aloud. What one thing has to come from above if one is to return with a sheaf?',
    [['syPs126','Psalm 126.5–6','23126005'],scanAt('14–15')]],
  20:['What a witness knows','Only after the stranger has climbed the ladder and come back down do we hear how this conversation came to the writer. On the subject of food the traveller’s authority is the man himself.',
    [scanAt('15–16')]],
  23:['The ninth hour','The hour is a way to describe the division of Symeon’s day. The invitation to picture a kingdom and the settlement of disputes both belong to the time given to the visitors. The following sunset marks the return to prayer.',
    [['prHours','The names of the hours',webText('three in the afternoon')],['simePrice','The same moment · XXVI.26'],scanAt('17')]],
  24:['Who would want this care?','Read this as the bishop’s judgment on who threatens his churches. His contempt for Jews must be refused. The people whom he would like to see restrained have no voice in his account.',
    [scanAt('17'),['nnPat','Ecumenical Patriarch Bartholomew on Christian relations with Jews'],['steinCouncil','Nostra aetate · 4']]],
  25:['A last request','If Symeon lives. There is no account of his death in this ending. Turn to the smaller type below the line on pp. 17–18. Lietzmann gives a variant there that goes on to speak of his relics. The writer’s own life is at stake in the form of the prayer printed above the line.',
    [scanAt('17–18'),['syEstTh','The last ten portraits · men and women still living']]]
}
