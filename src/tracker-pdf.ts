import {jsPDF} from 'jspdf'
import type {trackerReport} from './shelf.ts'

type Report=ReturnType<typeof trackerReport>
const fonts={display:'CormorantGaramond-Reader',serif:'EBGaramond-Reader',sans:'SourceSans3-Regular'}
const ink='#28231f',muted='#65594b',wine='#79332a',gold='#ad8c55',line='#d5c9b0'

async function localFont(file:string){
  const response=await fetch('./fonts/tracker/'+file)
  if(!response.ok)throw new Error('Missing tracker typeface')
  const bytes=new Uint8Array(await response.arrayBuffer())
  if(new DataView(bytes.buffer).getUint32(0)!==0x00010000)throw new Error('Invalid tracker typeface')
  let binary=''
  for(let i=0;i<bytes.length;i+=16384)binary+=String.fromCharCode(...bytes.subarray(i,i+16384))
  return btoa(binary)
}

// Only invoked by the PDF button. No reader data is sent with the font requests.
export async function trackerPdf({entries,progress}:Report,base:string,loadFont=localFont){
  const doc=new jsPDF({unit:'pt',format:'a4',compress:true,putOnlyUsedFonts:true})
  doc.setProperties({title:'Reading Tracker · In the Company of Saints',author:'In the Company of Saints'})
  const families=Object.values(fonts)
  const files=await Promise.all(families.map(name=>loadFont(name+'.ttf')))
  families.forEach((name,i)=>{
    doc.addFileToVFS(name+'.ttf',files[i])
    doc.addFont(name+'.ttf',name,'normal')
  })
  const {width,height}=doc.internal.pageSize
  const left=45,right=width-left,life=366,limit=height-56
  const date=new Date().toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'})
  const type=(family:keyof typeof fonts,size:number,colour=ink)=>{
    doc.setFont(fonts[family],'normal').setFontSize(size).setTextColor(colour)
  }
  const rule=(y:number,colour=line)=>doc.setDrawColor(colour).setLineWidth(.48).line(left,y,right,y)
  const fit=(text:string,space:number):string[]=>doc.splitTextToSize(text,space)
  const started=entries.filter(row=>row.status==='Started').length
  const number=(value:number)=>value.toLocaleString('en-GB')
  function header(first:boolean){
    type('sans',10,muted)
    doc.text('IN THE COMPANY OF SAINTS',left,43)
    doc.text(date,right,43,{align:'right'})
    type('display',first?34:23)
    doc.text('Reading Tracker',left,first?87:74)
    if(first){
      type('display',26,wine)
      doc.text(progress.label,right,86,{align:'right'})
      type('sans',11,muted)
      const count=number(entries.length)+(entries.length===1?' entry':' entries')
      doc.text(count+'  ·  '+number(started)+' started  ·  '+number(entries.length-started)+' completed',left,108)
      doc.text(number(progress.completed)+' of '+number(progress.total)+' readings',right,108,{align:'right'})
      type('serif',12,muted)
      doc.text(entries.length?'Select a title or number to open the reading in your local copy.':'Open a passage to begin your reading record.',left,137)
    }
    const top=first?156:91
    rule(top,gold)
    if(entries.length){
      type('sans',9.5,wine)
      doc.text('READING',left,top+18)
      doc.text('SAINT AND DATES',life,top+18)
      rule(top+27)
    }
    return top+27
  }

  let y=header(true)
  for(const row of entries){
    // Measure both columns before drawing so a record and its links stay together.
    type('serif',15)
    const title=fit(row.title,life-left-21)
    type('sans',10.5)
    const detail=fit([row.status,row.context,row.path,!row.target?'Outside this edition':''].filter(Boolean).join('  ·  '),life-left-21)
    const lives=row.saints.map(p=>{
      type('serif',13)
      const name=fit(p.name,right-life)
      type('sans',10.5)
      const dates=fit(p.dates,right-life)
      return {name,dates}
    })
    const textHeight=title.length*17+detail.length*13+3
    const livesHeight=lives.reduce((h,p)=>h+p.name.length*15+p.dates.length*13+6,0)-3
    const bodyHeight=Math.max(textHeight,livesHeight)
    const perLine=18
    const numberRows=Math.ceil(row.passages.length/perLine)
    const rowHeight=bodyHeight+23+(numberRows?numberRows*17+5:0)
    if(y+rowHeight>limit){
      doc.addPage()
      y=header(false)
    }
    type('serif',15,row.target?wine:ink)
    doc.text(title,left,y+23,{lineHeightFactor:17/15})
    if(row.target)doc.link(left,y+10,life-left-21,title.length*17,{url:base+'#/'+row.target})
    type('sans',10.5,muted)
    doc.text(detail,left,y+title.length*17+23,{lineHeightFactor:13/10.5})
    let lineY=y+22
    for(const p of lives){
      type('serif',13)
      doc.text(p.name,life,lineY,{lineHeightFactor:15/13})
      lineY+=p.name.length*15
      type('sans',10.5,muted)
      doc.text(p.dates,life,lineY,{lineHeightFactor:13/10.5})
      lineY+=p.dates.length*13+6
    }
    if(numberRows){
      const start=y+bodyHeight+25
      type('sans',10.5,muted)
      doc.text(row.group,left,start)
      type('sans',10.5,wine)
      row.passages.forEach((id,i)=>{
        const x=left+64+i%perLine*24,baseline=start+Math.floor(i/perLine)*17
        doc.text(String(i+1),x,baseline,{align:'center'})
        doc.link(x-11,baseline-11,22,15,{url:base+'#/read/'+id})
      })
    }
    y+=rowHeight
    rule(y)
  }
  const pages=doc.getNumberOfPages()
  for(let i=1;i<=pages;i++){
    doc.setPage(i)
    type('sans',10,muted)
    doc.text('My Shelf',left,height-30)
    doc.link(left,height-40,44,14,{url:base+'#/shelf'})
    doc.text(i+' of '+pages,right,height-30,{align:'right'})
  }
  return doc.output('arraybuffer')
}
