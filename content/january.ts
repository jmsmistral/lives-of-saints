import {s,type Batch} from './batch.ts'
import type {Citation} from './model.ts'

const day='2026-12-27'
const title='Menologion of Basil II'
const page=(n:number,url:string,where:string)=>s(title,'Byzantine calendar','Vatican Library, Vat. gr. 1613, p. '+n+', image '+(n+22)+'. '+where,url,'Free','Greek',day)
export default {
  sources:{
    njBook:s('Vat.gr.1613 · Menologium Basilii II','Vatican Library','Paleografia greca. See the curator’s account of the morning office, the dating of the manuscript and the names at the side.','https://spotlight.vatlib.it/it/greek-paleography/catalog/Vat_gr_1613','Free','Italian and Latin',day),
    njUrb:s('Menologium Graecorum · Pars secunda','Ed. Annibale Albani','Urbino, 1727. December to February. Greek on the right, Latin on the left. Add 12 to the printed number. PDF, about 12 MB.','https://archive.org/download/bub_gb_nOmkHy194oUC/bub_gb_nOmkHy194oUC.pdf','Free','Greek and Latin',day),
    njFour:page(294,'https://digi.vatlib.it/view/MSS_Vat.gr.1613/0316','The beginning of the entries for 4 January. The numeral is Δ.'),
    njZos:page(296,'https://digi.vatlib.it/view/MSS_Vat.gr.1613/0318','The name by the painting of Zosimus and Athanasius is in the right margin.'),
    njFive:page(298,'https://digi.vatlib.it/view/MSS_Vat.gr.1613/0320','The prophet Micah. The heading gives the date, 5 January.'),
    njSyn:page(297,'https://digi.vatlib.it/view/MSS_Vat.gr.1613/0319','The notice of Syncletica above the painting. Look for two little words in the left margin.'),
    njNaz:page(349,'https://digi.vatlib.it/view/MSS_Vat.gr.1613/0371','The text above Gregory’s portrait. Notice the short name to the left of the picture.')
  },
  extras:{
    'syncletica-page':{person:'syncletica',title:'How near could anyone come?',
      reading:{source:'njSyn',local:['january',0,0],minutes:2,span:'p. 297 · the notice above the portrait',
        lead:'A calendar of saints for the morning office in Byzantium. The writer has sixteen lines for Syncletica. By the end of the first eight she has turned away all her suitors. The last few describe the smell of a body very ill indeed. The comparison with Job belongs to this account of one woman’s suffering.',
        cue:'Read the heading too. Then look at the space on either side of her hands. Where would you put the women who wanted her to teach them?',
        references:[['njBook','A book to be read at dawn · see Testo del curatore'],['njUrb','The engraved plate and the two texts · p. 84','page=96']]},
      note:'From many suitors to a solitude so complete that nobody could come near her. There is almost a story of fulfilled desire in that shape. But what if she wanted someone to be able to come near her again? Read [what the women and the doctor did](#/read/syncletica-doctor).'},
    'gregory-page':{person:'gregory-nazianzus',title:'The space between two columns',
      reading:{source:'njNaz',local:['january',1,1],minutes:2,span:'25 January · p. 349',
        lead:'A short notice to be read at the morning service. The book a bishop holds can tell you something about his office. It cannot tell you how he came by it. Read the lines above the painting. Basil comes to Athens in the middle of the page.',
        cue:'Try to hear the repeated “then”. Count how many cities the writer fits into the space of sixteen lines. Byzantium is Constantinople.',
        references:[['njBook','For the date, office and painters see Testo del curatore'],['njUrb','The same arrangement reversed, with the picture above the words · p. 136','page=148']]},
      note:'A single figure holds the book. The person who stands beside Gregory in the words is the one who raced him for the prize of learning. How long could you tell the story in the singular? Try it with [the lines about their time as students](#/read/gregory-nazianzus).'}
  }
} satisfies Batch

export const januaryNotes:Record<number,[string,string,Citation[]]>={
  0:['On which day?','“On the same day” takes us back to the numeral four at the top of p. 294. Five comes on p. 298, after Syncletica. Both the Ruthenian calendar and the Orthodox Church in America now give 5 January. Another difference concerns eighty. In [the Life, section 106](#/read/syncletica-22), that is when the illness begins, with three and a half years still to go. Here the number comes at the end.\n\nThe two words beside the painting look back too. I read τοῦ αὐτοῦ, “by the same”. The previous miniature bears the name of George. These small notices are in the hand of the copyist. They are a reason for a tentative attribution.',
    [['njFour','The day · p. 294'],['njFive','The next heading with a number · p. 298'],['synO','5 January · Synkletika'],['mci','5 January · Ruthenian calendar'],['njZos','Look on the right, level with the mountain · p. 296'],['njSyn','Then on the left · p. 297']]],
  1:['A very quick appointment','He “became bishop of Sasima”. In [his own account](#/read/gregory-poems-9) Gregory will have a good deal more to say about the town and the friend who gave it to him. He never took possession. And the word “patriarch” tells us how a much later Constantinople remembered one of its bishops.\n\nIn the left margin, level with the head, I read an abbreviated name beginning Παντο. Pantoleon is one of the eight painters whose names occur in the book. Compare [the hands in the first days of September](#/read/symeon-page), and then [the bishop’s hands with Syncletica’s](#/read/syncletica-page).',
    [['njNaz','The name by the miniature · p. 349'],['njBook','See Pantoleon in the Latin description and Pantaleone in the Italian.'],['nazA','On the appointment and the years in the capital'],['nazO','Why he remained at Nazianzus']]]
}
