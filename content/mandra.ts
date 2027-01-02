import {s,type Batch} from './batch.ts'
import {lietzmann} from './teleda.ts'
import {guide} from './mandra-guide.ts'
import type {Citation,Special} from './model.ts'

const person='simeon-stylite'
const work='stylite'
const title='The Life of Symeon the Stylite'
const by='Attributed to Antony, his disciple'
const hand='Vatican Library · Ott.gr.1'
const day='2026-12-27'
const bible=(part:string,path:string)=>s(part,'New American Bible, Revised Edition','United States Conference of Catholic Bishops.','https://bible.usccb.org/bible/'+path,'Free','English',day)
const leaf=(label:string,detail:string,url:string)=>s('Vita Symeonis Stylitae · '+label,hand,'Opera homiletica et hagiographica, 11th–12th century. DigiVatLib, ff. 3r–9r. Y in the 1908 edition. '+detail,url,'Free','Greek',day)
const sources={
  syAn:lietzmann(title+' · A',by,'Paris, BnF grec 1468, even pages 20–54 and 64–78. Follow the letter A in the margin.','Greek'),
  syAnX:lietzmann(title+' · X',by,'Vatican gr. 797, with readings from Ott.gr.1. Look for X, usually on the facing page. The ending is on p. 78.','Greek'),
  syAnL:lietzmann('Vita Symeonis · L','Anonymous Latin version','Paris, BnF lat. 2289 with readings from lat. 3793. Under the Greek, marked L.','Latin'),
  syAnKey:lietzmann('Die Überlieferung der Vitae Symeonis','Hans Lietzmann','For the witnesses to the Greek and Latin see especially pp. 200–207.','German, Greek and Latin'),
  syYmother:leaf('4v–5r','The end of the right column on 4v and both columns of 5r.','https://digi.vatlib.it/view/MSS_Ott.gr.1/0013'),
  syYcity:leaf('6v–7r','The robber, his mare and those who came after him.','https://digi.vatlib.it/view/MSS_Ott.gr.1/0017'),
  syYamen:leaf('8r','Look in the right column near the top for the three Amens.','https://digi.vatlib.it/view/MSS_Ott.gr.1/0019'),
  syYend:leaf('9r','The end of the Life in the first column. Another Life begins below it.','https://digi.vatlib.it/view/MSS_Ott.gr.1/0021'),
  syPs51:bible('Psalm 51','psalms/51'),syPs80:bible('Psalm 80','psalms/80'),
  syPs18:bible('Psalm 18','psalms/18'),sy1Peter:bible('1 Peter 5','1peter/5'),
  syGiant:bible('1 Samuel 17','1samuel/17')
}

