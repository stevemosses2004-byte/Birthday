// Shifa's birthday settings — personalise the sender name here.
const SENDER_NAME = "Your Bestie";
// Shared confetti and fireworks celebration.
function burst(count=55) {
  const symbols = ["♡","✦","🌸","🎀","✨","💗"];
  count=Math.min(count,(window.LITE?45:80)-document.getElementsByClassName('confetti').length);
  for(let i=0;i<count;i++){
    const el=document.createElement("span"); el.className="confetti";
    el.textContent=symbols[Math.floor(Math.random()*symbols.length)];
    el.style.left=Math.random()*100+"vw"; el.style.animationDuration=(2.3+Math.random()*3)+"s";
    el.style.fontSize=(14+Math.random()*20)+"px"; document.body.appendChild(el);
    setTimeout(()=>el.remove(),5600);
  }
  fireworks();
}
function fireworks(){
  const layer=document.createElement('div'); layer.className='firework-layer'; document.body.appendChild(layer);
  for(let n=0;n<5;n++){
    const boom=document.createElement('div'); boom.className='firework';
    boom.style.left=(12+Math.random()*76)+'%'; boom.style.top=(12+Math.random()*55)+'%';
    boom.style.setProperty('--delay',(n*.16)+'s'); layer.appendChild(boom);
  }
  setTimeout(()=>layer.remove(),1800);
}
document.getElementById("wishButton").addEventListener("click",()=>{
  burst(90); const toast=document.getElementById("toast");
  toast.textContent="A whole universe of birthday wishes for Shifa! 🎀";
  toast.classList.add("show"); setTimeout(()=>toast.classList.remove("show"),3200);
});

// Photo gallery lightbox.
const lightbox=document.getElementById('lightbox');
const lightboxImage=document.getElementById('lightboxImage');
const closeLightbox=()=>{lightbox.hidden=true;lightboxImage.src='';};
document.querySelectorAll('.gallery-photo').forEach(card=>card.addEventListener('click',()=>{
  const image=card.querySelector('img');
  if(!image || !image.complete || !image.naturalWidth){showToast('Add a photo to this memory slot first 📸');return;}
  lightboxImage.src=card.dataset.full;lightbox.hidden=false;document.getElementById('closeLightbox').focus();
}));
document.getElementById('closeLightbox').addEventListener('click',closeLightbox);
lightbox.addEventListener('click',e=>{if(e.target===lightbox)closeLightbox();});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeLightbox();});

// Reveal the birthday letter with a gentle entrance.
const openLetter=document.getElementById('openLetter'),secretLetter=document.getElementById('secretLetter');
openLetter.addEventListener('click',()=>{const opening=secretLetter.hidden;secretLetter.hidden=!opening;openLetter.setAttribute('aria-expanded',String(opening));openLetter.innerHTML=opening?'<span>💗</span><b>Your letter is open</b>':'<span>💌</span><b>Tap to open your little letter</b>';if(opening){secretLetter.classList.remove('letter-reveal');void secretLetter.offsetWidth;secretLetter.classList.add('letter-reveal');burst(18);}});

// Wish wall saved locally in this browser (not shared across devices).
const wishForm=document.getElementById('wishForm'),wishList=document.getElementById('wishList');
function readWishes(){try{return JSON.parse(localStorage.getItem('shifaBirthdayWishes')||'[]');}catch{return [];}}
function renderWishes(){wishList.innerHTML='';const entries=readWishes();if(!entries.length){const empty=document.createElement('p');empty.className='empty-wishes';empty.textContent='Your first birthday wish will appear here ♡';wishList.appendChild(empty);return;}entries.slice().reverse().forEach(entry=>{const card=document.createElement('article');card.className='wish-note';const message=document.createElement('p');message.textContent=entry.message;const author=document.createElement('strong');author.textContent='— '+entry.name;card.append(message,author);wishList.appendChild(card);});}
wishForm.addEventListener('submit',e=>{e.preventDefault();const name=document.getElementById('wishName').value.trim(),message=document.getElementById('wishText').value.trim();if(!name||!message)return;const entries=readWishes();entries.push({name,message});try{localStorage.setItem('shifaBirthdayWishes',JSON.stringify(entries.slice(-50)));renderWishes();wishForm.reset();showToast('Your wish has been added! 💗');}catch{showToast('Could not save this wish in your browser.');}});
renderWishes();

function showToast(message){const toast=document.getElementById('toast');toast.textContent=message;toast.classList.add('show');setTimeout(()=>toast.classList.remove('show'),3000);}


// Tiny sparkle trail on every meaningful click. This adds feedback without
// interrupting the original button action or creating a full-screen effect.
document.addEventListener("click", (event) => {
  const target = event.target.closest("button, a, input[type='submit']");
  if (!target || target.disabled) return;
  const rect = target.getBoundingClientRect();
  const x = event.clientX || rect.left + rect.width / 2;
  const y = event.clientY || rect.top + rect.height / 2;
  const symbols = ["✦", "♡", "✧", "✨"];
  for (let i = 0; i < 5; i++) {
    const sparkle = document.createElement("span");
    sparkle.className = "tap-sparkle";
    sparkle.textContent = symbols[i % symbols.length];
    sparkle.style.left = `${x + (Math.random() * 36 - 18)}px`;
    sparkle.style.top = `${y + (Math.random() * 24 - 12)}px`;
    sparkle.style.setProperty("--dx", `${Math.random() * 90 - 45}px`);
    sparkle.style.setProperty("--dy", `${-28 - Math.random() * 55}px`);
    document.body.appendChild(sparkle);
    setTimeout(() => sparkle.remove(), 850);
  }
});

