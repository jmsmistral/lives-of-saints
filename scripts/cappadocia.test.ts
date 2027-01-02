import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {extras,guides,lives,passageBooks,reading,sources} from '../content/library.ts'
import {originals,plates,textualNotes} from '../content/local.ts'
import {passage,readingHtml} from '../src/life.ts'

type Section=[string,string,string?]
const rows=(id:string):Section[]=>JSON.parse(readFileSync('public/text/'+id+'.json','utf8'))

test('Both friends lead into the same complete oration. The dispute in the shorter reading can be opened in place.',()=>{
  const data=rows('praise'),work='praise-of-basil'
  for(const id of ['basil','gregory-nazianzus','basil-cells','basil-city','naz-farewell','naz-appendage']){
    assert.equal(passageBooks[id],work)
    assert.equal(sources[reading(id).source].by,'Gregory of Nazianzus')
  }
  const excerpt=lives['gregory-nazianzus'].reading
  assert.deepEqual(excerpt.local,['praise',14,20])
  const html=readingHtml(excerpt,data)
  assert.match(html,/Section 16[\s\S]*?<details id="intervening"[\s\S]*?Armenians[\s\S]*?Section 17[\s\S]*?Section 18[\s\S]*?<\/details>\s*<section id="text-18"><h3 class="">Section 19/)
  assert.equal(data.length,82)
  const sections:number[]=[]
  for(const [i,part] of guides[work].entries()){
    const r=part.reading,[k,a,b]=r.local!
    assert.equal(k,'praise')
    assert.ok(!r.intervening)
    assert.equal(r.anchor,'page='+(74+Number(r.span.match(/pp?\. (\d+)/)?.[1])))
    if(part.skip)assert.equal(part.skip[0],work+'-'+(i+2))
    for(let j=a;j<=b;j++){
      assert.equal(data[j][0].split(' · ')[0],'§'+(j+1))
      sections.push(j)
    }
  }
  assert.deepEqual(sections,[...data.keys()])
  assert.match(data[62][1],/Thebes of the seven portals/)
  assert.match(data[81][1],/Amen\.$/)
  assert.deepEqual(originals.praise[3],[18,19,34,58,81])
  assert.match(data[19][2]!,/δύο σώματα φέρουσα/)
  assert.match(data[34][2]!,/εἴτουν συνδούλοις/)
  assert.match(data[58][2]!,/πάρεργον/)
  assert.match(data[81][2]!,/συνεποπτεύοντες/)
})

test('Basil’s writings keep the two Macrinas, the end of the ninth chapter and the list in Letter 94 distinct',()=>{
  const elias=rows('basil-elias')[0]
  assert.equal(passageBooks['basil-elias'],'basil-letters')
  assert.match(elias[1],/physicians, doctors/)
  assert.match(elias[2]!,/τοὺς νοσοκομοῦντας, τοὺς ἰατρεύοντας/)
  assert.match(rows('basil-cloak')[1][1],/grandmother Macrina/)
  assert.match(textualNotes['basil-cloak'][1][1],/elder sister/)
  assert.equal(passageBooks['basil-maker'],'six-days')
  const ch=rows('basil-light')
  assert.equal(passageBooks['basil-light'],'basil-spirit')
  assert.equal(ch.length,2)
  assert.match(ch[0][2]!,/ὅλον ἑκάστῳ/)
  assert.match(ch[1][1],/oracles of the Spirit themselves\.$/)
  assert.match(ch[1][2]!,/τοιαῦται\.$/)
})

