import type {Batch} from './batch.ts'
import type {Reading} from './model.ts'

const person='syncletica'
const piece=(a:number,b:number,columns:string,minutes:number,cue:string):Reading=>({
  source:'sayingsOriginal',minutes,cue,span:'Syncletica '+(a===b?a:a+'–'+b)+' · col'+(columns.includes('–')?'s':'')+'. '+columns,
  local:['syncletica',a-1,b-1],anchor:'page='+(a<=6?216:a<=9?217:a<=16?218:219)
})

export default {
  extras:{
    'syncletica-smoke':{person,title:'Getting a fire going',note:'If someone had only described the warmth to you, what might you have made of the smoke?',reading:piece(1,1,'421',1,'Take the comparison slowly. Then pause before the line from Hebrews. Which part of the trouble at the beginning has to do with the nature of God?')},
    'syncletica-honey':{person,title:'A meal fit for the rich',note:'The reader who can buy the best of everything can also lose the ability to taste anything. Can that happen with books?',reading:piece(2,4,'421',2,'From eyes and laughter to a honeycomb. Notice how she wants her listeners to care for their senses. What does she fear will happen to an appetite?')},
    'syncletica-wash':{person,title:'Only the strong cloth',note:'The little saying leaves the torn cloth out. The teacher has put a condition in the very first sentence. How much work is that condition doing?',reading:piece(5,5,'421',1,'Start at the question about possessions. See how quickly she brings the question back to who is asking it.')},
    'syncletica-illness':{person,title:'The song she cannot sing',note:'Listen for the voices lent to the sick person by the psalms. What is left when the last of those words can no longer be sung aloud?',reading:piece(7,9,'424–425',5,'Read the fever and the shivering through to the cross spread like a sail. Take 8 and 9 together. Can you imagine two different people to whom she might be speaking?')},
    'syncletica-house':{person,title:'The house that might fall in',note:'Some good intentions can put the visitor in danger. What does the teacher owe the person who comes through the door?',reading:piece(10,13,'425',3,'Begin with the merchants. Move from what money can buy to a particular house. Stop at the difference between hating a disease and hating a person.')},
    'syncletica-royal':{person,title:'A habit that teaches contempt',note:'She allows a disturbing possibility. Two people can perform the very same act of restraint and be learning opposite things from it. How would you tell?',reading:piece(14,18,'425–428',3,'Begin with athletes. Keep the comparison of a king and a tyrant in mind through the last comparison, of two animals.')},
    'syncletica-all':{person,title:'From the fire to the dove',note:'The last two images leave discernment and innocence side by side. Go back to the speaker warning against the pleasures of the table. How did she learn to tell the difference between a good meal and a bribe?',reading:piece(1,18,'421–428',14,'All eighteen pieces under her name in the Greek printing opened here. Keep an ear out for the several places where the next saying makes the one before it harder to apply.')}
  }
} satisfies Batch
