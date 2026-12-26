/* side panels: same look as the deck panel (thin frame, era-coloured wood) and tilt toward the mouse */
(()=>{
const P=':is(#th#th,.th-card):not(header):not(.dock)';
const css=document.createElement('style');css.textContent=`
${P}{border:1.5px solid #fff4!important;border-radius:20px!important;background-color:color-mix(in srgb,var(--w1) 60%,transparent)!important;box-shadow:inset 0 2px 18px #0006,0 12px 24px #0008!important}`;
document.head.append(css);
if(!matchMedia('(hover:hover) and (pointer:fine)').matches||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
let cur=null;
const rest=()=>{if(!cur)return;cur.style.removeProperty('transform');delete cur.dataset.tilt;cur=null};
addEventListener('pointermove',e=>{
 const c=e.target.closest?.('.th-card:not(header):not(.dock)');
 if(c!==cur)rest();
 /* a panel that already tilts by itself is left alone */
 if(!c||e.buttons||(!c.dataset.tilt&&c.style.transform))return;
 if(!c.dataset.tilt)c.style.transition='transform .15s ease-out';
 const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
 cur=c;c.dataset.tilt=1;
 c.style.setProperty('transform',`perspective(900px) rotateX(${(-y*8).toFixed(2)}deg) rotateY(${(x*8).toFixed(2)}deg)`,'important');
},{passive:true});
document.documentElement.addEventListener('pointerleave',rest);
})();
