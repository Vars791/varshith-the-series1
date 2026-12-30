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
  const [stage,setStage]=O.useState(0)
  const code=stage===2
  const drag=O.useRef(null),skip=O.useRef(false)
  function move(e){
    const b=e.currentTarget,d=drag.current
    if(d && d.id!==e.pointerId)return
    if(!d && e.pointerType!=='mouse')return
    const r=b.getBoundingClientRect(),x=Math.max(0,Math.min(1,(e.clientX-r.left)/r.width)),y=Math.max(0,Math.min(1,(e.clientY-r.top)/r.height))
    const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
    if(d){
      if(!d.active && Math.hypot(e.clientX-d.x,e.clientY-d.y)<8)return
      d.active=true
      b.classList.add('casting')
      const trail=b.querySelector('polyline')
      d.points.push(Math.round(x*800)+','+Math.round(y*500))
      if(d.points.length>60)d.points.shift()
      trail.setAttribute('points',d.points.join(' '))
    }
    b.style.setProperty('--px',x*100+'%')
    b.style.setProperty('--py',y*100+'%')
    if(!reduced){
      const factor=d?1:.35
      b.style.transform='perspective(950px) translate('+((x-.5)*30*factor)+'px,'+((y-.5)*20*factor)+'px) rotateX('+((.5-y)*13*factor)+'deg) rotateY('+((x-.5)*17*factor)+'deg)'
    }
  }
  function stop(e,cancel=false){
    const b=e.currentTarget,d=drag.current
    if(!d||d.id!==e.pointerId)return
    drag.current=null
    b.classList.remove('casting')
    b.style.transform=''
    if(b.hasPointerCapture(e.pointerId))b.releasePointerCapture(e.pointerId)
    if(!d.active||cancel)return
    skip.current=true
    if(matchMedia('(prefers-reduced-motion: reduce)').matches)return
    b.querySelector('.sumi-ink').animate([{transform:'translateX(-95%)',opacity:0},{transform:'translateX(0)',opacity:1},{transform:'translateX(95%)',opacity:0}],{duration:480,easing:'ease-out'})
    for(let j=0;j<16;j++){
      const spark=document.createElement('i'),a=j*2.4,r=28+j*7
      b.append(spark)
      spark.animate([{opacity:1},{transform:'translate('+Math.cos(a)*r+'px,'+(Math.sin(a)*r+18)+'px) rotate('+a+'rad) scale(.1)',opacity:0}],{duration:410+j*17,easing:'ease-out'}).onfinish=()=>spark.remove()
    }
  }
  const preview=k.jsxs("button",{type:"button",className:"plainly-preview",
    onPointerDown:e=>{
      if(e.button!==0||!e.isPrimary)return
      skip.current=false
      const b=e.currentTarget,r=b.getBoundingClientRect()
      drag.current={x:e.clientX,y:e.clientY,id:e.pointerId,active:false,points:[(e.clientX-r.left)*800/r.width+','+(e.clientY-r.top)*500/r.height]}
      b.setPointerCapture(e.pointerId)
    },
    onPointerMove:move,onPointerUp:e=>stop(e),onPointerCancel:e=>stop(e,true),onLostPointerCapture:e=>stop(e,true),
    onPointerLeave:e=>{if(!drag.current)e.currentTarget.style.transform=''},
    onClick:e=>{if(e.detail&&skip.current){skip.current=false;return}setStage(x=>(x+1)%3)},children:[
    k.jsx("img",{draggable:false,src:"/sumi.webp",width:1200,height:750,alt:"Sumi drawing an arc of turquoise ink with a calligraphy brush"}),
    k.jsx("span",{className:"sumi-ink","aria-hidden":true},stage),
    stage!==0&&k.jsxs("span",{className:"sumi-example","aria-live":"polite",children:[
      k.jsx("small",{children:code?"02 / SQL":"01 / WRITING"}),
      k.jsx("s",{children:code?"select name from users where active=true":"We are in the process of reviewing your application."}),
      k.jsx("b",{children:code?"SELECT name\nFROM users\nWHERE active = TRUE":"We’re reviewing your application."})
    ]}),
    k.jsx("svg",{viewBox:"0 0 800 500",preserveAspectRatio:"none",className:"sumi-trail","aria-hidden":true,children:k.jsx("polyline",{fill:"none",stroke:"#d9fffa",strokeWidth:6,strokeLinecap:"round",strokeLinejoin:"round"})}),
    k.jsx("span",{className:"sumi-toggle",children:["Drag for ink · Tap for demo","See SQL example →","Back to Sumi ↺"][stage]})
  ]})
  return k.jsxs("article",{className:inArchive?"archive-group":"panel",style:{"--accent":"#91e8df"},children:[preview,k.jsxs("div",{className:"panel__info",children:[
    k.jsx("span",{className:"tag",style:{color:"#91e8df"},children:"Sumi · The Ink Weaver"}),
    k.jsx("h3",{className:"panel__title",children:"Plainly AI"}),
    k.jsx("p",{children:"Compare edits to a draft, check SQL syntax and review code changes one at a time. The editor supports 21 languages and formats."}),
    k.jsx("small",{children:"JavaScript · Workers AI · D1 · Firebase Auth"}),
    k.jsx("div",{className:"panel__links",children:links.map(([label,href])=>k.jsx("a",{href,className:"link-u",target:"_blank",rel:"noreferrer",children:label},href))})
  ]})]})
}