const xy=(title:string,n:number,span:string,p:number,minutes:number,lead:string,cue:string,note:string,...references:Citation[]):Special=>({
  person,title,note,reading:{source:'syAnX',work,local:['mandra-vatican',n,n],span,minutes,lead,cue,anchor:'page='+(p+622),references}
})
export default {
  sources,
  books:{[work]:{title,by,genre:'Life',scope:'The complete Greek Life in one Paris copy · 27 sections',art:'simeon',
    note:'People keep trying to get into this enclosure. A robber rides up. A mother tries to climb the wall. A great creature comes to the gate and lies in the way. The storyteller claims a place beside Symeon at his death. Set that claim beside the history of the church he names at the end. Readings two to four describe serious injury. If you prefer, begin at the fifth, with the people who build the door.',
    borrow:'If you borrow one volume about Symeon, choose Robert Doran’s The Lives of Simeon Stylites. You get Theodoret, this Life and the version of the Syriac Life in a manuscript made in 473. Turn to pp. 85–100 for Antony. The translation here follows one particular copy. Expect differences.',
    editions:[
      ['syAn','The text used for the fifteen sittings here. Begin with the Greek title on p. 20. A goes straight from section 21 to section 28.','page=642'],
      ['simeB','Doran’s three translations with a foreword by Susan Ashbrook Harvey. Try the accounts of the rope before the better known pillar.'],
      ['syAnX','Another Greek version. Four parallel readings here include a conversation with the fugitive and a blessing for the copyist.','page=659'],
      ['syAnL','The Latin. See how much it can change the story in sections 13–15, below the Greek on pp. 37, 39 and 41.','page=659'],
      ['syYmother','One of the actual books behind the printed variants. Find the mother at the foot of one page and turn with her.'],
      ['syAnKey','For the manuscript key read the end of p. 200 and the beginning of p. 201. For the decision to print several texts read p. 206.','page=822'],
      ['syHV','Boero, p. 321 and note 3, on the English translation, a problem with the dating and the age of the witnesses.','page=3'],
      ['syPna','Kuper on the later dating, pp. 82–84, with a map of the Life in verse at the back of the article.','page=4']
    ]}},
  guides:{[work]:guide},
  extras:{
    'symeon-weep':{person,title:'The tears of his mother',
      reading:{work,source:'syAnL',span:'Sections 13–15, pp. 37, 39 and 41',anchor:'page=659',local:['mandra-latin',0,2],minutes:4,
        lead:'A Latin writer has given the mother a different fate. Read one short paragraph on either side of her visit. The last includes the killing of a doe.',
        cue:'Begin with what people are to say when they get home. End when the men who ate the doe have their speech back.',
        references:[['syAn','For comparison · A, sections 13–15','page=658'],['syAnKey','L and M and the mother · p. 207','page=829']]},
      note:'We cannot know from these pages how the rest of her life went. All the words she gets from her son concern his vow and what she might think of him. [In the hymn](#/read/symeon-mother) you can hear what she herself has to say.'},
    'symeon-torch':xy('Who carried the torch for Joseph?',0,'Section 14, pp. 37, 39 and 41',37,3,
      'This Greek mother finds her son after twenty-seven years, as in the Latin. The story ends with her death. A detail in the prayer at her side catches the light.',
      'Begin after the last sentence about oaths. End as her son is given a place to remember her.',
      'What can a man who has refused his mother access ask God to do? See what happens to the image of light in [the other Greek prayer](#/read/stylite-6).',
      ['syYmother','A related witness · 4v–5r'],['syAnL','The Latin answer · p. 39','page=661']),
    'symeon-city':xy('The city has a case',1,'Section 20 in part, p. 51',51,3,
      'A man wanted in Antioch has escaped on horseback. Listen to a conversation left out of the Paris account. The men who come for him say there is a price to sheltering him.',
      'Read from the ride up to the pillar to the first mention of the kingdom of heaven. The saying about the crucifixion follows immediately.',
      'The man asks to be saved. Has he come here simply to escape? What difference does it make that Symeon asks him whether he can stop? In [the Paris account](#/read/stylite-10) listen for the only question he puts to him.',
      ['syYcity','A related witness · 6v–7r'],['syAn','The shorter exchange · pp. 50–52','page=672']),
    'symeon-monday':xy('The man who went up on Monday',2,'Section 28, pp. 65 and 67',65,3,
      'The disciple goes to the man who has blessed so many other people. Compare how long he waits and what he does with his own hands.',
      'Start with the number of years. End with the request to be remembered.',
      'Two Amens here. In [the Paris account](#/read/stylite-12) there are three. Which of the changes to the story would be hardest to do without?',
      ['syYamen','Look for a third Amen · 8r'],['syAn','The Paris text · Section 28','page=686']),
    'symeon-scribe':xy('Something to take to church',3,'Sections 33–34, pp. 77–78',77,2,
      'Symeon’s body has been brought into Antioch. A man healed on the way stays to serve. The bishop turns down money for relics. A different kind of gift is possible, and somebody writing out this sentence could be about to make it.',
      'Begin at section 33 near the foot of the Greek on p. 77. Over the page find X below the long note and read as far as the Amen.',
      'The writer asks for a blessing on the very activity that makes it possible for the reader to ask for one too. That could include someone reading these words aloud to other people. [Return to the end of the Paris copy](#/read/stylite-15).',
      ['syYend','The ending in the other Vatican copy · 9r'])
  }
} satisfies Batch
