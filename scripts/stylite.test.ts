import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {books,guides,lives,passageBooks,reading,sources,stops} from '../content/library.ts'
import {beforeText,originals,plates,textualNotes} from '../content/local.ts'
import {passage,readingHtml} from '../src/life.ts'

type Section = [string,string,string?]
const rows=(file:string):Section[]=>JSON.parse(readFileSync('public/text/'+file+'.json','utf8'))

test('Theodoret XXVI follows the Greek edition through the prayer, with four parallel texts',()=>{
  const data=rows('teleda')
  const readings='snow order bassus smith rivers beard chief sheaf ravenna ninth honey'.split(' ').map(k=>'symeon-'+k)
  const seen:number[]=[]
  assert.equal(data.length,26)
  assert.equal(data.filter(a=>a[2]).length,4)
  assert.deepEqual(originals.teleda[3],[9,22,23,25])
  for(const key of readings){
    const r=reading(key),[k,i,j]=r.local!
    assert.equal(k,'teleda')
    assert.equal(passageBooks[key],'syrian-monks')
    assert.equal(r.source,books['syrian-monks'].editions[0][0])
    assert.equal(sources[r.source].by,'Theodoret of Cyrrhus')
    assert.equal(r.anchor,'page='+(622+parseInt(data[i][0].split(' · ')[1])))
    const html=readingHtml(r,data)
    assert.equal(html.split('lang="grc"').length-1,data.slice(i,j+1).filter(x=>x[2]).length)
    for(let n=i;n<=j;n++)seen.push(n)
  }
  assert.deepEqual(seen,Array.from(data.keys()))
  assert.match(data[9][2]!,/γνώμη/)
  assert.match(data[23][1],/conversation with God/)
  assert.match(data[25][1],/the way of life of the Gospel\.$/)
  assert.match(beforeText(reading('symeon-order')),/read\/symeon-smith/)
  assert.match(beforeText(reading('symeon-bassus')),/read\/symeon-smith/)
  assert.match(textualNotes.teleda[24][1],/Jews/)
  assert.match(textualNotes.teleda[25][1],/variant/)
})

test('The Syriac Life runs through the subscription with both page systems intact',()=>{
  const data=rows('telneshe'), parts=guides.telneshe
  assert.equal(parts.length,61)
  assert.equal(data.length,128)
  assert.match(data[0][1],/^The Heroic Deeds of Mar Simeon/)
  assert.deepEqual(data.at(-1),['198','Here endeth the glorious life of the blessed Mar Simeon.'])
  const seen=new Set<number>(), pages=new Set<number>(), folds=[]
  for(const [i,part] of parts.entries()){
    const r=part.reading, [k,first,last]=r.local!
    assert.equal(k,'telneshe')
    assert.equal(r.source,'syLentPdf')
    assert.equal(first,seen.size)
    assert.equal(r.anchor,'page='+(parseInt(data[first][0])-101))
    if(r.intervening)folds.push(i+1)
    if(part.skip){
      const stop=stops[part.skip[0]]
      assert.equal(stop.book,k)
      assert.ok(stop.index>i)
    }
    for(let j=first;j<=last;j++){
      seen.add(j)
      const [a,b=a]=data[j][0].split('–').map(Number)
      for(let p=a;p<=b;p++)pages.add(p)
    }
  }
  assert.equal(seen.size,data.length)
  assert.deepEqual([...pages],Array.from({length:88},(_,i)=>i+111))
  assert.deepEqual(folds,[6,33,35,43])
  assert.match(parts[0].reading.span,/111–112 · Bedjan 507–509/)
  assert.match(parts.at(-1)!.reading.span,/198 · Bedjan 643–644/)
  for(const [, ,refs] of Object.values(textualNotes.telneshe)){
    for(const [id,where,anchor] of refs??[]){
      const n=Number(where.match(/p\. (\d+)$/)?.[1])
      if(id==='syLentPdf')assert.equal(anchor,'page='+(n-101),where)
      if(id==='syBedjanPdf'&&n>=507)assert.equal(anchor,'page='+(671-n),where)
    }
  }
})

