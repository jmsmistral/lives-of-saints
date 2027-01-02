import {s,webText} from './batch.ts'
import type {Citation,Reading,Sources} from './model.ts'
import {scan,olympiaSources} from './olympia-texts.ts'

export const work='on-harm'
const day='2026-12-28'
const author='John Chrysostom'
const greek=(title:string,url:string)=>s(title,'Septuagint','H. B. Swete, ed., The Old Testament in Greek II. Cambridge University Press, 1896. First1KGreek, Perseus.',url,'Free','Greek',day)
const bible=(title:string,url:string)=>s(title,'New American Bible, Revised Edition','United States Conference of Catholic Bishops.','https://bible.usccb.org/bible/'+url,'Free','English',day)
export const harmSources:Sources={
  zxPress:{...olympiaSources.zcPress,title:olympiaSources.zcNemo.title,edition:'Tr. W. R. W. Stephens, Nicene and Post-Nicene Fathers, first series, IX, 1889. See pp. 269–270 for his introduction, 271–284 for the text. University of Toronto copy. Add 12 to the page number. PDF, about 56 MB.'},
  zxPlato:s('Apology · 30','Plato','Tr. Harold North Fowler, ed. W. R. M. Lamb, 1914. Perseus. See 30c–d.','https://beta.perseus.tufts.edu/urn%3Acts%3AgreekLit%3Atlg0059.tlg002.perseus-eng2%3A30/','Free','English',day),
  zxSeneca:s('On the Firmness of the Wise Man','Seneca','Addressed to Serenus. Tr. Aubrey Stewart, Minor Dialogs, Bohn’s Classical Library, London, George Bell and Sons, 1900, pp. 22–47. Wikisource. See especially IV.','https://en.wikisource.org/wiki/On_the_Firmness_of_the_Wise_Man','Free','English',day),
  zxReview:s('Review of Lettre d’exil · À Olympias et à tous les fidèles','Pierre Courcelle','Revue des Études Anciennes 67.1–2, 1965, pp. 268–270. See the opening on the character of the work and the three texts of the winter of 406–407. Persée.','https://www.persee.fr/doc/rea_0035-2004_1965_num_67_1_3745_t1_0268_0000_2','Free','French',day),
  zxPhi:s('Homily 8 on Philippians',author,'Tr. John A. Broadus. Nicene and Post-Nicene Fathers, first series, XIII, 1889. Revised by Kevin Knight for New Advent.','https://www.newadvent.org/fathers/230208.htm','Free','English',day),
  zxMt:s('Homily 76 on Matthew',author,'Tr. George Prevost, revised by M. B. Riddle. Nicene and Post-Nicene Fathers, first series, X, 1888. Revised by Kevin Knight for New Advent.','https://www.newadvent.org/fathers/200176.htm','Free','English',day),
  zxJon:s('Jonah · Text and Textual Variants for the Old Greek Book of Jonah','Septuagint','CATSS, University of Pennsylvania. Unicode edition by Christopher McCartney, 2005, from the text of Joseph Ziegler (1943) with supplements. Find 3.4 and read the last few words before 3.5.','https://ccat.sas.upenn.edu/gopher/text/religion/biblical/lxxvar/active/05Jonah.html','Free','Greek',day),
  zxDan:s('Daniel · Old Greek and Theodotion','A New English Translation of the Septuagint','Tr. R. Timothy McLay. Oxford University Press, 2007. See p. 991 on the two texts, p. 999 for 3.16–18 and p. 1000 for the prayer. University of Pennsylvania, PDF.','https://ccat.sas.upenn.edu/nets/edition/40-daniel-nets.pdf','Free','English',day),
  zxJob:greek('Ἰώβ · Job 11','https://beta.perseus.tufts.edu/urn%3Acts%3AgreekLit%3Atlg0527.tlg032.1st1K-grc1%3A11/'),
  zxHoney:greek('Παροιμίαι · Proverbs 27','https://beta.perseus.tufts.edu/urn%3Acts%3AgreekLit%3Atlg0527.tlg029.1st1K-grc1%3A27/'),
  zxRock:greek('Ψαλμοί · Psalm 80','https://beta.perseus.tufts.edu/urn%3Acts%3AgreekLit%3Atlg0527.tlg027.1st1K-grc1%3A80/'),
  zxSick:greek('Ψαλμοί · Psalm 104','https://beta.perseus.tufts.edu/urn%3Acts%3AgreekLit%3Atlg0527.tlg027.1st1K-grc1%3A104/'),
  zxJob11:bible('Job 11','job/11'),
  zxProverbs27:bible('Proverbs 27','proverbs/27'),
  zxPsalm81:bible('Psalm 81','psalms/81'),
  zxLuke14:bible('Luke 14','luke/14'),
  zxDeuteronomy8:bible('Deuteronomy 8','deuteronomy/8'),
  zxPsalm106:bible('Psalm 106','psalms/106'),
  zx2Kings21:bible('2 Kings 21','2kings/21'),
  zx2Kings22:bible('2 Kings 22','2kings/22'),
  zx2Kings23:bible('2 Kings 23','2kings/23'),
  zxJob19:bible('Job 19','job/19'),
  zxNumbers21:bible('Numbers 21','numbers/21'),
  zxJudah:bible('2 Chronicles 20','2chronicles/20'),
  zxShoes:s('Deuteronomy 29.1–5','New American Bible, Revised Edition','Bible Gateway. Moses recalls the journey through the wilderness.','https://www.biblegateway.com/passage/?search=Deuteronomy%2029%3A1-5&version=NABRE','Free','English','2026-12-28'),
  zxLuke9:bible('Luke 9','luke/9'),
}

