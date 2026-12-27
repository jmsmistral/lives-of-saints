import {s,type Batch} from './batch.ts'
import {paton,leaf,facsimile} from './nonna-epigrams.ts'
import {speaker,day} from './gregory-texts.ts'
import type {Citation,Special} from './model.ts'

const work='epigrams-for-nonna'
const sources={
  nsKin:s('Epitaphs for the family',speaker,paton+' Book VIII.75–103, pp. 432–445, immediately after the poems for Nonna. Warburg Institute. PDF, 19 MB. Add 12 to the printed page.','https://resources.warburg.sas.ac.uk/pdf/ekh112b2445785v2.pdf','Free','Greek and English',day),
  nsWaltz:s('Anthologie grecque VI. Anthologie palatine, Livre VIII, Épigrammes de Saint Grégoire le Théologien',speaker,'Pierre Waltz, ed. and tr. Paris, Les Belles Lettres, Collection Budé, 1945. Printing of 2002. 122 pp. ISBN 9782251000114.','https://www.lesbelleslettres.com/livre/9782251000114/anthologie-grecque-tome-vi-anthologie-palatine-livre-viii-epigrammes-de-saint-gregoire-le-theologien','Purchase','Greek and French',day),
  nsCount:s('Epigram 8.79',speaker,'Anthologia Graeca. Select GRC, ENG or FRA. In the French text on this page the count jumps from seven to nine.','https://anthologiagraeca.org/passages/urn%3Acts%3AgreekLit%3Atlg7000.tlg001.ag%3A8.79/','Free','Greek, English and French',day),
  nsRose:s('Epigrammata',speaker,'University of the Aegean, Cultural Heritage Management Laboratory, 2006. PDF hosted at Matia. A second Greek text of the eighth book. See 8.79 on p. 5 and 8.98 on p. 6.','https://www.matia.gr/pisth/pdf/pg_migne/Gregory_of_Nazianzus_PG_35-38/Epigrammata.pdf','Free','Greek',day),
  ns336:facsimile(336,'From 75, already under way, to the first two lines of 80.','https://digi.ub.uni-heidelberg.de/iiif/2/cpgraec23%3A336.jpg/full/1200,/0/default.jpg'),
  ns337:facsimile(337,'The end of 80 to the consolation offered in 86.','https://digi.ub.uni-heidelberg.de/iiif/2/cpgraec23%3A337.jpg/full/1200,/0/default.jpg'),
  ns338:facsimile(338,'The address of the parents in 87 down to the earthquake in 94.','https://digi.ub.uni-heidelberg.de/iiif/2/cpgraec23%3A338.jpg/full/1200,/0/default.jpg'),
  ns339:facsimile(339,'The end of 94 to the first two lines on Gorgonia, 101.','https://digi.ub.uni-heidelberg.de/iiif/2/cpgraec23%3A339.jpg/full/1200,/0/default.jpg'),
  ns340:facsimile(340,'102 and 103 are the first eight lines.','https://digi.ub.uni-heidelberg.de/iiif/2/cpgraec23%3A340.jpg/full/1200,/0/default.jpg')
}
function poems(person:string,title:string,a:number,b:number,nums:string,pages:string,minutes:number,lead:string,cue:string,note:string,...references:Citation[]):Special{
  return {person,title,note,reading:{work,source:'nsKin',span:'Greek Anthology VIII.'+nums+' · pp. '+pages,minutes,lead,cue,
    local:['naz-siblings',a,b],anchor:'page='+(12+parseInt(pages)),references}}
}

