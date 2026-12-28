(()=>{
const kid=`<svg viewBox="0 0 120 160" aria-hidden="true"><circle cx="60" cy="20" r="18" fill="#3d2b56"/><text x="68" y="18" font-size="22">🌸</text><path d="M28 98h64l16 56H12z" fill="#ff6b9d"/><path class="arm" d="M84 104l30-30 8 10-28 36z" fill="#ff6b9d"/><path d="M44 98l16 24 16-24" stroke="#fff" stroke-width="7" fill="none"/><path d="M31 126h58v13H31z" fill="#845ef7"/><circle cx="60" cy="62" r="40" fill="#ffe0c7"/><path d="M20 62Q18 20 60 22t40 40Q82 58 70 40Q52 60 20 62z" fill="#3d2b56"/><g class="eyes" fill="#3d2b56"><ellipse cx="45" cy="69" rx="5" ry="7"/><ellipse cx="76" cy="69" rx="5" ry="7"/></g><circle cx="33" cy="80" r="7" fill="#ff9bb3"/><circle cx="87" cy="80" r="7" fill="#ff9bb3"/><path d="M50 83q10 14 20 0z" fill="#c2255c"/></svg>`;
const s=document.createElement('section');s.className='section';s.id='final';
s.innerHTML=`<div class="game-card"><div class="mochi">${kid}</div><p class="bubble" aria-live="polite">Konnichiwa! Hi, birthday girl! 👋 I am Mochi.</p>
<button class="envelope" type="button" hidden><span>💌</span><b>Tap to open Hariharan’s letter</b></button>
<article class="note" hidden><h2>Happy birthday, Jabrin Shifa 💗</h2>
<p><b>Your beauty 🌸</b><br>You have a lovely smile. When you laugh, the whole place feels bright. Your kind heart makes you even more beautiful.</p>
<p><b>Your happiness 🌈</b><br>I wish you big laughs, good food, sweet sleep and many happy days. May your dreams come true, one by one.</p>
<p><b>A little life lesson 🌱</b><br>Some days are easy and some days are hard. Go slowly, but do not stop. Be kind to others, and be kind to yourself too.</p>
<p>Stay happy. Stay you.<br><strong>With best wishes,<br>Hariharan</strong></p></article></div>`;
document.querySelector('.finale').after(s);
const bubble=s.querySelector('.bubble'),env=s.querySelector('.envelope'),note=s.querySelector('.note');let timer;
addEventListener('hashchange',()=>{clearTimeout(timer);if(location.hash!=='#final')return;
 note.hidden=true;env.hidden=true;bubble.textContent='Konnichiwa! Hi, birthday girl! 👋 I am Mochi.';
 timer=setTimeout(()=>{bubble.textContent='Hariharan gave me a birthday letter, made just for you. Tap it! 💌';env.hidden=false},2500)});
env.onclick=()=>{env.hidden=true;note.hidden=false;bubble.textContent='Yay! Happy birthday! 🎉';window.burst(90);setTimeout(()=>window.burst(60),1500);
 window.playBirthdaySong()};

/* Wish wall: delete one wish or all of them */
const list=document.getElementById('wishList'),KEY='shifaBirthdayWishes';
const all=document.createElement('button');all.type='button';all.className='reset';all.textContent='🗑️ Delete all wishes';list.after(all);
const write=a=>{try{localStorage.setItem(KEY,JSON.stringify(a))}catch(e){}window.renderWishes()};
all.onclick=()=>write([]);
function decorate(){const cards=list.querySelectorAll('.wish-note');all.hidden=!cards.length;
 cards.forEach((c,i)=>{if(c.querySelector('button'))return;const d=document.createElement('button');d.type='button';d.className='reset';d.textContent='Delete';
  d.onclick=()=>{const a=window.readWishes();a.splice(a.length-1-i,1);write(a)};c.appendChild(d)})}
new MutationObserver(decorate).observe(list,{childList:true});decorate();
})();
