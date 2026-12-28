/* Cake page: teddy cuts the cake and serves a magic slice */
(()=>{
const box=document.querySelector('.finale .cake'),candles=box?.querySelector('.candles');if(!candles)return;
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const heart='M0 6C-12-4-6-14 0-6C6-14 12-4 0 6z';
const face=`<g fill="#c98d5b"><circle cx="-42" cy="-38" r="20"/><circle cx="42" cy="-38" r="20"/><circle r="52"/></g><g fill="#f6d7b0"><circle cx="-42" cy="-38" r="9"/><circle cx="42" cy="-38" r="9"/><ellipse cy="18" rx="24" ry="19"/></g>
<g class="ck-eyes" fill="#3b2730"><circle cx="-19" cy="-5" r="7"/><circle cx="19" cy="-5" r="7"/></g><g fill="#fff"><circle cx="-17" cy="-8" r="2.5"/><circle cx="21" cy="-8" r="2.5"/></g><g fill="#ff8fab" opacity=".7"><circle cx="-34" cy="12" r="9"/><circle cx="34" cy="12" r="9"/></g><path d="M-7 10h14l-7 8z" fill="#3b2730"/><path d="M-11 24q5 9 11-1q6 10 11 1" fill="none" stroke="#3b2730" stroke-width="3" stroke-linecap="round"/>`;
const tier=(x,y,w,h,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${c}"/><path d="M${x} ${y+8}q0-12 12-12h${w-24}q12 0 12 12v8${`q-${w/16} 24-${w/8} 0`.repeat(8)}z" fill="#fff"/>`;
const sponge=`<rect x="285" y="252" width="65" height="108" fill="#ffd98e"/><path d="M285 284h65M285 322h65" stroke="#ff6b9d" stroke-width="10"/>`;
box.innerHTML=`<div class="ck-stage"><svg viewBox="-95 70 590 320" role="img" aria-label="Birthday cake for Jabrin Shifa with a teddy chef">
<ellipse cx="200" cy="366" rx="180" ry="18" fill="#d0bfff"/>${tier(110,182,180,70,'#b197fc')}${tier(50,250,300,110,'#ff8fab')}
<g class="ck-hole">${sponge}</g><g class="ck-piece"><g clip-path="url(#ckc)">${tier(50,250,300,110,'#ff8fab')}</g></g>
<clipPath id="ckc"><rect x="285" y="230" width="66" height="131"/></clipPath>
<rect x="118" y="290" width="164" height="52" rx="26" fill="#fff8e1" stroke="#ffd43b" stroke-width="4"/><text class="ck-name" x="200" y="326" text-anchor="middle" textLength="140" lengthAdjust="spacingAndGlyphs">Jabrin Shifa</text>
<path class="ck-cut" pathLength="1" d="M285 244V360"/>
<g class="ck-teddy"><g transform="translate(430 232)"><g fill="#c98d5b"><ellipse cx="-24" cy="128" rx="24" ry="16"/><ellipse cx="28" cy="128" rx="24" ry="16"/><ellipse cy="82" rx="46" ry="52"/><ellipse cx="42" cy="72" rx="13" ry="30" transform="rotate(-30 42 72)"/></g><ellipse cy="90" rx="28" ry="34" fill="#f6d7b0"/>${face}
<path d="M0 52l-22-11v22zm0 0l22-11v22z" fill="#ff4f8b"/><g fill="#fff" stroke="#e8d5e0" stroke-width="2"><circle cx="-18" cy="-66" r="17"/><circle cx="18" cy="-66" r="17"/><circle cy="-76" r="20"/><rect x="-27" y="-66" width="54" height="22" rx="5"/></g></g></g>
<g class="ck-knife"><path d="M400 312Q365 300 350 250" fill="none" stroke="#c98d5b" stroke-width="24" stroke-linecap="round"/><path d="M346 240L282 222q-4 17 14 21l48 9z" fill="#e9eef5" stroke="#8a93a6" stroke-width="2"/><rect x="338" y="236" width="34" height="14" rx="6" fill="#ff4f8b" transform="rotate(14 355 243)"/><circle cx="352" cy="249" r="15" fill="#c98d5b"/></g></svg></div>`;
const stage=box.firstChild;stage.appendChild(candles);
const btn=document.createElement('button');btn.type='button';btn.className='button ck-go';btn.textContent='🕯️ Blow the candles';box.after(btn);

const muted=()=>document.querySelector('.mute')?.textContent==='🔇';
let ac;const chime=(notes,gap=.1)=>{if(muted())return;ac||=new (window.AudioContext||window.webkitAudioContext)();ac.resume();
 notes.forEach((f,i)=>{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+i*gap;o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(.12,t);g.gain.exponentialRampToValueAtTime(.001,t+.35);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+.35)})};

/* The slice that comes out to the screen */
const serve=document.createElement('div');serve.className='ck-serve';serve.hidden=true;serve.setAttribute('role','dialog');serve.setAttribute('aria-label','Your slice of cake');
serve.innerHTML=`<div class="ck-rays"></div>${Array.from({length:28},(_,i)=>`<i style="left:${i*37%97}%;top:${i*61%94}%;animation-delay:-${(i*.29%2).toFixed(2)}s">${['✨','💖','⭐','🌸'][i%4]}</i>`).join('')}
<h3>A magic piece for you,<br>Jabrin Shifa!</h3><svg viewBox="0 0 320 300" aria-hidden="true"><g transform="translate(160 68)">${face}</g><ellipse cx="160" cy="254" rx="142" ry="28" fill="#fff" stroke="#ffd43b" stroke-width="5"/>
<mask id="ckm"><rect width="320" height="300" fill="#fff"/><g class="ck-bites"></g></mask><g mask="url(#ckm)"><path d="M70 150L190 122L250 150V240L70 250z" fill="#ffd98e"/><path d="M70 185L250 178M70 218L250 210" stroke="#ff6b9d" stroke-width="11"/><path d="M70 150L190 122L250 150L150 168q-10 26-24 3q-12 22-27 1q-14 26-29-6z" fill="#ff8fab"/><path transform="translate(170 138) scale(1.6)" d="${heart}" fill="#e8194f"/></g>
<g fill="#c98d5b"><circle cx="38" cy="250" r="25"/><circle cx="282" cy="250" r="25"/></g></svg>
<p aria-live="polite"></p><div><button type="button" class="button ck-bite">Take a bite 😋</button> <button type="button" class="button ck-close">Close</button></div>`;
document.body.appendChild(serve);
const q=s=>serve.querySelector(s);let bites=0,timers=[],busy=false;
const later=(f,ms)=>timers.push(setTimeout(f,calm?ms/8:ms));
function reset(){timers.forEach(clearTimeout);timers=[];busy=false;btn.disabled=false;serve.hidden=true;stage.className='ck-stage'}
function give(){serve.hidden=false;bites=0;q('.ck-bites').innerHTML='';q('p').textContent='Make a wish before the first bite ✨';q('.ck-bite').hidden=false;q('.ck-close').hidden=true;q('.ck-bite').focus();chime([523,659,784,1047,1319,1568]);window.burst?.(90)}
function play(){if(busy)return;reset();busy=true;btn.disabled=true;void stage.offsetWidth;
 stage.classList.add('walk');
 later(()=>{stage.classList.add('chop');chime([320,300,340],.45)},1600);
 later(()=>{stage.classList.add('lift');chime([784,988,1175]);window.burst?.(30)},3300);
 later(()=>{give();busy=false;btn.disabled=false},4700)}
btn.onclick=()=>{if(busy)return;reset();busy=true;btn.disabled=true;
 const all=[...candles.querySelectorAll('.candle')];all.forEach(c=>c.classList.remove('out'));
 all.forEach((c,i)=>later(()=>c.click(),500+i*180))};
q('.ck-close').onclick=reset;
q('.ck-bite').onclick=()=>{const [x,y,size]=[[250,165,48],[240,232,50],[182,140,50],[165,222,54],[100,195,200]][bites++];
 q('.ck-bites').innerHTML+=`<circle cx="${x}" cy="${y}" r="${size}" fill="#000"/>`;chime([200,260],.08);
 q('p').textContent=['Yummy! 😋','So sweet, just like you 💗','Cake queen mode on 👑','One last bite…','All gone! May your wish come true 🌟'][bites-1];
 if(bites>4){q('.ck-bite').hidden=true;q('.ck-close').hidden=false;q('.ck-close').focus();window.burst?.(60)}};
addEventListener('keydown',e=>{if(e.key==='Escape'&&!serve.hidden)reset()});
addEventListener('hashchange',reset);
/* Starts by itself once every candle is blown out */
new MutationObserver(()=>{if(!candles.querySelector('.candle:not(.out)')&&!stage.matches('.walk,.lift')){busy=true;btn.disabled=true;later(()=>{busy=false;play()},1000)}}).observe(candles,{subtree:true,attributeFilter:['class']});
})();
