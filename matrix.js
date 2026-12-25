(() => {
  const canvas = document.querySelector('#matrix')
  const ctx = canvas.getContext('2d')
  const control = document.querySelector('#motion')
  const motion = matchMedia('(prefers-reduced-motion: reduce)')
  let playing = !motion.matches, width, height, columns, frame, last=0, elapsed=0
  const alphabet='01{}[]<>/+=*:.λπΣΔΩアカキサタテナハマヨリ'
  const tile=document.createElement('canvas')
  tile.width=alphabet.length*16
  tile.height=18
  const glyphs=tile.getContext('2d')
  glyphs.font='13px monospace'
  glyphs.fillStyle='#50ff9c'
  Array.from(alphabet).forEach((letter,i)=>glyphs.fillText(letter,16*i,14))
  const pointer={x:-200,y:-200}
  window.addEventListener('pointermove',e=>{pointer.x=e.clientX;pointer.y=e.clientY})
  document.documentElement.addEventListener('pointerleave',()=>{pointer.x=-200})
  const skills=['Python','FastAPI','LangGraph','Kafka','Spring Boot','pgvector']
  function resize(){
    width=innerWidth; height=innerHeight
    const ratio=Math.min(devicePixelRatio,1.5)
    canvas.width=width*ratio;canvas.height=height*ratio
    ctx.setTransform(ratio,0,0,ratio,0,0)
    // Build the textured trails once and slide their strips at different depths.
    columns=[]
    for(const [gap,size,velocity,strength] of [[11,10,16,.24],[14,13,37,.50],[25,15,56,.68]]){
      for(let x=Math.random()*gap;x<width;x+=gap){
        const strip=document.createElement('canvas')
        strip.width=16
        strip.height=Math.ceil((height+180)/size)*size
        const ink=strip.getContext('2d')
        for(let y=0;y<strip.height;y+=size){
          const trail=(strip.height-size-y)%Math.round(200+size*8)
          ink.globalAlpha=(.06+Math.random()*.21+Math.max(0,1-trail/210)**3*.62)
          ink.drawImage(tile,Math.floor(Math.random()*alphabet.length)*16,0,16,18,0,y,size,size)
        }
        columns.push({strip,x,speed:velocity*(.7+Math.random()),offset:Math.random()*strip.height,intensity:strength*(.45+Math.random()*.55)})
      }
    }
    paint()
  }
  function paint(){
    const t=elapsed/1000
    ctx.clearRect(0,0,width,height)
    const glitch=Math.floor(t/4.6),phase=t%4.6
    const line=height*(.08+.83*((glitch*.618+.11)%1))
    for(const c of columns){
      const span=c.strip.height
      const y=(c.offset+t*c.speed)%span
      ctx.globalAlpha=c.intensity
      ctx.drawImage(c.strip,c.x,y-span)
      ctx.drawImage(c.strip,c.x,y)
    }
    ctx.font='12px monospace'
    ctx.fillStyle='#72ffb6'
    skills.forEach((word,i)=>{
      const phase=(t/8+i*.37)%1
      ctx.globalAlpha=.44*Math.sin(Math.PI*phase)**4
      ctx.fillText(word,width*(.09+.78*((i*.618+.2)%1)),height*(i%2?.86:.12)+phase*30)
    })
    if(phase>.05 && phase<.23){
      const d=canvas.width/width
      ctx.globalAlpha=.6
      for(let k=0;k<4;k++){
        const y=line+8*k
        ctx.drawImage(canvas,0,y*d,canvas.width,4*d,(k%2?1:-1)*(12+k*4),y,width,4)
      }
    }
    // Thin strands across the edges of the gallery.
    ctx.fillStyle='#50ffba'
    for(let edge=0;edge<2;edge++){
      for(let j=0;j<21;j++){
        ctx.globalAlpha=.08+.16*(1-j/21)
        for(let x=0;x<width;x+=6){
          const a=x/width*6.28
          const y=height*(.165+.052*Math.sin(a+t*.32+edge*2+j*.061)+.023*Math.cos(2*a-t*.23+j*.11))+j*1.35
          const py=edge?height-y:y,dx=x-pointer.x,dy=py-pointer.y
          const repel=Math.max(0,1-(dx*dx+dy*dy)/15000)**2
          ctx.fillRect(x+dx*repel,py+dy*repel,1.25,1.25)
        }
      }
    }
    ctx.globalAlpha=1
  }
  function tick(now){
    if(now-last>=42){
      elapsed+=Math.min(85,now-last);last=now;paint()
    }
    frame=requestAnimationFrame(tick)
  }
  function sync(){
    document.body.classList.toggle("still",!playing)
    if(!playing)lookAhead()
    cancelAnimationFrame(frame)
    control.setAttribute('aria-label',playing?'Pause background animation':'Play background animation')
    control.title=control.getAttribute('aria-label')
    control.querySelector('path').setAttribute('d',playing?'M6 4v12M14 4v12':'M5 3l11 7-11 7Z')
    if(playing&&!document.hidden&&!document.querySelector('dialog[open]'))frame=requestAnimationFrame(tick)
  }
  control.onclick=()=>{playing=!playing;sync()}
  motion.onchange=()=>{playing=!motion.matches;sync()}
  document.addEventListener('visibilitychange',sync)
  const observer=new MutationObserver(sync)
  document.querySelectorAll('dialog').forEach(d=>observer.observe(d,{attributeFilter:['open']}))
  window.addEventListener('resize',resize)
  resize();sync()
})()
