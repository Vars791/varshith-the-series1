// Vercel runs this in its disposable checkout. Keep the source portfolio intact.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
const source = readFileSync('index.html', 'utf8')
const work = 'O3.map((y,_)=>'
const archive = 'tk.map(n=>k.jsxs("div",{className:"archive-group"'
for (const marker of [work, archive, 'function X3(){', 'Scroll through four projects']) {
  if (source.split(marker).length !== 2) throw Error('Check the portfolio layout before adding Plotwise')
}
function plotwiseCard(inArchive) {
  const url = 'https://plotwise-field-trials.vercel.app/'
  const description = 'Field teams can record crop growth offline, sync visits when they reconnect, and compare plots over time.'
  const link = k.jsx("a", {className:"link-u", href:url, target:"_blank", rel:"noreferrer", children:"Explore Plotwise ↗"})
  const info = k.jsxs("div", {className:"panel__info", children:[
    k.jsx("span",{className:"tag",style:{color:"#a9e69a"},children:"Field trials · Web & mobile"}),
    k.jsx("h3",{className:"panel__title",children:"Plotwise"}),
    k.jsx("p",{children:description}),
    k.jsx("small",{children:"Next.js · TypeScript · IndexedDB · SQLite"}),
    k.jsx("div",{className:"panel__links",children:link})
  ]})
  if (inArchive) return k.jsxs("article",{className:"archive-group",children:[
    k.jsx("span",{className:"tag",children:"Featured project · Interactive demo"}),info
  ]})
  const map = k.jsxs("svg",{viewBox:"0 0 600 330",role:"img","aria-label":"Six sample plots with maize plot B-02 selected",style:{display:"block",width:"100%",maxHeight:"34vh"},children:[
    k.jsx("rect",{width:600,height:330,rx:24,fill:"#15281e"}),
    k.jsx("text",{x:28,y:43,fill:"#edf6df",fontSize:19,children:"HYDERABAD   /   SAMPLE FIELD TRIAL"}),
    ...["A-01","A-02","A-03","B-01","B-02","B-03"].map((id,i)=>k.jsxs("g",{transform:"translate("+(28+i%3*185)+" "+(66+Math.floor(i/3)*105)+")",children:[
      k.jsx("rect",{width:174,height:94,rx:9,fill:i===4?"#bfec88":"#32583f"}),
      ...Array.from({length:10},(_,j)=>k.jsx("path",{d:"M"+(12+j*16)+" 10v74",stroke:"#102113",strokeWidth:5,opacity:.19},j)),
      k.jsx("text",{x:87,y:55,textAnchor:"middle",fontWeight:700,fontSize:23,fill:i===4?"#132918":"#fff",children:id})
    ]},id)),
    k.jsx("text",{x:28,y:305,fill:"#bfec88",fontSize:20,children:"B-02    /    Maize    ·    128 cm    ·    46 of 50 plants"})
  ]})
  return k.jsxs("article",{className:"panel",style:{"--accent":"#a9e69a"},children:[map,info]})
}
const card = 'plotwiseCard'
mkdirSync('plotwise-build',{recursive:true})
writeFileSync('plotwise-build/index.html',source
  .replace('function X3(){',()=>plotwiseCard.toString()+'\nfunction X3(){')
  .replace('Scroll through four projects', 'Scroll through Plotwise and four projects')
  .replace(work,()=>card+'(false),'+work)
  .replace(archive,()=>card+'(true),'+archive))
