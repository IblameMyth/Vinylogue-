/* Bottom tab bar and phone-only placement of search */
(()=>{
const mq=matchMedia('(max-width:760px)'),crate=$('crate'),dock=document.querySelector('.dock'),side=document.querySelector('.side');
const search=dock.querySelector('.search'),go=$('go');
const tabs=[['player','Player','<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.5"/>'],
 ['list','Songs','<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>'],
 ['pls','Playlists','<path d="M4 6h11M4 12h11M4 18h7M19 8v9"/><circle cx="17" cy="17" r="2"/>'],
 ['favs','Saved','<path d="M12 20S4 15 4 9a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 6-8 11-8 11Z"/>'],
 ['more','More','<path d="M4 7h16M4 12h16M4 17h16"/>']];
const nav=document.createElement('nav');nav.className='m-nav';nav.setAttribute('aria-label','Main');
nav.innerHTML='<i aria-hidden="true"></i>'+tabs.map(([id,t,p])=>`<button data-view="${id}"><svg viewBox="0 0 24 24" aria-hidden="true">${p}</svg>${t}</button>`).join('');
document.body.append(nav);
function mark(view){document.body.dataset.view=view;
 nav.querySelectorAll('button').forEach((b,i)=>{const on=b.dataset.view===view;on?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current');if(on)nav.firstChild.style.transform=`translateX(${i*100}%)`})}
function show(view){if(view==='pls'){openPlaylists();return}
 closePlaylists();
 const list=['list','favs'].includes(view);
 if(list)showTab(view);
 const ids=tabs.map(t=>t[0]),from=ids.indexOf(document.body.dataset.view),dir=ids.indexOf(view)>from?1:-1;
 panel(list?'crate':null);mark(view);
 if(view!=='player'&&!matchMedia('(prefers-reduced-motion:reduce)').matches)(list?crate:side).animate([{transform:`translateX(${dir*100}%)`},{transform:'none'}],{duration:260,easing:'ease-out'})}
nav.onclick=e=>{const b=e.target.closest('button');if(b)show(b.dataset.view)};
/* follow the app when it opens or closes the song panel itself, or when the panel's own tabs are used */
const sync=()=>{if(!plPage.hidden)return;if(crate.classList.contains('on'))mark(document.querySelector('[data-tab].on').dataset.tab);else if(document.body.dataset.view!=='more')mark('player')};
new MutationObserver(sync).observe(crate,{attributes:true,attributeFilter:['class']});
crate.querySelector('.tabs').addEventListener('click',sync);
/* More: speed, volume, share and privacy */
const seg=document.querySelector('.seg'),add=(tag,props)=>{const e=Object.assign(document.createElement(tag),props);side.append(e);return e};
const vol=add('input',{type:'range',className:'m-only',min:0,max:1,step:.01,value:$('vol').value,ariaLabel:'Volume'});
vol.oninput=()=>{$('vol').value=vol.value;$('vol').dispatchEvent(new Event('input'))};
const share=[...document.querySelectorAll('header button')].find(b=>b.textContent==='Share');
if(share)add('button',{className:'m-only chip',textContent:'Share this song',onclick:()=>share.click()});
add('a',{className:'m-only',href:'privacy.html',textContent:'Privacy policy'});
/* mini player under the sheets */
const mini=document.createElement('div');mini.className='m-mini';mini.innerHTML='<span></span><button class="main"></button>';document.body.append(mini);
mini.lastChild.onclick=()=>$('play').click();
setInterval(()=>{mini.firstChild.textContent=$('title').textContent;mini.lastChild.textContent=$('play').textContent},300);
/* swipe sideways on a sheet to move between tabs */
let x=0,y=0;const ids=tabs.map(t=>t[0]);
[crate,side].forEach(el=>{el.addEventListener('touchstart',e=>{x=e.touches[0].clientX;y=e.touches[0].clientY},{passive:true});
 el.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-x,dy=e.changedTouches[0].clientY-y;if(!mq.matches||e.target.matches('input')||Math.abs(dx)<60||Math.abs(dx)<2*Math.abs(dy))return;
  const i=ids.indexOf(document.body.dataset.view)+(dx<0?1:-1);if(ids[i])show(ids[i])},{passive:true})});
/* desktop: split the cards into a left and a right column */
const right=document.createElement('aside');right.className='side right';document.body.append(right);
const cards=[...side.querySelectorAll(':scope>.card')],wide=matchMedia('(min-width:1200px)');
const toRight=c=>c.classList.contains('stats')||['Your playlists'].includes(c.querySelector('h4')?.textContent);
function columns(){cards.forEach(c=>(wide.matches&&toRight(c)?right:side).insertBefore(c,wide.matches&&toRight(c)?null:side.querySelector(':scope>.m-only')))}
wide.addEventListener('change',columns);columns();
function place(){if(mq.matches){crate.prepend(search,go);side.insertBefore(seg,vol);seg.classList.add('m-only');document.body.classList.remove('zen')}
 else{dock.prepend(search,go);dock.insertBefore(seg,$('speed'));seg.classList.remove('m-only')}
 panel(null);mark('player')}
mq.addEventListener('change',place);place();
/* slide a finger along the bar to move the highlight, release to open */
let sliding=false;const at=e=>Math.max(0,Math.min(tabs.length-1,Math.floor((e.clientX-8)/((innerWidth-16)/tabs.length))));
nav.addEventListener('pointerdown',e=>{sliding=true;nav.setPointerCapture(e.pointerId)});
nav.addEventListener('pointermove',e=>{if(sliding)nav.firstChild.style.transform=`translateX(${at(e)*100}%)`});
nav.addEventListener('pointerup',e=>{if(sliding){sliding=false;show(ids[at(e)])}});
nav.addEventListener('pointercancel',()=>{sliding=false;mark(document.body.dataset.view)});
/* welcome page navigation */
const w=document.querySelector('.welcome'),parts=[['Home','.hero'],['Features','.bento'],['Steps','.steps'],['Questions','details']].map(([t,s])=>[t,w.querySelector(s)]);
const wn=document.createElement('nav');wn.className='w-nav';wn.setAttribute('aria-label','Welcome sections');w.append(wn);
parts.forEach(([t,el])=>{const b=document.createElement('button');b.textContent=t;b.onclick=()=>el.scrollIntoView({behavior:'smooth',block:'center'});wn.append(b)});
const spy=()=>{let i=0;parts.forEach(([,el],n)=>{if(el.getBoundingClientRect().top<innerHeight*.55)i=n});if(w.scrollTop+w.clientHeight>=w.scrollHeight-4)i=parts.length-1;[...wn.children].forEach((b,n)=>b.classList.toggle('on',n===i))};
w.addEventListener('scroll',spy,{passive:true});spy();
})();
/* Playlists button in the bar, and a close button for the song results */
(()=>{document.querySelector('.dock .pl-btn').onclick=()=>library();
const x=document.createElement('button');x.type='button';x.className='chip panel-x';x.textContent='Close';x.onclick=()=>panel(null);$('crate').prepend(x)})();
/* hide the right-hand cards while the song or playlist panel is open (does not depend on CSS) */
(()=>{const panelEl=$('crate'),right=document.querySelector('.side.right'),update=()=>right.hidden=panelEl.classList.contains('on');
new MutationObserver(update).observe(panelEl,{attributes:true,attributeFilter:['class']});update()})();
/* keep the bar in step with the playlists page */
(()=>{const nav=document.querySelector('.m-nav'),mark=v=>{document.body.dataset.view=v;nav.querySelectorAll('button').forEach((b,i)=>{const on=b.dataset.view===v;on?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current');if(on)nav.firstChild.style.transform=`translateX(${i*100}%)`})};
addEventListener('plopen',()=>mark('pls'));addEventListener('plclose',()=>mark('player'))})();
