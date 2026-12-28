(()=>{
const h='<path d="M12 20S3.500 15 3.500 9A4.500 4.500 0 0 1 12 7a4.500 4.500 0 0 1 8.500 2c0 6-8.500 11-8.500 11z"/>',
spk='<path d="M12 3l2 7 7 2-7 2-2 7-2-7-7-2 7-2z"/>',
spr='<path d="M4 10h4l5-4v12l-5-4H4z"/>',
I={'🏠':'<path d="M3 11l9-8 9 8M5 10v10h14V10M10 20v-6h4v6"/>',
'🎂':'<path d="M4 21V12h16v9zM4 16q2 2 4 0t4 0 4 0 4 0M12 12V8M12 3q3 3 0 4-3-1 0-4"/>',
'🎵':'<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>',
'🎁':'<path d="M4 11v10h16V11M3 7h18v4H3zM12 7v14M12 7C6 7 6 2 9 3s3 4 3 4 0-3 3-4 3 4-3 4"/>',
'💎':'<path d="M7 4h10l4 6-9 11-9-11zM3 10h18M9 10l3 11 3-11"/>',
'💌':'<path d="M3 6h18v13H3zM3 7l9 7 9-7"/>',
'🎈':'<ellipse cx="12" cy="9" rx="6" ry="7"/><path d="M12 16l-1 2h2zM12 18q-3 2 0 4"/>',
'📸':'<path d="M3 8h4l2-3h6l2 3h4v12H3z"/><circle cx="12" cy="13" r="4"/>',
'💖':h,'♡':h,'💝':h,'💗':h,'✨':spk,'💫':spk,'✧':spk,
'⬅':'<path d="M20 12H4M10 6l-6 6 6 6"/>','➡':'<path d="M4 12h16M14 6l6 6-6 6"/>',
'▶':'<path d="M7 4l13 8-13 8z"/>','⏸':'<path d="M8 5v14M16 5v14"/>',
'🔊':spr+'<path d="M16 9q3 3 0 6M19 6q6 6 0 12"/>','🔇':spr+'<path d="M16 9l6 6M22 9l-6 6"/>',
'➕':'<path d="M12 5v14M5 12h14"/>','🔄':'<path d="M20 11a8 8 0 0 0-14-4L4 9M4 4v5h5M4 13a8 8 0 0 0 14 4l2-2M20 20v-5h-5"/>',
'🗑':'<path d="M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14M10 11v6M14 11v6"/>',
'🕯':'<path d="M9 21V11h6v10zM12 11V8M12 2q4 4 0 6-4-2 0-6"/>'};
I['👑']='<path d="M4 18L3 7l5 4 4-7 4 7 5-4-1 11zM4 21h16"/>';
const re=new RegExp('('+Object.keys(I).join('|')+')\\uFE0F?','u'),
sel='.tile,.pager a,.button,.mute,.mem-btns button,.envelope,.music-disc,.nav .logo,.crown-btn';
// the emoji stays in the DOM (hidden) because app.min.js reads button text
function paint(el){
  const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),nodes=[];
  while(w.nextNode())if(!w.currentNode.parentElement.closest('.ic,.tile')&&re.test(w.currentNode.data))nodes.push(w.currentNode);
  for(let t of nodes){let m;while(t&&(m=t.data.match(re))){
    const a=t.splitText(m.index),rest=a.splitText(m[0].length),i=document.createElement('i');
    i.className='ic';i.innerHTML='<b hidden>'+m[1]+'</b><svg viewBox="0 0 24 24" aria-hidden="true">'+I[m[1]]+'</svg>';
    i.querySelectorAll('svg>*').forEach(p=>p.setAttribute('pathLength',1));
    a.replaceWith(i);t=rest;}}
}
let queued=0;
const run=()=>{queued=0;document.querySelectorAll(sel).forEach(paint)};
new MutationObserver(()=>{queued||=requestAnimationFrame(run)}).observe(document.body,{childList:true,subtree:true,characterData:true});
run();
document.querySelectorAll('.tile').forEach((t,i)=>t.style.setProperty('--i',i));
document.querySelectorAll('img:not(.hero-photo)').forEach(i=>i.loading='lazy');
})();
// cute stickers for the home menu only
(()=>{
const face=(x,y)=>`<g stroke="none" fill="#3b2730"><circle cx="${x-6}" cy="${y}" r="2.2"/><circle cx="${x+6}" cy="${y}" r="2.2"/></g><g stroke="none" fill="#ff7aa2" opacity=".75"><circle cx="${x-10}" cy="${y+4}" r="2.6"/><circle cx="${x+10}" cy="${y+4}" r="2.6"/></g><path fill="none" d="M${x-3} ${y+3}q3 4 6 0"/>`,
P=(d,f)=>`<path fill="${f}" d="${d}"/>`,
heart=P('M24 43S4 31 4 17C4 6 18 4 24 13C30 4 44 6 44 17C44 31 24 43 24 43z','#ff8fb1'),
bow=P('M24 9L13 3v12zM24 9l11-6v12z','#ff4f8b')+'<circle cx="24" cy="9" r="3.5" fill="#ffd43b"/>',
C={cake:P('M7 22h34v21H7z','#ffd98e')+P('M7 22q0-6 6-6h22q6 0 6 6v3q-4.25 7-8.5 0q-4.25 7-8.5 0q-4.25 7-8.5 0q-4.25 7-8.5 0z','#ff9ec1')+P('M22 8h4v8h-4z','#8ecbff')+P('M24 1q5 5 0 7q-5-2 0-7z','#ffb020')+face(24,33),
music:P('M17 34V9l24-5v27h-4V13l-16 3v18z','#9775fa')+'<ellipse cx="13" cy="35" rx="10" ry="8" fill="#b197fc"/><ellipse cx="35" cy="32" rx="8" ry="7" fill="#b197fc"/>'+face(13,34),
surprise:P('M8 20h32v24H8z','#ffd43b')+P('M5 13h38v9H5z','#ffe680')+bow+face(24,31),
reasons:P('M13 7h22l10 13-21 24L3 20z','#8ee3f5')+'<path fill="none" d="M3 20h42"/>'+face(24,27),
letter:P('M5 11h38v29H5z','#fff')+'<path fill="none" d="M5 11l19 14 19-14"/>'+P('M24 14s-7-4-7-8q4-4 7 1q3-5 7-1c0 4-7 8-7 8z','#ff4f8b')+face(24,31),
balloons:'<ellipse cx="24" cy="20" rx="16" ry="18" fill="#ff8787"/>'+P('M24 38l-3 4h6z','#ff8787')+'<path fill="none" d="M24 42q-5 2 0 5"/>'+face(24,20),
memories:P('M5 13h9l4-6h12l4 6h9v29H5z','#c5b3ff')+'<circle cx="24" cy="27" r="13" fill="#fff"/>'+face(24,25),
hearts:heart+face(24,21),
final:heart+face(24,23)+bow};
document.querySelectorAll('.tile').forEach(t=>{
  const s=t.querySelector('.ic svg'),art=C[t.hash.slice(1)];
  if(!s||!art)return;
  s.setAttribute('viewBox','0 0 48 48');s.innerHTML=art;s.parentElement.classList.add('cute');
});
})();