export const consequences:Citation=['nvSe','The harm to a victim · For the Life of the World, paragraph 43','page=35']
export const protection:Citation=['nvSe','Defending a neighbour · Paragraph 45','page=37']
export const safe:Citation=['thomPastoral','When I Call for Help · Scripture and Church Teachings',webText('Men who abuse often use Ephesians')]
export const free:Citation=['zcDuress','Fear and responsibility · 1735',webText('Imputability and responsibility for an action')]
export const jew:Citation=['nvSe','The continuing life of Israel · Paragraph 57','page=46']
export const council:Citation=['steinCouncil','Nostra aetate · Paragraph 4']
export const barry:Citation=['nvExile','Jennifer Barry on the court and the philosophers · pp. 97–98','page=120']
export const plato:Citation=['zxPlato','Socrates to the jurors · 30c–d']
export const seneca:Citation=['zxSeneca','Seneca’s catapults · IV','IV.']
export const furnace:Citation=['zxDan','Read both columns · Daniel 3.16–18, p. 999','page=9']
export const prayer:Citation=['zxDan','The prayer · p. 1000','page=10']
export const post=scan(296,'What he asks Olympias to do')
export const press=(p:number,name:string):Citation=>['zxPress',name+' · p. '+p,'page='+(p+12)]
export const page=(p:number,name:string):Citation=>['zcHarm',name+' · p. '+p,'page='+p]
export const column=(c:number,name:string):Citation=>{
  const pair=Math.floor((c-459)/2)
  return ['zcPg',name+' · col. '+c,'page='+(73+2*pair-pair%2)]
}

export function sit(start:number,end:number,p:string,first:number,c:number,span:string,minutes:number,lead:string,cue:string,...refs:Citation[]):Reading{
  return {source:'zxPress',work,local:[work,start,end],anchor:'page='+(parseInt(p)+12),
    span:span+' · '+(p.includes('–')?'pp. ':'p. ')+p,minutes,lead,cue,
    references:[page(first,'Greek'),column(c,'Compare the printed Greek'),...refs]}
}
