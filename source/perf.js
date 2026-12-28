// Performance helpers (loads first)
window.LITE=(navigator.deviceMemory||8)<=4||(navigator.hardwareConcurrency||8)<=4||matchMedia('(max-width:760px)').matches;
if(window.LITE)document.documentElement.classList.add('lite');
// One shared audio engine instead of four
(()=>{const A=window.AudioContext||window.webkitAudioContext;if(!A)return;let c;window.AudioContext=function(){return c||(c=new A())}})();
// Pause every animation while the tab is hidden
document.addEventListener('visibilitychange',()=>document.documentElement.classList.toggle('asleep',document.hidden));
