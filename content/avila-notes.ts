import {webText} from './batch.ts'
import type {Citation} from './model.ts'

type Notes = Record<string,Record<number,[string,string,Citation[]?]>>
export const avilaNotes:Notes={
  way:{
    0:['Who would lose out?','For once the person whose interior life is under examination has very little to do with it. Go back through the list of symptoms. Imagine having a complaint against a nun whose closest friend is the woman who will hear it. A few lines after our passage Teresa considers what can happen when a superior has favourites.',
      [['avWay','IV.6 · the special case of the superior, p. 27','page=69']]],
    1:['Which Joseph?','The name belongs both to this house and to the son of Jacob in Genesis. For the force of the warning, look at what happens to speech in that second household. The brothers can scarcely speak a civil word to the one their father likes best.',
      [['avGen37','Genesis 37.3–4','01037003'+webText('Israel loved Joseph best of all his sons')]]],
    2:['What if my copy has no chess?','The earlier manuscript at El Escorial has the game. In the Spanish viewer try nos. 97–98, chapter 24, paragraphs 1–2. In the Valladolid transcription go to 119–120. After the same argument about learning to live without answering back, a chapter begins about contemplatives. The game has gone. Look at how differently the pen fills the page. Even the little hair in the English has a history. The note on p. 89 invokes the Latin of the Song of Songs. The English below has a bead on a necklace.',
      [['avE98','El Escorial · the pieces'],['avE99','The queen and the hair'],['avW122','Valladolid · the large C'],['avW123','The address to the sisters'],['avSong4','Song of Songs 4.9','26004009'+webText('with one bead of your necklace')]]],
    3:['Who is the beginner?','In the next chapter Teresa imagines the active life and contemplation as two ways of serving in a war. Here one old woman has already unsettled the ranks. The teacher would like to have lived as well as the woman who can only say her prayers.',
      [['avWay','Compare the opening of XVIII. Look for the soldiers.','page=144']]],
    4:['A prayer with a teacher','The Confiteor is a confession of sins. The prayer the Master is about to teach is the Our Father. Even the privacy of the room is strange. There is a teacher at one’s side and a whole company in the word “our”.',
      [['avWay','Compare the first lines of XXVII.','page=196']]],
    6:['Where is the bride?','The footnote points to the Song of Songs, VII.10 in the Latin cited here, 7.11 in this English Bible. Notice which half of that little verse Teresa has made into a reason for beginning to pray.',
      [['avSong7','Song of Songs 7.11','26007011'+webText('I belong to my lover')]]],
    7:['Who must look cheerful?','Teresa describes a convention she regards as a form of bondage. Then she gives the constrained role to Christ, quite freely choosing it. Read her startling sentence about doing our will again after the two examples. What does she suppose he has put at our disposal? If looking at the sufferings of Christ makes prayer impossible, [there is another way](#/read/risen).']
  },
  foundations:{
    0:['The other side of the story','In paragraph 9 a man is so exhausted he can hardly stand. Told to go and dig, he reports seeing Christ carrying the cross. Teresa later saw the passage leading to the garden. Take care with that distance between witnesses. Her reverence for what happened in the passage could never give me the right to send an exhausted person down it. See [obedience](#/practices/obedience).',
      [['avFound','V.9–10 · the spade, the vision and the will, pp. 43–44','page=123']]],
    1:['Both within and without','One can take this to mean that Christ will help with the inward act of prayer while the hands are busy. But that little “without” leaves me with the saucepan itself. Is there a work in which I imagine God would have no interest? Compare [what the guest would eat](#/read/teresa-guest).'],
    2:['What did she hear?','There is very little in the words Teresa puts in God’s mouth about the house. See what has to be supplied by the woman listening. She has an interpretation of the words, a good site, an old building and, as we shall learn, a priest who thinks the price is absurd.'],
    3:['A brother comes home','In paragraph 3 Teresa introduces Lorenzo de Cepeda, newly returned from the Americas. After the move we discover how much risk he took. Even getting the deeds drawn up quickly turns out to have a cost.',
      [['avFound','XXV.3 · Lorenzo','page=310'],['avFound','XXV.8 · the mistake in the deed','page=314']]],
    4:['Which María?','Read the long footnote across pp. 232–233 for the problem of telling apart several women with the same religious name. The one who is glad to be bound by this bargain is María de San José Salazar. For another side of her judgement listen to [Gracia in her dialogue](#/read/teresa-doorway).',
      [['avFound','Note 9, beginning under the first half of paragraph 6','page=312'],['avChicago','The prioress’s own book and her account of Seville']]]
  },
  toledo:{
    0:['Whose relative?','The kindness of a man in Toledo towards a nun in Segovia might make all the difference to a woman in Seville. Teresa says cousin here. In a letter to Gracián two days earlier she speaks of a brother of one of the nuns. The historian Teófanes Egido prints both on one page. In the letter here the remarkable fact is that Teresa has gone to the trouble of finding out how often they could now hear from one another.',
      [['avPostal','Two descriptions on p. 472','page=8']]],
    1:['The date at the top','Teresa’s nephew Diego had married her cousin Jerónima de Tapia. This edition places the letter in December. The Spanish editors put it at the end of November. Neither date is a line of the letter you have just read.',
      [['avGuzman','The family relationship'],['av156','The earlier date and the Spanish text']]],
    2:['Someone else who can remember','The Spanish notes name Pedro de Ahumada, Teresa’s brother, and Magdalena, Diego’s sister. Watch how a woman living at some distance can arrange a little company for a grieving man. The first letter had assumed that Jerónima herself could still help her daughters.',
      [['av168','December 1576 · notes 1–3'],['av156','For the daughters in the first letter, see paragraph 2.']]]
  },
  seville:{
    0:['Who will be allowed to forget?','Compare the Spanish. Here the English leaves out a sentence after the meeting with the Father. Teresa thinks the women safe and worries about their attaching importance to what they see or hear. Her caution about the burden of keeping a record does not extend to telling a sister if the prioress herself keeps it. I would want to know who else could read what I had said in confidence.',
      [['av237','Paragraph 3 · the sentence beginning Ellas van seguras']]],
    1:['The poor writing implement','At “Our Mother” in brackets the secretary has already broken in. The note to “writing-implement” identifies it as the secretary herself. The Teresa sending greetings before the signature is yet another person, the writer’s niece. See whether you can find Isabel’s name on the page before reading her request.',
      [['avL3','Notes 5 and 6 on pp. 67–68','page=79'],['avIsabelB','The end of the letter in two hands']]],
    2:['The size of a picture','In the Spanish Isabel asks for one of the large pictures on paper. The editors point to a letter nearly two years later. Teresa has received a beautiful little Paul from Gabriela. We cannot be sure that this was the picture Isabel asked for, or even that she got one.',
      [['av237','Paragraph 9 and notes 15–17'],['av326','Paragraph 2 · Teresa sends word to Gabriela']]],
    3:['Something for the road','One letter came via Madrid. A recuero brought the other. Read about the muleteers who carried news and goods between the houses. The flask mattered enough for Teresa to ask twice in [the March letter](#/read/teresa-isabel) for a very small trial shipment.',
      [['avPostal','Los recueros, p. 476 onwards','page=12']]]
  }
}