test('The short visits return to the same text without taking over a place in the whole Life',()=>{
  const data=rows('telneshe')
  for(const [id,pattern] of Object.entries({
    keys:/take away from thee those keys/,litter:/free thy slaves/,harvest:/the gleaners/,rain:/these children pleading/,
    why:/For on the ground/,shoulder:/on the shoulder/
  })){
    const key='symeon-'+id, r=reading(key)
    assert.equal(passageBooks[key],'telneshe')
    assert.equal(stops[key],undefined)
    assert.match(readingHtml(r,data),pattern)
  }
  assert.deepEqual(reading('symeon-keys').local,reading('telneshe-36').local)
  assert.equal(plates.telneshe[24],'syToken')
  assert.match(readingHtml(reading('telneshe-11'),data),/symeon-token.jpg/)
  assert.match(readingHtml(reading('telneshe-9'),data),/#\/read\/ephrem-ember/)
  const last=passage('telneshe-61')
  assert.match(last,/href="#\/read\/symeon-colophon"/)
  assert.equal(reading('symeon-colophon').anchor,'page=7')
  assert.equal(reading('symeon-colophon').source,'syHV')
  const problem=passage('telneshe-58')
  assert.ok(problem.indexOf('antisemitism')>=0&&problem.indexOf('antisemitism')<problem.indexOf('<article'))
  assert.match(problem,/#\/read\/telneshe-59/)
  const sources=readingHtml(reading('telneshe-58'),data)
  assert.match(sources,/Massa/)
  assert.match(sources,/Bartholomew/)
  assert.match(sources,/Nostra aetate/)
})

test('Evagrius keeps both sides of the exchange and the breaks in the letter to Basil',()=>{
  const data=rows('evagrius')
  const stations=['foot','prefect','wall','star','basil'].map(k=>'symeon-'+k)
  assert.deepEqual(stations.flatMap(key=>{
    const r=reading(key),[name,a,b]=r.local!
    assert.equal(name,'evagrius')
    assert.equal(r.source,'syEvWPdf')
    assert.equal(r.references![0][0],'syEvGPdf')
    assert.equal(passageBooks[key],'evagrius')
    const html=readingHtml(r,data)
    for(const panel of ['parallel-text','textual-note'])assert.equal(html.split('class="'+panel+'"').length-1,1+b-a)
    return data.slice(a,b+1)
  }),data)
  assert.equal(data.length,11)
  assert.match(data[5][1],/nearly thirty stadia/)
  assert.match(data[5][2]!,/τριακοσίους/)
  for(const i of [1,10])assert.match(data[i][2]!,/ἴσχυε καὶ ἀνδρίζου/iu)
  assert.match(data[9][2]!,/^Καὶ μετ’ ὀλίγα/)
  assert.match(data[10][1],/^And afterwards/)
  assert.match(data[10][1],/most faithful laity\.”$/)
  assert.match(passage('symeon-prefect'),/#\/read\/symeon-wall/)
  assert.match(passage('symeon-wall'),/#\/read\/symeon-star/)
})

test('The hymn follows Kuper’s proem and all 28 strophes, with the gap in the older printing kept apart',()=>{
  const plan=guides.kontakion
  assert.match(sources.syPna.url,/viewer\.html\?file=/)
  assert.match(sources.syPnaFile.url,/article\/download\//)
  assert.deepEqual(plan.map(p=>p.reading.anchor),[8,9,11,12,14,15,16,17].map(n=>'page='+n))
  assert.deepEqual(plan.map(p=>p.reading.span.split(' · ')[0].split(' ').at(-1)),['1–3','4–8','9–11','12–16','17–18','19–21','22–24','25–28'])
  for(const [i,{reading:r,skip}] of plan.entries()){
    assert.equal(r.source,'syPna')
    assert.equal(r.local,undefined)
    assert.equal(stops['kontakion-'+(i+1)].book,'kontakion')
    assert.match(passage('kontakion-'+(i+1)),/Read in the journal/)
    if(skip)assert.match(passage('kontakion-'+(i+1)),new RegExp('#/read/'+skip[0]))
  }
  const data=rows('pitra'),r=reading('symeon-mother')
  assert.deepEqual(r.local,['pitra',0,4])
  assert.equal(passageBooks['symeon-mother'],'kontakion')
  assert.deepEqual(data.map(x=>x[0].split(' · ')[0]),['20','21','22','23','24'])
  assert.match(data[0][2]!,/πρεσβεύοντι…$/)
  assert.match(data[1][2]!,/^…/)
  assert.equal(r.anchor,'page=316')
  const html=readingHtml(r,data)
  assert.match(html,/ποιοῦσα/)
  assert.match(html,/class="stanza"/)
  assert.equal(html.split('class="parallel-text"').length-1,5)
})

test('The Paris Life covers A in order, including the change of witness halfway down page 64',()=>{
  const data=rows('mandra'),parts=guides.stylite
  assert.equal(parts.length,15)
  const sections=data.map(([heading])=>Number(heading.split(' · ')[0].slice(1)))
  assert.deepEqual(sections,[...Array.from({length:21},(_,i)=>i+1),28,29,30,31,32,33])
  const traversed:number[]=[]
  for(const [i,part] of parts.entries()){
    const r=part.reading,id='stylite-'+(i+1)
    const [file,a,b]=r.local!
    assert.equal(file,'mandra')
    assert.equal(r.source,'syAn')
    assert.equal(r.work,'stylite')
    assert.equal(r.anchor,'page='+(622+parseInt(data[a][0].split(' · ')[1])))
    if(part.skip){
      const next=stops[part.skip[0]]
      assert.ok(next && next.part.reading.work==='stylite')
      assert.match(passage(id),new RegExp('#/read/'+part.skip[0]))
    }
    const body=readingHtml(r,data)
    for(let n=a;n<=b;n++){
      traversed.push(sections[n])
      assert.ok(textualNotes.mandra[n][2]?.length)
    }
    assert.equal(body.split('lang="grc"').length-1,data.slice(a,b+1).filter(x=>x[2]).length)
    if(a===21){
      assert.match(body,/Greek · pages 64, 66/)
      assert.match(body,/my whole body and in his clothes/)
      assert.match(body,/in your blessed rest/)
    }
    if(a===13){
      assert.match(body,/After twenty years/)
      assert.match(body,/read\/symeon-weep/)
      assert.match(body,/read\/symeon-torch/)
    }
  }
  assert.deepEqual(traversed,sections)
  assert.match(data.at(-1)![1],/Amen\.$/)
  assert.equal(reading('stylite-14').local?.[1],24)
  assert.equal(parts[13].skip?.[0],'stylite-15')
})

test('The two Vatican codices and Latin comparison have distinct locators and independent passages',()=>{
  const x=rows('mandra-vatican'),l=rows('mandra-latin')
  const ids=['symeon-torch','symeon-city','symeon-monday','symeon-scribe']
  for(const [k,id] of ids.entries()){
    const r=reading(id)
    assert.deepEqual(r.local,['mandra-vatican',k,k])
    assert.equal(r.source,'syAnX')
    assert.equal(r.anchor,'page='+(622+[37,51,65,77][k]))
    assert.match(readingHtml(r,x),/lang="grc"/)
    assert.equal(passageBooks[id],'stylite')
    assert.ok(r.references?.some(([key])=>sources[key].url.endsWith('/MSS_Ott.gr.1/00'+[13,17,19,21][k])))
  }
  assert.match(x[0][1],/twenty-seven years/)
  assert.match(x[2][1],/Amen, amen\./)
  assert.match(x[2][1],/His whole body/)
  assert.match(x[3][1],/reads or copies/)
  const r=reading('symeon-weep')
  assert.equal(r.source,'syAnL')
  assert.deepEqual(r.local,['mandra-latin',0,2])
  assert.equal(r.anchor,'page=659')
  assert.equal(readingHtml(r,l).split('lang="la"').length-1,3)
  assert.match(l[1][2]!,/semet ipsam compescuit\.$/)
  assert.doesNotMatch(l[1][1],/buried/)
  assert.match(l[2][1],/straight away/)
  for(const id of ['stylite-6','stylite-12','symeon-weep',...ids]){
    const r=reading(id)
    assert.ok(!r.span.startsWith(sources[r.source].title.split(' · ').at(-1)!+' · '))
  }
})

test('The instructions and the answer from Panir keep separate authors and point into adjacent pages',()=>{
  const data=rows('panir'),parts=guides.panir
  assert.equal(data.length,28)
  assert.equal(parts.length,9)
  let next=0
  for(const [i,part] of parts.entries()){
    const id='panir-'+(i+1),r=reading(id)
    const [key,a,b]=r.local!
    assert.equal(key,'panir')
    assert.equal(stops[id].book,key)
    assert.equal(r.work,key)
    assert.equal(a,next)
    assert.equal(r.source,i<5?'syPre':'syCos')
    assert.equal(r.anchor,'page='+(622+parseInt(data[a][0].split(' · ')[1])))
    assert.ok(r.cue&&part.pause)
    const html=readingHtml(r,data)
    assert.equal(html.split('lang="de"').length-1,b-a+1)
    for(let k=a;k<=b;k++){
      assert.ok(data[k][0].startsWith((k<16?'I.'+(k+1):'II.'+(k-15))+' · '))
      assert.ok(data[k][1].trim().length>80&&data[k][2]!.trim().length>80)
      assert.doesNotMatch(data[k][2]!,/[0-9^|]/)
    }
    next=b+1
  }
  assert.equal(next,data.length)
  assert.equal(parts[3].skip?.[0],'panir-6')
  assert.match(sources.syPre.by,/Attributed/)
  assert.match(sources.syCos.by,/Cosmas/)
  assert.match(data[21][2]!,/alte und neue \(Schuld\)/)
  assert.match(data[21][1],/old and new \[debt\]/)
  assert.match(data[27][1],/worship for ever\. Amen\.$/)
  assert.equal(Object.keys(textualNotes.panir).length,22)
  assert.match(textualNotes.telneshe[46][1],/#\/read\/panir-7/)
  assert.match(textualNotes.panir[11][1],/#\/read\/telneshe-20/)
})

test('Disputed letters keep their own headings and the testimony of an opponent separate',()=>{
  const data=rows('torrey')
  assert.equal(data.length,9)
  const at=[13,14,15,21],ids=['leo','stone','ephesus','voucher']
  let next=0
  for(const [i,id] of ids.entries()){
    const key='symeon-'+id,r=reading(key),[file,from,to]=r.local!
    assert.equal(passageBooks[key],'letters-on-the-pillar')
    assert.equal(file,'torrey')
    assert.equal(from,next)
    assert.equal(r.source,'syTorPdf')
    assert.equal(r.anchor,'page='+at[i])
    assert.equal(readingHtml(r,data).split('class="textual-note"').length-1,to-from+1)
    next=to+1
  }
  assert.equal(next,data.length)
  assert.match(data[0][1],/Council of Chalcedon/)
  assert.match(data[2][0],/heading · 267/)
  assert.match(data[2][1],/Theodoret/)
  assert.match(data[3][1],/on this stone/)
  assert.match(data[7][1],/Ephesus/)
  assert.doesNotMatch(data[7][1],/Chalcedon/)
  assert.match(data[8][1],/Alexander of Mabbōg and Andreas/)
  assert.doesNotMatch(data.map(x=>x[1]).join(' '),/Chalceclon|\||that 1 |[0-9]|one; assert/)
  assert.equal(sources.syWrt12154.url,'https://bl.syriac.uk/ms/29')
  assert.equal(sources.syWrt12155.url,'https://bl.syriac.uk/ms/30')
})

test('The meeting by the spring distinguishes leaves, pages and columns',()=>{
  const r=reading('symeon-spring'),data=rows('eudocia')
  assert.deepEqual(r.local,['eudocia',0,3])
  assert.equal(r.source,'syOtt87')
  assert.equal(passageBooks['symeon-spring'],'monks-of-palestine')
  assert.ok(sources.syOtt87.url.endsWith('/MSS_Ott.gr.373/0182'))
  assert.ok(sources.syVat110.url.endsWith('/MSS_Vat.gr.1589/0221'))
  assert.ok(books['monks-of-palestine'].editions.some(([id,,at])=>id==='syKat'&&at==='83'))
  const html=readingHtml(r,data)
  assert.equal(html.split('lang="grc"').length-1,4)
  for(const label of ['folios 87v–88r','folio 88r','page 271','columns 40–41'])
    assert.ok(html.replace(/<[^>]*>/g,'').includes('Greek · '+label))
  assert.match(data[0][2]!,/τοῦ αὐτοῦ ὕδατος/)
  assert.match(data[1][2]!,/πύργον/)
  assert.match(data[2][2]!,/παρορᾷς/)
  assert.doesNotMatch(data[3][2]!,/τοῦ αὐτοῦ ὕδατος/)
  assert.match(data[3][2]!,/τέκνον/)
})

test('One calendar volume, two leaves, two independent readings',()=>{
  const notice=reading('symeon-page')
  assert.deepEqual(notice.local,['september',0,0])
  assert.ok(sources[notice.source].url.endsWith('Vat.gr.1613/0024'))
  assert.equal(sources[notice.source].title,sources[reading('theodora-notice').source].title)
  assert.equal(plates.september[0],lives['simeon-stylite'].art)
  assert.notEqual(plates.menologion[0],plates.september[0])
  assert.match(rows('september')[0][2]!,/Λέοντος τοῦ μεγάλου/)
  assert.match(textualNotes.september[0][1],/457/)
  assert.deepEqual(textualNotes.september[0][2]?.filter(x=>x[0]==='syUrb').map(x=>x[2]),['page=28'])
  assert.match(textualNotes.menologion[0][1],/#\/read\/symeon-page/)
  assert.match(textualNotes.september[0][1],/#\/read\/theodora-notice/)
})

test('Simeon’s opening, comparison, deeper passage and whole texts stay distinct',()=>{
  const life=lives['simeon-stylite']
  assert.equal(life.reading.source,'simeO')
  assert.equal(reading('symeon-foot').source,'syEvWPdf')
  assert.deepEqual(life.recognition.map(row=>row[1]),['mci','simeO','syJuly'])
  assert.equal(life.deeper[2],'symeon-keys')
  assert.equal(passageBooks[life.deeper[2]!],'telneshe')
  const body=life.sections.flat().join(' ')
  for(const readingId of ['symeon-shoulder','stylite-12','panir-7','kontakion-6','symeon-foot','symeon-spring']){
    assert.ok(body.includes('#/read/'+readingId),readingId)
    assert.ok(life.books.includes(passageBooks[readingId]??stops[readingId]?.book),readingId)
  }
})
