import {s, type Batch} from './batch.ts'
import taylor from './taylor.ts'
import type {Special} from './model.ts'

const carmel='Archives du Carmel de Lisieux'
const author='Thérèse of Lisieux'
const french='Histoire d’une âme écrite par elle-même'
function printed(chapter:string,url:string){
  return s(french,author,'Chapter '+chapter+'. French printing of 1912, Cent vingt-cinquième mille. This is the arranged text first published in 1898, with revisions. Wikisource, from the BnF copy. English selection here translated from the printed pages. The wording of the manuscripts can differ.',url,'Free','French')
}
function leaf(name:string,url:string){
  return s('Autobiographical manuscripts · '+name,author,carmel+'. Photograph of one leaf in the author’s hand. Compare with the separate printed text.',url,'Free','French')
}
function choice(title:string,source:string,span:string,anchor:string,minutes:number,from:number,to:number,cue:string,note:string):Special{
  return {person:'therese',title,note,reading:{source,span,anchor,minutes,local:['fleur',from,to],cue}}
}
export default {
  sources:{
    lisPrint:s(french,author,'1912, Cent vingt-cinquième mille. Edited French text. Select a chapter at Wikisource. For the photographed pages follow the numbers in the margin to the BnF copy.','https://fr.wikisource.org/wiki/Histoire_d%E2%80%99une_%C3%A2me','Free','French'),
    lis5:printed('V','https://fr.wikisource.org/wiki/Histoire_d%E2%80%99une_%C3%A2me/1/5'),lis9:printed('IX','https://fr.wikisource.org/wiki/Histoire_d%E2%80%99une_%C3%A2me/1/9'),lis10:printed('X','https://fr.wikisource.org/wiki/Histoire_d%E2%80%99une_%C3%A2me/1/10'),lis11:printed('XI','https://fr.wikisource.org/wiki/Histoire_d%E2%80%99une_%C3%A2me/1/11'),
    lisA:s('Manuscrit A',author,carmel+'. Notebook addressed to Mother Agnes of Jesus. Start with Ms A 45, recto, at Christmas.','https://archives.carmeldelisieux.fr/archive/manuscrit-a/','Free','French'),
    lisB:s('Manuscrit B',author,carmel+'. For Sister Marie of the Sacred Heart. Try Ms B 03, recto and verso, for the chapter on the heart of the Church.','https://archives.carmeldelisieux.fr/archive/manuscrit-b/','Free','French'),
    lisChristmas:leaf('A · 45r','https://archives.carmeldelisieux.fr/wp-content/uploads/2022/08/MsA45r.png'),lisFlower:leaf('A · 50v','https://archives.carmeldelisieux.fr/wp-content/uploads/2022/08/MsA50v.png'),
    lisMagdalen:leaf('B · 3r','https://archives.carmeldelisieux.fr/wp-content/uploads/2022/08/MsB3r.png'),lisHeart:leaf('B · 3v','https://archives.carmeldelisieux.fr/wp-content/uploads/2022/08/MsB3v.png'),
    lisTable:leaf('C · 6r','https://archives.carmeldelisieux.fr/wp-content/uploads/2022/08/MsC06r.png'),lisFears:leaf('C · 7r','https://archives.carmeldelisieux.fr/wp-content/uploads/2022/08/MsC07r.png'),
    lisMusic:leaf('C · 29v','https://archives.carmeldelisieux.fr/wp-content/uploads/2022/08/MsC29v.png'),lisNoise:leaf('C · 30v','https://archives.carmeldelisieux.fr/wp-content/uploads/2022/08/MsC30v.png'),
    lisGen:s('La fabrication de l’Histoire d’une âme',carmel,'From the convent’s obituary circular to a continuous narrative in twelve chapters. The archive puts two versions of the beginning side by side. See also the section Un continent éditorial.','https://archives.carmeldelisieux.fr/naissance-dune-sainte/lhistoire-du-ame/la-fabrication-de-lhistoire-dune-ame/','Free','French'),
    lisPictures:s('Du sourire de la Vierge à l’entrée au Carmel',carmel,'In La vie en images. See the commentary on A 50v below the drawing by Charles Jouvenot. The reference to the image links to a photograph of it.','https://archives.carmeldelisieux.fr/naissance-dune-sainte/iconographie-theresienne/la-vie-en-images/du-sourire-de-la-vierge-a-lentree-au-carmel/','Free','French'),
    lisPicture:s('Image de Notre-Dame des Victoires',carmel,'The holy picture on which the Carmel identifies the flower. Direct photograph, recto of the picture.','https://archives.carmeldelisieux.fr/wp-content/uploads/2022/08/PRI-21-v_image_lt.jpg','Free','Image')
  },
  guides:{'story-of-a-soul':taylor},
  extras:{
    'therese-bird':choice('Where has the bird gone?','lis11','Chapter XI · pp. 217–218','217',4,12,13,'Begin at Comment une âme in the last paragraph of p. 217. Stop at the foot of p. 218, before the new address to the Word.','Pause at the puddle. In the note “Is the bird still in the light?” try the two readings in turn. Then see what [her sister Marie](#/read/therese-marie) thought the story meant.'),
    'therese-christmas':choice('The last Christmas for the shoes','lis5','Chapter V · pp. 73–75','73',4,0,0,'Read from the opening of the chapter to the net full of fish. Notice the sound of the father’s voice at each end of the scene.','If holding back her tears were the whole story this would be a rather sad Christmas. Who else has recovered something? Where does she put the work of Jesus?'),
    'therese-flower':choice('What came away with the flower','lis5','Chapter V · pp. 82–83','82',4,1,1,'Begin when she has settled matters with Céline. Read through the comparison of the stem and the ties that bind her to earth. A plate intervenes between the two pages.','Both of them cry. Would that be possible if the test of conversion at Christmas were never again to shed a tear?'),
    'therese-night':choice('What she sings about heaven','lis9','Chapter IX · pp. 158–161','158',7,2,4,'Start on p. 158, with the days of Easter. Read to the third paragraph on p. 161, stopping before she returns to her wish to fly away.','Try to locate the point at which explaining the darkness to her prioress becomes speaking to God. There is a change in the number of people for whom she can speak. What is she still able to ask?'),
    'therese-hour':choice('Ten minutes before supper','lis10','Chapter X · pp. 193–195','193',5,5,7,'From the first paragraph on p. 193 to the end of the second paragraph on p. 195. Come back to the moment she is free to go.','An hourglass brings one kind of prayer to an end. At what point in this account does it become possible to speak of praying again?'),
    'therese-concert':choice('The concert she could not escape','lis10','Chapter X · pp. 195–196','195',3,8,8,'Begin with her promise to give a few examples of a struggle. Stop after the laundry, with the intention of being more watchful next time.','There is some fun in this. Keep the last confession, of opportunities missed, in mind if the story begins to feel like an order to put up with anything.'),
    'therese-calls':choice('One vocation too few','lis11','Chapter XI · pp. 211–212','211',2,9,9,'Begin in the last paragraph on p. 211 and stop at the desire to carry the Gospel to the end of time.','She is able to imagine herself both a priest and a man who declines the priesthood. What sort of answer could do justice to both desires?'),
    'therese-heart':choice('When a clear answer will not do','lis11','Chapter XI · pp. 213–214','213',4,10,11,'Begin halfway down p. 213 when she opens Saint Paul. Stop at the end of the image of the lighthouse, before she speaks of an offering.','When she reads that the eye cannot be the hand she agrees. She reads on. If she is right that the love of someone behind a convent wall matters to someone preaching a long way off, what kind of body is the Church?')
  }
} satisfies Batch
