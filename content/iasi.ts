import {s, webText, type Batch} from './batch.ts'

const k='blandina-iasi', b='blondina', v='veniamin', h='parascheva', e='blandinaLeeds', t='blandinaSouth'
const dream='blondinaOriginal', bio='veniaminOriginal', c='iasiCathedral'
const book='Suferințele Mamei Blondina, o martiră a Siberiei'
const bishop='Veniamin, Bishop of Southern Bessarabia'
const study='Repere biografice din viața Cuvioasei Blandina Gobjilă'
const hymn='Acatistul Sfintei Cuvioase Parascheva'
const chapter='Intr-o noapte am visat ca la gemuletul'
const full='În memoriile ei, amintește de atitudinea'
const address='Preacinstită fecioară, către tine am năzuit'
const note='The volume uses the spelling Blondina.'
const own='Blondina Gobjilă'
const life='St Blandina the Confessor of Iași'

export default {
  sources:{
    [dream]:s('The sufferings of Mother Blondina',own,'Prison memoir. Short extract in the description of the Sihăstria edition, Egumenița. Romanian without accents.','https://www.egumenita.ro/produse/detalii/6124-suferintele-mamei-blondina-o-martira-a-siberiei','Free','Romanian'),
    blondinaShop:s(book,own+' and others','Editura Mănăstirea Sihăstria, 2010, 168 pp. ISBN 9786068217048. Sf. Mina’s record, out of stock when checked.','https://magazin.editurasfmina.ro/produs/suferintele-mamei-blondina-o-martira-a-siberiei/','Uncertain','Romanian'),
    blondinaIntro:s(book,'Editorial and witness material','Agapis bookshop, description. Read the handover to the memoir and, after the break, another voice. The edition is unspecified.','https://www.edituraagapis.ro/cumpara/suferintele-mamei-blondina-o-martira-a-siberiei-459','Preview','Romanian'),
    [bio]:s(study,bishop,'Biserica Ortodoxă Română 1/2026, pp. 234–253. Scanned pages. English summary at the end.','https://www.revistabor.ro/wp-content/uploads/Repere-biografice-PS-Veniamin-Ep-Basarabiei-de-Sud.pdf','Free','Romanian with English summary'),
    [t]:s('Blandina Gobjilă răsărită din pământul sfânt al Basarabiei',bishop,'Longer web title. Version on the diocesan site with notes and searchable text. Allow for irregular spacing.','https://episcopiabasarabieidesud.md/articol/311','Free','Romanian'),
    [e]:s(life,'Fr Ciprian Petru Nedelcu','Romanian Orthodox Archdiocese of Great Britain and Northern Ireland. Pastoral portrait in eight short sections.','https://roarch.org.uk/st-blandina-the-confessor-of-iasi/'),
    iasiProclaim:s('O zi sub semnul sfințeniei','Metropolis of Moldavia and Bukovina','Archdiocese of Iași. Report of the general proclamation on 6 February 2026, with a list of commemorations.','https://mmb.ro/o-zi-sub-semnul-sfinteniei-6-sfinte-din-arhiepiscopia-iasilor-proclamate-oficial-pe-6-februarie','Free','Romanian'),
    [c]:s(hymn,'Metropolitan Cathedral, Iași','Full hymn as now given on the cathedral website. No claim that the wording is identical to the printing in the story.','https://catedralamitropolitanaiasi.mmb.ro/acatistul-sfintei-cuvioase-parascheva-0','Free','Romanian')
  },
  art:{
    [c]:{file:'blaPic.jpg',size:[1600,1200],title:'The Metropolitan Cathedral, Iași',maker:'Josep Renalias (Lohen11)',date:'24 July 2021',collection:'Wikimedia Commons',url:'https://commons.wikimedia.org/wiki/File:Catedral_metropolitana_de_Ia%C8%99i-Interior.jpg',licence:'CC BY 4.0 · resized',licenceUrl:'https://creativecommons.org/licenses/by/4.0/',checked:'2026-12-26',alt:'People standing in small groups below the great blue and gold arches. Two large painted figures face us at the foot of the pillars.'}
  },
  books:{
    [b]:{title:book,by:own+' and others',genre:'Own words',scope:'A prison memoir set among other voices · The sufferings of Mother Blondina, a martyr of Siberia',art:c,
      note:'Ask for the third edition, Sihăstria, 2010. Bishop Veniamin used it, and you can compare his third person with her first in the little window scene. Start with the last lines of the introduction about her marriage. Look for the change of narrator and watch for it again when another woman recalls a conversation in her kitchen. The word “martyr” in the title is used more widely than in the Church’s formal commemoration.',
      editions:[['blondinaShop',note+' Use the ISBN for a library enquiry. No complete English edition verified.'],[dream,'The bookshop gives two paragraphs beginning with the dream at Kazan.',webText(chapter)],['blondinaIntro','Under Descriere, the introduction signals the change of speaker. It also mentions an account of her namesake.'],[bio,'For the edition statement see note 1 on the opening page.']]},
    [v]:{title:study,by:bishop,genre:'Life',scope:'Biographical study with archive references · 20 pages including the summary',
      note:'First read the arrest and sentence with the notes open. In the account of her later years, watch the change of evidence. How does a household recollection come to count as testimony to a person’s sanctity? End at the conclusion about her commemoration.',
      editions:[[bio,'Choose the journal for page references. The insistence on the full hymn is on p. 246.','page=13'],[t,'For copying a search term, use this closely related diocesan version. Note 10 explains the bucket.']]},
    [h]:{title:hymn,by:'Romanian Orthodox prayer',genre:'Prayer',scope:'Akathist to St Parascheva · today’s cathedral text',
      note:'Watch the pronouns change as you move from Icos 1 through Condac 2. The singers address Parascheva. Then, together, they ask God to strengthen their hearts. Carry on through Condac 13 and the return to the beginning. The last prayer turns again to God.',
      editions:[[c,'Begin at Troparul or go to Icos 2 for a sequence that includes strangers, the persecuted and widows.',webText(address)]]}
  },
  extras:{
    'iasi-choir':{person:k,title:'Where to sit at dinner',note:'Read the end of the paragraph about the baptisms twice. Which people are free to tell us what happened? Who is missing from this account?',reading:{source:e,span:'III and IV',anchor:webText('In June 1940 Bessarabia was occupied'),minutes:4,cue:'Read from the Soviet occupation through the end of IV. Stay long enough to find out who comes to Siberia of her own accord.'}},
    'iasi-hymn':{person:k,title:'Who may shorten a prayer?',note:'I hear her asking the publisher to leave a decision with the person praying. What if someone else thinks the long version will put you off?',reading:{source:bio,span:'p. 246 · the request to Iustin',anchor:'page=13',minutes:2,cue:'One clause of reported speech. In the scan find the paragraph beginning În memoriile ei. Then look for Bucură-te in the hymn.',local:['veniamin',0,0],
      second:{source:c,span:'Icos 2',anchor:webText(address),cue:'Bucură-te means “Rejoice”. Listen for the recurrence of the word through to the name Parascheva. Stop before Condac 3.'}}}
  },
  people:[{
    id:k,name:'Blandina of Iași',aliases:['Blandina Gobjilă','Mama Blondina','Blondina Popovici','Blondina Gobjilă','Blandina the Confessor','Sfânta Mărturisitoare Blandina de la Iași','Blandina of Jassy'],dates:'1906–1971',place:'Bessarabia, Kazan, Siberia and Iași, Romania',region:'Eastern Europe',century:20,setting:'Eastern Orthodox',
    states:['Teacher','Wife','Mother','Widow','Prisoner','Translator'],themes:['Dreams','Prayer','Intercession','Persecution','Exile','Family','Work','Icons'],art:c,extended:true,
    recognition:[['Eastern Orthodox','iasiProclaim','Romanian Orthodox Church · Blandina the Confessor of Iași, 24 May. Synod decision in July 2025, general proclamation in February 2026.']],
    discovery:'The schoolteacher who cleaned the icons in Iași also translated prayers. She had quite definite views about what an editor may leave out.',
    title:'At the little window',
    scene:'Blandina and her cousin volunteer to take out the slop bucket at Kazan. It gets them out of the cell. That is how she learns that her husband is in the same prison.',
    question:'When Christ appears at the window in her dream, which of them needs help?',
    reading:{source:dream,span:'Kazan · two fragments',anchor:webText(chapter),local:['blondina',0,0],minutes:2,cue:'Read what she wants to do with her hands, then the first words about waking up. Compare the paragraph on the dream in the English account.',
      second:{source:e,span:'III · the cell at Kazan',anchor:webText('Her first prison was in Kazan'),cue:'Read from the bucket to the end of the dream. The priest includes the words she hears. What has fallen out of the story?'}},

    sections:[
      ['Why the blood matters',
       'You can tell this story in full, down to the words spoken by Jesus, and still miss the movement towards him. Fr Ciprian, writing for a Romanian congregation abroad, wants us to hear the answer of Christ. I am held up for a long time by what Blandina wants to do before he speaks.',
       'Her husband Gheorghe has been beaten. Through a break in a wall he manages to give her a message for their son. His death in 1943 reaches her as news. There is so much a wife cannot do for him. And here in the dream the blood will keep coming every time Jesus moves his head.',
       'Christians believe that the Son of God took flesh capable of being hurt. Here the claim goes a little further. Even in the act of bringing comfort to a prisoner, Christ gives her occasion to pity him. She can do something as a free person, even if it is only to want to go to him. This is how I read a dream she remembered through years of detention. I cannot tell you where dreams come from.'],
      ['The hymn book she could carry',
       'She had stood in for the chanter in her father’s church in Bessarabia. She became a teacher, married an agronomist in 1926 and had a son. After the Soviet occupation, both parents were arrested in 1941. They had wanted to leave for Romania.',
       'In the camp at Orlovo Rozovo she tried to sit near the nuns at meals. It was worth getting a place there because of what came afterwards. They spent the rest period in prayer and song. She learnt by heart their long hymns to Christ, to his mother and to St Nicholas. In one of these hymns, called an akathist, a great many different things can be said to one person. After the first few lines even someone listening for the first time can join in the repeated greeting.',
       'When the eight years of imprisonment ended in 1949 she still had to live in Siberia. Her mother Serafima came to live with her. Together they took in a priest under the same restriction. Her mother died there in 1955.'],
      ['Two rooms',
       'The letter from her son asking for evidence that she was alive meant she might at last be able to go to him. Release came in 1956, her Romanian passport in 1957. After about a year under one roof came a demand that she choose between living with him and going to church. We have the story from her side. Fr Ciprian mentions the risk to her son’s employment.',
       'She lost her home. A woman who noticed her crying in church helped her find another, with the Stoleriu family. Their son Mircea remembered that when Blandina’s daughter-in-law came to stay, she had Blandina’s room. Blandina slept in the kitchen.',
       'It would be easy for a visitor to arrange this as a little triumph of forgiveness. Think of the other way round. What must it have been like to need a bed in the house of the people who took your mother-in-law in? I wish we could hear the other woman here. In the bishop’s account Blandina prayed for the two of them to be able to live together.'],
      ['What an editor can take away',
       'At the cathedral she cleaned the icons. She also worked from a large Russian collection of akathists, making gifts to priests of Romanian translations for their particular churches. When the hymn to Parascheva appeared in a shortened form she took the matter to the metropolitan. Bishop Veniamin says the printing was withdrawn.',
       'Look down the greetings in the second long stanza as the cathedral gives it now. A stranger comes into view. Then a persecuted person. Then a widow. Take away one of those lines to shorten the service and the woman who came in this morning may have lost the only place in it where she could recognise herself.',
       'Blandina died on 24 May 1971. Her Church calls her a confessor, someone who kept faith under pressure. I like to think of her pressing the case for another person to have the freedom to stop reading.']
    ],
    response:'Look for the line you would miss if someone shortened a familiar prayer. You might pray just that line for a person who has lost a home.',
    evidence:[
      [dream,'The wish to wipe the wounds is in the first paragraph of the extract. The second begins with her account of waking.',webText(chapter)],
      [t,'Kazan and the conversation through the wall. Notes 6–11 identify documents in the case file and explain the prison word.',webText('În Kazani, mama Blandina')],
      [e,'III. Compare the English telling of the dream with the preceding paragraph. Veniamin places her at Bender before Kazan.',webText('The Kazan cell is also the setting')],
      [e,'II–V. Compare the marriage date with Veniamin. The year agrees, the month does not. The two accounts also differ on her son’s name and on the place of reunion.',webText('She was born on 24 February 1906')],
      [t,'The quotation on songs after meals names the three akathists. Later, the order about residence and the arrival of her mother.',webText('din regiunea Kemerovo au fost aduse')],
      [t,'The Stoleriu family’s recollection of the sleeping arrangements. Read from the prayer for her daughter-in-law.',webText('Ea s-a rugat')],
      [e,'V–VI. The employment risk is the priest’s explanation. I would leave open the question of how his mother’s prayers and the fortunes of his job were related.',webText('They moved to Iași')],
      [bio,'p. 246 and notes 17–18. Veniamin names the witness and explains where the collection of hymns came from.','page=13'],
      [t,'The conversation with Metropolitan Iustin. A report by the bishop, not a transcript.',webText(full)],
      [c,'Icos 2. The successive greetings are in the present cathedral text. We do not know which lines were removed.',webText(address)]
    ],
    books:[b,v,h],deeper:[b,'Go on to the camp and listen for the hymns. In English you can follow her right through to the household at Iași in Fr Ciprian’s account.','iasi-choir'],
    next:['blandina','Her namesake in Lyon. Other prisoners watch her and think they see Christ. Whose body is in danger there?']
  }]
} satisfies Batch
