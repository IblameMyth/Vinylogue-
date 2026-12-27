/* ===== config.js ===== */
// YouTube Data API key. Restrict it in Google Cloud to your website address.
window.CONFIG = {
  youtubeApiKey: 'AIzaSyBQXWQmAMciat_1-H0YkHE5jOriyJv1_R4',
  // Paste the firebaseConfig from Firebase console > Project settings > Your apps
  firebase: { apiKey: 'AIzaSyAmHRC-kv7XiMCGyziwtZ1kztwTkufgbKo', authDomain: 'vinylogue-3db4e.firebaseapp.com', projectId: 'vinylogue-3db4e', storageBucket: 'vinylogue-3db4e.firebasestorage.app', messagingSenderId: '892446610705', appId: '1:892446610705:web:52040ecb1c5b39ea7f28b0' }
};

;
/* ===== bundle.js ===== */
/* ===== app.js ===== */
const $=id=>document.getElementById(id), say=t=>{$('msg').textContent=t;if(t)$('artist').textContent=t};
const store={get:k=>{try{return localStorage.getItem(k)}catch{return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch{}}};
const colors=['#d9a441','#2f7d77','#b8423a','#5566c0','#8a5a9e'];
let crate=[],cur=null,playing=false,rpm=33,busy=null;

/* 3D scene */
/* phones and touch screens get a lighter drawing load */
const LITE=matchMedia('(max-width:760px),(pointer:coarse)').matches;
const R=new THREE.WebGLRenderer({antialias:true,alpha:true});
R.setPixelRatio(Math.min(devicePixelRatio,2));R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
R.domElement.id='deck';document.body.prepend(R.domElement);
const S=new THREE.Scene(),C=new THREE.PerspectiveCamera(35,1,.1,100);
S.add(new THREE.HemisphereLight(0xffffff,0x44403c,.85));
const sun=new THREE.DirectionalLight(0xffffff,.8);sun.position.set(-4,9,5);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);S.add(sun);
for(const[c,x]of[[0xff5fc8,-7],[0x46d9ff,7]]){const l=new THREE.PointLight(c,1.1,20);l.position.set(x,2,1);S.add(l)}
const mat=(color,roughness=.5,metalness=0,o={})=>new THREE.MeshStandardMaterial({color,roughness,metalness,...o});
const metal=mat(0xdfe2e6,.24,.9),black=mat(0x151515,.4,.2);
function add(geo,m,x=0,y=0,z=0,p=S){const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p.add(o);return o}
const cyl=(r,h)=>new THREE.CylinderGeometry(r,r,h,64), box=(w,h,d)=>new THREE.BoxGeometry(w,h,d);
function canvasTex(draw){const c=document.createElement('canvas');c.width=c.height=512;draw(c.getContext('2d'));return new THREE.CanvasTexture(c)}
const shape=new THREE.Shape(),W=4.2,H=3.1,r=.45;
shape.moveTo(-W+r,-H);shape.lineTo(W-r,-H);shape.quadraticCurveTo(W,-H,W,-H+r);shape.lineTo(W,H-r);shape.quadraticCurveTo(W,H,W-r,H);shape.lineTo(-W+r,H);shape.quadraticCurveTo(-W,H,-W,H-r);shape.lineTo(-W,-H+r);shape.quadraticCurveTo(-W,-H,-W+r,-H);
const bodyGeo=new THREE.ExtrudeGeometry(shape,{depth:.55,bevelEnabled:true,bevelSize:.08,bevelThickness:.08,curveSegments:12});bodyGeo.rotateX(-Math.PI/2);
add(bodyGeo,new THREE.MeshPhysicalMaterial({color:0x17161d,metalness:.7,roughness:.18,clearcoat:1,envMapIntensity:.8}),0,-.63,0);
const keys=[];
function print(text,x,z,w=1){const c=document.createElement('canvas');c.width=256;c.height=64;const g=c.getContext('2d');g.fillStyle='#e9d9c8';g.font='600 34px sans-serif';g.textAlign='center';g.fillText(text,128,44);const m=add(new THREE.PlaneGeometry(w,w/4),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),transparent:true}),x,.012,z);m.rotation.x=-Math.PI/2;m.castShadow=false}
for(const[act,x,r,t]of[['play',-3.55,.34,'START  STOP'],['33',1.8,.2,'33'],['45',2.5,.2,'45']]){const big=act==='play';add(box(big?1.02:.54,.06,big?.62:.46),black,x,.03,2.55);const k=add(box(big?.92:.44,.14,big?.52:.36),metal.clone(),x,.11,2.55);k.userData.act=act;keys.push(k);print(t,x,2.98,act==='play'?1.3:1)}
const env=new THREE.Scene();env.background=new THREE.Color(0x8a8a8a);
for(const[x,y,z,w]of[[0,8,0,9],[-8,3,2,4],[8,2,-3,5]]){const q=new THREE.Mesh(new THREE.PlaneGeometry(w,w),new THREE.MeshBasicMaterial({color:0xffffff,side:2}));q.position.set(x,y,z);q.lookAt(0,0,0);env.add(q)}
S.environment=new THREE.PMREMGenerator(R).fromScene(env,.04).texture;
for(const x of[-3.5,3.5])for(const z of[-2.4,2.4]){add(cyl(.42,.22),metal,x,-.74,z);add(cyl(.36,.14),black,x,-.91,z)}
const floor=add(new THREE.PlaneGeometry(60,60),new THREE.ShadowMaterial({opacity:.45}),0,-1,0);floor.rotation.x=-Math.PI/2;
const ring=(r,t,m,x,y,z,p=S)=>{const o=add(new THREE.TorusGeometry(r,t,8,96),m,x,y,z,p);o.rotation.x=Math.PI/2;return o};
add(cyl(2.82,.06),black,-1,.03,0);add(cyl(2.75,.18),metal,-1,.14,0);ring(2.73,.025,metal,-1,.23,0);
for(let i=0;i<120;i++){const a=i/120*6.283;add(box(.035,.07,.035),metal,-1+Math.cos(a)*2.765,.13,Math.sin(a)*2.765).rotation.y=-a}
add(cyl(2.66,.03),mat(0x222222,.95),-1,.235,0);
const record=new THREE.Group();record.position.set(-1,.29,0);S.add(record);
const grooves=canvasTex(g=>{g.fillStyle='#0c0c0d';g.fillRect(0,0,512,512);for(let r=95;r<250;r+=1.6){const gap=[138,181,219].some(b=>Math.abs(r-b)<2.5);g.strokeStyle=gap?'#050505':`rgba(255,255,255,${.04+Math.random()*.09})`;g.lineWidth=gap?3:.7;g.beginPath();g.arc(256,256,r,0,6.3);g.stroke()}
 for(const a of[.5,3.64]){const l=g.createRadialGradient(256,256,95,256,256,250);l.addColorStop(0,'#fff0');l.addColorStop(.5,'#ffffff24');l.addColorStop(1,'#fff0');g.fillStyle=l;g.beginPath();g.moveTo(256,256);g.arc(256,256,250,a,a+.45);g.fill()}});
grooves.anisotropy=8;
add(cyl(2.6,.07),black,0,0,0,record);
const face=add(new THREE.CircleGeometry(2.58,96),mat(0xffffff,.32,.35,{map:grooves}),0,.037,0,record);face.rotation.x=-Math.PI/2;
ring(2.6,.022,black,0,.02,0,record);
const labelMat=mat(0xffffff,.8,0,{envMapIntensity:.15});
add(cyl(.9,.02),labelMat,0,.047,0,record);
add(cyl(.07,.3),metal,-1,.45,0);
function paintLabel(t){labelMat.map&&labelMat.map.dispose();labelMat.map=canvasTex(g=>{g.fillStyle=t.color;g.fillRect(0,0,512,512);g.strokeStyle='#ffffffaa';g.lineWidth=3;for(const r of[232,214]){g.beginPath();g.arc(256,256,r,0,6.3);g.stroke()}g.fillStyle='#fff';g.textAlign='center';g.font='600 40px sans-serif';g.fillText(t.title.slice(0,18),256,140);g.font='26px sans-serif';g.fillText(t.artist.slice(0,24),256,378);g.fillText('Side A',120,265);g.fillText('33 rpm',392,265)});labelMat.needsUpdate=true}
paintLabel({color:'#c99a4a',title:'Vinylogue',artist:'Long playing record'});
add(cyl(.72,.14),black,2.9,.07,-1.7);add(cyl(.6,.3),metal,2.9,.25,-1.7);ring(.66,.05,metal,2.9,.16,-1.7);ring(.3,.06,metal,2.9,.62,-1.7);
const arm=new THREE.Group();arm.position.set(2.9,.66,-1.7);S.add(arm);
const path=new THREE.CatmullRomCurve3([[0,0,-.5],[0,0,0],[0,0,1.4],[.16,0,2.3],[.02,-.03,2.95],[-.12,-.08,3.25]].map(p=>new THREE.Vector3(...p)));
add(new THREE.TubeGeometry(path,64,.065,16),metal,0,0,0,arm);
const along=(r,h,z,m)=>{const o=add(cyl(r,h),m,0,0,z,arm);o.rotation.x=Math.PI/2;return o};
along(.3,.42,-.66,metal);along(.31,.07,-.52,black);along(.22,.12,-.95,black);along(.1,.2,3.0,black);
const head=new THREE.Group();head.position.set(-.16,-.08,3.45);head.rotation.y=-.35;arm.add(head);
add(box(.28,.07,.55),metal,0,0,0,head);add(box(.22,.14,.34),black,0,-.1,.05,head);add(cyl(.015,.14),mat(0xc0392b,.4),0,-.21,.18,head);add(box(.22,.025,.05),metal,.22,.02,.2,head);
add(cyl(.05,.5),black,3.55,.25,.35);add(box(.22,.1,.12),metal,3.55,.52,.35);
for(const[z,n,act]of[[.9,'NEXT','next'],[1.7,'MUTE','mute']]){add(cyl(.3,.06),black,3.5,.03,z);const kn=add(cyl(.25,.26),metal,3.5,.17,z);kn.userData.act=act;keys.push(kn);add(box(.04,.02,.18),black,3.5,.31,z-.12);print(n,3.5,z+.45,.8)}
add(cyl(.07,.04),new THREE.MeshBasicMaterial({color:0xff5533}),3.5,.02,2.55);print('VINYLOGUE',.2,2.9,1.8);
const lid=new THREE.Group();lid.position.set(0,.05,-3.1);S.add(lid);
const acrylic=new THREE.MeshStandardMaterial({color:0xddeeff,transparent:true,opacity:.05,roughness:.05,envMapIntensity:.1,depthWrite:false});
for(const[w,h,d,x,y,z]of[[8.4,.04,6.2,0,1.3,3.1],[8.4,1.3,.04,0,.65,0],[8.4,1.3,.04,0,.65,6.2],[.04,1.3,6.2,-4.2,.65,3.1],[.04,1.3,6.2,4.2,.65,3.1]]){const m=add(box(w,h,d),acrylic,x,y,z,lid);m.castShadow=false;m.add(new THREE.LineSegments(new THREE.EdgesGeometry(m.geometry),new THREE.LineBasicMaterial({color:0x9aa4ad,transparent:true,opacity:.5})))}

/* Fine detail */
const gold=mat(0xd9a441,.25,.9),glowMat=c=>new THREE.MeshBasicMaterial({color:c});
const strobe=new THREE.Group();strobe.position.set(-1,0,0);S.add(strobe);
const dot=new THREE.SphereGeometry(.022,8,8),orange=glowMat(0xff7a3d);
for(let i=0;i<96;i++){const a=i/96*6.283;add(dot,orange,Math.cos(a)*2.85,.07,Math.sin(a)*2.85,strobe).castShadow=false}

const rim=new THREE.CatmullRomCurve3(shape.getSpacedPoints(120).slice(0,-1).map(p=>new THREE.Vector3(p.x*1.012,.02,-p.y*1.016)),true);
add(new THREE.TubeGeometry(rim,240,.022,8,true),glowMat(0xb9a6ff));
for(const x of[-3.95,3.95])for(const z of[-2.85,2.85]){add(cyl(.09,.04),metal,x,.02,z);add(box(.11,.01,.02),black,x,.045,z)}
function knob(x,z,r,m=black){add(cyl(r,.2),m,x,.1,z);for(let i=0;i<28;i++){const a=i/28*6.283;add(box(.025,.2,.025),metal,x+Math.cos(a)*r,.1,z+Math.sin(a)*r)}}
knob(2.05,-.75,.22);print('ANTI SKATE',2.1,-.35,1);
knob(-3.7,1.75,.27,mat(0xc0392b,.3,.5));print('POWER',-3.6,2.12,.8);
add(cyl(.11,.1),gold,-3.75,.05,1.05);add(cyl(.05,.06),glowMat(0xfff1c4),-3.75,.12,1.05);
add(box(.2,.05,.42),gold,.02,.06,0,head);
print('VR-1',2.2,1.95,1);
const lcd=document.createElement('canvas');lcd.width=256;lcd.height=128;const lcdTex=new THREE.CanvasTexture(lcd);
add(box(1.08,.06,.6),black,2.4,.03,1.3);const scr=add(new THREE.PlaneGeometry(.98,.5),new THREE.MeshBasicMaterial({map:lcdTex}),2.4,.065,1.3);scr.rotation.x=-Math.PI/2;
add(box(.09,.03,2),black,3.98,.02,1.45);const fader=add(box(.3,.18,.16),gold,3.98,.12,1);print('VOL',3.95,2.72,.6);
let shown=0;function detail(dt){if(playing)strobe.rotation.y-=dt*rpm/60*6.283;fader.position.z=2.35-1.8*$('vol').value;
 keys.forEach(k=>{if(k.userData.act===String(rpm))k.material.color.set(0xd9a441);else if(+k.userData.act)k.material.color.set(0xdfe2e6)});
 if(shown!==rpm){shown=rpm;const g=lcd.getContext('2d');g.fillStyle='#041014';g.fillRect(0,0,256,128);g.fillStyle='#62dcff';g.textAlign='center';g.font='600 76px monospace';g.fillText(rpm,128,82);g.font='24px monospace';g.fillText('RPM',128,114);lcdTex.needsUpdate=true}}

/* Camera: drag to orbit, drag the record to scratch */
let yaw=0,pitch=innerWidth<=760?1.1:.72,topView=false,lidUsed=false,lidOpen=false,drag=null;
const ray=new THREE.Raycaster(),ndc=new THREE.Vector2();
function onRecord(e){const r=R.domElement.getBoundingClientRect();ndc.set((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2);ray.setFromCamera(ndc,C);return record.visible&&ray.intersectObject(record,true).length}
const angle=e=>{const v=record.position.clone().project(C);const r=R.domElement.getBoundingClientRect();return Math.atan2(e.clientY-r.top-(1-v.y)*r.height/2,e.clientX-r.left-(v.x+1)*r.width/2)};
/* Movable parts: lid handle, tonearm, keys, record */
const tab=add(box(1.6,.2,.3),metal,0,.1,6.32,lid);
let lidT=1,lidAmt=1,parked=true,armDrag=0;
const hit=o=>ray.intersectObject(o,true).length;
const plane=new THREE.Plane(new THREE.Vector3(0,1,0),-.66),pt=new THREE.Vector3();
function armAngle(e){onRecord(e);if(!ray.ray.intersectPlane(plane,pt))return 0;return Math.max(-.95,Math.min(0,Math.atan2(pt.x-2.9,pt.z+1.7)))}
R.domElement.onpointerdown=e=>{R.domElement.setPointerCapture(e.pointerId);onRecord(e);
 const base={x:e.clientX,y:e.clientY,x0:e.clientX,y0:e.clientY,sec:0};
 if(hit(fader)){drag={...base,type:'fader'};return}
 if(lid.visible&&hit(tab)){drag={...base,type:'lid'};return}
 if(hit(window.armView||arm)){armDrag=arm.rotation.y;drag={...base,type:'arm'};return}
 const k=ray.intersectObjects(keys)[0];if(k){const a=k.object.userData.act;if(a==='play')cur?setPlay(!playing):crate[0]&&put(crate[0]);else if(a==='next')$('next').click();else if(a==='mute')$('mute').click();else if(+a!==rpm)$('speed').click();k.object.position.y-=.05;setTimeout(()=>k.object.position.y+=.05,120);return}
 drag={...base,type:onRecord(e)?'record':'orbit',a:angle(e)}};
R.domElement.onpointermove=e=>{if(!drag)return;
 if(drag.type==='fader'){$('vol').value=+$('vol').value-(e.clientY-drag.y)/150;$('vol').dispatchEvent(new Event('input'))}
 else if(drag.type==='lid')lidT=Math.max(0,Math.min(1,lidT-(e.clientY-drag.y)/220));
 else if(drag.type==='arm')armDrag=armAngle(e);
 else if(drag.type==='record'){const a=angle(e),d=Math.atan2(Math.sin(a-drag.a),Math.cos(a-drag.a));drag.a=a;record.rotation.y-=d;drag.sec+=d/6.28*1.8}
 else{yaw-=(e.clientX-drag.x)*.006;pitch=Math.min(1.5,Math.max(.3,pitch+(e.clientY-drag.y)*.005))}
 drag.x=e.clientX;drag.y=e.clientY};
async function dropArm(tap){
 if(tap){if(parked){armDrag=-.5;return dropArm(false)}return setPlay(!playing)}
 if(armDrag>-.4){await setPlay(false);if(cur)P[cur.src].to(0);parked=true;return}
 const at=Math.max(0,Math.min(.98,(-.5-armDrag)/.45));
 if(!cur)await put(crate[0]);else await setPlay(true);
 if(!cur)return;
 setTimeout(()=>{const d=P[cur.src].pos()[1];if(d)P[cur.src].to(at*d)},400)}
R.domElement.onpointerup=R.domElement.onpointercancel=e=>{const d=drag;drag=null;if(!d)return;
 const tap=Math.hypot(e.clientX-d.x0,e.clientY-d.y0)<6;
 if(d.type==='lid')lidT=tap?(lidT>.5?0:1):Math.round(lidT);
 else if(d.type==='arm')dropArm(tap);
 else if(d.type==='record'&&cur)tap?setPlay(!playing):P[cur.src].seek(d.sec)};
function resize(){const w=R.domElement.clientWidth||innerWidth,h=R.domElement.clientHeight||innerHeight;R.setSize(w,h,false);C.aspect=w/h;C.updateProjectionMatrix()}
addEventListener('resize',resize);new ResizeObserver(resize).observe(R.domElement);resize();
let last=0;
(function loop(t){requestAnimationFrame(loop);const dt=Math.min((t-last)/1000||0,.05);last=t;
 if(playing&&drag?.type!=='record')record.rotation.y-=dt*rpm/60*6.283;
if(drag?.type==='arm'){arm.rotation.y=armDrag;arm.rotation.x=-.09}
 else{let a=0;if(cur&&!parked){const[p,d]=P[cur.src].pos();a=-.5-.45*(d?Math.min(1,p/d):0)}
  arm.rotation.y+=(a-arm.rotation.y)*.08;arm.rotation.x+=((playing?0:parked?0:-.07)-arm.rotation.x)*.12}
 detail(dt);lidAmt+=(lidT-lidAmt)*.15;lid.rotation.x=-1.75*lidAmt;
 const small=innerWidth<=760;lid.visible=!small||lidUsed;if(small&&!lidUsed)lidT=1;
 const dist=small?Math.max(12,15.4/C.aspect):Math.max(13.5,12.7/C.aspect)*(1+.25*(topView?0:lidAmt)),p=topView?1.55:pitch,y=topView?0:yaw;
 C.position.set(Math.sin(y)*Math.cos(p)*dist,Math.sin(p)*dist,Math.cos(y)*Math.cos(p)*dist);C.lookAt(0,topView?0:2.4*lidAmt,0);
 R.render(S,C)})(0);

/* Players: each source has load, play, pause, seek, vol */
const au=new Audio();au.preservesPitch=false;au.onended=()=>next();
const P={file:{load:async t=>{au.src=t.id;au.playbackRate=rpm>40?1.25:1},play:()=>au.play(),pause:()=>au.pause(),seek:s=>au.currentTime=Math.max(0,au.currentTime+s),vol:v=>au.volume=v,pos:()=>[au.currentTime,au.duration||0],to:t=>au.currentTime=t}};

let yt,fails=0;
const ytReady=()=>yt||(yt=new Promise(res=>{window.onYouTubeIframeAPIReady=()=>{const y=new YT.Player('ytp',{width:'100%',height:200,playerVars:{playsinline:1},events:{onReady:()=>res(y),onError:()=>{say('A video could not be played here, so it was skipped.');if(++fails<5)step(1)},onStateChange:e=>{if(e.data===1)fails=0;if(e.data===0)next();if(e.data===1)y.setPlaybackRate(rpm>40?1.25:1);if(cur?.src==='youtube'&&(e.data===1||e.data===2)){playing=e.data===1;if(playing)parked=false;$('play').textContent=playing?'Pause':'Play'}}}})};loadScript('https://www.youtube.com/iframe_api')}));
let yp;
P.youtube={load:async t=>{$('yt').style.display='block';yp=await ytReady();yp.loadVideoById(t.id);yp.setVolume($('vol').value*100)},play:()=>yp.playVideo(),pause:()=>yp?.pauseVideo(),seek:s=>yp.seekTo(yp.getCurrentTime()+s,true),vol:v=>yp?.setVolume(v*100),pos:()=>[yp?.getCurrentTime?.()||0,yp?.getDuration?.()||0],to:t=>yp?.seekTo(t,true)};

function loadScript(src){return new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=()=>no(new Error('Could not load '+src));document.head.append(s)})}

/* Crate */
function addTrack(src,id,title,artist){const t={src,id,title,artist,color:colors[crate.length%5]};crate.push(t);
 const b=document.createElement('button');b.className='track';b.draggable=true;
 b.innerHTML='<span class="disc"></span><span><span></span><small></small></span>';
 b.firstChild.style.setProperty('--c',t.color);b.lastChild.firstChild.textContent=title;b.lastChild.lastChild.textContent=artist;
 b.onclick=()=>put(t);b.ondragstart=()=>busy=t;t.el=b;$('list').append(b)}
