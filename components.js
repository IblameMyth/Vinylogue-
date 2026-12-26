/* How-to guide and welcome page components */
(()=>{
const w=document.querySelector('.welcome'),inner=w.querySelector('.w-in');
const el=(tag,cls,html='')=>{const e=document.createElement(tag);e.className=cls;e.innerHTML=html;return e};
const q=(s,r=w)=>r.querySelector(s),all=(s,r=w)=>[...r.querySelectorAll(s)];
const before=(node,ref)=>inner.insertBefore(node,q(ref));

/* guide dialog: tabs, stepper, progress, copy button, link checker */
const G={
 'Your public playlists':[['Find your handle','On YouTube, tap your profile picture. Your @handle is under your name.'],['Make playlists public','Open a playlist, edit it and set Visibility to Public.'],['Sign in here','Use “Sign in with Google”, then open Playlists.'],['Add your handle','Type @yourhandle and press Add. Tap a playlist to play it.']],
 'One playlist link':[['Set visibility','Open the playlist on YouTube and set it to Public or Unlisted.'],['Copy the link','Press Share, then Copy. The link contains “list=”.'],['Sign in here','Use “Sign in with Google”, then open Playlists.'],['Paste and add','Paste the link, press Add, then tap the playlist.']],
 'Just one song':[['Copy the video link','Press Share on any YouTube video, then Copy.'],['Paste in search','Put it in the search box. No sign-in needed.'],['Press Search','The record drops and the song starts.']]};
const d=el('dialog','guide glass',`<div class="g-top"><h2>How to use</h2><button class="chip" data-close>Close</button></div>
<div class="g-tabs" role="tablist">${Object.keys(G).map(k=>`<button role="tab">${k}</button>`).join('')}</div>
<div class="g-bar"><i></i></div><ol class="g-steps"></ol>
<div class="g-nav"><button class="chip" data-back>Back</button><button class="main" data-next>Next step</button></div>
<div class="g-check"><label for="g-in">Check your link or handle</label><div><input id="g-in" placeholder="@yourhandle or a playlist link" autocomplete="off"><button class="chip" data-use>Use it</button></div><p class="g-badge" role="status">Paste something to check it.</p><button class="chip" data-copy>Copy an example link</button></div>
<p class="g-alert">Private playlists, Liked videos, Watch later and YouTube Mixes can’t be imported.</p>`);
document.body.append(d);
let tab=0,at=0;
const tabs=all('[role=tab]',d),ol=q('.g-steps',d),input=q('#g-in',d),badge=q('.g-badge',d);
function draw(){const s=Object.values(G)[tab];
 tabs.forEach((b,i)=>{b.classList.toggle('on',i===tab);b.setAttribute('aria-selected',i===tab)});
 ol.innerHTML=s.map(([t,x],i)=>`<li class="${i<at?'done':i===at?'now':''}" tabindex="0"><b>${t}</b><span>${x}</span></li>`).join('');
 all('li',ol).forEach((li,i)=>li.onclick=()=>{at=i;draw()});
 q('.g-bar i',d).style.width=(at+1)/s.length*100+'%';
 q('[data-back]',d).disabled=!at;q('[data-next]',d).textContent=at===s.length-1?'Done':'Next step'}
tabs.forEach((b,i)=>b.onclick=()=>{tab=i;at=0;draw()});
q('[data-back]',d).onclick=()=>{at--;draw()};
q('[data-next]',d).onclick=()=>{if(at===Object.values(G)[tab].length-1)return d.close();at++;draw()};
q('[data-close]',d).onclick=()=>d.close();d.onclick=e=>e.target===d&&d.close();
function check(v){
 if(!v)return['','Paste something to check it.'];
 const list=v.match(/[?&]list=([\w-]+)/);
 if(list)return/^(RD|LL|WL)/.test(list[1])?['bad','Mixes, Liked videos and Watch later can’t be imported.']:['ok','Playlist link. It works if the playlist is public or unlisted.'];
 if(/^(?:.*youtube\.com\/)?@[^/?\s]+/.test(v))return['ok','Handle. Your public playlists will be listed.'];
 if(/(v=|youtu\.be\/|shorts\/)[\w-]{11}/.test(v))return['warn','That is a single video. Paste it in the search box instead.'];
 return['bad','Not recognised. Use an @handle or a link containing “list=”.']}
input.oninput=()=>{const[c,t]=check(input.value.trim());badge.className='g-badge '+c;badge.textContent=t};
q('[data-use]',d).onclick=()=>{const v=input.value.trim();if(check(v)[0]!=='ok'){badge.className='g-badge bad';badge.textContent=check(v)[1];return}
 d.close();if(!session?.user){q('#w-msg').textContent='Sign in first, then paste it in Playlists.';q('#w-go').click();return}
 w.hidden=true;openPlaylists();const f=document.querySelector('.pl-add input');if(f)f.value=v};
q('[data-copy]',d).onclick=e=>navigator.clipboard?.writeText('https://www.youtube.com/playlist?list=YOUR_PLAYLIST_ID').then(()=>e.target.textContent='Copied',()=>e.target.textContent='Could not copy');
const open=()=>{at=0;draw();d.showModal()};
const how=(cls,to)=>{const b=el('button',cls,'How to use');b.type='button';b.onclick=open;to.append(b)};
how('how',q('.cta'));how('chip',document.querySelector('.pl-head'));

/* announcement pill, orbiting notes, scroll progress, back to top */
const pill=el('button','pill','Bring your YouTube playlists. See how');pill.onclick=open;before(pill,'.hero');
q('.hero').append(el('div','orbit','<span>♪</span><span>♫</span><span>♩</span>'));
const prog=el('div','s-prog'),up=el('button','to-top','↑');up.setAttribute('aria-label','Back to top');up.hidden=true;w.prepend(prog);w.append(up);
up.onclick=()=>w.scrollTo({top:0,behavior:'smooth'});
w.addEventListener('scroll',()=>{prog.style.width=w.scrollTop/(w.scrollHeight-w.clientHeight||1)*100+'%';up.hidden=w.scrollTop<400},{passive:true});

/* flow beam, flip cards, tilt preview */
const sec=(cls,title,body)=>el('section','sec '+cls,`<h2>${title}</h2>${body}`);
before(sec('flow','From YouTube to the turntable','<div class="beam-row"><b>YouTube</b><i></i><b>Your link</b><i></i><b>The deck</b></div>'),'.bento');
before(sec('flips','What can I import?',`<div class="grid">${[['Public playlist','Yes. Add your handle or its link.'],['Unlisted playlist','Yes. Paste its link.'],['Private playlist','No. Change it to Unlisted first.']].map(([a,b])=>`<button class="flip" aria-pressed="false"><span><em>${a}</em><em>${b}</em></span></button>`).join('')}</div>`),'.steps');
all('.flip').forEach(b=>b.onclick=()=>b.setAttribute('aria-pressed',b.classList.toggle('turn')));
const tilt=sec('tilt','How a playlist looks here','<div class="mock glass"><i></i><b>Road trip</b><small>24 songs</small></div>');before(tilt,'.steps');
const m=q('.mock',tilt);m.onpointermove=e=>{const r=m.getBoundingClientRect();m.style.transform=`perspective(600px) rotateY(${(e.clientX-r.left-r.width/2)/8}deg) rotateX(${(r.height/2-e.clientY+r.top)/8}deg)`};m.onpointerleave=()=>m.style.transform='';

/* guest table, try-a-song chips, shortcut keys, accent picker, equaliser, call to action */
before(sec('table','With or without sign-in',`<table class="glass"><tr><th></th><th>Guest</th><th>Signed in</th></tr>${[['Search and play','✓','✓'],['Save songs on this device','✓','✓'],['Import playlists','–','✓']].map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</table>`),'.steps');
const tries=sec('tries','Try a song now',`<div class="row">${['Kajra Re','Die With A Smile','Old hindi classics','Lofi chill'].map(t=>`<button class="chip">${t}</button>`).join('')}</div>`);before(tries,'.steps');
all('.chip',tries).forEach(b=>b.onclick=()=>{q('#w-skip').click();$('q').value=b.textContent;search(true)});
before(sec('kbds','Keyboard shortcuts',`<div class="row">${[['Space','Play'],['/','Search'],['Ctrl K','Commands'],['M','Mute'],['S','Shuffle']].map(([k,t])=>`<span><kbd>${k}</kbd> ${t}</span>`).join('')}</div>`),'.steps');
const pick=sec('accent','Pick your colour',`<div class="row">${[['Pink','#ff7ad1','#62dcff'],['Gold','#ffc857','#ff7a59'],['Mint','#5df2b0','#62a8ff'],['Violet','#b79bff','#ff8fd8']].map(([n,a,b])=>`<button class="sw-c" aria-label="${n}" data-a="${a}" data-b="${b}" style="background:linear-gradient(135deg,${a},${b})"></button>`).join('')}</div>`);before(pick,'.steps');
const paint=(a,b)=>{document.documentElement.style.setProperty('--hot',a);document.documentElement.style.setProperty('--cool',b)};
all('.sw-c').forEach(b=>b.onclick=()=>{paint(b.dataset.a,b.dataset.b);store.set('accent',b.dataset.a+','+b.dataset.b)});
const saved=store.get('accent');if(saved)paint(...saved.split(','));
before(el('div','wave','<i></i>'.repeat(32)),'.steps');all('.wave i').forEach((b,i)=>b.style.animationDelay=-(i*37%13)/10+'s');
before(el('section','banner','<h2>Ready to spin your playlist?</h2><button class="main">Show me how</button>'),'details');
q('.banner button').onclick=open;
})();
