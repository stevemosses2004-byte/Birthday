(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const add=(tag,cls,html,to=document.body)=>{const e=document.createElement(tag);e.className=cls;e.innerHTML=html;to.appendChild(e);return e};

/* Sounds: all made in the browser, no files needed */
let ac,muted=false,tune=[],songEnd;
const ctx=()=>{ac||=new (window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume();return ac};
function note(f,at=0,len=.2,type='sine',vol=.08,end){if(muted)return;const c=ctx(),o=c.createOscillator(),g=c.createGain(),t=c.currentTime+at;
 o.type=type;o.frequency.setValueAtTime(f,t);if(end)o.frequency.exponentialRampToValueAtTime(end,t+len);
 g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+len);o.connect(g).connect(c.destination);o.start(t);o.stop(t+len);return o}
const sfx={click:()=>note(740,0,.1,'sine',.04),pop:()=>note(600,0,.12,'square',.1,80),
 sparkle:()=>[1047,1319,1568,2093].forEach((f,i)=>note(f,i*.07,.3,'triangle')),
 win:()=>[523,659,784,1047].forEach((f,i)=>note(f,i*.11,.35,'triangle',.12)),
 oops:()=>note(300,0,.3,'sawtooth',.04,180),
 boom:()=>{note(140,0,.5,'triangle',.2,40);sfx.sparkle()}};
const player=$('#birthdayMusic'),playBtn=$('#musicButton'),status=$('#musicStatus');
const ui=on=>{playBtn.textContent=on?'⏸ Pause music':'▶ Play birthday music';status.textContent=on?'Now playing your birthday song ♡':'Tap the button to play'};
function stopSong(){clearTimeout(songEnd);ui(false);tune.forEach(o=>{try{o.stop()}catch(e){}});tune=[]}
function song(loop){if(player.currentTime>0&&!player.paused)return;stopSong();if(muted)return;ui(true);let t=0;
 'G4.75 G4.25 A4 G4 C5 B4:2 G4.75 G4.25 A4 G4 D5 C5:2 G4.75 G4.25 G5 E5 C5 B4 A4:2 F5.75 F5.25 E5 C5 D5 C5:2'.split(' ').forEach(n=>{
  const [,p,d,l]=n.match(/^([A-G]\d)(\.\d+)?(?::(\d))?$/),len=+(l||d||1)*.5;
  const hz={G4:392,A4:440,B4:494,C5:523,D5:587,E5:659,F5:698,G5:784}[p];
  tune.push(note(hz,t,len*1.4,'triangle',.12),note(hz*2,t,len,'sine',.025));t+=len});
 songEnd=setTimeout(()=>loop===true?song(true):ui(false),(t+1)*1000)}

document.addEventListener('click',e=>{const b=e.target.closest('button,a');if(!b)return;
 if(b.matches('.gift,#openLetter'))sfx.sparkle();
 else if(b.matches('#wishButton'))sfx.boom();else if(!b.matches('.x,.bln'))sfx.click()},true);

const mute=add('button','x mute','🔊');mute.setAttribute('aria-label','Mute sounds');
mute.onclick=()=>{muted=!muted;if(muted){stopSong();player.pause()}mute.textContent=muted?'🔇':'🔊'};
/* One button: plays assets/birthday-song.mp3 if present, otherwise the built-in tune */
const unmute=()=>{muted=false;mute.textContent='🔊'};
function playMusic(){unmute();ctx();player.pause();song(true);player.play().then(()=>{stopSong();ui(true)}).catch(()=>{})}
window.playBirthdaySong=playMusic;
playBtn.onclick=()=>{if(playBtn.textContent.startsWith('⏸')){player.pause();stopSong()}else playMusic()};
ui(false);

/* Opening gift screen (the tap also unlocks sound) */
const gate=add('div','gate','<button class="x">🎁</button><h2>A surprise for Jabrin Shifa</h2><p>Tap the gift to open it</p>');
document.body.style.overflow='hidden';
$('button',gate).onclick=()=>{gate.classList.add('open');document.body.style.overflow='';window.scrollTo({top:0,left:0,behavior:'instant'});document.documentElement.scrollTop=0;document.body.scrollTop=0;song();window.burst(70);setTimeout(()=>{gate.remove();window.scrollTo({top:0,left:0,behavior:'instant'})},900)};

/* Cake with candles to blow out */
const cake=$('.cake');cake.innerHTML='<div class="candles">'+'<button class="x candle" aria-label="Blow out candle"></button>'.repeat(5)+'</div>🎂';
const say=add('p','say','Make a wish, then blow out the candles 🕯️');cake.after(say);
function blow(c){if(c.classList.contains('out'))return;c.classList.add('out');note(900,0,.25,'sine',.06,200);
 if(!$('.candle:not(.out)')){say.textContent='Yay! Your wish is on its way 💗';window.burst(90);song()}}
$$('.candle').forEach(c=>c.onclick=()=>blow(c));
addEventListener('hashchange',()=>{$$('.candle').forEach(c=>c.classList.remove('out'));say.textContent='Make a wish, then blow out the candles 🕯️'});

/* Catch the hearts game */
const sec=add('section','section catch','<div class="game-card"><h2>Catch the hearts 💖</h2><p class="score">You have 20 seconds. How many can you catch?</p><div class="arena"></div><button class="x button">Start game</button></div>');
$('#surprise').after(sec);
const arena=$('.arena',sec),score=$('.score',sec),start=$('button',sec);
start.onclick=()=>{let n=0,left=20;start.hidden=true;score.textContent='Score 0, 20s left';
 const drop=setInterval(()=>{const h=add('button','x heart',['💖','🎀','🧁','🌸'][Math.random()*4|0],arena);h.style.left=Math.random()*85+'%';
  h.onpointerdown=()=>{n++;sfx.pop();h.remove();score.textContent=`Score ${n}, ${left}s left`};h.onanimationend=()=>h.remove()},550);
 const clock=setInterval(()=>{if(--left>0){score.textContent=`Score ${n}, ${left}s left`;return}
  clearInterval(drop);clearInterval(clock);arena.innerHTML='';score.textContent=`You caught ${n}! ${n>15?'Birthday champion 👑':'So sweet, try again?'}`;start.hidden=false;start.textContent='Play again';sfx.win();window.burst(30)},1000)};

/* Motion: progress bar, scroll reveal, card tilt, heart trail, typed letter */
const bar=add('div','bar','');let tick=0;addEventListener('scroll',()=>{tick||=requestAnimationFrame(()=>{tick=0;bar.style.transform=`scaleX(${scrollY/Math.max(1,document.body.scrollHeight-innerHeight)})`})},{passive:true});
if(calm)return;
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.1});
$$('.memory,.heading,.game-card,.music-card').forEach(e=>{e.classList.add('rise');io.observe(e)});
if(matchMedia('(pointer:fine)').matches){
$$('.memory,.portrait').forEach(c=>{c.onpointermove=e=>{const r=c.getBoundingClientRect();c.style.transform=`perspective(700px) rotateY(${((e.clientX-r.left)/r.width-.5)*14}deg) rotateX(${(.5-(e.clientY-r.top)/r.height)*14}deg) scale(1.03)`};c.onpointerleave=()=>c.style.transform=''});
let prev=0;addEventListener('pointermove',e=>{if(e.timeStamp-prev<70)return;prev=e.timeStamp;const h=add('span','trail','♡');h.style.left=e.clientX+'px';h.style.top=e.clientY+'px';setTimeout(()=>h.remove(),800)});
}
let typed=false;$('#openLetter').addEventListener('click',()=>{if(typed)return;typed=true;let wait=0;$$('#secretLetter p').forEach(p=>{const t=[...p.textContent];p.style.minHeight=p.offsetHeight+'px';p.textContent='';
 t.forEach((ch,i)=>setTimeout(()=>p.textContent+=ch,wait+i*22));wait+=t.length*22})});
setInterval(()=>{if(document.hidden||document.getElementsByClassName('drift').length>(window.LITE?2:5))return;const b=add('span','drift',['🎈','🦋','🌸','✨'][Math.random()*4|0]);b.style.left=Math.random()*95+'vw';setTimeout(()=>b.remove(),9000)},1800);
})();