test('The letters retain the numbering of both collections including 40, 60 and 76',()=>{
  const d=rows('naz-letters')
  assert.deepEqual(d.map(([t])=>parseInt(t)),[1,2,4,5,6,8,19,16,17,18,40,41,43,42,45,46,47,48,49,50,58,59,60,76,25,26,27,115])
  assert.match(d[10][1],/council has been called for the election/)
  assert.match(d[22][1],/my lady Mother/)
  assert.match(d[23][2]!,/περιπτύξασθαι τὴν ἁγίαν κόνιν/)
  assert.match(d[27][2]!,/τοῦ ἁγίου Βασιλείου/)
  assert.match(rows('naz-night')[0][2]!,/Χριστὸς καθεύδει/)
  const all=Object.keys(extras).filter(k=>passageBooks[k]==='nazianzen-letters')
  const count=all.reduce((n,id)=>{
    const [,a,b]=reading(id).local!
    return n+b-a+1
  },0)
  assert.equal(count,46)
  const lent=rows('naz-lent')
  const numbers=lent.map(([t])=>parseInt(t))
  numbers.splice(8,0,parseInt(d[27][0]))
  assert.deepEqual(numbers,Array.from({length:13},(_,i)=>107+i))
  assert.equal(lent.length,Object.keys(textualNotes['naz-lent']).length)
  assert.match(lent[4][0],/Eulalius/)
  assert.match(textualNotes['naz-lent'][4][1],/Eugenius/)
  assert.match(lent[7][2]!,/κολοιοὶ σιωπήσωσιν/)
  assert.match(lent[11][2]!,/συνενέκρωσα.*συνήγειρα/)
  assert.match(lent[11][1],/with Christ.*with him/)
  assert.deepEqual(all.filter(k=>reading(k).local![0]==='naz-lent').map(k=>reading(k).anchor),
    ['page=110','page=110','page=111','page=111','page=112','page=113'])
  assert.equal(guides['nazianzen-letters'],undefined)
  assert.equal(reading('basil-solitude').anchor,'page=198')
  assert.match(rows('basil-pontus')[1][1],/tone of mind/)
  assert.equal(passageBooks['basil-answer'],'basil-letters')
  assert.equal(reading('basil-answer').anchor,'page=255')
  assert.equal(reading('naz-mirror').anchor,'page=534')
})

test('The letter exchange can be followed from the broken promise through the two voices to the gift',()=>{
  const path=['naz-promise','basil-river','naz-river','naz-tree','basil-reading','basil-solitude','naz-vegetables','naz-eusebius','naz-election','naz-vote','naz-throne','naz-sasima','naz-reserve','basil-answer','naz-mask','naz-bedside','naz-mirror','naz-night','naz-gift','praise-of-basil-26']
  for(const [i,next] of path.entries()){
    if(i>0)assert.ok(extras[path[i-1]].note.includes('(#/read/'+next+')'),path[i-1])
  }
  assert.match(passage('naz-promise'),/>By Gregory of Nazianzus<\/a>/)
  assert.match(passage('antony'),/Athanasius of Alexandria/)
  assert.match(passage('basil'),/Gregory of Nazianzus/)
})

test('All five Theological Orations run in order with one separately identified repair at the end of 30.6',()=>{
  const data=rows('theology'),work='theological-orations'
  const expected=[9,31,21,21,33].flatMap((n,i)=>Array.from({length:n},(_,j)=>(27+i)+'.'+(j+1)))
  expected.splice(67,0,'End of 30.6 (working translation)')
  assert.deepEqual(data.map(row=>row[0].split(' · ')[0]),expected)
  const sections:number[]=[]
  assert.equal(guides[work].length,50)
  for(const [i,part] of guides[work].entries()){
    const r=part.reading,[key,a,b]=r.local!
    assert.equal(key,'theology')
    assert.equal(r.work,work)
    assert.equal(r.source,'nzOrations')
    assert.equal(r.anchor,'page='+(74+Number(r.span.match(/pp?\. (\d+)/)?.[1])))
    const shorter:Record<number,number>={8:13,19:27}
    assert.equal(part.skip?.[0],shorter[i+1]?work+'-'+shorter[i+1]:undefined)
    for(let j=a;j<=b;j++)sections.push(j)
  }
  assert.deepEqual(sections,[...data.keys()])
  assert.deepEqual(data.flatMap((row,i)=>row[2]?[i]:[]),originals.theology[3])
  assert.match(data[57][1],/^But in opposition/)
  assert.match(data[57][2]!,/τὸ δακρύειν/)
  assert.match(data[65][2]!,/πρόσχες μοι/)
  assert.match(data[66][1],/entirely like\.$/)
  assert.match(data[67][2]!,/ὅλοι θεοειδεῖς/)
  assert.match(data[67][2]!,/ἐν πᾶσι Χριστός\.$/)
  assert.match(data[68][1],/^As your third point/)
  const r=guides[work][30].reading
  assert.deepEqual(r.local,['theology',66,67])
  const html=readingHtml(r,data)
  assert.match(html,/entirely like\.<\/p>[\s\S]*?End of 30\.6 \(working translation\)<\/h3>[\s\S]*?Christ is all and in all/)
  assert.match(html,/Room for the whole of God/)
  assert.match(data[75][2]!,/πείθει καρτερεῖν/)
  assert.match(data[115][1],/Amen\.$/)
  assert.match(data[115][2]!,/Ἀμήν\.$/)
})

