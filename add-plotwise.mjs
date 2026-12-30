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
      k.jsxs("svg",{className:"kaede-light",viewBox:"0 0 1586 992","aria-hidden":true,focusable:false,children:[
        ...[
          "M827 713 Q813 626 836 562 Q876 492 1011 482",
          "M824 627 Q821 564 782 537 L709 482",
          "M709 482 Q820 489 831 574",
          "M833 569 Q864 441 1011 482",
          "M823 686 C669 665 551 612 621 536 C662 465 733 490 805 404",
          "M842 688 C1008 647 1143 588 1056 501",
          "M837 514 C900 396 1061 411 1210 361 Q1350 327 1480 222",
          "M1254 420 Q1331 359 1444 342",
          "M1420 281 Q1530 220 1545 96",
          "M1208 868 Q1324 763 1478 790"
        ].map((d,i)=>k.jsx("path",{d,pathLength:100,fill:"none",stroke:"#faffdb",strokeWidth:i<4?6:4,strokeLinecap:"round",style:{animationDelay:[0,.24,.46,.38,1.1,1.45,.84,1.6,1.9,2.2][i]+"s"}},i)),
        ...[[827,705],[709,482],[1010,482],[834,564],[619,546],[1082,555],[1260,417],[1440,342],[1210,362],[1458,788]].map(([x,y],i)=>
          k.jsx("g",{transform:"translate("+x+" "+y+")",children:k.jsx("path",{className:"kaede-glint",fill:"#fffde2",d:"M0 -34 Q3 -4 26 0 Q3 3 0 34 Q-3 4 -26 0 Q-3 -4 0 -34",style:{animationDelay:-(i*1.17)+"s"}})},'shine'+i)),
        ...Array.from({length:22},(_,i)=>k.jsx("circle",{cx:824+Math.sin(i*2.4)*(82+i*10),cy:710-(i*71%231),r:2+i%4,fill:i%2?"#eeff91":"#fffac4",style:{animationDelay:-i*.73+"s","--drift":Math.round(Math.cos(i)*95)+"px"}},'pollen'+i))
      ]}),
      ...Array.from({length:32},(_,i)=>k.jsx("i",{"aria-hidden":true},i)),
      k.jsx("span",{className:"tag",children:"✦ Leaf storm"})
    ]
  })
  return k.jsxs("article",{className:inArchive?"archive-group":"panel",style:{"--accent":"#a9e69a"},children:[art,info]})
}
function PlainlyCard({inArchive}) {
  const base='https://plainly-ai.pages.dev/'
  const links=[['Try Plainly ↗',base],['Code editor ↗',base+'code-humanizer'],['GitHub ↗','https://github.com/Vars791/varshith-the-series1/blob/main/projects/plainly-ai.md']]
  const [code,toggle]=O.useState(false)
  const preview=k.jsxs("button",{type:"button",className:"plainly-preview","aria-label":"Switch between Plainly writing and code examples","aria-pressed":code,onClick:()=>toggle(v=>!v),children:[
    k.jsx("strong",{children:"Plainly AI"}),k.jsx("small",{children:code?"02 / SQL":"01 / WRITING"}),
    k.jsx("s",{children:code?"select name from users where active=true":"We are in the process of reviewing your application."}),
    k.jsx("b",{children:code?"SELECT name\nFROM users\nWHERE active = TRUE":"We’re reviewing your application."}),
    k.jsx("span",{children:code?"See writing example ↗":"See SQL example ↗"})
  ]})
  return k.jsxs("article",{className:inArchive?"archive-group":"panel",style:{"--accent":"#91e8df"},children:[preview,k.jsxs("div",{className:"panel__info",children:[
    k.jsx("span",{className:"tag",style:{color:"#91e8df"},children:"Developer tools · Live project"}),
    k.jsx("h3",{className:"panel__title",children:"Plainly AI"}),
    k.jsx("p",{children:"Compare edits to a draft, check SQL syntax and review code changes one at a time. The editor supports 21 languages and formats."}),
    k.jsx("small",{children:"JavaScript · Workers AI · D1 · Firebase Auth"}),
    k.jsx("div",{className:"panel__links",children:links.map(([label,href])=>k.jsx("a",{href,className:"link-u",target:"_blank",rel:"noreferrer",children:label},href))})
  ]})]})
}

