// Two entrances to the library. Each choice is a particular reading, so
// the duration, language and destination always come from the same text.
export const questions: Record<string,[passage:string, invitation:string][]> = {
  'Prayer at work':[
    ['martha-candle','Two candles first, then four years of work. What could the sisters tell about Martha’s prayer as she carried bricks and ground flour?'],
    ['moscati','One note turned up in a book on biology. His sister saved the other from the rubbish. Who is included in this doctor’s prayer?'],
    ['frances','How much of a prayer must you finish before an interruption counts as an interruption? Frances keeps coming back to the same line.'],
    ['bells','The bell that calls the people of Lucca to witness an execution gives a servant a week’s work in prayer.'],
    ['isidore','Is the man who stops to pray on the way to the fields stealing time from his employer? Watch with the landowner.'],
    ['silouan','A monk who had asked to be relieved of his duties is sent back to the workshops. When he returns to his room to pray, who goes with him?'],
    ['shepherd-prayer','Years after escaping from slavery in Ireland, Patrick looks back at a boy tending sheep. What does he understand only now about that boy’s prayer?'],
    ['dimitri','At Compiègne, prisoners turn tables and benches into a screen for icons. What makes the priest so pleased with their new church?'],
    ['zelie','Louis has managed to get some orders for the lace. In her reply Zélie names the person she thinks he has to thank.'],
    ['brigid','At the dairy Brigid has given away so much that she is going to have trouble accounting for it. Read the prayer she makes in the kitchen.'],
    ['gianna','Before the letter to Brazil, look at the order in which a young doctor lists her obligations. What does it mean to ask God for help at work?'],
    ['valamo-work','As he writes to Elena, John considers how familiar her work has become. How much attention can she spare for the Jesus Prayer?'],
    ['gaza-city','By the end of the day in the infirmary Dorotheos has forgotten God. Or so he thinks. An old man tells him about a city.']
  ],
  'Care at home':[
    ['nonna','A woman who could hardly eat tells her son how he fed her in the night. Why are the women attending her so anxious to catch his eye?'],
    ['juliana','Juliana has buried two sons. She would like to go to a monastery. Her husband brings the other children into the conversation.'],
    ['olga','When a child sees a neighbour wearing something familiar, what does it cost to say nothing? Olga’s children have a part in her gift.'],
    ['louis','Three months after his wife’s death, Louis has the lace orders to finish and five daughters to think about. Read the last line of his letter twice.'],
    ['frances','Frances has begun the same line four times. Her husband calls, she goes to him, she comes back. Someone else is watching.'],
    ['theodora','A child is handed to the person the monks believe to be the father. Shelter has been taken away. Where will the milk come from?'],
    ['febronia','Hieria has spent a night listening to a young woman read. When the reader falls ill she stays by her bench. Who called whom sister first?'],
    ['brigid','To help her mother Brigid goes against her father’s wishes. Her work in the dairy will have consequences for the whole household.'],
    ['train','In June Zélie waits for news from Lourdes. In August she can measure a journey from bed to chair. Whose help does she ask for?'],
    ['ane','Nụ remembered her mother sending her home from the prison yard. In the bishop’s letter there is a glimpse of what the parting cost her mother.']
  ]
}

// Book and edition are distinct. A preferred library loan may be a
// different volume from the free text or the first entry in the list.
export const interests:[interest:string, book:string, edition:string][]=[
  ['My first desert Life','life-of-antony','gregg'],
  ['A marriage in letters','deeper-love','martinLetters'],
  ['Learning to pray over many years','life-of-teresa','terIcs'],
  ['A woman who taught the Fathers','silvas','macSilv'],
  ['Women in Byzantium','holy-women','talbotFile'],
  ['A hospital in a modern city','wounded-by-love','pWrite'],
  ['Prayer in a busy household','dijon-works','dijonLetters'],
  ['A life told by a disciple','silouan-athonite','silouanSV'],
  ['Illness and a convent in Kerala','chacko','alBook'],
  ['Journals from the Yukon','jacob-journals','netYK'],
  ['A Mohawk woman and her biographers','tekakwitha','katOx'],
  ['An Armenian book of prayer','narek','narekTerian'],
  ['Public life and the cost of speaking','shepherds-diary','romDiary'],
  ['The difficulty of judging a vision','gemma-voices','geVoices']
]

// Some headings describe a period of a life. A married priest is not
// automatically counted as a layman, nor every religious as a monastic.
export const additionalStates:Record<string,string[]>={
  louis:['Layman'],zelie:['Laywoman'],ane:['Laywoman'],monica:['Laywoman'],
  elizabeth:['Laywoman'],perpetua:['Laywoman'],felicity:['Laywoman'],blandina:['Laywoman'],
  teresa:['Monastic'],dijon:['Monastic'],stein:['Monastic'],
  innocent:['Missionary'],'jacob-atka':['Missionary'],'nicholas-japan':['Missionary'],
  silouan:['Soldier'],pachomius:['Soldier']
}

// Searchable place names, including regional terms absent from the short
// location printed underneath the name. These describe places, not nationality.
export const subjectsByWord:Record<string,string>={
  'Holy Translators Narekavank Book of Prayer Doctor of the Church':'gregory-narek',
  'Ireland':'patrick brigid',
  'England Britain United Kingdom':'sophrony',
  'Egypt':'antony moses mary-of-egypt',
  'Tunisia':'monica speratus perpetua felicity augustine',
  'Algeria':'monica augustine',
  'France':'sophrony therese martin blandina zelie louis jane sales dijon maria-paris dimitri yuri ilya alexis-ugine',
  'Jerusalem Palestine':'dositheos mary-of-egypt',
  'Rome Italy':'frances',
  'Italy':'monica augustine bakhita francis clare zita catherine castello vannini moscati gianna gemma',
  'Spain':'teresa john-cross isidore maria-cabeza',
  'Germany':'elizabeth stein',
  'Ukraine':'isaac theodosius luke ioannikios',
  'Russia':'silouan juliana xenia theophan seraphim alexandra elena martha sophrony luke',
  'Türkiye Turkey':'ephrem macrina nonna basil gregory-nyssa gregory-nazianzus chrysostom olympias symeon thomais cabasilas arsenios gregory-narek gregory-tatev febronia',
  'Greece':'thomais cabasilas silouan sophrony palamas porphyrios paisios iakovos philothei theodora-arta arsenios sava simeon-serbia',
  'India Kerala':'mariam alphonsa chavara euphrasia gregorios-parumala dionysius-vattasseril',
  'Alaska':'olga innocent jacob-atka herman',
  'China':'mitrofan marina-xu andrew-kim',
  'Vietnam':'ane',
  'Japan':'nicholas-japan kolbe',
  'Korea':'andrew-kim joseph-im teresa-kim',
  'Uganda':'joseph-mukasa charles-lwanga kizito',
  'Canada':'kateri andre-bessette',
  'Carmelite Carmel':'therese teresa john-cross dijon stein',
  'doctor medical hospital':'luke gianna moscati',
  'care at a hospital':'camillus porphyrios vannini john-cross',
  'farming farm peasant fields':'isidore ane charbel',
  'lace lacemaker lacework':'zelie louis',
  'shoah holocaust':'stein kolbe maria-paris dimitri yuri ilya',
  'nursing infirmary':'camillus dositheos vannini',
  'sewing sew needlework':'olga teresa-kim',
  'weaving cloth':'joseph-damascus thomais'
}
