/* Studio rail: real Uiverse elements, each isolated in its own shadow root */
const rail=document.createElement('aside');rail.id='rail';rail.className='glass';document.body.append(rail);
const syncs=[];
function uv(id,label,act,state,text,scale=1,wide){const box=document.createElement('div');box.className='cell'+(wide?' wide':'');const h=document.createElement('div');h.style.zoom=scale;const root=h.attachShadow({mode:'open'});root.innerHTML=UV[id];
 if(text){const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode())if(!n.parentNode.closest?.('style')&&n.textContent.trim().length>2){n.textContent=text}}
 const c=root.querySelector('input[type=checkbox]');
 if(act){if(c)c.onchange=act;else h.onclick=e=>{e.preventDefault();act()};h.tabIndex=0;h.onkeydown=e=>{if(e.key==='Enter')c?c.click():act()}}
 if(state&&c)syncs.push(()=>c.checked=state());
 const s=document.createElement('small');s.textContent=label;box.append(h,s);rail.append(box);return box}
const viz=[4,6,2,9,5].map(i=>uv(i,'Now playing',null,null,null,i===9?.45:.8,true));let v=0;
viz.forEach(b=>{b.title='Click for another visualiser';b.onclick=()=>v=(v+1)%viz.length});
uv(3,'Pulse',()=>$('play').click(),null,null,.45);
uv(12,'Power',()=>cur?setPlay(!playing):put(crate[0]),()=>playing,null,.55);
uv(15,'Lid closed',()=>$('lid').click(),()=>lidT<.5);
uv(17,'Top view',()=>$('view').click(),()=>topView,null,.8);
uv(11,'Shuffle',()=>$('shuffle').click(),()=>$('shuffle').classList.contains('on'));
uv(13,'45 rpm',()=>$('speed').click(),()=>rpm>40);
uv(22,'Library',()=>$('g').click(),null,'My playlists',.8,true);
uv(20,'Discover',()=>{if(crate.length)put(crate[Math.floor(Math.random()*crate.length)])},null,'Surprise me',.8,true).firstChild.shadowRoot.append(Object.assign(document.createElement('style'),{textContent:'*{color:#17151f!important}'}));
uv(18,'Skip',()=>$('next').click(),null,'Next',.7);
uv(21,'Back',()=>$('prev').click(),null,'Previous',.6);
uv(23,'Favourite',()=>$('fav').click(),null,'Save song',.6,true);
uv(24,'Repeat one',()=>$('repeat').click(),null,'Repeat',.6,true);
uv(33,'Find a song',null,null,null,.65,true).firstChild.shadowRoot.querySelector('input').onkeydown=e=>{if(e.key==='Enter'){$('q').value=e.target.value;search()}};
uv(41,'About',()=>$('keys').showModal(),null,'shortcuts',.9);
const busyBox=uv(0,'Searching',null,null,null,.8),idle=uv(7,'Standby',null,null,null,.8);
setInterval(()=>{syncs.forEach(f=>f());viz.forEach((b,i)=>{b.hidden=i!==v;b.style.opacity=playing?1:.35});busyBox.hidden=!/…/.test($('msg').textContent);idle.hidden=playing||!busyBox.hidden},200);
const sb=document.createElement('button');sb.textContent='Studio';sb.onclick=()=>rail.classList.toggle('show');$('help').before(sb);

/* Stage backdrop: neon halo, spectrum ring, floor grid, drifting records and meteors */
const bg=document.createElement('canvas');bg.id='bg';document.body.prepend(bg);const g=bg.getContext('2d');
const fit=()=>{bg.width=innerWidth;bg.height=innerHeight};addEventListener('resize',fit);fit();
const bits=Array.from({length:22},(_,i)=>({x:Math.random(),y:Math.random(),r:8+Math.random()*18,s:.01+Math.random()*.02,n:i%2}));
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;let energy=0,spin=0,before_t=0;
function draw(ms){const t=still?0:ms/1000,w=bg.width,h=bg.height,cx=w/2,cy=h*.48,R=Math.min(w*.34,h*.55),col=cur?.color||'#b45cff';
 energy+=((playing?1:.15)-energy)*.04;spin+=still?0:(t-before_t)*(.1+energy*.5);before_t=t;g.clearRect(0,0,w,h);g.globalCompositeOperation='lighter';
 const glow=g.createRadialGradient(cx,cy,0,cx,cy,R*1.5);glow.addColorStop(0,col+'55');glow.addColorStop(.5,'#5b2bd933');glow.addColorStop(1,'#0000');g.fillStyle=glow;g.fillRect(0,0,w,h);
 const con=g.createConicGradient(spin,cx,cy);['#ff4fc3','#7a5cff','#46d9ff','#ffc46b','#ff4fc3'].forEach((c,i)=>con.addColorStop(i/4,c));
 g.strokeStyle=con;for(let i=0;i<14;i++){g.globalAlpha=i%5?.13:.6;g.lineWidth=i%5?1:3;g.beginPath();g.arc(cx,cy,R*(.72+i*.045),0,6.284);g.stroke()}
 g.lineWidth=4;g.lineCap='round';g.globalAlpha=.75;for(let i=0;i<110;i++){const a=i/110*6.284+spin*.2,n=Math.abs(Math.sin(t*5+i*.7)*Math.sin(t*2.3+i*.23)),r=R*1.04,l=4+n*R*.26*energy;g.beginPath();g.moveTo(cx+Math.cos(a)*r,cy+Math.sin(a)*r);g.lineTo(cx+Math.cos(a)*(r+l),cy+Math.sin(a)*(r+l));g.stroke()}
 g.lineWidth=1;g.strokeStyle='#8f6bff';const top=h*.72;for(let i=0;i<14;i++){const k=((i+t*.4)%14)/14,y=top+k*k*(h-top);g.globalAlpha=k*.45;g.beginPath();g.moveTo(0,y);g.lineTo(w,y);g.stroke()}
 g.globalAlpha=.16;for(let i=-14;i<=14;i++){g.beginPath();g.moveTo(cx+i*w*.02,top);g.lineTo(cx+i*w*.14,h);g.stroke()}
 bits.forEach((b,i)=>{const y=((b.y-t*b.s)%1+1)%1*h,x=b.x*w+Math.sin(t+i)*14;g.globalAlpha=.35;g.fillStyle=g.strokeStyle=i%3?'#62dcff':'#ff7ad1';
  if(b.n){g.font=b.r*1.6+'px serif';g.fillText(i%4?'♪':'♫',x,y)}else for(const k of[1,.7,.45,.12]){g.beginPath();g.arc(x,y,b.r*k,0,6.284);g.stroke()}});
 for(let i=0;i<3;i++){const k=(t*.16+i*.37)%1,x=w*(.2+i*.33)+k*260,y=k*h*.6,l=g.createLinearGradient(x-90,y-60,x,y);l.addColorStop(0,'#0000');l.addColorStop(1,'#fff');g.globalAlpha=1-k;g.strokeStyle=l;g.beginPath();g.moveTo(x-90,y-60);g.lineTo(x,y);g.stroke()}
 g.globalAlpha=1;g.globalCompositeOperation='source-over';requestAnimationFrame(draw)}
requestAnimationFrame(draw);
