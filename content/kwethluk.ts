import {s,oca,webText,sequence,type Batch} from './batch.ts'
import type {Citation,GuidePart,Source} from './model.ts'

const ref=(...args:Parameters<typeof s>):Source=>({...s(...args),checked:'2026-12-28'})
const family='One of Olga’s nieces', service='As local priest Fr. Vasily Fisher explained'
const name='The Life of My Grandmother: Olinka Arrsamquq Michael'
const office='Service to Righteous Olga of Kwethluk, Wonderworker, Matushka of All Alaska'
const grandmother='Olga J. Skinner'
const michael='Michael J. Oleksa'
const gal:Citation=['anGal','The Epistle · Galatians 3.26–29','56003026']
const mk:Citation=['nisibisMark','The Gospel · Mark 5.24–34','49005024']
const field:Citation=['ogRiver','A niece, a granddaughter and a daughter · the close of the report',webText(family)]
const legend:Citation=['ogOfficial','The Holy Synod’s approval of the Life and the service texts.']
const beginning='A Real Person in the Eyes of God and Man'
const publicLife='A Matushka in the Manner of the Saints'
const illness='Her Suffering and Repose in the Lord'
const relics='The Uncovering of Her Relics and the Spread of Her Veneration'
const experience='Signs and Testimonies of Her Intercession'
const ending='A Saint for Alaska and for All the World'
const through=sequence('olg','The Church Life',[
  ['Born where two rivers meet',beginning,3,'Begin with the birth in 1916. Read to the end of the explanation of what it means to be a real person, just before the heading about being a matushka.','The writer hears a prophecy in the child’s name. At what point in Olga’s life could anyone have told the story of her birth in this way?',webText(beginning)],
  ['Someone in the congregation',publicLife,3,'Read this section up to the heading on her illness. Includes a brief reference to abuse. Look for Tabitha in particular.','Set the paragraph about the widows’ friend in Acts 9 beside this one. The widows show the clothes. Who could display the effects of having been listened to?',webText(publicLife)],
  ['Arriving by boat',illness,3,'Begin in 1978, at the diagnosis of cancer. Follow the mourners as far as the paragraph just before the uncovering of her relics.','What becomes possible for the neighbours because the ice gives way? Why would the writer understand that as a sign of God’s care for a particular body?',webText(illness)],
  ['Where the body is',relics,3,'From the decades after her death to the mention of pilgrims and icons. The account describes the opening of her coffin and mentions abuse.','Notice the qualification about the condition of her remains. What exactly does the Church think can happen to matter in the presence of God?',webText(relics)],
  ['How the stories travelled',experience,5,'Read through the short testimonies up to the last heading. Accounts of bereavement, miscarriage, abuse by clergy and abuse in childhood. You can pass straight to the last section.','Try to keep the different tellers distinct. Some give an account of their own distress. Others speak about a child or a relative. What happens to the differences when the writer gathers all these stories into a single paragraph of praise?',webText(experience)],
  ['The last change of voice',ending,3,'Read from the last heading through the prayer at the close of the Life. It mentions abuse.','Whom does the writer address in the last lines? Read back to the child where the two rivers meet. What does the ending ask you to believe is still possible between you and her?',webText(ending)]
])
through[1].reading.references=[['acts9','At Joppa · Acts 9.36–42','52009036'],field]
through[4].skip=['olga-life-6','Go directly to the closing paragraphs, which briefly mention abuse.']
through[5].reading.references=[legend,['ogRiver','The last memorial service in Kwethluk',webText(service)]]

