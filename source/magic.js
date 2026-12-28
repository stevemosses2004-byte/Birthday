(()=>{
const anchor=document.querySelector('#surprise');
const isMuted=()=>document.querySelector('.mute')?.textContent==='🔇';
let ac;
const chime=(notes=[659,784,1047])=>{
  if(isMuted())return;
  try{
    ac||=new (window.AudioContext||window.webkitAudioContext)();
    ac.resume();
    notes.forEach((f,i)=>{
      const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+i*.09;
      o.type='triangle';o.frequency.value=f;
      g.gain.setValueAtTime(.09,t);g.gain.exponentialRampToValueAtTime(.001,t+.32);
      o.connect(g).connect(ac.destination);o.start(t);o.stop(t+.34);
    });
  }catch{}
};
const el=(tag,cls,html)=>{const e=document.createElement(tag);e.className=cls;e.innerHTML=html;return e};

/* 1. Why You're Amazing — 3D Flip Reason Cards */
const reasons=[
  ['💖','Your Heart','You care so deeply and make everyone around you feel safe and valued.'],
  ['😊','Your Smile','One genuine laugh from you turns an ordinary day into a happy memory.'],
  ['✨','Your Spark','You carry a warm, magical energy that lights up every room you enter.'],
  ['🌟','Your Strength','Even on tough days, you stay graceful, brave, and keep moving forward.'],
  ['🎀','Your Kindness','Little thoughtful things you do stay in people’s hearts forever.'],
  ['🦋','Your Dreams','You deserve every big dream you quietly wish for to come true.'],
  ['🌷','Your Vibe','Being yourself is honestly your coolest superpower. Never change!'],
  ['👑','Today’s Queen','Today isn’t just a date — it’s a celebration of how rare and special you are!']
];
const reasonsSec=el('section','section','');
reasonsSec.id='reasons';
reasonsSec.innerHTML=`<div class="game-card"><span class="mini-label">FOR THE BIRTHDAY GIRL</span><h2>8 reasons you’re <em>amazing</em> 💎</h2><p>Tap each card to flip it and read a little reminder made for you, Shifa!</p><div class="reasons-grid"></div><div class="reason-actions"><span class="reason-progress" aria-live="polite">0 / ${reasons.length} discovered ✨</span><button type="button" class="button" id="flipAllBtn">Reveal all 💫</button></div></div>`;
const grid=reasonsSec.querySelector('.reasons-grid');
const progress=reasonsSec.querySelector('.reason-progress');
const flipAllBtn=reasonsSec.querySelector('#flipAllBtn');
const updateProgress=()=>{
  const n=grid.querySelectorAll('.flipped').length;
  progress.textContent=n===reasons.length?`All ${reasons.length} discovered! You are loved 💖`:`${n} / ${reasons.length} discovered ✨`;
  flipAllBtn.textContent=n===reasons.length?'Flip all back 🔁':'Reveal all 💫';
};
reasons.forEach(([icon,title,text],i)=>{
  const card=el('button','reason-card',`<div class="reason-inner"><div class="reason-face reason-front"><b>0${i+1}</b><span>${icon}</span><small>${title}</small></div><div class="reason-face reason-back"><em>${icon}</em><p>${text}</p></div></div>`);
  card.type='button';
  card.setAttribute('aria-label',`${title} card`);
  card.onclick=()=>{
    const opening=!card.classList.contains('flipped');
    card.classList.toggle('flipped');
    chime(opening?[587,784,988]:[440,392]);
    if(opening)window.burst?.(14);
    updateProgress();
    if(opening&&grid.querySelectorAll('.flipped').length===reasons.length){
      window.showToast?.('Every single reason is true, Jabrin Shifa! 👑');
    }
  };
  grid.appendChild(card);
});
flipAllBtn.onclick=()=>{
  const cards=[...grid.querySelectorAll('.reason-card')];
  const allOpen=cards.every(c=>c.classList.contains('flipped'));
  cards.forEach((c,i)=>setTimeout(()=>c.classList.toggle('flipped',!allOpen),i*60));
  setTimeout(()=>{updateProgress();if(!allOpen){chime([523,659,784,1047]);window.burst?.(40)}},cards.length*65);
};

/* 2. Shifa's Magic Compliment & Promise Jar */
const jarNotes=[
  ['Always shining ✨','Never dim your light for anyone — the world needs your exact sparkle.'],
  ['Forever proud 🌷','I am so proud of how far you’ve come and everything you’re becoming.'],
  ['Bestie promise 🤝','No matter how busy life gets, I’m always cheering the loudest for you.'],
  ['Big year ahead 🚀','This new chapter is going to bring joy, surprises, and dreams unlocked!'],
  ['Soft reminder 💗','Be gentle with yourself — you are doing better than you think.'],
  ['Pure magic 🎀','Your laugh is genuinely one of the happiest sounds on earth.'],
  ['Lucky world 🌍','The world got way brighter on the day you were born, Shifa!'],
  ['Peace & calm 🌿','May your heart always stay light and your nights peaceful and restful.'],
  ['Sweet adventures 🌈','Here’s to spontaneous plans, good food, and photos we’ll laugh at forever.'],
  ['You matter 💎','Never forget how deeply loved, appreciated, and irreplaceable you are.'],
  ['Crown check 👑','Straighten your crown, birthday girl — today belongs completely to you!'],
  ['Endless smiles 😊','May every small wish you whisper silently find its way to you this year.']
];
const jarSec=el('section','section','');
jarSec.id='jar';
jarSec.innerHTML=`<div class="game-card"><span class="mini-label">A TINY JAR OF JOY</span><h2>Shifa’s magic <em>wish jar</em> ✨</h2><p>Tap the jar whenever you need a smile, a compliment, or a birthday blessing!</p><div class="jar-stage"><button type="button" class="jar-btn" aria-label="Shake magic wish jar"><span class="jar-lid"></span><span class="jar-neck"></span><span class="jar-glass"><span class="jar-stars">⭐💖✨<br>🌸🎀💫<br>💛🦋⭐</span></span></button><div class="jar-note" aria-live="polite"><b>Tap the jar!</b><p>12 secret birthday notes are waiting inside for you 💌</p></div><button type="button" class="button" id="jarPullBtn">Pick a note ✨</button><span class="jar-count">0 / ${jarNotes.length} notes opened</span></div></div>`;
const jarBtn=jarSec.querySelector('.jar-btn');
const jarPullBtn=jarSec.querySelector('#jarPullBtn');
const jarNote=jarSec.querySelector('.jar-note');
const jarCount=jarSec.querySelector('.jar-count');
let deck=[],seen=new Set();
const pickNote=()=>{
  if(!deck.length)deck=jarNotes.map((_,i)=>i).sort(()=>Math.random()-.5);
  const idx=deck.pop();
  seen.add(idx);
  const [title,body]=jarNotes[idx];
  jarBtn.classList.remove('shake');void jarBtn.offsetWidth;jarBtn.classList.add('shake');
  jarNote.classList.remove('pop');void jarNote.offsetWidth;jarNote.classList.add('pop');
  jarNote.innerHTML=`<b>${title}</b><p>${body}</p>`;
  jarCount.textContent=seen.size===jarNotes.length?`All ${jarNotes.length} notes opened! Tap anytime to replay 💖`:`${seen.size} / ${jarNotes.length} notes opened`;
  chime([523,659,784,1047]);
  window.burst?.(22);
};
jarBtn.onclick=pickNote;
jarPullBtn.onclick=pickNote;

/* 3. Sky Lantern Wish Release */
const lanternSec=el('section','section','');
lanternSec.id='lanterns';
lanternSec.innerHTML=`<div class="lantern-sky"><h2>Release a sky <em>lantern</em> 🏮</h2><p>Type a birthday wish and send it glowing into the night sky — or tap anywhere in the sky!</p><form class="lantern-form"><input id="lanternInput" maxlength="42" placeholder="Write your wish, Shifa..." aria-label="Your birthday wish"><button type="submit" class="button">Launch lantern ✨</button></form><p class="lantern-count" aria-live="polite">0 lanterns released tonight</p></div>`;
const sky=lanternSec.querySelector('.lantern-sky');
const lForm=lanternSec.querySelector('.lantern-form');
const lInput=lanternSec.querySelector('#lanternInput');
const lCount=lanternSec.querySelector('.lantern-count');
let launched=0;
for(let i=0;i<18;i++){
  const st=el('span','ml-twinkle',i%3?'✦':'✧');
  st.style.left=(5+Math.random()*90)+'%';
  st.style.top=(5+Math.random()*58)+'%';
  st.style.animationDelay=(Math.random()*2.5).toFixed(2)+'s';
  sky.appendChild(st);
}
const defaultWishes=['Big dreams! ✨','Happy year! 🎂','Pure joy! 💖','Peace & love 🌷','New adventures 🚀'];
const launchLantern=(text,xPct)=>{
  const l=document.createElement('div');
  l.className='ml-lantern';
  l.textContent=text||defaultWishes[launched%defaultWishes.length];
  l.style.left=(xPct!=null?Math.max(8,Math.min(82,xPct)):12+Math.random()*70)+'%';
  l.style.setProperty('--dx',(Math.random()*50-25)+'px');
  sky.appendChild(l);
  launched++;
  lCount.textContent=`${launched} ${launched===1?'lantern':'lanterns'} released tonight ✨`;
  chime([440,554,659,880]);
  setTimeout(()=>l.remove(),8600);
};
lForm.onsubmit=e=>{
  e.preventDefault();
  const val=lInput.value.trim();
  launchLantern(val||'My secret wish ✨');
  lInput.value='';
  window.burst?.(18);
  window.showToast?.('Your wish is floating to the stars! 🏮✨');
};
sky.addEventListener('click',e=>{
  if(e.target.closest('.lantern-form'))return;
  const r=sky.getBoundingClientRect();
  launchLantern('',((e.clientX-r.left)/r.width)*100-6);
});

/* Insert new pages right after Mystery Gift */
anchor.after(reasonsSec,jarSec,lanternSec);

/* 4. Bonus Birthday Queen Crown Trigger on Home */
const startBtn=document.querySelector('#top .button');
if(startBtn){
  const crown=el('button','crown-btn','👑 Birthday Queen');
  crown.type='button';
  crown.setAttribute('aria-label','Celebrate the birthday queen');
  crown.onclick=()=>{
    window.burst?.(75);
    chime([523,659,784,1047,1319]);
    window.showToast?.('All hail the birthday queen, Jabrin Shifa! 👑✨');
  };
  startBtn.after(crown);
}
})();
