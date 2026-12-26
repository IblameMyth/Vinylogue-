/* Bottom tab bar and phone-only placement of search */
(()=>{
const mq=matchMedia('(max-width:760px)'),crate=$('crate'),dock=document.querySelector('.dock'),side=document.querySelector('.side');
const search=dock.querySelector('.search'),go=$('go');
const tabs=[['player','Player','<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.5"/>'],
 ['list','Songs','<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>'],
 ['favs','Saved','<path d="M12 20S4 15 4 9a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 6-8 11-8 11Z"/>'],
 ['more','More','<path d="M4 7h16M4 12h16M4 17h16"/>']];
const nav=document.createElement('nav');nav.className='m-nav';nav.setAttribute('aria-label','Main');
nav.innerHTML='<i aria-hidden="true"></i>'+tabs.map(([id,t,p])=>`<button data-view="${id}"><svg viewBox="0 0 24 24" aria-hidden="true">${p}</svg>${t}</button>`).join('');
document.body.append(nav);
function mark(view){document.body.dataset.view=view;
 nav.querySelectorAll('button').forEach((b,i)=>{const on=b.dataset.view===view;on?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current');if(on)nav.firstChild.style.transform=`translateX(${i*100}%)`})}
function show(view){const list=view==='list'||view==='favs';
 if(list)document.querySelector(`[data-tab=${view}]`).click();
 panel(list?'crate':null);mark(view)}
nav.onclick=e=>{const b=e.target.closest('button');if(b)show(b.dataset.view)};
/* follow the app when it opens or closes the song panel itself, or when the panel's own tabs are used */
const sync=()=>{if(crate.classList.contains('on'))mark(document.querySelector('[data-tab=favs]').classList.contains('on')?'favs':'list');else if(document.body.dataset.view!=='more')mark('player')};
new MutationObserver(sync).observe(crate,{attributes:true,attributeFilter:['class']});
crate.querySelector('.tabs').addEventListener('click',sync);
/* share button stays in the header; privacy link moves into More */
document.querySelectorAll('header button').forEach(b=>{if(b.textContent==='Share')b.classList.add('m-share')});
const link=document.createElement('a');link.className='m-only';link.href='privacy.html';link.textContent='Privacy policy';side.append(link);
function place(){if(mq.matches){crate.prepend(search,go);document.body.classList.remove('zen')}else dock.prepend(search,go);
 panel(null);mark('player')}
mq.addEventListener('change',place);place();
})();
