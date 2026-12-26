/* Welcome screen, account menu and extra cards */
(()=>{
const make=(tag,cls,html='',to=document.body)=>{const e=document.createElement(tag);e.className=cls;e.innerHTML=html;to.append(e);return e};
const w=make('div','welcome',`<div class="w-in">
<div class="hero"><div class="bigdisc"><span>VINYL</span></div></div>
<h1>Your music, on vinyl</h1><p class="lead">Spin <b id="rot">Bollywood classics</b> on a deck you can touch.</p>
<div class="cta"><button id="w-go" class="main glow">Sign in with Google</button><button id="w-skip">Continue without signing in</button></div><p id="w-msg" role="status"></p>
<div class="w-mq"><div>${'<span>Jazz ♫ Lo-fi ♫ Romantic ♫ Party ♫ 90s ♫ Retro ♫ </span>'.repeat(2)}</div></div>
<div class="bento">${[['◉','A real deck','Drop the needle, scratch the record and close the lid.'],['♫','Your playlists','Sign in, add your YouTube handle and play your playlists.'],['⌘','Quick commands','Press Ctrl K to search or control the player.'],['☾','Sleep timer','The music stops while you drift off.']].map(([i,t,d])=>`<section class="card glass"><i>${i}</i><h3>${t}</h3><p>${d}</p></section>`).join('')}</div>
<ol class="steps"><li>Sign in</li><li>Pick a record</li><li>Press start</li></ol>
<details class="card glass"><summary>Can Vinylogue change my playlists?</summary><p>No. It never gets access to your YouTube account. It only reads public and unlisted playlists.</p></details>
<details class="card glass"><summary>Do I have to sign in?</summary><p>No. You can search and play songs without it.</p></details>
<a href="privacy.html">Privacy policy</a></div>`);
const msg=w.querySelector('#w-msg'),enter=()=>{w.classList.add('gone');setTimeout(()=>w.hidden=true,500)},showWelcome=()=>{w.hidden=false;w.classList.remove('gone')};
let n=0;setInterval(()=>{const r=w.querySelector('#rot');r.textContent=['Bollywood classics','late night jazz','your own playlists','90s hits'][++n%4];r.classList.remove('gen');void r.offsetWidth;r.classList.add('gen')},2400);
w.querySelector('#w-skip').onclick=()=>{try{sessionStorage.setItem('guest',1)}catch{}enter()};
/* account */
const g=$('g'),menu=make('div','menu glass');menu.hidden=true;
function account(){const u=session?.user;g.textContent=u?u.name.split(' ')[0]:'Sign in';g.classList.toggle('me',!!u);g.style.setProperty('--pic',u?.pic?`url(${u.pic})`:'none')}
async function go(report){report('Waiting for Google…');try{const p=signIn();await p;report('');account();enter();toast('Signed in')}catch(e){report(e.message)}}
const goBtn=w.querySelector('#w-go'),skip=w.querySelector('#w-skip');
goBtn.onclick=()=>session?.user?enter():go(t=>msg.textContent=t);
const dashboard=()=>{showWelcome();w.scrollTop=0};
setInterval(()=>{const on=!!session?.user;goBtn.textContent=on?'Back to player':'Sign in with Google';skip.hidden=on},300);
g.onclick=e=>{e.stopPropagation();if(!session?.user)return go(t=>t&&toast(t));menu.hidden=!menu.hidden};
for(const[t,fn]of[['Dashboard',dashboard],['My playlists',library],['Refresh playlists',()=>go(t=>t&&toast(t))],['Sign out',()=>{signOut();account();showWelcome();toast('Signed out')}]])make('button','',t,menu).onclick=()=>{menu.hidden=true;fn()};
addEventListener('click',e=>{if(!menu.contains(e.target))menu.hidden=true});
/* greeting clock and tips carousel */
const side=document.querySelector('.side'),hi=make('section','card glass','<h4></h4><b class="clock"></b>',side),tips=make('section','card glass','<p></p><div class="dots"></div>',side);side.prepend(hi);
const clockTick=()=>{const d=new Date(),h=d.getHours();hi.firstChild.textContent=(h<12?'Good morning':h<17?'Good afternoon':'Good evening')+(session?.user?', '+session.user.name.split(' ')[0]:'');hi.lastChild.textContent=d.toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'})};clockTick();setInterval(clockTick,1000);
const T=['Drag the tonearm to jump through a song.','Press M to mute.','Tap the record to pause.','Save a song with the heart.'],dots=T.map((_,i)=>{const b=make('button','dot','',tips.lastChild);b.setAttribute('aria-label','Tip '+(i+1));b.onclick=()=>tip(i);return b});let at=0;
function tip(i){at=i;tips.firstChild.textContent=T[i];dots.forEach((d,j)=>d.classList.toggle('on',i===j))}tip(0);setInterval(()=>tip((at+1)%T.length),5000);
account();drawLibrary();
let guest;try{guest=sessionStorage.getItem('guest')}catch{}
if(session?.user||guest)w.hidden=true;
})();