const officeGuide:GuidePart[]=[
  ...sequence('ogService','Vespers · evening',[
    ['Two places at once','Small Vespers · pp. 1–2',3,'Read all of Small Vespers. The lines marked with a v. are short verses of Scripture. A Theotokion is a hymn to Mary, the Mother of God.','The body has a resting place, and that place has a name. Where can Olga’s prayers go? Listen for the widening circle of people who are invited to the feast.','page=1'],
    ['An education in speech','Great Vespers · pp. 3–4',5,'Begin with Great Vespers and stop after the three references to the Wisdom of Solomon. The text mentions abuse. The biblical lessons themselves are not printed here.','At the end of page 3 what does the congregation want to learn to do with its tongue? Try to hear that request in the mouth of a child who has recognised a coat.','page=3'],
    ['What the elders gave','At the Lity and after · pp. 5–8',6,'Read from the Lity, a time of solemn supplication, to the end of the short hymn for the feast and the hymn to Mary on page 8. Page 6 speaks of pregnancy loss.','On page 5 Olga has received something from the elders. By page 8 the worshippers have received a gift from God. How is the first gift present in the second?','page=5']
  ]),
  ...sequence('ogService','Matins · morning',[
    ['Keeping food for winter','Matins · pp. 9–10',5,'Read both pages up to the heading Canon. Look near the foot of page 10 for the passage after the Gospel. The PDF gives a reference for the Gospel.','Track the seasons of work. How can the person who had to think months ahead now care for people who live in another century?','page=9'],
    ['What a woman’s hands can say','Canon · pp. 11–12',6,'Read the numbered groups of verses, called odes, from One to the foot of page 12. The numbering jumps from One to Three in this text. Ode Five continues overleaf.','The verses in Ode Four make a very large claim for the work of supplying clothes. What could be learnt of the Incarnation, the Son of God becoming human, from what the hand of a neighbour can do?','page=11'],
    ['The petition that hurts','Canon · pp. 13–14',4,'Finish Ode Five and continue to the end of the Ikos, the stanza of praise on page 14. These pages speak of infertility, grief and wounds.','Ode Six speaks of couples receiving children. What might it cost to sing these words beside a couple who are still waiting? No one’s suffering measures their faith.','page=13'],
    ['The south wind','Canon and praises · pp. 15–17',7,'From Ode Seven to the end of Matins, before Divine Liturgy. There are references to abuse, separation from parents and childbirth.','Distinguish the two episodes of weather in Ode Eight. Then compare the place where the relics rest with the places the Spirit can reach, in Ode Nine. Who acts in each case?','page=15']
  ]),
  ...sequence('ogService','At the Eucharist',[
    ['Clothed with Christ','Divine Liturgy, Prayer and Note · p. 18',6,'Read the last page, including the direction about keeping the feast outside Alaska. Follow the two short Bible readings named at the top.','In Galatians the baptised wear Christ. In Mark a woman touches his clothes. What does the final prayer ask to have changed in the person asking for help?','page=18']
  ])
]
officeGuide[2].reading.references=[field]
officeGuide[5].skip=['olga-service-7','Continue at Ode Seven. The later verses mention abuse and childbirth.']
officeGuide[7].reading.references=[gal,mk,legend]

