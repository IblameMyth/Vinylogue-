/* Studio kit: 36 components, 3 per reference. Written from scratch; Figma and Dribbble sets are generic patterns. */
(()=>{
const g=id=>document.getElementById(id),q=s=>document.querySelector(s);
const mk=(cls,html='',tag='div')=>{const e=document.createElement(tag);e.className=cls;e.innerHTML=html;return e};
const card=(cls,title,html)=>mk('card glass k '+cls,(title?`<h4>${title}</h4>`:'')+html,'section');
const press=id=>g(id).click(),playing=()=>g('play').textContent==='Pause';
const find=s=>{g('q').value=s;press('go')};
const enter=()=>{const w=q('.welcome');if(w&&!w.hidden)q('#w-skip').click()};
const read=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch{return d}};
const save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
const hr=new Date().getHours(),now=new Date();

/* dashboard */
const days=new Date(now.getFullYear(),now.getMonth()+1,0).getDate(),lead=new Date(now.getFullYear(),now.getMonth(),1).getDay();
const dash=mk('kit',
/* Godly: hero, call to action, footer */
card('s4 hero-k','',`<h2>Good ${hr<12?'morning':hr<17?'afternoon':'evening'}</h2><p class="type"></p>`)+
card('s2 cta','Drop the needle','<button class="liquid neon" data-a="start">Open the player</button>')+
/* Figma set: profile chip, mood chips, progress bar */
card('s2','', '<div class="who"><i>♪</i><b>Listener</b><small class="badge">Idle</small></div><div class="prog"><u></u></div><small>Track progress</small>')+
card('s4','Pick a mood','<div class="chips">'+['Romantic','Lo-fi','Jazz','90s hits','Party','Sufi'].map(m=>`<button class="chip" data-s="${m} songs">${m}</button>`).join('')+'</div>')+
/* Dribbble set: art card, waveform, day streak */
card('s2 art','Now on deck','<div class="disc"></div><p class="nt"></p>')+
card('s2','Waveform','<div class="wave">'+'<s></s>'.repeat(24)+'</div>')+
/* Shuffle: stat card, sliding tabs, empty state */
card('s2 stat','Day streak','<b class="num streak">0</b>')+
card('s3','Recently spun','<div class="tabs-k"><em></em><button data-t="0">List</button><button data-t="1">Stack</button></div><div class="recent-k"></div>')+
/* opensourceui: iPod, clock, calendar */
card('s3 ipod','','<div class="screen"><b class="nt"></b><span class="badge">Idle</span></div><div class="wheel"><button data-p="prev">⏮</button><button data-p="play">⏯</button><button data-p="next">⏭</button></div>')+
card('s2 clock','Clock','<div class="face"><i class="h"></i><i class="m"></i><i class="sec"></i></div>')+
card('s2 cal',now.toLocaleString('en',{month:'long'}),'<div>'+'<span></span>'.repeat(lead)+Array.from({length:days},(_,i)=>`<span class="${i+1===now.getDate()?'on':''}">${i+1}</span>`).join('')+'</div>')+
/* Magic UI: number ticker, marquee, ripple button */
card('s2 stat','Songs started','<b class="num plays">0</b>')+
card('s6 mq','',`<div><span>${'Kishore Kumar ♫ Lata Mangeshkar ♫ A.R. Rahman ♫ Arijit Singh ♫ '.repeat(2)}</span></div>`)+
/* Lapa: steps, FAQ (the bento grid itself is the third) */
card('s3','How it works','<ol><li>Search a song</li><li>Drop the needle</li><li>Save what you love</li></ol>')+
card('s3','Questions','<details><summary>Can I play my own files?</summary>Yes, use “Add from this device”.</details><details><summary>Where are saved songs?</summary>Open the Saved tab.</details>')+
card('s6 foot','','<small>Vinyl Room</small><button class="chip ripple-k" data-a="start">Start listening</button>'));
(q('.welcome .studio-grid')||q('.welcome .cta')).after(dash);

/* player */
const side=q('.side'),right=q('.side.right')||side,wide=matchMedia('(min-width:1200px)');
/* 60fps: progress ring, grind-style volume dial, blur title transition */
const ring=card('ringc spot','Listening','<div class="ring"><b>0%</b></div>');
const dial=card('dialc','Volume dial','<div class="dial" tabindex="0" role="slider" aria-label="Volume"><i></i></div>');
/* uiverse: equalizer loader, glass switch, neon button (above). Aceternity: spotlight, 3D tilt, moving border */
const eq=card('nowc moving tilt','','<div class="eq"><s></s><s></s><s></s><s></s><s></s></div><b class="nt"></b><label class="sw"><input type="checkbox"><i></i>Calm mode</label>');
/* Framer: liquid glass buttons, stacked cards, typewriter (above). 21st: magnifying dock, toast and badge */
const quick=card('tilt spot','Quick dock','<div class="mdock"><button class="liquid" data-p="shuffle">⤮</button><button class="liquid" data-p="fav">♡</button><button class="liquid" data-p="repeat">↻</button><button class="liquid" data-p="mute">M</button></div>');
const pop=mk('pop glass');document.body.append(pop);
const place=()=>{side.prepend(eq,ring);(wide.matches?right:side).prepend(dial,quick)};
wide.addEventListener('change',place);place();

document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
 if(b.dataset.p)press(b.dataset.p);
 if(b.dataset.s){enter();find(b.dataset.s)}
 if(b.dataset.a)enter();
 if(b.dataset.t){const t=+b.dataset.t;q('.tabs-k em').style.transform=`translateX(${t*100}%)`;q('.recent-k').classList.toggle('stack',!!t)}
 if(b.matches('.ripple-k,.liquid,.chip')){const r=b.getBoundingClientRect(),d=mk('wv','','span');d.style.left=e.clientX-r.left+'px';d.style.top=e.clientY-r.top+'px';b.append(d);setTimeout(()=>d.remove(),600)}});