const styles = `<style>
.plainly-preview{display:grid;width:100%;text-align:left;grid-template-columns:1fr auto;align-items:center;gap:clamp(12px,1.75vw,30px);padding:clamp(18px,2.3vw,42px);border-radius:20px;border:1px solid #83e5ee66;color:#effffe;background:radial-gradient(ellipse at 96% 0,#1d5070,transparent 70%),#091622;cursor:pointer}
.plainly-preview:is(:hover,:focus-visible){border-color:#91e8df}
.plainly-preview strong{font:bold 20px system-ui}
.plainly-preview small,.plainly-preview span{font:12px monospace;color:#91e8df}
.plainly-preview :is(s,b,span){grid-column:1/-1}
.plainly-preview s{font:16px/1.45 system-ui;color:#bbccdf;text-decoration-color:#ff9a98}
.plainly-preview b{font:600 clamp(18px,2vw,32px)/1.2 system-ui;white-space:pre-line;min-height:3.6em}
.plainly-preview[aria-pressed=true] b{font-family:monospace}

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
.kaede-light{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;mix-blend-mode:screen;filter:drop-shadow(0 0 3px #dfff46) drop-shadow(0 0 7px #7eff29)}
.kaede-light>path,.kaede-light circle,.kaede-glint{opacity:0}
.kaede:before{content:"";position:absolute;inset:0;background:radial-gradient(ellipse 14% 12% at 54% 54%,#d4ff48ab,transparent),radial-gradient(ellipse 9% 10% at 84% 36%,#bdff568f,transparent),radial-gradient(ellipse 11% 10% at 87% 81%,#cdff6299,transparent);mix-blend-mode:screen;pointer-events:none}
@media(prefers-reduced-motion:no-preference){
.kaede:before{animation:kaedeBloom 3.8s ease-in-out infinite}
.kaede-light>path{stroke-dasharray:26 110;animation:kaedeFlow 3.8s ease-in-out infinite}
.kaede-light .kaede-glint{animation:kaedeStar 3.8s ease-in-out infinite}
.kaede-light circle{animation:kaedeFloat 4.7s ease-out infinite}
}
@keyframes kaedeBloom{0%,100%{opacity:.08}35%{opacity:1}65%{opacity:.35}}
@keyframes kaedeFlow{0%{stroke-dashoffset:26;opacity:0}8%,30%{opacity:1}44%,100%{stroke-dashoffset:-104;opacity:0}}
@keyframes kaedeStar{0%,32%,100%{opacity:0;transform:scale(.1) rotate(0deg)}15%{opacity:1;transform:scale(1.25) rotate(45deg)}}
@keyframes kaedeFloat{0%{opacity:0;transform:translate(0,0)}20%,48%{opacity:.95}90%,100%{opacity:0;transform:translate(var(--drift),-265px)}}
</style>`
const card = 'plotwiseCard'
mkdirSync('plotwise-build',{recursive:true})
copyFileSync('kaede.webp','plotwise-build/kaede.webp')
writeFileSync('plotwise-build/index.html',source
  .replace('</head>',styles+'</head>')
  .replace('function X3(){',()=>PlainlyCard.toString()+'\n'+plotwiseCard.toString()+'\nfunction X3(){')
  .replace('Scroll through four projects', 'Scroll through Plainly AI, Plotwise and four projects')
  .replace(work,()=>'k.jsx(PlainlyCard,{inArchive:false}),'+card+'(false),'+work)
  .replace(archive,()=>'k.jsx(PlainlyCard,{inArchive:true}),'+card+'(true),'+archive))