;(()=>{const c=document.querySelector('.finale .cake'),b=document.querySelector('.finale .ck-go');
if(!c||!b)return;const f=document.createElement('div');f.className='cake-frame';c.before(f);f.append(c,b)})();

/* Day / night slider, top right: right = day, left = night */
;(()=>{const nav=document.querySelector('.nav');if(!nav)return;
const box=document.createElement('label');box.className='dn';
box.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/></svg><input type="range" min="0" max="1" step="1" aria-label="Night or day mode"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9 7 7M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1"/></svg>';
nav.append(box);const r=box.querySelector('input');
const set=v=>{r.value=v;document.documentElement.dataset.theme=v==1?'day':'night';r.setAttribute('aria-valuetext',v==1?'Day mode':'Night mode')};
let v=1;try{if(localStorage.getItem('theme')==='0')v=0}catch(e){}
set(v);r.oninput=()=>{set(r.value);try{localStorage.setItem('theme',r.value)}catch(e){}}})();

/* Birthday Queen: her name written across the screen */
;(()=>{const btn=document.querySelector('.crown-btn');if(!btn)return;
const q=document.createElement('div');q.className='queen';q.hidden=true;q.setAttribute('role','dialog');q.setAttribute('aria-modal','true');q.setAttribute('aria-label','Birthday Queen Jabrin Shifa');document.body.append(q);
const word=(t,y,w,from)=>'<text x="200" y="'+y+'" textLength="'+w+'" lengthAdjust="spacingAndGlyphs">'+[...t].map((c,i)=>'<tspan style="--d:'+((from+i)*.18+.5).toFixed(2)+'s">'+c+'</tspan>').join('')+'</text>';
const close=()=>{q.hidden=true;q.innerHTML=''};
btn.addEventListener('click',()=>{
 q.innerHTML='<div class="q-rays"></div>'+Array.from({length:30},(_,i)=>'<i style="left:'+(i*37%97)+'%;top:'+(i*61%95)+'%;animation-delay:-'+(i*.23%2).toFixed(2)+'s">'+'✦★♡✧'[i%4]+'</i>').join('')+
 '<div class="q-crown">👑</div><svg viewBox="0 0 400 250" role="img" aria-label="Jabrin Shifa"><defs><linearGradient id="qgold" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="400" y2="250"><stop stop-color="#fff3b0"/><stop offset=".35" stop-color="#ffc531"/><stop offset=".6" stop-color="#fff8d6"/><stop offset="1" stop-color="#ff9ec1"/></linearGradient></defs>'+word('Jabrin',100,300,0)+word('Shifa',215,270,6)+'</svg><p>Our Birthday Queen</p><button type="button" class="button">Close</button>';
 q.hidden=false;const b=q.querySelector('button');b.onclick=close;b.focus()});
addEventListener('keydown',e=>{if(e.key==='Escape')close()});addEventListener('hashchange',close)})();


