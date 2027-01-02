import {pdfDownload, s,webText,type Batch} from './batch.ts'
import type {Citation,GuidePart} from './model.ts'

const title='On Saint Symeon the Stylite'
const by='Anonymous · transmitted under the name of Romanos'
const work='kontakion'
const day='2026-12-27'
const article='The Pseudo-Romanos Kontakion on Symeon Stylites the Elder'
const journal='Patristica Nordica Annuaria 34 (2019), pp. 79–98. Lund University.'
const dubia='Sancti Romani Melodi Cantica · Cantica Dubia'
const trypanis='Paul Maas and C. A. Trypanis, eds.'
const kuper='Charles Kuper'
const sources={
  syPna:s(title,by,'Tr. '+kuper+' in '+article+'. '+journal+' English translation on pp. 86–96. Journal’s PDF viewer. Subtract 78 from the printed page.','https://journals.lub.lu.se/plugins/generic/pdfJsViewer/pdf.js/web/viewer.html?file=https%3A%2F%2Fjournals.lub.lu.se%2Fpna%2Fen%2Farticle%2Fdownload%2F21487%2F19505%2F52885','Free','English',day),
  syPnaFile:pdfDownload(s(title,by,'Tr. '+kuper+' in '+article+'. '+journal+' PDF download, 20 pages. Translation begins on file page 8.','https://journals.lub.lu.se/pna/en/article/download/21487/19505/','Free','English',day)),
  syKu:s(article,kuper,journal+' Article page, abstract and link to the PDF.','https://journals.lub.lu.se/pna/en/article/view/21487','Free','English',day),
  syMaasN:s(dubia,trypanis,'Berlin, Walter de Gruyter, 1970. xx + 222 pp. No. 70, pp. 71–78. Greek edition used by Kuper. CiNii library record.','https://ci.nii.ac.jp/ncid/BB28935342?l=en','Borrow','Greek and English',day),
  syMaasPreview:s(dubia,trypanis,'Berlin, Walter de Gruyter, 1970. Publisher’s sample via Pageplace. Contents on file page 7. For the manuscript key turn to pp. xiv–xv. The sample stops well before no. 70.','https://api.pageplace.de/preview/DT0400.9783111519227_A19976644/preview-9783111519227_A19976644.pdf','Preview','Greek and English',day),
  syPitPdf:s('De sancto Simeone Stylita',by,'J. B. Pitra, ed., Analecta sacra spicilegio Solesmensi parata I, Paris, A. Jouby et Roger, 1876. XXVII, pp. 210–217. Older, shorter text, with a facing Latin version. PDF, 69 MB, Internet Archive. Here add 101 to the printed page.','https://archive.org/download/analectasacraspicilegiosolesmensipar/Analecta_Sacra_Spicilegio_Solesmensi_Par.pdf','Free','Greek and Latin',day),
  syTropar:s('Saint Simeon Stylites, the Elder · Troparion & Kontakion','Orthodox Church in America','1 September. Short prayers in tones 1 and 2. See the second for the chariot.','https://www.oca.org/saints/troparia/2026/09/01/102448-saint-simeon-stylites-the-elder','Free','English',day)
}

const open='A hymn takes up a life'
const well='The man lost to sight'
const mother='The mother of Symeon'
const end='At the pillar'
const translation=['syPna','Translator’s introduction · pp. 84–85','page=6'] as Citation
const concordance=['syPna','Compare the Life, paragraph by paragraph · pp. 97–98','page=19'] as Citation
const st=(span:string,page:number,minutes:number,lead:string,cue:string,...references:Citation[])=>({
  source:'syPna',work,span,minutes,lead,cue,anchor:'page='+(page-78),action:'Read in the journal',references
})