export default {
  sources,
  art:{
    'epigrams-336':leaf(336,1870,'https://digi.ub.uni-heidelberg.de/iiif/2/cpgraec23%3A336.jpg/full/1200,/0/default.jpg','Beside the lines of a poem below the middle of the page a second narrow column in the margin counts from one to ten in Greek letters.'),
    'epigrams-340':leaf(340,1870,'https://digi.ub.uni-heidelberg.de/iiif/2/cpgraec23%3A340.jpg/full/1200,/0/default.jpg','Brown ink on parchment. The first two little blocks at the top of the page begin with the bones of a woman. Short headings appear on their left.')
  },
  extras:{
    'kin-parents':poems('nonna','A blessing for the survivor',0,3,'75–78','432–433',3,
      'For fifty-three poems Gregory has been trying to find words for his mother’s death. Here, on the next leaf of the printed book, his parents have something to say to him.',
      'Read from the blessing in 75 to the end of 78. Look for the moment when the son puts down the part of the dead and takes up his pen in his own name.',
      'What happens to the work of caring for two people when they have both died? In 76 Gregory lets his parents give him leave to stop. The next two poems are full of work he has still to do. [Begin with the last promise.](#/read/kin-count)',
      ['ne335','First lines of 75 near the foot'],['ns336','Continue at the top. 78 has only four lines.']),
    'kin-count':poems('gregory-nazianzus','A life in ten lines',4,9,'79–84','434–437',4,
      'A child is given twice. The man he grows into will be struck twice. Between the gifts and the blows Gregory allows himself just six lines of Greek.',
      'Count to ten with Gregory in 79. Then read the other five poems, through the dream sent to his mother in 84. Which of his ten subjects has he returned to?',
      'There is a poem of [nearly two thousand lines](#/read/gregory-poems-1) about his own life. What can you hear when you let him take just one line for his mother and one for her reply? The tomb itself is about to come [under accusation](#/read/kin-tomb).',
      ['ns336','In the margin find α for one. Follow the count down the last long poem.'],['ns337','Find the end of 80 at the top and 81–84 below it.'],['neOrder','The turn in the book · p. 294','page=5']),
    'kin-tomb':poems('caesarius','A case against a tomb',10,12,'85–86','436–437',2,
      'The youngest child in the house has died first. A judgement is given against the grave. Someone leaps to its defence. The next person to be addressed has the same name as the poet.',
      'Read 85, the brief reply numbered 85b and then 86. Stop at the close of the quotation. Where would you have put the speech marks?',
      'Of all the voices a father might wish to hear, that of the tomb is perhaps the least welcome. Listen for the answer the parents themselves would like to give [on the next page](#/read/kin-stone).',
      ['ns337','Find three lines of verse between two longer poems in the lower half.'],['neOrder','The change of metre at 85b · p. 296, in the notes','page=7']),
    'kin-stone':poems('caesarius','What the stone-cutters were told',13,16,'87–90','438–439',3,
      'When the work was commissioned, whose names did the craftsmen expect to cut? Imagine arriving at the grave with someone who already knows the answer.',
      'Read from “We were ripe” to the lengthening of life in 90. In 89 a father asks three questions almost without taking breath.',
      'Try reading [the end of the funeral speech](#/read/brother-caesarius-13) after this. Where in the speech would there have been room for that last refusal? In the next poem [the doctor is back at his books](#/read/kin-dust).',
      ['ns338','The first six lines, with a repeated word in the fifth'],['ncDeath','The claim to the stone · Oration 7.24, pp. 237–238','page=311']),
    'kin-dust':poems('caesarius','How much a handful can hold',17,21,'91–95','440–441',3,
      'The doctor was good at geometry. At the end of a long calculation in the first poem the amount of space he occupies is given in a unit anyone can understand.',
      'From his studies in 91 to the lightning in 95. When you reach the journey home, notice how many things go in one direction and how few come back.',
      'What has become of all that knowledge now? For one answer, read about [what the soul discovers in the absence of the body](#/read/brother-caesarius-11). For another, listen to [the silence at court](#/read/kin-neighbours).',
      ['ns338','Begin at the long catalogue in the lower half of the page.'],['ns339','The first lines here complete the account of the earthquake.']),
    'kin-neighbours':poems('caesarius','Who lives next door?',22,26,'96–100','442–445',4,
      'In Cappadocia a whole province is capable of lowering its head. By the last poem Gregory has thought of another place to which he needs to break the news.',
      'Start with the court in 96. Listen for two uses of the word “neighbours”. Read to the horses at the end of 100.',
      'Suppose the dead who rest beside this family can do something the living neighbours cannot. What exactly has Gregory asked of them? Keep listening. [His sister has business with the same neighbours.](#/read/kin-couple)',
      ['ns339','The word for neighbours stands at the opening of 99.'],['nsRose','Compare the last line of 98 · p. 6','page=6']),
    'kin-couple':poems('gorgonia','A sudden plural',27,29,'101–103','444–445',2,
      'Gorgonion is Gregory’s sister Gorgonia. The last of these three poems is one of the few places where we can learn the name of her husband.',
      'Begin at 101. Go on to the two accounts of her bones. In the last two lines of 103, how many people are being addressed?',
      'Try saying a name at a grave. When you come to the end of the name, what gives you courage to go on speaking? Gregory also devoted [a whole speech](#/read/sister-gorgonia-1) to his sister. Here he has given her the first two lines.',
      ['ns339','Look for the little poem written right across the foot of the column.'],['ns340','The next two are the first things on this page.'])
  }
} satisfies Batch
