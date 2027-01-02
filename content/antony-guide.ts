import type {GuidePart, Special} from './model.ts'

const divisions: [string, [number,number,string,string][]][] = [
  ['Learning a way of life',[
    [4,9,'An urgent letter','A carrier is waiting. The monks want to imitate Antony, yet the first thing they learn about his training is that he imitated several people. Whose labour has made his new life possible?'],
    [7,9,'A second voice','Hear how a concern for his sister returns as a temptation. Who decides which voice is speaking? The hostile use of a black child as an image in section 6 deserves resistance. Read it beside the Life of Moses. The rigours of section 7 belong to Antony’s story.'],
    [10,5,'Where were you?','A friend brings loaves and has to carry Antony. Listen to the question Antony puts to the presence that finally relieves his pain. Is the answer easy to accept? Leave it open.'],
    [15,7,'The other side of the door','The elder declines the journey. Bread can still get into the fort. When the door comes down, take more time over the reconciling of enemies than over the state of Antony’s body.']
  ]],
  ['Listening to a teacher',[
    [20,9,'Beginning again','A gathering becomes a sustained address. The bishop presents Antony speaking in the Egyptian tongue. Look for the shift from a calculation of years and wages to a soul received on trust. What belongs to the Creator?'],
    [25,8,'A persuasive imitation','First establish what the speaker believes about the origin of evil. Then listen to what the demons can imitate, including pious words. Why might a good suggestion become a means of despair?'],
    [30,8,'Who gives permission?','The story of Job raises an objection to the claim that demons have so little power. Follow the argument about permission. Does it answer the sufferer’s question in section 10?'],
    [34,6,'News of the river','A faster messenger can predict a traveller’s arrival. Someone upstream can anticipate a change in the Nile. Distinguish speed, inference and knowledge of the future. What does Antony think is actually worth asking for?'],
    [38,6,'The aftermath of a vision','These are counsels to monks afraid of deception. Track the effects Antony associates with an encounter, then hear his warning about boasting. A reader’s mood alone cannot authenticate an experience.'],
    [43,9,'The teacher becomes a witness','The reluctance to tell personal stories gives them force when they come. Notice who is allowed to speak in section 41. What would the monks lose if the address ended with a spectacular encounter instead of a question?']
  ]],
  ['Solitude and visitors',[
    [48,7,'Fellow prisoner','Follow the crowd back to its cells and then Antony into Alexandria under persecution. What does he actually do for the prisoners? Notice how the meaning of martyrdom changes when he returns alive.'],
    [53,7,'What the visitors carry','Trace the road from the river to the inner mountain. Grain goes in one direction and baskets in the other. Look at the garden twice, first as a way to spare the visitors and then as a reason to welcome them.'],
    [56,6,'The people who come down','After the story of water in the wilderness, find Antony’s sister. In the next section consider why writing about oneself might feel like being observed. Stop with the people who leave without a cure.']
  ]],
  ['The limits of a witness',[
    [60,7,'The traveller who died','Read the two healings before the account of two thirsty men. Athanasius anticipates an objection. What does he explain, and what does he reserve to God? Compare the checking of times in the story of Amun.'],
    [64,4,'The smell in the boat','Set the information available to the boat’s passengers beside what the narrator tells us. Where does a detail shared by several witnesses end and an interpretation of the unseen begin?'],
    [67,7,'Recognising a stranger','The air is crowded with powers, accusers and travellers. Ask what limits the accusations in section 65. Now imagine trying to pick out Antony among the others in section 67. How does the sign of holiness change?']
  ]],
  ['Public controversies',[
    [71,4,'Is the Son a creature?','Athanasius fought the teaching he calls Arian, which placed the Son among created beings. Here he calls Antony as a witness for the Creator’s side of that distinction. Where does the narrator himself enter the scene?'],
    [76,7,'An interpreter at work','The Greek visitors question the wisdom of the Cross. Follow the counter-question about God taking a human body. Whose voice can you hear through the interpreter, the bishop and the English translator? The visitors have no independent account here.'],
    [81,7,'An answer to the emperor','After the dispute over proof, notice Antony’s first response to imperial correspondence. Why does he finally write back? Read his requests on behalf of other people beside his indifference to the honour.']
  ]],
  ['Counsel, dying and memory',[
    [86,8,'A Church under threat','In section 82 a vision about the altar receives a fiercely partisan interpretation. Compare the author’s confidence there with the insistence in section 84 that healing belongs to God. In section 85, why does the monk need to get away again?'],
    [90,6,'The last visit','Look at the people in litigation. How can a man commend detachment and still take the side of someone wronged? Listen for the change of tense when Antony speaks of his death and for his appeal to Christ’s burial.'],
    [94,7,'Clothes that still speak','Two men know the burial place. Others keep worn garments that remind them of counsel. The reader receives a letter. Go back to the prologue. Of all these ways to be close to Antony, which has the bishop made available to you?']
  ]]
]
let start=0
export const antonyGuide: GuidePart[] = divisions.flatMap(([movement,parts])=>parts.map(([end,minutes,title,pause])=>{
  const from=start
  start=end+1
  const span=from===0?'Prologue and sections 1–4':'Sections '+from+'–'+end
  return {movement,title,pause,reading:{source:'ell',local:['ell',from,end],span,minutes,
    cue:(from===0?'Start with the bishop’s greeting.':'Begin with section '+from+'.')+' Read to the end of section '+end+'. Use the numbered sections in Ellershaw, including when a heading spans several sittings.'}}
}))
export const closing:Special = {
  person:'antony',title:'When the door comes down',
  note:'Read your first note again, if you made one. Can you find any of the gifts Antony admired in his neighbours in what he now does for people in sorrow or at odds with each other? Notice where the bishop says the power to console comes from. If one of these encounters has stayed with you, let it choose your next book.',
  reading:{source:'ell',span:'Section 14',minutes:2,local:['ell',14,14],anchor:':~:text=How%20he%20left%20the%20fort',cue:'Look for the heading about leaving the fort. Read section 14 through the growth of a new community. Stop before the canal crossing.'}
}