R.domElement.ondragover=e=>e.preventDefault();
R.domElement.ondrop=e=>{e.preventDefault();busy&&put(busy);busy=null};
async function setPlay(on){if(!cur)return panel('crate');try{await P[cur.src][on?'play':'pause']();playing=on;if(on)parked=false;$('play').textContent=on?'Pause':'Play'}catch(e){say(e.message);panel('crate')}}
async function put(t){if(!t)return panel('crate');try{if(cur)await P[cur.src].pause();playing=false;cur=t;if(t.src!=='youtube')$('yt').style.display='none';await P[t.src].load(t);
 record.visible=true;record.position.y=2.2;paintLabel(t);dispatchEvent(new Event('newrecord'));$('title').textContent=t.title;$('artist').textContent=t.artist;
 const drop=()=>{record.position.y+=(.25-record.position.y)*.18;if(record.position.y>.26)requestAnimationFrame(drop);else record.position.y=.25};drop();
 if(innerWidth<760)panel();await setPlay(true)}catch(e){say(e.message);panel('crate')}}
function next(){if(crate.length)put(crate[(crate.indexOf(cur)+1)%crate.length])}

/* Search: YouTube Data API with the site's key, no user login */
const plain=t=>new DOMParser().parseFromString(t,'text/html').body.textContent;
async function yapi(path,p){const r=await fetch('https://www.googleapis.com/youtube/v3/'+path+'?'+new URLSearchParams({...p,key:window.CONFIG.youtubeApiKey}));
 if(!r.ok){const j=await r.json().catch(()=>({}));throw Error('Google refused the search: '+plain(j.error?.message||'error '+r.status))}return(await r.json()).items}
const ALT=/\b(dj|remix|mix|mashup|cover|reaction|karaoke|8d|slowed|reverb|lofi|lo-fi|live|instrumental|unplugged|status|teaser|tutorial|dance|version|jhankar)\b/i;
const OFFICIAL=/ - Topic$|VEVO|official|t-series|yrf|saregama|sony music|zee music|tips|speed records|warner|universal/i;
async function find(q){const id='s3:'+q.toLowerCase(),old=store.get(id);if(old)return JSON.parse(old);
 const hits=await yapi('search',{part:'snippet',type:'video',videoEmbeddable:'true',maxResults:50,q:q+' song'});if(!hits.length)return[];
 const info=await yapi('videos',{part:'snippet,contentDetails,statistics',id:hits.map(v=>v.id.videoId).join()});
 const words=q.toLowerCase().split(/\s+/),wants=ALT.test(q);
 const list=info.map(v=>{const m=v.contentDetails.duration.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/)||[],d=(+m[1]||0)*3600+(+m[2]||0)*60+(+m[3]||0);
  const title=plain(v.snippet.title),ch=v.snippet.channelTitle,both=(title+' '+ch+' '+(v.snippet.tags||[]).join(' ')).toLowerCase(),rank=hits.findIndex(h=>h.id.videoId===v.id);
  const score=Math.log10(+v.statistics?.viewCount+1||1)*2+words.filter(w=>both.includes(w)).length/words.length*6+(OFFICIAL.test(ch)?4:0)-rank*.1;
  return{id:v.id,title,ch,d,score,alt:!wants&&(ALT.test(title)||/\bdj\b/i.test(ch))}})
  .filter(v=>v.d>=90&&v.d<=720&&!/#shorts/i.test(v.title)).sort((a,b)=>a.alt-b.alt||b.score-a.score).slice(0,25);
 const found=list.map(v=>['youtube',v.id,v.title.replace(/\s*[(\[][^()\[\]]*(official|audio|video|lyric)[^()\[\]]*[)\]]/ig,''),v.ch.replace(/ - Topic$|VEVO$/,''),v.alt]);
 store.set(id,JSON.stringify(found));return found}
let searched='';
$('go').onclick=()=>search();
$('q').onkeydown=e=>{if(e.key==='Enter')search()};
async function search(autoplay){const q=$('q').value.trim();if(!q)return;
 const link=q.match(/(?:v=|youtu\.be\/|shorts\/)([\w-]{11})/);if(link){addTrack('youtube',link[1],'YouTube song','From your link');searched=q;return put(crate[crate.length-1])}
 panel('crate');
 if(!window.CONFIG?.youtubeApiKey)return say('Site owner: add youtubeApiKey in config.js.');
 say('Searching…');$('list').textContent='';
 try{const found=await find(q);$('list').textContent='';crate=[];found.forEach((f,i)=>{if(f[4]&&!found[i-1]?.[4]){const h=document.createElement('h3');h.textContent='Remixes and other versions';$('list').append(h)}addTrack(...f)});say(found.length?'':'No songs found. Try another name.');if(autoplay&&found.length){await put(crate[0]);searched=q}}catch(err){say(err instanceof TypeError?'Could not reach YouTube. Check your connection or ad blocker.':err.message)}}
$('files').onchange=e=>[...e.target.files].forEach(f=>addTrack('file',URL.createObjectURL(f),f.name.replace(/\.\w+$/,''),'From this device'));
/* Controls */
function panel(id){document.querySelectorAll('.panel').forEach(p=>p.classList.toggle('on',p.id===id));document.querySelectorAll('[data-p]').forEach(b=>b.classList.toggle('on',b.dataset.p===id))}
document.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>panel(b.classList.contains('on')?null:b.dataset.p));
$('play').onclick=()=>{const q=$('q').value.trim();if(q&&q!==searched&&!playing)return search(true);setPlay(!playing)};$('next').onclick=next;
$('speed').onclick=()=>{rpm=rpm<40?45:33;$('speed').textContent=rpm+' rpm';au.playbackRate=rpm>40?1.25:1;yp?.setPlaybackRate?.(au.playbackRate)};
$('vol').oninput=e=>{cur&&P[cur.src].vol(+e.target.value);au.volume=e.target.value};
$('view').onclick=()=>{topView=!topView;$('view').textContent=topView?'Angle view':'Top view'};
$('lid').onclick=()=>{lidUsed=true;lidT=lidT>.5?0:1};
/* phones: the header has no room, so Top view and Lid sit under the model switch */
{const box=document.createElement('div');box.className='m-view';
 for(const id of['view','lid']){const b=document.createElement('button');b.type='button';b.textContent=$(id).textContent;b.onclick=()=>{$(id).click();b.textContent=$(id).textContent};box.append(b)}
 document.body.append(box)}
addEventListener('keydown',e=>{if(e.code==='Space'&&e.target===document.body){e.preventDefault();setPlay(!playing)}});

au.volume=.7;



/* Sign-in with Firebase. Playlists are public or unlisted ones, read with the API key. */
let session=null;try{session=JSON.parse(store.get('fbauth'))}catch{}
store.set('auth','');
const save=()=>store.set('fbauth',session?JSON.stringify(session):'');
const fb=window.firebase&&window.CONFIG?.firebase?.apiKey?firebase.initializeApp(window.CONFIG.firebase):null;
let uid='';
const profile=()=>fb.firestore().collection('users').doc(uid);
async function all(path,p){let items=[],pageToken='';do{const r=await fetch('https://www.googleapis.com/youtube/v3/'+path+'?'+new URLSearchParams({maxResults:50,...p,pageToken,key:window.CONFIG.youtubeApiKey}));
  if(!r.ok){const j=await r.json().catch(()=>({}));throw Error(plain(j.error?.message||'Could not load from YouTube.'))}
  const j=await r.json();items.push(...(j.items||[]));pageToken=j.nextPageToken||''}while(pageToken&&items.length<500);return items}
const showTab=n=>document.querySelector('[data-tab="'+n+'"]').click();
async function playList(load){showTab('list');say('Loading…');try{const found=await load();$('list').textContent='';crate=[];found.forEach(f=>addTrack('youtube',...f));say(found.length?'':'No playable songs here.');if(!found.length)toast('No playable songs here.');else await put(crate[0])}catch(e){say(e.message);toast(e.message)}}
const fromList=id=>async()=>(await all('playlistItems',{part:'snippet',playlistId:id})).map(v=>v.snippet).filter(v=>v.videoOwnerChannelTitle).map(v=>[v.resourceId.videoId,v.title,v.videoOwnerChannelTitle.replace(/ - Topic$/,'')]);
async function loadLists(){const{handle,links=[]}=session;let found=[];
 if(handle){const[ch]=await all('channels',{part:'id',forHandle:handle});if(!ch)throw Error('No YouTube channel has that handle.');found=await all('playlists',{part:'snippet,contentDetails',channelId:ch.id})}
 if(links.length)found.push(...await all('playlists',{part:'snippet,contentDetails',id:links.join()}));
 const seen=new Set();session.lists=found.filter(l=>!seen.has(l.id)&&seen.add(l.id)).map(l=>({id:l.id,name:l.snippet.title,count:l.contentDetails.itemCount,img:l.snippet.thumbnails?.default?.url}));save();drawLibrary()}
async function addSource(text){const link=text.match(/[?&]list=([\w-]+)/),handle=text.match(/^(?:.*youtube\.com\/)?@([^/?\s]+)/);
 if(!link&&!handle)throw Error('Enter an @handle or a playlist link.');
 const old={handle:session.handle,links:session.links};
 if(link)session.links=[...new Set([...(session.links||[]),link[1]])].slice(-50);else session.handle='@'+handle[1];
 try{const before=link&&session.lists?.length;await loadLists();if(link&&!session.lists.some(l=>l.id===link[1]))throw Error('That playlist is private or does not exist.')}catch(e){Object.assign(session,old);save();throw e}
 if(fb&&uid)profile().set({handle:session.handle||'',links:session.links||[]},{merge:true}).catch(()=>toast('Saved on this device only.'))}
function library(){openPlaylists()}
function drawLibrary(){const box=$('pls'),add=(tag,cls,text,to=box)=>{const e=document.createElement(tag);e.className=cls;e.textContent=text;to.append(e);return e};box.textContent='';
 if(!session?.user){add('p','','Sign in to see your playlists.');add('button','chip','Sign in with Google').onclick=e=>{e.stopPropagation();$('g').click()};return}
 const form=add('form','pl-add',''),input=add('input','','',form);input.placeholder='Your YouTube @handle or a playlist link';input.setAttribute('aria-label',input.placeholder);add('button','main','Add',form);
 form.onsubmit=async e=>{e.preventDefault();try{toast('Loading…');await addSource(input.value.trim());toast('Playlists added')}catch(err){toast(err.message)}};
 if(!session.lists?.length)add('p','pl-add','Only public and unlisted playlists can be shown. A handle lists public ones; paste a link for an unlisted one.');
 (session.lists||[]).forEach(l=>{const b=add('button','track','');b.innerHTML='<span class="disc"></span><span><span></span><small></small></span>';b.lastChild.firstChild.textContent=l.name;b.lastChild.lastChild.textContent=l.count+' songs';if(l.img)b.firstChild.style.setProperty('--art','url('+l.img+')');b.onclick=()=>playList(fromList(l.id))})}
async function signIn(){if(!fb)throw Error('Add your Firebase settings in config.js.');
 const{user}=await firebase.auth().signInWithPopup(new firebase.auth.GoogleAuthProvider());await useUser(user);drawLibrary()}
async function useUser(user){uid=user.uid;if(session?.uid!==uid)session={uid};
 session.user={name:user.displayName||'You',pic:user.photoURL||''};save();
 try{const d=(await profile().get()).data();if(d)Object.assign(session,d)}catch{}
 if(session.handle||session.links?.length)await loadLists().catch(e=>toast(e.message));else save()}
function signOut(){fb?.auth().signOut();session=null;uid='';save();if(playing)setPlay(false);crate=[];$('list').textContent='';drawLibrary()}
fb?.auth().onAuthStateChanged(async user=>{if(user){if(uid!==user.uid){await useUser(user);drawLibrary()}}else if(session){session=null;save();$('g').textContent='Sign in';$('g').classList.remove('me');drawLibrary()}});
;
/* ===== model.js ===== */
/* Deck upgrade: walnut plinth, graphite top, valve tubes, VU meter, underglow */
(()=>{
const tex=(w,h,draw)=>{const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'));return new THREE.CanvasTexture(c)};
const wood=tex(512,128,g=>{g.fillStyle='#5a3220';g.fillRect(0,0,512,128);for(let i=0;i<220;i++){g.strokeStyle=`rgba(${i%3?'30,14,8':'160,100,60'},${.15+Math.random()*.3})`;g.lineWidth=.5+Math.random()*2;const y=Math.random()*128;g.beginPath();g.moveTo(0,y);g.bezierCurveTo(170,y+Math.random()*12-6,340,y+Math.random()*12-6,512,y);g.stroke()}});
wood.wrapS=wood.wrapT=THREE.RepeatWrapping;wood.repeat.set(.16,1.4);
const brushed=tex(512,512,g=>{g.fillStyle='#26262c';g.fillRect(0,0,512,512);for(let i=0;i<2200;i++){g.fillStyle=`rgba(255,255,255,${Math.random()*.05})`;g.fillRect(Math.random()*512,Math.random()*512,20+Math.random()*90,1)}});
brushed.wrapS=brushed.wrapT=THREE.RepeatWrapping;brushed.repeat.set(.14,.14);
const body=S.children.find(o=>o.geometry===bodyGeo);
body.material=[mat(0xffffff,.38,.65,{map:brushed}),mat(0xffffff,.45,.1,{map:wood})];
/* brass trim */
add(new THREE.TubeGeometry(rim,240,.03,8,true),gold,0,-.5,0);
/* valve tubes */
const glass=new THREE.MeshStandardMaterial({color:0xcfe4ff,transparent:true,opacity:.22,roughness:.05,metalness:.3,depthWrite:false});
const fil=new THREE.MeshBasicMaterial({color:0xffa044}),glows=[];
for(const z of[-2.45,-1.7]){add(cyl(.27,.12),gold,-3.75,.06,z);add(cyl(.18,.55),glass,-3.75,.39,z).castShadow=false;add(new THREE.SphereGeometry(.18,24,16),glass,-3.75,.66,z).castShadow=false;
 add(cyl(.045,.4),fil,-3.75,.34,z);const l=new THREE.PointLight(0xff8a30,.5,2.4);l.position.set(-3.75,.55,z);S.add(l);glows.push(l)}
/* analogue VU meter, tilted towards the listener */
const vu=new THREE.Group();vu.position.set(1.25,.22,-2.55);vu.rotation.x=-.5;S.add(vu);
add(box(1.14,.62,.16),gold,0,0,-.02,vu);
const face=tex(256,128,g=>{g.fillStyle='#f6e7c1';g.fillRect(0,0,256,128);g.strokeStyle='#3a2a18';g.lineWidth=3;g.beginPath();g.arc(128,135,95,3.8,5.62);g.stroke();g.strokeStyle='#c0392b';g.lineWidth=7;g.beginPath();g.arc(128,135,95,5.2,5.62);g.stroke();g.fillStyle='#3a2a18';g.font='600 24px sans-serif';g.textAlign='center';g.fillText('VU',128,100)});
add(new THREE.PlaneGeometry(1.02,.51),new THREE.MeshBasicMaterial({map:face}),0,0,.065,vu);
const needle=new THREE.Group();needle.position.set(0,-.22,.08);vu.add(needle);add(box(.018,.4,.01),new THREE.MeshBasicMaterial({color:0x1a1008}),0,.2,0,needle);
/* underglow */
const halo=tex(256,256,g=>{const r=g.createRadialGradient(128,128,20,128,128,128);r.addColorStop(0,'#ffffff');r.addColorStop(1,'#ffffff00');g.fillStyle=r;g.fillRect(0,0,256,256)});
const under=new THREE.Mesh(new THREE.PlaneGeometry(12,9.5),new THREE.MeshBasicMaterial({map:halo,transparent:true,opacity:.2,blending:THREE.AdditiveBlending,depthWrite:false}));
under.rotation.x=-Math.PI/2;under.position.y=-.98;S.add(under);
/* the needle and lights move with playback (a visual effect, not a measure of the audio) */
let level=0,hotAt=-999;(function tick(t=0){requestAnimationFrame(tick);
 const want=playing?.45+.3*Math.abs(Math.sin(t/190))+.2*Math.abs(Math.sin(t/73)):0;level+=(want-level)*.14;
 needle.rotation.z=.8-level*1.6;glows.forEach((l,i)=>l.intensity=.35+level*.5+Math.sin(t/300+i*2)*.05);
 if(t-hotAt>500){hotAt=t;under.material.color.set(getComputedStyle(document.documentElement).getPropertyValue('--hot').trim())}under.material.opacity=.12+level*.16})();
})();
;
/* ===== ui.js ===== */
const toast=m=>{const t=$('toast');t.textContent=m;t.classList.add('on');clearTimeout(t.h);t.h=setTimeout(()=>t.classList.remove('on'),1800)};
const flip=id=>{const on=$(id).classList.toggle('on');toast($(id).getAttribute('aria-label')+(on?' on':' off'));return on};
$('shuffle').onclick=()=>flip('shuffle');
function step(d){if(!crate.length)return;let i=crate.indexOf(cur)+d;if($('shuffle').classList.contains('on')&&crate.length>1)do i=Math.floor(Math.random()*crate.length);while(crate[i]===cur);put(crate[(i+crate.length)%crate.length])}
/* repeat: 0 off, 1 play the song once more then move on, 2 loop it */
let rep=0,replayed=null,endedAt=0;
next=()=>{if(Date.now()-endedAt<1500)return;endedAt=Date.now();
 if(cur&&(rep===2||(rep===1&&replayed!==cur))){replayed=cur;P[cur.src].to(0);setPlay(true)}else{replayed=null;step(1)}};
$('repeat').onclick=()=>{rep=(rep+1)%3;replayed=null;const b=$('repeat');b.classList.toggle('on',rep>0);b.textContent=['↻','↻ 1','↻ ∞'][rep];b.dataset.tip=['Repeat off (R)','Repeat once (R)','Loop this song (R)'][rep];b.setAttribute('aria-label',b.dataset.tip);toast(['Repeat off','Repeats once, then next song','Looping this song'][rep])};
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
setInterval(()=>{const[p,d]=cur?P[cur.src].pos():[0,0];$('t0').textContent=clock(p);$('t1').textContent=clock(d);if(!$('seek').matches(':active'))$('seek').value=d?p/d*1000:0;
 $('badge').textContent=playing?'Playing':cur?'Paused':'Stopped';$('badge').classList.toggle('live',playing);$('play').textContent=playing?'Pause':'Play';
 document.querySelectorAll('[data-rpm]').forEach(b=>b.classList.toggle('on',+b.dataset.rpm===rpm));
 $('mute').classList.toggle('on',!+$('vol').value);const saved=favs.some(f=>f[1]===cur?.id);$('fav').textContent=saved?'♥':'♡';$('fav').classList.toggle('on',saved);
 crate.forEach(t=>{t.el.classList.toggle('now',t===cur);t.el.classList.toggle('live',t===cur&&playing);if(t.src==='youtube')t.el.firstChild.style.setProperty('--art',`url(https://i.ytimg.com/vi/${t.id}/default.jpg)`)})},250);
/* closed lid makes the sound quieter */
setInterval(()=>{if(cur)P[cur.src].vol(Math.max(0,Math.min(1,$('vol').value*(.3+.7*lidAmt))))},80);
;
/* ===== backdrop.js ===== */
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
 g.globalAlpha=1;g.globalCompositeOperation='source-over';if(!LITE)requestAnimationFrame(draw)}