const guide:GuidePart[]=[
  {movement:open,title:'The fire no tears can reach',
    reading:st('Proem and strophes 1–3 · pp. 86–87',86,4,
      'A kontakion is a hymn. Begin with the proem, its opening address. Each of the stanzas that follow is called a strophe. Try saying the last line each time. The speaker will invite you to join in, even when a character is in full cry.',
      'Read the proem and the first three stanzas, stopping at the tears of the parents. Look at notes 30 and 34. The account of injury begins in 4.',
      ['syTropar','The shorter prayer · tone 2'],['syChariot','Elijah · 2 Kings 2.11','12002011'],translation),
    pause:'What has become of the chariot that bore Elijah away? It can no longer go anywhere. And now a pair of parents would give a good deal if only they could find the place where their son is. In [the Syriac opening](#/read/telneshe-1) their death has already been told.'},
  {movement:open,title:'What the abbot saw',
    reading:st('Strophes 4–8 · pp. 87–89',87,5,
      'Graphic injury from bodily penance. There is real danger in what is described. The poet makes an envious man of the brother who reports it. Those who go for help in such circumstances deserve support.',
      'Read from the change of clothes in 4 through the comparison with Job in 8. Notice the last line of the complaint in 5 and the admission about willingness in 7.',
      ['syJob','Job 2.4–10','22002004'],concordance),
    pause:'Simeon’s prayer takes in his accuser. The poet manages to get this into the mouth of the accuser himself. What reasons for fear, other than envy, can you find in [the bishop’s account](#/read/symeon-order)?',
    skip:['kontakion-5','Pass over the injury, the well and the disciplines of the wilderness. Meet the people who have come in search of healing.']},
  {movement:well,title:'A word that changes in the night',
    reading:st('Strophes 9–11 · pp. 89–90',89,3,
      'A man in pain seeks out a place where it will be hard for anyone to find him. A frightening dream disturbs the head of his community. Read the dream as the hymn’s account of the Lord’s concern for a missing person.',
      'Begin at 9, follow both searches and stop as the monks find the well. Read the small notes 45 and 46 at the foot of p. 90.',translation),
    pause:'Follow the little pronoun near the end of 10. Who can address the community as “you” here? Kuper points out that the change would be invisible to the ear. You would have to see it on the page.',
    skip:['kontakion-5','Return to the crowd at the foot of the column.']},
  {movement:well,title:'Two people ask for pity',
    reading:st('Strophes 12–16 · pp. 90–92',90,5,
      'Forced removal and physical hardship. The abbot asks forgiveness of a man whom the monks have just handled with violence.',
      'From the descent into the well in 12, read the two appeals, the departure and the weather of 16. At the end, turn back to the poet’s introduction to the speech in 13.',
      ['syPna','What the poet added · p. 82, note 18','page=4']),
    pause:'Simeon has no need to grant forgiveness from a position of strength. In his own eyes he too has fallen short. What difference might it make for a superior to have to begin again in the company of the person he has just punished?',
    skip:['kontakion-5','Begin again with the coming of the visitors.']},
  {movement:end,title:'Who put him up there?',
    reading:st('Strophes 17–18 · pp. 92–93',92,3,
      'There is a change of builder here. In the opening address it was Simeon who made a chariot of the pillar. Now the people have a hand in it.',
      'Start at the coming together of people near and far. Read through the blessing after the vision of the ladder on p. 93. Stop before news of the healings reaches his mother.',
      ['nnGenesis','Jacob · Genesis 28.12','01028012'],concordance),
    pause:'After the burning and freezing of the preceding lines the poet gives us a pain that nobody can see. Which does the work of gathering people, Simeon’s endurance or the possibility of relief? [Theodoret remembers](#/read/symeon-rivers) an altogether different reason for the column.'},
  {movement:mother,title:'At the end of the road',
    reading:st('Strophes 19–21 · pp. 93–94',93,4,
      'A mother has heard what her son has done for other people. Follow her all the way to the place where his visitors gather.',
      'Read 19, then the translator’s note 55 on the form of a single word. Go on through 20 and 21, stopping at the end of the mother’s speech.',
      ['syPitPdf','An earlier printing · XXVII.20–21, pp. 215–216','page=316'],['simeO','In the later commemoration',webText('Women, in general, were not permitted')]),
    pause:'The mother has been praying for you. Listen to what she expects of a man who prays for you too. What does it cost to put the refrain in her mouth at this point? In [another reading of the Greek](#/read/symeon-mother), watch how the prayer changes hands.'},
  {movement:mother,title:'He looks at her',
    reading:st('Strophes 22–24 · pp. 94–95',94,4,
      'Bereavement. The hymn asks us to see in her son’s refusal an undivided love of Christ. Hear out the woman who comes up against it. This is no rule for the treatment of a parent.',
      'Start at the answer to her appeal. Continue to the burial in 24. Read note 59 on the uncertain identity of the person who carries the answer.',
      ['syPna','The space the poem gives to this scene · pp. 97–98','page=19']),
    pause:'Who has to be dead before the two faces can turn towards one another? The poem’s defence of Simeon comes at just the point where a hearer might take most offence. The poet will need us to believe something quite extraordinary about the reach of a gaze.',
    skip:['kontakion-8','Go on to the hunted animal and the child.']},
  {movement:'What a name can do',title:'A name used to catch a doe',
    reading:st('Strophes 25–28 · pp. 95–96',95,5,
      'Violence towards an animal, an illness in a child and a wound attributed to the devil. Keep these images of peril and deliverance within the world of the poem.',
      'Read to the end of 28. Then read notes 64 and 69. The first concerns the behaviour of a snake, the second what survives of the closing prayer.',concordance),
    pause:'The name a sick person might call upon for help has been used against a creature fleeing for its life. Turn back to the hind in 15. Who was she then? At the tomb listen once more to the refrain. Could those who hunted her count themselves among the people for whom he is praying?'}
]

