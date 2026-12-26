/* the site as a record player: wooden cabinet, brass-framed panels, piano keys, record and tone arm. Grid layout untouched */
(()=>{
const screw=(x,y)=>`radial-gradient(circle at ${x} ${y},#0000 0 1px,#3a2408 1px 1.6px,var(--m1) 2px 4px,#0009 4.5px,#0000 5.5px)`;
const wood='repeating-linear-gradient(178deg,#0000 0 9px,#00000030 10px 11px,#0000 12px 23px,#ffcf8a14 25px 27px,#0000 29px 37px,#00000026 39px 42px)';
const css=document.createElement('style');css.textContent=`
:root{--w1:#5a2415;--w2:#2a0e08;--m1:#f0d18a;--m2:#8d6524}
html[data-era=case]{--w1:#7a4520;--w2:#3c1f0c;--m1:#f2c58a;--m2:#93602c}
html[data-era=hifi]{--w1:#4a3022;--w2:#20130c;--m1:#f1f3f5;--m2:#7b828a}
html[data-era=modern]{--w1:#3a2a21;--w2:#15100d;--m1:#e4d6bf;--m2:#77685a}
body,.th-page{background:${wood},radial-gradient(ellipse at 50% 30%,var(--w1),var(--w2) 80%) fixed!important;color:#f7ecd8}
.beams,#glow{display:none!important}
:is(#th#th,.th-card){background:radial-gradient(260px circle at var(--mx,-999px) var(--my,-999px),#ffd9a038,#0000 70%),${screw('12px','12px')},${screw('calc(100% - 12px)','12px')},${screw('12px','calc(100% - 12px)')},${screw('calc(100% - 12px)','calc(100% - 12px)')},${wood},linear-gradient(165deg,var(--w1),var(--w2))!important;
 border:3px solid var(--m2)!important;border-radius:16px!important;backdrop-filter:none!important;
 box-shadow:0 0 0 1px var(--m1),inset 0 0 0 5px #0006,inset 0 0 0 6px #ffe3ad33,inset 0 3px 14px #0008,0 14px 26px #000a!important}
:is(#th#th,.th-card)::before,:is(#th#th,.th-card)::after{display:none!important}
:is(#th#th,.th-plate){background:repeating-linear-gradient(90deg,#fff2 0 1px,#0001 1px 3px),linear-gradient(180deg,var(--m1),var(--m2))!important;border-radius:8px!important;color:#231305!important}
:is(#th#th,.th-plate) *:not(:is(#th#th,.th-key)){color:#231305!important;text-shadow:0 1px #fff6}
:is(#th#th,.th-key){background:linear-gradient(180deg,#fffaf0,#d9cbaa)!important;color:#241608!important;border:1px solid #6b5a3c!important;border-radius:6px 6px 9px 9px!important;text-shadow:none!important;
 box-shadow:0 5px 0 #7d6a47,0 8px 10px #0008,inset 0 1px #fff!important;transition:transform .07s,box-shadow .07s}
:is(#th#th,.th-key):active,:is(#th#th,.th-key).on,:is(#th#th,.th-key)[aria-pressed=true]{transform:translateY(4px);box-shadow:0 1px 0 #7d6a47,inset 0 2px 5px #0005!important}
#play:is(#th#th,.th-key){background:linear-gradient(180deg,#d8463a,#8d150f)!important;color:#fff!important}
input[type=range]{-webkit-appearance:none;appearance:none;height:8px;border-radius:9px;background:#0b0705!important;box-shadow:inset 0 2px 3px #000,0 1px #fff4}
input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:22px;height:22px;border-radius:50%;background:radial-gradient(#0000 0 2px,var(--m1) 3px 6px,#0000 7px),repeating-conic-gradient(var(--m1) 0 12deg,var(--m2) 12deg 24deg);box-shadow:0 3px 6px #000b}
input[type=range]::-moz-range-thumb{width:20px;height:20px;border:0;border-radius:50%;background:var(--m1)}
:is(#th#th,.th-accent){background:var(--m1)!important;box-shadow:none!important}
:is(#th#th,.th-record){border-radius:50%!important;margin:22px!important;position:relative;box-shadow:0 0 0 3px #111,0 0 0 6px #262626,0 0 0 9px #0c0c0c,0 0 0 12px #242424,0 0 0 15px #0c0c0c,0 0 0 18px #222,0 0 0 20px #080808,0 12px 22px 20px #0009!important}
:is(#th#th,.th-record)::after{content:'';position:absolute;inset:-20px;border-radius:50%;pointer-events:none;background:conic-gradient(#0000 0 30deg,#fff3 50deg,#0000 75deg 200deg,#fff2 230deg,#0000 260deg)}
html.spinning :is(#th#th,.th-record)::after{animation:th-spin 1.8s linear infinite}
@keyframes th-spin{to{transform:rotate(360deg)}}
.th-arm{position:absolute;width:96px;height:150px;pointer-events:none;transform-origin:74px 18px;transform:rotate(-12deg);transition:transform .8s;z-index:2}
html.spinning .th-arm{transform:rotate(16deg)}
header b,a{color:var(--m1)!important}:is(#th#th,.th-plate) b{color:#231305!important}
:is(#th#th,.th-main){background:linear-gradient(110deg,#0000 35%,#fff9 50%,#0000 65%) 200% 0/250% 100%,linear-gradient(180deg,var(--m1),var(--m2))!important;color:#1d1008!important;animation:th-shine 3.5s linear infinite}@keyframes th-shine{to{background-position:-100% 0,0 0}}
@media(prefers-reduced-motion:reduce){*{animation:none!important}}`;
document.head.append(css);
const arm='<svg viewBox="0 0 96 150" width="96" height="150"><circle cx="74" cy="18" r="15" fill="#777"/><circle cx="74" cy="18" r="8" fill="#ddd"/><path d="M74 18 C80 60 70 95 40 122" fill="none" stroke="#d9dde2" stroke-width="6" stroke-linecap="round"/><rect x="24" y="114" width="22" height="30" rx="4" transform="rotate(48 35 129)" fill="#161616" stroke="#bbb"/></svg>';
const pink=c=>{const m=c.match(/[\d.]+/g);if(!m||m[3]==='0')return false;const[r,g,b]=m.map(Number);return r>180&&b>110&&g<150};
const paint=e=>{if(!(e instanceof HTMLElement)||e.dataset.th||/^(CANVAS|IMG|IFRAME|SCRIPT|STYLE)$/.test(e.tagName)||e.closest('.model-pick,#yt'))return;
 const w=e.offsetWidth,h=e.offsetHeight;if(!w||!h)return;const s=getComputedStyle(e),grad=s.backgroundImage.includes('gradient'),fill=grad||!/rgba\(.*, 0\)$|transparent/.test(s.backgroundColor),round=parseFloat(s.borderTopLeftRadius)>=8;
 let t='';
 if(e.matches('button')&&e.textContent.trim()!=='Back to player')t=w>24&&h>20&&h<=60&&!(w===h&&e.closest('.th-record'))?'th-key':'';
 else if(e.textContent.trim()==='Back to player'&&e.matches('button,a'))t='th-key th-main';
 else if(e.matches('header,.dock'))t='th-card'+(e.matches('header')?' th-plate':'');
 else if(grad&&w>=innerWidth*.9&&h>=innerHeight*.9)t='th-page';
 else if(h<=12&&pink(s.backgroundColor))t='th-accent';
 else if(fill&&w>=100&&w<=240&&Math.abs(w-h)<3&&e.querySelector('button')&&e.textContent.trim().length<3&&e.closest('.th-card')&&!document.querySelector('.th-record'))t='th-record';
 else if(round&&fill&&w>150&&h>44&&!e.matches('input,label'))t='th-card';
 if(!t)return;e.dataset.th=1;e.classList.add(...t.split(' '));
 if(t==='th-record'){const box=e.parentElement;if(getComputedStyle(box).position==='static')box.style.position='relative';
  const a=document.createElement('div');a.className='th-arm';a.dataset.th=1;a.innerHTML=arm;a.style.left=e.offsetLeft+w-48+'px';a.style.top=e.offsetTop-20+'px';box.append(a)}};
/* only look at what changed, and do it before the next frame so the old look never shows */
const pending=new Set();let queued=false;
const flush=()=>{queued=false;const d=document.documentElement;d.dataset.era=document.querySelector('.model-pick [aria-pressed=true]')?.dataset.m||'modern';
 d.classList.toggle('spinning',/pause/i.test(document.getElementById('play')?.textContent||''));
 for(const root of pending){if(!root.isConnected)continue;paint(root);root.querySelectorAll('*').forEach(paint)}pending.clear()};
const soon=root=>{pending.add(root instanceof Element?root:document.body);if(!queued){queued=true;requestAnimationFrame(flush)}};
new MutationObserver(list=>{for(const m of list)if(m.type==='attributes')soon(m.target);else for(const n of m.addedNodes)if(n instanceof Element)soon(n);else if(m.target.id==='play')soon(m.target)})
 .observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['aria-pressed','hidden','open']});
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* spotlight that follows the pointer across a card */
if(matchMedia('(pointer:fine)').matches)addEventListener('pointermove',e=>{const c=e.target.closest?.('.th-card');if(!c)return;const r=c.getBoundingClientRect();c.style.setProperty('--mx',e.clientX-r.left+'px');c.style.setProperty('--my',e.clientY-r.top+'px')},{passive:true});
/* ripple on every key */
addEventListener('pointerdown',e=>{if(calm||!e.target.closest?.('.th-key'))return;const d=document.createElement('i');d.dataset.th=1;d.style.cssText=`position:fixed;z-index:9999;pointer-events:none;width:16px;height:16px;border-radius:50%;border:2px solid #f0d18a;left:${e.clientX-8}px;top:${e.clientY-8}px`;document.body.append(d);d.animate([{transform:'scale(1)',opacity:1},{transform:'scale(4)',opacity:0}],450).onfinish=()=>d.remove()},true);
addEventListener('load',()=>soon());setTimeout(soon,1200);
pending.add(document.body);flush();document.documentElement.classList.add('th-ready');
})();
