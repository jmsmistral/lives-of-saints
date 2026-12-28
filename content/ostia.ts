import {s,type Batch} from './batch.ts'
const date='2026-12-28'
const picture='https://www.livius.org/pictures/italy/ostia/ostia-museum-pieces/ostia-epitaph-of-monnica'
export default {
  art:{
    ostia:{file:'ostia.jpg',size:[700,688],title:'Fragment of the epitaph for Monica',maker:'Tineke Meinema',date:'Late antiquity · fragment found in 1945',collection:'Santa Aurea, Ostia Antica · inv. 10732 · via Livius. The precise site of the grave is uncertain.',licence:'CC0 1.0',licenceUrl:'https://creativecommons.org/publicdomain/zero/1.0/legalcode',url:picture,checked:date,
      alt:'The left edge of a broken stone with six lines of Roman capitals. The second begins AVGVSTINE and the fifth GLORIA VOS. A crack runs across them. The number 10732 is on the bare part of the stone.'}
  },
  sources:{
    moRiese:s('In tumulo Monicae · On Monica’s tomb','Attributed to Bassus','Ed. Alexander Riese. Anthologia Latina I, Carmina in codicibus scripta, fasc. II. Leipzig, Teubner, 1870. No. 670, pp. 127–128. See also pp. xxi–xxii. Toronto scan, second title page at PDF p. 365.','https://archive.org/download/pt1a2anthologial01buecuoft/pt1a2anthologial01buecuoft.pdf','Free','Latin',date),
    moPasc:s('Ostia, colonia romana · the epitaph','L. Paschetto','Rome, 1912. Chapter V, Culti e sacerdozi, p. 184. In the section containing pp. 151–200 at Ostia Antica.','https://ostia-antica.org/fulltext/paschetto/part05-small.pdf','Free','Italian and Latin',date),
    moGuide:s('Itinerari cristiani alla foce del Tevere','Dario Daffara (ed.)','Itinerari Ostiensi IX. Rome, Parco archeologico di Ostia antica, 2025. Excavation and fragment in Santa Aurea, pp. 100–101, fig. 44. Compare the brackets with the image.','https://ostiaantica.cultura.gov.it/wp-content/uploads/2025/12/organized-2.pdf','Free','Italian and Latin',date),
    moPhoto:s('Ostia, Epitaph of Monnica','Tineke Meinema · photograph','Livius. EDCS-14400007. Notice how the transcription handles the final letters in the second line. Its choice there differs from Riese’s.',picture,'Free','Latin',date)
  },
  extras:{
    'ostia-stone':{person:'monica',title:'The name you can still read',note:'Look for HIC on the stone. The poet begins with a claim about this very place. What does he hope will outlast it?',
      reading:{source:'moRiese',local:['ostia',0,0],span:'No. 670 · six lines',anchor:'page=569',minutes:3,
        cue:'Read the three couplets, then look at the photograph below them. Whose name is in the second line? Which word brings the two people together again?',
        references:[['moGuide','The park’s reconstruction · fig. 44','page=101'],['moRiese','The manuscript that names Bassus · pp. xxi–xxii','page=385']]}}
  }
} satisfies Batch
