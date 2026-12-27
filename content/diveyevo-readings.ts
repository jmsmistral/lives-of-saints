import {s,type Batch} from './batch.ts'
import type {Access,Reading} from './model.ts'

const house='Holy Trinity Saint Seraphim-Diveyevo Monastery'
const editor='Seraphim Chichagov, compiler'
const pavlovich='Priest Georgy Pavlovich'
const step='Valentin A. Stepashkin'
const three='Жития преподобных Александры, Марфы и Елены Дивеевских'
const service='Служба преподобным Александре, Марфе и Елене Дивеевским'
const mothers='Жизнеописание первоосновательницы Дивеевской обители матушки Александры и начальствовавших после нее сестер'
const martha='Великая раба Божия, отроковица Мария, в схиме Марфа'
const byMartha='Ivan Kuzmich Kondratyev'
const svn='New Liturgical Texts · Moscow Patriarchate'
const record=(title:string,by:string,edition:string,url:string,access:Access='Free',language='Russian')=>
  s(title,by,edition,url,access,language,'2026-12-27')
const office=(title:string,day:string,approval:string,url:string)=>record(title,svn,
  day+' as printed. Approved by the Holy Synod of the Russian Orthodox Church, '+approval+'.',url,'Free','Church Slavonic')
const bible=(title:string,path:string)=>record(title,'New American Bible, Revised Edition',
  'United States Conference of Catholic Bishops.','https://bible.usccb.org/bible/'+path,'Free','English')
const printed=(a:number,b:number,filePage:number,span:string,minutes:number,cue:string,lead:string):Reading=>({
  source:'diveScan',local:['diveyevo',a,b],anchor:'page='+filePage,span,minutes,cue,lead
})

