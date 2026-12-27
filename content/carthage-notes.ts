import {webText} from './batch.ts'
import type {Citation} from './model.ts'

const line=(id:string,title:string,verse:number|string,phrase:string):Citation=>[id,title,verse+webText(phrase)]
const column=(folio:number,label:string):Citation=>['perPlPdf',label,'page='+folio]
const edition=(page:number):Citation=>['perEr','Weidmann · p. '+page,'page='+(page-226)]
const height=line('perStature','Ephesians 4.11–16',57004013,'until we all attain to the unity of faith')
const garment=line('anGal','Galatians 3.27–29',56003028,'there is neither slave nor free person')
const birth=line('perEve','Genesis 3.15–16','01003016','I will intensify your toil in childbearing')

type Notes=Record<number,[string,string,Citation[]?]>

export const feastNotes:Notes={
  0:['Two men in the first paragraph','One is a man who finds it difficult to imitate a woman. The other is the inner human being of whom the preacher says that we cannot discover the sex. It is hard to know how a woman in this church would have heard both things said about her in a single breath. For a third voice on the same question see Paul on baptism.',
    [garment,['perORA','Mary Hitchman · on drawing the two women closer together, pp. 62–63','page=75']]],
  1:['A psalm in the stands','Augustine can hear the beginning of the second psalm as the noise in the amphitheatre. That move lets him borrow the Lord’s laugh too. Now listen for the two things that he expects the congregation to do. One of them concerns the people who did the shouting.',
    [line('perPsalm','Psalm 2.1–4',23002001,'Why do the nations protest')]],
  2:['A price Augustine knows we will pay','Try thinking about the last thing you did for someone who was ill. One little errand, perhaps. He counts the cost of all the work that any of us will ever do to gain a day. How much must we think life worth?'],
  3:['Who was she?','Go back to [the last scene with Rusticus](#/read/perpetua-standing). Here Augustine leaves the woman unnamed. The scene is attached to Felicity in [a different sermon](#/read/felicity-labour). The questions tell us a great deal about what Augustine thinks bodily pain can mean, very little about the sensations of either prisoner. No one needs to hide pain, endure abuse or go without relief.',
    [column(648,'Sermon 280.4 · right column, near the foot'),edition(264)]],
  4:['What a soul has still to wait for','We are in the story of the rich man and Lazarus. Look at the distance between a finger and a tongue. Augustine can already speak of someone who has died as happy, even able to pray for him. There is a happiness which even that person still lacks. What we look forward to is the good of a whole person, with hands and feet.',
    [line('perBanquet','Luke 16.19–31',50016024,'Send Lazarus to dip the tip of his finger'),line('anCor15','1 Corinthians 15.42–49',54015042,'So also is the resurrection of the dead')]],
  5:['Two ways to spread something in the road','In the Latin look for passione, compassione. Augustine can put a very small syllable on the front of a word for suffering and find room in it for all of us. Then he brings the colt round the corner. Try reading the scene in Matthew with living friends gathering the branches and dead friends laying down their cloaks.',
    [line('perLittle','Psalm 115.13 · in this numbering',23115013,'Will bless those who fear the LORD'),line('anCor12','1 Corinthians 12.26',54012026,'all the parts suffer with it'),line('perLetter','1 John 3.16',70003016,'he laid down his life for us'),line('perBranches','Matthew 21.7–9',48021008,'others cut branches from the trees')]],
  6:['The play on a man','In a few sentences vir moves from the husband to whom the church is betrothed, through the adversary’s first victim, Adam, to the daring of two women. Augustine is quite prepared to call their courage manly. Now follow the plunging and rising of the clauses about Christ. Which of the things we call strength does he seem to admire in him?',
    [line('perBride','2 Corinthians 11.2–3',55011002,'I betrothed you to one husband'),line('anPhil','Philippians 2.6–11',58002007,'he emptied himself')]],
  7:['Words and blows','The preacher has been at some pains to explain how Perpetua kept the commandment to honour her father. It takes only the difference between verba and verbera in Latin to bring the old man’s body before us. For the dream he begins with, try [her account of the contest](#/read/passion-4). For the part he gives the husband, remember how little we know of this marriage.',
    [height,line('anRom','Romans 8.28',53008028,'all things work for good for those who love God'),column(649,'On the word for “deeper” · note b, column 1284')]],
  8:['One month too early','The month is early. In the preacher’s account the child is ready. As he finds word after word to insist on the rightness of this time, listen for whose cry can still be heard. Then go back to [the woman who receives the little girl](#/read/felicity). Augustine has nothing to say about her here.',
    [birth,column(650,'Top of column 1285')]],
  9:['The other way round','We are used to hearing the two names in a particular order. In [a telegram from Carthage](#/read/felicity-six) reporting a broken stone, the names come at the very end and Felicity comes first.'],
  10:['Women and wives','Two different words, feminae and mulieres. The longer text sets the second beside virgins, which is why we have ventured “married women” here. Take this as the preacher’s description. The account of the arrests is precise about Perpetua’s marriage and says nothing about Felicity’s.',
    [edition(252),edition(261),['passLatin','The list of prisoners · II','page=75']]],
  11:['What has been left out?','A copy known in Erfurt sets a long passage about the two women between these last sentences. There is even a question about what it means to care for a body. Begin again with [the red Q](#/read/felicity-erfurt).',
    [['perMS','The identification of the sermon in the library at Erfurt'],edition(260)]]
}

