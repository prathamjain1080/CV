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
  glyphs.fillStyle='#64ffe1'
  Array.from(alphabet).forEach((letter,i)=>glyphs.fillText(letter,16*i,14))
  function resize(){
    width=innerWidth; height=innerHeight
    const ratio=Math.min(devicePixelRatio,1.5)
    canvas.width=width*ratio;canvas.height=height*ratio
    ctx.setTransform(ratio,0,0,ratio,0,0)
    columns=Array.from({length:Math.ceil(width/18)},()=>({
      speed:24+Math.random()*36, offset:Math.random()*2,seed:Math.random()*997,
      intensity:0.1+Math.random()*.9
    }))
    paint()
  }
  function paint(){
    const t=elapsed/1000
    ctx.clearRect(0,0,width,height)
    const glitch=Math.floor(t/4.6),phase=t%4.6
    const line=height*(.08+.83*((glitch*.618+.11)%1))
    for(let i=0;i<columns.length;i++){
      const c=columns[i],x=18*i,period=height+310
      const tip=(c.offset*period+t*c.speed)%period
      for(let y=0;y<height;y+=19){
        const dist=(tip-y+period)%period
        const v=Math.sin(c.seed*12+y*19.73)
        const isGlitch=phase<.16 && Math.abs(y-line)<18
        const alpha=(dist<19 ? .57:Math.max(0,1-dist/300)*.22)+.05*(v+1)
        ctx.globalAlpha=(isGlitch ? .4:alpha)*c.intensity
        if(ctx.globalAlpha<.026)continue
        const index=Math.floor((c.seed+y*3.2+Math.floor(t*(dist<20?9:.48)+v)*13)%alphabet.length+alphabet.length)%alphabet.length
        ctx.drawImage(tile,index*16,0,16,18,x+(isGlitch?17:0),y,16,18)
      }
    }
    // Thin strands across the edges of the gallery.
    ctx.fillStyle='#65ffe4'
    for(let edge=0;edge<2;edge++){
      for(let j=0;j<21;j++){
        ctx.globalAlpha=.08+.16*(1-j/21)
        for(let x=0;x<width;x+=6){
          const a=x/width*6.28
          const y=height*(.165+.052*Math.sin(a+t*.32+edge*2+j*.061)+.023*Math.cos(2*a-t*.23+j*.11))+j*1.35
          ctx.fillRect(x,edge?height-y:y,1.25,1.25)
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
