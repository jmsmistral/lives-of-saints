import {s,type Batch} from './batch.ts'
import type {Special} from './model.ts'

function sayings(person:string,name:string,first:number) {
  return (from:number,to:number,columns:string,minutes:number,title:string,cue:string,note:string):Special=>({
    person,title,note,
    reading:{source:'sayingsOriginal',minutes,cue,
      span:name+' '+(from===to?from:from+'–'+to)+' · col'+(columns.includes('–')?'s':'')+'. '+columns,
      anchor:'page='+(Math.ceil(parseInt(columns)/2)+5),
      local:[person+'say',from-first,to-first]}
  })
}
const a=sayings('antony','Antony',1)
const m=sayings('moses','Moses',1)
const p=sayings('poemen','Poemen',63)

export default {
  sources:{
    mosHar:s('Ethiopians · Palladios and others on Abba Moses the former bandit with darker skin','Philip A. Harland, with comments by Harland and Maia Kotrosits','Ethnic Relations and Migration in the Ancient World, 6 April 2024 revision. Compares Lausiac History 19 and the two stories in the alphabetical collection, with translations and scholarly bibliography.','https://www.philipharland.com/Blog/2023/04/ethiopians-palladios-palladius-and-others-on-abba-moses-the-darker-skinned-bandit-fourth-fifth-centuries-ce/')
  },
  extras:{
    'antony-rope':a(1,3,'76',2,'The man at work','Just under the heading for Antony, read through to the third reply. Watch how many times someone gets up.','Which of his two questions does the voice refuse to answer? What can he now attend to instead?'),
    'antony-neighbour':a(4,9,'77',2,'A long way from God','Three teachers are named. Listen to the reply about a weary body as if it were an answer to Pambo. Stop after the saying on the neighbour.','Is another person an interruption to the work of getting free? How does the answer sound beside the voice about the traps?'),
    'antony-donkey':a(10,12,'77',3,'The donkey that died on the road','From the fish out of water to the death of the donkey. Notice who brings up the matter of the animal.','Antony knows something that happened to the travellers. Does that make the voice that told him trustworthy?'),
    'antony-bow':a(13,13,'77–80',1,'An arrow to the string','Start with the hunter at the foot of col. 77. Follow the dialogue over the turn of the page. Pay attention to the two different kinds of strength at the end.','What can a man who has never met these brothers know about the measure of work they can stand?'),
    'antony-joseph':a(14,17,'80',4,'Finding the way to an answer','Take all four replies together. Watch a reputation go to pieces. Then listen to the person asked last about a sentence of Scripture.','What separates the elder from the more learned visitors? Does Antony know what stood between the young monk and the harbour?'),
    'antony-porridge':a(18,19,'81',3,'Porridge for beginners','First a boat in which the elder says nothing. Then another occasion when the listeners cannot live with the word given to them. Stop after the proposal of prayer.','Who does the work of making a reply into a meal?'),
    'antony-wreck':a(20,21,'81–84',2,'What came safe to land','One brother is mauled. Another, turned out of doors, is sent back. Listen for the second request to the people who put him out.','What happens when the elder who put one man in danger entrusts another to the care of a community?'),
    'antony-doctor':a(22,25,'84',3,'A physician in the city','Hear him weigh three movements of the body. Then listen for the switch from what Antony thinks he knows to what he has to be told.','Where did the physician find time to sing? Try to picture the person who came in to have a wound dressed.'),
    'antony-silence':a(26,28,'84–85',2,'A question from Leviticus','Follow Ammonas on his walk. Does the man who hears most necessarily learn most? Read to the end of the last vision, of the fathers together.','Three people come to see Antony. Then someone cannot see him. Where would you start looking?'),
    'antony-mud':a(29,29,'85',2,'Mud up to the neck','Read carefully what the accusers have come to do. What changes after the story of the man on the riverbank?','Why does Antony recognise a healer in a man who has only told a story?'),
    'antony-emperor':a(30,33,'85',3,'To go to the capital or stay','After the letter, keep the last two sayings close together. The opening words of the second may come as a jolt.','How many senses of the word fear would it take to make those two replies agree? Must they agree?'),
    'antony-supper':a(34,38,'85–88',3,'The distance between two meals','Begin in Nitria, with a conversation between people who think the neighbours too numerous. End with the water one of them might drink when quite alone.','What dictates how far the men can go in search of solitude? How much space for friendship would that allow?'),
    'moses-river':{person:'moses',title:'Four men on his back',reading:{
      source:'laus',work:'lausiac-history',span:'The Lausiac History · XIX, sections 1–11',anchor:'C19',minutes:8,
      cue:'Begin with the chapter headed Moses the Robber. Read through the last sentence about his disciples. Stop before Paul, the next monk. The account includes violence and years of lost sleep. These are no instructions for prayer.',
      references:[['mosHar','Harland’s adaptation of Clarke and two accounts of the insults Moses endured'],['well','Compare the place to which the brothers carry him',':~:text=Saint%20Moses%20drove%20himself%20to%20additional%20labors']]
    },note:'Four rams, then four men. Palladius tells the second story so quickly that we may miss the time these men spend on the back of a man who could kill them. He has given up the right to hurt them. Where does he take them to ask for help? And where do we next find him unable to walk there himself?'},
    'moses-roof':m(1,1,'281',2,'From the roof','Read the request to go back to the cell and Moses’ reply. Now watch the change in the elder’s method.','Is the picture in the west any less disturbing once Moses has looked east?'),
    'moses-basket':m(2,2,'281–284',2,'A council kept waiting','Begin at the foot of col. 281 and turn the page after the elder begins to speak. Notice who goes out to meet him.','When the people go back in, which question about the brother have they left unanswered?'),
    'moses-council':m(3,4,'284',2,'What the council did to Moses','These two stories include racial abuse. Read to the end of 3 before deciding whether to go on. Take time afterwards with the discussion of the sources in the portrait.','The men can see his silence. What must they ask Moses in order to know its cost? What would happen if we put their conduct to the test?'),
    'moses-smoke':m(5,6,'284',2,'A fire out of season','Look for the little word that tells you whom the meal is for. Read to the end of the word given to a single brother.','What has the cell taught Moses that the neighbours cannot see from outside?'),
    'moses-visitor':m(7,8,'284–285',2,'Where does the elder live?','Carry the bunch of grapes over the page. Keep an eye on the direction in which the governor thinks the old man is travelling.','The governor has learnt where to go to find Moses. What makes it possible to go home instead?'),
    'moses-crowns':m(9,10,'285',2,'The day he had been expecting','Read the pledge alongside the story of the deaths at Scetis. Listen to the answer Moses gives the men who want to stay.','What word of Christ did Moses think addressed to himself? How much of it did he think he had the right to apply to somebody else?'),
    'moses-lentils':m(11,13,'285–288',2,'Where can I get water here?','Read through two very short replies about the dead to the account of the visitors and the empty jug. Notice how the elder puts his request for rain.','Why is the man who teaches people to die to their neighbour so put out about his guests? Whose servants are they?'),
    'moses-peace':m(14,18,'288–289',6,'The person I am tempted to hate','Start at the brief saying on dying to a companion. Watch how slowly the brother’s questions draw out the last meaning of those words. Read to the Amen.','There is the person suffering wrong, the person responsible and then the person spreading the story. How far does the refusal to hate have to travel?'),
    'poemen-double':p(63,70,'337–340',4,'Twice as much','Begin with the mouth and the heart. Stop when the adviser has learnt what it costs to put another person out.','Does his final story answer the question about doing good by covering a fault? Which fault almost disappeared from sight?'),
    'poemen-mourn':p(71,75,'340',3,'The woman by the tombs','Listen to his interpretation of Abigail. Watch the two old men stop at the tombs. Read as far as the saying about Pambo.','What does Poemen think he has understood about this woman? What question might he have put to her?'),
    'poemen-mother':p(76,76,'340–341',3,'My hair is quite white','Read both sides of the door. Look for the moment when a voice alone makes something happen to a body.','Who is asking whom for an act of faith? Is there a cost in the story that the promise of a meeting leaves unpaid?'),
    'poemen-table':p(77,86,'341',3,'What to say to a critic','Ten short pieces, from the question about the heights to the number of times a person may be forgiven. Let the briefest one take its time.','A table is laid. What has the elder decided he can give these visitors, and what has he kept from them?'),
    'poemen-robbers':p(87,90,'344',3,'A man who never went out','Begin with the Lord’s voice and the two replies about thoughts. Then follow a letter from Poemen to the mountain and on into the city.','What can become of a man’s reputation for stillness when his neighbours hear him cry out?'),
    'poemen-knees':p(91,93,'344–345',3,'Sleep at the vigil','Read from the three refusals to the brother who at last can name a thought. Give time to the question Poemen puts to the visitor as he is leaving.','One monk needs rest, another an invitation to speak. How did Poemen know that something more than silence would be needed the second time?'),
    'poemen-thought':p(94,101,'345',4,'The thought that will not stop','Follow the sword through to the question about a murderer. Hear Anoub answer too. Stop after the saying of John the Short.','When has taking responsibility for an act done its work? How would you recognise a thought that keeps on making the same accusation?')
  }
} satisfies Batch