/* One-time hint beside the Birthday Queen button */
;(()=>{const btn=document.querySelector('.crown-btn');if(!btn)return;
try{if(localStorage.getItem('queenHint2'))return}catch(e){}
const t=setInterval(()=>{const g=document.querySelector('.gate'),r=btn.getBoundingClientRect();
 if((g&&!g.classList.contains('open'))||!r.height||r.top<0||r.bottom>innerHeight)return;
 clearInterval(t);try{localStorage.setItem('queenHint2','1')}catch(e){}
 const m=document.createElement('div');m.className='q-hint';m.setAttribute('role','status');m.textContent='Jabrin, click me for a surprise 👑';document.body.append(m);
 const place=()=>{const b=btn.getBoundingClientRect();m.style.left=Math.max(110,Math.min(innerWidth-110,b.left+b.width/2))+'px';m.style.top=(b.bottom+scrollY+12)+'px'};place();
 const done=()=>{m.remove();removeEventListener('resize',place)};addEventListener('resize',place);
 btn.addEventListener('click',done,{once:true});addEventListener('hashchange',done,{once:true});setTimeout(done,8000)},600);
btn.addEventListener('click',()=>{clearInterval(t);try{localStorage.setItem('queenHint2','1')}catch(e){}},{once:true})})();

/* Top-left menu */
;(()=>{const nav=document.querySelector('.nav');if(!nav)return;
const el=(tag,cls,html)=>{const e=document.createElement(tag);e.className=cls;e.innerHTML=html||'';return e};
const ham=el('button','ham','<span></span><span></span><span></span>');ham.type='button';ham.setAttribute('aria-label','Menu');ham.setAttribute('aria-expanded','false');nav.prepend(ham);
const m=el('div','menu','<div class="menu-panel"><button type="button" class="menu-x" aria-label="Close menu">✕</button><h3>Jabrin’s Corner</h3><button type="button" data-a="queen">👑 Birthday Queen surprise</button><button type="button" data-a="nice">💖 Why you are special</button><button type="button" data-a="luck">🔮 Your birthday fortune</button><button type="button" data-a="party">🎉 Confetti shower</button><p class="menu-out" role="status"></p></div>');m.hidden=true;document.body.append(m);
const out=m.querySelector('.menu-out');
const lists={nice:['Your smile makes any day brighter.','You make ordinary moments fun.','You are a really good friend.','Your kindness is your superpower.','The world is nicer with you in it.'],luck:['A sweet surprise is on its way 🍫','This year brings you lots of laughter 😄','One of your wishes is getting closer 🌟','Cake luck: extra big slice today 🎂','New adventures are waiting for you ✈️']},last={};
const open=v=>{m.hidden=!v;ham.setAttribute('aria-expanded',v);out.textContent=''};
ham.onclick=()=>{open(true);m.querySelector('.menu-x').focus()};
m.onclick=e=>{if(e.target===m||e.target.closest('.menu-x'))return open(false);
 const a=e.target.closest('[data-a]')?.dataset.a;if(!a)return;
 if(lists[a]){const l=lists[a];last[a]=((last[a]??-1)+1)%l.length;out.textContent=l[last[a]];return}
 open(false);
 if(a==='queen')document.querySelector('.crown-btn')?.click();
 if(a==='party')window.burst?.(60)};
addEventListener('keydown',e=>{if(e.key==='Escape')open(false)})})();

/* Swipe: from the left shows the menu, from the right shows the page buttons */
;(()=>{const left=document.querySelector('.menu'),ham=document.querySelector('.ham'),links=[...document.querySelectorAll('.nav-links a')];if(!left||!ham)return;
const right=document.createElement('div');right.className='menu right';right.hidden=true;
right.innerHTML='<div class="menu-panel"><button type="button" class="menu-x" aria-label="Close">✕</button><h3>Go to</h3></div>';
links.forEach(a=>{const c=a.cloneNode(true);c.removeAttribute('id');right.firstChild.append(c)});document.body.append(right);
right.onclick=e=>{if(e.target===right||e.target.closest('.menu-x,a'))right.hidden=true};
let x,y,skip=true;
addEventListener('touchstart',e=>{const t=e.touches[0];x=t.clientX;y=t.clientY;skip=e.touches.length>1||!!e.target.closest('input,textarea,video,.queen,.unbox:not([hidden]),.gate:not(.open),.lightbox:not([hidden])')},{passive:true});
addEventListener('touchend',e=>{if(skip)return;const t=e.changedTouches[0],dx=t.clientX-x,dy=t.clientY-y;if(Math.abs(dx)<60||Math.abs(dx)<Math.abs(dy)*1.8)return;
 if(dx>0){if(!right.hidden)right.hidden=true;else if(left.hidden)ham.click()}
 else{if(!left.hidden)left.querySelector('.menu-x').click();else right.hidden=false}},{passive:true});
addEventListener('keydown',e=>{if(e.key==='Escape')right.hidden=true})})();