function MissionCard({kind,archive=false}){
  O.useEffect(()=>{
    if(!archive||kind!=='guard'||location.hash!=='#linux')return
    const target=document.getElementById('linux')
    let stopped=false
    const jump=()=>{if(!stopped&&location.hash==='#linux'&&target)target.scrollIntoView({block:'start',behavior:'instant'})}
    const stop=()=>{stopped=true}
    const events=['wheel','keydown','touchstart','pointerdown']
    events.forEach(name=>window.addEventListener(name,stop,{passive:true}))
    const timers=[50,450,1200,2400].map(ms=>setTimeout(jump,ms))
    return ()=>{timers.forEach(clearTimeout);events.forEach(name=>window.removeEventListener(name,stop))}
  },[archive,kind])
  const git='https://github.com/Vars791/'
  const [name,hero,color,description,stack,links,action,alt]={
    guard:['ReleaseGuard Replay','Kaito · The Release Guardian','#b3ff70','A Linux release lab that tests two CSV exporters under two open-file limits. Compare failures, check sales totals and verify which fix restores the export.','Linux · File descriptors · Regression testing',[['Open Linux lab','https://releaseguard-replay.vercel.app/']],'Cast a shield','Kaito deflecting arrows with a green shield'],
    desk:['Job Desk','Mika · The Mission Planner','#ffae9e','Tracks job applications in a browser with optional Google Sheets sync. Move a sample role through the hiring process below.','JavaScript · Google Sheets · Apps Script',[],'Unroll the scrolls','Mika holding a fan of glowing mission scrolls'],
    retail:['RetailBench','Rei · The Market Strategist','#7cdcff','Import a retail dataset, rank products by sales and inspect the SQL behind each result. The lab includes 100 SQL exercises.','SQL · JavaScript · In-browser analytics',[['Open studio','https://retailbench.vercel.app/'],['SQL lab','https://retailbench.vercel.app/lab.html'],['GitHub',git+'RetailBench']],'Raise the market','Rei summoning crystal columns above the market'],
    alerts:['Fresher Job Alerts','Hana · The Sky Courier','#ffbe72','Filters job listings by stated pay and zero-experience eligibility. Scheduled email digests skip repeats and show the evidence behind each match.','JavaScript · Google Apps Script · Node.js',[['GitHub',git+'fresher-job-alerts'],['Filter rules',git+'fresher-job-alerts#what-reaches-the-inbox']],'Send the flock','Hana leaping across rooftops with golden paper cranes'],
    series:['Varshith — The Series','Ren · The Gatekeeper','#d4abff','This portfolio pairs projects with original artwork and pointer interactions. Explore the current build or compare the other two versions on GitHub.','React · JavaScript · Vercel',[['Live source',git+'varshith-the-series1'],['Original',git+'varshith-the-series'],['Series 2',git+'varshith-the-series2']],'Open the gates','Ren holding three luminous portals']
  }[kind]
  const [step,nextStep]=O.useState(0)
  const stages=['Saved','Applied','Interview','Offer']
  const ref=O.useRef(null),blocked=O.useRef(false)
  function aim(b,x,y){
    const r=b.getBoundingClientRect(),limit=v=>Math.min(1,Math.max(0,v))
    const u=limit((x-r.left)/r.width),v=limit((y-r.top)/r.height)
    b.style.setProperty('--aimX',u*100+'%')
    b.style.setProperty('--aimY',v*100+'%')
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches)
      b.style.transform='perspective(900px) rotateX('+(0.5-v)*13+'deg) rotateY('+(u-.5)*16+'deg)'
  }
  function cast(b){
    const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
    b.querySelectorAll('i').forEach((el,j)=>{
      el.getAnimations().forEach(a=>a.cancel())
      const angle=j*2.4
      let end=kind==='guard'?'scale('+(1+j*.25)+') rotate('+j*10+'deg)':kind==='desk'?'translate('+((j-5.5)*22)+'px,'+(-110+Math.abs(j-5.5)*12)+'px) rotate('+((j-5.5)*12)+'deg)':kind==='retail'?'scaleY('+(1+j%5*.7)+')':kind==='series'?'rotate(40deg) scale('+(2+j*.42)+')':'translate('+(-130+j*23)+'px,'+(-54-j%5*28)+'px) rotate('+Math.sin(angle)*35+'deg)'
      el.animate(reduce?[{opacity:.8},{opacity:0}]:[{opacity:0,transform:'scale(.1)'},{opacity:1,offset:.23},{opacity:0,transform:end}],{duration:reduce?260:1100,delay:reduce?0:j*35,easing:'ease-out'})
    })
  }
  function release(e,cancel){
    const b=e.currentTarget,d=ref.current
    if(!d||d.id!==e.pointerId)return
    ref.current=null
    b.classList.remove('aiming')
    b.style.transform=''
    if(b.hasPointerCapture(d.id))b.releasePointerCapture(d.id)
    if(d.moved&&!cancel){blocked.current=true;cast(b)}
  }
  const art=k.jsxs('button',{className:'mission-art '+kind,type:'button','aria-label':name+' · '+action,
    onPointerDown:e=>{
      if(e.button!==0||!e.isPrimary)return
      blocked.current=false
      ref.current={id:e.pointerId,x:e.clientX,y:e.clientY}
      e.currentTarget.setPointerCapture(e.pointerId)
      e.currentTarget.classList.add('aiming')
      aim(e.currentTarget,e.clientX,e.clientY)
    },
    onPointerMove:e=>{
      const d=ref.current
      if(d&&d.id!==e.pointerId)return
      if(d&&Math.hypot(e.clientX-d.x,e.clientY-d.y)>7)d.moved=true
      if(d||e.pointerType==='mouse')aim(e.currentTarget,e.clientX,e.clientY)
    },
    onPointerLeave:e=>{if(!ref.current)e.currentTarget.style.transform=''},
    onPointerUp:e=>release(e,false),onPointerCancel:e=>release(e,true),onLostPointerCapture:e=>release(e,true),
    onClick:e=>{
      if(e.detail&&blocked.current){blocked.current=false;return}
      const b=e.currentTarget
      if(!e.detail){b.style.setProperty('--aimX','50%');b.style.setProperty('--aimY','58%')}
      cast(b)
    },
    children:[k.jsx('img',{src:'/'+kind+'.webp',alt,draggable:false,width:1200,height:750,loading:'lazy'}),
      k.jsx('span',{className:'mission-power','aria-hidden':true,children:Array.from({length:kind==='series'?6:12},(_,j)=>k.jsx('i',{style:{'--j':j}},j))}),
      k.jsx('span',{className:'mission-key',children:'Drag · '+action})]})
  return k.jsxs('article',{id:archive&&kind==='guard'?'linux':undefined,className:(archive?'archive-group':'panel')+' mission-extra',style:{'--accent':color},children:[art,k.jsxs('div',{className:'panel__info',children:[
    k.jsx('span',{className:'tag',style:{color},children:hero}),
    k.jsx('h3',{className:'panel__title',children:name}),
    k.jsx('p',{children:description}),k.jsx('small',{children:stack}),
    kind==='desk'?k.jsxs('div',{className:'desk-demo',children:[k.jsx('span',{'aria-live':'polite',children:'Sample · Data Analyst · '+stages[step]}),k.jsx('button',{type:'button',onClick:()=>nextStep(s=>(s+1)%4),children:step===3?'Reset ↺':'Move to '+stages[step+1]+' →'})]}):k.jsx('div',{className:'panel__links',children:links.map(([label,href])=>k.jsx('a',{href,target:'_blank',rel:'noreferrer',className:'link-u',children:label+' ↗'},href))})
  ]})]})
}
const styles = `<style>
.mission-art{position:relative;display:block;isolation:isolate;overflow:hidden;width:100%;padding:0;border:1px solid var(--accent);border-radius:20px;background:#141426;cursor:grab;touch-action:pan-y pinch-zoom;user-select:none;transition:transform .3s ease-out;--aimX:50%;--aimY:55%}
.mission-art.aiming{cursor:grabbing;transition:none}
.mission-art:focus-visible{outline:3px solid white;outline-offset:4px}
.mission-art *{pointer-events:none}
.mission-art img{display:block;width:100%;height:auto}
.mission-art.aiming:after{content:"";position:absolute;inset:0;background:radial-gradient(circle at var(--aimX) var(--aimY),white 0%,var(--accent) 1%,transparent 16%);mix-blend-mode:screen}
.mission-key{position:absolute;bottom:5%;left:4%;color:var(--accent);background:#060914eb;border-radius:22px;padding:8px 13px;font:600 14px system-ui}
.mission-power{position:absolute;left:var(--aimX);top:var(--aimY);filter:drop-shadow(0 0 6px var(--accent))}
.mission-power i{position:absolute;display:block;opacity:0;background:linear-gradient(115deg,white,var(--accent))}
#linux{scroll-margin-top:85px}
.guard .mission-power i{inset:-40px;width:80px;height:80px;clip-path:polygon(50% 0,96% 25%,96% 75%,50% 100%,4% 75%,4% 25%,50% 0,50% 5%,8% 28%,8% 72%,50% 95%,92% 72%,92% 28%,50% 5%)}
.desk .mission-power i{width:20px;height:42px;border-radius:3px;border-block:4px solid #ffe3a9}
.desk-demo{display:flex;flex-wrap:wrap;align-items:center;gap:10px 16px;font:14px system-ui;color:#ffdbcf}
.desk-demo button{font:600 14px system-ui;cursor:pointer;padding:10px 14px;border-radius:24px;color:#141020;background:#ffc4b1;border:0}
.retail .mission-power i{bottom:0;left:calc((var(--j) - 5.5)*16px);width:12px;height:36px;transform-origin:bottom}
.alerts .mission-power i{width:39px;height:31px;clip-path:polygon(0 0,46% 38%,100% 8%,60% 65%,47% 100%,38% 65%)}
.series .mission-power i{inset:-44px;width:88px;height:88px;border:3px solid var(--accent);background:none}
.mission-extra .panel__links{flex-wrap:wrap;gap:12px 20px}
@media(prefers-reduced-motion:reduce){.mission-art{transition:none}}

.plainly-preview{display:block;position:relative;overflow:hidden;width:100%;padding:0;border-radius:20px;border:1px solid #83e5ee66;color:#effffe;text-align:left;background:#091622;cursor:pointer}
.plainly-preview{touch-action:pan-y pinch-zoom;user-select:none;cursor:grab;transition:transform .32s cubic-bezier(.2,.85,.3,1.45)}
.plainly-preview>*{pointer-events:none}
.plainly-preview.casting{cursor:grabbing;transition:none;box-shadow:0 0 28px #39edd644}
.sumi-trail{position:absolute;inset:0;width:100%;height:100%;opacity:0;filter:drop-shadow(0 0 6px #00fff2);transition:opacity .4s}
.casting .sumi-trail{opacity:1;transition:none}
.plainly-preview i,.plainly-preview.casting:after{content:"";position:absolute;top:var(--py);left:var(--px);width:12px;height:5px;border-radius:50%;background:white;box-shadow:0 0 8px cyan,0 0 18px cyan;pointer-events:none}
.plainly-preview.casting:after{height:12px;transform:translate(-50%,-50%)}
@media(prefers-reduced-motion:reduce){.plainly-preview,.sumi-trail{transition:none}}
.plainly-preview img{display:block;width:100%;height:auto;aspect-ratio:1.6;object-fit:cover}
.plainly-preview:is(:hover,:focus-visible){border-color:#91e8df}
.sumi-toggle{position:absolute;bottom:5%;left:4%;border-radius:24px;background:#04121bf2;color:#a9fff0;padding:7px 13px;font:600 14px system-ui}
.sumi-example{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;gap:clamp(5px,1vw,16px);padding:3% 5% 14%;background:linear-gradient(90deg,#061023fa,#08172acc);color:white}
.sumi-example small{color:#91e8df;font:12px monospace}
.sumi-example s{font:clamp(13px,1.3vw,18px)/1.3 system-ui;color:#e1e4ee;text-decoration-color:#ff9383}
.sumi-example b{font:600 clamp(15px,1.65vw,28px)/1.18 system-ui;white-space:pre-line}
.sumi-ink{position:absolute;inset:0;pointer-events:none;background:linear-gradient(125deg,transparent 39%,#7effff55 47%,#dcffff 50%,#3fffeaaa 51%,transparent 57%);opacity:0;z-index:2}
@media(prefers-reduced-motion:no-preference){
.sumi-ink{animation:inkStrike .65s ease-out}
.plainly-preview:hover .sumi-toggle{box-shadow:0 0 22px #29fff777}
}
@keyframes inkStrike{0%{transform:translateX(-100%);opacity:0}35%{opacity:.9}100%{transform:translateX(100%);opacity:0}}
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
for(const asset of ['guard','desk','retail','alerts','series'])copyFileSync(asset+'.webp','plotwise-build/'+asset+'.webp')
copyFileSync('sumi.webp','plotwise-build/sumi.webp')
copyFileSync('kaede.webp','plotwise-build/kaede.webp')
writeFileSync('plotwise-build/index.html',source
  .replace('</head>',styles+'</head>')
  .replace('function X3(){',()=>MissionCard.toString()+'\n'+PlainlyCard.toString()+'\n'+plotwiseCard.toString()+'\nfunction X3(){')
  .replace('Scroll through four projects', 'Explore nine projects')
  .replace('four featured missions and 14 public repositories','nine featured missions and 19 public repositories')
  .replace('["All ",nk," public repositories"]','["All ",nk+5," public repositories"]')
  .replace(work,()=>'k.jsx(MissionCard,{kind:"guard"}),k.jsx(PlainlyCard,{inArchive:false}),'+card+'(false),k.jsx(MissionCard,{kind:"retail"}),k.jsx(MissionCard,{kind:"alerts"}),'+work)
  .replace(archive,()=>'k.jsx(MissionCard,{kind:"guard",archive:true}),k.jsx(MissionCard,{kind:"desk",archive:true}),k.jsx(PlainlyCard,{inArchive:true}),'+card+'(true),k.jsx(MissionCard,{kind:"retail",archive:true}),k.jsx(MissionCard,{kind:"alerts",archive:true}),k.jsx(MissionCard,{kind:"series",archive:true}),'+archive))
