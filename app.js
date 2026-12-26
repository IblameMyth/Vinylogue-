const $=id=>document.getElementById(id), say=t=>{$('msg').textContent=t;if(t)$('artist').textContent=t};
const store={get:k=>{try{return localStorage.getItem(k)}catch{return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch{}}};
const colors=['#d9a441','#2f7d77','#b8423a','#5566c0','#8a5a9e'];
let crate=[],cur=null,playing=false,rpm=33,busy=null;

/* 3D scene */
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
paintLabel({color:'#c99a4a',title:'Vinyl Room',artist:'Long playing record'});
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
add(cyl(.07,.04),new THREE.MeshBasicMaterial({color:0xff5533}),3.5,.02,2.55);print('VINYL ROOM',.2,2.9,1.8);
const lid=new THREE.Group();lid.position.set(0,.05,-3.1);S.add(lid);
const acrylic=new THREE.MeshStandardMaterial({color:0xddeeff,transparent:true,opacity:.05,roughness:.05,envMapIntensity:.1,depthWrite:false});
for(const[w,h,d,x,y,z]of[[8.4,.04,6.2,0,1.3,3.1],[8.4,1.3,.04,0,.65,0],[8.4,1.3,.04,0,.65,6.2],[.04,1.3,6.2,-4.2,.65,3.1],[.04,1.3,6.2,4.2,.65,3.1]]){const m=add(box(w,h,d),acrylic,x,y,z,lid);m.castShadow=false;m.add(new THREE.LineSegments(new THREE.EdgesGeometry(m.geometry),new THREE.LineBasicMaterial({color:0x9aa4ad,transparent:true,opacity:.5})))}

/* Fine detail */
const gold=mat(0xd9a441,.25,.9),glowMat=c=>new THREE.MeshBasicMaterial({color:c});
const strobe=new THREE.Group();strobe.position.set(-1,0,0);S.add(strobe);
const dot=new THREE.SphereGeometry(.022,8,8),orange=glowMat(0xff7a3d);
for(let i=0;i<96;i++){const a=i/96*6.283;add(dot,orange,Math.cos(a)*2.85,.07,Math.sin(a)*2.85,strobe).castShadow=false}
ring(2.5,.008,glowMat(0x62dcff),0,.042,0,record);ring(.98,.012,gold,0,.05,0,record);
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
let yaw=0,pitch=.72,topView=false,lidOpen=false,drag=null;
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
 if(hit(tab)){drag={...base,type:'lid'};return}
 if(hit(arm)){armDrag=arm.rotation.y;drag={...base,type:'arm'};return}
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
 const small=innerWidth<=760;lid.visible=!small;if(small)lidT=1;
 const dist=small?Math.max(12,11.8/C.aspect):Math.max(13.5,12.7/C.aspect)*(1+.25*(topView?0:lidAmt)),p=small?1.1:topView?1.55:pitch,y=small||topView?0:yaw;
 C.position.set(Math.sin(y)*Math.cos(p)*dist,Math.sin(p)*dist,Math.cos(y)*Math.cos(p)*dist);C.lookAt(0,small||topView?0:2.4*lidAmt,0);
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
 record.visible=true;record.position.y=2.2;paintLabel(t);$('title').textContent=t.title;$('artist').textContent=t.artist;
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
$('lid').onclick=()=>lidT=lidT>.5?0:1;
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
 if(fb&&uid)profile().set({handle:session.handle||'',links:session.links||[]}).catch(()=>toast('Saved on this device only.'))}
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
