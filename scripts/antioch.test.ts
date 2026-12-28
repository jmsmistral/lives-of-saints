import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {guides,passageBooks,reading} from '../content/library.ts'
import {readingByline,textualNotes} from '../content/local.ts'
import {readingHtml} from '../src/life.ts'

type Section=[string,string,string?]
const rows=(name:string):Section[]=>JSON.parse(readFileSync('public/text/'+name+'.json','utf8'))

test('The two hands in the homily and the shorter reading about silver have the same Greek and notes',()=>{
  const work='matthew-50',data=rows(work),order=guides[work]
  const columns=[37,37,38,38,41,41,42,42]
  let i=0
  for(const {reading:r} of order){
    const [key,a,b]=r.local!
    assert.equal(key,work)
    assert.equal(a,i)
    assert.equal(r.source,'zbPages')
    assert.equal(r.anchor,'page='+(28+Number(r.span.match(/pp?\. (\d+)/)?.[1])))
    const col=Number(data[a][0].match(/ · (\d+)/)?.[1])
    assert.equal(r.references![0][2],'page='+columns[col-503])
    for(;i<=b;i++){
      const [head,en,gr]=data[i]
      assert.ok(en&&gr&&!/[a-zA-Z]/.test(gr))
      assert.ok(head.startsWith('§'+(i<6?1:i<14?2:i<19?3:i<26?4:5)+' '+(i+1)+' · '))
      assert.ok(textualNotes[key][i])
    }
  }
  assert.equal(i,29)
  assert.equal(i,data.length)
  assert.match(data[11][2]!,/ἐκτείνας/)
  assert.match(data[15][2]!,/ἐκτεινομένην/)
  assert.match(data.at(-1)![1],/forever\. Amen\.$/)
  assert.match(data.at(-1)![2]!,/Ἀμήν\.$/)
  for(const k of ['chrysostom','hand-in-the-wind','hand-at-supper'])assert.equal(passageBooks[k],work)
  const silver=readingHtml(reading('chrysostom'),data)
  assert.match(silver,/honest earnings[\s\S]*οὗτος εἶπε[\s\S]*overlaid his table with silver[\s\S]*bound in prison/)
  assert.doesNotMatch(silver,/munificence/)
  assert.match(readingHtml(order.at(-1)!.reading,data),/48009013/)
})

test('Seventeen letters in sequence, with a route to the same letter in Migne and Stephens',()=>{
  const data=rows('olympia'),order=guides.olympia
  const numbers=[11,10,9,12,8,13,1,2,14,3,5,6,7,16,15,17,4]
  const print:Record<number,[string,number,number]>={7:['I',289,293],9:['IV',298,303],12:['III',297,298],16:['V',303,303],17:['II',293,296]}
  assert.equal(order.length,64)
  let i=0,last=0
  for(const {reading:r} of order){
    const [key,a,b]=r.local!
    assert.equal(key,'olympia')
    assert.equal(a,i)
    const n=Number(r.span.match(/^Letter (\d+) /)?.[1])
    assert.ok(n===last+1||n===last)
    last=n
    const [id,info]=r.references![0]
    assert.equal(id,'zcOrder'+n)
    assert.ok(info.endsWith(', '+numbers[n-1]+' in Migne'))
    const old=print[n]
    if(old){
      const page=Number(r.anchor!.slice(5))-12
      assert.equal(r.source,'zcPress')
      assert.ok(page>=old[1]&&page<=old[2])
      assert.equal(r.references![1][0],'zcCopy'+n)
      assert.ok(r.references![1][1].includes('· '+old[0]+','))
      assert.match(readingByline(r),/W\. R\. W\. Stephens/)
    }else{
      assert.equal(r.source,'zcGr')
      assert.equal(r.anchor,'page='+parseInt(data[a][0].split(' · ')[1]))
      assert.equal(r.references![1][0],'zcPg')
      assert.match(readingByline(r),/Working translation/)
    }
    const supplement=[184,498].some(j=>j>=a&&j<=b)
    assert.equal(readingByline(r).includes('brackets'),supplement)
    for(;i<=b;i++){
      const [head,en,gr]=data[i]
      assert.ok(en&&gr&&!/[a-zA-Z]/.test(gr))
      assert.equal(i?parseInt(head):1,n)
      assert.ok(textualNotes[key][i])
      assert.equal(en.includes('['),[184,498].includes(i))
    }
  }
  assert.equal(last,17)
  assert.equal(i,556)
  assert.equal(i,data.length)
  assert.equal(data[0][0],'Greeting · 1')
  assert.match(data[184][1],/^\[Since.*Heracleides.*Pentadia.*\]$/s)
  assert.match(data[184][2]!,/ἔκστασιν/)
  assert.match(data[380][2]!,/χαλεπώτερον/)
  assert.equal(data.map(r=>r[2]).join(' ').split('Οἱ μὲν γὰρ κυβερνῆται').length,2)
  assert.match(data[498][1],/\[For this too is worthy of your philosophy\.\]$/)
  assert.match(data.at(-1)![1],/Pelagius/)
})

