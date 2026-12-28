(()=>{
const $=s=>document.querySelector(s);
/* key, selector, icon, name, background, falling things, buddy, entrance */
const all=[
['top','#top','🏠','Home','#ffe5d9,#fde2e4,#e2ece9,#cddafd','🎀✨','🧸','zoom'],
['cake','.finale','🎂','Cake','#ffddd2,#ffe5b4,#f8edeb','🎉🍰','😺','rise'],
['music','#music','🎵','Music','#d8bbff,#c8e7ff,#b8f2e6','🎵🎶','🐰','swing'],
['surprise','#surprise','🎁','Mystery gift','#ffd6e0,#ffe8a3,#c7f9cc','🎁⭐','🐻','zoom'],
['reasons','#reasons','💎','Why you','#ffe5ec,#e5dbff,#fff3d6','💎✨','🦄','flip'],
['letter','#letter','💌','Letter','#fae1dd,#fec5bb,#f1faee,#d8e2dc','💌🌸','🕊️','flip'],
['balloons','.balloon-section','🎈','Balloons','#caf0f8,#ade8f4,#d8f3dc','🎈☁️','🐥','rise'],
['memories','#memories','📸','Memories','#fcd5ce,#fae1dd,#ffe5b4,#d8bbff','📸💗','🐱','flip'],
['hearts','.catch','💖','Heart game','#ffc2d1,#ffddd2,#fff1a8','💖💕','🐼','rise'],
['final','#final','💝','For You','#f2ccff,#ffd6e0,#ffe5b4,#b8f2e6','💖🌟🌸','🧸','zoom']];
const add=(cls,html,to=document.body,tag='div')=>{const e=document.createElement(tag);e.className=cls;e.innerHTML=html;to.appendChild(e);return e};
const list=()=>all.filter(p=>$(p[1])&&!$(p[1]).hidden);
const menu=add('menu-grid','',$('.hero'),'nav');
all.slice(1).forEach((p,i)=>add('tile','<span>'+p[2]+'</span>'+p[3],menu,'a').href='#'+p[0]);
const rain=add('rain',''),buddy=add('buddy','',document.body,'button'),flash=add('flash',''),pager=add('pager','');
buddy.onclick=()=>{window.burst(15);window.showToast('Happy birthday, Jabrin Shifa! 💗')};
function show(){
 const pages=list();let i=pages.findIndex(p=>'#'+p[0]===location.hash);if(i<0)i=0;
 const [key,sel,icon,name,bg,fall,pal,fx]=pages[i];
 all.forEach(p=>$(p[1])?.classList.remove('on','zoom','flip','swing','rise-in'));
 $('.ticker').classList.toggle('on',i===0);
 const el=$(sel);void el.offsetWidth;el.classList.add('on',fx==='rise'?'rise-in':fx);
 document.body.style.background='linear-gradient(160deg,'+bg+') fixed';
 rain.innerHTML=Array.from({length:14},(_,n)=>`<i style="left:${n*7+2}%;animation-delay:-${(n*1.7)%9}s">${[...fall][n%[...fall].length]}</i>`).join('');
 buddy.textContent=pal;buddy.setAttribute('aria-label','Say hi');
 flash.textContent=icon;flash.classList.remove('go');void flash.offsetWidth;flash.classList.add('go');
 pager.innerHTML=(i?`<a class="button" href="#${pages[i-1][0]}">⬅ ${pages[i-1][3]}</a>`:'')+(i?'<a class="button" href="#top">🏠 Home</a>':'')+(i<pages.length-1?`<a class="button" href="#${pages[i+1][0]}">${pages[i+1][3]} ➡</a>`:'');
 menu.querySelectorAll('a').forEach(a=>a.hidden=!pages.some(p=>a.hash==='#'+p[0]));
 setTimeout(()=>scrollTo({top:0,behavior:'instant'}),0)}
addEventListener('hashchange',show);
document.body.classList.add('paged');history.replaceState(null,'','#top');show();
})();