export default {
  sources:{
    dvCL:record('Летопись Серафимо-Дивеевского монастыря · 2015',editor,
      'Diveyevo, 2015, 640 pp. The monastery gives the opening 32 pages. See the note about the 1896 edition on the first page of the file.','https://diveevo-monastyr.ru/wp-content/uploads/2018/03/letopis.pdf','Preview'),
    dvStep:record('Уточнение фактов жизнеописания преподобного Серафима Саровского по архивным материалам',step,
      'An examination of archival evidence for the chronology of Seraphim’s Life. Author identified with the museum in Sarov. On the Lyskovo diocese website, in the section before notes 41–45.','https://old.lyskovskaya-eparhya.ru/stepachkin-v-a-serafim-sarovskii-v-chatkah/'),
    dvES:record('Серафим · Sarov',step,'Orthodox Encyclopedia 62, pp. 511–535, with other contributors on the images. Web publication 5 December 2025. In the biographical section, look for the reference to Alexandra and file 238, f. 13v.','https://pravenc.ru/text/2662440.html?reader=1'),
    dvECom:record('Серафимов Дивеевский во имя Святой Троицы женский монастырь',pavlovich,
      'Orthodox Encyclopedia 62, pp. 597–614. Web publication 14 December 2025. A history of the community with references to archives, including two accounts of the work of the women.','https://www.pravenc.ru/text/2662548.html'),
    dvEA:record('Александра Дивеевская','N. N. Krasheninnikova','Orthodox Encyclopedia 1, pp. 545–546. The older entry, published online 7 November 2007. The opening section is especially interesting on the estates.','https://www.pravenc.ru/text/64434.html?reader=1'),
    dvEM:record('Марфа · Милюкова',pavlovich,'Orthodox Encyclopedia 44, pp. 232–234. Web publication 21 April 2021. The article lists parish records including a birth register and the register for Diveyevo in 1829.','https://pravenc.ru/text/2562492.html'),
    dvEE:record('Елена · Мантурова',pavlovich,'Orthodox Encyclopedia 18, pp. 299–301, with a section on the images signed Э. П. И. Web publication 27 May 2009. See the first paragraph on the makers of her Life and the fate of the manuscript.','https://www.pravenc.ru/text/189741.html'),
    dvPref:record(three,house,'Lives of the Venerable Alexandra, Martha and Elena of Diveyevo. Diveyevo, 2020, 168 pp. ISBN 978-5-93528-045-1. Full illustrated text from the monastery. Add four to the printed page for the PDF. Contents on file p. 171, credits on 172.','https://diveevo-monastyr.ru/wp-content/uploads/2020/12/%D0%96%D0%B8%D1%82%D0%B8%D1%8F-%D0%BF%D1%80%D0%B5%D0%BF.-%D0%B6%D0%B5%D0%BD-%D0%94%D0%B8%D0%B2%D0%B5%D0%B5%D0%B2%D1%81%D0%BA%D0%B8%D1%85.pdf'),
    dvBookAlex:record(mothers,'The sisters of Diveyevo','The foundress Mother Alexandra and the sisters who governed after her. Diveyevo, 2016, 272 pp. ISBN 978-5-7493-1865-4. Monastery shop record under Описание. The date and description belong to this edition.','https://diveevo-lavka.ru/catalog/knigi-i-poligrafiya/zhitiya-svyatykh-i-podvizhnikov-blagochestiya/9322/','Purchase'),
    dvSistrs:record('История Серафимо-Дивеевского монастыря и его игумения Мария (Ушакова)',house,
      'History of the monastery and its abbess Maria (Ushakova). The monastery’s sample, printed pp. 7–27. On p. 8 it describes three editions of materials from the archive. On p. 12 compare the last paragraph with note 6.','https://diveevo-monastyr.ru/wp-content/uploads/2021/11/%D0%96%D0%B8%D0%B7%D0%BD%D0%B5%D0%BE%D0%BF%D0%B8%D1%81%D0%B0%D0%BD%D0%B8%D0%B5.pdf','Preview'),
    dvRsl2:record(martha,byMartha,'Subtitle from the record · Постриг и схиму приняла от преподобного Серафима, чудотворца Саровского. I. A. Morozov, 1906, 36 pp. Russian State Library record 004483739. Choose Читать for the free viewer.','https://search.rsl.ru/ru/record/01004483739','Uncertain'),
    dvPrayer:record(service,'The sisters of Diveyevo','Service for the three women at the Synaxis on 14 June, as headed. Holy Synod of the Russian Orthodox Church, 8 December 2020, minute 99. '+svn+'.','https://nbt.rop.ru/?q=texts%2Fsluzhba%2F548','Free','Church Slavonic'),
    dvPrayerA:office('Служба преподобной Александре Дивеевской','13 June','9 July 2019, minute 82','https://nbt.rop.ru/?q=texts%2Fsluzhba%2F469'),
    dvPrayerM:office('Служба преподобной Марфе Дивеевской','21 August','24 September 2021, minute 67','https://nbt.rop.ru/texts/sluzhba/567'),
    dvPrayerE:office('Служба преподобной Елене Дивеевской','28 May','8 December 2020, minute 99','https://nbt.rop.ru/texts/sluzhba/549'),
    dvServe:record('A service for Alexandra, Martha and Elena',house,
      'The monastery’s account of the composition and approval of the common service.','https://diveevo-monastyr.ru/en/news/vpervye-izdana-sluzhba-prepodobnym-aleksandre-marfe-i-elene-diveevskim/','Free','English'),
    dvCap:record('Головной убор «Сорока»','Russian Museum of Ethnography',
      'РЭМ 5500-123. A woman’s headdress, Ryazan province, second third of the nineteenth century. An example of the form from a later period.','https://collection.ethnomuseum.ru/entity/OBJECT/267843'),
    dvUnits:record('Bread and Salt · Note on units','R. E. F. Smith and David Christian','A Social and Economic History of Food and Drink in Russia. Cambridge University Press, front matter, p. xvi, weight and length.','https://assets.cambridge.org/97805210/89630/frontmatter/9780521089630_frontmatter.pdf','Preview','English'),
    dvGen:bible('Genesis 2','genesis/2'),
    dvLuke:bible('Luke 20','luke/20'),
    dvMatt:bible('Matthew 7','matthew/7'),
    dvJames:bible('James 5','james/5')
  },
  books:{
    'diveyevo-women':{title:'Lives of Alexandra, Martha and Elena of Diveyevo · '+three,subtitleLang:'ru',by:house,genre:'Life',art:'sisters',scope:'Three Lives · 168 pages · illustrated',
      note:'The first woman dies before the other two are born. How do the sisters of a much later generation come to think of all three as their mothers? Read the preface, then one Life to its close. The book goes on to include the recovery of the bodies and accounts of answers to prayer. Pay attention to the point at which the sisters begin to say we.',
      editions:[['dvPref','My choice for a Russian reader who wants a sustained account of each woman and a sense of the places. Begin with the preface on p. 5. The Lives begin on pp. 9, 61 and 87. For the sources the editors name, see p. 166. Some of the testimony is shared with Chichagov.','page=9']]},
    'diveyevo-office':{title:'A service for the three women of Diveyevo · '+service,subtitleLang:'ru',by:'The sisters of Diveyevo',genre:'Prayer',art:'melgunova',scope:'A common service for 14 June · four opening hymns for a first reading',
      note:'How do you address someone you know chiefly from a book? The first four stanzas share out the praise, one for each woman and one for all three. Attend to the way the singers move between talking about the women and talking to them. The later petitions will make more sense if you have heard that change.',
      editions:[['dvPrayer','The common service. Start at Small Vespers. The first set of hymns, or stichera, is in the second tone. The final stanza has to fit heaven and earth into a single breath.'],
      ['dvServe','An English introduction from the community that composed the service.'],
      ['dvPrayerA','A separate service for Alexandra. Compare the question in the first hymn at Small Vespers with the one in the common service.'],
      ['dvPrayerE','A separate service for Elena. Read its first question about the woman’s gentle disposition after the account of the two readers in the church.'],
      ['dvPrayerM','A separate service for Martha. In the second hymn at Small Vespers the singers call her their mother. Compare the words her brother was to say at her grave.']]},
    'diveyevo-sisters':{title:'Mother Alexandra and the sisters who succeeded her · '+mothers,subtitleLang:'ru',by:'The sisters of Diveyevo',genre:'Testimony',art:'melgunova',scope:'A manuscript chronicle and short Lives · 272 pages',
      note:'For the first years of the community without Alexandra, follow the women who had to take her place. In the three Lives for the feast the women come together because the sisters pray to them. Here they come one after the other because someone had to be responsible for tomorrow’s dinner. Which of Alexandra’s decisions were the next superiors free to change?',
      editions:[['dvBookAlex','For a library request use the long title, date and ISBN in the monastery shop. Its description traces the material back to the manuscript chronicle drawn up by the sisters in the late nineteenth century and used by Chichagov. I have checked the description.'],
        ['dvSistrs','A different book, on Abbess Maria. The authors describe their sources, including the 2016 volume under a slightly different title, on p. 8. On p. 12 they give two dates for the foundress’s death.','page=2']]},
    'diveyevo-martha':{title:'The young Maria, Martha in the schema · '+martha,subtitleLang:'ru',by:byMartha,genre:'Life',art:'sisters',scope:'Martha of Diveyevo · a short separate Life · 36 pages',
      note:'Try this early book if you would like to follow just one of the girls who went to work at the mill. The subtitle announces the answer to a question the funeral story in the chronicle keeps in reserve. Who gave Maria the schema? Pavlovich cites this book alongside the chronicle. If you find a copy, compare the conversation with Ivan towards the end of Chapter XI of the chronicle. Does Ivan hear the same words three times, or does he stay for three hours?',
      editions:[['dvRsl2','The Russian State Library describes the 1906 printing as freely available in its viewer. Start with the record. The viewer may be unavailable. The description here rests on the title and catalogue details.'],['dvEM','Pavlovich names both the book and Chichagov’s chronicle as sources. Look at the parish records listed at the end of this article for a different kind of evidence.']]}
  },
  extras:{
    'alexandra-price':{person:'alexandra',title:'Who goes free?',reading:printed(0,1,46,'II · pp. 29–30 and 33–34',3,
      'On p. 29 begin with the decision about property and stop on p. 30 at the churches. Turn to p. 33, from the twenty years at the priest’s house to the embroidery on p. 34.',
      'The foundress of Diveyevo had a daughter who died in childhood. The chronicler takes her from the administration of her estates to another woman’s kitchen. Two passages, with several pages on the church and the monks of Sarov between them.'),
      note:'How much power would it take to make the first transaction a kindness? Compare what the peasants in the two passages are said to have chosen for themselves. Then take the question of who pays whom to [the refectory at Sarov](#/read/alexandra-earn).'},
    'alexandra-earn':{person:'alexandra',title:'Flesh of whose flesh?',reading:printed(2,2,57,'II · p. 40',2,
      'Start after the list of the women, with the way Mother Alexandra lived. Read to the statement that each earned her keep from the brethren.',
      'On land near the Kazan church Alexandra has built three cells. Beside her the writer names Evdokia, the priest’s goddaughter, and three other women. Listen for the word he chooses for the relationship between the two houses.'),
      note:'Is it possible to put a price on the work here? The sisters earn their keep and the monks send their dinner. Where does a transaction become the recognition of kin? In the [account of her death](#/read/alexandra-gold) the sums are very large indeed.'},
    'alexandra-gold':{person:'alexandra',title:'Two little bags and two sacks',reading:printed(3,3,70,'III · pp. 53–54',4,
      'From the journey in June 1789, high on p. 53, through the burial and the departure on foot on p. 54. Keep that first date in view.',
      'Three monks are on their way to a funeral. The chronicle will bring them back for another. Listen for the one promise the superior of Sarov feels unable to make.'),
      note:'The treasurer is in the room, or at least on the journey. We hear the sum from a young woman. How sure is she about what the other women would have been able to do with it? Can we even be certain whose judgement that is?'},
    'martha-oak':{person:'martha',title:'For the hands and for the altar',reading:printed(4,4,274,'XI · p. 253',2,
      'From the offer of the coffin to the weight of the white candles. Stop before the account of the burial clothes.',
      'One Praskovya here is Maria’s sister. Akulina is the woman who went with her to fetch the coffin. The priest who sends them home with it gives Maria a name they had not expected to hear.'),
      note:'There are two reckonings here, one of kinship, one of the cost of a funeral. How far does the circle of people given a share in this death extend? When [Maria’s brother comes](#/read/martha-names), Seraphim takes a very long time to answer him.'},
    'martha-names':{person:'martha',title:'Who is to remember whom?',reading:printed(5,6,275,'XI · pp. 254–255',3,
      'Start at the arrival of Ivan in the middle of p. 254. Stop after the instruction to Xenia at the head of p. 255.',
      'Maria has died. Her sister Praskovya is ill and her brother goes to see Fr Seraphim. Xenia keeps a list of names for prayer. Notice the different things the priest asks the two visitors to do.'),
      note:'At the grave a man is to say “us”. Has the priest put himself into the prayer he has just given Ivan? The [service of the three women](#/read/martha-singers) lets a whole congregation speak in that plural.'},
    'martha-stones':{person:'martha',title:'Three houses away',reading:printed(7,7,276,'XI · p. 255',2,
      'In the lower half of the page take the testimony of Maria Illarionovna through the reference to notebook 1. Stop before Ustinya Ivanovna.',
      'Both women are called Maria. Meletina, the speaker, tells us what a priest once told her about her neighbour, known in the community as Martha. Hear whom he turns to at the end.'),
      note:'Even the diminutives carry a little of the difficulty of this story. To a sick girl or a girl at risk of illness, does “nobody will be glad of us” sound like concern, a threat or the memory of a very real fear? Set the line beside the reception [another sick woman](#/read/elena-garden) found in Elena’s cell.'},
    'elena-psalms':{person:'elena',title:'A sigh beside her',reading:printed(8,10,298,'XII · pp. 277–278',4,
      'From the consecration of the churches halfway down p. 277 through Seraphim’s ruling on p. 278. Stop at the names of the informants.',
      'There is more here than the account of Xenia falling asleep. The chronicle goes on to describe several frightening experiences in the church. You can move from the first part to the closing lines about Seraphim.'),
      note:'At the end of her watch Xenia lets Elena sleep a little longer. Only a candle goes out. How is the reader to understand this small mercy in an account which makes the hours of wakefulness so important?'},
    'elena-garden':{person:'elena',title:'A garden held in common',reading:printed(11,11,414,'XVII · p. 393',2,
      'From Elena’s fears for the life of Fr Seraphim to the end of the promise about the garden. Stop before her brother falls ill.',
      'Ustinya lives with Elena. The chronicler calls her first a servant, then a serf. Listen to her account of the space she takes up in the room.'),
      note:'If heaven is the place where the truth about possession becomes plain, what can the sick woman already see that the owner of the room might struggle to recognise? Go back to the [foundress disposing of her property](#/read/alexandra-price). The garden looks different after that reckoning.'},
    'elena-threshold':{person:'elena',title:'Before she crossed the threshold',reading:printed(12,12,414,'XVII · pp. 393–394',3,
      'From the onset of Mikhail’s illness at the foot of p. 393 through Elena taking to her bed on p. 394. Stop before the dream.',
      'The elder asks a woman to die for her brother. No one owes such obedience. You can leave this account aside. If you do read it, attend to the few words in which the teller hesitates over Elena’s state of mind.'),
      note:'Two people give the elder a piece of information. Her brother needs help. She is afraid. Which need is left unresolved when the story breaks off at the bedside? Compare the very different answer he gave her [about the nights in church](#/read/elena-psalms).'},
    'martha-singers':{person:'martha',title:'Four questions at Vespers',
      reading:{source:'dvPrayer',span:'Small Vespers · first four stichera',minutes:4,
        cue:'At НА МА́ЛЕЙ ВЕЧЕ́РНИ begin with the first stanza in tone 2. Read the four in order. Stop before Сла́ва, the change to tone 3. First Alexandra, then Martha, then Elena, then all three. Each opens with a question about the adequacy of the singers’ praise.',
        references:[['dvServe','The sisters on the composition of the service'],['dvPrayerM','Small Vespers for Martha alone · compare the second stanza']]},
      note:'In the second stanza the woman remembered for keeping silence is also the elder’s partner in conversation. In the fourth the three stand before God in heaven and remain with the community on earth in the spirit of love. What kind of presence could those two verbs describe? Try [the two instructions about Martha](#/read/martha-names) in English.'},
    'alexandra-roof':{person:'alexandra',title:'The weight of a roof',
      reading:{source:'dvPref',span:'Preface · pp. 5–7',minutes:6,anchor:'page=9',
        cue:'Begin at the heading Предисловие on file p. 9. Keep going through the comparison with Abraham and the two young women. Stop with Matthew 7 on printed p. 7. At the foot of that page, count the supports for the roof.',
        references:[['dvMatt','Matthew 7.24–25','48007024'],['dvPref','Names of the sisters who prepared the book','page=172']]},
      note:'A fourth support has to be as tall as the others. Notice whom the editors mean by that fourth. What is asked of a woman when her community begins to write the lives of its dead? Read [one of the scenes the sisters inherited](#/read/alexandra-gold) in English.'}
  }
} satisfies Batch