test('The Last Farewell preserves the printing with the correction in sight before §15',()=>{
  const data=rows('farewell'),work='last-farewell',sections:number[]=[]
  assert.equal(data.length,27)
  assert.equal(guides[work].length,12)
  for(const [i,part] of guides[work].entries()){
    const r=part.reading,[key,a,b]=r.local!
    assert.equal(key,'farewell')
    assert.equal(r.source,'nvOr42')
    assert.equal(r.work,work)
    assert.equal(r.anchor,'page='+(74+Number(r.span.match(/pp?\. (\d+)/)?.[1])))
    if(a<=14&&b>=14)assert.match(passage(work+'-'+(i+1)),/would sooner be parted from this life/)
    for(let j=a;j<=b;j++){
      assert.equal(data[j][0].split(' · ')[0],'§'+(j+1))
      assert.ok(textualNotes.farewell[j])
      sections.push(j)
    }
  }
  assert.deepEqual(sections,[...data.keys()])
  assert.deepEqual(data.flatMap((row,i)=>row[2]?[i]:[]),originals.farewell[3])
  assert.match(data[14][1],/sever anyone/)
  assert.match(data[14][2]!,/διαζευχθῆναι.*διαζεῦξαι/)
  assert.match(data[19][2]!,/αἰδέσθητε τὴν πολιὰν ταύτην/)
  assert.match(data[26][2]!,/σώζοιο τοῖσδε, καὶ σώζοις τούσδε/)
  assert.match(data[26][1],/Amen\.$/)
})

function checkPoem(file:string,work:string,source:string,stops:number,count:number,total:number){
  const data=rows(file),parts=guides[work]
  const lines:string[]=[],markers:number[]=[],sections:number[]=[]
  assert.equal(parts.length,stops)
  assert.equal(data.length,count)
  for(const {reading:r} of parts){
    const [k,a,b]=r.local!
    assert.equal(k,file)
    assert.equal(r.source,source)
    const start=lines.length+1
    const col=Number(data[a][0].split(' · ')[1].split('–')[0])
    const last=Number(data[b][0].split(' · ')[1].split('–').at(-1))
    assert.equal(r.anchor,'page='+Math.floor((col+13)/2))
    for(let i=a;i<=b;i++){
      sections.push(i)
      const [title,english,greek]=data[i]
      const first=lines.length+1
      assert.ok(english.trim()&&greek?.trim())
      lines.push(...greek!.split(/\n+/))
      assert.equal(title.split(' · ')[0],'Lines '+first+'–'+lines.length)
    }
    assert.equal(r.span,'Lines '+start+'–'+lines.length+' · cols. '+col+'–'+last)
    const html=readingHtml(r,data)
    assert.equal(html.split('class="parallel-text"').length-1,b-a+1)
    assert.doesNotMatch(html.replace(/<details class="parallel-text">[\s\S]*?<\/details>/g,''),/data-verse/)
    markers.push(...Array.from(html.matchAll(/data-verse="(\d+)"/g),m=>Number(m[1])))
  }
  assert.deepEqual(sections,[...data.keys()])
  assert.equal(lines.length,total)
  assert.deepEqual(markers,Array.from({length:Math.floor(total/5)},(_,i)=>(i+1)*5))
  return {data,parts,lines}
}

test('De rebus suis follows the old printing from Moses to the last appeal for mercy',()=>{
  const {data,lines}=checkPoem('affairs','gregory-affairs','nrPoem',21,45,634)
  assert.match(lines[0],/^Χριστὲ ἄναξ/)
  assert.match(lines[78],/ἐμὸν γένος/)
  for(const n of [371,373])assert.match(lines[n-1],/νηλέϊ θυμῷ/)
  for(const n of [403,632])assert.match(lines[n-1],/^Ἵλαθι/)
  assert.match(lines[545],/ἅπαντας ἐσύστερον; ἄλλοθι κείσθω\.$/)
  assert.match(data[38][1],/all of us in the end\?/)
  assert.match(lines[633],/γεραίρειν\.$/)
})

