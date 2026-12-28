(()=>{
const $=s=>document.querySelector(s);
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const muted=()=>$('.mute')?.textContent==='🔇';
let ac;
const audio=()=>{ac||=new (window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume();return ac};

/* Preloaded firecracker audio & mute sync */
const FW1_SRC='assets/firecracker-1.mp3',FW2_SRC='assets/firecracker-2.mp3';
const preloaded={},activeAudios=new Set();
function getSlot(src){
 if(!preloaded[src]){const a=new Audio(src);a.preload='auto';preloaded[src]=a}
 return preloaded[src];
}
function stopAllFirecrackers(){
 activeAudios.forEach(a=>{try{a.pause();a.currentTime=0}catch(e){}activeAudios.delete(a)});
 document.querySelectorAll('.fc-sky').forEach(c=>c.remove());
}
window.stopFirecrackers=stopAllFirecrackers;
document.addEventListener('click',e=>{
 if(e.target.closest('.mute'))setTimeout(()=>{if(muted())stopAllFirecrackers()},0);
},true);

function unlockAudioElement(src){
 try{
  const a=getSlot(src);
  if(!a.paused)return;
  a.muted=true;
  const p=a.play();
  if(p&&p.then)p.then(()=>{a.pause();a.currentTime=0;a.muted=false}).catch(()=>{a.muted=false});
 }catch(e){}
}
window.unlockCracker=(includeLong=false)=>{
 if(muted())return;
 audio();
 unlockAudioElement(FW1_SRC);
 if(includeLong)unlockAudioElement(FW2_SRC);
};

function playFirecrackerAudio(src){
 if(muted())return null;
 let a=getSlot(src);
 if(!a.paused&&a.currentTime>0&&!a.ended){a=new Audio(src)}
 a.muted=false;a.volume=0.92;a.currentTime=0;
 activeAudios.add(a);
 const cleanup=()=>activeAudios.delete(a);
 a.addEventListener('ended',cleanup,{once:true});
 a.addEventListener('error',cleanup,{once:true});
 a.play().catch(cleanup);
 return a;
}

/* Exact onset timings (seconds) extracted from firecracker-1.mp3 (6.02s) & firecracker-2.mp3 (36.50s) */
const FW1_CRACKLES=[2.15,2.30,2.80,2.95,3.10,3.45];
const FW2_PEAKS=[
 [0.09,.65,0],[0.27,.91,1],[0.54,.50,0],[0.81,.79,0],[1.11,.81,1],[1.74,.79,0],[2.34,.78,0],[2.52,.61,0],[2.70,.53,0],[3.12,.82,1],
 [4.20,.78,0],[4.41,.58,0],[4.77,.81,1],[4.98,.48,0],[6.06,.89,1],[6.27,.89,1],[6.63,.90,1],[6.84,.51,0],[7.89,.89,1],[8.10,.57,0],
 [8.58,.78,0],[9.24,.85,1],[10.23,.80,1],[10.44,.48,0],[11.34,.81,1],
 [14.07,.92,1],[14.31,.51,0],[14.88,.80,1],[15.33,.91,1],[15.54,.87,1],[15.75,.88,1],[16.08,.86,1],[16.29,.50,0],[16.59,.86,1],[16.80,.60,0],
 [17.28,.81,1],[17.55,.81,0],[18.36,.74,0],[18.63,.79,1],[18.87,.83,1],[19.08,.54,0],[19.59,.84,1],[19.80,.85,1],[20.01,.75,0],[20.25,.75,1],
 [22.56,.80,1],[22.77,.55,0],[23.52,.86,1],[24.03,.79,1],[24.30,.78,0],[24.72,.84,1],[25.08,.46,0],[25.77,.77,0],
 [27.99,.79,1],[28.17,.51,0],[28.59,.81,1],[28.92,.47,0],[29.13,.71,0],[29.40,.73,0],[29.61,.89,1],[29.82,.86,1],[30.06,.48,0],
 [30.48,.50,0],[30.75,.67,1],[30.96,.87,1],[31.23,.91,1],[31.47,.93,1],[31.71,.69,1],[31.98,.84,1],[32.19,.91,1],[32.40,.76,1],[32.61,.93,1],[32.82,.75,1],[33.06,.54,0]
];

const PALETTE=['#ff5d8f','#ffd43b','#51cf66','#4dabf7','#b197fc','#ff922b','#ff85a1','#74c0fc'];
const STYLES=['peony','chrysanthemum','ring','willow','star'];

/* Shared audio-synced particle, rocket, flash, and ring engine */
function createEngine(canvas,clearBeforeDraw=true,onIdle){
 const g=canvas.getContext('2d');
 let sparks=[],rockets=[],rings=[],flashes=[],shows=[],running=false;

 function addBurst(x,y,c,power=1,glitter=false,style='peony'){
  const base=calm?20:window.LITE?42:88;
  const count=Math.max(12,Math.round(base*power));
  const c2=PALETTE[(PALETTE.indexOf(c)+2)%PALETTE.length];

  if(style==='ring'&&!glitter){
   const ringCount=Math.round(count*0.65);
   for(let i=0;i<ringCount;i++){
    const a=(i/ringCount)*6.28318,sp=(4.4+Math.random()*0.6)*power;
    sparks.push({x,y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,life:1,decay:0.014,c,w:3.4,glitter:false,grav:0.045,drag:0.98});
   }
   for(let i=0;i<Math.round(count*0.35);i++){
    const a=Math.random()*6.28318,sp=(0.8+Math.random()*2.5)*power;
    sparks.push({x,y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,life:1,decay:0.018,c:'#fff',w:2.8,glitter:true,grav:0.05,drag:0.97});
   }
  }else if(style==='star'&&!glitter){
   const pts=5;
   for(let i=0;i<count;i++){
    const k=i%pts,frac=(i/count);
    const a=(k/pts)*6.28318+(Math.random()-0.5)*0.22;
    const sp=(1.6+frac*5.8)*(0.7+power*0.4);
    sparks.push({x,y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,life:1,decay:0.013+Math.random()*0.006,c:i%3?c:'#fff3bf',w:3.2,glitter:false,grav:0.055,drag:0.978});
   }
  }else{
   const isWillow=style==='willow'&&!glitter;
   const isChrys=style==='chrysanthemum'&&!glitter;
   for(let i=0;i<count;i++){
    const a=Math.random()*6.28318;
    const sp=(1.1+Math.random()*(isChrys?7.2:6.0))*(0.65+power*0.45);
    const col=isWillow?(i%3?'#ffd43b':'#fff3bf'):(i%5===0?'#fff':(i%4===1?c2:c));
    sparks.push({
     x,y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,
     life:1,
     decay:glitter?(0.022+Math.random()*0.015):isWillow?(0.0085+Math.random()*0.005):(0.011+Math.random()*0.008),
     c:col,
     w:glitter?2.4:(isChrys?3.8:power>=0.85?3.5:2.8),
     glitter:glitter||isWillow,
     grav:isWillow?0.085:0.062,
     drag:isWillow?0.968:0.978,
     tail:isChrys?4.5:3.2
    });
   }
  }

  if(power>=0.75){
   rings.push({x,y,r:4,maxR:60+power*62,life:1,c});
   flashes.push({x,y,r:95+power*95,life:0.52,c});
  }
  ensureLoop();
 }

 function addRocket(sx,sy,tx,ty,startT,endT,c,getT){
  rockets.push({sx,sy,tx,ty,startT,endT,c,getT});
  ensureLoop();
 }

 function addShow(show){
  shows.push(show);
  ensureLoop();
 }

 function ensureLoop(){if(!running){running=true;requestAnimationFrame(tick)}}

 function tick(now){
  if(!canvas.isConnected){running=false;return}
  if(clearBeforeDraw)g.clearRect(0,0,canvas.width,canvas.height);

  for(let s=shows.length-1;s>=0;s--){
   const sh=shows[s];
   const t=sh.getT(now);
   while(sh.idx<sh.events.length&&t>=sh.events[sh.idx].t){
    sh.events[sh.idx++].run(t);
   }
   if(sh.idx>=sh.events.length&&t>sh.endT)shows.splice(s,1);
  }

  for(let i=rockets.length-1;i>=0;i--){
   const rk=rockets[i],t=rk.getT(now);
   if(t<rk.startT)continue;
   const p=Math.min(1,(t-rk.startT)/Math.max(0.05,rk.endT-rk.startT));
   const ease=1-(1-p)*(1-p);
   const cx=rk.sx+(rk.tx-rk.sx)*ease;
   const cy=rk.sy+(rk.ty-rk.sy)*ease;
   const glow=g.createRadialGradient(cx,cy,0,cx,cy,14);
   glow.addColorStop(0,'#ffffff');glow.addColorStop(0.4,rk.c+'cc');glow.addColorStop(1,'transparent');
   g.globalAlpha=0.95;g.fillStyle=glow;
   g.beginPath();g.arc(cx,cy,14,0,6.283);g.fill();
   if(!calm&&Math.random()<0.9){
    sparks.push({x:cx,y:cy,vx:(Math.random()-0.5)*1.4,vy:1.1+Math.random()*2.0,life:0.7,decay:0.032,c:Math.random()<0.55?'#ffd43b':rk.c,w:2.4,glitter:false,grav:0.05,drag:0.97,tail:2.5});
   }
   if(p>=1)rockets.splice(i,1);
  }

  for(let i=flashes.length-1;i>=0;i--){
   const fl=flashes[i];fl.life-=0.032;
   if(fl.life<=0){flashes.splice(i,1);continue}
   const grad=g.createRadialGradient(fl.x,fl.y,0,fl.x,fl.y,fl.r);
   grad.addColorStop(0,'#ffffff88');grad.addColorStop(0.35,fl.c+'55');grad.addColorStop(1,'transparent');
   g.globalAlpha=fl.life;g.fillStyle=grad;
   g.beginPath();g.arc(fl.x,fl.y,fl.r,0,6.283);g.fill();
  }

  for(let i=rings.length-1;i>=0;i--){
   const rg=rings[i];rg.r+=(rg.maxR-rg.r)*0.16;rg.life-=0.036;
   if(rg.life<=0){rings.splice(i,1);continue}
   g.globalAlpha=rg.life*0.6;g.strokeStyle=rg.c;g.lineWidth=2.5;
   g.beginPath();g.arc(rg.x,rg.y,rg.r,0,6.283);g.stroke();
  }

  for(let i=sparks.length-1;i>=0;i--){
   const p=sparks[i];
   p.x+=p.vx;p.y+=p.vy;p.vy+=(p.grav||0.062);p.vx*=(p.drag||0.978);p.life-=p.decay;
   if(p.life<=0){sparks.splice(i,1);continue}
   if(p.glitter&&Math.random()<0.25)continue;
   const tail=p.tail||3.2;
   g.globalAlpha=Math.max(p.life,0);g.strokeStyle=p.c;g.lineWidth=p.w;g.lineCap='round';
   g.beginPath();g.moveTo(p.x,p.y);g.lineTo(p.x-p.vx*tail,p.y-p.vy*tail);g.stroke();
  }

  g.globalAlpha=1;
  if(sparks.length||rockets.length||rings.length||flashes.length||shows.length){
   requestAnimationFrame(tick);
  }else{
   running=false;
   onIdle?.();
  }
 }

 return {addBurst,addRocket,addShow};
}

function makeClock(audioEl){
 const startPerf=performance.now();
 return now=>{
  if(audioEl&&!audioEl.paused&&audioEl.currentTime>0)return audioEl.currentTime;
  return (now-startPerf)/1000;
 };
}

/* First-gift grand synchronized fireworks show (second audio clip: 36.5s) */
function firecrackerShow(){
 const fc=document.createElement('canvas');
 fc.className='fc-sky';fc.setAttribute('aria-hidden','true');
 document.body.appendChild(fc);
 const fit=()=>{if(fc.width!==innerWidth||fc.height!==innerHeight){fc.width=innerWidth;fc.height=innerHeight}};
 fit();addEventListener('resize',fit);

 const eng=createEngine(fc,true,()=>{removeEventListener('resize',fit);fc.remove()});
 const aud=playFirecrackerAudio(FW2_SRC);
 const getT=makeClock(aud);
 const events=[];

 let lastRocket=-1;
 FW2_PEAKS.forEach(([t,max,big],idx)=>{
  const x=innerWidth*(0.12+Math.random()*0.76);
  const y=innerHeight*(0.12+Math.random()*0.44);
  const col=PALETTE[idx%PALETTE.length];
  const style=STYLES[idx%STYLES.length];
  const isFinale=t>=27.9;
  if(big&&t-lastRocket>=0.45){
   lastRocket=t;
   const lead=Math.max(0,t-0.44);
   events.push({t:lead,run:()=>{fit();eng.addRocket(x+(Math.random()-0.5)*90,innerHeight+10,x,y,lead,t,col,getT)}});
  }
  events.push({t,run:()=>{
   fit();
   const power=isFinale?(big?1.2:0.8):(big?1.0:0.55);
   eng.addBurst(x,y,col,power,!big,style);
   if(isFinale&&big){
    const x2=innerWidth*(0.14+Math.random()*0.72),y2=innerHeight*(0.10+Math.random()*0.38);
    eng.addBurst(x2,y2,PALETTE[(idx+3)%PALETTE.length],0.95,false,STYLES[(idx+2)%STYLES.length]);
   }
  }});
 });
 events.sort((a,b)=>a.t-b.t);
 eng.addShow({idx:0,events,endT:36.6,getT});
}
window.firecrackerShow=firecrackerShow;

/* Mystery gifts (no fireworks — chime + burst confetti only) */
const gifts=[['#ff6b9d','🎀','Just for you 🤗','A little gift for a special friend. Keep smiling always!'],
['#845ef7','🌟','A star wish','May every dream you whisper to the stars find its way to you.'],
['#20a4b8','👑','A little crown','You are special, you are loved, and today you are the queen!']];
const ov=document.createElement('div');ov.className='unbox';ov.hidden=true;ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');document.body.appendChild(ov);
let t;
const close=()=>{clearTimeout(t);ov.hidden=true};
document.querySelectorAll('.gift').forEach(b=>b.onclick=()=>{
 const [col,icon,title,msg]=gifts[b.dataset.gift];
 ov.style.setProperty('--c',col);
 ov.innerHTML=`<div class="rays"></div><div class="ani"><div class="hero-item">${icon}</div><div class="lid">🎀</div><div class="box"><span>◕ ‿ ◕</span></div></div><div class="card"><h3>${title}</h3><p>${msg}</p><button type="button" class="button">Close</button></div>`;
 ov.hidden=false;ov.querySelector('button').onclick=close;
 if(!muted())[523,659,784].forEach((f,i)=>tone(f,i*.12));
 t=setTimeout(()=>{ov.classList.add('open');window.burst(30);ov.querySelector('button').focus()},calm?100:1100);
 ov.classList.remove('open')});
function tone(f,at){const c=audio(),o=c.createOscillator(),g=c.createGain(),s=c.currentTime+at;o.frequency.value=f;g.gain.setValueAtTime(.1,s);g.gain.exponentialRampToValueAtTime(.001,s+.3);o.connect(g).connect(c.destination);o.start(s);o.stop(s+.3)}

/* Balloons and fireworks (first audio clip: 6.02s) */
const night=$('.night'),cv=$('#fx'),row=$('#blns'),out=$('#blnMsg'),again=$('#blnAgain');
const cols=['#ff5d8f','#ffd43b','#51cf66','#4dabf7','#b197fc','#ff922b'];
const wishes=['May your dreams bloom beautifully! 🌷','May laughter find you every day! 😂','May you always feel loved! 💗','May new adventures find you! ✨','May you stay healthy and strong! 🌿','May this be your happiest year! 🎂'];
const nightEng=createEngine(cv,true);
function size(){cv.width=night.clientWidth;cv.height=night.clientHeight}
function launchBalloonFirework(x,y,c,multi=false){
 size();
 if(!multi)nightEng.addBurst(x,y,c,0.35,false,'peony');
 const aud=playFirecrackerAudio(FW1_SRC);
 const getT=makeClock(aud);
 const targets=multi
  ?cols.map((col,i)=>({tx:cv.width*(0.15+i*0.14),ty:55+Math.random()*Math.max(70,cv.height*0.32),c:col,launchAt:i*0.12}))
  :[{tx:Math.max(50,Math.min(cv.width-50,x+(Math.random()-0.5)*140)),ty:50+Math.random()*Math.max(80,cv.height*0.35),c,launchAt:0}];
 const events=[];
 targets.forEach(tg=>{
  events.push({t:tg.launchAt,run:()=>nightEng.addRocket(multi?tg.tx:x,multi?cv.height:y,tg.tx,tg.ty,tg.launchAt,1.72,tg.c,getT)});
 });
 events.push({t:1.74,run:()=>targets.forEach((tg,i)=>nightEng.addBurst(tg.tx,tg.ty,tg.c,multi?0.95:1.05,false,STYLES[i%STYLES.length]))});
 FW1_CRACKLES.forEach((ct,idx)=>{
  const tg=targets[idx%targets.length];
  events.push({t:ct,run:()=>nightEng.addBurst(tg.tx+(Math.random()-0.5)*120,tg.ty+(Math.random()-0.5)*90,cols[(idx+2)%cols.length],0.5,true,'peony')});
 });
 events.sort((a,b)=>a.t-b.t);
 nightEng.addShow({idx:0,events,endT:5.8,getT});
}
function fill(){again.hidden=true;out.textContent='Six wishes are hiding inside 💗';row.innerHTML='';
 cols.forEach((c,i)=>{const b=document.createElement('button');b.type='button';b.className='bln';b.style.setProperty('--c',c);b.style.animationDelay=-i*.5+'s';b.setAttribute('aria-label','Pop balloon '+(i+1));
  b.onclick=()=>{size();const r=b.getBoundingClientRect(),n=night.getBoundingClientRect(),x=r.left-n.left+r.width/2,y=r.top-n.top+40;
   b.disabled=true;launchBalloonFirework(x,y,c,false);
   out.textContent=wishes[i];out.classList.remove('show');void out.offsetWidth;out.classList.add('show');
   if(!row.querySelector('.bln:not(:disabled)')){again.hidden=false;setTimeout(()=>{out.textContent='Happy Birthday Jabrin Shifa! All six wishes are yours 💖'},1800)}};
  row.appendChild(b)})}
again.onclick=fill;fill();
addEventListener('hashchange',()=>{close();stopAllFirecrackers();fill()});
addEventListener('keydown',e=>{if(e.key==='Escape')close()});
})();