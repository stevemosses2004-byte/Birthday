(()=>{
const grid=document.querySelector('.gallery-grid'),slots=[...grid.querySelectorAll('.memory')],hero=document.querySelector('.portrait');
const pick=document.createElement('input');pick.type='file';pick.accept='image/*';pick.hidden=true;document.body.appendChild(pick);
const bar=document.createElement('div');bar.className='photo-tools';
bar.innerHTML='<button class="button" type="button">📸 Add all photos</button><button class="reset" type="button">Remove added photos</button><p>Use the buttons under each box to add, change or delete its photo. Added photos stay in this browser only.</p>';
grid.before(bar);
let db,target;
const GONE='shifaRemovedPhotos';let removed=new Set();
try{removed=new Set(JSON.parse(localStorage.getItem(GONE)||'[]'));localStorage.removeItem('shifaHiddenMemories')}catch(e){}
const remember=()=>{try{localStorage.setItem(GONE,JSON.stringify([...removed]))}catch(e){}};
const items=[];
function refresh(){items.forEach((w,n)=>{const has=!!filled(slots[n]);w.querySelector('.mem-add').textContent=has?'🔄 Change photo':'➕ Add photo';w.querySelector('.mem-del').disabled=!has})}
function clear(n){const c=card(n),box=c.querySelector('.memory-photo');box.querySelector('img')?.remove();box.classList.remove('has-photo');box.classList.add('empty-photo');delete c.dataset.full;c.dataset.full='';refresh()}
async function remove(n){removed.add(n);remember();clear(n);try{await run('readwrite',s=>s.delete(n))}catch(e){}window.showToast('Photo deleted')}
function wrap(c,n){const w=document.createElement('div');w.className='mem-item';c.before(w);w.appendChild(c);
 const row=document.createElement('div');row.className='mem-btns';
 row.innerHTML='<button type="button" class="mem-add"></button><button type="button" class="mem-del">🗑️ Delete photo</button>';
 row.firstChild.onclick=()=>choose(n,false);row.lastChild.onclick=()=>remove(n);w.appendChild(row);items[n]=w}
const run=(mode,fn)=>new Promise((ok,no)=>{const t=db.transaction('p',mode),r=fn(t.objectStore('p'));t.oncomplete=()=>ok(r.result);t.onerror=t.onabort=no});
const filled=c=>{const i=c.querySelector('img');return i&&i.getAttribute('src')&&!(i.complete&&!i.naturalWidth)};
function card(n){
 if(slots[n])return slots[n];
 for(let i=slots.length;i<=n;i++){const c=slots[0].cloneNode(true);c.className='memory gallery-photo extra '+['pink','lilac','yellow'][i%3];c.removeAttribute('style');
  const tag=c.querySelector('.memory-photo small');if(tag)tag.textContent='ADD PHOTO '+String(i+1).padStart(2,'0');
  c.querySelector('h3').textContent='Birthday memory '+(i+1);c.querySelector('p').textContent='Another favourite moment 💗';c.querySelector('img')?.remove();c.querySelector('.memory-photo').classList.remove('has-photo','empty-photo');
  c.onclick=()=>{const v=document.getElementById('lightboxImage');v.src=c.dataset.full;document.getElementById('lightbox').hidden=false};
  grid.appendChild(c);slots.push(c);wrap(c,i)}
 return slots[n]}
function show(key,blob){const url=URL.createObjectURL(blob);
 const box=key==='hero'?hero.querySelector('.portrait-inner'):card(key).querySelector('.memory-photo');
 let img=box.querySelector('img');if(!img){img=document.createElement('img');box.prepend(img)}
 if(img.src.startsWith('blob:'))URL.revokeObjectURL(img.src);img.decoding='async';img.src=url;img.alt='Birthday girl memory';img.style.display='';
 if(key==='hero'){img.className='hero-photo';hero.classList.add('has-photo')}else{box.classList.remove('empty-photo');box.classList.add('has-photo');slots[key].dataset.full=url;removed.delete(key);remember();refresh()}}
async function shrink(f){try{const b=await createImageBitmap(f,{imageOrientation:'from-image'}),k=Math.min(1,1400/Math.max(b.width,b.height));
 if(k===1&&f.size<600000){b.close();return f}
 const c=document.createElement('canvas');c.width=Math.round(b.width*k);c.height=Math.round(b.height*k);c.getContext('2d').drawImage(b,0,0,c.width,c.height);b.close();
 const type=/png|webp|gif/.test(f.type)?'image/webp':'image/jpeg';if(f.type==='image/gif')return f;
 const out=await new Promise(r=>c.toBlob(r,type,.85));return out&&out.size<f.size?out:f}catch(e){return f}}
async function save(key,file){file=await shrink(file);show(key,file);try{await run('readwrite',s=>s.put(file,key))}catch(e){window.showToast('Photo shown, but this browser could not save it')}}
const choose=(t,many)=>{target=t;pick.multiple=many;pick.value='';pick.click()};
pick.onchange=async()=>{const files=[...pick.files].filter(f=>f.type.startsWith('image/'));if(!files.length)return;
 if(target!=='all')await save(target,files[0]);
 else{let n=0;for(const f of files){while(slots[n]&&filled(slots[n]))n++;await save(n,f);n++}}
 window.showToast('Added to her gallery 💗');window.burst(30)};
bar.querySelector('.button').onclick=()=>choose('all',true);
bar.querySelector('.reset').onclick=async()=>{try{await run('readwrite',s=>s.clear())}catch(e){}location.reload()};
document.addEventListener('click',e=>{const c=e.target.closest('.gallery-grid .memory');
 if(c&&!filled(c)){e.stopPropagation();choose(slots.indexOf(c),false)}
 else if(e.target.closest('.portrait'))choose('hero',false)},true);
slots.forEach(wrap);refresh();
grid.addEventListener('load',refresh,true);grid.addEventListener('error',()=>setTimeout(refresh),true);addEventListener('load',refresh);
const req=indexedDB.open('shifaPhotos',1);
req.onupgradeneeded=()=>req.result.createObjectStore('p');
req.onsuccess=async()=>{db=req.result;const keys=await run('readonly',s=>s.getAllKeys());for(const k of keys){const old=await run('readonly',s=>s.get(k)),small=await shrink(old);show(k,small);if(small!==old)run('readwrite',s=>s.put(small,k)).catch(()=>{})}
 removed.forEach(clear)};
})();