test('De vita sua keeps each Greek line once and marks its verse numbers independently of the English',()=>{
  const {data,parts,lines}=checkPoem('own-life','gregory-poems','nvLife',36,89,1949)
  assert.match(lines[0],/^Τὸ τοῦ λόγου βούλημα/)
  for(const i of [505,1883])assert.match(lines[i-1],/^Οὐ χρυσ[όὸ]ν αἰτῶ/)
  assert.match(lines[1735],/^Δέδοικα μὴ/)
  assert.match(lines[1861],/^Εἰ μή τι πλεῖον τοῦ μέσου τὸ λάθριον/)
  assert.match(lines[1948],/ὑψούμεθα\.$/)
  assert.match(data.at(-1)![1],/Trinity lift us up\.$/)
  assert.match(parts[19].reading.lead??'',/Roman execution/)
  assert.match(parts[26].reading.lead??'',/anti-Jewish/)
})

test('The fast and its Easter hymn keep each Greek line once, with the new starts in 35–38',()=>{
  const parts=guides['silence-fast'],data=rows('silence')
  const sections:number[]=[],lines:Record<string,string[]>={},markers:number[]=[],expected:number[]=[]
  assert.equal(parts.length,12)
  assert.equal(data.length,22)
  for(const {reading:r} of parts){
    const [k,a,b]=r.local!
    assert.equal(k,'silence')
    assert.equal(r.source,'nsLent')
    const col=parseInt(data[a][0].split(' · ')[1],10)
    assert.equal(r.anchor,'page='+Math.floor((col+13)/2))
    for(let i=a;i<=b;i++){
      sections.push(i)
      const [title,english,greek]=data[i]
      const [,poem,first,last]=title.match(/^(\d+)\s+Lines (\d+)–(\d+) · /)!
      const text=lines[poem]??=[]
      assert.equal(text.length+1,Number(first))
      assert.ok(textualNotes.silence[i]&&english.trim()&&greek?.trim())
      for(const line of greek!.split(/\n+/)){
        text.push(line)
        if(text.length%5===0)expected.push(text.length)
      }
      assert.equal(text.length,Number(last))
    }
    const html=readingHtml(r,data)
    assert.equal(html.split('class="parallel-text"').length-1,b-a+1)
    markers.push(...Array.from(html.matchAll(/data-verse="(\d+)"/g),m=>Number(m[1])))
    assert.doesNotMatch(html.replace(/<details class="parallel-text">[\s\S]*?<\/details>/g,''),/data-verse/)
  }
  assert.deepEqual(sections,[...data.keys()])
  assert.deepEqual(Object.values(lines).map(p=>p.length),[210,12,12,12,52])
  assert.deepEqual(markers,expected)
  assert.match(lines[34][0],/^Ἴσχεο, γλῶσσα φίλη/)
  assert.match(lines[34][150],/καὶ λόγον ἄλλον/)
  assert.match(lines[34][209],/λαλέον\.$/)
  assert.match(lines[37][11],/Γρηγόριος/)
  assert.equal(lines[38].filter(l=>l.startsWith('Σήμερον')).length,4)
  assert.equal(data.at(-1)![1].split('Today').length,5)
  assert.match(lines[38][51],/ἢν ἐθέλῃ\.$/)
})