if(LITE)addEventListener('resize',()=>requestAnimationFrame(draw));
requestAnimationFrame(draw);
;
/* ===== extras.js ===== */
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
make('button','chip','Play a playlist',up.parentNode).onclick=library;
const stack=card('','Recently played','<div class="stack"></div>').lastChild,recent=[];
/* number tickers */
const stats=card('stats','','<div><b>0</b><small>records played</small></div><div><b>0</b><small>minutes listened</small></div>').querySelectorAll('b');
const tick=(el,to)=>{const from=+el.textContent;if(from!==to)el.textContent=from+Math.sign(to-from)};
/* share and focus mode */
const top=document.querySelector('header');
const hb=(t,fn)=>{const b=make('button','',t,top);b.onclick=fn;return b};
hb('Share',()=>{if(cur?.src!=='youtube')return toast('Play a searched song first');navigator.clipboard.writeText('https://youtu.be/'+cur.id).then(()=>toast('Link copied'),()=>toast('Could not copy'))});
const focus=hb('Focus',()=>focus.textContent=document.body.classList.toggle('zen')?'Exit focus':'Focus');
/* command palette */
const pal=make('dialog','glass pal','<input placeholder="Type a command or a song" aria-label="Command"><div></div>'),inp=pal.firstChild,out=pal.lastChild;
const cmds=[['Play or pause',()=>$('play').click()],['Next song',()=>$('next').click()],['Shuffle',()=>$('shuffle').click()],['Open or close lid',()=>$('lid').click()],['Change view',()=>$('view').click()],['My playlists',()=>library()],['Focus mode',()=>focus.click()]];
function list(){const t=inp.value.trim();out.textContent='';const hit=cmds.filter(c=>c[0].toLowerCase().includes(t.toLowerCase()));if(t)hit.push([`Search for “${t}”`,()=>run(t)]);hit.forEach(([n,f])=>make('button','',n,out).onclick=()=>{pal.close();f()});hit.length&&(out.lastChild.title='')}
inp.oninput=list;inp.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();out.firstChild?.click()}};
pal.onclick=e=>e.target===pal&&pal.close();
const openPal=()=>{inp.value='';list();pal.showModal()};hb('⌘K',openPal);
addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();openPal()}});
/* border beam, shimmer, dock magnify, spotlight */
const dock=document.querySelector('.dock');make('i','beam','',dock);$('go').classList.add('shimmer');
dock.onpointermove=e=>dock.querySelectorAll(':scope>button').forEach(b=>{const r=b.getBoundingClientRect(),d=Math.abs(e.clientX-r.left-r.width/2);b.style.transform=`scale(${1+Math.max(0,1-d/90)*.18})`});
dock.onpointerleave=()=>dock.querySelectorAll(':scope>button').forEach(b=>b.style.transform='');
addEventListener('pointermove',e=>{const c=e.target.closest?.('.card,.track,.tile');if(!c)return;const r=c.getBoundingClientRect();c.style.setProperty('--x',e.clientX-r.left+'px');c.style.setProperty('--y',e.clientY-r.top+'px')});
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
 up.hidden=!crate.length;
 const nx=crate[(crate.indexOf(cur)+1)%crate.length];if(nx){up.querySelector('.disc').style.setProperty('--art',art(nx));const s=up.lastChild.children;s[0].textContent=nx.title;s[1].textContent=nx.artist}
 tick(stats[0],played);tick(stats[1],Math.floor(secs/60))},500);
})();
;
/* ===== welcome.js ===== */
/* Welcome screen, account menu and extra cards */
(()=>{
const make=(tag,cls,html='',to=document.body)=>{const e=document.createElement(tag);e.className=cls;e.innerHTML=html;to.append(e);return e};
const w=make('div','welcome',`<div class="w-in">
<div class="hero"><div class="bigdisc"><span>VINYLOGUE</span></div></div>
<h1>Your music, on vinyl</h1><p class="lead">Spin <b id="rot">Bollywood classics</b> on a deck you can touch.</p>
<div class="cta"><button id="w-go" class="main glow">Sign in with Google</button><button id="w-skip">Continue without signing in</button></div><p id="w-msg" role="status"></p>
<div class="w-mq"><div>${'<span>Jazz ♫ Lo-fi ♫ Romantic ♫ Party ♫ 90s ♫ Retro ♫ </span>'.repeat(2)}</div></div>
<div class="bento"></div>
<a href="privacy.html">Privacy policy</a></div>`);
const msg=w.querySelector('#w-msg'),enter=()=>{w.classList.add('gone');setTimeout(()=>w.hidden=true,500)},showWelcome=()=>{w.hidden=false;w.classList.remove('gone')};
let n=0;setInterval(()=>{const r=w.querySelector('#rot');r.textContent=['Bollywood classics','late night jazz','your own playlists','90s hits'][++n%4];r.classList.remove('gen');void r.offsetWidth;r.classList.add('gen')},2400);
w.querySelector('#w-skip').onclick=()=>{try{sessionStorage.setItem('guest',1)}catch{}enter()};
/* account */
const g=$('g'),menu=make('div','menu glass');menu.hidden=true;
const navBtn=(id,text,fn)=>{const b=document.createElement('button');b.id=id;b.textContent=text;b.hidden=true;b.onclick=fn;g.before(b);return b};
const navs=[navBtn('dash','Dashboard',()=>{closePlaylists();dashboard()}),navBtn('mypl','My playlists',()=>library())];
function account(){const u=session?.user;g.textContent=u?u.name.split(' ')[0]:'Sign in';g.classList.toggle('me',!!u);g.style.setProperty('--pic',u?.pic?`url(${u.pic})`:'none')}
async function go(report){report('Waiting for Google…');try{const p=signIn();await p;report('');account();enter();toast('Signed in')}catch(e){report(e.message)}}
const goBtn=w.querySelector('#w-go'),skip=w.querySelector('#w-skip');
goBtn.onclick=()=>session?.user?enter():go(t=>msg.textContent=t);
const dashboard=()=>{showWelcome();w.scrollTop=0};
setInterval(()=>{const on=!!session?.user;goBtn.textContent=on?'Back to player':'Sign in with Google';skip.hidden=on;navs.forEach(b=>b.hidden=!on)},300);
g.onclick=e=>{e.stopPropagation();if(!session?.user)return go(t=>t&&toast(t));menu.hidden=!menu.hidden};
for(const[t,fn]of[['Refresh playlists',()=>go(t=>t&&toast(t))],['Sign out',()=>{signOut();account();showWelcome();toast('Signed out')}]])make('button','',t,menu).onclick=()=>{menu.hidden=true;fn()};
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
;
/* ===== playlists.js ===== */
/* Playlists as a full page with search and a way back to the player */
const plPage=document.createElement('section');plPage.className='plpage';plPage.hidden=true;plPage.setAttribute('aria-label','Your playlists');
plPage.innerHTML='<div class="pl-head"><button class="chip" type="button">‹ Back to player</button><h2>Your playlists</h2><input type="search" placeholder="Search your playlists" aria-label="Search your playlists"></div><p role="status" hidden>No playlist matches that name.</p>';
document.body.append(plPage);plPage.append($('pls'));$('pls').hidden=false;
const plFind=plPage.querySelector('input');
function plFilter(){const t=plFind.value.trim().toLowerCase();let shown=0,all=0;$('pls').querySelectorAll('.track').forEach(b=>{const on=b.textContent.toLowerCase().includes(t);b.hidden=!on;all++;if(on)shown++});plPage.querySelector('p[role]').hidden=!all||shown>0}
plFind.oninput=plFilter;new MutationObserver(plFilter).observe($('pls'),{childList:true});
function openPlaylists(){panel(null);plFind.value='';plPage.hidden=false;drawLibrary();dispatchEvent(new Event('plopen'))}
function closePlaylists(){if(plPage.hidden)return;plPage.hidden=true;dispatchEvent(new Event('plclose'))}
plPage.querySelector('button').onclick=closePlaylists;
addEventListener('keydown',e=>{if(e.key==='Escape')closePlaylists()});
/* choosing a playlist returns to the player */
$('pls').addEventListener('click',e=>{if(e.target.closest('.track')){closePlaylists();toast('Loading playlist…')}});
/* the mood and recently played cards make way for a playlists card */
(()=>{const side=document.querySelector('.side');side.querySelectorAll(':scope>.card').forEach(c=>{if(['Pick a mood','Recently played'].includes(c.querySelector('h4')?.textContent))c.remove()});
const card=document.createElement('section');card.className='card glass pl-card';card.innerHTML='<h4>Your playlists</h4><button class="chip" type="button">Open playlists</button>';card.lastChild.onclick=openPlaylists;side.append(card)})();
;
/* ===== mobile.js ===== */
/* Bottom tab bar and phone-only placement of search */
(()=>{
const mq=matchMedia('(max-width:760px)'),crate=$('crate'),dock=document.querySelector('.dock'),side=document.querySelector('.side');
const search=dock.querySelector('.search'),go=$('go');
const tabs=[['player','Player','<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.5"/>'],
 ['list','Songs','<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>'],
 ['pls','Playlists','<path d="M4 6h11M4 12h11M4 18h7M19 8v9"/><circle cx="17" cy="17" r="2"/>'],
 ['favs','Saved','<path d="M12 20S4 15 4 9a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 6-8 11-8 11Z"/>']];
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
const w=document.querySelector('.welcome'),parts=[['Home','.hero'],['Features','.bento .card']].map(([t,s])=>[t,w.querySelector(s)]).filter(p=>p[1]);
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
;
/* ===== modern.js ===== */
/* Ambient backdrop taken from the current cover, and a seek bar that fills as the song plays */
(()=>{const amb=document.createElement('div');amb.id='ambient';amb.setAttribute('aria-hidden','true');document.body.prepend(amb);
let shown='';setInterval(()=>{const id=cur?.src==='youtube'?cur.id:'';if(id!==shown){shown=id;amb.style.backgroundImage=id?`url(https://i.ytimg.com/vi/${id}/hqdefault.jpg)`:'';amb.classList.toggle('on',!!id)}
 const s=$('seek');s.style.setProperty('--fill',s.value/10+'%')},250)})();
;
/* ===== components.js ===== */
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
if(session?.user)try{localStorage.setItem('onboarded',1)}catch{}
/* first visit: welcome, then sign in (or skip), then How to use, then the player */
new MutationObserver((_,o)=>{if(!w.classList.contains('gone'))return;
 let done;try{done=localStorage.getItem('onboarded')}catch{}
 o.disconnect();if(done)return;
 open();const nx=d.querySelector('[data-next]'),label=()=>{if(nx.textContent==='Done')nx.textContent='Start listening'};
 const lo=new MutationObserver(label);lo.observe(nx,{childList:true});
 d.addEventListener('close',()=>{lo.disconnect();try{localStorage.setItem('onboarded',1)}catch{}},{once:true})
}).observe(w,{attributes:true,attributeFilter:['class']});

/* announcement pill, orbiting notes, scroll progress, back to top */
const pill=el('button','pill','Bring your YouTube playlists. See how');pill.onclick=open;before(pill,'.hero');
q('.hero').append(el('div','orbit','<span>♪</span><span>♫</span><span>♩</span>'));
const prog=el('div','s-prog'),up=el('button','to-top','↑');up.setAttribute('aria-label','Back to top');up.hidden=true;w.prepend(prog);w.append(up);
up.onclick=()=>w.scrollTo({top:0,behavior:'smooth'});
w.addEventListener('scroll',()=>{prog.style.width=w.scrollTop/(w.scrollHeight-w.clientHeight||1)*100+'%';up.hidden=w.scrollTop<400},{passive:true});

/* flow beam, flip cards, tilt preview */
const sec=(cls,title,body)=>el('section','sec '+cls,`<h2>${title}</h2>${body}`);
before(sec('flow','From YouTube to the turntable','<div class="beam-row"><b>YouTube</b><i></i><b>Your link</b><i></i><b>The deck</b></div>'),'.bento');
})();
;
/* ===== related.js ===== */
/* When a searched song ends, carry on with related songs, not the rest of the search results.
   YouTube's API no longer offers "related videos", so we search by the song's artist or film. */
(()=>{
const clean=s=>s.toLowerCase().replace(/[^\p{L}\p{M}\p{N}]+/gu,' ').trim();
const parts=t=>t.split(/[|:–—(\[\])]|\s-\s/).map(s=>s.trim()).filter(s=>clean(s));
const JUNK=/\b(official|video|audio|lyric|lyrics|lyrical|full|song|hd|4k)\b/i;
const LABEL=/t-series|yrf|saregama|sony|zee|tips|speed records|warner|universal|vevo|music|records|youtube|your link/i;
const played=new Set();

/* the song's own name: the title part that best matches what was typed */
function songName(title){
 const words=clean(searched).split(' '),score=p=>words.filter(w=>clean(p).split(' ').includes(w)).length;
 return clean(parts(title).sort((a,b)=>score(b)-score(a))[0]||title)}

async function related(seed){
 let{title,artist}=seed;
 if(artist==='From your link'){const[v]=await yapi('videos',{part:'snippet',id:seed.id});if(v){title=plain(v.snippet.title);artist=v.snippet.channelTitle.replace(/ - Topic$|VEVO$/,'')}}
 const name=songName(title);
 let hints=parts(title).filter(p=>!clean(p).includes(name)&&!JUNK.test(p)).slice(0,2).join(' ');
 if(!hints&&!LABEL.test(artist))hints=artist;
 const found=await find(hints?hints+' hits':'songs like '+name);
 const names=new Set([name]);
 return found.filter(f=>{const n=songName(f[2]);
  if(f[4]||f[1]===seed.id||played.has(f[1])||clean(f[2]).includes(name)||names.has(n))return false;
  names.add(n);return true})}

const usualNext=next;let loading=false;
next=async()=>{
 const seed=cur;
 const repeating=rep===2||(rep===1&&replayed!==seed);
 const needs=seed?.mode==='search'||(seed?.mode==='related'&&crate.indexOf(seed)===crate.length-1);
 if(repeating||!needs)return usualNext();
 if(loading)return;
 loading=true;played.add(seed.id);playing=false;say('Finding related songs…');
 try{
  const found=await related(seed);
  if(cur!==seed||playing)return; /* the listener picked or replayed something meanwhile */
  if(!found.length)return say('No related songs found. Search for another song.');
  $('list').textContent='';crate=[];
  found.forEach(f=>{addTrack(...f);crate[crate.length-1].mode='related'});
  say('Playing related songs.');await put(crate[0]);
 }catch(e){say(e.message);toast(e.message)}finally{loading=false}};

/* mark songs that came from the search box */
const usualSearch=search;
search=async autoplay=>{
 const link=/(?:v=|youtu\.be\/|shorts\/)[\w-]{11}/.test($('q').value);
 const done=usualSearch(autoplay);
 if(link){const t=crate[crate.length-1];if(t)t.mode='search'}
 await done;
 if(!link)crate.forEach(t=>t.mode='search');
 played.clear()};
})();
;
/* ===== studio.js ===== */
/* Studio components for the dashboard, player, song panel and playlists page */
(()=>{
const el=(tag,cls,html='')=>{const e=document.createElement(tag);e.className=cls;e.innerHTML=html;return e};
const w=document.querySelector('.welcome'),side=document.querySelector('.side'),right=document.querySelector('.side.right');
const read=k=>{try{return JSON.parse(store.get(k))}catch{return null}};
const chip=(to,text,fn,cls='chip')=>{const b=el('button',cls);b.type='button';b.textContent=text;b.onclick=fn;to.append(b);return b};
const enter=()=>{if(!w.hidden)w.querySelector('#w-skip').click()};
const playSong=f=>{enter();let t=crate.find(x=>x.id===f[1]);if(!t){addTrack(...f);t=crate[crate.length-1]}put(t)};

/* dashboard bento: library, continue listening, saved songs, moods */
w.querySelector('.cta').after(el('section','studio-grid'));
/* player: queue, sleep timer, quick controls */
const card=(cls,title)=>el('section','card glass studio '+cls,`<h4>${title}</h4><div></div>`);
const queue=card('queue','Queue'),sleep=card('sleep','Sleep timer'),ctl=card('ctl','Quick controls');
let until=0,timer;const left=el('p','');
for(const m of[15,30,60,0])chip(sleep.lastChild,m?m+' min':'Off',()=>{clearTimeout(timer);until=m?Date.now()+m*6e4:0;if(m)timer=setTimeout(()=>{until=0;setPlay(false);toast('Sleep timer ended')},m*6e4);toast(m?'Music stops in '+m+' minutes':'Sleep timer off')});
sleep.append(left);
const seek=s=>cur?P[cur.src].seek(s):toast('Play a song first');
const open=url=>cur?.src==='youtube'?window.open(url(cur),'_blank','noopener'):toast('Play a YouTube song first');
chip(ctl.lastChild,'−10 s',()=>seek(-10));chip(ctl.lastChild,'+10 s',()=>seek(10));
chip(ctl.lastChild,'Find lyrics',()=>open(c=>'https://www.google.com/search?q='+encodeURIComponent(c.title+' '+c.artist+' lyrics')));
chip(ctl.lastChild,'Open on YouTube',()=>open(c=>'https://youtu.be/'+c.id));
side.prepend(ctl,sleep);
const wide=matchMedia('(min-width:1200px)'),place=()=>(wide.matches?right:side).prepend(queue);wide.addEventListener('change',place);place();
const studioBtn=chip(document.body,'Studio',()=>studioBtn.textContent=document.body.classList.toggle('studio-on')?'Close studio':'Studio','studio-btn');
let qkey='';
function queueDraw(){const i=crate.indexOf(cur),next=crate.slice(i+1,i+6),key=next.map(t=>t.id).join();if(key===qkey&&queue.lastChild.hasChildNodes())return;qkey=key;
 const box=queue.lastChild;box.textContent=next.length?'':'Search or open a playlist to fill the queue.';next.forEach(t=>chip(box,t.title,()=>put(t)))}

/* song panel: filter and recent searches */
const list=$('list'),filter=el('input','s-filter');filter.placeholder='Filter these songs';filter.setAttribute('aria-label',filter.placeholder);
const recent=el('div','recent');list.before(recent,filter);
const apply=()=>list.querySelectorAll('.track').forEach(b=>b.hidden=!b.textContent.toLowerCase().includes(filter.value.toLowerCase()));
filter.oninput=apply;new MutationObserver(apply).observe(list,{childList:true});
function recentDraw(){recent.textContent='';(read('searches')||[]).forEach(s=>chip(recent,s,()=>{$('q').value=s;search()}))}
const before=search;
search=a=>{const s=$('q').value.trim();if(s&&!/youtu\.?be/.test(s)){store.set('searches',JSON.stringify([s,...(read('searches')||[]).filter(x=>x!==s)].slice(0,5)));recentDraw()}return before(a)};
recentDraw();

/* playlists page: stats, sort, surprise me */
const bar=el('div','pl-tools','<span></span><select aria-label="Sort playlists"><option value="">Newest order</option><option value="az">Name A to Z</option><option value="big">Most songs</option></select>');
document.querySelector('.pl-head').after(bar);
const sort=bar.lastChild,tracks=()=>[...$('pls').querySelectorAll('.track')],count=b=>parseInt(b.querySelector('small')?.textContent)||0;
function plDraw(){const t=tracks(),s=[...t];
 if(sort.value==='az')s.sort((a,b)=>a.textContent.localeCompare(b.textContent));if(sort.value==='big')s.sort((a,b)=>count(b)-count(a));
 s.forEach((b,i)=>b.style.order=i+1);bar.firstChild.textContent=`${t.length} playlists, ${t.reduce((n,b)=>n+count(b),0)} songs`}
sort.onchange=plDraw;new MutationObserver(plDraw).observe($('pls'),{childList:true});plDraw();
chip(bar,'Surprise me',()=>{const t=tracks();t.length?t[Math.floor(Math.random()*t.length)].click():toast('Add a playlist first')},'main');

setInterval(()=>{queueDraw();left.textContent=until?Math.ceil((until-Date.now())/6e4)+' min left':'';
 if(cur?.src==='youtube')store.set('last',JSON.stringify(['youtube',cur.id,cur.title,cur.artist]))},700);
})();
;
/* ===== more.js ===== */
/* More components: dashboard, player, lists, playlists and phone extras */
(()=>{
const el=(tag,cls,html='')=>{const e=document.createElement(tag);e.className=cls;e.innerHTML=html;return e};
const btn=(to,text,fn,cls='chip')=>{const b=el('button',cls);b.type='button';b.textContent=text;b.onclick=fn;to.append(b);return b};
const read=(k,d)=>{try{return JSON.parse(store.get(k))??d}catch{return d}};
const w=document.querySelector('.welcome'),enter=()=>{if(!w.hidden)w.querySelector('#w-skip').click()};
const load=(items,shuffle)=>{if(!items.length)return toast('Nothing to play yet');const a=[...items];if(shuffle)a.sort(()=>Math.random()-.5);
 enter();$('list').textContent='';crate=[];a.forEach(f=>addTrack(...f));showTab('list');put(crate[0])};
const asItem=t=>[t.src,t.id,t.title,t.artist];

/* dashboard: quick search, today's listening, recently played */
const grid=document.querySelector('.studio-grid');
const find=el('form','tile t-find','<h3>Quick search</h3><input placeholder="Song, artist or link, then Enter" aria-label="Quick search">');
find.onsubmit=e=>{e.preventDefault();const v=find.lastChild.value.trim();if(!v)return;enter();$('q').value=v;search(true)};
grid.prepend(find);

/* player: action row with save, share, queue, A to B loop, stop after song */
const row=el('div','actions');let a=null,b=null,stop=false;
btn(row,'♡ Save',()=>$('fav').click());
btn(row,'Share',()=>{if(cur?.src!=='youtube')return toast('Play a YouTube song first');const url='https://youtu.be/'+cur.id;
 navigator.share?navigator.share({title:cur.title,url}).catch(()=>{}):navigator.clipboard.writeText(url).then(()=>toast('Link copied'),()=>toast('Could not copy'))});

const loop=btn(row,'Loop A–B',()=>{if(!cur)return toast('Play a song first');const p=P[cur.src].pos()[0];
 if(a===null){a=p;loop.textContent='Set end B'}else if(b===null&&p>a+1){b=p;loop.textContent='Clear loop'}else{a=b=null;loop.textContent='Loop A–B'}});
const last=btn(row,'Stop after song',()=>{stop=!stop;last.classList.toggle('on',stop)});
const go=next;next=()=>{if(stop){stop=false;last.classList.remove('on');setPlay(false);return}go()};
const phone=matchMedia('(max-width:760px)'),place=()=>phone.matches?row.remove():document.querySelector('.studio.ctl').append(row);phone.addEventListener('change',place);place();

/* song list and saved tab */
const tools=el('div','list-tools');$('list').before(tools);
btn(tools,'Shuffle play',()=>load(crate.map(asItem),true));
btn(tools,'Save all',()=>{const add=crate.filter(t=>t.src==='youtube'&&!favs.some(f=>f[1]===t.id));favs.push(...add.map(asItem));store.set('fav',JSON.stringify(favs));drawFavs();toast(add.length+' songs saved')});
const saved=el('div','list-tools');$('favs').before(saved);saved.hidden=true;
btn(saved,'Play all saved',()=>load(favs));
btn(saved,'Copy links',()=>favs.length?navigator.clipboard.writeText(favs.map(f=>f[2]+' https://youtu.be/'+f[1]).join('\n')).then(()=>toast('Links copied'),()=>toast('Could not copy')):toast('No saved songs yet'));

/* playlists: pin favourites, list or grid view */
const pls=$('pls'),bar=document.querySelector('.pl-tools');
const view=btn(bar,'',()=>{const on=pls.classList.toggle('rows');store.set('rows',on?'1':'');view.textContent=on?'Grid view':'List view'});
if(store.get('rows'))pls.classList.add('rows');view.textContent=store.get('rows')?'Grid view':'List view';
function pins(){const set=read('pins',[]);pls.querySelectorAll('.track').forEach(t=>{const name=t.querySelector('small').previousSibling.textContent;
 let p=t.querySelector('.pin');if(!p){p=el('span','pin');p.tabIndex=0;p.setAttribute('role','button');p.setAttribute('aria-label','Pin '+name);t.append(p);
  p.onclick=e=>{e.stopPropagation();const s=read('pins',[]);store.set('pins',JSON.stringify(s.includes(name)?s.filter(x=>x!==name):[...s,name]));document.querySelector('.pl-tools select').dispatchEvent(new Event('change'))};
  p.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();p.click()}}}
 const on=set.includes(name);p.textContent=on?'★':'☆';if(on)t.style.order=0})}
new MutationObserver(pins).observe(pls,{childList:true});bar.querySelector('select').addEventListener('change',pins);pins();

/* offline notice and mini player progress */
const off=el('div','offline');off.textContent='You’re offline. YouTube songs won’t play.';document.body.append(off);
const net=()=>off.hidden=navigator.onLine;addEventListener('online',net);addEventListener('offline',net);net();
const mini=document.querySelector('.m-mini'),line=el('i','m-line');
document.body.append(line);

let prev;
setInterval(()=>{
 if(cur&&cur!==prev){prev=cur;a=b=null;loop.textContent='Loop A–B';}
 saved.hidden=$('favs').hidden;tools.hidden=$('list').hidden||!crate.length},1000);
setInterval(()=>{if(!cur)return;const[p,d]=P[cur.src].pos();if(b!==null&&p>=b)P[cur.src].to(a);line.style.width=(d?p/d*100:0)+'%'},250);
})();
;
/* ===== one bento grid for the welcome page ===== */
(()=>{const w=document.querySelector('.welcome'),q=x=>w.querySelector(x),box=c=>{const e=document.createElement('div');e.className=c;return e};
const grid=box('bb'),hero=box('tile b-hero');
for(const x of['.pill','.hero','h1','.lead','.cta','#w-msg'])q(x)&&hero.append(q(x));
hero.append(box('beam'));
const cards=[...w.querySelectorAll('.bento .card')];cards.forEach((c,i)=>c.classList.add('b-f'+i));
grid.append(hero,...[q('.t-find'),q('.flow'),...cards,q('.w-mq')].filter(Boolean));
q('.w-in').prepend(grid);q('.bento')?.remove();q('.studio-grid')?.remove()})();
/* ===== now playing, synced between devices signed in to the same account ===== */
(()=>{let dev=store.get('device');if(!dev){dev=Math.random().toString(36).slice(2);store.set('device',dev)}
const kind=matchMedia('(pointer:coarse)').matches?'phone':'computer';
const card=document.createElement('div');card.className='glass sync';card.hidden=true;card.setAttribute('role','status');
card.innerHTML='<span><small></small><b></b></span><button type="button" class="main">Listen here</button><button type="button" aria-label="Dismiss">×</button>';document.body.append(card);
const[info,listen,close]=card.children;let watching='',stopWatching,remote=null,hidden='',sent='',sentAt=0,mine=false;
listen.onclick=async()=>{const n=remote;if(!n)return;const w=document.querySelector('.welcome');if(!w.hidden)w.querySelector('#w-skip').click();
 let t=crate.find(x=>x.id===n.id);if(!t){addTrack('youtube',n.id,n.title,n.artist);t=crate[crate.length-1]}
 await put(t);const at=n.pos+(n.playing?(Date.now()-n.at)/1000:0);setTimeout(()=>cur===t&&P.youtube.to(at),1200)};
close.onclick=()=>{hidden=remote?.id||'';card.hidden=true};
function show(){const n=remote,age=n?Date.now()-n.at:0;
 if(!n||n.dev===dev||n.id===hidden||age>864e5||(playing&&cur?.id===n.id)){card.hidden=true;return}
 info.firstChild.textContent=(n.playing&&age<6e4?'Playing on your ':'Last played on your ')+n.kind;info.lastChild.textContent=n.title;card.hidden=false}
setInterval(()=>{const id=session?.user?uid:'';
 if(id!==watching){stopWatching?.();stopWatching=null;watching=id;remote=null;mine=false;sent='';
  if(id)stopWatching=profile().onSnapshot(s=>{remote=s.data()?.now||null;if(remote&&remote.dev!==dev&&remote.playing)mine=false;show()},()=>toast('Sync is blocked. Check your Firestore rules.'))}
 if(id&&cur?.src==='youtube'){const key=cur.id+playing,changed=key!==sent;
  if((changed&&(playing||mine))||(playing&&Date.now()-sentAt>2e4)){sent=key;sentAt=Date.now();mine=true;
   profile().set({now:{dev,kind,id:cur.id,title:cur.title,artist:cur.artist,playing,pos:P.youtube.pos()[0],at:sentAt}},{merge:true}).catch(()=>{})}}
 show()},1000);
})();