export const erfurtNotes:Notes={
  0:['Look for the red Q','The name of Augustine sits in the margin. Begin at the big letter. The sermon starts Quarum, looking back to the names above the line. [The old printing](#/read/felicity-names) begins Duarum, “of two”. The red Q and these six pages belong to a copy made centuries after Augustine spoke. For the opening words here the manuscript is allowed its own order.',
    [['perLeaf270','First page of the sermon · 132v'],['perMS','Erfurt · discovery and description'],edition(260)]],
  1:['A word by the edge of the parchment','On the next to last line of this side of the leaf, just before the sloping edge, the preacher comes to virgins. Listen to where he sends them to learn about devotion. Then hear what he takes for granted about the way both women grew up. Which of those details could we have recovered from the list at the beginning of [the Passion](#/read/perpetua)?',
    [['perLeaf271','133r · last three lines'],edition(261),['perORA','Hitchman on the social distance between the women · p. 63','page=76']]],
  2:['The short lines','Look at the shortening lines. We can still follow what the scribe has written all the way to the last word about triumph. What does it mean to claim that the women were taking care of their bodies? The preacher lets an abstract noun do the sowing. And who, or what, does the raising? Read Paul before deciding what care of a body might mean for you. The violence belongs to the persecutor.',
    [['perLeaf272','133v · the turn of the leaf'],line('towns','Matthew 10.28',48010028,'do not be afraid of those who kill the body'),line('anCor15','1 Corinthians 15.42–44',54015042,'So also is the resurrection of the dead')]],
  3:['A whole body, a single member','Find Perpetua’s name half way down and then look for Felicitas four lines from the bottom. There is very little room between them. The preacher has woven two phrases from Paul into [Perpetua’s dream](#/read/passion-4). In the dream she has to take off her clothes. Here she is given something to put on.',
    [['perLeaf273','134r · two contests'],garment,height]],
  4:['The weight of a word','Count down nine lines on the page below. Look for onerata, “burdened”, near the end of the line. It comes again on the next line. We have kept the repetition. Weidmann proposes honorata, “honoured”, the second time. Try each reading. Does the weight change, or the way it is carried?\n\nThe link with Matthew explains the audacity of the comparison. Felicity has done her Father’s will by confessing Christ. In that sense she can be called his mother already. “Adam” here names the human creature of earth. The [earlier narrative](#/read/felicity) says that her baby was a girl.',
    [['perLeaf274','134v · lines 9–10'],edition(263),line('perMother','Matthew 12.46–50',48012050,'whoever does the will of my heavenly Father'),line('anCor15','1 Corinthians 15.45–49',54015042,'So also is the resurrection of the dead')]],
  5:['Who forgot the cow?','The first two lines of the page give Felicity’s reply. The next four lines seem to transfer to her a detail about Perpetua. Weidmann flags the difficulty at the foot of p. 264. The [two women standing together](#/read/perpetua-standing) are still distinct people in the earlier story. Could we have said which of them it was if we had had only this sermon?',
    [['perLeaf275','135r · first six lines'],edition(264)]]
}