test('Nonna’s basket and the two sleepers have different narrators and distinct places in the family oration',()=>{
  const work='death-of-his-father',data=rows('naz-father')
  const parts=guides[work]
  const sections:number[]=[]
  assert.equal(parts.length,19)
  assert.equal(data.length,43)
  assert.equal(passageBooks.nonna,work)
  assert.deepEqual(lives.nonna.reading,parts[11].reading)
  assert.deepEqual(parts[11].reading.local,['naz-father',29,29])
  assert.deepEqual(parts[12].reading.local,['naz-father',30,30])
  for(const {reading:r} of parts){
    const [k,a,b]=r.local!
    assert.equal(k,'naz-father')
    assert.equal(r.work,work)
    assert.equal(r.source,'nfDeath')
    assert.equal(r.anchor,'page='+(74+Number(r.span.match(/pp?\. (\d+)/)?.[1])))
    for(let i=a;i<=b;i++){
      sections.push(i)
      assert.equal(data[i][0].split(' · ')[0],'§'+(i+1))
    }
  }
  assert.deepEqual(sections,[...data.keys()])
  assert.deepEqual(data.flatMap((row,i)=>row[2]?[i]:[]),originals['naz-father'][3])
  assert.match(data[28][2]!,/χειραγωγίᾳ/)
  assert.match(data[29][1],/Her maids too made signs/)
  assert.match(data[29][2]!,/οὐ μικρὸν ὕστερον/)
  assert.match(data[30][1],/a boy most kindly/)
  assert.match(data[30][2]!,/ἄθλιος ἀπελθεῖν/)
  assert.match(data[39][2]!,/τοῦ λόγου συγγνώμην/)
  assert.match(data[42][0],/1041–1044/)
  assert.match(data[42][2]!,/χειραγωγίαν/)
  assert.match(data[42][2]!,/ἀνθρώπους ἄνθρωποι προπέμποντες\.$/)
  const html=passage(work+'-12')
  assert.match(html,/href="#\/read\/nonna\/after"/)
  assert.doesNotMatch(html,/\]\(#\//)
})

test('The poems for Nonna preserve Paton’s two extra numbers, speakers and final single line',()=>{
  const data=rows('naz-epigrams')
  const order=Array.from({length:51},(_,i)=>24+i).flatMap(n=>n===52||n===67?[String(n),n+'b']:[String(n)])
  assert.equal(data.length,53)
  assert.deepEqual(data.map(([head])=>head.split(' · ')[0]),order.map(n=>'VIII.'+n))
  assert.equal(data.filter(([,en,gr])=>en&&gr&&!/[a-zA-Z]/.test(gr)).length,53)
  const seen:number[]=[]
  const work='epigrams-for-nonna'
  assert.ok(lives.nonna.books.includes(work))
  for(const part of guides[work]){
    const [key,a,b]=part.reading.local!
    assert.equal(key,'naz-epigrams')
    assert.equal(part.reading.anchor,'page='+(12+parseInt(data[a][0].split(' · ')[1])))
    for(let i=a;i<=b;i++)seen.push(i)
  }
  assert.deepEqual(seen,[...data.keys()])
  assert.match(data[2][2]!,/\*.*\*/)
  assert.equal(data[6][2]!.match(/Γρηγόριον βοόωσα/g)?.length,2)
  assert.match(data[18][2]!,/τράπεζα/)
  assert.match(data[19][2]!,/τραπέζης/)
  assert.match(data[47][2]!,/^Ἔκ με /)
  assert.match(textualNotes['naz-epigrams'][47][1],/“me”/)
  assert.ok(data.slice(36,52).every(row=>row[2]?.split('\n').length===2))
  assert.equal(data[52][2]!.split('\n').length,1)
  const html=readingHtml(reading(work+'-10'),data)
  assert.match(html,/lang="grc"><p class="stanza">/)
  assert.match(html,/epigrams-335\.jpg/)
})

test('Gregory on the unequal law keeps the received English separate from the supplied translation',()=>{
  const r=reading('naz-equal'),data=rows('naz-law')
  assert.equal(passageBooks['naz-equal'],'when-jesus-had-finished')
  assert.deepEqual(r.local,['naz-law',0,1])
  assert.equal(r.anchor,'page=413')
  assert.match(data[0][1],/Maker of man and woman; one debt/)
  assert.doesNotMatch(data[0][1],/resurrection|dust/i)
  assert.match(data[0][2]!,/χοῦς ἀμφότεροι.+ἀνάστασις μία/)
  assert.match(data[1][2]!,/ὁμότιμον[^]+ὁμότιμον/)
  const html=readingHtml(r,data)
  assert.match(html,/class="textual-note"[^]+Both of us are the same dust/)
  assert.match(html,/href="#\/read\/death-of-his-father-3"/)
  assert.ok(lives.nonna.sections.flat().some(s=>s.includes('#/read/naz-equal')))
})

test('Six letters keep both voices, the order of the appeals and the reference in the Greek edition',()=>{
  for(const [file,ids,numbers] of [
    ['naz-caesarius',['nc-blush','nc-shake','nc-sophronius'],[7,20,29]],
    ['basil-caesarius',['nc-give-thanks','nc-treasury','nc-aburgius'],[26,32,33]]
  ] as const){
    const d=rows(file)
    assert.deepEqual(d.map(r=>parseInt(r[0])),numbers)
    ids.forEach((id,i)=>assert.deepEqual(reading(id).local,[file,i,i]))
  }
  assert.match(rows('naz-caesarius')[1][2]!,/εἴτε ἰδιωτεύοντες, εἴτε τὰ κοινὰ πράττοντες/)
  assert.match(rows('basil-caesarius')[0][2]!,/ὀφλήματος ἐκτίσει/)
  assert.equal(textualNotes['basil-caesarius'][0][2]?.[0][2],'53006013')
})

test('Caesarius can be read on his own or with the other brother. Three disputed English readings point back to the page.',()=>{
  const book='brother-caesarius',d=rows('naz-brother'),parts=guides[book]
  assert.ok(lives.caesarius.extended)
  assert.deepEqual(parts[3].reading,lives.caesarius.reading)
  assert.deepEqual(parts.flatMap(({reading:{local}})=>{
    const [k,a,b]=local!
    assert.equal(k,'naz-brother')
    return d.slice(a,b+1).map(([s])=>parseInt(s.slice(1)))
  }),Array.from({length:24},(_,i)=>i+1))
  assert.match(d[7][1],/prayers to god-fearing parents/)
  assert.match(d[7][2]!,/γονέων θεοφιλῶν ἔργον/)
  assert.match(d[19][2]!,/οὐδὲ ἀρχθήσεται/)
  assert.match(d[20][2]!,/δεσμωτήριον/)
  for(const i of [7,19,20]){
    const note=textualNotes['naz-brother'][i]
    for(const source of ['ncMigne','ncDeath'])assert.ok(note[2]?.some(([id,,anchor])=>id===source&&anchor?.startsWith('page=')))
  }
  assert.match(d[23][1],/Amen\.$/)
})

test('The will keeps the older date, the deacon’s freedom, the girls, the variants in §14 and the notarial copy distinct',()=>{
  const will=rows('naz-will')
  assert.equal(will.length,22)
  assert.deepEqual(guides['gregory-will'].map(part=>part.reading.local),[
    ['naz-will',0,3],['naz-will',4,6],['naz-will',7,7],['naz-will',8,11],
    ['naz-will',12,13],['naz-will',14,16],['naz-will',17,21]
  ])
  for(const [,en,gr] of will)assert.equal(en.split('\n\n').length,gr!.split('\n\n').length)
  assert.match(will[0][2]!,/Ἰανουαρίων/)
  assert.match(textualNotes['naz-will'][0][1],/31 December[\s\S]*31 May[\s\S]*30 June/)
  assert.match(will[3][2]!,/πάλαι ἠλευθέρωσα/)
  assert.equal(will[7][2]!.match(/ἐπιλέξηται/g)?.length,2)
  assert.match(will[7][1],/Otherwise they too are to pass to the same Church/)
  assert.match(will[14][2]!,/φιλίας σύμβολα/)
  assert.match(textualNotes['naz-will'][14][1],/tokens of philosophy/)
  assert.equal(will[20][1].match(/and so on/g)?.length,4)
  assert.match(will[21][1],/reader and notary/)
  assert.deepEqual(['ntDate','ntLand','ntGirls','ntGifts','ntSeal','ntEnd'].map(id=>sources[id].url.split('/').at(-1)),
    ['0918','0919','0920','0921','0922','0923'])
  const gifts=rows('naz-gifts')
  assert.match(gifts[0][2]!,/φιλοσοφία[\s\S]*φιλίας γνωρίσμασιν/)
  assert.match(gifts[1][2]!,/σύμβολα τῆς ἑορτῆς/)
  assert.deepEqual(reading('tokens-of-friendship').local,['naz-gifts',0,1])
  assert.equal(passageBooks['tokens-of-friendship'],'nazianzen-letters')
})

test('The three theological letters run in Greek order, with independent page references in English',()=>{
  const data=rows('cledonius'),parts=guides['theological-letters']
  assert.equal(data.length,37)
  assert.equal(parts.length,14)
  const expected=[[101,74],[102,32],[202,22]].flatMap(([n,k])=>Array.from({length:k},(_,i)=>n+'.'+(i+1)))
  const actual:string[]=[]
  let next=0
  for(const {reading:r} of parts){
    const [id,a,b]=r.local!
    assert.equal(id,'cledonius')
    assert.equal(a,next)
    next=b+1
    assert.equal(r.source,'nclLetters')
    assert.equal(r.anchor,'page='+(74+Number(r.span.match(/pp?\. (\d+)/)?.[1])))
    for(let i=a;i<=b;i++){
      const [label,body]=data[i]
      const [,n,x,y]=label.match(/^(\d+)\.(\d+)(?:–(\d+))?(?: ·|$)/)!
      assert.ok(r.span.startsWith('Letter '+n+'.'))
      assert.ok(body.trim()&&textualNotes.cledonius[i])
      for(let j=Number(x);j<=Number(y||x);j++)actual.push(n+'.'+j)
    }
  }
  assert.deepEqual(actual,expected)
  assert.match(data[9][1],/intellectual and not without mind/)
  assert.match(data[15][1],/deceived by the latter/)
  assert.match(data[15][2]!,/τοῦ γράμματος/)
  assert.match(data[35][2]!,/παρρησίᾳ/)
  assert.match(data[36][2]!,/παρρησίας/)
  assert.equal(data.filter(r=>r[2]).length,9)
  assert.equal(parts.at(-1)?.reading.anchor,'page=512')
  assert.match(parts[7].reading.lead??'',/anti-Jewish/)
})

test('Six readings from the Defence keep the gaps, the reasons for coming home and the shift to the singular',()=>{
  const d=rows('naz-flight')
  const list=['flight-priest','flight-cure','flight-parents','flight-jonah','flight-fears','flight-return']
  const n=list.map(id=>extras[id].reading.local!.slice(1))
  assert.deepEqual(n,[[0,2],[3,8],[9,10],[11,16],[17,21],[22,24]])
  assert.ok(list.every(id=>passageBooks[id]==='flight-to-pontus'))
  assert.equal(guides['flight-to-pontus'],undefined)
  assert.deepEqual(d.map(([s])=>s.split(' ')[0]),[6,7,8,29,30,31,32,33,34,...Array.from({length:16},(_,i)=>102+i)].map(i=>'§'+i))
  assert.match(d[10][1],/that that blessing/)
  assert.match(d[10][2]!,/βακτηρία/)
  assert.match(d[23][2]!,/Ἔχετε.*ἔχετε.*ἔχεις.*πάτερ/)
  assert.match(d[24][1],/Amen\.$/)
})

test('The two January notices keep each manuscript leaf beside its own miniature',()=>{
  const texts=rows('january')
  for(const [i,id,page,person,printed]of [[0,'syncletica-page',297,'syncletica',84],[1,'gregory-page',349,'gregory-nazianzus',136]] as const){
    const text=reading(id)!
    assert.equal(plates.january[i],lives[person].art)
    assert.deepEqual(text.local,['january',i,i])
    assert.equal(sources[text.source].url.split('/').at(-1),'0'+(page+22))
    assert.equal(text.references!.find(([k])=>k==='njUrb')![2],'page='+(printed+12))
    assert.ok(texts[i][0].endsWith(' · '+page))
  }
  assert.match(texts[0][2]!,/^Τῇ αὐτῇ ἡμέρᾳ/)
  assert.match(texts[1][2]!,/ἐπίσκοπος Σασίμων/)
  assert.match(textualNotes.january[0][1],/three and a half/)
  assert.match(textualNotes.january[1][1],/never took possession/)
})

test('The two Gregories in Basil’s letters, the two directions for the message, and the defence before Demosthenes',()=>{
  const key='basil-kindred', data=rows(key)
  assert.equal(data.length,12)
  for(const [id,a,b,n,page] of [['third',0,2,58,247],['silence',3,6,59,248],['visitor',7,8,60,249],['hearing',9,11,225,355]] as const){
    const slug='basil-'+id,r=reading(slug)
    assert.equal(passageBooks[slug],'basil-letters')
    assert.deepEqual(r.local,[key,a,b])
    assert.equal(r.anchor,'page='+page)
    assert.equal(r.source,'zaKin')
    assert.ok(r.references?.some(([k])=>k==='zaW'+n))
    for(let i=a;i<=b;i++){
      const [head,en,gr]=data[i]
      assert.ok(head.startsWith(n+' ')&&gr&&en&&!/[a-zA-Z]/.test(gr))
      assert.ok(textualNotes[key][i])
    }
    assert.match(passage(slug),/href="#\/lives\/basil"[^>]*>Read about Basil of Caesarea/)
  }
  assert.match(data[0][1],/I showed it to many of my friends/)
  assert.match(data[0][2]!,/συμπλάσας/)
  assert.match(data[8][1],/to you by word of mouth/)
  assert.match(data[8][2]!,/εἰπεῖν ἡμῖν/)
  assert.match(textualNotes[key][8][1],/nobis/)
  assert.match(data[11][1],/responsibility lies with the consecrators/)
  assert.match(passage('basil'),/data-action="jump" data-key="after"[^>]*>Post-passage reflection/)
})
