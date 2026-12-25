const symbol='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M3 10v4m4-8v12m5-15v18m5-14v10m4-7v4"/></svg>'
const launcher='<button class="ask" aria-haspopup="dialog">'+symbol+'Ask Pratham</button>'
document.querySelector('footer').insertAdjacentHTML('beforeend',launcher)
document.body.insertAdjacentHTML('beforeend','<dialog id="chat" aria-labelledby="chatTitle"><section>'+$('#bot svg').outerHTML+'<div><h2 id="chatTitle">Ask Pratham</h2><small>Portfolio assistant</small></div><button id="reset" aria-label="New chat" title="New chat"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 4v6h6M4 10a8.5 8.5 0 1 1 1 7"/></svg></button><button id="dismiss" aria-label="Close chat"><span class="plus"></span></button></section><div id="history" role="log" aria-live="polite" tabindex="0"></div><form><input aria-label="Ask a question" autocomplete="off" maxlength="400" placeholder="Ask about Pratham or a project…"><button aria-label="Send question" disabled><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 21V3M4 11l8-8 8 8"/></svg></button></form></dialog>')
const chat=$('#chat'),log=$('#history'),field=$('#chat input'),send=$('#chat form button')
let context=null
function add(parent,tag,text,style=''){
 const el=document.createElement(tag);el.className=style;el.textContent=text;parent.append(el);return el
}
function render(data){
 context=data.topic
 const reply=add(log,'div','','reply')
 add(reply,'strong',data.title)
 add(reply,'span',data.body)
 const resources=add(reply,'div','')
 for(const [name,url] of data.links){const a=add(resources,'a',name);a.href=url;if(name==='Download PDF')a.download='Pratham_Jain_Resume.pdf';else a.target='_blank';a.rel='noopener'}
 const choices=add(log,'div','');choices.id='choices'
 data.choices.forEach(q=>add(choices,'button',q).onclick=()=>ask(q))
 log.scrollTop=log.scrollHeight
 if(reply.offsetHeight>log.clientHeight-choices.offsetHeight-60)log.scrollTop+=reply.getBoundingClientRect().top-log.getBoundingClientRect().top-20
}
function ask(q){
 if(!q.trim())return
 $('#choices')?.remove()
 add(log,'div',q.trim(),'question')
 field.value='';send.disabled=true
 render(answer(q,context))
}
function reset(){
 log.replaceChildren();field.value='';send.disabled=true
 render({title:'What would you like to know?',body:'I can walk you through Pratham’s experience, explain how he built a project or help you find a demo. My answers come from his résumé and project notes.',choices:['Who is Pratham?','Interview Ops','AppForge','Show all projects','Work experience','Get résumé','Contact Pratham'],links:[],topic:null})
}
function launch(i){
 if(!log.children.length)reset()
 chat.showModal()
 if(i!=null)ask('Tell me about '+topics[i].title)
 if(matchMedia('(pointer:fine)').matches)field.focus()
}
function attachChat(i){
 article.querySelector('.links').insertAdjacentHTML('beforeend',launcher)
 article.querySelector('.ask').onclick=()=>launch(i)
}
$('footer .ask').onclick=()=>launch()
$('#reset').onclick=reset
$('#dismiss').onclick=()=>chat.close()
chat.onclick=e=>{const b=chat.getBoundingClientRect();if(e.target===chat&&(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom))chat.close()}
field.oninput=()=>send.disabled=!field.value.trim()
$('#chat form').onsubmit=e=>{e.preventDefault();ask(field.value);field.focus()}

// The header bot doubles as a shortcut to the portfolio assistant.
const bot=$('#bot'),gaze=bot.querySelector('.gaze')
bot.onclick=()=>launch()
let gazeFrame=0
function lookAhead(){
 cancelAnimationFrame(gazeFrame)
 gazeFrame=0
 gaze.style.transform=''
}
window.addEventListener('pointermove',event=>{
 if(event.pointerType!=='mouse'||gazeFrame||document.body.classList.contains('still')||chat.open||modal.open)return
 gazeFrame=requestAnimationFrame(()=>{
   gazeFrame=0
   const rect=bot.getBoundingClientRect()
   const dx=event.clientX-rect.left-rect.width/2
   const dy=event.clientY-rect.top-rect.height/2
   const distance=Math.max(100,Math.hypot(dx,dy))
   gaze.style.transform='translate('+3*dx/distance+'px,'+2.5*dy/distance+'px)'
 })
})
document.documentElement.addEventListener('pointerleave',lookAhead)
window.addEventListener('blur',lookAhead)
