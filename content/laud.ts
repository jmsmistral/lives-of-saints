import {pdfDownload, s,type Batch} from './batch.ts'

const english='English and Middle English'
const title='The South English Legendary'
const author='Anonymous · Oxford, Bodleian Library, Laud Misc. 108'
const horst='The Early South-English Legendary, or Lives of Saints'
const teams='Saints’ Lives in Middle English Collections'
const editors='E. Gordon Whatley with Anne B. Thompson and Robert K. Upchurch, eds.'
const series='Medieval Institute Publications for TEAMS, Kalamazoo, 2004.'
const entry=(title:string,by:string,description:string,url:string,language=english)=>
  s(title,by,description,url,'Free',language,'2026-12-27')
const work='south-english'

export default {
  sources:{
    selLaud:entry(horst,author,'Vol. I, MS Laud 108. Ed. Carl Horstmann, Early English Text Society, N. Trübner, London, 1887. No. 32, Brigid, pp. 192–193. No. 34, Scholastica, pp. 197–199. In this Internet Archive PDF add 60 to the printed page number. About 19 MB.','https://archive.org/download/TheEarlySouthEnglishLegendary/TheEarlySouthEnglishLegendary.pdf'),
    selIA:entry(horst,'Carl Horstmann, ed.','Internet Archive record, contents and Public Domain Mark. The contents give the feast dates. The PDF starts before the printed pagination.','https://archive.org/details/TheEarlySouthEnglishLegendary'),
    selMets:pdfDownload(entry(teams,editors,series+' PDF from the Middle English Texts Series, about 18 MB. Scholastica, part V(b), introduction, text and notes, pp. 199–212, in the PDF 200–213. The text itself begins on PDF p. 208.','https://mets-api-prd.nyc3.digitaloceanspaces.com/store/edition/097eea42-1db6-4c11-aebf-9f989ec2ce41/downloadable_version/bdf878e104469c0c76149a01c0ec5765.pdf')),
    selAsh:entry('The Life of St. Scholastica · '+title,editors,teams+'. '+series+' From Oxford, Bodleian Library, Ashmole 43, ff. 23v–24r. Web edition with glosses. Access can depend on the browser, see also the PDF.','https://metseditions.org/read/18AdlL8AuDdvLU9lZDhzPe4I5y4wzqNEY'),
    selLankin:entry('Shaping the World · The Geographies of Oxford, Bodleian Library, MS Laud Misc. 108','Andrea Allison Lankin','University of California, Berkeley, doctoral dissertation, 2011. See the Short Life of Brigid in chapter 5, especially pp. 117–120. PDF at eScholarship. You may see a browser check.','https://escholarship.org/content/qt5ft5w7hw/qt5ft5w7hw_noSplash_5ec017c36377c572694ce3031fb04253.pdf?t=otc2qp','English'),
    selNott:entry('Fragment of the Life of St Bridget (Brigid) · WLC/LM/38','University of Nottingham, Manuscripts and Special Collections','The Religious Life, Document 1. The mother of Brigid in a different telling. See the transcription and the English rendering below the photograph.','https://www.nottingham.ac.uk/manuscriptsandspecialcollections/learning/medievalwomen/theme11/thereligiouslife.aspx'),
    selDict:entry('A Concise Dictionary of Middle English','A. L. Mayhew and Walter W. Skeat','Clarendon Press, Oxford, 1888. Project Gutenberg 10625. Find Mesel, noun, for comparison.','https://www.gutenberg.org/files/10625/10625-h/10625-h.htm')
  },
  books:{
    [work]:{title,by:'Anonymous · a collection in Middle English',genre:'Life',scope:'Two complete verse Lives from Laud Misc. 108 · the early collection at the link',
      note:'The two women here are more than neighbours in a book for February. Whoever made these poems had a feeling for the weather. Read on to see what happens to the rain Brigid brings indoors on her clothes. In Scholastica’s story see how long it takes the poet to dismiss a whole storm.',
      borrow:'For an introduction with help on the page choose Whatley and his colleagues. They give you Scholastica beside Benedict in a different version with short explanations in the margin. For both the women here, and much else including Francis of Assisi and Mary of Egypt, go to Horstmann’s volume.',
      editions:[
        ['selLaud','The two Lives here are from this printing. Start at 32 and turn five pages for 34.','page=252'],
        ['selIA','The list of stories and their dates in the year.'],
        ['selMets','Open at the introduction to Scholastica. Compare the two tellings in the notes on pp. 210–212.','page=200'],
        ['selAsh','Try reading aloud in the web edition. For the storm begin at line 33.'],
        ['selNott','More of the mother’s story in another copy of the Legendary. Scroll down to the translation.']
      ]}
  },
  extras:{
    'scholastica-night':{person:'scholastica',title:'A very short night',note:'One telling of the story takes the trouble to say how the hours passed for both of them. Hear the woman’s reasons. Does her brother have anything as good to set against them?',
      reading:{work,source:'selLaud',span:'34 · Scholace · all 64 lines, pp. 197–199',anchor:'page=257',local:['laud',0,4],minutes:5,
        cue:'From the choice of life to the petition just before the heading about Patrick. Read lines 19–26 a second time after the last exchange.',
        lead:'An English audience several centuries later hears about a gathering which takes place a little differently each time someone tells the tale. In this telling you will hear what the two of them believe they may do. The fasting and keeping watch are part of the poet’s account of her upbringing. We know very little about how she was taught.',
        references:[['selMets','From a second manuscript, with marginal glosses · pp. 207–209','page=208']]}},
    'brigid-bride':{person:'brigid',title:'What is left in the dairy?',note:'A short English Life. The person who comes to look into the pots has a different claim on the young woman doing the work. What in the story surprises you the second time?',
      reading:{work,source:'selLaud',span:'32 · Bride · all 58 lines, pp. 192–193',anchor:'page=252',local:['laud',5,9],minutes:5,
        cue:'Start at number 32. Read through to the broken cup, the day in February and the little prayer just before Agatha’s story.',
        lead:'Here is what an English poet has made of Brigid several centuries after her time. Even the country she comes from may take you by surprise. Keep the [Irish account](#/read/brigid) beside it. When the milk runs low, who has a right to know why?',
        references:[['selLankin','Brigid and the geography of this book · pp. 117–120','page=129']]}}
  }
} satisfies Batch
