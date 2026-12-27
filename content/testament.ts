import {s,type Batch} from './batch.ts'
import {day,speaker} from './gregory-texts.ts'

const sources={
  ntMan:s('Ἴσον τῆς διαθήκης · Copy of the will',speaker,'J. P. Migne, Patrologia Graeca 37, Paris, 1862. Cols. 389–396. Includes the witnesses. Greek and Latin. Toronto copy, PDF, 71 MB. The date in the heading differs from modern editions.','https://archive.org/download/patrologiaecursu37mignuoft/patrologiaecursu37mignuoft.pdf','Free','Greek and Latin',day),
  ntBarnes:s('The Last Will and Testament of Gregory of Nazianzus',speaker,'Timothy D. Barnes, tr. In his “Emperors and Bishops of Constantinople (324–431)”, in Christianity, Democracy, and the Shadow of Constantine, ed. George E. Demacopoulos and Aristotle Papanikolaou. Fordham University Press, 2017. From p. 189. Library of Congress, PDF, 34 MB.','https://tile.loc.gov/storage-services/master/gdc/gdcebookspublic/20/20/42/60/16/2020426016/2020426016.pdf','Free','English',day)
}
export default {sources} satisfies Batch
