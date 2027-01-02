import {s,type Batch} from './batch.ts'
import type {GuidePart,Reading} from './model.ts'

const author='Anonymous, in the circle of Dorotheos'
const volume='Vita S. Dosithei'
function scan(n:number,url:string){
  return s(volume,author,'Latin by Balthasar Corderius, Acta Sanctorum, February III, 23 February, Paris and Rome, Victor Palmé, 1865. Scan of p. '+n+' from Villanova University via Internet Archive. The English here follows the Latin.',url,'Free','Latin')
}
function passage(start:number,end:number,minutes:number,cue:string):Reading{
  const a=start===1?387:start<9?388:start<18?389:390
  const b=end<8?388:end<17?389:390
  const span=(start===end?'Section '+start:'Sections '+start+'–'+end)+(a===b?' · p. '+a:' · pp. '+a+'–'+b)
  return {source:'dos'+a,local:['infirmary',start-1,end-1],span,minutes,cue}
}
const teaching='The work of care'
const patient='The carer falls ill'
const account='What the brothers did not know'
const guide:GuidePart[]=[
  {title:'The visitor in the cloak',movement:'Jerusalem and Gaza',
   reading:passage(1,6,7,'Start low in the right column at Vita S. Dosithei. Keep going to the naming of the young man on p. 388.'),
   pause:'The boy says almost nothing. His appearance makes the abba wonder what he might have stolen. When does anyone first ask what he wants? Notice how many people have already had to take responsibility for him.'},
  {title:'The power of habit',movement:teaching,
   reading:passage(7,7,2,'Right column on p. 388. This is a description of severe food restriction, given its own page so that it can be left aside.'),
   pause:'Notice the disproportion between the precision of the first few exchanges and the speed with which the narrator then passes over a great interval. What do you actually learn of how the boy was? What would you still want to know?',
   skip:['dositheos-3','Pass over the account of fasting and go to the infirmary']},
  {title:'What the other attendants know',movement:teaching,
   reading:passage(8,10,3,'Begin low on the right on p. 388. Continue on the next page to the reply about a good monk.'),
   pause:'What does Dorotheos do twice? Listen for the instant when the language changes from the injury done to Christ to the help God will give. What might the other attendants notice as the young man comes back into the room?'},
  {title:'Two things well made',movement:teaching,
   reading:passage(11,12,3,'From the garment to the end of the story of the knife on p. 389. The last few lines cross into the second column.'),
   pause:'The garment goes to somebody else. The knife stays in the room and other people use it. How would you tell if this training had made him freer? Here we have only the report of what he never said.'},
  {title:'Carried in a sheet',movement:patient,
   reading:passage(13,15,4,'The right column of p. 389. From the length of his time there to the words of the elder about the Trinity.'),
   pause:'As he gets weaker, read the prayers in order of who is asked to pray. Why might it have been important to him to hear at the last that there was still something he could do for the community?'},
  {title:'The brothers’ objection',movement:account,
   reading:passage(16,17,3,'From the brothers’ reaction to the end of the misunderstanding about the wine in the first column on p. 390.'),
   pause:'Go back to what was left after the sick had eaten. Is it entirely true that the other monks had never seen any sign of what Dositheos did?'},
  {title:'A question punished',movement:account,
   reading:passage(18,18,2,'From another question to the complaint about the elder on p. 390. This account of a beating can be passed over.'),
   pause:'The writer has already told us what made the young man able to understand Scripture. What does he have to hear about himself from the abba? Is obedience the only virtue at issue?',
   skip:['dositheos-8','Leave out the beating and read the last page']},
  {title:'One face in the choir',movement:account,
   reading:passage(19,19,1,'Read the final section on the right of p. 390. Stop before the editorial notes.'),
   pause:'The visitor has sight of a face for which he has no name. The brothers have a name. What has to happen between them before the story can come to an end?'}
]
export default {
  sources:{
    dosVol:s(volume,author,'Latin translation by Balthasar Corderius. Acta Sanctorum, February III, 23 February, pp. 387–390, Victor Palmé, 1865. The editors’ discussion begins on 386. Volume 6 of the Villanova scans at Internet Archive.','https://archive.org/details/actasanctorum06unse','Free','Latin'),
    dos387:scan(387,'https://archive.org/download/actasanctorum06unse/page/n430/mode/1up.jpg'),dos388:scan(388,'https://archive.org/download/actasanctorum06unse/page/n431/mode/1up.jpg'),dos389:scan(389,'https://archive.org/download/actasanctorum06unse/page/n432/mode/1up.jpg'),dos390:scan(390,'https://archive.org/download/actasanctorum06unse/page/n433/mode/1up.jpg')
  },
  guides:{dositheos:guide},
  extras:{
    'dos-again':{person:'dositheos',title:'The second time they send for him',reading:guide[2].reading,note:'After the tears the boy goes back to work. Listen to the way the other attendants speak the next time. How much has to be explained to them? What would you like to ask the patient?'},
    'dos-beds':{person:'dositheos',title:'Getting the bed just right',reading:passage(10,12,4,'Start at the beds in the left column of p. 389. Stop when the other attendants have the use of the knife.'),note:'Would it matter to anyone if the beds were less well made? One day it is his own work he admires, on another day a tool someone has made. What has his teacher got against so useful a thing?'},
    'dos-prayer':{person:'dositheos',title:'Leave the prayer',reading:passage(14,15,2,'On the right of p. 389 begin with the prayer he always has on his lips. Stop at the great elder’s request.'),note:'How is it possible to leave a prayer and go on praying? Follow the request to pray for someone from the beginning of the illness to the moment when it changes direction.'},
    'dos-brother':{person:'dorotheos',title:'The other brother',reading:passage(1,2,2,'Begin at the title on p. 387, continue to the care of the sick on p. 388 and stop before the young man arrives.'),note:'The brothers’ lack of care has come to the attention of two men devoted to stillness. Does it matter to the author that the means of doing something about it comes from a man outside the monastery?'}
  }
} satisfies Batch
