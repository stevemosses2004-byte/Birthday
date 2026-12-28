(()=>{
const add=(cls,html,to=document.body)=>{const e=document.createElement('div');e.className=cls;e.innerHTML=html;to.appendChild(e);return e};
const eyes=(y)=>`<g class="eyes" fill="#3b2730"><circle cx="45" cy="${y}" r="4.5"/><circle cx="75" cy="${y}" r="4.5"/></g>`;
const bear=`<svg viewBox="0 0 120 150" aria-hidden="true"><g fill="#c98d5b"><circle cx="30" cy="22" r="17"/><circle cx="90" cy="22" r="17"/><ellipse cx="42" cy="134" rx="18" ry="14"/><ellipse cx="78" cy="134" rx="18" ry="14"/><ellipse cx="60" cy="105" rx="34" ry="36"/><path class="arm" d="M80 88q34-6 32-34q-18-6-22 16z"/><ellipse cx="28" cy="100" rx="11" ry="22" transform="rotate(30 28 100)"/><circle cx="60" cy="50" r="39"/></g><g fill="#f6d7b0"><circle cx="30" cy="22" r="8"/><circle cx="90" cy="22" r="8"/><ellipse cx="60" cy="65" rx="18" ry="14"/><ellipse cx="60" cy="110" rx="20" ry="23"/></g>${eyes(48)}<path d="M53 59h14l-7 8zM60 66v8" stroke="#3b2730" stroke-width="3" fill="#3b2730"/><path d="M60 88l-18-9v18zm0 0l18-9v18z" fill="#ff4f8b"/></svg>`;
const cat=c=>`<svg viewBox="0 0 120 120" aria-hidden="true"><path class="tail" d="M85 100q35 0 22-40" stroke="${c}" stroke-width="12" fill="none" stroke-linecap="round"/><g fill="${c}"><ellipse cx="60" cy="92" rx="32" ry="26"/><path d="M24 45L22 8l27 18zM96 45l2-37-27 18z"/><ellipse cx="60" cy="50" rx="39" ry="33"/></g>${eyes(48)}<path d="M55 58h10l-5 6zM60 63q-5 8-11 2M60 63q5 8 11 2M32 60H10M32 68l-20 6M88 60h22M88 68l20 6" stroke="#3b2730" stroke-width="2" fill="none"/></svg>`;

/* Teddy opening show, built into the gift screen */
const gate=document.querySelector('.gate');
document.fonts?.load('700 40px ShifaHand').catch(()=>{});
if(gate){const btn=gate.querySelector('button'),open=btn.onclick;
 btn.innerHTML='<span class="gbox"><i class="lid">🎀</i><i class="base"></i></span>';
 const teddy=add('teddy',bear,gate);
 gate.querySelector('p').textContent='Tap the gift and watch who comes to open it';
 btn.onclick=()=>{btn.onclick=null;window.unlockCracker?.(true);window.scrollTo({top:0,left:0,behavior:'instant'});gate.classList.add('show');
  setTimeout(()=>{gate.classList.add('lift');window.burst(80);window.firecrackerShow?.(1,true);
   let n=0;
   const line=(t,y,size,w)=>'<text x="200" y="'+y+'" font-size="'+size+'" textLength="'+w+'" lengthAdjust="spacingAndGlyphs">'+[...t].map(c=>'<tspan style="--d:'+(n++*.17).toFixed(2)+'s">'+c+'</tspan>').join('')+'</text>';
   const art='<svg class="script" viewBox="0 0 400 230" role="img" aria-label="Happy Birthday Jabrin Shifa"><defs><linearGradient id="ink" gradientUnits="userSpaceOnUse" x1="0" x2="400"><stop stop-color="#e64980"/><stop offset=".5" stop-color="#9c36b5"/><stop offset="1" stop-color="#5f3dc4"/></linearGradient></defs>'+line('Happy Birthday',70,60,350)+line('Jabrin Shifa',160,80,360)+'<path pathLength="1" d="M40 195Q110 222 188 200C170 180 198 172 200 192C202 172 230 180 212 200Q290 222 360 190"/></svg>';
   const stars=Array.from({length:14},(_,m)=>'<u style="left:'+(m*37%96)+'%;top:'+(m*53%90)+'%;animation-delay:'+(m*.37%3).toFixed(2)+'s">'+'✦♡✧'[m%3]+'</u>').join('');
   add('pop',stars+art+'<div class="cats">'+cat('#ffa94d')+'<em>💖</em>'+cat('#b197fc')+'</div>',gate)},2000);
  setTimeout(()=>{window.burst(90)},6600);
  setTimeout(()=>{window.stopFirecrackers?.();open()},9500)}}

/* Decorations */
const colors=['#ff6b9d','#ffd43b','#69db7c','#4dabf7','#b197fc','#ff922b'];
add('bunting',Array.from({length:30},(_,i)=>`<i style="background:${colors[i%6]}"></i>`).join(''),document.querySelector('.hero'));

/* Cats peeking between sections and a teddy buddy; tap them for a reaction */
const say=['Meow! Happy birthday! 🐾','Purr… you are loved 💗','Cake for me too? 🍰','Teddy sends a big hug 🧸'];
let k=0;
const react=el=>{el.onclick=()=>{el.classList.remove('jump');void el.offsetWidth;el.classList.add('jump');window.showToast(say[k++%4]);window.burst(12)};el.tabIndex=0;el.setAttribute('role','button');el.setAttribute('aria-label','Say hi');el.onkeydown=e=>{if(e.key==='Enter')el.click()}};
['#memories','#surprise','#quiz','#letter','#wishes'].forEach((id,i)=>{const s=document.querySelector(id);if(!s)return;const row=add('pals','');s.before(row);
 react(add('pal',i%2?cat(colors[i]):cat(colors[5-i])+'',row));react(add('pal',i===2?bear:cat(colors[(i+2)%6]),row))});
const walker=add('walker',cat('#ff922b'));react(walker);

/* Fix: hide video slots that have no video file */
const vids=[...document.querySelectorAll('#videos video')];
vids.forEach(v=>{const gone=()=>{v.hidden=true;if(vids.every(x=>x.hidden))document.querySelector('#videos').hidden=true};
 const src=v.querySelector('source');src.addEventListener('error',gone);if(v.networkState===3)gone()});
})();