;
/* ===== realism.js ===== */
/* Realism pass for the turntable: lighting, materials and small hardware */
(()=>{
const TAU=Math.PI*2;
R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.15;
/* photo-studio reflections: dim room with soft boxes and strip lights */
const env=new THREE.Scene();env.background=new THREE.Color(0x26242a);
for(const[x,y,z,w,h,c]of[[0,9,2,10,6,0xffffff],[-9,3,3,2,9,0xfff1dc],[9,3,-1,1.2,9,0xdcecff],[0,4,-9,12,1,0xffffff],[3,2,9,6,2,0x9a9a9a]]){
 const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:c,side:2}));m.position.set(x,y,z);m.lookAt(0,0,0);env.add(m)}
S.environment=new THREE.PMREMGenerator(R).fromScene(env,.02).texture;
S.traverse(o=>{if(o.isHemisphereLight)o.intensity=.45;if(o.isPointLight&&o.distance===20)o.intensity=.5});
sun.intensity=1.25;sun.color.set(0xfff0dc);sun.shadow.mapSize.set(2048,2048);sun.shadow.radius=4;sun.shadow.bias=-.0004;sun.shadow.normalBias=.02;
Object.assign(sun.shadow.camera,{left:-7,right:7,top:7,bottom:-7});sun.shadow.camera.updateProjectionMatrix();sun.shadow.map?.dispose();sun.shadow.map=null;

const make=(w,h,draw,rx=1,ry=rx)=>{const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=R.capabilities.getMaxAnisotropy();return t};
const streaks=(base,n,light,dark)=>(g,w,h)=>{g.fillStyle=base;g.fillRect(0,0,w,h);for(let i=0;i<n;i++){g.fillStyle=Math.random()<.5?light:dark;g.fillRect(Math.random()*w-100,Math.random()*h,60+Math.random()*240,1)}};
/* walnut grain */
const walnut=make(1024,256,(g,w,h)=>{g.fillStyle='#5a3420';g.fillRect(0,0,w,h);for(let i=0;i<170;i++){const y=Math.random()*h,a=2+Math.random()*6,p=Math.random()*6;g.strokeStyle=Math.random()<.6?`rgba(28,12,5,${.15+Math.random()*.4})`:`rgba(190,125,75,${.08+Math.random()*.2})`;g.lineWidth=.5+Math.random()*2.5;g.beginPath();for(let x=0;x<=w;x+=16)g.lineTo(x,y+Math.sin(x/130+p)*a);g.stroke()}},.22,1.6);
const brush=make(512,512,streaks('#909090',5000,'#ffffff30','#00000038'));
const plate=make(512,512,streaks('#2a2a2f',2200,'#ffffff08','#00000024'),.14);
/* two-tone plinth: brushed top plate, varnished walnut sides */
S.traverse(o=>{if(o.isMesh&&o.geometry===bodyGeo)o.material=[
 new THREE.MeshStandardMaterial({map:plate,roughness:.42,metalness:.7}),
 new THREE.MeshPhysicalMaterial({map:walnut,roughness:.42,metalness:0,clearcoat:.8,clearcoatRoughness:.15,envMapIntensity:.6})]});
