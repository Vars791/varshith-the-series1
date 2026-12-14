// Vercel runs this in its disposable checkout. Keep the source portfolio intact.
import { copyFileSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs'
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
    k.jsx("span",{className:"tag",style:{color:"#a9e69a"},children:"Kaede · The Seed Guardian"}),
    k.jsx("h3",{className:"panel__title",children:"Plotwise"}),
    k.jsx("p",{children:description}),
    k.jsx("small",{children:"Next.js · TypeScript · IndexedDB · SQLite"}),
    k.jsx("div",{className:"panel__links",children:link})
  ]})
  const art = k.jsxs("button",{
    type:"button",className:"kaede","aria-label":"Kaede · Summon a leaf storm",
    onClick:event=>{
      const button=event.currentTarget
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return
      button.querySelectorAll("i").forEach((leaf,i)=>{
        const angle=(i*137.5)*Math.PI/180
        const r=button.clientWidth*(.22+(i%6)*.067)
        leaf.animate([
          {transform:"scale(.2)",opacity:0},
          {opacity:1,offset:.15},
          {transform:"translate("+Math.cos(angle)*r+"px,"+(Math.sin(angle)*r*.65-r*.36)+"px) rotate("+(i*53)+"deg)",opacity:0}
        ],{duration:950+i*23,delay:i*9,easing:"ease-out"})
      })
    },
    children:[
      k.jsx("img",{src:"/kaede.webp",width:1586,height:992,alt:"Kaede raising a glowing seedling above the fields"}),
      ...Array.from({length:32},(_,i)=>k.jsx("i",{"aria-hidden":true},i)),
      k.jsx("span",{className:"tag",children:"✦ Leaf storm"})
    ]
  })
  return k.jsxs("article",{className:inArchive?"archive-group":"panel",style:{"--accent":"#a9e69a"},children:[art,info]})
}
const styles = `<style>
.intro__name>span{white-space:nowrap;flex:none}
@media(min-width:761px){.intro__name{font-size:min(6.65vw,130px)}}
@media(max-width:760px){.intro__name{font-size:min(12.5vw,86px)}}
.kaede{position:relative;display:block;width:100%;padding:0;border:1px solid #abdf8166;border-radius:20px;overflow:hidden;cursor:pointer;background:#101a12;color:#d8ffab}
.kaede img{display:block;width:100%;height:auto}
.kaede span{position:absolute;bottom:5%;left:4%;padding:7px 12px;background:#0a140cec;border-radius:24px}
.kaede i{position:absolute;left:52%;top:70%;width:3.5%;aspect-ratio:2;border-radius:100% 0;background:linear-gradient(145deg,#fffbc2,#8dda16);opacity:0;box-shadow:0 0 10px #bcff32}
.kaede:after{content:"";position:absolute;inset:0;background:radial-gradient(circle at 52% 70%,#dfff77aa,transparent 23%);mix-blend-mode:screen;pointer-events:none}
@media(prefers-reduced-motion:no-preference){.kaede:after{animation:seedLight 1.7s ease-in-out infinite alternate}}
@keyframes seedLight{from{opacity:.12}to{opacity:1}}
.kaede:active:after{background:#cfff6622}
</style>`
const card = 'plotwiseCard'
mkdirSync('plotwise-build',{recursive:true})
copyFileSync('kaede.webp','plotwise-build/kaede.webp')
writeFileSync('plotwise-build/index.html',source
  .replace('</head>',styles+'</head>')
  .replace('function X3(){',()=>plotwiseCard.toString()+'\nfunction X3(){')
  .replace('Scroll through four projects', 'Scroll through Plotwise and four projects')
  .replace(work,()=>card+'(false),'+work)
  .replace(archive,()=>card+'(true),'+archive))