document.addEventListener('pointermove',e=>{const c=e.target.closest?.('.card');if(!c)return;const r=c.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
 c.style.setProperty('--x',x+'px');c.style.setProperty('--y',y+'px');
 if(c.classList.contains('tilt'))c.style.transform=`perspective(600px) rotateY(${(x/r.width-.5)*8}deg) rotateX(${(.5-y/r.height)*8}deg)`});
document.addEventListener('pointerout',e=>{const c=e.target.closest?.('.tilt');if(c&&!c.contains(e.relatedTarget))c.style.transform=''});
eq.querySelector('input').onchange=e=>document.body.classList.toggle('calm',e.target.checked);

const d=dial.querySelector('.dial'),vol=g('vol');
const setVol=v=>{vol.value=Math.max(0,Math.min(1,v));vol.dispatchEvent(new Event('input'))};
d.onpointerdown=e=>{let y=e.clientY,v=+vol.value;d.setPointerCapture(e.pointerId);d.onpointermove=m=>setVol(v+(y-m.clientY)/150);d.onpointerup=()=>d.onpointermove=null};
d.onkeydown=e=>{const s={ArrowUp:.05,ArrowDown:-.05}[e.key];if(s){e.preventDefault();setVol(+vol.value+s)}};

const stats=read('kit',{plays:0,streak:0,day:'',recent:[]}),today=now.toDateString();
if(stats.day!==today){stats.streak=stats.day===new Date(Date.now()-864e5).toDateString()?stats.streak+1:1;stats.day=today;save('kit',stats)}
const tick=(sel,n)=>{const e=q(sel);let i=0;const t=setInterval(()=>{e.textContent=i;if(i++>=n)clearInterval(t)},Math.max(15,600/(n+1)))};
const drawRecent=()=>{const box=q('.recent-k');box.textContent=stats.recent.length?'':'Nothing yet. Play a song and it shows up here.';stats.recent.forEach(s=>{const b=mk('chip','','button');b.textContent=b.dataset.s=s;box.append(b)})};
let last='';
function changed(){const t=g('title').textContent;document.querySelectorAll('.nt').forEach(e=>{e.textContent=t;e.classList.remove('blur');void e.offsetWidth;e.classList.add('blur')});
 if(t!==last&&t!=='Pick a record'){last=t;stats.plays++;stats.recent=[t,...stats.recent.filter(x=>x!==t)].slice(0,4);save('kit',stats);tick('.plays',stats.plays);drawRecent();pop.textContent='Now playing: '+t;pop.classList.add('show');setTimeout(()=>pop.classList.remove('show'),2500)}}
new MutationObserver(changed).observe(g('title'),{childList:true,subtree:true,characterData:true});
changed();drawRecent();tick('.streak',stats.streak);tick('.plays',stats.plays);
const line='Your records are warm and ready.';let n=0;const ty=setInterval(()=>{q('.type').textContent=line.slice(0,++n);if(n>=line.length)clearInterval(ty)},45);
const sec=t=>t.split(':').reduce((a,b)=>a*60+ +b,0);
setInterval(()=>{const on=playing(),total=sec(g('t1').textContent),p=total?Math.round(sec(g('t0').textContent)/total*100):0,t=new Date();
 document.body.classList.toggle('spinning',on);document.querySelectorAll('.badge').forEach(e=>e.textContent=on?'Playing':'Idle');
 q('.ring').style.setProperty('--p',p);q('.ring b').textContent=p+'%';q('.prog u').style.width=p+'%';
 d.firstChild.style.transform=`rotate(${vol.value*270-135}deg)`;d.setAttribute('aria-valuenow',Math.round(vol.value*100));
 [['.h',t.getHours()*30+t.getMinutes()/2],['.m',t.getMinutes()*6],['.sec',t.getSeconds()*6]].forEach(([s,a])=>q('.face '+s).style.transform=`rotate(${a}deg)`)},500);
})();
