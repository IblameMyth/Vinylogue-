const toast=m=>{const t=$('toast');t.textContent=m;t.classList.add('on');clearTimeout(t.h);t.h=setTimeout(()=>t.classList.remove('on'),1800)};
const flip=id=>{const on=$(id).classList.toggle('on');toast($(id).getAttribute('aria-label')+(on?' on':' off'));return on};
$('shuffle').onclick=()=>flip('shuffle');$('repeat').onclick=()=>flip('repeat');
function step(d){if(!crate.length)return;let i=crate.indexOf(cur)+d;if($('shuffle').classList.contains('on')&&crate.length>1)do i=Math.floor(Math.random()*crate.length);while(crate[i]===cur);put(crate[(i+crate.length)%crate.length])}
next=()=>{if($('repeat').classList.contains('on')&&cur){P[cur.src].to(0);setPlay(true)}else step(1)};
$('next').onclick=()=>step(1);$('prev').onclick=()=>step(-1);
let before=.7;
const volume=v=>{$('vol').value=v;$('vol').dispatchEvent(new Event('input'))};
$('mute').onclick=()=>{const v=+$('vol').value;if(v){before=v;volume(0)}else volume(before)};
document.querySelectorAll('[data-rpm]').forEach(b=>b.onclick=()=>{if(+b.dataset.rpm!==rpm)$('speed').click()});
$('seek').oninput=e=>{if(!cur)return;const d=P[cur.src].pos()[1];if(d)P[cur.src].to(e.target.value/1000*d)};
$('clear').onclick=e=>{e.preventDefault();$('q').value='';$('q').focus()};
$('help').onclick=()=>$('keys').showModal();
/* saved songs */
let favs=[];try{favs=JSON.parse(store.get('fav'))||[]}catch{}
function drawFavs(){const box=$('favs');box.textContent=favs.length?'':'Tap ♡ under a song to save it here.';favs.forEach(f=>{const b=document.createElement('button');b.className='track';b.textContent=f[2]+', '+f[3];b.onclick=()=>{let t=crate.find(x=>x.id===f[1]);if(!t){addTrack(...f);t=crate[crate.length-1]}put(t)};box.append(b)})}
$('fav').onclick=()=>{if(cur?.src!=='youtube')return toast('Only searched songs can be saved');const i=favs.findIndex(f=>f[1]===cur.id);i<0?favs.push([cur.src,cur.id,cur.title,cur.artist]):favs.splice(i,1);store.set('fav',JSON.stringify(favs));drawFavs();toast(i<0?'Saved':'Removed')};
drawFavs();
document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{document.querySelectorAll('[data-tab]').forEach(x=>{x.classList.toggle('on',x===b);$(x.dataset.tab).hidden=x!==b})});
/* lens, glow, ripple */
const nav=document.querySelector('header'),lens=$('lens');
nav.querySelectorAll('button').forEach(b=>b.onpointerenter=()=>Object.assign(lens.style,{left:b.offsetLeft+'px',width:b.offsetWidth+'px',opacity:1}));nav.onpointerleave=()=>lens.style.opacity=0;
addEventListener('pointermove',e=>$('glow').style.transform=`translate(${e.clientX}px,${e.clientY}px)`);
addEventListener('pointerdown',e=>{const b=e.target.closest?.('button');if(!b)return;const r=b.getBoundingClientRect(),s=document.createElement('span');s.className='ripple';s.style.left=e.clientX-r.left+'px';s.style.top=e.clientY-r.top+'px';b.append(s);setTimeout(()=>s.remove(),500)});
addEventListener('keydown',e=>{if(e.target.matches('input')||e.ctrlKey||e.metaKey)return;const k=e.key.toLowerCase();
 if(k==='/'){e.preventDefault();$('q').focus()}else if(k==='?')$('keys').showModal();else if(k==='m')$('mute').click();else if(k==='s')$('shuffle').click();else if(k==='r')$('repeat').click();else if(cur&&k.startsWith('arrow'))P[cur.src].seek(k==='arrowright'?5:k==='arrowleft'?-5:0)});
/* loading skeletons */
new MutationObserver(()=>{if($('msg').textContent==='Searching…')$('list').innerHTML='<div class="skel"></div>'.repeat(5)}).observe($('msg'),{childList:true});
const clock=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
setInterval(()=>{const[p,d]=cur?P[cur.src].pos():[0,0];$('t0').textContent=clock(p);$('t1').textContent=clock(d);if(document.activeElement!==$('seek'))$('seek').value=d?p/d*1000:0;
 $('badge').textContent=playing?'Playing':cur?'Paused':'Stopped';$('badge').classList.toggle('live',playing);$('play').textContent=playing?'Pause':'Play';
 document.querySelectorAll('[data-rpm]').forEach(b=>b.classList.toggle('on',+b.dataset.rpm===rpm));
 $('mute').classList.toggle('on',!+$('vol').value);const saved=favs.some(f=>f[1]===cur?.id);$('fav').textContent=saved?'♥':'♡';$('fav').classList.toggle('on',saved);
 crate.forEach(t=>{t.el.classList.toggle('now',t===cur);t.el.classList.toggle('live',t===cur&&playing);if(t.src==='youtube')t.el.firstChild.style.setProperty('--art',`url(https://i.ytimg.com/vi/${t.id}/default.jpg)`)})},250);
/* closed lid makes the sound quieter */
setInterval(()=>{if(cur)P[cur.src].vol(Math.max(0,Math.min(1,$('vol').value*(.3+.7*lidAmt))))},80);
/* sign in */
const signIn=$('g').onclick;window.CONFIG.googleClientId||=store.get('gid')||'';
$('g').onclick=()=>{if(window.CONFIG.googleClientId)return signIn();$('origin').textContent=location.origin;loadScript('https://accounts.google.com/gsi/client').catch(()=>toast('Could not reach Google'));$('signin').showModal()};
$('gsave').onclick=()=>{const v=$('gid').value.trim();if(!v.endsWith('.apps.googleusercontent.com'))return toast('That is not a Client ID');window.CONFIG.googleClientId=v;store.set('gid',v);$('signin').close();signIn()};
$('gclose').onclick=()=>$('signin').close();
