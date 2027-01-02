import {s,webText,type Batch} from './batch.ts'

const by='Ephrem the Syrian'
const person='ephrem'
const title='The Hymns on Faith'
const work='hymns-faith'
const imprint='Tr. Jeffrey T. Wickes. The Fathers of the Church 130. Washington, DC, The Catholic University of America Press.'
const ember=webText('To speak of the Eucharist')
const palm=webText('On a certain day a pearl')
export default {
  sources:{
    syPearl:s('The Pearl · Seven Hymns on the Faith',by,'Tr. J. B. Morris. Nicene and Post-Nicene Fathers, second series, vol. 13, 1898. Revised and edited for New Advent by Kevin Knight. Older selection.','https://www.newadvent.org/fathers/3705.htm','Free','English','2026-12-27'),
    syFaith:s(title,by,imprint+' Electronic edition, 2015. ISBN 9780813227368. Publisher’s description of the whole translation and the underlying text.','https://www.cuapress.org/9780813227368/the-hymns-on-faith/','Purchase','English','2026-12-27'),
    syFaithA:s('Hymns on Faith',by,imprint+' Paperback, 2017. ISBN 9780813230122.','https://www.cuapress.org/9780813230122/hymns-on-faith/','Purchase','English','2026-12-27'),
    syFaithB:s(title,by,imprint+' Hardback, 2015, xxi + 424 pp. ISBN 9780813227351. Bibliothèque nationale de France, notice FRBNF45386022. Catalogue entry.','https://catalogue.bnf.fr/ark%3A/12148/cb453860223','Free','French','2026-12-27'),
    syOregon:s('Hymns on Faith 81–85',by,'University of Oregon teaching text. For the number of the hymn and the divisions in the older English rendering.','https://pages.uoregon.edu/sshoemak/324/texts/ephrem_hymns_faith.htm','Free','English','2026-12-27')
  },
  books:{
    [work]:{by,title,genre:'Own words',scope:'87 hymns · selections freely available',
      note:'An entire theology of knowing can fit in the palm of a hand. Start with the little exchange between the eye and the pearl. Which side of a pearl is its face? Stay with that question when Ephrem begins to speak of the Son. In Hymn 3 of the shorter selection, the poet makes whitening an image of conversion. We can take seriously the Ethiopian disciple’s joy and refuse that association of colour and worth.',
      borrow:'For a sustained reading choose Wickes, working from Edmund Beck’s critical edition of the Syriac. Read the hymns as words to be sung among people who disagree, one hymn a day. For a short visit read the two extracts in Benedict XVI, then the whole of the first Pearl hymn in Morris.',
      editions:[
        ['syPearl','Seven hymns under one heading. The first, numbered 1 here, belongs near the end of the longer collection. Read section 1, the first five paragraphs.',palm],
        ['ephV','Two short extracts within Benedict XVI’s teaching on Ephrem. De Fide 10.8–10 and On the Pearl 1.2–3.',ember],
        ['syOregon','For the numbering compare 81, starting at the palm of the hand. This teaching text has five hymns.'],
        ['syFaith','Wickes in electronic form. Choose this for the entire collection in English and an introduction.'],
        ['syFaithA','Wickes in paperback. The 2017 reissue to look for in print.'],
        ['syFaithB','French catalogue entry for the 2015 hardback. Use its ISBN when requesting a copy.']
      ]}
  },
  extras:{
    'ephrem-ember':{person,title:'What a seraph could not do',
      reading:{work,source:'ephV',minutes:3,anchor:ember,span:'De Fide 10.8–10 and On the Pearl 1.2–3',
        cue:'In the general audience begin at Benedict’s introduction to Ephrem’s two images of the Eucharist. Read both extracts. Stop at the indivisibility of the truth.'},
      note:'Begin with what a human mouth can do. Then open the hand. What is the difference between receiving Christ and claiming to have comprehended him? In [a boy’s vision](#/read/telneshe-2) something like a pearl is placed in his mouth. In [the visit of Bas](#/read/telneshe-9) a translator finds a coal.'},
    'ephrem-palm':{person,title:'How many faces?',
      reading:{work,source:'syPearl',minutes:2,anchor:palm,span:'The Pearl · Hymn 1, section 1',
        cue:'Begin with the day the poet takes up the pearl. Stop after the last things seen in it, before the comparison with the ark in section 2.'},
      note:'What has actually changed when he turns it in his hand? The poem can keep finding new things to see in a pearl and still say the first thing it said about the Son.'}
  }
} satisfies Batch