test('The short visit to Persia retains its address, the printed translation and both commissions',()=>{
  const r=reading('maruthas')
  assert.equal(passageBooks.maruthas,'olympia')
  assert.deepEqual(r.local,['olympia',186,192])
  const html=readingHtml(r,rows('olympia')).replace(/<[^>]+>/g,'')
  assert.match(html,/Stephens[\s\S]*Greek text licence[\s\S]*Maruthas[\s\S]*Moduarius[\s\S]*two mites/)
  assert.doesNotMatch(html,/AI-assisted supplement|Helladius the presbyter/)
})

test('The enclosure for Olympias has all seventeen sections, both texts and pointers to both Greek editions',()=>{
  const work='on-harm',data=rows(work),order=guides[work]
  const pages=[73,74,74,77,78,78,81,82,82,82,85,85,86,89,89,90,90]
  let i=0
  assert.equal(order.length,17)
  for(const [n,{reading:r}] of order.entries()){
    const [key,a,b]=r.local!
    assert.equal(key,work)
    assert.equal(a,i)
    assert.equal(r.source,'zxPress')
    assert.equal(r.anchor,'page='+(12+Number(r.span.match(/pp?\. (\d+)/)?.[1])))
    assert.equal(r.references![0][2],'page='+parseInt(data[a][0].split(' · ')[1]))
    assert.equal(r.references![1][2],'page='+pages[n])
    for(;i<=b;i++){
      const [label,en,el]=data[i]
      assert.ok(label.startsWith('§'+(n+1)+String.fromCharCode(97+i-a)+' · '))
      assert.ok(en&&el&&/[Α-ω]/u.test(el))
      assert.ok(textualNotes[key][i]?.[2]?.length)
    }
  }
  assert.equal(i,178)
  assert.equal(data.length,i)
  assert.match(data[68][2]!,/Τοῦτο δὲ τῆς ἀλογίας/)
  assert.match(data[139][2]!,/καὶ θεοὺς ἐπεζήτουν/)
  assert.match(data[141][2]!,/πονηρᾶς\.$/)
  assert.match(data[145][2]!,/ἐκείνους/)
  assert.match(data[166][2]!,/καὶ ἐὰν μή/)
  assert.match(data[172][2]!,/Ἰουδαῖοι/)
  assert.match(data[177][2]!,/δυνήσονται τὸν ἐν Κυρίῳ .*Ἀμήν\.$/)
  assert.match(data[177][1],/Amen\.$/)
})

test('Four short visits to the enclosure keep the section breaks and the translation credit',()=>{
  const work='on-harm',data=rows(work)
  for(const [name,a,b] of [['penalty',34,37],['water',81,86],['gate',98,107],['if-not',164,169]] as const){
    const id='harm-'+name,r=reading(id)
    assert.equal(passageBooks[id],work)
    assert.deepEqual(r.local,[work,a,b])
    const html=readingHtml(r,data)
    assert.match(html.replace(/<[^>]+>/g,''),/Stephens[\s\S]*Greek text licence/)
    assert.equal((html.match(/class="textual-note"/g)||[]).length,b-a+1)
    assert.doesNotMatch(html,/undefined|\]\(#\//)
  }
})

test('The five sections of the sermon on Eutropius stop before the disputed second sermon',()=>{
  const work='eutropius',data=rows(work),order=guides[work]
  assert.equal(order.length,6)
  let i=0
  for(const [n,{reading:r}] of order.entries()){
    const [key,a,b]=r.local!
    assert.equal(key,work)
    assert.equal(a,i)
    assert.equal(r.source,'zyVol')
    assert.equal(r.anchor,'page='+[261,261,262,262,263,263][n])
    assert.equal(r.references![0][2],'page='+[9,9,10,10,10,13][n])
    for(;i<=b;i++){
      const [label,en,el]=data[i]
      assert.ok(label.startsWith('§'+(i<11?1:i<18?2:i<27?3:i<36?4:5)))
      assert.ok(en&&el&&!/[\da-zA-Z]/.test(el))
      assert.ok(textualNotes[key][i])
    }
  }
  assert.equal(i,44)
  assert.equal(data.length,i)
  assert.match(data[3][2]!,/καρπὸς/)
  assert.match(data[20][2]!,/θυσιαστηρίῳ κόσμος/)
  assert.match(data[21][2]!,/^Ποῖος κόσμος/)
  assert.match(data[28][2]!,/συνεσταλμένον/)
  assert.match(data[38][2]!,/ἕνα ἄνδρα/)
  assert.match(data.at(-1)![1],/world without end\. Amen\.$/)
  assert.match(data.at(-1)![2]!,/Ἀμήν\.$/)
  assert.deepEqual(reading('at-the-altar').local,[work,18,22])
  assert.deepEqual(reading('a-gift-alive').local,[work,36,39])
})