/* brushed aluminium everywhere the shared metal is used */
Object.assign(metal,{roughnessMap:brush,roughness:.45,metalness:1,envMapIntensity:1.1});metal.color.set(0xd4d6da);metal.needsUpdate=true;
for(const k of keys){k.material.metalness=1;k.material.roughness=.3}
/* real vinyl: grooves reflect light anisotropically, so two soft fans of light stay put while the disc turns */
const N=2048,prof=document.createElement('canvas');prof.width=N;prof.height=1;
const pg=prof.getContext('2d'),IN=.95,OUT=2.58,px=r=>(r-IN)/(OUT-IN)*N;
/* red = groove cut depth, green = smooth band (lead-in, track gaps, dead wax) */
for(let x=0,v=150;x<N;x++){v=Math.max(70,Math.min(235,v+(Math.random()-.5)*46));pg.fillStyle=`rgb(${v|0},0,0)`;pg.fillRect(x,0,1,1)}
const smooth=(a,b)=>{pg.fillStyle='rgb(40,255,0)';pg.fillRect(px(a),0,px(b)-px(a),1)};
smooth(IN,1.17);smooth(2.5,OUT);for(const r of[1.5,1.83,2.15])smooth(r,r+.022);
const pt=new THREE.CanvasTexture(prof);pt.anisotropy=R.capabilities.getMaxAnisotropy();
face.material=new THREE.ShaderMaterial({uniforms:{prof:{value:pt},art:{value:null}},
vertexShader:`varying vec2 p;varying vec3 wp,ax,ay,an;
void main(){p=position.xy;ax=normalize(mat3(modelMatrix)*vec3(1.,0.,0.));ay=normalize(mat3(modelMatrix)*vec3(0.,1.,0.));an=normalize(mat3(modelMatrix)*vec3(0.,0.,1.));
vec4 w=modelMatrix*vec4(position,1.);wp=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
fragmentShader:`uniform sampler2D prof,art;varying vec2 p;varying vec3 wp,ax,ay,an;
float h(vec2 q){return fract(sin(dot(q,vec2(127.1,311.7)))*43758.5453);}
void main(){
 float r=length(p),a=atan(p.y,p.x),u=(r-.95)/1.63;
 vec4 g=texture2D(prof,vec2(u,.5));float flatBand=g.g;
 vec2 d=p/max(r,.001);
 vec3 T=normalize(ay*d.x-ax*d.y),B=normalize(ax*d.x+ay*d.y),V=normalize(cameraPosition-wp);
 /* loudness of the music shows as faint darker and lighter patches */
 float music=.82+.18*sin(r*23.+sin(a*3.+r*7.)*1.6)*sin(r*9.-a*2.);
 vec3 col=texture2D(art,p/5.16+.5).rgb*(.82+g.r*.3)+g.r*.012;
 vec3 L[2];L[0]=normalize(vec3(-.55,.62,-.56));L[1]=normalize(vec3(.75,.55,.36));
 vec3 C[2];C[0]=vec3(1.,.93,.84);C[1]=vec3(.72,.82,1.);
 float lit=0.;
 for(int i=0;i<2;i++){
  vec3 H=normalize(L[i]+V);
  float th=dot(T,H),s=sqrt(max(0.,1.-th*th));
  float sharp=pow(s,60.),soft=pow(s,9.);
  lit+=soft;
  float grain=.35+1.3*g.r*g.r;
  float tint=dot(B,H)*9.+r*5.;
  vec3 iris=1.+.16*cos(tint+vec3(0.,2.1,4.2));
  col+=C[i]*iris*(sharp*.34+soft*.07)*grain*music*(1.-flatBand);
  col+=C[i]*pow(max(dot(an,H),0.),140.)*(.05+.55*flatBand);
 }
 float f=pow(1.-max(dot(an,V),0.),4.);col+=vec3(.16,.15,.22)*f;
 col+=vec3(.09)*smoothstep(.025,0.,abs(r-2.555));
 /* run-out spiral in the dead wax and lead-in spiral at the rim */
 float turn=a/6.2832;
 float sp=smoothstep(.09,0.,abs(fract((r-.97)/.065-turn)-.5))*(step(.97,r)*step(r,1.16)+step(2.505,r)*step(r,2.555));
 col+=sp*(.025+.09*lit);
 /* hand-etched matrix number */
 vec2 e=vec2(a*75.,r*70.);
 float etch=step(.62,h(floor(e)))*step(1.035,r)*step(r,1.085)*step(.5,a)*step(a,1.35)*step(.3,fract(a*9.));
 col+=etch*(.015+.11*lit);
 /* dust specks ride with the record */
 vec2 c=p*34.,id=floor(c);
 float dust=step(.988,h(id))*smoothstep(.13,.03,length(fract(c)-.2-.6*vec2(h(id+3.),h(id+7.))));
 col+=dust*(.1+.3*lit);
 /* a few hairline scratches, seen mostly where the light falls */
 for(int k=0;k<6;k++){
  float f=float(k),t=h(vec2(f,1.))*6.2832;
  vec2 o=vec2(cos(t),sin(t))*(1.3+h(vec2(f,2.))),n=vec2(cos(t*2.7),sin(t*2.7)),q=p-o;
  float line=smoothstep(.005,0.,abs(dot(q,n)))*smoothstep(.45,.05,abs(dot(q,vec2(-n.y,n.x))));
  col+=line*(.008+.13*lit);
 }
 gl_FragColor=vec4(col,1.);
}`});
/* record styles: a new pressing for each song */
const paint=draw=>{const c=document.createElement('canvas');c.width=c.height=1024;draw(c.getContext('2d'));return c};
const fill=(g,c)=>{g.fillStyle=c;g.fillRect(0,0,1024,1024)};
const seeded=n=>()=>(n=(n*16807)%2147483647)/2147483647;
const blob=(g,x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,TAU);g.fill()};
const splat=(base,cols)=>g=>{const R2=seeded(77);fill(g,base);for(let i=0;i<900;i++){const a=R2()*TAU,d=180+R2()*330,x=512+Math.cos(a)*d,y=512+Math.sin(a)*d,c=cols[i%cols.length];blob(g,x,y,1+R2()**4*22,c);if(i%9===0){g.strokeStyle=c;g.lineWidth=2+R2()*4;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*60,y+Math.sin(a)*60);g.stroke()}}};
const marble=cols=>g=>{const R2=seeded(31);fill(g,cols[0]);g.filter='blur(9px)';for(let i=0;i<70;i++){g.strokeStyle=cols[1+i%(cols.length-1)];g.lineWidth=8+R2()*46;g.beginPath();g.moveTo(R2()*1024,R2()*1024);g.bezierCurveTo(R2()*1024,R2()*1024,R2()*1024,R2()*1024,R2()*1024,R2()*1024);g.stroke()}};
/* solid 3D body: bevelled edge, raised lip, label ridge and centre boss */
record.children[0].visible=record.children[2].visible=false;
const wax=new THREE.MeshPhysicalMaterial({color:0x060607,roughness:.16,metalness:.15,clearcoat:1,clearcoatRoughness:.08,envMapIntensity:.9});
const part=(geo,m,y=0)=>{const o=new THREE.Mesh(geo,m);o.position.y=y;o.castShadow=o.receiveShadow=true;record.add(o);return o};
part(new THREE.LatheGeometry([[0,-.04],[2.55,-.04],[2.598,-.025],[2.622,.004],[2.608,.036],[2.585,.052],[2.565,.05],[2.55,.034],[0,.034]].map(p=>new THREE.Vector2(...p)),160),wax);
for(const[r,t,y]of[[.925,.016,.046],[1.0,.007,.038],[2.5,.006,.035]])part(new THREE.TorusGeometry(r,t,12,160),wax,y).rotation.x=Math.PI/2;
part(new THREE.TorusGeometry(.13,.014,10,48),wax,.058).rotation.x=Math.PI/2;
/* a real pressing is never perfectly flat */
(function warp(t){record.rotation.x=Math.sin(record.rotation.y)*.0035;record.rotation.z=Math.cos(record.rotation.y)*.0035;requestAnimationFrame(warp)})();
/* 40 pressings: 8 patterns x 5 colourways, painted only when first needed */
const conic=(g,stops)=>{const c=g.createConicGradient(0,512,512);stops.forEach(([p,v])=>c.addColorStop(p,v));fill(g,c)};
const patterns={
 solid:([a])=>g=>fill(g,a),
 splatter:([a,b,c])=>splat(a,[b,c]),
 marble:m=>marble(m),
 split:([a,b])=>g=>{fill(g,a);g.fillStyle=b;g.fillRect(512,0,512,1024)},
 swirl:([a,b,c])=>g=>{for(let r=520,i=0;r>0;r-=4,i++){const k=i*.045;[a,b,c].forEach((v,n)=>{g.strokeStyle=v;g.lineWidth=6;g.beginPath();g.arc(512,512,r,k+n*TAU/3,k+(n+1)*TAU/3+.02);g.stroke()})}},
 quarters:([a,b,c])=>g=>conic(g,[a,b,c,a,b,c].flatMap((v,i)=>[[i/6,v],[(i+1)/6,v]])),
 rings:([a,b,c])=>g=>{for(let r=520,i=0;r>0;r-=34,i++)blob(g,512,512,r,[a,b,a,c][i%4])},
 burst:([a,b,c])=>g=>{fill(g,a);const R2=seeded(53);for(let i=0;i<48;i++){const t=i/48*TAU,w=.02+R2()*.09;g.fillStyle=i%2?b:c;g.beginPath();g.moveTo(512,512);g.arc(512,512,520,t,t+w);g.fill()}}
};
const ways=[
 ['#060607','#d9a441','#f4f1e8'],
 ['#8e0f1c','#ff8a3d','#1a0508'],
 ['#1554b8','#7fd4ff','#0a1440'],
 ['#14784f','#d7f25a','#06251a'],
 ['#6b2bbf','#ff4fa3','#2de2e6']
];
const recipes=ways.flatMap(w=>Object.keys(patterns).map(k=>patterns[k](w)));
/* 60 more pressings: 12 trendy patterns x 5 palettes */
(()=>{
const poly=(g,pts,c)=>{g.fillStyle=c;g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.fill()};
const scatter=(g,seed,n,f)=>{const r=seeded(seed);for(let i=0;i<n;i++){const t=r()*TAU,d=200+r()*310;f(512+Math.cos(t)*d,512+Math.sin(t)*d,r,i)}};
const glow=(g,x,y,r,c)=>{const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,c);q.addColorStop(1,c+'00');blob(g,x,y,r,q)};
/* n points round the centre at radius rad(angle) */
const loop=(g,n,rad,c)=>poly(g,Array.from({length:n},(_,i)=>{const t=i/n*TAU,d=rad(t);return[512+Math.cos(t)*d,512+Math.sin(t)*d]}),c);
const trendy=[
 /* holographic foil */
 p=>g=>{conic(g,[...p,...p,p[0]].map((c,i,a)=>[i/(a.length-1),c]));g.globalAlpha=.25;for(let r=200;r<520;r+=46){g.strokeStyle='#fff';g.lineWidth=12;g.beginPath();g.arc(512,512,r,r/90,r/90+2.2);g.stroke()}g.globalAlpha=1},
 /* aurora */
 ([a,...c])=>g=>{fill(g,a);scatter(g,11,18,(x,y,r,i)=>glow(g,x,y,150+r()*190,c[i%3]))},
 /* warped checkerboard */
 ([a,b])=>g=>{fill(g,a);for(let k=0;k<9;k++)for(let i=k%2;i<24;i+=2){const at=(n,d)=>{const t=n/24*TAU+d/150;return[512+Math.cos(t)*d,512+Math.sin(t)*d]},d=170+k*40;poly(g,[at(i,d),at(i+1,d),at(i+1,d+40),at(i,d+40)],b)}},
 /* groovy 70s waves */
 p=>g=>{fill(g,p[0]);for(let k=10;k>0;k--)loop(g,240,t=>170+k*34+22*Math.sin(t*7+k*.35),p[k%4])},
 /* daisies */
 ([a,b,c])=>g=>{fill(g,a);scatter(g,23,55,(x,y,r)=>{const s=18+r()*30;for(let i=0;i<7;i++){const t=i/7*TAU;blob(g,x+Math.cos(t)*s,y+Math.sin(t)*s,s*.55,b)}blob(g,x,y,s*.6,c)})},
 /* terrazzo */
 ([a,...c])=>g=>{fill(g,a);scatter(g,41,420,(x,y,r,i)=>{const s=8+r()*28,o=r()*TAU;poly(g,[0,1,2,3].map(n=>{const t=o+n*TAU/4,d=s*(.4+r());return[x+Math.cos(t)*d,y+Math.sin(t)*d]}),c[i%3])})},
 /* leopard */
 ([a,b,c])=>g=>{fill(g,a);scatter(g,61,190,(x,y,r)=>{const s=14+r()*20,o=r()*TAU;blob(g,x,y,s*.75,b);g.strokeStyle=c;g.lineWidth=s*.45;for(let i=0;i<3;i++){g.beginPath();g.arc(x,y,s,o+i*2.1,o+i*2.1+1.3);g.stroke()}})},
 /* synthwave sunset */
 ([a,b,c,d])=>g=>{fill(g,a);const q=g.createLinearGradient(0,0,0,560);q.addColorStop(0,c);q.addColorStop(1,b);blob(g,512,430,410,q);g.fillStyle=a;for(let i=0;i<7;i++)g.fillRect(0,340+i*36,1024,4+i*3);g.fillRect(0,600,1024,424);g.strokeStyle=d;g.lineWidth=5;g.beginPath();for(let i=-12;i<=12;i++){g.moveTo(512+i*20,600);g.lineTo(512+i*130,1024)}for(let y=600,s=16;y<1024;y+=s,s*=1.3){g.moveTo(0,y);g.lineTo(1024,y)}g.stroke()},
 /* galaxy */
 ([a,b,c])=>g=>{fill(g,'#070514');for(let i=0;i<150;i++){const k=i/150,t=k*9+(i%2)*Math.PI;glow(g,512+Math.cos(t)*(150+k*360),512+Math.sin(t)*(150+k*360),70,i%3?b:c)}scatter(g,71,700,(x,y,r)=>blob(g,x,y,r()**3*4+.6,'#fff'))},
 /* tie-dye */
 p=>g=>{fill(g,p[0]);g.filter='blur(7px)';for(let k=12;k>0;k--)loop(g,200,t=>140+k*33+38*Math.sin(t*6+k)+14*Math.sin(t*17),p[k%4]);g.filter='none'},
 /* liquid chrome */
 ([,a,b])=>g=>marble(['#c9ced8','#ffffff','#20242e',a,'#8a93a6',b,'#eef1f7'])(g),
 /* hearts */
 ([a,b,c])=>g=>{fill(g,a);scatter(g,83,80,(x,y,r,i)=>{const s=16+r()*24;g.fillStyle=i%3?b:c;g.beginPath();g.moveTo(x,y+s);g.bezierCurveTo(x-s*2,y-s*.3,x-s*.7,y-s*1.5,x,y-s*.4);g.bezierCurveTo(x+s*.7,y-s*1.5,x+s*2,y-s*.3,x,y+s);g.fill()})}
];
const trends=[
 ['#ffb3d9','#a8e6ff','#c9b6ff','#fff3a8'], /* Y2K pastel */
 ['#2b0a3d','#ff5e62','#ffb347','#ff2d95'], /* sunset */
 ['#e9e4c9','#7a9b57','#3f5b32','#d98c5f'], /* matcha */
 ['#0b0f2e','#00f0ff','#ff00c8','#b6ff00'], /* neon */
 ['#f6e7a1','#c8102e','#5a0a18','#ff9bb0']  /* butter and cherry */
];
recipes.push(...trends.flatMap(p=>trendy.map(make=>make(p))));
})();
let tex=null,cur=-1,next=1;
const wear=i=>{if(i===cur)return;cur=i;tex?.dispose();const art=paint(recipes[i]),[r,g,b]=art.getContext('2d').getImageData(1010,512,1,1).data;wax.color.setRGB(r/255,g/255,b/255);wax.emissive.copy(wax.color).multiplyScalar(.14);tex=new THREE.CanvasTexture(art);tex.anisotropy=R.capabilities.getMaxAnisotropy();face.material.uniforms.art.value=tex};
wear(0);
/* a new pressing every time a record is put on, even if the song is one you have heard */
addEventListener('newrecord',()=>wear(next++*11%recipes.length));
labelMat.color.set(0xc8c8c8);labelMat.roughness=.9;
/* printed paper label: grain, pressing ring, soft worn edge and spindle hole */
const paper=()=>{const c=labelMat.map?.image;if(!c?.getContext)return;const g=c.getContext('2d'),w=c.width,m=w/2;
 g.save();for(let i=0;i<5000;i++){g.fillStyle=i%2?'rgba(255,255,255,.09)':'rgba(0,0,0,.09)';g.fillRect(Math.random()*w,Math.random()*w,1.5,1.5)}
 const ring=(r,col,line)=>{g.strokeStyle=col;g.lineWidth=w*line;g.beginPath();g.arc(m,m,w*r,0,TAU);g.stroke()};
 ring(.34,'rgba(0,0,0,.22)',.008);ring(.332,'rgba(255,255,255,.2)',.004);ring(.49,'rgba(0,0,0,.25)',.018);
 ring(.034,'rgba(255,255,255,.35)',.008);g.fillStyle='#08080a';g.beginPath();g.arc(m,m,w*.028,0,TAU);g.fill();g.restore();labelMat.map.needsUpdate=true};
paper();addEventListener('newrecord',paper);

const put3=(geo,m,x,y,z,p=S)=>{const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p.add(o);return o};
/* strobe dots on the platter rim */
const dotGeo=new THREE.BoxGeometry(.028,.028,.012),dotMat=new THREE.MeshStandardMaterial({color:0x111111,roughness:.6});
for(let i=0;i<160;i++){const a=i/160*Math.PI*2;put3(dotGeo,dotMat,-1+Math.cos(a)*2.79,.13,Math.sin(a)*2.79).rotation.y=Math.PI/2-a}
/* knurled counterweight */
for(let i=0;i<48;i++){const a=i/48*Math.PI*2,r=put3(new THREE.BoxGeometry(.016,.016,.34),metal,Math.cos(a)*.302,Math.sin(a)*.302,-.66,arm);r.rotation.z=a}
/* slotted screws in the four corners */
for(const x of[-3.9,3.9])for(const z of[-2.8,2.8]){put3(new THREE.CylinderGeometry(.09,.1,.035,32),metal,x,.02,z);put3(new THREE.BoxGeometry(.13,.006,.022),dotMat,x,.041,z).rotation.y=Math.random()*3}
})();

/* finish pass: polished hardware, satin trim, soft contact shadows, feet and arm rest */
(()=>{
const TAU=Math.PI*2;
Object.assign(metal,{roughness:.26,envMapIntensity:1.45});metal.color.set(0xe6e7ea);
const trim=new THREE.MeshStandardMaterial({color:0x9a958c,metalness:1,roughness:.24,envMapIntensity:1.3});
S.traverse(o=>{if(o.isMesh&&o.material.isMeshBasicMaterial&&o.material.color?.getHex()===0xb9a6ff)o.material=trim});
sun.intensity=1.5;R.toneMappingExposure=1.05;
const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d'),gr=g.createRadialGradient(128,128,60,128,128,128);
gr.addColorStop(0,'rgba(0,0,0,.75)');gr.addColorStop(.6,'rgba(0,0,0,.35)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,256,256);
const soft=new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),transparent:true,depthWrite:false});
const shade=(x,z,w,d,y=.006)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,d),soft);m.rotation.x=-Math.PI/2;m.position.set(x,y,z);S.add(m)};
shade(-1,.08,6.5,6.3);shade(2.95,-1.62,2.1,2.1);
S.updateMatrixWorld(true);
for(const k of keys){const p=k.getWorldPosition(new THREE.Vector3()),s=new THREE.Box3().setFromObject(k).getSize(new THREE.Vector3());shade(p.x+.04,p.z+.06,s.x*1.8,s.z*1.8)}
const rubber=new THREE.MeshStandardMaterial({color:0x0b0b0c,roughness:.85});
const put=(geo,m,x,y,z)=>{const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;S.add(o);return o};
for(const x of[-3.6,3.6])for(const z of[-2.5,2.5]){put(new THREE.CylinderGeometry(.36,.32,.26,48),metal,x,-.76,z);put(new THREE.CylinderGeometry(.3,.3,.08,48),rubber,x,-.93,z)}
/* cueing arm rest beside the platter */
put(new THREE.CylinderGeometry(.06,.09,.5,32),metal,2.68,.25,.55);put(new THREE.BoxGeometry(.24,.06,.12),rubber,2.68,.52,.55);
})();
/* dashboard banner shows the real deck: a live copy of the player's render */
addEventListener('load',()=>{
const w=document.querySelector('.welcome'),hero=w?.querySelector('.b-hero>.hero');if(!hero)return;
const c=document.createElement('canvas');c.className='livedeck';c.width=960;c.height=720;c.setAttribute('role','img');c.setAttribute('aria-label','Vinylogue turntable');hero.replaceChildren(c);
const g=c.getContext('2d'),v=new THREE.Vector3(),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let odd=0;(function copy(){requestAnimationFrame(copy);if(w.hidden||(LITE&&(odd^=1)))return;
 if(!calm)record.rotation.y-=LITE?.024:.012;
 R.forced=true;R.render(S,C);R.forced=false;
 let x0=1,x1=-1,y0=1,y1=-1;for(const x of[-4.4,4.4])for(const y of S.scale.x<1?[-2.4,4]:[-1,1.45])for(const z of[-3.2,3.2]){v.set(x,y,z).project(C);x0=Math.min(x0,v.x);x1=Math.max(x1,v.x);y0=Math.min(y0,v.y);y1=Math.max(y1,v.y)}
 const W=R.domElement.width,H=R.domElement.height,sx=(x0+1)/2*W,sy=(1-y1)/2*H,sw=(x1-x0)/2*W,sh=(y1-y0)/2*H,k=Math.min(c.width/sw,c.height/sh);
 g.clearRect(0,0,c.width,c.height);g.drawImage(R.domElement,sx,sy,sw,sh,(c.width-sw*k)/2,(c.height-sh*k)/2,sw*k,sh*k)})();
});

;
try{
/* ===== studio.js ===== */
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
const html=(...a)=>card(...a).outerHTML;
const dash=mk('kit',
html('s4 hero-k','',`<h2>Good ${hr<12?'morning':hr<17?'afternoon':'evening'}</h2><p class="type"></p>`)+
html('s2','', '<div class="who"><i>♪</i><b>Listener</b><small class="badge">Idle</small></div><div class="prog"><u></u></div><small>Track progress</small>'));
q('.welcome .bb').after(dash);

/* player */
const pop=mk('pop glass');document.body.append(pop);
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
let last='';
function changed(){const t=g('title').textContent;if(t!==last&&t!=='Pick a record'){last=t;pop.textContent='Now playing: '+t;pop.classList.add('show');setTimeout(()=>pop.classList.remove('show'),2500)}}
new MutationObserver(changed).observe(g('title'),{childList:true,subtree:true,characterData:true});
changed();
const line='Your records are warm and ready.';let n=0;const ty=setInterval(()=>{q('.type').textContent=line.slice(0,++n);if(n>=line.length)clearInterval(ty)},45);
const sec=t=>t.split(':').reduce((a,b)=>a*60+ +b,0);
setInterval(()=>{const on=playing(),total=sec(g('t1').textContent),p=total?Math.round(sec(g('t0').textContent)/total*100):0;
 document.body.classList.toggle('spinning',on);document.querySelectorAll('.badge').forEach(e=>e.textContent=on?'Playing':'Idle');
 q('.prog u').style.width=p+'%';},500);
})();

}catch(e){console.error(e)}
;
try{
/* ===== retro.js ===== */
/* retro model: a horn gramophone; the record is shared with the modern deck */
(()=>{
const T=THREE,G=new T.Group();G.visible=false;S.add(G);
const lids=[]; /* [lid, support rods, open pose, closed pose]; pose = [angle, height, length, depth] */
const tex=(w,h,draw)=>{const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'));const t=new T.CanvasTexture(c);t.anisotropy=8;return t};
const grain=(g,w,h,base,across)=>{g.save();if(across){g.translate(w,0);g.rotate(Math.PI/2);[w,h]=[h,w]}
g.fillStyle=base;g.fillRect(0,0,w,h);const R2=(a,b)=>a+Math.random()*(b-a);
for(let y=0;y<h;y+=R2(3,13)){const amp=R2(3,16),ph=R2(0,7);g.strokeStyle=Math.random()<.72?`rgba(32,10,2,${R2(.18,.62)})`:`rgba(255,190,110,${R2(.08,.24)})`;g.lineWidth=R2(.8,6);g.beginPath();for(let x=0;x<=w;x+=16){const v=y+amp*Math.sin(x/w*6.283+ph)+amp*.4*Math.sin(x/w*18.85+ph*2);x?g.lineTo(x,v):g.moveTo(x,v)}g.stroke()}
for(let i=0;i<5200;i++){g.fillStyle='rgba(25,8,0,.38)';g.fillRect(R2(0,w),R2(0,h),R2(2,9),1)}g.restore()};
const std=o=>new T.MeshPhysicalMaterial(o);
const oak=std({color:0xa08070,map:tex(512,512,g=>grain(g,512,512,'#8a4a1c')),roughness:.4,clearcoat:.7,clearcoatRoughness:.2,envMapIntensity:.6});
const nickel=std({color:0x9b948a,metalness:1,roughness:.3,envMapIntensity:1.2});
const felt=std({color:0x123d22,roughness:.95});
const add=(geo,m,x=0,y=0,z=0,p=G)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p.add(o);return o};
const box=(w,h,d,x,y,z,m=oak)=>add(new T.BoxGeometry(w,h,d),m,x,y,z);
/* cabinet: moulded top and foot, fluted corner posts */
box(8.5,.14,6.5,0,-.07,0);box(8.3,.14,6.3,0,-.2,0);box(7.9,1.9,5.9,0,-1.2,0);
box(8.3,.16,6.3,0,-2.22,0);box(8.7,.22,6.7,0,-2.4,0);box(9.1,.2,7.1,0,-2.6,0);
for(const x of[-3.95,3.95])for(const z of[-2.85,2.85]){box(.5,1.9,.5,x,-1.2,z);for(const d of[-.13,0,.13])for(const[dx,dz]of[[d,Math.sign(z)*.26],[Math.sign(x)*.26,d]])add(new T.CylinderGeometry(.045,.045,1.6,10),oak,x+dx,-1.2,z+dz)}
/* platter with green felt edge */
add(new T.CylinderGeometry(2.78,2.82,.2,96),nickel,-1,.1,0);add(new T.TorusGeometry(2.69,.09,12,128),felt,-1,.21,0).rotation.x=Math.PI/2;
add(new T.CylinderGeometry(.05,.05,.4,16),nickel,-1,.45,0);
/* winding crank */
const tube=(pts,r,m)=>add(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p)),false,'catmullrom',.2),64,r,20),m);
/* fluted wooden horn with a carved dark rim */
const mouth=new T.Vector3(-3,3.3,-1.8),dir=new T.Vector3(-.6,.46,.65).normalize(),L=4.2;
const pts=Array.from({length:49},(_,i)=>{const t=i/48;return new T.Vector2(.28+2.32*Math.pow(t,2.6),t*L)});
const hg=new T.LatheGeometry(pts,192),a=hg.attributes.position;
for(let i=0;i<a.count;i++){const x=a.getX(i),z=a.getZ(i),t=a.getY(i)/L,k=1+.07*Math.min(t,.9)*Math.abs(Math.sin(Math.atan2(z,x)*12));a.setX(i,x*k);a.setZ(i,z*k)}
hg.computeVertexNormals();
const horn=add(hg,std({color:0xc49070,side:T.DoubleSide,roughness:.36,clearcoat:.6,envMapIntensity:.55,map:tex(1024,512,g=>{grain(g,1024,512,'#a5501a',true);
 for(let i=0;i<24;i++){const x=i*1024/24,q=g.createLinearGradient(x,0,x+1024/24,0);q.addColorStop(0,'rgba(50,12,0,.6)');q.addColorStop(.5,'rgba(255,170,90,.28)');q.addColorStop(1,'rgba(50,12,0,.6)');g.fillStyle=q;g.fillRect(x,30,1024/24,300)}
 g.fillStyle='#3a1a10';g.fillRect(0,0,1024,62);g.strokeStyle='#a9795a';g.lineWidth=3;for(let x=0;x<1024;x+=8){g.beginPath();g.moveTo(x,2);g.lineTo(x+5,16);g.stroke()}
 for(let i=0;i<32;i++){g.beginPath();g.ellipse(i*32+16,38,7,15,0,0,7);g.fillStyle='#160805';g.fill();g.stroke()}})}));
horn.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),dir);horn.position.copy(mouth).addScaledVector(dir,-L);
const lip=add(new T.TorusGeometry(2.66,.07,12,128),std({color:0x3a1a10,roughness:.35}),mouth.x,mouth.y,mouth.z);lip.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),dir);
/* elbow, tone arm and sound box */
const n=horn.position;
tube([[3.4,0,-2.5],[3.3,1.6,-2.9],[2.2,n.y-.3,-3.6],[n.x+.5,n.y,n.z-.3],[n.x,n.y,n.z]],.27,nickel);

/* portable wind-up player in a black case */
const P=new T.Group();P.visible=false;S.add(P);
{
const leather=std({color:0x141316,roughness:.6,envMapIntensity:.35,bumpScale:.012,bumpMap:tex(256,256,g=>{g.fillStyle='#777';g.fillRect(0,0,256,256);for(let i=0;i<5000;i++){g.fillStyle=i%2?'#aaa':'#444';g.fillRect(Math.random()*256,Math.random()*256,2,2)}})});
const chrome=std({color:0xd8dadd,metalness:1,roughness:.16,envMapIntensity:1.3});
const b=(w,h,d,x,y,z,m=leather,p=P)=>add(new T.BoxGeometry(w,h,d),m,x,y,z,p);
const cy=(r,h,m,x,y,z,p=P)=>add(new T.CylinderGeometry(r,r,h,40),m,x,y,z,p);
const rod=(pts,r,m)=>add(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p)),false,'catmullrom',.25),64,r,20),m,0,0,0,P);
/* case, rim and wooden motor board */
b(8.4,1.3,6.8,0,-.75,.2);
for(const z of[-3.2,3.6])b(8.4,.28,.2,0,.04,z);
for(const x of[-4.1,4.1])b(.2,.28,6.6,x,.04,.2);
b(8,.1,6.6,0,-.08,.2,oak);
cy(2.72,.24,chrome,-1,.08,0);cy(.05,.4,chrome,-1,.45,0);
for(const x of[-4.15,4.15])for(const z of[-3.25,3.65])b(.3,.34,.3,x,.05,z,chrome);
/* latches, handle and speed lever */
for(const x of[-2.6,2.6])b(.45,.4,.08,x,-.45,3.64,chrome);
rod([[-1.15,-.72,3.66],[-1,-.82,3.96],[-.6,-.85,4.02],[.6,-.85,4.02],[1,-.82,3.96],[1.15,-.72,3.66]],.11,leather);
for(const x of[-1.15,1.15]){b(.42,.34,.06,x,-.7,3.63,chrome);cy(.13,.16,chrome,x,-.72,3.69).rotation.x=Math.PI/2}

/* open lid on its hinge, with stay arm and a name plate */
const lid=new T.Group();lid.position.set(0,.18,-3.35);lid.rotation.x=-.5;P.add(lid);lid.scale.set(1.2,.82,1);
b(7,6.6,.3,0,3.3,-.25,leather,lid);
for(const x of[-3.4,3.4])b(.2,6.6,.55,x,3.3,.1,leather,lid);
for(const y of[.1,6.5])b(7,.2,.55,0,y,.1,leather,lid);
const plate=std({metalness:.6,roughness:.35,map:tex(512,256,g=>{g.fillStyle='#b9923f';g.fillRect(0,0,512,256);g.strokeStyle='#3a2a08';g.lineWidth=8;g.strokeRect(16,16,480,224);g.fillStyle='#2a1c04';g.font='italic 700 76px serif';g.textAlign='center';g.fillText('Vinylogue',256,135);g.font='30px serif';g.fillText('portable gramophone',256,190)})});
b(2.2,1.1,.04,0,4.3,-.08,plate,lid);
lids.push([lid,[rod([[-3.95,.2,-1.6],[-4.05,1.4,-3],[-4,2.3,-3.9]],.05,chrome)],[-.5,.18,.82,1],[Math.PI/2,1,1.07,2.2]]);
/* gooseneck tone arm and sound box */

/* side crank */
}
/* finer detail on all three models */
{
const brass=std({color:0xb58a43,metalness:1,roughness:.28,envMapIntensity:1.2}),dark=std({color:0x120d0a,roughness:.5});
const screw=(p,x,y,z,m=brass,face='y')=>{const o=new T.Group();o.position.set(x,y,z);if(face==='z')o.rotation.x=Math.PI/2;p.add(o);add(new T.CylinderGeometry(.075,.085,.035,24),m,0,0,0,o);add(new T.BoxGeometry(.11,.006,.02),dark,0,.02,0,o).rotation.y=Math.random()*3};
/* gramophone: red-brown horn interior with raised ribs, brass collars and screws */
const inner=horn.material.clone();inner.side=T.BackSide;inner.color.set(0x7a3424);inner.roughness=.28;inner.clearcoat=1;
horn.material.side=T.FrontSide;
const ih=add(horn.geometry,inner);ih.position.copy(horn.position);ih.quaternion.copy(horn.quaternion);
const prof=t=>.28+2.32*Math.pow(t,2.6);
for(let i=0;i<24;i++){const a=(i+.5)/24*Math.PI*2+Math.PI/24;
 const c=new T.CatmullRomCurve3(Array.from({length:12},(_,n)=>{const t=.08+n/11*.82,r=prof(t)*1.01;return new T.Vector3(Math.cos(a)*r,t*L,Math.sin(a)*r)}));
 add(new T.TubeGeometry(c,32,.022,6),oak,0,0,0,horn)}
for(const t of[.015,.07])add(new T.TorusGeometry(prof(t)+.03,.05,12,48),brass,0,t*L,0,horn).rotation.x=Math.PI/2;
for(const x of[-3.9,1.9])for(const z of[-2.9,2.9])screw(G,x,.02,z);
for(const x of[-3,1])for(const z of[2.87])screw(G,x,-.5,z,brass,'z');
/* portable: stitching, riveted corners, needle tin */
const thread=std({color:0x8d8676,roughness:.8});
for(let x=-3.9;x<=3.9;x+=.22)for(const y of[-.2,-1.3])add(new T.BoxGeometry(.11,.022,.012),thread,x,y,3.708,P);
for(const x of[-4.12,4.12])for(const z of[-3.22,3.62])for(const y of[-.3,-1.2])screw(P,x,y,z+(z>0?.1:-.1),brass,'z');
for(const x of[-3.95,1.95])for(const z of[-2.95,3.2])screw(P,x,.0,z);
/* modern: walnut veneer plinth */
const walnut=tex(512,512,g=>grain(g,512,512,'#4a2a16'));walnut.wrapS=walnut.wrapT=T.RepeatWrapping;walnut.repeat.set(.16,.16);
S.children.forEach(o=>{if(o.isMesh&&o.geometry.type==='ExtrudeGeometry')o.material=std({map:walnut,color:0x7a5a4c,roughness:.3,clearcoat:1,clearcoatRoughness:.12,envMapIntensity:.7})});
}
/* grounding shadows, wood pores, aged metal and a scalloped horn edge */
{
const soft=new T.MeshBasicMaterial({transparent:true,depthWrite:false,map:tex(256,256,g=>{g.filter='blur(22px)';g.fillStyle='rgba(0,0,0,.8)';g.fillRect(48,48,160,160)})});
for(const[p,w,d,y]of[[G,10,10,-2.695],[P,10.4,10.4,-1.4]])add(new T.PlaneGeometry(w,d),soft,-1,y,.1,p).rotation.x=-Math.PI/2;
const speckle=(base,n,dot,size)=>{const t=tex(512,512,g=>{g.fillStyle=base;g.fillRect(0,0,512,512);g.fillStyle=dot;for(let i=0;i<n;i++)g.fillRect(Math.random()*512,Math.random()*512,size[0]*Math.random()+.5,size[1]*Math.random()+.5)});t.wrapS=t.wrapT=T.RepeatWrapping;return t};
const pores=speckle('#ccc',5000,'#333',[1.5,9]),age=speckle('#aaa',2600,'#fff',[5,5]);
const seen=new Set();
for(const root of[G,P,...S.children.filter(o=>o.geometry?.type==='ExtrudeGeometry')])root.traverse(o=>{const m=o.material;if(!m||seen.has(m)||m===soft)return;seen.add(m);
 if(m.metalness===1){m.roughnessMap=age;m.roughness=Math.min(1,m.roughness*1.1);m.needsUpdate=true}
 else if(m.map&&m.clearcoat){m.bumpMap=pores;m.bumpScale=.006;m.needsUpdate=true}});
}
/* printed button caps */
const ICONS={play:['▶❚❚','PLAY','#9d1c1c'],next:['▶▶|','NEXT','#1d3f66'],mute:['✕','MUTE','#3a3a40'],33:['33','RPM','#1c120a'],45:['45','RPM','#1c120a']};
const face=a=>{const[i,t,c]=ICONS[a];return new T.MeshBasicMaterial({toneMapped:false,map:tex(256,256,g=>{g.fillStyle=c;g.fillRect(0,0,256,256);g.fillStyle='#fff6df';g.textAlign='center';g.font='700 92px sans-serif';g.fillText(i,128,132);g.font='700 48px sans-serif';g.fillText(t,128,198)})})};
/* 80s wooden music centre: record deck on top, radio and speakers in front */
const H=new T.Group();H.visible=false;S.add(H);
const hifiKeys=[];
{
const wood=std({map:tex(512,512,g=>grain(g,512,512,'#5a2c14')),color:0xc09a86,roughness:.3,clearcoat:1,clearcoatRoughness:.15,envMapIntensity:.5});
const black=std({color:0x0e0e10,roughness:.45,envMapIntensity:.4}),steel=std({color:0xc9cbce,metalness:1,roughness:.25});
const b=(w,h,d,x,y,z,m=wood,p=H)=>add(new T.BoxGeometry(w,h,d),m,x,y,z,p);
b(8.4,2.9,6.2,0,-1.6,0);
for(const x of[-4.05,4.05])b(.3,.7,6.2,x,.2,0);
for(const z of[-2.95,2.95])b(7.8,.7,.3,0,.2,z);
add(new T.CylinderGeometry(2.72,2.72,.2,96),black,-1,.1,0,H);add(new T.CylinderGeometry(.05,.05,.4,16),steel,-1,.45,0,H);
for(const x of[-3.7,3.7])for(const z of[-2.7,2.7])b(.6,.2,.6,x,-3.1,z,black);
/* speakers: slotted grille and cones */
const mesh=std({roughness:.6,metalness:.4,map:tex(256,256,g=>{g.fillStyle='#08080a';g.fillRect(0,0,256,256);g.fillStyle='#34343a';for(let y=4;y<256;y+=10)for(let x=4+(y%20?5:0);x<256;x+=10){g.beginPath();g.arc(x,y,2.4,0,7);g.fill()}for(const r of[92,66,28]){g.strokeStyle='#000c';g.lineWidth=9;g.beginPath();g.arc(128,128,r,0,7);g.stroke()}})});
for(const x of[-3.15,3.15]){b(1.85,.55,.08,x,-.65,3.12,black);b(1.65,.38,.04,x,-.65,3.17,mesh);b(1.85,1.8,.08,x,-2,3.12,black);b(1.65,1.62,.04,x,-2,3.17,mesh)}
/* centre panel: everything flat is painted, so the lettering stays sharp */
const panel=std({roughness:.4,envMapIntensity:.3,map:tex(1024,688,g=>{g.fillStyle='#17171a';g.fillRect(0,0,1024,688);g.fillStyle='#050608';g.fillRect(70,50,884,170);
 g.textAlign='center';g.font='24px sans-serif';g.fillStyle='#9fd8e0';['88','92','96','100','104','108'].forEach((t,i)=>{g.fillText(t,160+i*110,180);for(let n=0;n<5;n++)g.fillRect(130+i*110+n*16,110,3,n?22:40)});g.fillStyle='#ff5a36';g.fillRect(480,70,6,140);g.font='700 70px monospace';g.fillText('88',870,160);
 g.fillStyle='#e8e8ea';g.font='600 26px sans-serif';[['SPEED',190,262],['MUTE',834,262],['VOLUME',512,262]].forEach(([t,x,y])=>g.fillText(t,x,y));
 g.fillStyle='#000';g.fillRect(230,610,564,52);g.fillStyle='#ddd';g.font='italic 700 32px serif';g.fillText('Vinylogue',512,647)})});
b(4.2,2.82,.06,0,-1.57,3.13,panel);
const at=(px,py)=>[(px/1024-.5)*4.2,-.16-py/688*2.82];
const knob=(px,py,r,act)=>{r*=1.15;const[x,y]=at(px,py),k=add(new T.CylinderGeometry(r*.92,r,.24,40),steel.clone(),x,y,3.27,H);k.rotation.x=Math.PI/2;add(new T.BoxGeometry(.03,.02,r*.8),black,0,.13,-r*.5,k);if(act){k.userData.act=act;hifiKeys.push(k);add(new T.CircleGeometry(r*.8,40),face(act),0,.125,0,k).rotation.x=-Math.PI/2}};
knob(130,370,.19,'33');knob(250,370,.19,'45');knob(834,350,.3,'mute');
for(const[px,t,act]of[[450,'▶❚❚','play'],[700,'▶▶|','next']]){const[x,y]=at(px,540),k=b(1,.42,.22,x,y,3.24,std({color:0xffffff,roughness:.35,metalness:.5,map:tex(256,90,g=>{g.fillStyle='#b9bcc1';g.fillRect(0,0,256,90);g.fillStyle='#111';g.font='44px sans-serif';g.textAlign='center';g.fillText(t,128,60)})}));k.userData.act=act;hifiKeys.push(k);add(new T.PlaneGeometry(.8,.38),face(act),0,0,.115,k)}
/* open lid on brass stays */
const top=new T.Group();top.position.set(0,.55,-3.1);top.rotation.x=-.75;H.add(top);
b(8.4,4.4,.22,0,2.2,-.15,wood,top);for(const x of[-4.08,4.08])b(.24,4.4,.55,x,2.2,.2,wood,top);b(8.4,.24,.55,0,4.3,.2,wood,top);
b(2.6,.5,.02,0,2.7,-.02,std({transparent:true,metalness:.8,roughness:.3,map:tex(512,100,g=>{g.fillStyle='#e6d3a8';g.font='600 60px serif';g.textAlign='center';g.fillText('V I N Y L O G U E',256,70)})}),top);
lids.push([top,[-3.9,3.9].map(x=>add(new T.TubeGeometry(new T.LineCurve3(new T.Vector3(x,.5,-1.7),new T.Vector3(x,2,-3.4)),8,.045,10),steel,0,0,0,H)),[-.75,.55,1,1],[Math.PI/2,1.36,1.41,1.7]]);
}
/* working buttons and a tone arm that follows the song, on both older models */
let mode='modern';const modernKeys=keys.slice(),sets={modern:modernKeys},arms={};
for(const[id,root,metal,y]of[['retro',G,std({color:0xb58a43,metalness:1,roughness:.3}),0],['case',P,std({color:0xd8dadd,metalness:1,roughness:.18}),0],['hifi',H,std({color:0xd8dadd,metalness:1,roughness:.2}),0]]){
 const list=sets[id]=id==='hifi'?hifiKeys:[];
 for(const[act,x,z,r]of id==='retro'?[['play',3.55,2.15,.46]]:id!=='case'?[]:[['play',3.55,2.15,.46],['next',3.7,-.05,.38],['mute',3.7,1.02,.38],['33',2.1,2.68,.3],['45',2.85,2.68,.3]]){
  add(new T.CylinderGeometry(r+.06,r+.1,.1,40),metal,x,y+.05,z,root);
  const k=add(new T.CylinderGeometry(r,r,.24,40),metal.clone(),x,y+.2,z,root);k.userData.act=act;list.push(k);
  add(new T.CircleGeometry(r*.86,40),face(act),0,.122,0,k).rotation.x=-Math.PI/2}
 add(new T.CylinderGeometry(.42,.48,.3,32),metal,2.9,.15,-1.7,root);
 const A=arms[id]=new T.Group();A.position.set(2.9,.66,-1.7);root.add(A);
 const path=new T.CatmullRomCurve3([[0,-.4,0],[0,.15,0],[.1,.4,.7],[.2,.4,1.9],[0,.25,2.9],[-.16,.1,3.4]].map(p=>new T.Vector3(...p)));
 add(new T.TubeGeometry(path,64,.12,20),metal,0,0,0,A);
 const h=(r,d,m,z)=>add(new T.CylinderGeometry(r,r,d,40),m,-.16,.02,z,A).rotation.x=Math.PI/2;
 h(.42,.2,metal,3.45);h(.32,.02,std({color:0x20140c,metalness:.6,roughness:.3}),3.56);h(.09,.06,metal,3.57);
 add(new T.CylinderGeometry(.015,.03,.4,8),metal,-.16,-.45,3.45,A);
}
(function follow(){requestAnimationFrame(follow);const A=arms[mode];if(A){A.rotation.y=arm.rotation.y;A.rotation.x=arm.rotation.x}})();
const vols=[],spin=[];window.vol0=()=>vols.filter(o=>{let p=o;while(p&&p.visible)p=p.parent;return!p})[0];
{const gold=std({color:0xd4a84e,metalness:1,roughness:.22,envMapIntensity:1.4}),steel=std({color:0xe0e2e6,metalness:1,roughness:.18,envMapIntensity:1.4}),black=std({color:0x0d0d0f,roughness:.3,clearcoat:1});
const knob=(p,x,y,z,r,m,front)=>{const o=new T.Group();o.position.set(x,y,z);if(front)o.rotation.x=Math.PI/2;p.add(o);const k=new T.Group();o.add(k);
 add(new T.CylinderGeometry(r*.92,r,.34,48),m,0,.17,0,k);add(new T.BoxGeometry(.08,.03,r*.85),black,0,.355,-r*.45,k);vols.push(k);spin.push([k,'y',-1])};
const label=(p,x,y,z)=>add(new T.PlaneGeometry(1.2,.3),new T.MeshBasicMaterial({map:tex(256,64,g=>{g.fillStyle='#1c120a';g.fillRect(0,0,256,64);g.fillStyle='#fff6df';g.font='700 38px sans-serif';g.textAlign='center';g.fillText('VOLUME',128,45)})}),x,y,z,p).rotation.x=-Math.PI/2;
for(const[p,m]of[[G,gold],[P,steel]]){knob(p,-3.4,0,2.25,.45,m);label(p,-3.4,.02,2.95)}
knob(H,0,-1.45,3.17,.3,steel,true);
const crank=(p,x,y,z,side,m)=>{const o=new T.Group();o.position.set(x,y,z);o.rotation.y=side;p.add(o);const k=new T.Group();o.add(k);
 add(new T.CylinderGeometry(.34,.38,.14,40),m,0,0,.05,o).rotation.x=Math.PI/2;
 add(new T.TubeGeometry(new T.CatmullRomCurve3([[0,0,0],[0,0,.45],[.75,-.5,.5],[.8,-.55,.7]].map(v=>new T.Vector3(...v)),false,'catmullrom',.2),48,.11,20),m,0,0,0,k);
 add(new T.CylinderGeometry(.2,.16,.7,32),black,.8,-.55,1.05,k).rotation.x=Math.PI/2;
 const hit=new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false,colorWrite:false});
 add(new T.SphereGeometry(.65,16,12),hit,.8,-.55,.85,k).castShadow=false;add(new T.SphereGeometry(.6,16,12),hit,.3,-.2,.45,k).castShadow=false;
 k.userData.crank=true;vols.push(k);spin.push([k,'z',-1])};
crank(G,-.2,-1,2.95,0,gold);crank(P,4.2,-.6,1.2,Math.PI/2,steel)}
const volume=$('vol'),ptr=new T.Vector2(),caster=new T.Raycaster();let turn=null;
R.domElement.addEventListener('pointerdown',e=>{const r=R.domElement.getBoundingClientRect();ptr.set((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2);caster.setFromCamera(ptr,C);
 const shown=vols.filter(o=>{let p=o;while(p&&p.visible)p=p.parent;return!p});if(!caster.intersectObjects(shown,true).length)return;
 e.stopImmediatePropagation();R.domElement.setPointerCapture(e.pointerId);turn={x:e.clientX,y:e.clientY,v:+volume.value}},true);
R.domElement.addEventListener('pointermove',e=>{if(!turn)return;e.stopImmediatePropagation();volume.value=Math.max(0,Math.min(1,turn.v+(e.clientX-turn.x-e.clientY+turn.y)/180));volume.dispatchEvent(new Event('input'));toast('Volume '+Math.round(volume.value*100)+'%')},true);
for(const n of['pointerup','pointercancel'])R.domElement.addEventListener(n,()=>turn=null);
(function turnParts(){requestAnimationFrame(turnParts);for(const[k,axis,d]of spin)k.rotation[axis]=d*(volume.value-.5)*4.7})();
/* the Lid button also swings the 80s and 2000s lids; the modern lid keeps its own handler */
let shut=0,swing=0;addEventListener('click',e=>{if(e.target.closest?.('#lid'))shut=1-shut},true);
/* grab the lid with the mouse or a finger: drag down to close, up to open, or just click it */
let drag=null;const lr=new T.Raycaster(),lp=new T.Vector2();
const onLid=e=>{if(e.target!==R.domElement)return false;const r=R.domElement.getBoundingClientRect();lp.set((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2);S.updateMatrixWorld();lr.setFromCamera(lp,C);
 const hit=lr.intersectObjects([G,P,H].filter(g=>g.visible),true).find(h=>h.object.visible);
 for(let o=hit?.object;o;o=o.parent)if(lids.some(l=>l[0]===o))return true;return false};
addEventListener('pointerdown',e=>{if(e.button||!onLid(e))return;e.stopPropagation();R.domElement.setPointerCapture(e.pointerId);drag={y:e.clientY,from:swing,at:swing,moved:false}},true);
addEventListener('pointermove',e=>{if(!drag){if(!e.buttons&&onLid(e))R.domElement.style.cursor='grab';return}e.stopPropagation();const d=e.clientY-drag.y;
 if(Math.abs(d)>5)drag.moved=true;if(drag.moved){drag.at=Math.max(0,Math.min(1,drag.from+d/220));R.domElement.style.cursor='grabbing'}},true);
const drop=e=>{if(!drag)return;e.stopPropagation();const{at,from,moved}=drag;drag=null;R.domElement.style.cursor='';
 /* a short pull is enough: settle in the direction it was dragged */
 const want=!moved?1-shut:at-from>.15?1:at-from<-.15?0:shut;if(want!==shut)$('lid').click()};
addEventListener('pointerup',drop,true);addEventListener('pointercancel',drop,true);
(function hinge(){requestAnimationFrame(hinge);if(drag&&drag.moved)swing=drag.at;else{swing+=(shut-swing)*.12;if(Math.abs(shut-swing)<.002)swing=shut}
 window.lidAt=swing;
 for(const[g,stays,a,b]of lids){const[r,y,l,d]=a.map((v,i)=>v+(b[i]-v)*swing);g.rotation.x=r;g.position.y=y;g.scale.y=l;g.scale.z=d;stays.forEach(s=>s.visible=swing<.05)}})();
/* one material story per era; the modern deck is left exactly as it was */
{
/* straight, quiet veneer grain */
const veneer=(base,dark,light)=>{const t=tex(1024,1024,g=>{g.fillStyle=base;g.fillRect(0,0,1024,1024);const r=(a,b)=>a+Math.random()*(b-a);
 const line=(y,w,c,al)=>{g.globalAlpha=al;g.strokeStyle=c;g.lineWidth=w;const ph=y/1024*6.283;for(const o of[-1024,0,1024]){g.beginPath();for(let x=0;x<=1024;x+=16){const v=y+o+14*Math.sin(x/1024*6.283+ph)+4*Math.sin(x/1024*18.85+ph*3)+26*Math.exp(-Math.pow((x-512)/170,2))*Math.sin(ph*2);x?g.lineTo(x,v):g.moveTo(x,v)}g.stroke()}};
 for(let i=0;i<90;i++)line(r(0,1024),r(10,46),Math.random()<.5?dark:light,r(.08,.2));
 for(let i=0;i<700;i++)line(r(0,1024),r(.6,2.4),Math.random()<.8?dark:light,r(.12,.4));
 g.fillStyle=dark;for(let i=0;i<9000;i++){g.globalAlpha=r(.15,.5);g.fillRect(r(0,1024),r(0,1024),r(3,12),1)}});t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=R.capabilities.getMaxAnisotropy();return t};
const skin=(m,o)=>{if(o.color!==undefined)m.color.set(o.color);delete o.color;Object.assign(m,o);m.needsUpdate=true};
/* 60s: deep French-polished mahogany */
skin(oak,{color:0xffffff,map:veneer('#4e1b10','#180603','#8a3a1e'),roughness:.32,clearcoat:1,clearcoatRoughness:.08});
/* 2000s: teal leatherette, chrome and a black motor board */
const hide=[],boards=[];P.traverse(o=>{if(!o.isMesh)return;if(o.material===oak)boards.push(o);else if(o.material.bumpMap&&!o.material.map&&o.material.metalness<.5)hide.push(o.material)});
new Set(hide).forEach(m=>skin(m,{color:0x14545a,roughness:.55,bumpScale:.02,clearcoat:.25,clearcoatRoughness:.45}));
const deck=std({color:0x0c0c0e,roughness:.28,clearcoat:.6,clearcoatRoughness:.2});boards.forEach(o=>o.material=deck);
/* 80s: walnut cabinet with a brushed silver front */
const walnut=veneer('#3b2416','#140b06','#6b4730'),brushed=(w,h,ink)=>tex(w,h,g=>{g.fillStyle='#b4b6b8';g.fillRect(0,0,w,h);for(let i=0;i<2600;i++){g.fillStyle=i%2?'rgba(255,255,255,.14)':'rgba(40,44,48,.1)';g.fillRect(Math.random()*w-100,Math.random()*h,60+Math.random()*200,1)}ink&&ink(g)});
const done=new Set();H.traverse(o=>{const m=o.material;if(!o.isMesh||!m.map||done.has(m))return;done.add(m);
 const p=o.geometry.parameters||{};if(p.width>8&&p.depth>6)skin(m,{color:0xffffff,map:walnut,roughness:.42,clearcoat:.6,clearcoatRoughness:.2})});
add(new T.BoxGeometry(7.9,2.86,.03),std({map:brushed(1024,372),metalness:.75,roughness:.34}),0,-1.56,3.11,H);
const front=H.children.find(o=>o.geometry.parameters&&o.geometry.parameters.width===4.2);
skin(front.material,{metalness:.55,roughness:.36,map:brushed(1024,688,g=>{g.fillStyle='#07100d';g.fillRect(70,50,884,170);g.textAlign='center';g.font='24px sans-serif';g.fillStyle='#7ff0c0';
 ['88','92','96','100','104','108'].forEach((t,i)=>{g.fillText(t,160+i*110,180);for(let n=0;n<5;n++)g.fillRect(130+i*110+n*16,110,3,n?22:40)});g.fillStyle='#ff5a36';g.fillRect(480,70,6,140);
 g.fillStyle='#141416';g.font='600 26px sans-serif';g.fillText('SPEED',190,262);g.fillText('MUTE',834,262);g.fillText('VOLUME',512,262);g.font='italic 700 34px serif';g.fillText('Vinylogue',512,647)})});
/* 80s: honey teak case with an aluminium motor board and a leather handle */
const teak=veneer('#8a4c22','#2a1004','#bd7c40'),wrap=std({color:0xffffff,map:teak,bumpMap:teak,bumpScale:.014,roughness:.3,clearcoat:1,clearcoatRoughness:.1,envMapIntensity:.7});
const tan=std({color:0x4a2614,roughness:.55,clearcoat:.3});
const alu=std({color:0xffffff,map:brushed(512,512),metalness:.8,roughness:.38});
teak.encoding=alu.map.encoding=R.outputEncoding;
const old=new Set(hide);P.traverse(o=>{if(!o.isMesh)return;if(o.material===deck)o.material=alu;else if(old.has(o.material))o.material=o.geometry.type==='TubeGeometry'?tan:wrap;
 else if(o.geometry.parameters?.width===.11&&o.geometry.parameters.depth===.012)o.visible=false});
for(const m of[oak,walnut])m.isTexture||Object.assign(m,{bumpMap:m.map,bumpScale:.008,needsUpdate:true});
/* one grain scale on every wooden face */
const grained=new Set([walnut,teak,oak.map]);for(const root of[G,P,H])root.traverse(o=>{const g=o.geometry;if(!o.isMesh||g.type!=='BoxGeometry'||!grained.has(o.material.map))return;
 const{width:w,height:h,depth:d}=g.parameters,u=g.attributes.uv,sz=[[d,h],[d,h],[w,d],[w,d],[w,h],[w,h]];for(let i=0;i<u.count;i++){const[a,b]=sz[i>>2];u.setXY(i,u.getX(i)*a/7,u.getY(i)*b/7)}});
/* machined controls: chamfered caps, knurled knobs, engraved symbols */
const cap=r=>new T.LatheGeometry([[0,-.12],[r,-.12],[r,.065],[r*.95,.105],[r*.88,.12],[r*.7,.116],[0,.112]].map(p=>new T.Vector2(...p)),64);
const knurl=(r,h)=>{const n=96,g=new T.CylinderGeometry(r,r,h,n),a=g.attributes.position;for(let i=0;i<a.count;i++){const x=a.getX(i),z=a.getZ(i),j=Math.round((Math.atan2(x,z)/6.283+1)*n);if(j%2&&Math.hypot(x,z)>r*.5){a.setX(i,x*.94);a.setZ(i,z*.94)}}const f=g.toNonIndexed();f.computeVertexNormals();return f};
const symbol=(act,ink)=>tex(256,256,g=>{g.fillStyle=g.strokeStyle=ink;g.lineWidth=12;g.lineCap='round';const tri=(x,w)=>{g.beginPath();g.moveTo(x,82);g.lineTo(x+w,128);g.lineTo(x,174);g.fill()};
 if(act==='play'){tri(58,72);g.fillRect(148,82,20,92);g.fillRect(184,82,20,92)}else if(act==='next'){tri(58,64);tri(122,64);g.fillRect(186,82,16,92)}
 else if(act==='mute'){g.fillRect(56,104,32,48);g.beginPath();g.moveTo(88,104);g.lineTo(132,70);g.lineTo(132,186);g.lineTo(88,152);g.fill();g.beginPath();g.moveTo(156,100);g.lineTo(208,156);g.moveTo(208,100);g.lineTo(156,156);g.stroke()}
 else{g.font='700 116px Georgia,serif';g.textAlign='center';g.textBaseline='middle';g.fillText(act,128,132)}});
const mark=(mesh,act,ink)=>{mesh.material=std({map:symbol(act,ink),transparent:true,roughness:.4,polygonOffset:true,polygonOffsetFactor:-2})};
const ivory=std({color:0xe9dfc4,roughness:.22,clearcoat:1,clearcoatRoughness:.08}),ox=std({color:0x6e1612,roughness:.22,clearcoat:1,clearcoatRoughness:.08}),satin=std({color:0xd2d4d6,metalness:1,roughness:.3});
if(R.outputEncoding===T.sRGBEncoding)for(const m of[ivory,ox,tan])m.color.convertSRGBToLinear();
for(const k of[...sets.retro,...sets.case,...hifiKeys]){const inCase=!hifiKeys.includes(k),act=k.userData.act,face=k.children.find(c=>c.geometry.type!=='BoxGeometry');
 if(k.geometry.type==='CylinderGeometry'){const r=k.geometry.parameters.radiusBottom;k.geometry=cap(r);k.material=inCase?(act==='play'?ox:ivory):satin;k.children.forEach(c=>{if(c!==face)c.visible=false});
  const ring=add(new T.TorusGeometry(r+.025,.028,12,64),satin,0,-.1,0,k);ring.rotation.x=Math.PI/2}
 else{const s=new T.Shape(),w=.47,h=.18,c=.07;s.moveTo(-w+c,-h);s.lineTo(w-c,-h);s.quadraticCurveTo(w,-h,w,-h+c);s.lineTo(w,h-c);s.quadraticCurveTo(w,h,w-c,h);s.lineTo(-w+c,h);s.quadraticCurveTo(-w,h,-w,h-c);s.lineTo(-w,-h+c);s.quadraticCurveTo(-w,-h,-w+c,-h);
  k.geometry=new T.ExtrudeGeometry(s,{depth:.16,bevelThickness:.03,bevelSize:.03,bevelSegments:4}).translate(0,0,-.08);k.material=satin;face.geometry=new T.PlaneGeometry(.38,.38)}
 mark(face,act,inCase&&act==='play'?'#f4ead2':!inCase&&act==='play'?'#a01912':'#1b1612')}
for(const k of vols){if(k.userData.crank){const grip=k.children.find(c=>c.geometry.parameters?.height===.7);if(grip&&grip.parent.parent.parent===G){
   grip.geometry=new T.LatheGeometry([[0,-.36],[.13,-.36],[.16,-.3],[.13,-.2],[.19,.02],[.21,.18],[.16,.31],[.08,.36],[0,.37]].map(p=>new T.Vector2(...p)),48);grip.material=wrap;grip.rotation.x=Math.PI/2}continue}
 const body=k.children[0],r=body.geometry.parameters.radiusBottom,m=body.material;body.geometry=knurl(r,.34);
 add(new T.CylinderGeometry(r*.72,r*.76,.05,48),m,0,.35,0,k);k.children[1].position.y=.38;k.children[1].scale.set(.6,1,.8)}
/* reflections for the three older players only */
const room=new T.Scene();room.background=new T.Color(0x2a2623);
for(const[x,y,z,w,h,i]of[[0,9,2,9,6,1.3],[-9,3,3,2,8,1.5],[9,4,-1,3,7,.9],[0,2,10,10,3,.5]]){const q=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(i,i,i),side:2}));q.position.set(x,y,z);q.lookAt(0,0,0);room.add(q)}
const env=new T.PMREMGenerator(R).fromScene(room,.02).texture;
for(const root of[G,P,H])root.traverse(o=>{const m=o.material;if(m&&m.isMeshStandardMaterial){m.envMap=env;m.needsUpdate=true}});

/* richer tone arms, and a warmer 80s deck: green leather, brass and deep teak */
{
const srgb=R.outputEncoding===T.sRGBEncoding,lin=h=>{const c=new T.Color(h);return srgb?c.convertSRGBToLinear():c};
const mat=(h,o)=>{const m=std({envMap:env,...o});m.color.copy(lin(h));return m};
/* 80s: walnut case with a honey teak top */
const wal=walnut.clone();wal.encoding=R.outputEncoding;wal.needsUpdate=true;
Object.assign(wrap,{map:wal,bumpMap:wal,needsUpdate:true});
Object.assign(alu,{map:teak,bumpMap:teak,bumpScale:.01,metalness:0,roughness:.3,clearcoat:1,clearcoatRoughness:.1,needsUpdate:true});
/* one tone arm per period; pivot and needle stay where the old arm had them */
const V=a=>new T.Vector3(...a);
for(const id of['retro','case','hifi']){
 const A=arms[id];A.clear();
 const chrome=mat(0xdfe3e8,{metalness:1,roughness:.16,envMapIntensity:1.5}),black=mat(0x0e0e10,{roughness:.3,clearcoat:1}),
  cream=mat(0xe8dcb8,{roughness:.25,clearcoat:1}),gold=mat(0xc99a45,{metalness:1,roughness:.25}),red=mat(0xc4201a,{roughness:.3});
 const tube=(p,r,m)=>add(new T.TubeGeometry(new T.CatmullRomCurve3(p.map(V),false,'catmullrom',.3),96,r,20),m,0,0,0,A);
 const cyl=(a,b,h,m,x,y,z,flat=true)=>{const o=add(new T.CylinderGeometry(a,b,h,40),m,x,y,z,A);if(flat)o.rotation.x=Math.PI/2;return o};
 const bx=(w,h,d,m,x,y,z,ry=0)=>{const o=add(new T.BoxGeometry(w,h,d),m,x,y,z,A);o.rotation.y=ry;return o};
 cyl(.2,.24,.5,id==='retro'?cream:chrome,0,-.2,0,false);
 if(id==='retro'){ /* 1960s: tapered cream arm with a chunky ceramic head */
  tube([[0,0,0],[.04,.18,.8],[.02,.16,1.9],[-.08,.05,2.9]],.14,cream);
  cyl(.24,.24,.3,cream,0,.02,-.1,false);
  bx(.46,.3,.82,cream,-.14,-.04,3.3,-.1);bx(.48,.05,.5,gold,-.14,.13,3.3,-.1);bx(.2,.16,.3,black,-.16,-.26,3.45);
 }else if(id==='case'){ /* 1980s: straight slim arm, black weight and angled cartridge */
  tube([[0,.12,-.75],[0,.14,0],[0,.14,1.6],[0,.08,2.95]],.065,chrome);
  cyl(.25,.25,.42,black,0,.13,-.7);cyl(.13,.13,.2,black,0,.13,0);
  bx(.34,.08,.62,black,-.08,.06,3.2,-.3);bx(.24,.2,.34,black,-.16,-.12,3.4);bx(.25,.05,.12,red,-.16,-.14,3.56);
 }else{ /* 2000s: S-shaped chrome DJ arm with headshell */
  tube([[0,.14,-.8],[0,.16,0],[.3,.18,.8],[.22,.18,1.7],[-.14,.14,2.45],[-.16,.08,2.95]],.085,chrome);
  cyl(.3,.3,.34,chrome,0,.15,-.78);cyl(.305,.305,.1,black,0,.15,-.54);
  const ring=add(new T.TorusGeometry(.3,.04,12,48),chrome,0,.08,0,A);ring.rotation.x=Math.PI/2;
  cyl(.12,.12,.2,black,-.16,.08,3.02);bx(.38,.07,.55,black,-.16,.06,3.38);bx(.3,.18,.34,chrome,-.16,-.09,3.44);
  tube([[.02,.08,3.5],[.22,.13,3.55],[.3,.22,3.56]],.025,chrome);
 }
 cyl(.012,.028,.34,chrome,-.16,-.36,3.45,false);
}
}
}
/* the 60s player keeps only what is built here: crank, volume and Play */
const own60=new Set(G.children);(function only60(){requestAnimationFrame(only60);for(const o of G.children)if(!own60.has(o))o.visible=false})();
/* switch between the models: scale, height and floor level for each */
const models={modern:[null,1,0,-1],retro:[G,.88,.3,-2.71],case:[P,.95,-.35,-1.42],hifi:[H,.87,1.15,-3.21]};
let hidden=[];
const ui=document.createElement('div');ui.className='model-pick';ui.setAttribute('role','group');ui.setAttribute('aria-label','Player model');
ui.innerHTML='<button data-m="retro">60s</button><button data-m="case">80s</button><button data-m="hifi">2000s</button><button data-m="modern">Modern</button>';document.body.append(ui);
const css=document.createElement('style');css.textContent='.model-pick{position:fixed;z-index:3;top:calc(var(--top,68px) + 10px);left:50%;transform:translateX(-50%);display:flex;gap:2px;width:max-content;padding:3px;border-radius:99px;background:#121016cc}.model-pick button{white-space:nowrap;padding:5px 14px;border-radius:99px;font-size:12px}.model-pick [aria-pressed=true]{background:#ffffff2b}body[data-view]:not([data-view=player]) .model-pick{display:none}';document.head.append(css);
function use(m){if(!models[m])m='modern';if(m!==mode){
 const[group,scale,y,floor]=models[m],was=mode!=='modern',is=m!=='modern';
 if(is&&!was){hidden=S.children.filter(o=>o!==G&&o!==P&&o!==H&&o!==record&&!o.isLight&&(o.visible||o===lid)&&!o.material?.isShadowMaterial&&(o.isMesh||o.isGroup||o.isLine));hidden.forEach(o=>o.visible=false)}
 if(!is)hidden.forEach(o=>o.visible=true);
 hidden.forEach(o=>o.traverse(c=>c.layers.set(is?1:0))); /* hidden parts must not catch taps */
 keys.length=0;keys.push(...sets[m]);window.armView=arms[m];
 S.children.forEach(o=>{if(o.material?.isShadowMaterial)o.position.y=floor});
 G.visible=group===G;P.visible=group===P;H.visible=group===H;lid.scale.setScalar(is?1e-6:1);S.scale.setScalar(scale);S.position.y=y;mode=m}
 ui.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===m));refit();try{localStorage.setItem('model',m)}catch{}}
/* centre each model in the free space below the switch */
function fit(){
 const el=R.domElement,w=el.clientWidth,h=el.clientHeight;if(!w||!h)return;
 C.zoom=1;C.clearViewOffset();C.updateProjectionMatrix();
 C.updateMatrixWorld();S.updateMatrixWorld(true);
 let x0=9,x1=-9,y0=9,y1=-9;const v=new T.Vector3();
 (function walk(o,inLid){if(!o.visible||(o===lid&&innerWidth>760))return;inLid=inLid||o===lid;
  if((o.isMesh||inLid&&o.isLine)&&(inLid||o.material.depthWrite!==false)&&!o.material.isShadowMaterial){const g=o.geometry;g.boundingBox||g.computeBoundingBox();const{min,max}=g.boundingBox;
   for(const x of[min.x,max.x])for(const y of[min.y,max.y])for(const z of[min.z,max.z]){v.set(x,y,z).applyMatrix4(o.matrixWorld).project(C);x0=Math.min(x0,v.x);x1=Math.max(x1,v.x);y0=Math.min(y0,v.y);y1=Math.max(y1,v.y)}}
  o.children.forEach(c=>walk(c,inLid))})(S);
 if(x1<x0)return;
 if(mode==='modern'&&innerWidth>760&&x0>-.99&&x1<.99&&y0>-.99&&y1<.99){view=null;return}
 const above=innerWidth<=760&&document.querySelector('.m-view');
 const top=Math.max(0,(above||ui).getBoundingClientRect().bottom-el.getBoundingClientRect().top+8),free=Math.max(.3,(h-top-8)/h);
 const k=Math.min(1.94/(x1-x0),2*free/(y1-y0),1.5),mid=-(top-8)/h;
 const want=[k,k*(x0+x1)/2*w/2,(mid-k*(y0+y1)/2)*h/2];
 /* zoom out at once so nothing gets sliced; ease everything else */
 if(!view||view[3]!==mode||view[4]!==w+'x'+h)view=[...want,mode,w+'x'+h];
 else{view[0]=want[0]<view[0]?want[0]:view[0]+(want[0]-view[0])*.08;for(const i of[1,2])view[i]+=(want[i]*view[0]/want[0]-view[i])*.25}
 C.zoom=view[0];C.setViewOffset(w,h,view[1],view[2],w,h);C.updateProjectionMatrix()}
let view=null,fitN=0;(function frame(){requestAnimationFrame(frame);if(!LITE||!view||++fitN%3===0)fit()})();
const refit=()=>{view=null};
ui.onclick=e=>{const b=e.target.closest('button');if(b)use(b.dataset.m)};
let saved='modern';try{saved=localStorage.getItem('model')||saved}catch{}use(saved);window.RM={G,P,H,sets,vols};
/* something outside this file recolours these decks on 33/45: hold their finished look */
/* canvas textures are sRGB; without saying so they render pale and flat next to the modern deck */
if(R.outputEncoding===T.sRGBEncoding)for(const root of[G,P,H])root.traverse(o=>{const m=o.material;if(!o.isMesh||!m.map)return;
 m.map.encoding=T.sRGBEncoding;m.map.anisotropy=R.capabilities.getMaxAnisotropy();m.map.needsUpdate=true;
 if(m.clearcoat&&!m.metalness){m.color.set(0xffffff);m.roughness=.3;m.clearcoat=1;m.clearcoatRoughness=.12;m.envMapIntensity=.7}
 m.needsUpdate=true});
/* older decks take their finish straight from the modern deck, so all four match */
{const plinth=S.children.find(o=>o.isMesh&&o.geometry.type==='ExtrudeGeometry')?.material;
 let steel;arm.traverse(o=>{if(!steel&&o.isMesh&&o.material.metalness>.6)steel=o.material});
 const borrow=(m,src)=>{if(!src)return;if(src.envMap)m.envMap=src.envMap;else if(S.environment)m.envMap=null;m.envMapIntensity=src.envMapIntensity};
 for(const[root,tint]of[[G,0x8e5c4a],[P,0x9a7058],[H,0x7a5a4c]])root.traverse(o=>{const m=o.material;if(!o.isMesh||!m.isMeshStandardMaterial)return;
  if(m.metalness>=.75){borrow(m,steel);m.roughness=Math.min(.24,steel?.roughness??.2);m.roughnessMap=null}
  else if(m.map&&m.clearcoat&&plinth){borrow(m,plinth);m.map.encoding=plinth.map.encoding;m.map.needsUpdate=true;m.color.set(tint);
   m.roughness=plinth.roughness;m.clearcoat=plinth.clearcoat;m.clearcoatRoughness=plinth.clearcoatRoughness}
  m.needsUpdate=true});}
/* rounded, bevelled edges on every solid block of the older decks */
for(const root of[G,P,H])root.traverse(o=>{const p=o.geometry?.parameters;if(!o.isMesh||o.geometry.type!=='BoxGeometry'||Math.min(p.width,p.height,p.depth)<.1)return;
 const{width:w,height:h,depth:d}=p,rad=Math.min(.09,Math.min(w,h,d)*.32),g=new T.BoxGeometry(w,h,d,8,8,8);
 const pos=g.attributes.position,nor=g.attributes.normal,uv=g.attributes.uv,old=o.geometry.attributes.uv;
 /* crowd the grid lines into the bevel; f runs from -1 to 1 across a side of half-length a */
 const bend=(f,a)=>{const s=Math.sign(f),t=Math.abs(f),q=a-rad;return s*(t<=.25?t*4*q:q+(t-.25)/.75*rad)};
 const sides=[[d,h],[d,h],[w,d],[w,d],[w,h],[w,h]],v=new T.Vector3(),c=new T.Vector3(),half=[w/2,h/2,d/2];
 for(let i=0;i<pos.count;i++){const face=Math.floor(i/81),[fw,fh]=sides[face];let um=0,vm=0;for(let j=face*4;j<face*4+4;j++){um=Math.max(um,old.getX(j));vm=Math.max(vm,old.getY(j))}
  uv.setXY(i,um*(bend(uv.getX(i)*2-1,fw/2)/fw+.5),vm*(bend(uv.getY(i)*2-1,fh/2)/fh+.5));
  v.set(...[pos.getX(i),pos.getY(i),pos.getZ(i)].map((x,n)=>bend(x/half[n],half[n])));
  c.set(...[v.x,v.y,v.z].map((x,n)=>Math.max(rad-half[n],Math.min(half[n]-rad,x))));
  v.sub(c).normalize();nor.setXYZ(i,v.x,v.y,v.z);v.multiplyScalar(rad).add(c);pos.setXYZ(i,v.x,v.y,v.z)}
 g.parameters.widthSegments=g.parameters.heightSegments=g.parameters.depthSegments=8;o.geometry=g});
/* phones: fewer pixels to draw, far smoother */
if(matchMedia('(pointer:coarse)').matches)R.setPixelRatio(Math.min(devicePixelRatio,1.5));
const held=[];for(const root of[G,P,H])root.traverse(o=>{if(o.isMesh&&o.material.color)held.push([o,o.material,o.material.color.clone(),o.material.emissive?.clone()])});
const keep=()=>{for(const[o,m,c,e]of held){o.material=m;m.color.copy(c);if(e)m.emissive.copy(e)}};
/* re-applied right before every frame is drawn, so nothing can get in after it */
const draw=R.render.bind(R);R.render=(scene,cam)=>{keep();draw(scene,cam)};
if(LITE){const paint=R.render,welcome=document.querySelector('.welcome');let held=false,touched=0,drawn=0,n=0;
 sun.shadow.mapSize.set(1024,1024);sun.shadow.map?.dispose();sun.shadow.map=null;R.shadowMap.autoUpdate=false;
 addEventListener('pointerdown',()=>held=true,true);
 for(const e of['pointerup','pointercancel'])addEventListener(e,()=>{held=false;touched=performance.now()},true);
 R.render=(scene,cam)=>{const now=performance.now(),busy=held||now-touched<900;
  if(!R.forced){
   /* nothing to draw while a sheet or page covers the player */
   const covered=!welcome.hidden||!plPage.hidden||(document.body.dataset.view||'player')!=='player';
   if(covered||(!busy&&now-drawn<30))return}
  drawn=now;if(busy||n++%4===0)R.shadowMap.needsUpdate=true;paint(scene,cam)}}
})();

}catch(e){console.error(e)}
;
try{
/* ===== deluxe.js ===== */
/* turn the cranks in circles (other controls are handled in retro.js) */
(()=>{
const T=THREE,M=window.RM;if(!M)return;
const el=R.domElement,vol=$('vol'),rc=new T.Raycaster(),p=new T.Vector2();el.style.touchAction='none';
const shown=o=>{for(;o;o=o.parent)if(!o.visible)return false;return true};
let turn=null;
addEventListener('pointerdown',e=>{if(e.target!==el)return;const r=el.getBoundingClientRect();
 p.set((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2);S.updateMatrixWorld();rc.setFromCamera(p,C);
 const k=M.vols.find(o=>o.userData.crank&&shown(o)&&rc.intersectObject(o,true).length);if(!k)return;
 e.stopPropagation();el.setPointerCapture(e.pointerId);
 const w=k.parent.getWorldPosition(new T.Vector3()),face=new T.Vector3(0,0,1).applyQuaternion(k.parent.getWorldQuaternion(new T.Quaternion())).dot(C.getWorldPosition(new T.Vector3()).sub(w).normalize());
 w.project(C);const cx=r.left+(w.x+1)/2*r.width,cy=r.top+(1-w.y)/2*r.height;
 /* seen nearly edge-on a circle is unreadable, so use a straight drag */
 turn={x:e.clientX,y:e.clientY,cx,cy,ring:Math.abs(face)>.35&&Math.sign(face),a:Math.atan2(e.clientY-cy,e.clientX-cx)}},true);
addEventListener('pointermove',e=>{if(!turn)return;e.stopPropagation();let d;
 if(turn.ring){const a=Math.atan2(e.clientY-turn.cy,e.clientX-turn.cx);d=turn.ring*Math.atan2(Math.sin(a-turn.a),Math.cos(a-turn.a))/4.7;turn.a=a}
 else{d=(e.clientX-turn.x-e.clientY+turn.y)/180;turn.x=e.clientX;turn.y=e.clientY}
 vol.value=Math.max(0,Math.min(1,+vol.value+d));vol.dispatchEvent(new Event('input'));toast('Volume '+Math.round(vol.value*100)+'%')},true);
for(const n of['pointerup','pointercancel'])addEventListener(n,e=>{if(turn){e.stopPropagation();turn=null}},true);
})();

}catch(e){console.error(e)}
;
try{
/* ===== sound.js ===== */
/* lid and control sounds, synthesised so there are no audio files to load */
(()=>{
let ac,noiseBuf,out;const log=window.sfxLog=[];
const ctx=()=>{if(!ac){ac=new (window.AudioContext||window.webkitAudioContext)();out=ac.createGain();out.gain.value=.55;out.connect(ac.destination);
 noiseBuf=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const d=noiseBuf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}
 if(ac.state==='suspended')ac.resume();return ac};
const env=(g,at,peak,len)=>{g.gain.setValueAtTime(.0001,at);g.gain.exponentialRampToValueAtTime(peak,at+.002);g.gain.exponentialRampToValueAtTime(.0001,at+len)};
const tone=(f,len,peak,type='sine',delay=0,to=f)=>{const c=ctx(),at=c.currentTime+delay,o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.setValueAtTime(f,at);o.frequency.exponentialRampToValueAtTime(to,at+len);env(g,at,peak,len);o.connect(g).connect(out);o.start(at);o.stop(at+len+.02)};
const hiss=(f,q,len,peak,delay=0)=>{const c=ctx(),at=c.currentTime+delay,s=c.createBufferSource(),b=c.createBiquadFilter(),g=c.createGain();s.buffer=noiseBuf;b.type='bandpass';b.frequency.value=f;b.Q.value=q;env(g,at,peak,len);s.connect(b).connect(g).connect(out);s.start(at,Math.random()*.5,len+.02)};
const era=()=>document.querySelector('.model-pick [aria-pressed=true]')?.dataset.m||'modern';

const wood=(k=1)=>{tone(150*k,.16,.8,'sine',0,90*k);tone(330*k,.09,.35,'triangle');tone(610*k,.05,.18);hiss(900*k,1.2,.06,.7);hiss(2600,2,.015,.3)};
const glass=()=>{[2093,3322,4699].forEach((f,i)=>tone(f,.42-i*.1,.12-i*.03,'sine',.012));hiss(5200,6,.04,.35,.012)};
const lidSound=m=>{log.push('lid '+m);
 if(m==='modern'){wood(1.15);glass()}
 else if(m==='case'){wood(.82);tone(92,.24,.45,'sine',0,62);hiss(420,1,.09,.3)} /* wooden lid meeting a wooden case */
 else{wood(.7);tone(78,.3,.6,'sine',0,55)}};                                             /* large cabinet: deeper */

/* one distinct mechanical sound per button; each era only shifts the pitch a little */
const PITCH={play:1,next:1,prev:1,mute:1,33:1,45:1,shuffle:1,repeat:1};
const ERA={retro:.85,case:1,hifi:1.15,modern:1.3};
/* a struck part: a few short, fixed resonances plus contact noise. No pitch sweeps */
const hit=(modes,gain,delay=0,grit=.5,k=1)=>{const c=ctx(),sr=c.sampleRate,n=Math.floor(sr*.14),buf=c.createBuffer(1,n,sr),d=buf.getChannelData(0);
 const ph=modes.map(()=>Math.random()*6.283);let lp=0;
 for(let i=0;i<n;i++){const t=i/sr;lp+=.55*(Math.random()*2-1-lp);let v=lp*grit*Math.exp(-t/.0025);
  modes.forEach(([f,tau,a],j)=>v+=a*Math.sin(6.283*f*k*(1+.01*j)*t+ph[j])*Math.exp(-t/tau));d[i]=v*Math.min(1,t/.0004)}
 const s=c.createBufferSource(),g=c.createGain();s.buffer=buf;g.gain.value=gain;s.connect(g).connect(out);s.start(c.currentTime+delay)};
const BODY=[[145,.022,.8],[410,.012,.45],[1250,.005,.25]],PLASTIC=[[620,.008,.5],[1850,.004,.4],[3400,.002,.25]],METAL=[[1150,.006,.35],[2900,.004,.3],[5100,.003,.18]];
const BUTTON={
 play:k=>{hit(PLASTIC,.35,0,.6,k);hit(BODY,.6,.028,.35,k);hit(METAL,.14,.075,.2,k)},        /* key down, stop, latch */
 pause:k=>{hit(METAL,.22,0,.4,k);hit(PLASTIC,.4,.045,.5,k*.8)},                             /* latch lets go, key returns */
 33:k=>{hit(METAL,.35,0,.6,k*.75);hit(BODY,.3,.008,.2,k*1.1)},                              /* selector into the low notch */
 45:k=>{hit(METAL,.26,0,.6,k*1.15);hit(METAL,.34,.06,.5,k*1.3)},                            /* two notches up */
 next:k=>{hit(PLASTIC,.4,0,.6,k*1.1);hit(PLASTIC,.3,.065,.4,k*1.35)},
 prev:k=>{hit(PLASTIC,.4,0,.6,k*.9);hit(PLASTIC,.3,.065,.4,k*.72)},
 mute:k=>{hit(BODY,.55,0,.15,k*.7)},
 shuffle:k=>{for(let i=0;i<4;i++)hit(PLASTIC,.2,i*.04,.7,k*(.9+Math.random()*.5))},
 repeat:k=>{hit(METAL,.25,0,.3,k*.9);hit(METAL,.25,.11,.3,k*.9)}};
/* real recordings (CC0) for play, pause, 33 and 45; the 60s deck keeps its own sounds */
const REC={},raw={};for(const n of['play','pause','33','45','next'])raw[n]=fetch('sfx/'+n+'.wav').then(r=>r.ok?r.arrayBuffer():null).catch(()=>null);
let decoding=false;const load=()=>{if(decoding)return;decoding=true;for(const n in raw)raw[n].then(b=>b&&ctx().decodeAudioData(b,a=>REC[n]=a))};
addEventListener('pointerdown',load,true);
const rec=n=>{const c=ctx(),s=c.createBufferSource();s.buffer=REC[n];s.connect(out);s.start()};
const last={};
const press=a=>{a=String(a);const t=performance.now();if(t-(last[a]||0)<180)return;last[a]=t;const m=era();log.push(m+' '+a);
 const n=a==='play'&&/pause/i.test(document.getElementById('play').textContent)?'pause':a;load();if((m!=='retro'||n==='next')&&REC[n])rec(n);else BUTTON[n]?.(ERA[m])};
let step=null,tick=0;
const volume=v=>{const s=Math.round(v*20);if(step===null||s===step){step=s;return}step=s;const t=performance.now();if(t-tick<45)return;tick=t;
 const m=era(),p=.7+v*.7;log.push(m+' volume');
 if(m==='modern')tone(900+700*v,.025,.16);else hiss((700+500*v)*(m==='hifi'?1.3:1),1,.012,.16)}; /* quiet detent */
const vol=document.getElementById('vol');step=Math.round(vol.value*20);
vol.addEventListener('input',()=>volume(+vol.value));
/* on-screen buttons */
addEventListener('click',e=>{const b=e.target.closest?.('button');if(!b)return;const a=b.dataset.rpm||b.id;if(a in PITCH)press(a);else if(a==='speed')press('45')},true);
/* buttons on the players themselves */
const rc=new THREE.Raycaster(),p=new THREE.Vector2();
addEventListener('pointerdown',e=>{if(e.target!==R.domElement)return;ctx();const r=e.target.getBoundingClientRect();p.set((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2);S.updateMatrixWorld();rc.setFromCamera(p,C);
 let o=rc.intersectObjects(keys,true)[0]?.object;while(o&&!o.userData.act)o=o.parent;if(o&&o.userData.act!=='vol')press(o.userData.act)},true);
/* play the thud at the moment a lid lands */
let was80=window.lidAt||0,wasM=typeof lid==='object'&&lid.rotation?Math.abs(lid.rotation.x):0;
(function watch(){requestAnimationFrame(watch);const m=era(),a=window.lidAt||0,b=lid.rotation?Math.abs(lid.rotation.x):0;
 if((m==='case'||m==='hifi')&&was80<.96&&a>=.96)lidSound(m);
 if(m==='modern'&&wasM>.06&&b<=.06)lidSound(m);
 was80=a;wasM=b})();
/* tone arm moved by hand: a soft rustle while it travels, a needle drop on release */
let held=false,moved=0,ax=0,ay=0,lastMove=0;
addEventListener('pointerdown',e=>{if(e.target!==R.domElement)return;ctx();held=true;moved=0;ay=arm.rotation.y;ax=arm.rotation.x},true);
for(const n of['pointerup','pointercancel'])addEventListener(n,()=>{if(held&&moved>.04){log.push('needle drop');tone(120,.09,.3,'sine',0,70);hiss(2500,.7,.03,.12);for(let i=1;i<6;i++)hiss(3000+Math.random()*2000,1,.008,.05+Math.random()*.05,i*.07)}held=false},true);
(function follow(){requestAnimationFrame(follow);if(!held)return;const d=Math.abs(arm.rotation.y-ay)+Math.abs(arm.rotation.x-ax);ay=arm.rotation.y;ax=arm.rotation.x;moved+=d;
 const t=performance.now();if(d>.002&&t-lastMove>55){lastMove=t;log.push('arm move');hiss(1100+Math.random()*500,.9,.09,Math.min(.16,.06+d*2))}})();
})();

}catch(e){console.error(e)}
;
try{
/* ===== from index.html ===== */

/* hide the duplicate "Up next" card, including when it is redrawn */
(()=>{const hide=()=>{for(const e of document.body.querySelectorAll('*')){if(e.children.length||e.textContent.trim().toLowerCase()!=='up next')continue;
let card=e.parentElement;for(let i=0;i<3&&card&&!card.textContent.includes('Play a playlist');i++)card=card.parentElement;
if(!card||card===document.body||card.querySelector('#play,#title,canvas'))card=e.parentElement;card.style.setProperty('display','none','important')}};
let queued=false;new MutationObserver(list=>{if(queued||!list.some(m=>[...m.addedNodes].some(n=>n.nodeType===1)))return;queued=true;const go=()=>{queued=false;hide()};LITE?setTimeout(go,1000):requestAnimationFrame(go)}).observe(document.body,{childList:true,subtree:true});hide()})();

}catch(e){console.error(e)}
;
try{
/* ===== era.js ===== */
/* the site as a record player: wooden cabinet, brass-framed panels, piano keys, record and tone arm. Grid layout untouched */
(()=>{
const screw=(x,y)=>`radial-gradient(circle at ${x} ${y},#0000 0 1px,#3a2408 1px 1.6px,var(--m1) 2px 4px,#0009 4.5px,#0000 5.5px)`;
const wood='repeating-linear-gradient(178deg,#0000 0 9px,#00000030 10px 11px,#0000 12px 23px,#ffcf8a14 25px 27px,#0000 29px 37px,#00000026 39px 42px)';
const css=document.createElement('style');css.textContent=`
:root{--w1:#5a2415;--w2:#2a0e08;--m1:#f0d18a;--m2:#8d6524}
html[data-era=case]{--w1:#7a4520;--w2:#3c1f0c;--m1:#f2c58a;--m2:#93602c}
html[data-era=hifi]{--w1:#4a3022;--w2:#20130c;--m1:#f1f3f5;--m2:#7b828a}
html[data-era=modern]{--w1:#3a2a21;--w2:#15100d;--m1:#e4d6bf;--m2:#77685a}
body,.th-page{background:${wood},radial-gradient(ellipse at 50% 30%,var(--w1),var(--w2) 80%) fixed!important;color:#f7ecd8}
.beams,#glow{display:none!important}
:is(#th#th,.th-card){background:radial-gradient(260px circle at var(--mx,-999px) var(--my,-999px),#ffd9a038,#0000 70%),${screw('12px','12px')},${screw('calc(100% - 12px)','12px')},${screw('12px','calc(100% - 12px)')},${screw('calc(100% - 12px)','calc(100% - 12px)')},${wood},linear-gradient(165deg,var(--w1),var(--w2))!important;
 border:3px solid var(--m2)!important;border-radius:16px!important;backdrop-filter:none!important;
 box-shadow:0 0 0 1px var(--m1),inset 0 0 0 5px #0006,inset 0 0 0 6px #ffe3ad33,inset 0 3px 14px #0008,0 14px 26px #000a!important}
:is(#th#th,.th-card)::before,:is(#th#th,.th-card)::after{display:none!important}
:is(#th#th,.th-plate){background:repeating-linear-gradient(90deg,#fff2 0 1px,#0001 1px 3px),linear-gradient(180deg,var(--m1),var(--m2))!important;border-radius:8px!important;color:#231305!important}
:is(#th#th,.th-plate) *:not(:is(#th#th,.th-key)){color:#231305!important;text-shadow:0 1px #fff6}
:is(#th#th,.th-key){background:linear-gradient(180deg,#fffaf0,#d9cbaa)!important;color:#241608!important;border:1px solid #6b5a3c!important;border-radius:6px 6px 9px 9px!important;text-shadow:none!important;
 box-shadow:0 5px 0 #7d6a47,0 8px 10px #0008,inset 0 1px #fff!important;transition:transform .07s,box-shadow .07s}
:is(#th#th,.th-key):active,:is(#th#th,.th-key).on,:is(#th#th,.th-key)[aria-pressed=true]{transform:translateY(4px);box-shadow:0 1px 0 #7d6a47,inset 0 2px 5px #0005!important}
#play:is(#th#th,.th-key){background:linear-gradient(180deg,#d8463a,#8d150f)!important;color:#fff!important}
input[type=range]{-webkit-appearance:none;appearance:none;height:8px;border-radius:9px;background:#0b0705!important;box-shadow:inset 0 2px 3px #000,0 1px #fff4}
input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:22px;height:22px;border-radius:50%;background:radial-gradient(#0000 0 2px,var(--m1) 3px 6px,#0000 7px),repeating-conic-gradient(var(--m1) 0 12deg,var(--m2) 12deg 24deg);box-shadow:0 3px 6px #000b}
input[type=range]::-moz-range-thumb{width:20px;height:20px;border:0;border-radius:50%;background:var(--m1)}
:is(#th#th,.th-accent){background:var(--m1)!important;box-shadow:none!important}
:is(#th#th,.th-record){border-radius:50%!important;margin:22px!important;position:relative;box-shadow:0 0 0 3px #111,0 0 0 6px #262626,0 0 0 9px #0c0c0c,0 0 0 12px #242424,0 0 0 15px #0c0c0c,0 0 0 18px #222,0 0 0 20px #080808,0 12px 22px 20px #0009!important}
:is(#th#th,.th-record)::after{content:'';position:absolute;inset:-20px;border-radius:50%;pointer-events:none;background:conic-gradient(#0000 0 30deg,#fff3 50deg,#0000 75deg 200deg,#fff2 230deg,#0000 260deg)}
html.spinning :is(#th#th,.th-record)::after{animation:th-spin 1.8s linear infinite}
@keyframes th-spin{to{transform:rotate(360deg)}}
.th-arm{position:absolute;width:96px;height:150px;pointer-events:none;transform-origin:74px 18px;transform:rotate(-12deg);transition:transform .8s;z-index:2}
html.spinning .th-arm{transform:rotate(16deg)}
header b,a{color:var(--m1)!important}:is(#th#th,.th-plate) b{color:#231305!important}
:is(#th#th,.th-main){background:linear-gradient(110deg,#0000 35%,#fff9 50%,#0000 65%) 200% 0/250% 100%,linear-gradient(180deg,var(--m1),var(--m2))!important;color:#1d1008!important;animation:th-shine 3.5s linear infinite}@keyframes th-shine{to{background-position:-100% 0,0 0}}
@media(prefers-reduced-motion:reduce){*{animation:none!important}}`;
document.head.append(css);
const arm='<svg viewBox="0 0 96 150" width="96" height="150"><circle cx="74" cy="18" r="15" fill="#777"/><circle cx="74" cy="18" r="8" fill="#ddd"/><path d="M74 18 C80 60 70 95 40 122" fill="none" stroke="#d9dde2" stroke-width="6" stroke-linecap="round"/><rect x="24" y="114" width="22" height="30" rx="4" transform="rotate(48 35 129)" fill="#161616" stroke="#bbb"/></svg>';
const pink=c=>{const m=c.match(/[\d.]+/g);if(!m||m[3]==='0')return false;const[r,g,b]=m.map(Number);return r>180&&b>110&&g<150};
const paint=e=>{if(!(e instanceof HTMLElement)||e.dataset.th||/^(CANVAS|IMG|IFRAME|SCRIPT|STYLE)$/.test(e.tagName)||e.closest('.model-pick,#yt'))return;
 const w=e.offsetWidth,h=e.offsetHeight;if(!w||!h)return;const s=getComputedStyle(e),grad=s.backgroundImage.includes('gradient'),fill=grad||!/rgba\(.*, 0\)$|transparent/.test(s.backgroundColor),round=parseFloat(s.borderTopLeftRadius)>=8;
 /* the album cover (a square holding the play key) keeps its own look */
 if(fill&&w>=100&&w<=240&&Math.abs(w-h)<3&&e.querySelector('button')&&e.textContent.trim().length<3)return;
 let t='';
 if(e.matches('button')&&e.textContent.trim()!=='Back to player')t=w>24&&h>20&&h<=60&&!(w===h&&e.closest('.th-record'))?'th-key':'';
 else if(e.textContent.trim()==='Back to player'&&e.matches('button,a'))t='th-key th-main';
 else if(e.matches('header,.dock'))t='th-card'+(e.matches('header')?' th-plate':'');
 else if(grad&&w>=innerWidth*.9&&h>=innerHeight*.9)t='th-page';
 else if(h<=12&&pink(s.backgroundColor))t='th-accent';
 else if(round&&fill&&w>150&&h>44&&!e.matches('input,label'))t='th-card';
 if(!t)return;e.dataset.th=1;e.classList.add(...t.split(' '));
};
/* only look at what changed, and do it before the next frame so the old look never shows */
const pending=new Set();let queued=false;
const flush=()=>{queued=false;const d=document.documentElement;d.dataset.era=document.querySelector('.model-pick [aria-pressed=true]')?.dataset.m||'modern';
 d.classList.toggle('spinning',/pause/i.test(document.getElementById('play')?.textContent||''));
 for(const root of pending){if(!root.isConnected)continue;paint(root);root.querySelectorAll('*').forEach(paint)}pending.clear()};
const soon=root=>{pending.add(root instanceof Element?root:document.body);if(!queued){queued=true;requestAnimationFrame(flush)}};
new MutationObserver(list=>{for(const m of list)if(m.type==='attributes')soon(m.target);else for(const n of m.addedNodes)if(n instanceof Element)soon(n);else if(m.target.id==='play')soon(m.target)})
 .observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['aria-pressed','hidden','open']});
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* spotlight that follows the pointer across a card */
if(matchMedia('(pointer:fine)').matches)addEventListener('pointermove',e=>{const c=e.target.closest?.('.th-card');if(!c)return;const r=c.getBoundingClientRect();c.style.setProperty('--mx',e.clientX-r.left+'px');c.style.setProperty('--my',e.clientY-r.top+'px')},{passive:true});
/* ripple on every key */
addEventListener('pointerdown',e=>{if(calm||!e.target.closest?.('.th-key'))return;const d=document.createElement('i');d.dataset.th=1;d.style.cssText=`position:fixed;z-index:9999;pointer-events:none;width:16px;height:16px;border-radius:50%;border:2px solid #f0d18a;left:${e.clientX-8}px;top:${e.clientY-8}px`;document.body.append(d);d.animate([{transform:'scale(1)',opacity:1},{transform:'scale(4)',opacity:0}],450).onfinish=()=>d.remove()},true);
addEventListener('load',()=>soon());setTimeout(soon,1200);
pending.add(document.body);flush();document.documentElement.classList.add('th-ready');
})();

}catch(e){console.error(e)}
;
try{
/* ===== contact.js ===== */
/* Contact key on the welcome page: a copy of "How to use", so it has the final look from the first frame */
(()=>{
const add=()=>{
 if(document.querySelector('.to-contact'))return;
 const b=[...document.querySelectorAll('button,a')].find(e=>e.textContent.trim()==='How to use'&&e.offsetWidth);
 if(!b)return;
 const s=getComputedStyle(b),p=getComputedStyle(b.parentElement),row=document.createElement('div'),c=b.cloneNode(false);
 const centred=p.textAlign==='center'||p.alignItems==='center';
 row.style.cssText=`display:flex;flex-wrap:wrap;gap:14px;align-items:center;justify-content:${centred?'center':'flex-start'};margin:${s.margin}`;
 c.removeAttribute('id');c.textContent='Contact';
 if(c.tagName==='A')c.href='contact.html';else{c.type='button';c.onclick=()=>location.href='contact.html'}
 const sync=()=>{c.className=b.className+' to-contact'};sync();
 new MutationObserver(sync).observe(b,{attributes:true,attributeFilter:['class']});
 b.before(row);row.append(b,c);b.style.margin=c.style.margin='0';
};
new MutationObserver(add).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['class','hidden','style']});
addEventListener('load',add);add();
})();

}catch(e){console.error(e)}
;
try{
/* ===== panels.js ===== */
/* side panels: same look as the deck panel (thin frame, era-coloured wood) and tilt toward the mouse */
(()=>{
const P=':is(#th#th,.th-card):not(header):not(.dock)';
const css=document.createElement('style');css.textContent=`
${P}{border:1.5px solid #fff4!important;border-radius:20px!important;background-color:color-mix(in srgb,var(--w1) 60%,transparent)!important;box-shadow:inset 0 2px 18px #0006,0 12px 24px #0008!important}`;
document.head.append(css);
/* the deck's tilt and glare, on every panel */
if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
let cur=null;
const rest=()=>{if(!cur)return;cur.style.removeProperty('transform');cur=null};
addEventListener('pointermove',e=>{
 if(e.pointerType!=='mouse')return;
 const c=e.target.closest?.('.th-card:not(header):not(.dock)');
 if(c!==cur)rest();
 if(!c||e.buttons)return;
 if(cur!==c)c.style.setProperty('transition','transform .15s ease-out','important');
 cur=c;
 const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
 c.style.setProperty('--mx',e.clientX-r.left+'px');c.style.setProperty('--my',e.clientY-r.top+'px');
 c.style.setProperty('transform',`perspective(900px) rotateX(${(-y*8).toFixed(2)}deg) rotateY(${(x*8).toFixed(2)}deg)`,'important');
},{passive:true});
document.documentElement.addEventListener('pointerleave',rest);
})();

}catch(e){console.error(e)}
;
try{
/* ===== deck.js ===== */
/* empty deck: the look from the screen recording (black head blocks and twin tone arms) instead of the purple square */
(()=>{
const box=(x,y,w,h)=>[0,6,12].map(i=>`<rect x="${x+i}" y="${y+i}" width="${w-2*i}" height="${h-2*i}" fill="${i?'none':'#0d0d0d'}" stroke="#2c2c2c" stroke-width="2"/>`).join('');
const head=(x,y)=>`<rect x="-15" y="-18" width="30" height="36" rx="5" fill="#151515" stroke="#bbb" stroke-width="1.2" transform="translate(${x} ${y}) rotate(36)"/>`;
const pivot=(x,y)=>`<circle cx="${x}" cy="${y}" r="19" fill="#777"/><circle cx="${x}" cy="${y}" r="10" fill="#ddd"/>`;
const arm=d=>`<path d="${d}" fill="none" stroke="#d9dde2" stroke-width="7" stroke-linecap="round"/>`;
const art=`<svg class="deck-art" viewBox="0 0 418 320" preserveAspectRatio="xMinYMin meet">${box(25,0,50,50)}${box(18,43,182,50)}
<path d="M82 92L112 44h22l-28 48z" fill="#fff" opacity=".16"/>
${arm('M255 22C280 75 270 120 237 168')}${arm('M263 64C285 120 275 170 245 209')}${pivot(255,22)}${pivot(263,64)}${head(236,169)}${head(244,210)}</svg>`;
const css=document.createElement('style');css.textContent=`
.deck-art{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:1;overflow:visible}
.deck-cover{background:none!important;box-shadow:none!important;border-color:transparent!important;position:relative;z-index:2}
.deck-cover::before,.deck-cover::after,.deck-cover>:not(button){visibility:hidden}`;
document.head.append(css);
const run=()=>{
 const label=[...document.querySelectorAll('.th-card *')].find(e=>!e.children.length&&e.textContent.trim()==='No record yet'&&e.offsetWidth);
 const card=label?.closest('.th-card');
 /* a song is loaded: give the panel back its cover art */
 document.querySelectorAll('.deck-art').forEach(s=>{if(s.parentElement!==card){s.parentElement.querySelector('.deck-cover')?.classList.remove('deck-cover');s.remove()}});
 if(!card)return;
 const cover=[...card.querySelectorAll('*')].find(e=>e.querySelector(':scope button')&&e.offsetWidth>=100&&e.offsetWidth<=240&&Math.abs(e.offsetWidth-e.offsetHeight)<3);
 if(!cover)return;
 cover.classList.add('deck-cover');
 if(getComputedStyle(card).position==='static')card.style.position='relative';
 if(!card.querySelector('.deck-art'))card.insertAdjacentHTML('beforeend',art);
};
let q=false;const soon=()=>{if(!q){q=true;const go=()=>{q=false;run()};LITE?setTimeout(go,500):requestAnimationFrame(go)}};
new MutationObserver(soon).observe(document.body,{subtree:true,childList:true,characterData:true});
addEventListener('load',soon);setTimeout(soon,1500);soon();
})();

}catch(e){console.error(e)}
;
/* ===== install.js ===== */
/* offline notice only; the install button was removed */
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
