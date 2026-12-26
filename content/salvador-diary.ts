import {sequence} from './batch.ts'
import type {GuidePart} from './model.ts'

const source='romDiary'
const first=sequence(source,'The tapes and their journey',[
  ['Thirty tapes','Foreword · pp. 1–5',11,'Start at Quigley’s opening date and read to his signature. Keep the two men named Romero apart. One was president and the other archbishop.','What had to happen for you to be able to read a paragraph spoken into a machine in a hospital compound? Would you have kept the repetitions?','page=6'],
  ['An editor and a translator','Introduction, translator’s note and maps · pp. 7–17',17,'Take Brockman’s sketch of the earlier years and Hodgson’s account of making the English text. Look at the three maps before the first dated page.','Brockman knew the materials as a biographer. Hodgson heard sentences break off in the middle. Which of the two would you like beside you if the next entry were hard to follow?','page=11']
])

// File pages jump at the photographic gathering. Printed pp. 19–276 are +3, pp. 277–536 are +7.
type Visit=[page:number,date:string,minutes:number,title:string,detail:string,pause:string]
const visits:[string,Visit[]][]=[
  ['1978 · Who can help?',[
    [19,'31 March 1978',21,'An appeal to the lawyers','Begin with the purpose of the meeting and the list that Cuéllar keeps. Read through the dispute among the bishops on 5 April.','How does the archbishop who asks lawyers to help him decide a question respond to a bishop who questions his own judgement?'],
    [29,'6 April',29,'A possible association','A week of audiences, parish visits and an occupied cathedral. Look for the lawyers again on p. 41.','Between a request for amnesty and a challenge to the law itself lies a great deal of work. What can a parish priest do about either?'],
    [42,'15 April',25,'An hour later','Watch the breakfast table at the hospital, then follow the Sunday broadcast. Read across the break marked by note 43 on p. 53.','A technician can defer the broadcast. What happens to the visit to Ciudad Arce when the First Communion has already taken place?'],
    [54,'22 May',16,'Finding his voice','Lunch with older Jesuits, an overworked throat and the hour of prayer on 1 June. Read both portions headed 13 June.','Where does he spend his voice when he can speak again? Which of the people he turns to can advise him about its limits?'],
    [64,'14 June',26,'A photograph he would have liked','Follow the journey to Rome. Stay with Paul VI taking his hand on p. 69. Read on through the visits to other offices.','Of everything said in the audience, how much can Romero repeat with confidence? What can his hands remember?'],
    [76,'28 June',27,'The other side of the cassette','First a place among the crowd. On p. 79, read both the visit of Mrs Matsumoto and the explanation he gives when he picks up the recorder again in October.','She asks him to pray for her kidnapped husband. What are you left wanting to know when you reach the gap in the tapes?'],
    [89,'12 October',20,'On the receiving end','Hear the public denunciation on 15 October. A week later Romero is in hospital himself. Stay with the conversation he has there about a profession.','Which appointment does illness make him miss on the 25th? Is it possible to join in an act of thanksgiving at a distance?'],
    [101,'20 November',22,'An appointment still in the book','Start with the two bishops going to San Miguel. Listen on 3 December for the invitation of a man who has since been killed. Go on to the auditors and the list of work for the diocese.','What has been lost with the meeting that never took place? How do the friends of Ernesto Barrera keep the appointment?'],
    [114,'22 December',23,'A visit to the old people’s home','Begin with the state of the Asilo Sara. Cross Christmas and New Year. Finish the account of the discussion of poverty, including the evening on p. 126.','What happens to the word poor between the first visit and the priests’ discussion? What would you want to ask at the home?']
  ]],
  ['1979 · A place among the bishops',[
    [126,'11 January 1979',28,'The funeral in the street','Begin at Thursday’s heading. Follow the killing of Octavio Ortiz and four young men through to the Mass of 21 January and the journey to Mexico.','Count the dead and count the coffins at Mass. What can the congregation see and what does the preacher need to say?'],
    [139,'28 January',23,'A difficulty at Communion','Read the reception of John Paul II at Puebla and the first days at work on the conference text. Notice the practical difficulty at Mass.','What have the organisers managed to provide for the celebration? Where would you begin if you wanted the people bringing gifts to receive a gift in turn?'],
    [150,'8 February',23,'An injury at Puebla','From the day in honour of the Eucharist, through time in hospital and a return to the bishops’ meeting. Keep an eye on the people who help him resume work.','An eye specialist, a community of sisters, two expelled priests. What can a bishop represent on behalf of his people even while missing meetings?'],
    [161,'24 February',25,'After the retreat','Read the reports on Puebla, the retreat and the negotiations at La Constancia. Listen for his thanks on the radio on p. 171. Finish the handover of a parish on p. 174.','What does he still think has to change once a strike is over? How much of that could be achieved by people attending a retreat?'],
    [174,'19 March',24,'An afternoon away','The heading takes in five days on devotion to the Sacred Heart. Slow down for the arrangement with his vicar general on 2 April and the visit ending with pupusas on p. 186.','Consider the promise made to stay away from work. Who else has to make a decision if he is to keep it?']
  ]],
  ['1979 · Worship amid the violence',[
    [186,'8 April',23,'The open choir loft','Begin at Palm Sunday. Take Holy Week slowly, especially the account of the nine readings and the gathering at the door on pp. 191–92.','He has just told you how crowded the cathedral was. Who has room to speak in it? And what unexpected thing happens to the Easter greetings when it starts to rain?'],
    [197,'20 April',21,'To Santa Tecla, then to Rome','Find the visit to confession on 24 April and the memory of priesthood on 29 April.','The streets are familiar from his student days. What difference does it make to walk them as a man who must now answer for other people?'],
    [207,'1 May',28,'A staff in the making','Read the efforts to secure a papal audience and the visit to Minerva Square. Include the packing on p. 218.','A staff in the shape of the crucified Christ, paid for by someone else. Why is he so careful about how it will be acquired?'],
    [218,'9 May',30,'Taking up the Gospel again','Begin low on the page with his thanks to the Dominican sisters. Travel home via Spain. Look for the first Sunday back and the account of the massacre on 8 May.','He asks anyone wanting to know more about his preaching on the vine and the branches to consult the transcript. Why might he want his exact words remembered here?'],
    [231,'19 May',27,'The offer of asylum','Find the letter that he tries to deliver late on 25 May and the discussion in the sisters’ school that follows on Saturday.','How many voices go into the making of the part of the sermon in which Romero gives the news? What is at stake if a fact is wrong?'],
    [243,'30 May',27,'Where to hold a Mass','Violence at the opening of this section. Attend to the request made on 4 June by a trade union representative for a Mass in the cathedral, pp. 248–49.','She wants a crime denounced in public. He wants prayer for the woman who was killed. What becomes possible or harder in the smaller hospital chapel?'],
    [255,'10 June',30,'Two ways to keep an anniversary','Start on Trinity Sunday without the radio station. Read to the private celebration and the procession for Rafael Palacios, pp. 266–67.','The cathedral has filled up with people who used to listen over the radio. Who might be missing? Where else does he find a congregation that stands for the whole people?'],
    [268,'22 June',22,'A second funeral Mass','From Suchitoto through the prayer vigil of 2 July. Include the four leaves of photographs after p. 276. The last looks towards the altar in the hospital chapel.','Where was the photographer standing? Read the caption again. Who has decided through whose eyes you will look at the altar?']
  ]],
  ['1979 · A time to speak',[
    [277,'3 July',25,'In the market at seven','Begin among the women at Tinetti Market. Look for the plot of land where Caritas hopes to build a warehouse, p. 283.','Where has the devotion to the Sacred Heart of Jesus taken him since the seminar in March? What might someone working at a stall have taught him about it?'],
    [289,'20 July',25,'Thirty days later','Another gathering for Palacios. Follow the reflection on good and false shepherds on p. 292 through to the interviews on 1 August.','Who is included among the people who can govern badly? Is a preacher who applies the warning to himself any easier to correct?'],
    [301,'2 August',23,'A letter in place of a sermon','Follow another occupation of the cathedral. At the feast of the Transfiguration look for the outline of the fourth pastoral letter.','Does applause tell a bishop what his hearers understood? What does he ask them to build when they leave?'],
    [313,'23 August',22,'An appointment with a television crew','First the assessment of meetings between people who disagree. Near the end read about a proposed visit to El Paisnal, pp. 322–23.','Which risks has he been prepared to take? What distinction makes it possible to call this particular visit off?'],
    [324,'9 September',30,'Where to hear Mass','Begin with the change of church and the account of a healing in the Gospel. On p. 334 the radio station needs an auditor.','What does he understand by the making whole of a human being? Let that question follow you into the financial discussion.'],
    [337,'20 September',24,'Who can return to Arcatao?','Look at the conditions set for the sisters’ work and at the limits a doctor sets for Romero himself on p. 346.','How can a community honour the commitment of someone who cannot safely go back? Who can arrange for continuing pastoral care?'],
    [349,'13 October',26,'A change of government','Read through the coup and the arguments about the first statement, including the objection about the state channel. Note the Saturday papers and Sunday’s account of the applause.','Who can make use of a statement once its author has let it go? What responsibility does Romero accept and where does he draw a line?'],
    [360,'22 October',27,'A room at El Rosario','Stay with the accumulating requests. The account of the search inside the church on 1 November includes the bodies of people who have died violently.','The immediate danger seems to be passing. Why do the occupants still want him there? What can he offer by spending the night?']
  ]],
  ['1979 · Keeping in touch',[
    [372,'2 November',27,'Six in the morning','Begin with the return from El Rosario on All Souls’ Day. Follow the calls of thanks and the meeting that has to be put off.','Who can speak to whom after a night of mediation? Consider the warning he gives to the people who call to thank him.'],
    [384,'13 November',29,'Sister Nicolasa and the mail','On p. 386 listen to the priests pointing out one another’s faults, then watch how a letter gets answered. Remember the telephone call he left out until the following day.','Whose judgement about a letter does he have to trust before he makes his own notes? How much of this sort of work finds its way into a biography?'],
    [397,'26 November',21,'Young men who thought it was too late','Start in a seminary at Chalatenango and go back with him to Santiago de María for the anniversary of the diocese on 2 December.','Who has decided at what age a person ought to know his vocation? Which of the demands made of a priest could the younger Romero have foreseen?'],
    [407,'5 December',29,'Books and teachers','Begin in a Guatemalan bookshop. Take time on 12 December with the different places Mary occupies in his account of the preaching of the Gospel.','How would a person who had received good news become able to give it to another? Does a teacher ever outgrow the first position?'],
    [420,'20 December',22,'Whether to open the cathedral','From the difficult conversation at breakfast to the end of December. Remember the advice about Christmas Eve on p. 424.','Let the uncertainty of the decision stand for a moment before you read how many people came. Who else would have to live with the consequences?']
  ]],
  ['1980 · The last journey',[
    [430,'1 January 1980',31,'Help with an address','Begin on New Year’s Day, with the crisis in government. Read to the belated acknowledgement on p. 443 of two people who helped him with his Louvain speech.','What does he remember to add as he is about to stop recording? What could a history written from these tapes alone miss?'],
    [444,'12 January',28,'An offer declined','Begin with a request to intervene in a hostage crisis at the Panamanian embassy. Keep the reply in mind as the situation deteriorates. Includes the violence of 22 January.','Who has the right to choose a mediator? What difference might it make to have a lawyer who can go in the bishop’s place?'],
    [456,'23 January',29,'A way out of the university','A request for help early in the morning. Follow the calls in El Salvador and the calls that reach him on his journey to Rome.','Listen to the chain of people through whom good news reaches him on 30 January. How sure can he be of what the pope has heard?'],
    [468,'31 January',26,'Two names in a foreign language','Take the visits in Rome and the journey to Belgium. In the account of 2 February attend to the Mass before the conferral of the degree.','What did he understand of the homily in Flemish? Listen for the two names he could recognise. What could those who understood every word have missed?'],
    [479,'6 February',25,'The tape goes to the station','From the flight home through the conversation with the journalists on p. 483 and the work of the following week.','The reporters have little left to ask. What do the people standing around them add? Imagine the difference between being there and hearing the tape later.'],
    [490,'16 February',33,'What can be repaired','Start with the interruption to his writing. A telephone call on 19 February brings news of a bombing. Finish with the work on the transmitter, just above March on p. 504.','What does he ask Sister Maria first? Listen to the difference between her report of total destruction and the answer he gives to it.'],
    [504,'1 March',24,'An ordination and an election','Begin with the young deacon. Look at the composition of the new Priests’ Senate and read through Saturday 8 March.','Who is chosen by the priests to speak for them? Why might a bishop want to name five more?'],
    [514,'9 March',30,'An anniversary among divided colleagues','Low on the page begin with the Sunday gathering. On 12 March the bishops meet at Ayagualo. On p. 524 look for the invitation to tell the story of a vocation.','Three years after Grande’s death, where does Romero locate the disagreement among the bishops? Turn back to 5 April 1978. How would Revelo put it?'],
    [527,'15 March',23,'Until Sunday or Monday','Read through the last Thursday, 20 March, ending on p. 536. Stop before turning the page. Find Cuéllar on p. 535 and listen for a request for a few more days.','Which questions are still waiting for someone’s reply? What might you have expected the next entry to contain?']
  ]]
]
const order=visits.flatMap(([movement,rows])=>rows.map(row=>({movement,row})))
const entries:GuidePart[]=order.map(({movement,row:[p,date,minutes,title,detail,pause]},i)=>{
  const next=order[i+1]?.row
  const year=p<126?1978:p<430?1979:1980
  const start=/\d{4}$/.test(date)?date:date+' '+year
  const end=next?' Stop before the entry for '+next[1]+'.':''
  return {title,movement,pause,reading:{
    source,anchor:'page='+(p+(p<277?3:7)),minutes,
    span:'From '+start+' · start on p. '+p,cue:detail+end
  }}
})
export const diary=[
  ...first,...entries,
  ...sequence(source,'The surviving record',[
    ['When the voice changes','Afterword, glossary and index · pp. 537–42',5,'Read Carol Luebering’s account of the days after the tapes end. Includes violent deaths. Consult the glossary and look over the two pages of the index.','Look again at the lawyers on p. 19. Try to find a name from your reading in the index. Who has escaped the public record even here?','page=544']
  ])
]