export default {
  sources,
  books:{
    [work]:{title,by,genre:'Prayer',scope:'Proem and 28 strophes · Kuper’s complete English translation on eleven pages',
      note:'Follow a pilgrim whose feet seem to fly. In one stanza a woman who has had to do without her son for years becomes an intercessor for the whole company singing the hymn. Read 19 first if you wish. Then go back and discover whose line it was that she took over.',
      borrow:'Kuper keeps the acrostic. Read the initials down the page, starting after the proem. A name emerges, an ancient way of signing a poem. For the reasons the editors doubt that signature, read pp. 81–84 before ordering the Greek.',
      editions:[
        ['syPna','Start at p. 86. Note 30 explains how to read the initials. Then read straight on through 28, keeping an ear for the refrain.','page=8'],
        ['syPnaFile','Download a copy for reading away from the screen. Start at printed p. 86.'],
        ['syKu','Kuper’s introduction, translation and comparison with the Life under the name of Antony. Choose PDF.'],
        ['syMaasN','For study in Greek, borrow this volume of doubtful works. Ask for no. 70, pp. 71–78.'],
        ['syMaasPreview','The printed key to the manuscripts. Look for 70 beside A, G, J, M and b, then consult Kuper’s note 27.','page=14'],
        ['syPitPdf','An earlier edition with one stanza missing from the encounter with his mother. It numbers the proem. The parallel reading here begins at 20.','page=311'],
        ['syTropar','For the liturgical use of the opening alone, read the second short prayer.']
      ]}},
  guides:{[work]:guide},
  extras:{
    'symeon-mother':{person:'simeon-stylite',title:'Look at my widow’s dress',
      reading:{work,source:'syPitPdf',span:'Hymn XXVII · 20–24, pp. 215–216',anchor:'page=316',local:['pitra',0,4],minutes:4,
        lead:'The mother sets out to see her son and dies without seeing him. This older printing of a Byzantine hymn differs at just the moment when she comes near. The dots at each close invite the hearer to finish the prayer.',
        cue:'Read all five stanzas in the version printed by Pitra. Notice what the mother asks her son to look at and what he eventually sees.',
        references:[['syPna','Kuper · 19–24 in the fuller text, pp. 93–95','page=15'],['syAn','The Greek Life · 14, pp. 36 and 38','page=658']]},
      note:'If someone goes to the trouble of putting her plea into the hymn, they are asking Christians to sing it. What might this do to a person quite sure that it was right to keep her out? [Return to her arrival](#/read/kontakion-6) in Kuper’s version.'}
  }
} satisfies Batch

export const pitraNotes:Record<number,[string,string,Citation[]]>={
  0:['Who is praying?','Pitra prints πρεσβεύοντι. She comes to the man who is interceding. In the text translated by Kuper the word ποιοῦσα makes the traveller herself the one interceding for us all. Read his note 55. His next stanza gives the prohibition and her grief. Pitra signals a stanza missing at this point. He counts the opening address as 1, so by the time we reach the mother’s speech the two sets of numbers agree again.',
    [['syPitPdf','Pitra · 20 and note below, p. 215','page=316'],['syPna','Kuper · strophes 19–20 and note 55','page=15']]],
  1:['What a poet may give','In [the Greek Life](#/read/stylite-6) the mother tries to climb the wall. Here we hear her voice. The poet has given her words with which to make a claim on her son. Does she speak of the tomb before or after her son promises that she will see him in the world to come?',
    [['syPna','Kuper · p. 82, especially note 19','page=4'],['syAn','Antony · Section 14, p. 38','page=660']]],
  2:['The bearer of the message','Antony is the name under which a Greek Life of the saint has come down. In this telling he has to deliver a painful message. The line naming him is metrically awkward. Kuper marks it with small daggers and reports an alternative that leaves the name out.',
    [['syPna','Strophe 22 and note 59','page=16'],['syPitPdf','Pitra · 22, p. 216','page=317']]],
  3:['The second answer','The promise has changed. Now she is to see him at once. Compare the place in [the church reading](#/read/simeon-stylite) where a single reply is enough. In the Greek here one adjective in the scan is hard to make out and I have put the uncertain reading in brackets. For “beyond words” I follow Pitra’s Latin, ineffabili.',
    [['syPitPdf','Greek and Latin side by side · 23, p. 216','page=317'],['simeO','The account of Martha',webText('Women, in general, were not permitted')]]],
  4:['One request granted','The mother asked her son to look at her. He does. What evidence does the poet give us for what this means to her? The hymn includes the response of the bystanders. It would take very little to turn their fear into a sentiment more convenient for us.',
    [['syPna','Strophe 24 · p. 95','page=17'],['syEvI','Another visitor to the enclosure · I.14',webText('Let me, however, add a record')]]]
}
