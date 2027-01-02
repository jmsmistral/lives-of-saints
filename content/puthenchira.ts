import {s,webText,journalViewer,type Batch} from './batch.ts'
import type {Source} from './model.ts'

const ref=(...args:Parameters<typeof s>):Source=>({...s(...args),checked:'2026-12-28'})
const who='Mariam Thresia'
const author='Jossy Veliyan CMC'
const title='Saint Kuriakose Elias Chavara the Founder of the Women TOCD in Kerala'
const full='Crucified with Christ for All: A Biography of Bl. Mariam Thresia'
const profile='George Nedungatt SJ – A Profile'
const spiritual='Mariam Thresia, A Great Mystic'
const voice='Writings of Mother Mariam Thresia'
const archive='In the long list open Shepherd’s Voice October 2019. The two titles are in bold immediately before the closing wish and signature.'
export default {
  sources:{
    mtProfile:journalViewer(ref(profile+' · bibliography','Sunny Kokkaravalayil SJ','Iustitia 13 (2022), pp. 13–44. The list of Nedungatt’s books on p. 25 includes the biography as no. 14. On p. 24 the author explains how he obtained the list.','https://dvkjournals.in/index.php/iu/article/download/3935/3385/8356','Borrow')),
    mtFATRI:ref('Family Apostolate Mission of the FATRI – A Historical Study','V. M. Bindhu','International Journal of Current Research 10.4 (2018), pp. 68,149–68,152. See references on the last page for the 2002 Life, with a citation of p. 148.','https://www.journalcra.com/sites/default/files/issue-pdf/29732.pdf','Borrow'),
    mtDelhi:ref('Saint Mariam Thresia (1876–1926) · two recommendations','Anil Couto, Archbishop of Delhi','Shepherd’s Voice, October 2019. A bibliographical recommendation for both books. Neither text is included. Requires JavaScript.','https://www.archdiocesedelhi.org/shepherd.aspx','Uncertain'),
    mtBlog:ref('Books and Articles by Rev. Dr. A. Mathias Mundadan CMI','CMI Preshitha Province, Coimbatore','Memorial bibliography, 3 September 2012. Two entries for 1991 use the spellings Mariyam Thressia and Marium Theresa.','https://mathiasmundadan.blogspot.com/2012/09/books-and-articles-by-rev-dr-mathias.html','Borrow'),
    mtQuotes:ref('A Healthy Multi-Ethnic Formation of the Religious Candidates','Christy Varghese CHF','Herald of the East 13.1 (January–June 2017), pp. 99–111. The whole article is here. Only short quotations from Mariam Thresia’s writings, in sections 16.1 and 16.6.','https://chavaralibrary.in/UploadedFiles/Articles/Article_PDF_SAINT%20KURIAKOSE%20ELIAS%20CHAVARA%20%20A%20Closer%20Walk%20with%20Jesus6_15_2024_10_46_24_AM.pdf','Preview'),
    mtWomen:ref(title,author,'Bangalore, Dharmaram Publications, 2015. ISBN 9789384964016. In the Chavara Library PDF see printed pp. 94–95, 176–178 and 425.','https://chavaralibrary.in/UploadedFiles/Books/Book_PDF_Saint%20Kuriakose%20Elias%20Chavara%20the%20Founder%20of%20the%20Women%20TOCD%20in%20Kerala10_12_2020_12_43_56_AM.pdf'),
    mtJoseph:ref('Venerable Fr. Joseph Vithayathil','Santhitheeram','The paragraph beginning with the bishop’s instructions distinguishes the autobiographical notes from the letters. A community account.','https://www.santhitheeram.org/Joseph_Vithyathil.html')
  },
  books:{
    'nedungatt':{title:full,by:'George Nedungatt SJ',genre:'Life',scope:'Book-length biography · Mannuthy, 2002',
      note:'The Life I would ask for first in a library. Its author had helped to make the case for recognising her sanctity. He had a particular reason to ask how far the foundation of the congregation was her own work. Read the whole if you can, with Veliyan’s account open at the point where the priest and the bishop enter the argument.',
      borrow:'Ask for Holy Family Publications, Mannuthy, 2002. Veliyan directs readers to pp. 128–136 for the roles in the foundation. The full book has not been examined here.',
      editions:[['mtProfile','Books 7–10, 14 and 15. Read Marian in no. 14 as Mariam. The Star of the Families, compiled by Sister Sujata CHF in 2006, is a selection from this biography.','page=13'],['mtFATRI','For the publisher. Compare the bibliography of Veliyan on printed p. 425.','page=4'],['mtDelhi','Couto gives Kochi, Little Flower Press, for the same year. '+archive]]},
    'mariam-writings':{title:voice,by:who,genre:'Own words',scope:'Collected writings · very short passages available here through a later author',
      note:'The hardest voice to get at in this part of the library. The diary so often cited is the priest’s. For the woman’s own words look for the book edited by A. M. Mundadan. Begin here with three fragments used by a later sister to think about living with people from different backgrounds. Turn back to the collection if you can. Whom was Mariam Thresia addressing on each occasion?',
      borrow:'Ask for the 1991 volume from the Holy Family Generalate, Mannuthy, Trichur. The precise contents, translation history and relationship to the printing cited by Varghese have yet to be established.',
      editions:[['mtQuotes','Note 13 gives The Writings of Mother Mariam Thresia, Trichur, Ebenezer Printers, 1994. Follow notes 13, 19 and 21 to pp. 120, 161 and 124 in that citation. The passages in the article are in English.','page=107'],['mtBlog','Look under Writings of Mother Marium Theresa and the Malayalam title Mother Mariyam Thressiayude Likhithangal. Both entries are dated 1991. Check the language when enquiring.',webText('Mother Mariyam Thressiayude Likhithangal')]]},
    'a-great-mystic':{title:spiritual,by:'Ruby Therese CHF',genre:'Life',scope:'A sister’s book on the foundress · extent unknown',
      note:'An alternative for a reader drawn to the question of contemplation on the days she was out visiting. What might a member of the community she founded notice in those visits? Read Sister Abhaya Rose’s short account first. It will give you something specific to look for if you find the book.',
      borrow:'Thrissur, Holy Family Publications, 2016. Recommended by Archbishop Anil Couto. The bibliographical notice is the evidence here. Contents and availability are unconfirmed.',
      editions:[['mtDelhi',archive]]},
    'who-founded':{title,by:author,genre:'Commentary',scope:'Two selections from a study of religious foundations in Kerala',
      note:'A book about [Chavara](#/lives/chavara) has an unusually good question to put to the story of the four women. What does it take to be called a founder? Read these two short discussions together. Watch the author testing a distinction on more than one community. The details of one foundation will not settle the history of the other.',
      editions:[['mtWomen','Read pp. 176–178, then pp. 94–95. The note on p. 176 gives references to the writings of Mariam Thresia and the biography by Nedungatt. On p. 95 the text calls the priest Thomas in one place. The footnote and the later discussion name Joseph.','page=202']]}
  },
  extras:{
    'mt-founder':{person:'mariam',title:'Who founded the house?',note:'The bishop had to act before the Church could recognise a new congregation. What exactly was there for him to recognise? Look for two verbs that seem to do much the same work until the author separates them.',reading:{
      source:'mtWomen',span:'The Norms for the Identity of the Founder · pp. 176–178',anchor:'page=202',minutes:5,cue:'On p. 176 find George Nedungatt and the Congregation of the Holy Family, after the lines about Don Bosco. Continue to the heading Conclusion on p. 178. Attend to the change of speaker in the indented passage.',
      references:[['mBeat','The act of the bishop in May 1914',webText('In 1903 Mariam Thresia')],['mOther','The name given to Vithayathil by the sisters · chapter 7','page=27'],['mtProfile','The biographer and his other responsibilities · p. 16','page=4']]}},
    'mt-women':{person:'mariam',title:'Before a bishop could recognise it',note:'How much of the idea for the house could already be seen on the roads around Puthenchira? Look for the companions in the sentence that runs over the page.',reading:{
      source:'mtWomen',span:'The Norms for the Identity of the Founder · pp. 94–95',anchor:'page=120',minutes:3,cue:'Find the case of the Congregation of the Holy Family in Kerala on p. 94. Read through the reference to spiritual guidance and support on p. 95, note 22. Here the text slips from Joseph to Thomas. The diary in note 20 belongs to Joseph.',
      references:[['mtWomen','The two books cited for the story · bibliography, p. 425','page=570']]}},
    'mt-words':{person:'mariam',title:'A word about forgiveness',note:'Mariam Thresia’s sentence is the one with note 13. The discussion of what it means to acknowledge an injury comes from a later generation. Who is included in the little word us?',reading:{
      source:'mtQuotes',span:'Christy Varghese · Section 16.1, p. 107',anchor:'page=107',minutes:2,cue:'Read the paragraph under Forgiveness with notes 12 and 13. Stop at Sensitivity. You are seeing one sentence as quoted, many years later, by a member of the congregation.',
      references:[['mtBlog','The two entries for 1991',webText('Mother Mariyam Thressiayude Likhithangal')],['mtWomen','The 1991 Writings in a scholarly bibliography · p. 425','page=570']]}},
    'mt-two':{person:'mariam',title:'The mother and her children',note:'A single paragraph can hold the voices of several generations. Which phrases does Varghese take from the foundress? What might children of one mother learn about love before anyone teaches them to be loving?',reading:{
      source:'mtQuotes',span:'Christy Varghese · Sections 16.5–16.6, pp. 108–109',anchor:'page=108',minutes:3,cue:'Start at Appreciation. Read through Fraternal Love. Note 18 cites the writings of the priest. Notes 19 and 21 cite those of Mariam Thresia. The lovely image of salt in food comes from a third source.',
      references:[['geLove','Loving someone you can see · 1 John 4.19–21','70004019'],['syMk3','A circle of relatives · Mark 3.31–35','49003031']]}},
    'mt-box':{person:'mariam',title:'Papers for the bishop',note:'What will let us hear a voice other than the spiritual director’s? Look for the period of time the autobiographical notes are said to cover. The two accounts are close to the same community.',reading:{
      source:'mtJoseph',span:'Autobiographical notes and letters · one paragraph',anchor:webText('According to the direction of the Bishop'),minutes:2,cue:'Find the paragraph beginning with the bishop’s directions. Read to the double anniversary on 8 June. Set aside the interval given in the account. The deaths in 1926 and 1964 were thirty-eight years apart.',
      references:[['mOther','The handover of 1957 · p. 26','page=26'],['mArchive','How to identify the two manuscripts · notes 3 and 4','page=8']]}},
    'mt-hands':{person:'mariam',title:'In the hands of the council',note:'On one page a sister attributes the strength of the new congregation to the priest. On the next she tells us about the moment he put the administration into other hands. Watch the succession of speakers.',reading:{
      source:'mOther',span:'Chapter 7 · pp. 27–28',anchor:'page=27',minutes:4,cue:'Read both pages of the chapter on the co-founder. At the bottom of p. 28, who could almost make you forget that the community ever had a foundress?',
      references:[['mtWomen','The distinction between a founder and a co-founder · pp. 176–178','page=202']]}},
    'mt-bells':{person:'mariam',title:'Why such a tall belfry?',note:'A story about what the priest expected the bell to be used for one day. The book was published before her canonisation. This moment in her life after death is the beatification of 2000.',reading:{
      source:'mOther',span:'After the story · p. 34',anchor:'page=34',minutes:1,cue:'At the top of the page read the two paragraphs headed Belfrey. Stop before Monstrance. The second ringing celebrates a different person and a different recognition.'}},
    'mt-visits':{person:'mariam',title:'Leaving a house in order to pray for it',note:'To remember a household in prayer required her to remember quite particular people. The same account that defends her freedom to visit is very confident that she knows what is good for them. Where would you look for their own account?',reading:{
      source:'mAbhaya',span:'The visits and the sacraments',anchor:webText('Mariam Thresia visited, consoled'),minutes:3,cue:'Read from the list of things she did for families to the paragraph on the children she brought to the convent. Stop before the paragraph about purgatory. Treat the claims of healing as testimony from her community.',
      references:[['mOther','An occasion on which she stayed at home · pp. 25–26','page=25'],['syMk3','Who counts as family? · Mark 3.31–35','49003031']]}}
  }
} satisfies Batch
