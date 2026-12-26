/* side panels: same look as the deck panel (thin frame, era-coloured wood) and tilt toward the mouse */
(()=>{
const P=':is(#th#th,.th-card):not(header):not(.dock)';
const css=document.createElement('style');css.textContent=`
${P}{border:1.5px solid #fff4!important;border-radius:20px!important;background-color:color-mix(in srgb,var(--w1) 60%,transparent)!important;box-shadow:inset 0 2px 18px #0006,0 12px 24px #0008!important}`;
document.head.append(css);
/* the deck's tilt and glare, on every panel */
if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
let cur=null;
const rest=()=>{if(!cur)return;cur.style.removeProperty('transform');cur=null};
addEventListener('pointermove',e=>{
 if(e.pointerType!=='mouse')return;
 const c=e.target.closest?.('.th-card:not(header):not(.dock)');
 if(c!==cur)rest();
 if(!c||e.buttons)return;
 if(cur!==c)c.style.setProperty('transition','transform .15s ease-out','important');
 cur=c;
 const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
 c.style.setProperty('--mx',e.clientX-r.left+'px');c.style.setProperty('--my',e.clientY-r.top+'px');
 c.style.setProperty('transform',`perspective(900px) rotateX(${(-y*8).toFixed(2)}deg) rotateY(${(x*8).toFixed(2)}deg)`,'important');
},{passive:true});
document.documentElement.addEventListener('pointerleave',rest);
})();
