// Distinguish touch and mouse focus from keyboard navigation, including dialog focus restoration.
document.addEventListener('pointerdown',()=>document.documentElement.classList.add('pointer-input'),true)
document.addEventListener('keydown',e=>{
 if(!e.ctrlKey&&!e.metaKey&&!e.altKey)document.documentElement.classList.remove('pointer-input')
},true)
const $=s=>document.querySelector(s), track=$('#track'),modal=$('dialog'), article=$('article')
const gh='https://github.com/prathamjain1080',email='prathamjain0016@gmail.com'
const projects=[
 ['Interview Ops','AI interview coach','Python · FastAPI · LangGraph · PostgreSQL · pgvector',
 'I built Interview Ops to turn a job description and a candidate’s own experience into a mock interview. Five agents research the role, gather evidence, build a study plan, ask follow-up questions and score the answers.',
 'The coach combines keyword and vector search across uploaded documents. It saves progress in PostgreSQL so an interrupted session can resume, and asks for approval before taking action in Gmail or Calendar. It won first place among 20 entries in Coding Shuttle’s individual AI hackathon.',
 [['Watch demo','https://youtu.be/yt53SMUCrh8'],['View code',gh+'/InterviewOps']]],
 ['AppForge','AI development platform','Java · Spring Boot · Spring AI · Kubernetes · Redis',
 'I built a platform that turns a plain-language prompt into a React app. As the model writes code, the browser receives each update through server-sent events.',
 'Kubernetes runs a separate build environment for each preview. I used Redis to track token quotas and added role-based access controls for teams sharing the platform.',
 [['Watch demo','https://youtu.be/LnKxBGL87gA'],['View code',gh+'/AI-Code-Generation-SAAS']]],
 ['Care Scheduling','Healthcare · Client work','Python · FastAPI · PostgreSQL',
 'I built backend services that helped a healthcare team move scheduling off paper. Around 500 people used the platform.',
 'I designed the database schema and REST APIs that connected scheduling decisions to operational records, reducing the amount of information staff had to enter by hand.',
 [['Get in touch','mailto:'+email]]],
 ['dsaMixer','Coding practice planner','Python · SQLite · Spaced repetition',
 'I built dsaMixer to help me decide which problem to solve next, especially after missing a day of practice.',
 'The planner draws from 507 problems across 13 topics. It mixes new questions with reviews, contests and coursework on a local Kanban board. When I log the day, unfinished cards roll forward. Solved problems return after 3, 7, 21 and 45 days, or sooner if I needed hints.',
 [['View code',gh+'/dsaMixer'],['Feature guide',gh+'/dsaMixer/blob/main/docs/showcase.md']]]
]
const icon=['<svg viewBox="0 0 56 50">'+[8,22,36,20,44,30,15,6].map((h,i)=>'<path d="M'+(3+i*7)+' '+(25-h/2)+'v'+h+'"/>').join('')+'</svg>','<svg viewBox="0 0 60 50"><path d="M17 11 3 25l14 14M43 11l14 14-14 14M36 4 24 46"/></svg>','<svg viewBox="0 0 52 52"><path style="stroke-width:11" d="M26 7v38M7 26h38"/></svg>']
let target=0,pos=0,frame,drag,ignore=false
icon.push('<svg viewBox="0 0 56 50"><path d="M28 9v15M9 37V24h38v13"/><circle cx="28" cy="7" r="5"/><circle cx="9" cy="42" r="5"/><circle cx="47" cy="42" r="5"/></svg>')
const slides=[null,0,1,3,2]
const total=slides.length, copies=total*2
$('#total').textContent=String(total).padStart(2,'0')
const mod=n=>(n%total+total)%total, reduced=matchMedia('(prefers-reduced-motion:reduce)')
const cards=Array.from({length:copies},(_,i)=>{
 const b=document.createElement('button'),j=slides[mod(i)]
 if(j===null){
  b.className='card welcome'
  b.setAttribute('aria-label','About me · Pratham Jain')
  b.innerHTML='<img src="pratham.webp" fetchpriority="high" alt="" draggable="false"><span class="intro"><span class="place">Gurugram, India</span><span class="name"><span>Pratham</span><br><span>Jain</span><em>.</em></span><span class="role">Backend Engineer <b>×</b> Applied AI</span><span class="more">About me <span class="plus"></span></span></span>'
 }else{
 b.className='card p'+j
 b.innerHTML='<img alt="" draggable="false" src="'+j+'.webp"><span class="brand">'+icon[j]+projects[j][0]+'</span><span class="view">View project ↗</span>'
 }
 b.onclick=()=>{if(ignore)return;let n=+b.dataset.n;n===target?detail(mod(n)):go(n)}
 track.append(b);return b
})
function paint(){
 const w=cards[0].offsetWidth,step=w+parseFloat(getComputedStyle(document.body).getPropertyValue('--gap'))*innerWidth/100
 cards.forEach((b,i)=>{
  const n=i+copies*Math.round((pos-i)/copies),d=n-pos,k=Math.min(1,Math.abs(d)),side=Math.sign(d)
  b.dataset.n=n
  b.style.transform='translateX('+(step*d)+'px)'
  b.classList.toggle('active',target===n)
  b.tabIndex=target===n?0:-1
  b.setAttribute('aria-hidden',target!==n)
  let upper=[],lower=[]
  for(let j=0;j<=24;j++){
    let u=j/24,y=1.7*(2*u-1)**2*(1-k)+k*(6+15*(side>0?u:1-u))
    upper.push(u*100+'% '+y+'%');lower.unshift(u*100+'% '+(100-y)+'%')
  }
  b.style.clipPath='polygon('+upper.concat(lower).join(',')+')'
 })
}
function go(n){
 target=n
 $('#current').textContent=mod(n)===0?'Explore projects':projects[slides[mod(n)]][0]
 $('#number').textContent='0'+(mod(n)+1)
 cancelAnimationFrame(frame)
 const start=performance.now(),from=pos
 function animate(t){
  let p=reduced.matches?1:Math.min(1,(t-start)/640)
  pos=from+(target-from)*(1-(1-p)**4)
  paint()
  if(p<1)frame=requestAnimationFrame(animate)
 }
 if(pos===n)paint();else frame=requestAnimationFrame(animate)
}
go(0)
window.onresize=paint
$('#prev').onclick=()=>go(target-1)
$('#next').onclick=()=>go(target+1)
$('#current').onclick=()=>mod(target)===0?go(target+1):detail(mod(target))
document.onkeydown=e=>{
 if(chat.open||modal.open)return
 if(['ArrowLeft','ArrowRight'].includes(e.key))go(target+(e.key==='ArrowRight'?1:-1))
}
let last=-Infinity
document.onwheel=e=>{
 if(chat.open||modal.open||drag)return
 let d=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY
 if(Math.abs(d)>8&&performance.now()-last>620){last=performance.now();go(target+Math.sign(d))}
}
track.onpointerdown=e=>{
 if(e.button!==0)return
 ignore=false;drag={x:e.clientX,from:pos}
}
window.onpointermove=e=>{
 if(!drag)return
 const dx=drag.x-e.clientX
 if(Math.abs(dx)>6||ignore){
  ignore=true;cancelAnimationFrame(frame);pos=drag.from+dx/cards[0].offsetWidth;paint()
 }
}
window.onpointerup=window.onpointercancel=()=>{
 if(!drag)return
 if(ignore){let d=pos-drag.from;go(Math.round(drag.from)+(Math.abs(d)>.12?Math.sign(d)*Math.max(1,Math.round(Math.abs(d))):0))}
 drag=null;setTimeout(()=>ignore=false,50)
}
function links(list){return '<div class="links">'+list.map(([label,url])=>'<a target="_blank" rel="noopener" href="'+url+'">'+label+' ↗</a>').join('')+'</div>'}
function openPanel(label,title,html){
 $('#label').textContent=label
 article.innerHTML='<h2 id="heading">'+title+'</h2>'+html
 if(!modal.open)modal.showModal()
 modal.scrollTop=0;$('#close').focus()
}
function detail(position){
 const i=slides[position]
 if(i===null)return aboutMe()
 let [title,type,stack,intro,more,actions]=projects[i]
 openPanel('0'+(position+1)+' / '+String(total).padStart(2,'0')+' — '+type,title,'<p>'+intro+'</p><p>'+more+'</p><p class="meta">'+stack+'</p>'+links(actions))
 if(title==='dsaMixer') article.insertAdjacentHTML('beforeend','<figure><img loading="lazy" src="dsamixer-stats.png" alt="dsaMixer statistics with a practice heatmap and breakdown by difficulty"><figcaption>Practice history and review progress in dsaMixer</figcaption></figure>')
 attachChat(topics.findIndex(t=>t.title===title))
}
$('#close').onclick=()=>modal.close()
function aboutMe(){
  openPanel('About me','Hey, I’m Pratham.',`
  <p class="opening">I like the part of software you only notice when it breaks.</p>
  <p>What happens if a worker dies halfway through a mock interview? Does the candidate have to start over? I built Interview Ops to remember where they left off. That project won first place in Coding Shuttle’s individual AI hackathon.</p>
  <p>I’m a backend and AI engineer in Gurugram. At Bounteous x Accolite, I’ve worked on everything from helping healthcare teams move scheduling off paper to building tools that cut Salesloft’s support workload by about half.</p>
  <p>My side projects usually start with a small annoyance. After solving around 500 coding problems, I was still spending too much time picking the next one. So I wrote dsaMixer to do it for me.</p>
  <p class="meta">I work mainly in Python and Java. Lately I’ve been exploring how AI agents can recover from mistakes and when they should ask a person for help.</p>
  `+links([['Email me','mailto:'+email],['GitHub',gh],['LinkedIn','https://www.linkedin.com/in/pratham-jain-748227146/']]))
  const download=document.createElement('a')
  download.href='Pratham_Jain_Resume.pdf'
  download.download=''
  download.textContent='Download résumé (PDF)'
  article.querySelector('.links').append(download)
  attachChat(null)
  article.querySelector('.ask').onclick=()=>{launch();ask('Who is Pratham?')}
}
$('#about').onclick=aboutMe
$('#index').onclick=()=>{
 openPanel('Index','Selected work',slides.slice(1).map(i=>'<button class="row"><img alt="" src="'+i+'.webp">'+projects[i][0]+'<span>↗</span></button>').join(''))
 document.querySelectorAll('.row').forEach((r,i)=>r.onclick=()=>{const pos=i+1;go(pos+total*Math.round((target-pos)/total));detail(pos)})
}

// Decode the name once on arrival, keeping a stable accessible label.
if(!reduced.matches){
 const fields=cards[0].querySelectorAll('.name span')
 const names=Array.from(fields,el=>el.textContent)
 const alphabet='01ABCEFHJKLNPRSTUX'
 let count=0
 const decode=setInterval(()=>{
   count++
   fields.forEach((field,i)=>{
     field.textContent=Array.from(names[i],(char,k)=>k+i*4<count-1?char:alphabet[Math.floor(Math.random()*alphabet.length)]).join('')
   })
   if(count>=9 || reduced.matches || target!==0 || $('#motion').getAttribute('aria-label')?.startsWith('Play')){
     clearInterval(decode)
     fields.forEach((el,i)=>el.textContent=names[i])
   }
 },62)
}
