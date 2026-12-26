/* v26 add-on: layout fixes and mouse-follow tilt. Remove its script tag to get v25 back */
(()=>{
const css=document.createElement('style');css.textContent=`
header.th-card{display:flex!important;flex-wrap:wrap!important;align-items:center!important;gap:10px 8px!important;height:auto!important;min-height:0!important;box-sizing:border-box!important;max-width:calc(100% - 16px);padding:12px 24px 17px!important;margin-bottom:14px!important}
header.th-card>b{margin-right:auto!important;white-space:nowrap}
header.th-card button{flex:0 0 auto!important;height:40px!important;min-width:40px;margin:0!important;padding:0 14px!important;white-space:nowrap}
#g.fx-user{display:inline-flex!important;align-items:center;justify-content:center;gap:8px;width:auto!important}
#g.fx-user::before,#g.fx-user::after{content:none!important}
.fx-av{width:24px;height:24px;flex:none;border-radius:50%;object-fit:cover;display:grid;place-items:center;background:#5a2415;color:#fff!important;text-shadow:none!important;font:600 13px/1 sans-serif}
.fx-transport{display:flex!important;align-items:center!important;justify-content:center!important;gap:6px!important;height:auto!important;max-height:none!important;overflow:visible!important;box-sizing:border-box!important;max-width:100%;padding:20px 22px 25px!important}
.fx-transport.fx-many{flex-wrap:wrap!important;row-gap:12px!important}
.fx-transport>button{height:52px!important;min-width:0!important;margin:0!important;flex:0 1 56px}
.fx-transport>#play{flex:1 1 104px;max-width:120px}
#fav{width:44px!important;height:44px!important;min-width:44px!important;flex:none!important;padding:0!important;margin:0!important;align-self:center}
.bar{align-items:center!important;gap:10px!important}
@media(max-width:600px){header.th-card{padding:12px 18px 17px!important}header.th-card button{padding:0 10px!important}.fx-name{display:none}#g.fx-user{width:40px!important;padding:0!important}}`;
document.head.append(css);
/* account key: photo (or initial) and name, so it is never blank */
const user=()=>{const g=document.getElementById('g'),u=window.firebase?.apps?.length&&firebase.auth().currentUser;
 if(!g||!u){g?.classList.remove('fx-user');return}
 if(g.querySelector('.fx-av'))return;
 const name=(u.displayName||u.email||'Account').split(/[ @]/)[0];
 const letter=()=>Object.assign(document.createElement('span'),{className:'fx-av',textContent:name[0].toUpperCase()});
 let av=letter();
 if(u.photoURL){av=Object.assign(new Image(),{className:'fx-av',alt:'',referrerPolicy:'no-referrer'});av.onerror=()=>av.replaceWith(letter());av.src=u.photoURL}
 g.replaceChildren(av,Object.assign(document.createElement('span'),{className:'fx-name',textContent:name}));
 g.classList.add('fx-user');g.setAttribute('aria-label','Account: '+name)};
const tidy=()=>{user();const p=document.getElementById('play')?.parentElement;
 if(p){p.classList.add('fx-transport');p.classList.toggle('fx-many',p.children.length>6)}};
let q=false;new MutationObserver(()=>{if(q)return;q=true;requestAnimationFrame(()=>{q=false;tidy()})}).observe(document.body,{childList:true,subtree:true});
addEventListener('load',tidy);setTimeout(tidy,1500);tidy();
/* tilt every panel toward the mouse */
if(!matchMedia('(hover:hover) and (pointer:fine)').matches||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
let cur=null;
const rest=()=>{if(!cur)return;cur.style.removeProperty('transform');delete cur.dataset.fxTilt;cur=null};
addEventListener('pointermove',e=>{
 const c=e.target.closest?.('.th-card');
 if(c!==cur)rest();
 /* leave alone panels that already move by themselves, and hold still while dragging a slider */
 if(!c||e.buttons||(!c.dataset.fxTilt&&c.style.transform))return;
 const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
 const max=Math.min(6,1800/Math.max(r.width,r.height));
 cur=c;c.dataset.fxTilt=1;
 c.style.setProperty('transform',`perspective(900px) rotateX(${(-y*max).toFixed(2)}deg) rotateY(${(x*max).toFixed(2)}deg)`,'important');
},{passive:true});
document.documentElement.addEventListener('pointerleave',rest);
})();
