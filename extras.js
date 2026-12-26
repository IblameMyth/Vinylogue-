/* Music components, written in plain JS after common Magic UI / Aceternity patterns */
(()=>{
const make=(tag,cls,html='',to=document.body)=>{const e=document.createElement(tag);e.className=cls;e.innerHTML=html;to.append(e);return e};
const art=t=>t?.src==='youtube'?`url(https://i.ytimg.com/vi/${t.id}/hqdefault.jpg)`:`radial-gradient(circle,#fff3,${t?.color||'#7a5cff'} 70%)`;
const run=q=>{$('q').value=q;search()};
/* marquee */
const words='Put a record on ♫ Drag the record to scratch ♫ Press Ctrl K for commands ♫ Close the lid to soften the sound ♫ ';
const mq=make('div','marquee',`<div><span></span><span></span></div>`);const setMarquee=t=>mq.querySelectorAll('span').forEach(s=>s.textContent=t);setMarquee(words);
const side=make('aside','side');
const card=(cls,title,body='')=>make('section','card glass '+cls,(title?`<h4>${title}</h4>`:'')+body,side);
/* 3D tilt sleeve with sliding record, equaliser, progress ring */
const sleeve=card('sleeve','',`<div class="cover"><i class="disc2"></i><div class="img"></div><button class="ring" aria-label="Play or pause">▶</button></div><b class="s-title">No record yet</b><div class="eq">${'<i></i>'.repeat(18)}</div>`);
const q=s=>sleeve.querySelector(s);
q('.ring').onclick=()=>cur?setPlay(!playing):put(crate[0]);
q('.eq').querySelectorAll('i').forEach((b,i)=>b.style.animationDelay=-(i*37%11)/10+'s');
sleeve.onpointermove=e=>{const r=sleeve.getBoundingClientRect();sleeve.style.transform=`perspective(700px) rotateY(${(e.clientX-r.left-r.width/2)/18}deg) rotateX(${-(e.clientY-r.top-r.height/2)/24}deg)`};
sleeve.onpointerleave=()=>sleeve.style.transform='';
/* mood chips */
const moods=card('','Pick a mood','<div class="chips"></div>').lastChild;
for(const[n,s]of[['Bollywood classics','old hindi classics'],['Lo-fi','lofi chill'],['Romantic','romantic hits'],['Party','party hits'],['Jazz','jazz standards'],['90s','90s hits']])make('button','chip',n,moods).onclick=()=>run(s);
/* up next + recently played */
const up=card('','Up next','<button class="track"><span class="disc"></span><span><span></span><small></small></span></button>').lastChild;up.onclick=()=>$('next').click();
const stack=card('','Recently played','<div class="stack"></div>').lastChild,recent=[];
/* number tickers */
const stats=card('stats','','<div><b>0</b><small>records played</small></div><div><b>0</b><small>minutes listened</small></div>').querySelectorAll('b');
const tick=(el,to)=>{const from=+el.textContent;if(from!==to)el.textContent=from+Math.sign(to-from)};
/* accent swatches */
const sw=card('','Accent','<div class="chips"></div>').lastChild;
for(const c of['#ff7ad1','#62dcff','#ffc46b','#7cf29a','#a98bff']){const b=make('button','swatch','',sw);b.style.background=c;b.setAttribute('aria-label','Accent '+c);b.onclick=()=>{document.documentElement.style.setProperty('--hot',c);store.set('accent',c)}}
if(store.get('accent'))document.documentElement.style.setProperty('--hot',store.get('accent'));
/* sleep timer */
const sl=card('','Sleep timer','<div class="chips"></div>').lastChild;let sleepT;
for(const m of[0,15,30,60]){const b=make('button','chip'+(m?'':' on'),m?m+' min':'Off',sl);b.onclick=()=>{clearTimeout(sleepT);sl.querySelectorAll('.on').forEach(x=>x.classList.remove('on'));b.classList.add('on');if(m)sleepT=setTimeout(()=>playing&&setPlay(false),m*6e4);toast(m?`Stopping in ${m} minutes`:'Sleep timer off')}}
/* share and focus mode */
const top=document.querySelector('header');
const hb=(t,fn)=>{const b=make('button','',t,top);b.onclick=fn;return b};
hb('Share',()=>{if(cur?.src!=='youtube')return toast('Play a searched song first');navigator.clipboard.writeText('https://youtu.be/'+cur.id).then(()=>toast('Link copied'),()=>toast('Could not copy'))});
const focus=hb('Focus',()=>focus.textContent=document.body.classList.toggle('zen')?'Exit focus':'Focus');
/* command palette */
const pal=make('dialog','glass pal','<input placeholder="Type a command or a song" aria-label="Command"><div></div>'),inp=pal.firstChild,out=pal.lastChild;
const cmds=[['Play or pause',()=>$('play').click()],['Next song',()=>$('next').click()],['Shuffle',()=>$('shuffle').click()],['Open or close lid',()=>$('lid').click()],['Change view',()=>$('view').click()],['My playlists',()=>$('g').click()],['Focus mode',()=>focus.click()]];
function list(){const t=inp.value.trim();out.textContent='';const hit=cmds.filter(c=>c[0].toLowerCase().includes(t.toLowerCase()));if(t)hit.push([`Search for “${t}”`,()=>run(t)]);hit.forEach(([n,f])=>make('button','',n,out).onclick=()=>{pal.close();f()});hit.length&&(out.lastChild.title='')}
inp.oninput=list;inp.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();out.firstChild?.click()}};
pal.onclick=e=>e.target===pal&&pal.close();
const openPal=()=>{inp.value='';list();pal.showModal()};hb('⌘K',openPal);
addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();openPal()}});
/* border beam, shimmer, dock magnify, spotlight */
const dock=document.querySelector('.dock');make('i','beam','',dock);$('go').classList.add('shimmer');
dock.onpointermove=e=>dock.querySelectorAll(':scope>button').forEach(b=>{const r=b.getBoundingClientRect(),d=Math.abs(e.clientX-r.left-r.width/2);b.style.transform=`scale(${1+Math.max(0,1-d/90)*.18})`});
dock.onpointerleave=()=>dock.querySelectorAll(':scope>button').forEach(b=>b.style.transform='');
addEventListener('pointermove',e=>{const c=e.target.closest?.('.card,.track');if(!c)return;const r=c.getBoundingClientRect();c.style.setProperty('--x',e.clientX-r.left+'px');c.style.setProperty('--y',e.clientY-r.top+'px')});
/* typewriter placeholder */
const ideas=['Kajra Re','Attention Charlie Puth','Die With A Smile','paste a YouTube link'];let w=0,n=0;
setInterval(()=>{const s=ideas[w%ideas.length];$('q').placeholder='Search '+s.slice(0,++n);if(n>s.length+14){n=0;w++}},110);
/* floating hearts and click sparks */
const burst=(x,y,ch)=>{for(let i=0;i<8;i++){const s=make('span','spark',ch);s.style.left=x+'px';s.style.top=y+'px';s.style.setProperty('--dx',Math.cos(i*.785)*50+'px');s.style.setProperty('--dy',Math.sin(i*.785)*50+'px');setTimeout(()=>s.remove(),700)}};
addEventListener('click',e=>{if(e.target.id==='fav')burst(e.clientX,e.clientY,'♥');else if(e.target.tagName==='CANVAS')burst(e.clientX,e.clientY,'♪')});
/* keep in step with the player */
let last,played=0,secs=0;
setInterval(()=>{if(playing)secs+=.5;const[p,d]=cur?P[cur.src].pos():[0,0];
 sleeve.classList.toggle('live',playing);q('.ring').textContent=playing?'❚❚':'▶';q('.ring').style.setProperty('--p',(d?p/d*100:0)+'%');
 if(cur&&cur!==last){last=cur;played++;q('.img').style.backgroundImage=art(cur);setMarquee(`Now spinning: ${cur.title} by ${cur.artist} ♫ `.repeat(3));
  const t=q('.s-title');t.textContent=cur.title;t.classList.remove('gen');void t.offsetWidth;t.classList.add('gen');
  const i=recent.indexOf(cur);if(i>=0)recent.splice(i,1);recent.unshift(cur);recent.length=Math.min(recent.length,5);stack.textContent='';recent.forEach(r=>{const b=make('button','av','',stack);b.style.backgroundImage=art(r);b.title=r.title;b.onclick=()=>put(r)})}
 const nx=crate[(crate.indexOf(cur)+1)%crate.length];if(nx){up.querySelector('.disc').style.setProperty('--art',art(nx));const s=up.lastChild.children;s[0].textContent=nx.title;s[1].textContent=nx.artist}
 tick(stats[0],played);tick(stats[1],Math.floor(secs/60))},500);
})();