export default {
  sources:{
    ogStudy:ref(name,grandmother,'University of Alaska Fairbanks. Education, thesis 87, 2009. Record and abstract from leaf iii. Handle 11122/12645.','https://scholarworks.alaska.edu/uaf_grad_ed/87/','Uncertain'),
    ogRiver:ref('Canonized on the Kuskokwim: Orthodox faithful descend on Kwethluk for the glorification of St. Olga','Evan Erickson','KYUK, Bethel, 23 June 2025. Reporting and photographs by Katie Baldwin Basile. Written report and audio.','https://www.kyuk.org/arts-culture-community-features/2025-06-23/canonized-on-the-kuskokwim-orthodox-faithful-descend-on-kwethluk-for-the-glorification-of-st-olga'),
    ogWomen:ref('St. Olga’s legacy as healer told by the women who pray to her','Samantha Watson','KYUK, Bethel, 25 June 2025. Interviews in Kwethluk.','https://www.kyuk.org/arts-culture-community-features/2025-06-25/st-olgas-legacy-as-healer-told-by-the-women-who-pray-to-her'),
    ogHands:ref('Matushka Olga Michael: A Helper in Restoring the Work of God’s Hands','John Shimchick','Jacob’s Well, 1997. Reprinted in Wonder, Orthodox Church in America, 16 February 2012. Includes testimony about sexual abuse in childhood.','https://www.oca.org/wonder/matushka-olga-michael-a-helper-in-restoring-the-work-of-gods-hands-2-1'),
    ogMission:ref('Orthodox Alaska: A Theology of Mission',michael,'St Vladimir’s Seminary Press. 252 pp. ISBN 9780881410921.','https://svspress.com/orthodox-alaska/','Purchase'),
    ogHome:ref('Arrsamquq: Saint Olga of Alaska','Amber Schley Iragui','Illustrated by Diana-Elena Popescu. Ancient Faith Kids. Hardback, 32 pp. ISBN 9781968863159.','https://store.ancientfaith.com/arrsamquq-saint-olga-of-alaska/','Purchase'),
    ogService:ref(office,oca,'Full vigil rank, 27 October. Approved text for the feast, 2025. PDF, 18 pp.','https://www.oca.org/files/PDF/Music/Nasts/2025-0527-Service-StOlga.pdf','Free','English with passages in Yup’ik'),
    ogOfficial:ref('Liturgical Service Texts and Life of the Righteous Olga of Kwethluk Now Available',oca,'12 June 2025. Authorisation and purpose of the texts.','https://www.oca.org/news/headline-news/liturgical-service-texts-and-life-of-the-righteous-olga-of-kwethluk-now-available'),
    ogDecree:ref('Proclamation on the glorification of the righteous servant of God Matushka Olga','Holy Synod of Bishops of the Orthodox Church in America','Chicago, 8 November 2023. Includes Bishop Alexei’s petition. For the later change of feast see the subsequent decision of the Synod.','https://www.oca.org/fs/proclamation-glorification-righteous-matushka-olga'),
    ogReprint:ref('Saint Olga of Alaska','Editors and Kevin Wigglesworth','The Canadian Journal of Orthodox Christianity XIX.1 (winter 2024), pp. 91–105. Reprint with a new editorial note. PDF.','https://www.cjoc.ca/pdf/CJOC_XIX_I_1_St_Olga.pdf')
  },
  books:{
    'olga-life':{title:'Righteous Mother Olga of Kwethluk',by:oca,genre:'Life',scope:'Church Life and testimonies · about 2,400 words',art:'kwethluk',
      note:'Begin here for the Life approved by the Holy Synod. Look for the passage about Tabitha. It gives a woman sewing in Kwethluk a biblical neighbour across two thousand years. The pages after the funeral bring together accounts of healing. They include childhood and clerical abuse, loss of children and illness. For a shorter way in, meet [the family over tea](#/read/olga-tea).',
      editions:[['olg','The full English Life. The shorter visit begins at the second heading. Follow the guide for the whole text, including its close in prayer.']]},
    'olga-grandmother':{title:name,by:grandmother,genre:'Life',scope:'Family history · graduate thesis',
      note:'Start here for a longer study. A granddaughter went in search of a woman inadequately recorded in the printed history of her village. She interviewed four women who knew her maternal grandmother. In the abstract she asks what it meant for Olga to help people move between cultures as Western influence in Kwethluk increased.',
      editions:[['ogStudy','The university lists a PDF and gives the abstract and bibliographical details. The download may ask for browser verification, so I have used only the abstract. Look under Education, number 87, if requesting it from a library.']]},
    'olga-service':{title:office,by:oca,genre:'Prayer',scope:'Texts for the feast · 18 pages',
      note:'This is how a Church speaks to a woman whose funeral it remembers. Read the prayers slowly as a book, even if you have never been to a vigil. Watch for the elders, the keeping of food in summer and the hours at the needle in winter. There is hard reading here about abuse, infertility and the loss of a child.',
      editions:[['ogService','Read all the texts proper to Olga printed for the full vigil and the Eucharist. The fixed parts of worship are assumed. The last page explains the shorter observance usual outside Alaska.']]},
    'orthodox-alaska':{title:'Orthodox Alaska: A Theology of Mission',by:michael,genre:'Commentary',scope:'Mission and local history · 252 pages',
      note:'For the larger question of what it means for land and people to be made holy. A priest who worked in Alaska argues for a Christian understanding of mission from within Alaskan life. Try the account of the river at Olga’s funeral which John Shimchick quotes. Bring Skinner’s question about Western influence to this book.',
      editions:[['ogMission','Publisher’s entry. This is a study of Orthodoxy in Alaska with a portrait of Olga. Shimchick identifies the passages on clothing and burial as pages 203 and 205 in his copy.']]},
    'arrsamquq':{title:'Arrsamquq: Saint Olga of Alaska',by:'Amber Schley Iragui',genre:'Life',scope:'Illustrated Life · 32 pages',
      note:'A short Life to share with a child. The publisher introduces Olga through fish, meals, mittens, the choir and the work of a midwife. Try keeping one question in reserve. Which of these jobs would a child at home be able to see?',
      editions:[['ogHome','The illustrated hardback for ages five to ten. The publisher gives a guide to the pronunciation of the title, introduces the artist and describes the book.']]}
  },
  guides:{'olga-life':through,'olga-service':officeGuide},
  extras:{
    'olga-tea':{person:'olga',title:'What a child at tea could tell',note:'Three relatives tell Evan Erickson about Olga. Stay a little with Atan’ Winkelman’s difficulty. What has happened to the woman who once gave her a ride on her back?',
      reading:{source:'ogRiver',span:'Kwethluk · three voices at the end of the report',minutes:2,anchor:field[2],cue:'After the second large group of photographs, read from Olga’s niece Bertha Howard to the last words of her daughter Helen Larson. Use the written account. Earlier captions mention childhood abuse and the remains of the dead.',references:[['ogService','The elders at Great Vespers · p. 5','page=5']]}},
    'olga-thaw':{person:'olga',title:'The mittens and the thaw',note:'Shimchick lets Michael Oleksa tell much of the story. Start with the reach of a pair of boots sent away to be raffled. At the burial consider how he understands the part taken by the earth itself.',
      reading:{source:'ogHands',span:'Opening three paragraphs · through the quotation from page 205',minutes:4,cue:'Read from the first paragraph through the one about the funeral, ending at the reference to page 205. Stop there. Further down this page is a detailed account from a survivor of sexual abuse in childhood.',references:[['ogMission','The wider argument in Oleksa’s book'],['acts9','The mourners at Joppa · Acts 9.36–42','52009036']]}},
    'olga-name':{person:'olga',title:'A baby on the riverbank',note:'A mother explains what she did at a grave while growing up in Kwethluk. Listen to the small distinction between asking someone to pray and the One to whom the prayer is made.',
      reading:{source:'ogWomen',span:'Arnashaq and her daughter · opening of the report',minutes:2,cue:'Read from the arrival by boat to just before the heading Officially a saint. Includes a difficult birth and care in a neonatal unit. There is material about violence and bereavement further down the page.'}},
    'olga-procession':{person:'olga',title:'Praying for Olga for the last time',note:'At a Christian burial a body is taken from the church to a grave. What sort of confidence could give a funeral procession a return journey?',
      reading:{source:'ogRiver',span:'From the cemetery to the church',minutes:3,anchor:webText('In the crumbling cemetery'),cue:'In the written report begin with the wooden coffin in the old cemetery. Look at the three photographs that follow Fr Vasily Fisher’s explanation. Read on until the pilgrims enter the church and the coffin is opened. Later captions mention childhood abuse.',references:[['ogDecree','The decision of the Synod in 2023'],['olgDate','The dates of the services and of the feast']]}},
    'olga-seasons':{person:'olga',title:'The hands that provided for winter',note:'One passage takes us round a whole year. The other begins with God taking flesh. What difference does it make to the meaning of a coat to read these passages together?',
      reading:{source:'ogService',span:'Page 10 · after the Gospel',minutes:3,anchor:'page=10',cue:'At the foot of the page read the Post-Gospel Sticheron, the verse after the Gospel, from beginning to end.',second:{source:'ogService',span:'Page 12 · Ode Four',anchor:'page=12',cue:'Read all of Ode Four, stopping at Ode Five. Watch what her hands supply and how the writer understands it.'}}},
    'olga-garment':{person:'olga',title:'Two garments at the Eucharist',note:'The baptised have put on Christ. A woman in a crowd reaches out to touch his clothes. How near can a person come to the body of Christ? These are the readings appointed for Olga at the Divine Liturgy.',
      reading:{source:'anGal',span:'Galatians 3.26–29',minutes:3,anchor:'56003026'+webText('For through faith you are all children'),cue:'Read from verse 26 through the promise at the end of the chapter. Notice the verb in verse 27.',second:{source:'nisibisMark',span:'Mark 5.24–34',anchor:'49005024'+webText('a large crowd followed him'),cue:'Start where the crowd presses in, and follow the woman through the word of peace Jesus addresses to her. Stop before the messengers arrive.'},references:[['ogService','The two readings named at the top of p. 18','page=18']]}}
  }
} satisfies Batch
