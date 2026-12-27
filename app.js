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
function paintLabel(t){labelMat.map&&labelMat.map.dispose();
 const c=document.createElement('canvas');c.width=c.height=1024;const g=c.getContext('2d'),T2=Math.PI*2;
 const disc=(r,f)=>{g.fillStyle=f;g.beginPath();g.arc(512,512,r,0,T2);g.fill()},ring=(r,w,f)=>{g.strokeStyle=f;g.lineWidth=w;g.beginPath();g.arc(512,512,r,0,T2);g.stroke()};
 const foil=g.createLinearGradient(0,0,1024,1024);['#8a6a24','#ffedb0','#a67c2a','#fff4c6','#8a6a24'].forEach((v,i)=>foil.addColorStop(i/4,v));
 disc(512,t.color);const shade=g.createRadialGradient(400,330,60,512,512,540);shade.addColorStop(0,'rgba(255,255,255,.2)');shade.addColorStop(1,'rgba(0,0,0,.38)');disc(512,shade);
 ring(492,16,foil);ring(468,3,foil);ring(352,3,foil);disc(150,'#f3e8cc');ring(150,9,foil);ring(128,2,'#6b5320');
 g.textAlign='center';g.textBaseline='middle';
 const curve=(txt,r,mid,px,flip)=>{g.font=`700 ${px}px Georgia,serif`;g.fillStyle=foil;g.shadowColor='rgba(0,0,0,.85)';g.shadowBlur=5;g.shadowOffsetY=2;const w=[...txt].map(ch=>g.measureText(ch).width+5),tot=w.reduce((x,y)=>x+y,0);let a=mid-(flip?-1:1)*tot/r/2;
  [...txt].forEach((ch,i)=>{a+=(flip?-1:1)*w[i]/2/r;g.save();g.translate(512+Math.cos(a)*r,512+Math.sin(a)*r);g.rotate(a+(flip?-1:1)*Math.PI/2);g.fillText(ch,0,0);g.restore();a+=(flip?-1:1)*w[i]/2/r});g.shadowColor='transparent'};
 curve('VINYLOGUE  RECORDS',412,-Math.PI/2,56);curve('STEREO \u2022 LONG PLAYING \u2022 HIGH FIDELITY',414,Math.PI/2,31,true);
 const text=(v,y,px,w=600,f='Georgia,serif',x=512)=>{g.font=`${w} ${px}px ${f}`;g.fillStyle='#fffaf0';g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=6;g.shadowOffsetY=3;g.fillText(v,x,y,w===700?520:430);g.shadowColor='transparent'};
 text(String(t.title).slice(0,28),262,66,700);text(String(t.artist).slice(0,30),328,36,400,'sans-serif');
 text('SIDE',478,28,600,'sans-serif',268);text('A',530,72,700,'Georgia,serif',268);text(rpm>40?'45':'33\u2153',496,60,700,'Georgia,serif',756);text('RPM',546,28,600,'sans-serif',756);
 text('VNL \u2022 1998',712,30,600,'sans-serif');text('\u2117 & \u00a9 Vinylogue',762,26,400,'sans-serif');
 labelMat.map=new THREE.CanvasTexture(c);labelMat.map.anisotropy=R.capabilities.getMaxAnisotropy();labelMat.needsUpdate=true}
paintLabel({color:'#c99a4a',title:'Vinylogue',artist:'Long playing record'});
add(cyl(.72,.14),black,2.9,.07,-1.7);add(cyl(.6,.3),metal,2.9,.25,-1.7);ring(.66,.05,metal,2.9,.16,-1.7);ring(.3,.06,metal,2.9,.62,-1.7);
const arm=new THREE.Group();arm.position.set(2.9,.66,-1.7);S.add(arm);
const path=new THREE.CatmullRomCurve3([[0,0,-.5],[0,0,0],[0,0,1.4],[.16,0,2.3],[.02,-.03,2.95],[-.12,-.08,3.25]].map(p=>new THREE.Vector3(...p)));
{const gold=mat(0xc9a35a,.25,1),shell=add(box(.2,.07,.34),metal,-.13,-.08,3.32,arm),cart=add(box(.16,.12,.22),mat(0x8d1f1f,.3,.2),-.13,-.17,3.34,arm);
add(new THREE.ConeGeometry(.018,.09,12),mat(0xeef6ff,.05,.6),-.13,-.27,3.41,arm).rotation.x=Math.PI;
add(box(.22,.015,.03),metal,.02,-.07,3.36,arm);
for(const x of[-.19,-.07])add(cyl(.022,.02),gold,x,-.04,3.3,arm);
for(let k=0;k<7;k++)add(cyl(k%2?.165:.175,.035),k%2?black:metal,0,0,-.34-k*.036,arm).rotation.x=Math.PI/2}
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
 const qa=document.createElement('span');qa.className='qa';
 for(const[n,first]of[['Play next',true],['Add to queue',false]]){const x=document.createElement('span');x.textContent=n;x.tabIndex=0;x.setAttribute('role','button');
  x.onclick=e=>{e.stopPropagation();enqueue(t,first)};x.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();x.click()}e.stopPropagation()};qa.append(x)}
 b.append(qa);b.onclick=()=>put(t);b.ondragstart=()=>busy=t;t.el=b;$('list').append(b)}
R.domElement.ondragover=e=>e.preventDefault();
R.domElement.ondrop=e=>{e.preventDefault();busy&&put(busy);busy=null};
async function setPlay(on){if(!cur)return panel('crate');try{await P[cur.src][on?'play':'pause']();playing=on;if(on)parked=false;$('play').textContent=on?'Pause':'Play'}catch(e){say(e.message);panel('crate')}}
async function put(t){if(!t)return panel('crate');try{if(cur)await P[cur.src].pause();playing=false;cur=t;if(t.src!=='youtube')$('yt').style.display='none';await P[t.src].load(t);
 record.visible=true;record.position.y=2.2;paintLabel(t);dispatchEvent(new Event('newrecord'));$('title').textContent=t.title;$('artist').textContent=t.artist;
 const drop=()=>{record.position.y+=(.25-record.position.y)*.18;if(record.position.y>.26)requestAnimationFrame(drop);else record.position.y=.25};drop();
 if(innerWidth<760)panel();await setPlay(true)}catch(e){say(e.message);panel('crate')}}
let upNext=[],anchor=-1;
function next(){if(upNext.length)return playQueued(0);if(crate.length){let i=crate.indexOf(cur);if(i<0)i=anchor;put(crate[(i+1)%crate.length])}}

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
$('next').onclick=()=>upNext.length?playQueued(0):step(1);$('prev').onclick=()=>step(-1);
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
new MutationObserver(()=>{if($('msg').textContent==='Searching…')$('list').innerHTML='<div class="skel"></div>'.repeat(5);else $('list').querySelectorAll('.skel').forEach(n=>n.remove())}).observe($('msg'),{childList:true});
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
let signing=false;
async function go(report){if(signing)return;signing=true;report('Waiting for Google…');try{await signIn();report('');account();enter();toast('Signed in')}catch(e){const c=e.code||'';
 if(fb&&firebase.auth().currentUser){report('');account();enter()}else report(c==='auth/popup-blocked'?'Your browser blocked the Google window. Allow pop-ups for this site, then try again.':/popup-closed|cancelled-popup/.test(c)?'':e.message)}finally{signing=false}}
if(fb)firebase.auth().onAuthStateChanged(u=>{if(u)document.querySelectorAll('.welcome p,.welcome small,.welcome div').forEach(n=>{if(!n.children.length&&/auth\/|pop-ups/.test(n.textContent))n.textContent=''})});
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
/* room gradient plus bright thin strips, so glossy parts show crisp highlights */
{const dome=new THREE.SphereGeometry(30,32,16),p=dome.attributes.position,cols=[];for(let i=0;i<p.count;i++){const k=(p.getY(i)/30+1)/2;cols.push(.04+.3*k*k,.03+.27*k*k,.03+.26*k*k)}
dome.setAttribute('color',new THREE.Float32BufferAttribute(cols,3));env.add(new THREE.Mesh(dome,new THREE.MeshBasicMaterial({vertexColors:true,side:1})));
for(const[x,y,z,w,h,k]of[[-6,6,4,.5,9,4],[6,5,3,.35,8,3],[0,8,-6,11,.6,5],[2,10,1,3,3,2.5]]){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({side:2}));m.material.color.setScalar(k);m.position.set(x,y,z);m.lookAt(0,0,0);env.add(m)}}
S.environment=new THREE.PMREMGenerator(R).fromScene(env,.015).texture;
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
smooth(IN,1.17);smooth(2.5,OUT);for(const r of[1.46,1.74,2.02,2.28])smooth(r,r+.034);
/* fine grooves, glossy softbox sheen, rim light, dust and hairline scuffs */

/* lacquer on wood and printed surfaces, sharper reflections on metal; reapplied when the model changes */
const finish=()=>{const aniso=R.capabilities.getMaxAnisotropy();S.traverse(o=>{for(const m of[].concat(o.material||[])){if(!m.isMeshStandardMaterial||m.userData.fin)continue;m.userData.fin=1;
 if(m.map){m.map.anisotropy=aniso;m.map.needsUpdate=true}
 if(m.metalness>.6){m.envMapIntensity=Math.max(m.envMapIntensity,1.35);m.roughness=Math.min(m.roughness,.34)}
 else if(m.map&&m.isMeshPhysicalMaterial){m.clearcoat=1;m.clearcoatRoughness=.07;m.bumpMap=m.bumpMap||m.map;m.bumpScale=.006;m.envMapIntensity=.85}
 m.needsUpdate=true}})};
setTimeout(finish,600);addEventListener('click',e=>{e.target.closest?.('.model-pick')&&setTimeout(finish,300)});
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
  vec3 iris=1.+.05*cos(tint+vec3(0.,2.1,4.2));
  col+=C[i]*iris*(sharp*.24+soft*.05)*grain*music*(1.-flatBand);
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
{const m=face.material,f=m.fragmentShader,end=f.lastIndexOf('}');m.fragmentShader=f.slice(0,end)+`
 float x_fw=fwidth(r*520.);
 float x_line=sin(r*520.)*(1.-smoothstep(1.,3.,x_fw))*(1.-flatBand);
 gl_FragColor.rgb*=1.+.11*x_line;
 vec3 x_rf=reflect(-V,normalize(an+B*x_line*.12));
 float x_box1=smoothstep(.90,.985,dot(x_rf,normalize(vec3(-.45,.75,-.48))));
 float x_box2=smoothstep(.93,.99,dot(x_rf,normalize(vec3(.6,.7,.38))));
 float x_fres=pow(1.-max(dot(an,V),0.),4.);
 gl_FragColor.rgb+=vec3(1.,.95,.88)*x_box1*(.10+.08*flatBand)+vec3(.75,.85,1.)*x_box2*.08+vec3(.5,.55,.65)*x_fres*.18;
 float x_dust=step(.9985,h(floor(p*190.)));
 float x_scuff=step(.992,h(vec2(floor(r*260.),floor(a*5.))))*(1.-flatBand);
 gl_FragColor.rgb+=x_dust*.16+x_scuff*.05;
 float x_q=r*52.;
 float x_n=mix(h(vec2(floor(x_q),3.)),h(vec2(floor(x_q)+1.,3.)),smoothstep(0.,1.,fract(x_q)));
 float x_cut=(1.-flatBand)*step(1.17,r);
 gl_FragColor.rgb*=1.-.5*flatBand*step(1.2,r)*step(r,2.45);
 gl_FragColor.rgb=pow(max(gl_FragColor.rgb,0.),vec3(1.12))*mix(1.,.8+.4*x_n,x_cut);
 for(int i=0;i<2;i++){
  vec3 x_H=normalize(L[i]+V);float x_t=dot(T,x_H),x_s=sqrt(max(0.,1.-x_t*x_t));
  vec3 x_iris=.5+.5*cos(x_t*34.+r*2.+vec3(0.,2.1,4.2));
  gl_FragColor.rgb+=C[i]*(pow(x_s,220.)*(.04+.18*x_n)+pow(x_s,36.)*x_iris*(.008+.012*x_n))*x_cut;
  gl_FragColor.rgb+=C[i]*pow(max(dot(an,x_H),0.),60.)*flatBand*.22;
  gl_FragColor.rgb+=C[i]*(pow(x_s,14.)*.015+pow(x_s,70.)*.03)*x_cut*(.75+.5*x_n);
 }
`+f.slice(end);m.extensions.derivatives=true;m.needsUpdate=true}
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
/* pigment flow, flecks, run-out groove and hand-etched matrix number, different for each pressing */
const press=(c,i)=>{const g=c.getContext('2d'),R2=seeded(911+i*37),at=(r,a)=>[512+Math.cos(a)*r,512+Math.sin(a)*r];g.save();
 g.globalCompositeOperation='soft-light';
 for(let k=0;k<520;k++){const r=190+R2()*320,a=R2()*TAU;g.strokeStyle=k%2?'rgba(255,255,255,.55)':'rgba(0,0,0,.55)';g.lineWidth=.6+R2()*5;g.beginPath();g.arc(512+(R2()-.5)*24,512+(R2()-.5)*24,r,a,a+.08+R2()*.7);g.stroke()}
 g.globalCompositeOperation='source-over';
 for(let k=0;k<2600;k++){const[x,y]=at(190+Math.sqrt(R2())*322,R2()*TAU);g.fillStyle=k%3?'rgba(0,0,0,.28)':'rgba(255,255,255,.22)';g.fillRect(x,y,1+R2()*1.6,1+R2()*1.6)}
 g.strokeStyle='rgba(255,255,255,.2)';g.lineWidth=1.2;g.beginPath();for(let a=0;a<TAU*2;a+=.05){const[x,y]=at(214-a*1.9,a);a?g.lineTo(x,y):g.moveTo(x,y)}g.stroke();
 g.translate(512,512);g.rotate(R2()*TAU);g.fillStyle='rgba(255,255,255,.34)';g.font='italic 13px serif';g.textAlign='center';g.fillText('VNL-'+(1000+i*7)+'  A1  \u25B3'+(10+i%80),0,197);
 g.restore();return c};
const wear=i=>{if(i===cur)return;cur=i;tex?.dispose();const art=press(paint(recipes[i]),i),[r,g,b]=art.getContext('2d').getImageData(1010,512,1,1).data;wax.color.setRGB(r/255,g/255,b/255);wax.emissive.copy(wax.color).multiplyScalar(.14);tex=new THREE.CanvasTexture(art);tex.anisotropy=R.capabilities.getMaxAnisotropy();face.material.uniforms.art.value=tex};
wear(0);
/* a new pressing every time a record is put on, even if the song is one you have heard */
addEventListener('newrecord',()=>wear(next++*11%recipes.length));
labelMat.color.set(0x6e6e6e);labelMat.roughness=.9;
/* printed paper label: grain, pressing ring, soft worn edge and spindle hole */
const paper=()=>{const c=labelMat.map?.image;if(!c?.getContext)return;const g=c.getContext('2d'),w=c.width,m=w/2;
 g.save();for(let i=0;i<5000;i++){g.fillStyle=i%2?'rgba(255,255,255,.09)':'rgba(0,0,0,.09)';g.fillRect(Math.random()*w,Math.random()*w,1.5,1.5)}
 const ring=(r,col,line)=>{g.strokeStyle=col;g.lineWidth=w*line;g.beginPath();g.arc(m,m,w*r,0,TAU);g.stroke()};
 ring(.34,'rgba(0,0,0,.22)',.008);ring(.332,'rgba(255,255,255,.2)',.004);ring(.49,'rgba(0,0,0,.25)',.018);
 ring(.034,'rgba(255,255,255,.35)',.008);
 const sh=g.createLinearGradient(0,0,w,w);sh.addColorStop(.2,'rgba(255,255,255,0)');sh.addColorStop(.42,'rgba(255,255,255,.14)');sh.addColorStop(.62,'rgba(0,0,0,.14)');g.fillStyle=sh;g.fillRect(0,0,w,w);g.fillStyle='#08080a';g.beginPath();g.arc(m,m,w*.028,0,TAU);g.fill();g.restore();labelMat.map.encoding=R.outputEncoding;labelMat.needsUpdate=true;labelMat.map.needsUpdate=true};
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
const lids=[]; /* [lid, lid stays, open pose, closed pose]; pose = [angle, height, length, depth] */
/* a telescopic stay: foot pinned to the case, head pinned to the lid. The sections slide into each other, so it never vanishes */
const strut=(parent,foot,head,n,m)=>{const A=new T.Vector3(...foot),B=new T.Vector3(),D=new T.Vector3(),up=new T.Vector3(0,1,0);let local=null,len=0;
 const part=geo=>{const o=new T.Mesh(geo,m);o.castShadow=o.receiveShadow=true;parent.add(o);return o};
 const tubes=Array.from({length:n},(_,i)=>part(new T.CylinderGeometry(.075-i*.011,.075-i*.011,1,14))),pins=[0,1].map(()=>part(new T.SphereGeometry(.11,16,12)));
 return lid=>{if(!local){lid.updateMatrix();local=new T.Vector3(...head).applyMatrix4(new T.Matrix4().copy(lid.matrix).invert());
   /* section length = the shortest the stay ever gets (lid shut) */}
  B.copy(local).applyMatrix4(lid.matrix);D.subVectors(B,A);const d=D.length();D.normalize();if(!len||d/n>len)len=Math.max(len,d/n);
  const l=Math.min(len,d);tubes.forEach((t,i)=>{t.position.copy(A).addScaledVector(D,l/2+(d-l)*i/(n-1));t.scale.y=l;t.quaternion.setFromUnitVectors(up,D)});
  pins[0].position.copy(A);pins[1].position.copy(B)}};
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
lids.push([lid,[strut(P,[-3.95,.2,-1.6],[-4,2.3,-3.9],3,chrome)],[-.5,.18,.82,1],[Math.PI/2,1,1.07,2.2]]);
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
lids.push([top,[-3.9,3.9].map(x=>strut(H,[x,.5,-1.7],[x,2,-3.4],4,steel)),[-.75,.55,1,1],[Math.PI/2,1.36,1.41,1.7]]);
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
/* 60s and 80s: the side crank is the only volume control */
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
 for(const[g,stays,a,b]of lids){const[r,y,l,d]=a.map((v,i)=>v+(b[i]-v)*swing);g.rotation.x=r;g.position.y=y;g.scale.y=l;g.scale.z=d;g.updateMatrix();stays.forEach(s=>s(g))}})();
/* one material story per era; the modern deck is left exactly as it was */
{
/* straight, quiet veneer grain */
const veneer=(base,dark,light)=>{const t=tex(1024,1024,g=>{g.fillStyle=base;g.fillRect(0,0,1024,1024);const r=(a,b)=>a+Math.random()*(b-a);
 const line=(y,w,c,al)=>{g.globalAlpha=al;g.strokeStyle=c;g.lineWidth=w;const ph=y/1024*6.283;for(const o of[-1024,0,1024]){g.beginPath();for(let x=0;x<=1024;x+=16){const v=y+o+14*Math.sin(x/1024*6.283+ph)+4*Math.sin(x/1024*18.85+ph*3)+26*Math.exp(-Math.pow((x-512)/170,2))*Math.sin(ph*2);x?g.lineTo(x,v):g.moveTo(x,v)}g.stroke()}};
 for(let i=0;i<90;i++)line(r(0,1024),r(10,46),Math.random()<.5?dark:light,r(.08,.2));
 for(let i=0;i<700;i++)line(r(0,1024),r(.6,2.4),Math.random()<.8?dark:light,r(.12,.4));
 /* flame figure: soft cross-grain ripples that catch the light */
 for(let x=0;x<1024;x+=r(9,26)){const w=r(6,18),q=g.createLinearGradient(x,0,x+w,0);q.addColorStop(0,'rgba(255,200,130,0)');q.addColorStop(.5,'rgba(255,200,130,1)');q.addColorStop(1,'rgba(255,200,130,0)');g.globalAlpha=r(.01,.04);g.fillStyle=q;g.save();g.transform(1,0,r(-.12,.12),1,0,0);g.fillRect(x,0,w,1024);g.restore()}
 g.fillStyle=dark;for(let i=0;i<22000;i++){g.globalAlpha=r(.12,.55);g.fillRect(r(0,1024),r(0,1024),r(2,11),r(.6,1.6))}});t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=R.capabilities.getMaxAnisotropy();return t};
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
const cap=r=>new T.LatheGeometry([[0,-.12],[r*.86,-.12],[r*.86,.04],[r*.83,.082],[r*.74,.106],[r*.5,.118],[0,.12]].map(p=>new T.Vector2(...p)),64);
const knurl=(r,h)=>{const n=96,g=new T.CylinderGeometry(r,r,h,n),a=g.attributes.position;for(let i=0;i<a.count;i++){const x=a.getX(i),z=a.getZ(i),j=Math.round((Math.atan2(x,z)/6.283+1)*n);if(j%2&&Math.hypot(x,z)>r*.5){a.setX(i,x*.94);a.setZ(i,z*.94)}}const f=g.toNonIndexed();f.computeVertexNormals();return f};
const symbol=(act,ink)=>tex(256,256,g=>{g.fillStyle=g.strokeStyle=ink;g.lineWidth=12;g.lineCap='round';const tri=(x,w)=>{g.beginPath();g.moveTo(x,82);g.lineTo(x+w,128);g.lineTo(x,174);g.fill()};
 if(act==='play'){tri(58,72);g.fillRect(148,82,20,92);g.fillRect(184,82,20,92)}else if(act==='next'){tri(58,64);tri(122,64);g.fillRect(186,82,16,92)}
 else if(act==='mute'){g.fillRect(56,104,32,48);g.beginPath();g.moveTo(88,104);g.lineTo(132,70);g.lineTo(132,186);g.lineTo(88,152);g.fill();g.beginPath();g.moveTo(156,100);g.lineTo(208,156);g.moveTo(208,100);g.lineTo(156,156);g.stroke()}
 else{g.font='700 116px Georgia,serif';g.textAlign='center';g.textBaseline='middle';g.fillText(act,128,132)}});
const mark=(mesh,act,ink)=>{mesh.material=std({map:symbol(act,ink),transparent:true,roughness:.4,polygonOffset:true,polygonOffsetFactor:-2})};
const ivory=std({color:0xe9dfc4,roughness:.22,clearcoat:1,clearcoatRoughness:.08}),ox=std({color:0x6e1612,roughness:.22,clearcoat:1,clearcoatRoughness:.08}),satin=std({color:0xd2d4d6,metalness:1,roughness:.3});
if(R.outputEncoding===T.sRGBEncoding)for(const m of[ivory,ox,tan])m.color.convertSRGBToLinear();
const chrome=std({color:0xe8eaee,metalness:1,roughness:.08,envMapIntensity:1.8});
const spun=tex(8,512,g=>{for(let y=0;y<512;y+=2){const v=110+Math.random()*90|0;g.fillStyle=`rgb(${v},${v},${v})`;g.fillRect(0,y,8,2)}});
for(const m of[ivory,ox,satin]){m.bumpMap=spun;m.bumpScale=.004;m.envMapIntensity=1.4}
const glint=new T.MeshBasicMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false,map:tex(256,256,g=>{g.lineCap='round';
 for(const[r0,a,b,w,o]of[[88,3.5,4.7,20,.5],[96,.5,1.3,8,.28]]){g.filter='blur(5px)';g.strokeStyle=`rgba(255,255,255,${o})`;g.lineWidth=w;g.beginPath();g.arc(128,128,r0,a,b);g.stroke()}})});
for(const k of[...sets.retro,...sets.case,...hifiKeys]){const inCase=!hifiKeys.includes(k),act=k.userData.act,face=k.children.find(c=>c.geometry.type!=='BoxGeometry');
 if(k.geometry.type==='CylinderGeometry'){const r=k.geometry.parameters.radiusBottom;k.geometry=cap(r);k.material=inCase?(act==='play'?ox:ivory):satin;k.children.forEach(c=>{if(c!==face)c.visible=false});
  add(new T.LatheGeometry([[r*.86,-.1],[r*1.08,-.1],[r*1.08,-.035],[r*1.03,0],[r*.99,.058],[r*.93,.074],[r*.86,.04]].map(p=>new T.Vector2(...p)),64),chrome,0,0,0,k);
  add(knurl(r*1.11,.05),chrome,0,-.095,0,k);
  const gl=add(new T.PlaneGeometry(r*1.7,r*1.7),glint,0,.127,0,k);gl.rotation.x=-Math.PI/2;gl.castShadow=false}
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
/* real recordings (CC0) for play, pause, 33, 45 and next; on the 60s only play, pause and next use them */
const REC={},W={"play": "UklGRppmAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAATElTVBoAAABJTkZPSVNGVA4AAABMYXZmNjAuMTYuMTAxAGRhdGFUZgAADgGwAHwArAC9AMcA0ADxAPsA3wC9AJUAjwDFAPUA5QDwAE4BhAFBAeoAzgDOAOkAHgEfAegA8gBDAXMBkwHNAcABQQG2AFgASgDCAEkBOgHwAO8A8wDmABQBRAE4ASEB8gChAJ0A+wBbAZEBeAEhARkBWAFCARgBSAFLAd8AfwBFAEEAqQAJASEBVwFkAfsA6gBBASoBCwFgAUkBtgCSAKIAhgC/ABoBCQH0AAQBxACOAO0AdwGWAT0BvQCNAMoANAGhAcgBbwEEAeEAxQC5AAEBYAGlAd4BwgE1AbEAkQDBAAcBPAGBAacBHwFXAGUA9QAZARgBUAFrAXMBhQFJAfcADgEwAQMB+wA7AVIBJwEKAQ4B8gCfAHoAvwAHAfkAxgCoAKEAugDtACoBaAF+AVIBGAH5AOsA6wAPAVUBmQG1AacBdgEhAb0AgACTAOsAJQH4ANAADwE3AfsAxQC7ALQAywDnAN4A2QDDAHgAYgCjAOEAKQFdAQoBmgCMAIUAowAxAWEB+wD1ACkB7QDIAPoA+ADvAB8BGAH1ABIBOgFcAZABjwFcASIBpAAIANT/6P8HAFsAswDMAO8ANQFTAU0BXAF4AXEBOAEBAfgADAEwAVIBNQH1AOoA1QB+ADcACADN/+3/dQDYAPUA6ACoAKcAIwFfASYBNwF/AT8BoAAuAPv/IwDDAF0BcQE7AQ0BtQAnAPb/XwDHAPoAdQEPAjACDgLuAWABmQBeAHQAVwCEADQBoQGPAV0B/AByAEsAiwC2AK4AnwC1APoACQG4AKwACAELAccA1QDsANsAEwEzAcYAvAB4Ac4BiAGBAX4BBQGmAJcAdQBnAHMAPwAiAJAAHwFcATkB3ADuAJYBvgEoAfMAHwH3ABkBvwHPAX0BxQHQAf4AmADkAMwAqQAgAVkBRQHSAUwCwAEsASUB7gDWAFcBcQHgAKUAmwBiANUAswGdAfQAxwDVABIBnwF1AYUAQwCNAEcACQBnALoAEgGrAaEB2wBeAD8AIwA9AGUAegD2AK8B9AHlAb4BbAFkAeABIgLNAUsB1QCKAHoAcgCJAN8ABgHWALIAlABxAKsACAEcAUgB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CgD7//L/6f/g/9v/5f8AACAANAA0AB8A/P/b/9D/4/8GACQAOAA8ACgAAADc/9L/3v/p/+3/7//w/+//8f///xIAHAAZABIADgAOABAAFgAdACAAFwAEAPH/5f/l//L/BgAQAAIA5v/W/97/8v8HABcAIAAbABEAEAAVABIAAgDv/+j/6//0/wQAHAAwADIAGwD1/9P/xP/R//P/FwAmABgA+v/l/+X/8/8BAAEA8v/f/9n/6f8GAB0AIgAVAPv/3v/F/7j/vf/Z/wAAIQAwACgACwDl/8v/yv/g////GAAmACgAHgALAPD/1f/H/8r/3v/5/xIAHgAaAAsA+v/w//L//v8LAA4AAwD0/+//+f8MABoAHAAVAAoA/P/0//v/EAAeABoABgDv/97/2P/m/wIAGwAgABIA+//m/9//5v/3/wUACwAPABgAJQAqACEAEAD+/+3/4P/h//f/FQAqADIANAAuABkA+//e/8b/t/+8/93/DAAwAD0ANgAeAPj/1P/E/8z/4f/6/xYALgA2ACcADgD5//D/7//x//T/9//9/wkAFAAXAA0A+f/i/9P/0//i//P/9v/u/+b/6f/z/wAACQAKAAMA+P/z//j///////b/7f/p/+z/9/8OACYALgAeAAMA7//r//T///8CAPn/7f/o/+3/9/8CAAoACAD+//T/8//4//3///8EAAoADgAOAA0ADgAQABQAGAAZABIAAADn/9H/z//l/wYAIQAtAC8AJgAQAPD/1//P/9r/8v8TADIAPgAvABMA+f/o/+D/6P/9/xMAGgAUAAwABwACAAQAEAAYAAsA7P/V/9j/8P8OACYAKwAYAPP/1//W/+7/EQAsACwAEQDv/+D/5v/x//X/+P/+/wEA///+/wUADAAKAP//9v/v/+f/4v/o//T/+//5//n/AAAJAAoA///q/9f/1f/r/wkAFgARAAQA+//4////EgAoADAAIwALAPL/2v/O/9n/+f8bACsAJAAOAO7/0//K/9j/7f/8/wgAGQAoACoAIgAVAAsAAAD1/+z/7f/5/w4AJQAzADEAHwAHAPT/6//q/+3/8//+/wsAFgAYAAoA7v/X/9j/8/8TACYAJwAaAAUA9P/0/wUAHAApACIADQD1/+f/6f/7/xQAJQAjABAA9v/f/9b/3f/z/woAGQAZABEABAD4//D/7//y//P/8P/q/+T/4f/h/+v///8XACQAHwAJAO3/1//T/+P/AwAlADkAOAAmAAoA8//m/+D/3P/c/+D/5//t/+//8f/3/wMADwARAAkA9//i/9j/5/8UAEUAWwBIAB0A9v/k/+b/9P8FAAwABADt/9j/1P/p/woAJAArABsA/P/d/8v/zP/g/wQAKAA9ADsAKAAIAOT/yv/K/+f/EwAzADYAIAADAO7/6P/x/wYAHwAuACoAGQADAPP/7//7/wgACwACAPj/8//1//v/BQAKAAEA8v/m/+T/5P/j/+r/AgAiADgAOQArABgABwD7//f/9//2//X/9v/3//b/8v/s/+D/0P/G/8v/3P/t//z/DgAjADMAMwAhAAQA5//V/9b/6v8IAB8AJgAfAAwA9v/m/+P/6P/t//j/CgAZABsAEgAMAAkABQAAAAEACAARABkAGgASAAEA8P/k/+D/4v/q//b/AAABAPj/8v/4/wYAEwAbAB4AGwAPAAUABwAVAB0AFgACAO7/6f/2/wkAEgAIAPD/2P/M/9P/6/8LACoAPQA+ADEAIgAYABAACQAGAAYABQABAAAAAwADAPj/5f/U/83/0f/b/+n//P8QACQANAA8ADMAGAD0/9j/z//c//r/GwAsACYADwD1/+H/1f/T/9j/3v/e/9j/1//g//T/DAAjAC8AKAAOAO7/2v/d//P/EwAtADEAIAAFAO3/3P/U/9n/6v/8/wgADwAVABoAGwAbABkAEwAJAPz/8//u/+//9/8EABEAFgAMAPb/3P/N/9D/5P/+/xMAGwAaABcAFQASABQAHAAiAB8AEAD///H/7f/3/w0AIAAeAAMA3v/E/8b/3f/9/xYAIQAfABUADQAKAAgACAAKAA0ADAAMABAAGQAeABsAEAABAPD/4v/e/+L/6//0//7/BwAPABUAFgATAAkA+f/s/+r/8////wcABwAAAPT/7P/r/+z/6v/l/+P/5P/o//L/AgARABsAIQAhABcAAQDq/9//5v/7/xMAIQAgABAA+f/o/+T/5v/k/9//2f/Y/+H/+v8cADMANAAoABwAEgAJAAEA/P/8//7/BQAPABcAFwALAPj/5P/a/9z/5v/z/wEACgAQABQAFgAUAA4ABgD8//T/9P///xAAHAAcABMABAD2/+7/8f/7/wYACgAFAP3/+P/3//z/CQAcACcAIQAOAPn/6v/l/+7///8QABoAGgASAAcA/P/0//D/7f/p/+X/6v/5/w8AHwAiABkABgDz/+z/8/8AAAYABAD5/+3/6P/t//b/+v/5//j/+f/3//P/8f/y//j//v8DAAUAAwD+//f/8v/x//P/9f/5//7/AwAFAAQAAAD4//D/7f/v//L/9f/2//j/+/8BAA0AGQAhACEAHAAVAA4ABQD5//D/7v/z//v/AgAHAAYAAgD9//r/9v/x//D/9/8CAAsADwAPAA0ACQAFAAUABwAHAAMAAQAIABUAGwAVAAkA/P/y/+7/8f/6/wUADgATABEACAD+//n/+f/8////AgACAP//+v/8/wUADwASAAwABAD+//r/9//4//7/AwADAAAA/v8AAAQACAAKAAkACQAJAAUA/P/v/+b/4//m/+//+P/9//v/8v/l/93/4P/v/wQAEwAbABoAEgAEAPr/+/8FAA0ADQAGAPz/8v/r/+r/7v/3/wAABgAFAP7/9f/w//T//f8EAAkADAAMAAkACQAQABcAFwAQAAcA/P/u/97/2P/h//b/DgAgACUAHQANAPz/8P/r/+3/9f///wkADwAWAB0AHwAYAA0ABAD5/+3/5f/o//j/DAAaABwAEgACAPP/6v/p/+///P8MABoAIAAaAA4AAgD5//X/+P8CAAgABAD4/+//7f/y//r/AgAJAA0ACwACAPb/7v/s//D/+P8CAAgABwD+//P/6v/m/+v/8v/1//T/9f/7/wMABwAJAAkABAD5//T/+/8NAB4AJQAjABoADAD7/+7/6P/p/+//+P8FABEAFgAVAA8AAQDw/+L/4P/n//T/AwAQABkAGAARAAsACAAFAP7/9v/y//P/+P8AAAwAFQAVAA4ABwACAP//AAACAAQABQAGAAcACgAMAAwACgAEAPv/7v/l/+X/8f8DABcAJgAtACYAFAAGAAMABwAKAAkABgAGAAcACQAHAAIA+//2//b//P8BAP//9v/t/+r/8P/7/wUABgD///f/9f/3//v//v////7/+f/y//D/9v/9/wIAAgABAP///v8AAAcADgAOAAkAAgD9//n/+P/4//n/+////wMABQABAPv/+f/7//3//f/+/wIACgASABYAFgAQAAYA/v/+/wYADAAOAAsAAwD6//f//P8FAAcAAgD4/+//6v/u//z/DgAZABcADQACAPv/+f///wkADwAJAPv/8f/x//7/EQAiACcAHAAKAPv/9v/6/wEACgAPABAADgAQABQAFAANAAMA+//3//X/9v/7/////v/5//b/9//7//7/AwAIAAsADgARABUAFgAVABMADwAHAPz/8//w//L/9P/2//T/8f/t/+z/7//1//r/+v/5//j/+f///wgAEwAaAB0AGgAPAAIA+v/8/wIABQAAAPn/9f/2//j/+f/3//b/+f8AAAgADAAMAAoACAAIAA0AEwAVAA0A/v/x/+3/8//+/woAEgASAAkA/f/1//b//P8HAA8AEwARABAAEQARAA0ABgD+//r/+//9//3/+f/0/+//7f/w//r/BQALAAwACwANABIAGAAXAA8ABQD//wEACgASABUAEgAKAAMA/v/5//P/7P/n/+r/9f8EAAsACAABAP3///8HABIAGwAcABUADgANABAAEgAPAAgA+//q/9z/1//d/+j/9P8AAAgABwAAAPz//P/9/wEACQARABUAEgANAAgAAgD6//b/+P///wcADQAOAAgA/f/1//T/+f8AAAUADAARABIAEAANAAgAAQD5//j/+//+//7//v8AAAQACQAPABAADAAFAAEAAQAFAAsAEgAXABkAGAAVABEACwADAPz/+f/6//z//P/8//v/+v/5//f/9P/t/+n/6f/y/wMAFwAoADEALwAjABIAAwD+/wEABgAIAAUA/f/z/+//8v/7/wEAAwABAP7//P/6//r//f8DAAoADgAOAAoAAwD7//f/+P/7////AwAEAAEA/P/5//X/8P/s/+//8//z//P/9////wgADQAOAA0ADAAJAAEA+P/x/+//8//5////AAD+//r/9f/z//f/AQAJAAkABAACAAYAEQAdACQAIgAWAAQA8v/o/+v/9/8BAAUAAgD+//z/+//6//n/+/8CAAkAEQAYABwAGwAUAA0ABwACAP//AAABAAMABAAHAAkACwALAAgA///z/+7/8v/8/wQACgAOABEAEQAPAAsACAAHAAcABgAEAAIAAgACAAMABAAFAAIA+v/w/+z/8v///wgADQAPAA4ACwADAPv/9f/z//T/9v/7////AgAAAPz/+f/5//v/+f/0/+//7//0//r///8EAAgACwAMAAoABAD5//H/8v/8/wkAEgAQAAMA8//p/+v/9P/8/wAAAAD+//7/AQAHAA4AEgARAAwABgACAAEAAgADAAQABAACAP//+//7//z//v/8//f/8//z//X/+P/9/wUACwAQABIAEgAPAAoABQABAAEAAgAEAAYABwAGAAMAAQD9//r/+f///wcADAAKAAUAAAD+////BAAKAA0ADQALAAYA///6//j/+P/4//j/+P/5//r//P8AAAUACAAIAAQAAQD9//v/+f/5//j/9//4//z//v/9//v/+//6//T/7v/r/+3/8v/7/wMABwAHAAMA///9////AwAHAAoADgAPAA4ACwAHAAMA/f/4//P/7//t/+z/7v/y//v/BgANAAwABgD+//j/+v8FABQAHAAZAA0A/v/z//H/9////wMAAgD+//r/+f/5//r/+f/3//X/+P8DABEAGwAcABYADgAGAAEA/f/5//f/+P/7////AwAHAAoACQAEAP7/+v/7////BgANABAADwAJAAIA//8AAAQABwAJAAcAAQD5//P/8f/1//z/AAD9//X/7f/q/+7/+f8IABIAFAAOAAQA/P/5//v/AAABAP7/+f/y/+r/5P/j/+X/6P/u//f/AQAKAA4ADQAIAAIA/////wMACQAMAAgAAgD+//3//f/+//3/+P/z//L/9P/3//v///8BAAEAAQADAAYACAAKAAsACQAFAAMAAwACAAAA/P/2//P/9P/4////BwAMAAsABQABAAEAAgAEAAYABwAFAAIAAAD//wAAAAAAAP7/+//5//n/+//+/wEAAwADAAMABgALABMAGAAWAA4ABAD///7/AwAJAAwACAABAPr/9//4//z//v/8//n/9//5////BQAKAAsABgD///n/9//6//7/AAD9//n/9v/1//j//f8AAP3/9//w/+v/6//y//z/AwAIAA0AEQATABAABwD6/+//6v/q//H//f8JAA4ACQD///T/8P/0/wAADAAUABgAFgAPAAUA///+//////////7//////wIABgALAAwACAD9//P/7f/t//P//v8KABIAEwAQAAoAAwD+//v/+f/6//7/AwAGAAMA/P/1/+//7//2////BgAKAAgABAACAAUACgAOAA4ACQACAPz/+//8//7//v/6//T/8v/4/wMADAAPAAsAAgD5//T/9v/7/wAABQAJAAkABQAAAPj/7//l/+D/4v/q//P/+//+/////v/8//r/+P/5//v//P/9//3//v8AAAMAAwAAAP3/+//2//H/7v/x//f//f8AAP///P/3//X/+P8AAAgADQAPAA0ACgAHAAUAAgD+//v/+//9/wAAAgAEAAUAAQD7//f/+f/9/wIABwAMAA4ADAAKAAcAAwD///r/+P/5//3/AQACAAEA/P/3//b/+v///wIABAAEAAAA/P/9/wMADQAVABgAFgAQAAUA+v/y//H/9//+/wQABgAEAP7/9//0//j//f8DAAgACgAJAAkACwAMAAkABQABAP7/+//4//f/9f/0//P/8//0//T/8//v/+3/8f/5/wIACQAMAAgAAQD8//r//P8BAAcACQAFAP7/+f/4//r//v////r/8f/p/+b/6v/2/wMADQAPAAwABgD///v//P8AAAUACAAHAAMA/f/7//z///8AAAAA/v/7//j/+P/5//z/AgAIAA8AFAAXABMACQD+//f/9v/5//z//v/9//v/+P/2//f/+v/+/wAA//8AAAIABgALABAAEwARAAwABQD///7/AgAHAAsACgAFAP7/9v/x//D/8P/y//P/9f/3//n//P/+/wAAAwAHAAkACQAHAAMA/////wEAAgAAAPz/9v/v/+v/7P/x//n/AwAKAAsABgD9//b/8v/0//v/AgAFAAUAAAD5//X/9//7//3/+//2//H/7v/y//v/BAAJAAkABAD+//v//f8CAAgACwAJAAQA///9//3//P/6//j/9f/y//L/8//2//n//P/9//z//P/+/wEABAAJAA0ADgANAA0ADgAMAAcA///2/+//7//1//z/AgADAP7/+P/1//j//f8BAAQAAwABAAAAAQADAAYACAAHAAMA/v/6//b/8//z//b/+v/7//v/+f/1//H/7f/s/+//9v///wcACwAKAAYAAAD8//r/9//0//T/9v/3//j/+P/4//f/9//5//n/9v/x//D/9P/7/wQACgALAAcAAgAAAAAAAgADAAEA/f/6//n/+////wEAAAD9//z/+//6//z/AAAFAAkADQAOAAsABgABAP3/+f/4//z/AgAFAAYABAD///v/+f/5//r//f/+//7//v8DAAsAEQAUABMADwAJAAIA/P/5//r//v8CAAQABAAAAPn/8P/s/+//9/8BAAkADQAOAAwACwAMAA0ACwAGAAEA//8CAAUABwAFAP//9//y//H/8v/0//X/9v/4//r//v8CAAMAAAD//wIABgAIAAYAAgD7//X/8f/w//H/8//2//f/9v/0//P/9P/4//3/AQAEAAcACQAJAAgABwAEAAEA///+//z/+v/5//j/+P/4//n/+v/6//r/+//+////AQADAAYACQALAAwACwAJAAUAAQD8//v//f8AAAEA///9//n/9f/y//L/9P/4//3/AgAGAAoACwAKAAkA", "pause": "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KgAbABMAEQATABkAFAAPACMAOwA0ACAAGgAcACMALAAnAB0AHgAeABYAEAAHAPn/8//1//f/9v/n/9z/9v8ZAB4AJgA6AC0AEwARAAkAAgAdACQA/v/9/ycALAAaABsAEgAAAAUACQAFABoALgAiABUAFQANAAsAFQAOAPv/+P8CAA4ADwD2/9L/yf/V/9n/yv+2/7n/2//2/+3/1//R/93/6//r/9n/yv/J/9L/3//q//D/9f/z/97/x//H/87/yf/P/+r//P/0/+b/3f/W/97/8f/7/woAKQAtABUAHQAwABwAEAArACIA9v/5/xQABADu//T/9f/x//r/+v/r/+v/9f/u/9z/1v/l/+3/5P/k/+f/0f/C/9z/+/8GABMAEAD8//j/6f+7/6//yv/R/9X/6//b/7X/tP+4/6n/vf/x/w8AGQAWAAwAFgArADYAVAB5AGYAMgAWAA4AHAA6ACsA/f8EADEASAA+APz/j/9u/73/8v/S/7z/3/////z/AQAlADgAJgANAPT/2P/d////DQAHAPT/yf+z/87/1v/F/+f/FQD6/8L/rP+5/+j//P+9/5D/y/8CAO3/4P/3/wcAGQAqAB4AEQAeAC4AMwA4AEQAVABOAC0AHgAlABcABwAYACoAKAAYAOb/r/+7//H/CgASAB8AGQAFAAcAGwAcAP//2P/K/9v//P8ZABoAAQDy//P//f8gADkACADR//j/MQAXANf/wP/b/x8AWABBAAkABAAdACEAEAD0/97/8f80AH0AmQB5AEYAKQAqAEAAUQA4ABUAIgA2ABoAAQAZADAAKgAhACAAKQA8ACoA6P/A/9T/5v/V/8H/y//y/xwAHQDt/73/uv/P/8v/qf+U/6b/zP/n/+z/2f+5/5//oP+5/87/xv+y/77/7/8EANv/tP/F//L/DQABAM//t//p/xUA9//b//X/DQAZAC8AHQDn/9z/8f/0/wIAHQAUAAkAJgAvAAAAz//E/8r/x//E/9L/3f/f/wQAMwAiAPn/+f/n/7z/yv/x/+7/7v8AAPr/9f/v/8H/uP/w//P/1v/+/xcA8/8HADAA+v/L//P/FAAgADoAKAD7//3/+v/e/wIARABIADkAPgBAAFcAdgBYAB0AFgArACsAHQAIAPf///8LAAsAEgAdABoADgASADAAPQAJAM7/1f/v//D/AwAfABkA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zf/j/wsAKQAqABoAEQATAAYA4P/G/9H/6P/w//j/DQAZABUAFgAiACsAHwAFAPn/DQAtADgAKwAWAP//6f/g/+//CAANAPT/0v/E/8z/1v/c/+n/BgAlADYANQAuACAACgD3//X/9//u/+T/6/8EABgAFQADAPz/AwADAPb/9f8FAAsA///y//H/+/8JABYAHwAbAAQA5f/Y/+D/6P/m/+b/7//4/wIAEgAqADwAPAAkAP3/2v/O/9b/5P/q/+n/3//I/7T/vf/d//v/DwAiADIANwAxACgAJQAjABoACgD9//L/3//M/8j/y//H/8H/wv/N/+H/9/8IABQAHQAnAC8ANAA2ADgANwApABMAAADr/83/vf/L/+f//v8RACYAMAApAB8AGQARAAYA//8BAAIA/f/8/wEA///0/+//7v/h/83/xf/K/9D/2v/v/wcAEgAWACEANAA6ACkADADv/9T/v/+2/7v/zP/j//D/7v/q/+3/9f8AABAAHAAdAB0AIQAoADAAMAAeAP7/3f+6/5T/fv+G/6D/uv/Q/+n/CQAlADUAOQA2AC4AIQAVABMAGgAbAA0A/v/7//j/7P/n/+3/7f/e/9D/z//Z/+7/CgAdACcALgAxACwAJwApACgAFwD4/9z/zv/F/7z/w//a/+j/4P/a/+z/DQAoADYAPgBAADMAFQD8//j/AAD7/+z/5P/j/9z/0//c//b/BgD7/+n/7v8BABIAIAAyAEEAPAAiAAMA8v/w/+z/5f/p//T/9v/w//f/CwAWAAYA7f/r/wYAJAAzADgANgAlAAkA9f/0//3//P/x/+z/8//3//L/+v8bAEAASAAzABQA/v/o/8r/uv/G/9j/1P/K/9n/9P/6/+v/5f/w//r/+f/8/w4AHQAVAAAA9f/2//f/8//1/wQADAD4/9j/0f/l//j//v8CAAcABQD6//X/BgAhACwAIQAUABIADgABAPf/+f/8/+7/0f/D/9X/8/8GABYALgA5ACIAAwD//xAAFAABAO//7f/r/+D/3P/v/woADwD///D/7//z//X/BQAnADsAKQAIAP7/DAAaABsAHAAjACEABwDi/9L/3P/n/+f/6v/0//T/6v/q/wUAKQA3ADAALQA2ADUAIgAUABYAFAD9/+P/4f/x//j/9v///xIAEQD9//L//v8MABEADgAIAPv/5f/O/7//vv/K/9j/5P/w//v/+v/r/+P/9f8VACMAIgAlACwAJQAXABMAFgALAPT/5f/p//H/6//f/+L/8f/8//3/+v/7/wQAEAAWABUADQABAPf/+/8IAA0ABAD2//D/7f/k/9n/3v/5/xgAIwAeABYADQACAAAACgASAAsA/P/z//D/7P/q/+3/8//3//r//P///wUAEQAcACQAKAAnAB0AEQAKAAgABwACAP3/+v/9//v/9P/0/wIAEgAbACEAJAAhABMAAQDz/+z/7P/y//v/AwAEAAAA/f8AAAUACAAGAAQABAAEAAIA+//w/+P/3f/k/+7/9//7//v/9f/w//H/9f/5//3/BwAXACUAJgAZAAoA/f/y/+//9P/7//v/9f/u/+j/5P/g/+D/6P/4/woAGgAjACMAGQANAP3/7f/i/9//5f/v//n/+v/t/9r/0f/U/93/6P/4/wwAHAAfABoAFQAOAAMA+//9/wcADQAGAPX/5f/Y/9X/3//z/wYAEQAUABQAFQAVABEADQAOABUAFwAPAAYABAADAP7/9P/r/+f/5f/k/+7/AgAUABcAEgAQABAADAAKAA8AGwAiAB0ADwD6/+T/0v/N/9f/5v/v//L/+f8KABsAIwAiACIAIQAbABQAFAAbABwADADz/+D/2P/V/9v/7/8HABAABADz/+n/6v/0/wsAKQA+ADoAIgANAAEA9P/h/9H/zv/S/9X/2//p//z/BwAFAP7/+//+/wQACwAVABwAFAD9/+f/3v/g/+b/7//7/wEA+//x/+z/8v/6////BwAWACMAIgAZABUAFAALAPf/5P/c/9//6v/6/wkADQAEAPj/9/8EABMAHAAfACAAHgAWAA0ACgALAAgAAgD+//7//v/4/+7/6f/s//L/9f/8/wkAFgAYABQAEgASAA8ACwAKAAwABwD8//L/7//u/+n/4f/d/+L/8P8CABgAKwAxACgAGAALAAQAAQD/////AAAAAPn/8P/s/+3/8P/y//T/9//2//P/9P/9/wUABwAGAAUABQAFAAYABwAGAP3/8P/n/+f/7//3////BwALAAcA/v/6/wEADgAWABQACgD9//H/6v/o/+j/5f/h/9//4f/j/+j/8/8EABYAIQAiACAAIQAmACkAJgAaAAYA7//d/9T/0P/R/9b/3P/i/+j/8P/6/wYAEQAYAB8AJQAqACcAIQAbABcAEAAGAP7/+f/0/+//7P/r/+v/6//t//T/AAAPABwAIwAkABwAEQALABEAGQAYAAwA+f/m/9j/0f/R/9z/7f/8/wQABwALABEAGAAjACsAJQAUAAUA///7//L/6//s//D/8//0//X/+v/+/wEAAgADAAMABAAKABYAHwAdABAAAQD4//T/9P/1//b/+v8AAAIABAAKABEAEgAPAA4ADQAHAP7/+/8BAAcABAD9//f/9f/z//P/9v/7////AQAEAAwAEQARABAAEQATABIADgAMAA4ADQAGAPv/9f/0//L/7v/u//P/9v/2//v/CAAUABkAFgATABAACwAHAAkADwATABAADAAMAAwACQABAPj/8P/o/+D/3P/l//f/BQAJAAkADQAQAA4ACwAPABUAFAAMAAcABwAEAPv/8//x//D/6//o/+//+f/7//f/+P///wQABAAIABEAGwAbABMACwAIAAgACQANABEAEAADAPX/8f/2//v//v8AAAAA+v/z//P//v8NABMADwAKAAgABQD///7/BgANAAkA/v/2//b/+f/9/wEABQAFAP7/9v/4/wMACwAJAAUAAgD6/+3/6P/w//v//v/8//v//P///wQADQAYABoADQD5/+3/7f/1//7/BgAKAAcA/v/3//f//f8CAAIA/v/6//j/+P8AAA8AGwAcABIABwD+//P/6v/m/+f/6P/l/+P/6P/1/wMACQAJAAYAAgD9//z/AgANABIADQAFAAEA///7//X/8f/r/+L/2v/f/+////8HAA0AFQAZABYAEQARABQAFAAPAAcA/v/5//n//P/+//r/8P/j/9v/3//u////CwASABkAHwAhACAAHwAYAAgA9//s/+n/5//n/+z/9P/3//P/8f/3/wMADQAUABcAFgASABEAFgAdABoADAD3/+X/2v/X/9n/3v/o//P/+//+/wQADQAWABwAIAAhABwAFAAPAA0ACwABAPD/4v/d/+D/5v/v//n/AgAEAAQACAAOABQAGAAYABUAEgAOAAYA/P/2//L/6//i/97/4//s//X///8GAAcABgAIABEAHAAhAB0AEgAFAPf/6//m/+r/7//t/+f/5v/r//H/+P8BAAkAEAAWABoAHwAlACcAHQALAPr/7f/j/+T/8f8AAAMA+v/w/+v/7P/y//v/CQATABIACgAIAA8AFgATAAwABgAAAPX/6f/n/+7/8v/w/+r/5//n/+v/9P8CABIAGAASAAsACgALAAwADgATABQACwD8//P/8//2//b/9f/6/wEAAQD+/wMADgATAA4ACQAJAAkABgAEAAcABwD///L/6//v//b/+/8CAAwAEgAPAAYAAAAAAAEAAwALABgAIQAcAA4AAgD+//7/+//5//z//v/4/+7/7P/0//z//v8BAAcACgAFAAMACgATABEABwD///7/AQAFAAsAEQAPAAAA7v/o/+7/+f8AAAcADAALAAIA+P/1//v/AQAEAAIAAAD7//H/6f/s//f//P/5//b/+/8CAAcADgAVABUACAD4//H/9f/8/////v/+//r/7//o/+//AQAPABIAEAAKAAEA9//1//z/BAAGAAEA/f/+/wEAAAD+/wEABQADAP7/AQAJAAwACAADAAAA/f/1/+7/7P/w//P/8v/y//T/9f/z//X/AAAOABoAIAAiACAAFwAKAP//+P/4//n/9//0//L/7//r/+v/8//9/wIAAgADAAkADgATABcAHgAeABUABQD7//f/8v/r/+f/5v/i/97/4P/v/wUAGgAmACYAGgAJAPz/+P///wwAGAAYAA0A/P/s/+H/3P/f/+X/6P/p/+7/AAAYACkAKwAjABgADQAEAAQACgAMAAUA9v/q/+L/3v/h//D/AQAJAAUA/P/3//n/AgARAB0AIwAfABYADAAFAP7/9f/r/+b/5v/n/+n/8P/9/wgACgAFAAEABAAKABAAFAAWABIABwD8//j/+P/1//H/8v/2//n/+v/9/wQACgAMAAsADgATABUAEgAMAAkABgD+//f/9v/7//7/+v/2//b/+v/7//r//v8GAAoACQAKABEAGAAaABcAEQAHAPz/+v8CAA0AEgANAAIA9v/x//P/+v8CAAkACgAGAAIABAAJAA4ADwAMAAoACQAGAAMAAwADAPv/7//s//T///8GAA8AFQAOAPv/6f/l/+v/9f///wkADQAIAP//+P/6/wAABQAGAAYABQACAP7/AAAGAAsACAAAAPn/+f/+/wAAAAAAAAAA+v/0//j/AwAJAAgACAALAAsABgABAAIABQAEAP//+v/4//b/9P/2//r//f///wIACgASABQAEAAJAAUABAADAAIABQANABAACgACAP7/+v/0//H/+P8FAA0AEQAVABgAFQAMAAMAAgAFAAUAAwACAAAA+f/x//H/+v8DAAkACgALAAoACAAIAAoADQAOAAsABgAFAAkACgAFAP//+//0/+n/4//o//P//P8GAA8AFAARAAkABAAEAAYABQACAAAA/v/8//3/BAANABAACAD9//b/+P/+/wMAAwAAAP//AAACAAcAEAAWABQADAADAPj/7v/t//j/BQAGAPz/8//v/+7/7//x//b/+f/4//X/9f/6////AQAEAAYABQD9//f/9//5//r/+//+/wEABAAFAAcACAAIAAUA/f/2//b/+v/8/wAABwARABUAFQAVABgAFQANAAMA+//0/+7/6//t//P/+/8AAAMAAgD9//f/9f/6////AAABAAYADgASABAADQAKAAcABAD+//f/9P/1//f/+f/9/wAA/f/3//X/9//6//z/AQAHAAcABAADAAgADgAPAAsAAwD6//H/6//o/+3/9f/6//3/AAADAAIA///8//r/+P/1/+//6//y////CAAIAAMA/f/0/+3/7f/z//b/9f/z//T/+f8AAAUACQALAAwACAAAAPv/+v/6//n/+f/3//T/8f/z//n///8CAAIAAAD+//v/+f/+/wsAGAAYABAACQAFAP//+////wUABQD9//X/8v/0//f/+v/+/wAA/f/5//n///8IAA0AEgAVABIACgAEAAIAAgAAAPv/9f/y//X/+/8BAAYADQATABMADAAFAAMABAAJAA8AEgAPAAUA+f/x//D/8P/w//H/9f/4//j/+v8CAAsADgANAA0ADQANAAwADQAQABEADAAAAPf/9P/0//L/8f/x//D/6v/l/+f/8f///wgADgATABUAEgAMAAoACwAFAPv/9f/0//P/7f/p/+r/7P/r/+n/6//y//v/AwAJAAwADAAIAAUABwAMAAoAAwD+//v/9f/r/+X/5//v//b/+/8BAAoAEAAOAAwAEAAVABAABwAGAAoACAABAPz//v/+//r/9v/1//b/9v/1//b//f8FAAgACgAOABUAGQAaABoAFgAJAPf/6P/m/+v/8//3//n//P/+/wAABQAOABYAGAAVABQAEgAMAAcABwAJAAMA9//u/+z/7v/x//b/+v/8//z//f8AAAYADwAUABEACgAEAAAA/P/5//z/AgABAPf/6//k/+P/5f/r//T///8HAAsAEQAXABoAFwATABEADAADAPz/+v/5//f/9P/0//L/8f/y//j/AAAFAAYAAgD//wQACwALAAgACAAHAP//9P/s/+j/5f/i/+L/5v/u//X/+f/8/wIABwAKAAkACQAIAAQAAQABAAIA/v/5//X/8//0//X/8v/w//T//v8JABEAFwAcAB0AHAAeAB0AFQAGAPv/9f/x/+7/7//0//z/BAAHAAgACQALAAwADAAOAA8ADgAMAAsACwAHAAAA+P/0//H/7v/p/+j/7f/y//X/9v/7/wIABwAJAA0ADwALAAEA+//+/wQACAAHAAMA/f/y/+b/4P/l/+7/9//9/wUADAAQABEAFAAVABEACQABAP7//v/8//n/9P/w/+z/6f/q//H/+P/5//X/9P/3//z///8DAAgACgAGAAAA//8AAP3/9f/t/+v/7P/r/+7/9/8BAAUAAgABAAEA///8//3/AwAJAAoACAAEAAAA/P/3//P/8f/x//D/7//y//r/AQAEAAYADQAWABkAGAAVABIACAD7//L/9f/7//////////z/9f/x//b/AQAHAAcACAAMAA8ADwAPABEAEQAIAPv/8P/t//L/+P/8/wAABAADAP3/+v/+/wUABgAEAAQAAgD8//n//v8HAAkAAwD+/////v/3/+7/7P/w//X/+f///wgADAAKAAYAAgD9//b/8P/x//f//v8AAP///v/+//z/+v/6//7////6//T/9f/2//T/8v/3/wEABwAJAAoACwAHAAIAAAAAAP///P/6//z/AAACAAEAAQADAAQAAgD/////AgAFAAcABwAGAAUABAAAAP7///8CAAIAAAAAAP7/+f/0//n/AQAFAAMAAQAAAAAA//8BAAMAAgABAAEAAwAFAAYABgAHAAgABwD///j/+P/9//7/+//3//f/+P/5//n//f8EAAkACQAFAAMAAwABAP3//f/+//z/9//0//b/9//2//T/8//0//X/+P///wcADQAPABEAEAAOAAoACAAHAAQAAQD8//j/9f/1//f/+////wEAAgACAAMABwAKAAsACQAFAAIAAAD9//n/+P/4//b/9v/6/wEABAAAAP3/+//6//j/+v///wQABwAIAAYAAgD///3/+v/5//r/+v/3//n/AAAHAAoADgAUABoAGgATAAoABQACAP//+//8////AAAAAAMABwAHAAUABwALAAoABQADAAUACAAJAAgABQACAAEA///7//n/+//7//f/9v/9/wQABAABAAEAAwAFAAQABQAIAAkAAwD8//r/+//5//b/9//5//b/8f/z//r///8CAAcACwALAAgAAwAAAP//AgACAAEAAQADAAUABAADAAQAAQD5//H/7P/s//D/9v/+/wYABgD///r//f8CAAMAAQABAP7/9v/v//D/+P///wMAAgD///z/+//4//X/9//9/wIABAAHAAsACwAGAAIAAgAEAAIA//8AAAcADQAOAA0ADAAIAAAA+//+/wMABAAEAAYABgABAPn/9v/8/wQACQAIAAYABAADAAEAAQAGAAkABQAAAAAAAgD///v//P8CAAMA+v/y//T/+/////7//P/8//v/+f/5//7/BwAPABIADgAEAPb/6//o/+v/8P/0//f/+v/7//z///8EAAsAEAAQAAsABQACAP7/+v/1//T/9v/5//v//P/6//b/9P/1//n//P/8//7/AgAFAAEA+//3//b/8//x//P/+f/7//b/7v/s//D/9f/6//7/AQAAAP7//v8EAAkACQAEAP7//v8BAAMABQAHAAgABwAEAAEAAAD9//v//v8IABEAFQATAA8ADgAMAAoACQAHAAYABQAEAAEA+//1//P/8v/y//P/9//8/////v/8//v//v8HABEAFwAXABMADQAEAPr/9f/2//j/+f/7/wAAAwAAAPr/+/8CAAcABgAFAAgADQAQABMAFgAUAAoA/f/5//r/+f/1//X/+f///wMABgAKAAwADQAMAAkABgAHAAYAAQD7//n/+//9//3//P/6//X/7//s/+z/8P/4/wQAEQAYABgAEgALAAUAAwACAAQACQALAAcAAQD6//P/7f/s//L/+P/8/wEABwAKAAYAAQD9//z//f8AAAEA/f/7//z/+v/1//T/+P/6//b/9f/7/wEAAgAGAA4AFQAWABQAEQANAAwADgAPAAoAAQD4//T/9f/8/wQABwAEAAQACAAMAA4ADQAMAAsACgAKAAoACgALAAsACgAGAAEA/P/7//3//v/4/+//7P/u//H/9v///wkADQALAAcABAABAAAAAQAEAAUAAgD8//X/8v/2//7/AgADAAQAAAD5//b//f8GAAYA/v/3//X/9//9/wUACgAIAAEA+P/w/+//9f/+/wUABgACAPz/+f/8/wEABQAGAAYABAD9//P/6//p/+z/8P/3////AwABAP7//P/7//z///8DAAoAEAARAAoABQACAP//+P/1//n//P/9//7/AQADAAUABgAJAA0AEQATABEADQAJAAMA/f/4//b/+f/+/wIAAgABAP7/+P/z//P/9//9/wQACgAMAA0AEwAXABQADQAGAP3/9P/u/+7/8P/z//f/9//z//T//P8HAA0ADwAMAAYAAgAAAAIABQAIAAYAAAD7//r/+////wIABQAJAAwADAANABUAHQAeABkAEgAJAP3/9v/5////AAD5/+3/4v/h/+f/7P/w//j/AgAFAAQABAAGAAsAEAAUABAABgD9//v//v/8//L/5v/g/+D/4v/m//H//f8FAAYAAwACAAQACAAOABQAGgAYAA0AAQD9//j/7v/n/+v/9f/8/wAABAALABIAFQASABAAFQAXABUAEgARAA0AAwD3//D/7f/r/+r/7P/x//f/+/8BAAgACwAJAAoADQAOAAsABAD7//L/7//t/+v/6v/t/+3/6P/m/+3/9f/6//7/AgAGAAoAEwAdACIAIQAaABEACAD8//H/7f/w//P/8//z//X/+P/9/wIABAAFAAYAAgD7//n///8GAAgACgAMAAkA+//o/93/3P/g/+D/3v/i/+r/9P/9/wcADgAOAAkAAgD8//r//P///wMABwAHAAEA+////wcACAAEAAIABAAEAAIAAwAJABAAEwATABYAGgAYAA4ABAD9//b/8P/u//L/+P///wQABAADAAMAAgD+//z///8BAAAAAQAEAAMA///9//z/+v/2//X/+f/9/wEABQAPABkAHAAVAA8AEAARAA0ABwACAAEAAgACAP3/9v/z//P/8//0//b/9f/x//H/+P///wIABQALAA4ACAD8//T/8//4//7/AwALABEADQADAPz/+//6//T/6//m/+n/7v/z//n/AQAHAAMA+//5////BgAKAAsADAAOAA4AEQAWABkAFwAPAAQA+v/w/+f/5P/q//b//f/9/wAABwAMAA4ADAAHAAAA+//4//f/+v8CAAgABwACAPv/7v/h/+H/7v/7/wQACwARABQAFQAVAA0AAgD7//r/+v/4//f/9v/2//v/AAD+//n//P8FAAsADgAWAB4AIQAeABwAGQAVAA8ACgAIAAgABAD6//L/9f8BAAkACgAKAAwACgACAPv/+v/9/wIABgAKAAsABAD1/+n/5f/m/+b/5v/o//D/+v8DAAoADgAMAAEA9P/y//v/AgAFAAoADgAIAP7/+v/7//r/+f/3//L/8f/4/wIABwAMABIAFAASAA8ADQAJAAYABwAFAPv/7f/o/+7/+P8CAA0AFgAUAAgA9//u//L/AAAOABQAFQAUAAwAAQD3//H/6P/h/+H/5P/n/+///P8GAAwAEwAYABMAEAAYACIAIgAeABoAEgAJAAUAAwACAAMAAgD5/+z/6P/s//X/AwANABAAEAATABIACwAFAAMAAwAEAAUAAAD3//T/9v/y/+r/6v/u/+7/7//4/wIACAAHAAMA///8//j/9v/5//7//f/0//H/9P/3//T/9v8BAA4AFQAZAB0AIAAeABkAFAANAAUA/f/z/+j/5//v//L/7v/u//T/9f/5/wgAFQASAAsACwAHAPz/9P/1//X/8//y/+//6P/o/+7/8P/x//r/AAD8//j//P8AAAEABwAOAAwAAwD8//j/+f/+/wQAAwD+//7/AQACAAcAEQAZABgAEQAKAAQA///7//z/AQACAP7/+P/2//f//f8FAAYAAAD6//j/9f/1//3/CwASAA0ABAD8//f/9f/3//j/9P/z//b/+//+/wIACAAJAAQA/v/8//r/+P/7//3//f/8//3/+v/y/+//9P/3//T/9v/9//7/+//9/wYAEAAWABgAFQAPAAYA/P/6/wQADAAJAAIAAwAEAP3/9f/1//f/9v/y//H/9f/9/wUACAAJAAkAAwD5//D/6v/m/+n/7//s/+D/3P/i/+n/8P/5/wAAAAAAAAYADAATAB0AIQAYAAsAAgD7//P/7//w//b////+//L/7//8/woAEgAaAB4AHAAXAAwABQAWADAANAAiABQADwAJAPz/6v/d/93/4f/l//f/FgAuADYALgAYAAcABwAHAPv/9v/3//D/3f/G/6//k/9r/1n/pf82AHEADQCI/3T/1f9WAKIAoQCDAGcAMwDr/7//uP+5/7f/qP+I/4L/sf/u/w8AHQAgACQAPgBgAF8AMQD5/+P/AgAzADUABgDc/9H/2P/h/9r/v/+n/6T/tf/c/wgAFgD+/9//1f/6/0YAdgBfADYAKgAbAPv/7//8/wIA+//1//X//f8RACcAPQBTAGQAbwBvAFwANgAUAAkAGAA3AEwAPgAXAO//0v+9/6j/j/+B/5L/tP/I/8f/xf/R/+j/+v/5/+X/0v/S/9z/2P/L/9b/+f8LAP3/6P/b/8r/s/+r/7r/0//r/wYAJwA9ADcAJQAhADQAVAByAHwAcwBkAFEANgAjACgANAA1ADcAQABCAD8ASgBhAGUARQAhABgAFQD3/9b/2f/4/wsABQDy/+P/3//d/9P/z//i/wMAHgArACYAFgANAA0AAQDk/8b/vf/N/+X/8f/v/+r/5P/c/9j/3P/h/+b/7P/u/+3/8/8HABoAHwAeACUALAAmABYABADx/+P/5//5/wQAAgD6//L/7P/u//3/DwAcACAAFwAAAOT/yv++/8n/5/8EABAADQAGAAIAAwAJAA0ABwD+//n/+v8BAAsAEQAQAAsABQD7/+7/5v/l/+3//P8MABkAJwA5AEAAMAAWAAEA8P/j/+X/+P8OABkAHQAbAA4A+v/q/+f/7//6//z/8v/s//X/AwAMABMAHgAlACcAJwAlABkAAgDv/+r/8////wQA/v/4//f/9v/w/+r/7//7/woAHQArAC4AJQAbABEABwABAP3/8P/a/8v/yP/K/8//1v/i//H/AAACAPX/6f/p//P//f8GABAAHgAvADYALwAhABMABQD8//7/AwD///f/7//q/+3/9v/6//7/DAAaABQA///w/+r/5//n//L/BAAPAAsAAAD6//b/8P/u//H/8v/s/+X/3f/V/9f/4P/f/9X/1P/c/9v/zP+7/6//qf+w/77/zv/h//f/BQAFAAAA/f/8////CgATABUAEwASABIAEAANAAsACwAGAP//AgAQAB8AJQAoAC8AOgBDAEEANwA2AD4AQQA6ADEAKAAeABUADAD8/+n/2v/T/9P/4P/w//j/9f/1//3/AQD0/9v/y//O/9T/0f/Q/9v/7v/7//v/7v/l/+7/AQAHAP7/8f/s//r/FgAqACgAIQAhACQAJgAoACEADwAHABIAHAAZAAoA9v/p/+z/9P/t/+H/4v/o/+b/5P/n/+r/7P/v/+z/4//i/+r/7f/m/+H/5v/s/+z/6f/q//H/9P/y//D/8//x/+z/7P/z//z/BgATABoAHQAmADQAMwAjABQACwAFAAgAGAAkACMAIQAlACAAEgAOABUAEgAGAP7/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", "33": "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MAAqACEAGgAWABEADQAOABUAHAAeABwAGQAXABYAGAAeACUAJwAlACQAJAAkACIAIAAcABYADgAEAPz/9//y/+3/8P/6/woAGQAjACQAHgAXABQAEgAPABAAFgAZABkAFQAPAAsADAASABgAGgAYABUAEgAOAAgABAAEAAIA+f/r/+D/1v/N/8b/yf/T/9r/3P/e/+H/4f/d/9j/1f/Y/9//5//q/+X/3f/V/9D/0//b/+T/6P/m/+T/5//v//7/DQAYACAAIwAjACIAHAATAAwABgD///n/9f/0//P/8v/w/+7/6f/l/+T/5P/k/+D/2//b/+P/8f/9/wMA///y/9//0f/M/87/0P/N/8X/vv+9/8n/4P/2/wcAFAAgADEARQBRAE0APgAwACkAIQAZABoAIgAhAAcA4f/I/8H/wf/J/9f/6P/8/xAAHAAaAA0A/v/3//j/9//t/9//1P/P/9P/3//k/93/1P/T/9P/y//I/8//2f/k//H/AQAPABgAHgAkACsANAA9AEIAPwA2ACoAIAAbABsAFwAHAPD/4v/k//H/AAAKAA8AEwASAAcA9//s/+3/9//+//////8FAA0ADgAIAAcABwD9//D/8v8EABYAHQAeAB0AFwALAAEACgAoAEoAXABaAFAASQBCADgALwAoACAAGwAbAB4AIQAlACgAIQANAPb/5f/Z/9H/1v/m//P/8f/l/9j/y/+7/7H/tP/B/8z/zf/E/7v/uf+6/7z/w//R/9n/2f/Z/+L/6v/o/+T/5//s/+//9P///wsAEQAKAP//+f/6/wAACAARABYADgD7/+b/1v/M/8v/0v/k//r/BwAIAP7/7f/j/+H/5f/s//H/8P/n/9//3f/g/+n/8//9/wYABgD///7/BgASABgAFAALAAIABQAUACUAMwBAAE4AVABMAD4AMgAnABsADgAHAAUACAAOABEAFgAdAB8AEwABAPT/8P/3/wIADQATAA8AAQDv/+P/4//m/+P/2v/U/9n/4v/j/+D/5//3/wgAFAAWABEACAD+//b/+f8AAP3/8P/q//D//P8HAA4AEgASAA4ABAD6//H/5//j/+r/9f/+/wIA/f/x/+X/3v/b/9T/yP+5/7P/vP/L/9X/2f/a/9r/2f/d/+r/+/8EAAQA///6//j//P/9//j/8v/u/+z/6v/q/+3/9f8EABsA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DgAoADEAJwARAPj/6f/o/+//9f/7/wEABAAIAA0ADgAIAAAA+f/0//T/9//6/wAAEAAgACIAEgD///X/+v8LABkAFgAFAPL/6v/z/wkAGgAcABMADgATAB0AIgAaAAYA7f/a/87/xf+//8L/0f/s/woAHgAdAA4A///4//n/+//2/+j/2v/V/9v/6v/8/woADgAPABEAFAAWABUADQD9/+n/2//X/9v/5//z//3/CQAZACcALwAtACIAEwAIAAEA/P/1/+v/3v/T/9P/4f/1/wMACQAIAAcACwARABQAEwAOAAcA/f/z/+r/4v/c/93/4v/q/+//9P/7/woAHwAwADIAJwAZAA4ACgAMAA8ACwABAPf/8P/v/+//6v/g/9j/2//p//3/EQAiAC0ANAA2ACwAEgDy/9b/yv/U/+n/9//4//T/8f/0////DQAXABsAHAAbABcAEQAHAPv/8v/u/+3/7P/r/+7/9v///wUABAD+//v/AgANABEACAD1/97/z//P/9n/6P/5/w0AIQAyADsANgAkAAwA9P/b/8T/tf+u/7L/wv/c//v/FwAsADoAPwBAADkAKAAQAP3/8f/p/+X/5f/q//T/AQAIAAUA+v/x//H//P8RACQAKAAcAAgA8//i/9v/4P/t/wIAGgAsADMANAAyACoAHgAOAPn/4P/M/8P/xP/O/93/5//u//f/BAARAB4AKgAvACsAIgAXAAsAAQD6//L/5//c/9P/0f/Z/+3/AgASABgAFgAJAPb/6P/j/+f/8v///wsAFgAdAB4AGAAUABcAHgAgABkACwD9//f/9//0/+r/3//X/9f/3//x/wgAHAAnACYAHAAOAAEA9v/w//P/+/8CAAUABQADAAAA//8AAP///P/7//7/BgAOAA4ABQD4/+3/5//l/+j/7//7/wwAHgAnACIADwD4/+n/4v/f/9v/0v/M/87/3P/y/woAHgArAC8ALgAnABsADQD7/+n/2v/O/8f/xP/H/9P/5P/4/woAGwAoADEANgA1AC0AHQAGAO7/3P/Y/+L/9P8KABoAIQAhABsAEgAKAAQAAAD+//v/+P/z/+v/4P/W/9D/0v/d/+3//v8QACAAKQAmABYA/f/i/87/x//L/9X/3//o//D/+v8GABEAGQAgACYAKQAjABEA9f/R/7D/nP+a/6j/wv/j/wQAHgAuADMALwAnACAAGQAQAAcA/v/1/+//6v/k/93/2v/g/+7/AQAUACIAKgAtACwAJAATAPz/5f/S/8r/y//R/9j/5P/4/w8AJAAxADIAJwAYAAoA/v/z/+r/4v/e/+H/6f/v//P/9/8BAA8AHwArACwAIgARAAEA9P/t/+v/7f/y//r/AQABAP//AwAPAB0AJwAoAB4AEAAFAPz/9v/y//H/8//8/w4AIQAqACQAEwD6/+L/0//M/8v/0f/b/+T/6v/v//T/+f8BAAkADAAJAAMA/f/5//n/+//4/+//6f/q/+//9//9////AQAHABEAGAAaABgAEgAJAAIA+f/t/+H/3P/j//P/BwAYAB4AGwAWABAACAD+//T/6//o/+3/9f/6//r/+P/5/wAADgAZABsAFwAVABUAGAAaABcACwD6/+z/5f/j/+b/6f/t//X/BAAWACQALgAyAC8AJwAeABAAAQD1//D/8P/2//7/AgACAAIABQAIAAgAAgD1/+P/1P/N/87/1//j/+v/7//z//3/CgAWACAAJAAjAB8AFwALAP7/9P/t/+j/5v/p/+//9f/6/wEACAANAA4ACgAGAAQABAACAP3/9v/u/+f/6f/1/wQADwATABIADgAMAAoABgD///j/8v/v/+//8f/1//r/AAAJABMAHAAhACAAGwAUAA0ABwABAP3/+v/4//r/AQALABUAGwAaABMABwD8//X/9P/3//v//f8AAAIABQAFAAUABAABAPv/8v/r/+j/6//v//P/9P/1//X/9//9/wYAEQAYABgAEQAHAP3/+P/2//T/8P/s/+f/5f/o//H///8NABYAGAARAAUA9//t/+r/6//t/+r/4//e/97/5P/x/wEADgAVABYAEQAKAAcABQACAPv/8f/n/+P/6f/0/wAACwASABQAFAATABMAEgAPAAsABgD///j/8P/r/+r/8P/7/wYADQARABEAEQATABYAFwARAAQA8//k/93/3v/k/+7//P8KABcAHgAhACAAHQAaABYADAD9/+7/4//i/+r/9P/6//n/9//4/wIAEwAhACUAHwASAP//7P/e/9X/1f/b/+f/8//7////AgAFAAsADwAOAAUA+f/u/+r/6//w//T/9P/0//b/+v8CAAwAFQAZABoAFQALAP3/8P/q/+v/8//7//7/AAADAAkAEQAYABsAGgAWABEADAAHAAMA///6//X/8f/v//H/9/8AAAkAEAATABMAEQAPAAwABwAAAPj/8f/r/+X/5P/q//j/CQAZACAAHwAYAA8ABwACAP//+//2//L/8P/w//H/8//0//b/+f/+/wIABAAGAAYABwAFAAAA+f/y//D/8v/3//7/AgACAAMABgAKAAwACgACAPn/8f/r/+b/4v/h/+P/6f/0/wIAEAAaACEAJQAmACIAFwAFAPP/4v/Y/9T/1v/c/+T/7//8/wkAFAAeACQAJQAjAB4AFgAMAAMA+v/0/+7/6//r/+3/9P///wsAFgAbABsAGAAWABUADwAEAPb/5//d/9z/4v/t//n/AwANABcAHwAgABsAEgAHAP3/9P/w/+//8P/z//f/+////wEABAAIAA4AFAAUAA8ABwD///n/9v/3//r//v8EAAkADQAPAA4ACwAHAAQAAgABAP7/+//3//b/9v/4//z/AQAHAAsADwARABIAEQAQAA8ACwAGAAAA+v/1//H/8f/y//X//P8FAA0AEgATABEADwAOAA4ADgAOAA0ACwAHAAAA9//u/+f/5//t//f/AAAHAAwADwAQABIAEQAPAAsABgAAAPn/8//v/+3/7//y//X/+f/9/wEABgANABIAFAASAA8ADQAMAAwACgAEAP7/+v/5//r/+//7//n/+/8AAAYACgAKAAkABgAFAAUABQACAP7//P/7//3///////7//v8AAAMABAADAP3/9//0//T/9v/5//v//v8DAAoADwANAAYA/v/5//n//f8AAAAA/v/9//7//v/+//3//P/+/wUADQARAA8ACAD+//X/7f/o/+X/5v/r//T//f8CAAQABAADAAUACAAJAAgABQAAAPv/9P/t/+b/5f/q//P///8JABEAFAAVABUAEwAPAAkAAgD+//v/+P/z/+z/5//p//H//P8IABMAGwAfAB0AFgAJAPz/8v/r/+r/7P/u//H/9v/9/wYADQASABQAFgAYABYADgAAAPH/5f/f/9//5P/t//f/AQALABQAGwAdABwAGAASAAoA///z/+n/5f/n/+3/9f/9/wQACgAQABQAFgAUABAACQABAPn/8P/p/+X/5//t//b//f8EAAoAEQAWABgAFAALAP//9f/u/+r/6P/o/+r/7//2////CQARABkAHwAgABsADwABAPT/7//x//T/9f/z//L/8//5/wEABwALAA4AEAARAA8ACgACAPn/8v/u/+3/6//q/+r/7v/2/wEACQAOAA8ADwAPABAADwAMAAUA/v/5//b/9v/4//v//v8DAAgACwAMAAwACgAIAAcABAD+//j/9P/1//n///8GAAkACAAGAAUABgALABEAFAASAAwABgAAAP3/+//4//X/8//0//j//P8BAAQABwAKAAwACwAIAAUABAAFAAgACAACAPv/9v/2//r///8DAAMAAQD+//7///////7/+f/1//P/9P/1//f/+/8AAAYACwANAAkAAgD9//v/+//7//n/9f/z//f///8GAAkACAADAAAA/////////////wAAAAABAAEAAQADAAUABgAGAAMA///5//T/8f/w//D/8f/y//T/+f8BAAwAFQAbABsAFQAMAAMA/f/4//T/8f/v/+7/8f/2//z/AQAGAAwAEgAXABgAFAALAAIA+P/w/+r/5P/i/+b/8v8CABAAGAAWAA8ACQAHAAoADAAJAAEA9f/r/+X/4//l/+z/+f8JABcAHgAdABcAEQAMAAgAAQD4/+7/6P/o/+7/9//8//7///8DAAoAEwAYABgAFAAMAAIA9//v/+n/6P/s//T//P8BAAUABwALAA4AEQAPAAoABAD9//j/9f/0//X/+P/8/wEABgAKAA4AEQARABAADAAGAAAA/P/6//n/+P/4//j/+v/9/wEABQAJAA4AEgAVABQADwAIAAUABQAHAAcAAwD9//r/+v/9/wEABAAFAAcACQALAAwACwAJAAcABAAAAPv/9v/2//v/AgAIAAcAAAD4//P/9P/5////AgACAAEAAAABAAMABAADAAMAAwAEAAUAAwAAAP7//v/+//7//f/7//z//v8CAAYACAAJAAcABgAFAAMAAAD8//n/9//3//n//P8AAAcADAAOAA0ACgAHAAYABgAIAAgABgACAP3/+f/6//7/BQAMABEAEgAPAAsACAAFAAMAAAD8//n/+P/7////BAAHAAkACgALAAsACwAKAAkACAAGAAMA/v/2//D/7f/v//b/AAAIAAwADAAKAAgABgADAAEA//8AAAMABgAGAAMAAAD+//7//////wAAAgAGAAsADgANAAgAAAD5//j/+v/7//n/9v/z//L/8v/0//X/9v/4//v//v8BAAIAAQD+//v/+v/6//z///8CAAQABgAGAAMA///8//v//f8CAAgADgATABUAFAAPAAcA/v/2//H/8P/z//j//P/9//3//P/8//3/AAAEAAkADAANAAwACQAEAP//+v/3//f/+f/6//r/+f/5//r//P///wIABAAGAAkACgAJAAQA/f/1//D/7//y//b/+//+///////9//r/9v/z//T/+f/+/wAA/v/6//b/8//z//P/9P/3//v/AQAFAAgACAAFAAEA/f/6//j/9v/0//X/+P/7//7///////7/AAAGAAwADwAOAAoABQACAAEAAAD9//n/9//3//j/+v/7//z//f8BAAYADAAPAA4ADAAIAAQA///7//j/9//6/wAABgALAA0ADAAJAAkACgALAAoABQD///j/8//x//H/8//2//v/AQAGAAoADQAOAA4ADwAPAAwABwAAAPr/9f/y//D/7f/r/+v/7//4/wEACgAPABEAEAANAAgAAQD7//X/8P/t/+v/6v/q/+3/8v/6/wEABwAJAAoACgAJAAcAAwD+//f/8P/t/+3/8f/4/wAABwAMAA8AEQAQAA4ACwAIAAQAAQD+//v/+f/3//b/9v/3//v/AAAGAAwAEQAWABgAFAALAP//9f/w/+//8v/2//r///8GAA0AEgAUABQAEQAOAAoABQD///j/8//x//L/9P/4//v///8EAAkADQAMAAkABQABAP7//f/6//X/7v/q/+n/7P/0//3/BgAOABQAFgAVABIACwAEAP7/+v/2//T/8v/z//X/+v/+/wEAAwAFAAcACAAIAAYAAAD4//H/6v/m/+X/6P/t//P/+v8BAAUACAAJAAgABgAEAAEA/f/5//b/9P/z//P/9v/9/wYADwAWABsAHQAbABUADAABAPn/8//y//X/+/8AAAUACQALAA0ADgAOAA0ADAAJAAUA///5//P/7v/s/+z/7//z//j//v8EAAkACwAJAAYABAADAAQAAwD///j/8P/r/+v/8P/3/wAACAAOABIAEgAPAAoABAD///v/9v/y/+7/7f/u//H/8//1//j/+//+/wMABQAFAAQAAQD9//j/8//v/+3/7//1//r//v8BAAEAAAABAAMABQAGAAUAAgD+//n/9f/y//D/8v/2//v/AQAIAA4AEwAVABMADQAFAP7/+//6//v/+//5//j/+v/+/wIABgAKAA0ADwAQAA0ABgD+//j/9f/2//r//f//////AAACAAMAAwACAAAA//8BAAIAAgABAP//+//2//P/8v/1//r/AQAFAAYABQAAAPv/9//3//n/+//9//3//f/8//z//P/6//j/9v/1//b/+v///wQABwAIAAcABAACAP///f/9//7///8AAAEAAgACAAIAAgAEAAUABgAFAAQAAgABAAEAAAAAAP7//P/7//z//v8AAAEAAQABAAEAAQABAAIAAwAEAAUABgAGAAQAAQD+//z/+//6//n/+P/5//v///8CAAUABQAFAAMAAQD///z/+v/4//b/9f/1//T/9f/3//z/AgAIAAwADwAOAA0ACgAGAAIA/v/6//j/+P/6//3///8CAAQABwAIAAgABgADAAAA/P/6//j/+P/6//3//v/+//3//P/8//7/AQADAAQABAACAP///f/7//n/+v/8/wEABwANABIAFQATAA8ACQAEAAAA/v/+////AQAEAAYABwAIAAgABwAHAAcABwAGAAQAAgD///3/+//5//n/+//9/wAAAQADAAQABQAGAAYABAABAP7/+//5//j/9v/1//b/+P/8/wEABQAHAAcABQADAAIAAQABAAIAAwADAAMAAAD7//b/8v/x//X/+v/+////AAAAAAEAAQD///z/+P/2//j/+v/9//7//v/8//r/+v/8////AwAGAAcABwAGAAQAAgACAAQABwAKAAsACQAGAAMAAQACAAIAAwACAP///f/+/wEABAAFAAUABAAEAAUABQAEAAIAAQD////////+//v/+f/5//r/+//8//z/+//9/wAABgAJAAkAAwD7//P/7//v//L/9f/4//z/AQAGAAoADAAKAAYAAgD8//n/9//3//j/+P/3//f/+P/5//v//v8AAAAA/v/7//j/9f/1//X/9f/z//L/8v/1//j//P/+/wAAAgAEAAUABAACAAIAAwAEAAUABQAEAAIAAAD//wEABgALAA8AEAAPAA0ACwAJAAcABAABAP3/+P/1//P/9P/2//n/+//9////BAAKAA8AEgAQAAoAAwD9//r/+P/6//z//f/+////AQAEAAYACQAMABAAEQAQAAoABAD+//r/9//4//r///8DAAgACgALAAsACQAGAAIA///9//z/+//6//f/9P/x//H/9f/9/wYADgARABAADAAJAAcABgAGAAQA///5//T/8v/z//f//f8BAAQABAACAAAA//////7//P/6//j/9//3//f/+P/6//7/AwAJAA8AEgASABEAEAAOAAsABQD///v/+v/9/wAAAwAGAAkACwAMAAwADAALAAsACgAKAAgABQACAP///f/6//X/8v/x//P/+P///wQABwAHAAYABAAEAAMAAQD9//r/+f/6//3///////7//f///wAA/v/8//v//P///wIAAgD///r/+P/5//z///////////8AAAIAAwACAP//+P/z/+//8P/0//n//P/+//7//v///wIABwAKAAsACQAFAAAA/P/6//r/+//+/wAAAwAGAAoADQAPAA8ADAAIAAIA/f/7//v//f/+//7/+//5//j/+v/+/wQACQAOABEAEQANAAYA/v/2//L/8f/y//P/9f/5/wAABgAJAAkACAAGAAUABQADAAEA///9//7/AAAEAAcACwAPABQAGAAYABMADAAEAP///P/5//P/7f/p/+n/7P/y//n///8DAAcACwAOAA4ACwAGAAEA/P/1/+3/5//k/+b/7f/1//z/AQAEAAcACwAQABMAEQAMAAQA/P/0//D/8f/1//z/AwAKAA8AEgAUABUAFQATAA8ACAD///f/8P/t/+3/8P/1//v/AgAGAAoADAAMAAkAAwD8//X/7//s/+v/6f/p/+v/8P/1//v/AgAJABEAGAAcABsAFQALAAAA+P/z//H/8f/z//b/+////wIAAwACAAAAAAADAAUABwAEAPz/8v/o/+L/3//g/+T/7P/2/wAABwAIAAYAAwAAAAAAAQACAAIAAQACAAMABAAEAAQABAAFAAcACwAPABMAFQAUAA8ABwD+//f/9P/0//j//P8AAAIAAgABAAAAAAAAAAEAAQAAAP///f/6//n/+f/8/wAABwAOABMAFAAUABIADgAKAAYAAwAAAPz/+P/1//T/8//z//P/9f/4//3/AgAGAAcABAD///z/+////wQABwAHAAQAAAD7//T/7//s/+3/8v/4//3//////wEAAwAGAAkADAAOABEAFAAUABAACQD///T/7v/t//H/9v/8/wMACAAKAAkABQAAAP3//P/+/wEAAAD8//T/7v/u//P/+/8EAAwAEQARAA0ABwABAPz/+f/3//f/+f/6//z///8DAAkADwAWABsAHQAcABkAFAAPAAoABAD+//v//P8AAAQABwAIAAUAAgAAAAAAAgAEAAMA/v/2/+7/6f/n/+j/7v/2////BQAGAAMA///+////AwAGAAYAAwAAAP3/+v/3//X/9//7/wIACAAOABAAEQAOAAwACAACAPv/9P/z//b//v8GAAoABwABAP3///8FAAsADgAMAAYA/f/z/+v/5v/l/+n/8v/8/wYADgATABcAGwAeAB0AGgAUAA4ACAAEAAEA+//1//H/8v/4/wAACAANAA8ADgALAAgABQADAP//+//3//P/7//t/+3/8P/1//z/AQACAAEA///8//v/+v/4//b/9f/1//f//P8EAA0AFQAaABwAGwAWAA4ABAD5//H/7f/s/+3/7//z//n/AgAJAAwADAAIAAEA/P/3//P/8P/t/+z/7P/v//P/9//6//z//v8BAAUABwAGAAMA///+/////////wAAAgAGAAwAEQARAA8ACQAEAAEA///+//z/+v/6//z///////7/+//6//z/AgAGAAYAAwD///v/+P/2//X/9v/5//3/AQADAAMAAQD+//z/+//8//z/+//4//b/9f/1//b/+P/6//3/AQAHAA4AEgARAA0ACAAFAAQABAAEAAMAAAD9//n/9//1//T/9v/6////BAAFAAIA/P/1/+//7P/p/+X/4//k/+j/7//2//z/AgAIABAAFgAXABQADAADAPr/9f/1//X/9f/2//v/AwAMABQAFwAWABUAGAAeACEAHwAZAA4AAQDz/+j/5P/p//n/DAAcACEAHgAWAA0AAwD7//H/4v/N/7H/l/+U/7f/4P/r/97/3v8BADQAXQBsAF0ANQAGAN//wf+q/5r/nf+1/9b/9/8TAC0AQQBFADYAIQAXABYAEAABAPD/5P/Z/8z/vv+4/8H/1f/o//D/8////xoANABBAD8AMAAcAAwAAQD6//f/+f8CABMAKgBCAFYAYABbAEgANAAqACsALAAjAA4A8f/R/7P/nv+Z/6H/rv+8/8z/3f/o/+r/5v/g/9v/2P/e/+j/7//u/+T/1f/H/8L/yv/f//r/FAAlAC4AOABHAFkAZQBoAF8ATwA/ADYAMgAzADcAPQBGAE4ATQBDADIAHAAEAPT/7//y//L/7//o/+H/3P/g/+7/AQARABkAGAARAAIA7f/c/9b/2P/e/+P/4//h/+D/4P/j/+f/6//z//7/CwAWAB8AJAAhABcACAD7//T/9f/3//b/9f/1//r/AwANABAACQD4/+X/2v/d/+n/9v8AAAUACAAKAAkABQABAAAAAwAHAAkACQADAPv/8//v//P//f8LABwAKQAsACMAEwABAPf/9////wkADwANAAQA+//1//P/8v/y//X//P8FABAAGgAhACQAHwAUAAYA/P/4//j/+f/4//b/9P/y//X//f8KABgAIAAhABwAFAAJAPz/7P/d/9L/zv/Q/9n/5v/w//T/9P/1//j///8KABcAIwAoACYAHQARAAgAAgD8//b/8f/w//P/+f8BAAgACQADAPr/8v/w//X//P8AAAAA/f/5//X/8v/u/+n/4//e/9z/2v/Z/9j/1v/Q/8b/vP+2/7n/xP/V/+j/9v/+/wIABAAIAAwAEAASABIAEQAPAA0ACQAHAAkADwAYACIALAA1ADsAPQA+AD4AOwA1ACwAIgAVAAUA9P/l/93/3f/j/+r/8f/3//b/7//k/9r/1P/T/9f/4f/q/+7/8P/0//n/+//5//r/AgAOABgAHwAkACYAJgAhABoAFgAUABEACAD+//b/8P/r/+f/5f/k/+X/5v/p/+r/6v/p/+j/6P/n/+f/6P/p/+r/7f/v//H/8f/x//D/8f/0//z/BQAQABsAJAApACcAHwAWABIAEwAYABwAHwAeABoAFwASAAwABQACAAIABAAFAAMA/v/y/+D/z//E/8L/xP/G/8r/1//s/wIAEAAWABkAHAAhACYAJQAfABgAEwAPAAoABgAAAPf/6v/h/+T/8f8DAA8AEwARABAADwAMAAYA///7//7/BgANABAADwALAAUAAQD+//n/9P/z//P/8P/o/+D/3v/j/+v/9f8AAA4AHAAoADAANgA6ADQAJQARAAEA+v/4//j/8//t/+3/9P/+/wYADAAUAB0AJwArACMAEwACAPX/7f/q/+n/7P/t/+j/4f/f/+f/7v/u/+z/7//6/wYADAAJAP3/8P/q//D/AAAVACsAPwBKAEkAPAApABYABgD6//D/6P/n/+3/+f8GAA8ADwALAAYABQAFAAYACgASABoAHQAZABUAEAAKAAEA9v/w//L/+f/8//f/8P/w//P/8f/s/+r/6//u//X/AgAUACgANQAzACUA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JgA1ADMALAApACQAEQDv/8//w//R/+r//f8OACkARgBEABsA6v/b/+r/9f/o/9P/zP/N/7//of+U/7P/9P84AGIAaABSADcALQA1AEQASwA8ABIA3f+y/5b/iP+R/7b/5/8VADcASQBIADsALwAvADgANgAaAO3/x/+3/7T/u//S//L/BwAGAPz/9/8AABYANQBVAGoAZgA/AAMAyv+j/5H/kf+f/7L/zv/6/yoARwBOAFEAVwBTADsAEwDs/9H/yP/O/9z/6//w/+j/3//i//H/AAAIAA0AEwAbAB8AGQANAAEA9//q/+L/6P/1//r/7//e/9f/5P///xUAIQAsADoAPAApAAwA9v/n/9D/uv+5/9j/AgAeACkALQApABcA+f/g/9j/3f/r/wEAHwA7AEQANQAaAP//5f/O/8j/3v8FACIALQAxADEAJAANAP//CQAeACcAGgAKAAYADAAHAO//0f+7/7H/r/+4/9D/9v8gAEIAVgBZAEwANgAcAAEA6v/l//j/EgAXAP//2P+2/6b/rv/M//b/HQAuACgAHQAdACIAHQAMAPj/5//a/8//yf/P/+T/BwAvAE0AUwA9ABcA9v/m/+r/+f8FAAcA///x/+D/0v/O/9r/8P8GABUAHQAaAA0A/P/4/wgAHwAnABcA+//l/9z/5/8FACoAPwA1ABMA6//K/7n/vv/Y/wIALQBFAD8AIgAAAOv/5//w/wIAFQAeABoADgAEAAQACQAOABAADAD8/9//wf+2/8X/6v8ZAEIATgA1AAoA6P/l//v/FwApACoAFgD0/9P/xP/I/9X/5P/x//j/+f/5//v//v8IABoAKgAqABUA9v/b/9D/1//t/woAIgApABcA9v/Z/9P/5P8CAB0AJwAhAA8A/P/t/+j/7f/4/wMADAASABUAEwANAAAA8//s/+//8f/t/+P/3P/e/+v//v8TACgANQA2AC0AHwARAAQA+//5//v//f/1/97/wf+2/8j/6v8HABkAJQAuADAAJwAdABkAHwAlACAADwD2/9z/yv/E/8//5/8BABEAEAAFAPz/+v///wwAHQAmAB8ACADp/83/wP/M/+3/DQAWAAcA8v/n/+f/7f/6/wwAFwAVAAkA/v/1/+v/5P/o//T/AgALAA0ADAALAAsADAAOABAADAAEAP//AwAMABEADgAGAP///v/+//r/7f/b/8z/yf/T/+n/BQAgAC8AMAAmABsAFQARAAwABgD///P/3//N/8z/5f8MADEARgBEACwABwDl/9T/2f/y/w4AIAAeAA0A+//y//b/AwAUACAAHQAHAOn/1P/V/+r/AgAKAAEA8v/n/+P/5v/0/w0AJwAyACcADgD4//D/8//2//T/7f/o/+T/5v/u//7/DwAZABkAEgAMAAwADQAIAP3/9//6/wAAAQD//wUAFQAkACUAFQAAAO3/3v/V/9b/4P/s//L/8f/v//b/DwAtAD4AOAAiAAgA8v/m/+n/+v8OABcADgD3/+P/2//h//L/BQAXACMAKgApACUAIgAdAA4A9P/Z/8b/v//D/9P/7P8JAB8AKgAnABsADwAMABMAHgAkAB0ABwDp/83/vP+4/8H/z//g/+///v8QACkAQgBQAE8AQgArAA4A8//m/+j/8P/x/+b/0P++/73/0P/v/wsAHwAnACUAHQAWABMAEwAPAAIA8f/i/9r/", "45": "UklGRtxFAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAATElTVBoAAABJTkZPSVNGVA4AAABMYXZmNjAuMTYuMTAxAGRhdGGWRQAA/ACSAJ8AxwDMAPsA5QCyAIoA1gDsAPwAfwE1AdQAzgAGAR8B3wA+AX0ByAGcAc4ARgCeAFIBAgHwAOkAGgFCASABxACfACkBkwFQARgBWQEdAVIBAAFtADkAwAAZAWEBJgHzAEABEQFpAcMAmACMAOIAFAH5ANsAlwBUAY8B5QCSAAMBqgGhAQgB0wC8ACcBoQHfAVUBmQC0ABMBawGeAZAAdgAYARwBYwF2AXIB/QAhAQ0BDAFWARgBDgHgAHoAzwAHAcEAoQC9AAwBaAFvARsB8gDqACQBjwG0AYUBCAGMAJ4AHQHtAPAAMwHbALcAvgDiAN4AxQBnAJMA9QBZAeoAiwCAAP8AVAHpACMB0QDzAPIAFgEKAQgBRwGGAYMBMwF8ANj/6v85ALYA3QA2AVIBWQF+ATkB+gAGAUMBPAHvAN4AawAVAMv/QQDeAPQApADjAF0BHwF7AQEBNQD+/6AAcwFGAQEBTgABAKsAAwHZAS0CBAJfAWkAcgBYAB0BpQFnAdEASACZALUAnQDjAAABoAALAeMA1gDgABABDQGzAK0BlwGIASgBnwCBAGwAVgArAOcAYAEDAfEAxwExAQgB/ABUAdkBhQHiAdIAzAC+AO8AVAGGAUgCYAEiAdEATgE7AacAgQCzAMgBGwHGAPgAqgHaAEwAcwAOAJcAFwHCAe0ASQApAEsAdQAuAfAB4AGDAXYBGQLCAf4AjAByAI0A/ADcAKcAcwDQABsBYgFPAXkAuwCtAToCmgGiAV0BAgE3AfQAsQCwAGcBdQFtABYAHwFlAecAjQGTAToBMwELAekAKQFnAWUA5AAtARMB0QGtAe0B7QGtAX4BeAGGAoYCxgCxAEwBk/8v/3MAjQA3AFUAXwGLANEAPAGcADoBBQKhArIBTQFpALcA2wGbAjkBawDYAEoAMADqAHoB6P+dAOABSwGJABcBugEVAl0CngJ9AZEBiANoAi8CwgFaADT+5/4aAeYCXgO7ATb/xf55/z//xwHmAv0BIQBHAP0ALAJGBKsDUwIXAO//cgCAAXQD/AMbAiIAZ/91/wgB1gFK/+z/NgLvAcYAuv8LAVUCUQNnAkwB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7//m//H/AwALAAAA8//6/wAA9f/q/+z/AgAmACkABADs//P/AQD8/+v/6//6/wgABwD3//T/+////wcADgAOAA4AEgAYABgABADf/83/7P8aAC4AKwAMAN//z//l/xMAOwAxAAgA6v/h//n/FwAWAAsAAwAGABcACADc/9n/AAAmACUA9f/T/+r/HQAuAAYA4f/p//T/+f8BAP//AgANAAUA9v/r/+L/7f/6//j///8LAAMA5f/T//H/FAAPAP7/+P8IACgALAANAOf/zv/j/xYAKwAUAOf/yv/c//f/CgAjACoAGwALAPv/7f/x/wwAKwAzABgA9//r/+z/9f8GABYAEgDs/9T/8/8eACgAEQD1//j/GQApABIA8f/n/wAAIQAiAAEA3v/X//P/EwAaAAwA+f/v//L/8//r/+P/4f/u/w8AJQATAOv/0v/j/xQAOAAzAA0A7v/h/9v/3//p/+//8f///w8ADQD2/9r/5/8sAFoAOAD6/+P/8v8IAAgA6P/T/+7/HQArAAoA2//J/+D/FgA8ADUADADZ/8j/9P8uADIACwDs/+z/CQAqACoADQDz//P/CAAIAPn/8//6/wcABADu/+T/4//m/wYAMQA4ACEABwD4//f/9f/1//f/8//p/9T/xv/W//D/BwAlADUAHwD0/9X/3f8GACQAIAAEAOj/5P/s//z/FgAaAA4ACQACAAEADQAZABgAAgDq/+D/5P/0/wIA+v/y/wIAFAAeABoACAAIABsAFgD3/+n//v8SAAEA3P/M/+T/EwA5ADwAJwAXAAwABgAGAAEAAQADAPH/1f/N/9n/7v8LACgAOwAwAAEA1v/U//z/JwAmAAIA4v/T/9f/3//Z/9n/7v8SAC0AJAD5/9n/6P8VADIAIAD5/93/1P/n/wEADgAXABsAGgAVAAYA9f/u//P/BQAVAAwA6f/N/9b/+/8XABoAFwATABYAIQAdAAUA8P/x/w4AIwADAM//xf/q/xQAIgAXAAwACAAIAAwADAAOABoAHQAQAPj/4v/f/+v/+P8GABIAFgARAP3/6v/w/wEACAD+/+7/6//s/+X/4//o//j/DwAeACEAEQDv/9//9P8WACIADQDt/+T/5v/f/9j/4P8IADEAMAAdAA8AAgD8//3/BgAUABYAAADj/9r/5v/6/woAEgAWABIABwD5//P/AwAZABsACgD1/+///P8JAAUA+v/3/wAAGgAnABIA9P/l//H/CwAaABYABQD3//D/6//l//D/DgAiABsA///s//f/BgACAPD/6P/z//r/+P/5//X/8f/1//3/BAAEAPv/8v/x//T/+v8CAAUAAgD3/+3/7//0//b/+f8BABIAIAAfABcADAD8/+//8f/8/wYABgD///r/8//w//z/CwAQAA4ACAAFAAgABAACABEAGwANAPr/7//x/wAADgATAAkA+//5//3/AQACAPv//f8NABIABwD+//j/+f8BAAMA//8AAAYACgAJAAkAAwDy/+T/5f/x//z/+v/r/93/5/8EABgAGgAMAPv//v8MAAwA///w/+n/7//9/wYAAgD0//H//f8HAAwACwAIABMAGAANAP//6v/Y/+T/BgAhACIADAD1/+v/8P///wwAFQAeABoACgD8/+v/5v/7/xYAGwAJAPL/6P/v/wQAGgAfAA8A/v/1//v/BwABAPH/7v/3/wMADAAKAPz/7v/t//j/BQAHAPr/6//n//H/9f/0//3/BgAJAAcA+f/2/w0AIwAjABUA/f/r/+n/8f8CABMAFgANAPb/4f/j//X/CgAZABUACwAIAP//9P/z//r/CQAVABAABgAAAAAAAwAFAAcACgAMAAoAAQDw/+P/7v8JACMALQAaAAUABQAKAAcABgAIAAcA///2//j/AQD9/+7/6//4/wYAAgD2//b/+/////7/9f/w//n/AgABAP///v8FAA8ACgABAPr/+P/5//v/AgAFAP7/+f/8//3///8JABQAFwANAP//AAALAA4ABgD5//n/BQAFAPj/7P/u/wMAGAAUAAQA+v/9/wsADAD5//D/AAAcACcAEwD8//j/AAAMAA8ADQATABIABQD7//b/+P//////+P/4//7/AgAIAAwAEgAVABMADwADAPb/8f/1//f/8//t/+7/9//7//r/+f///wwAGQAcABAAAAD7/wMAAQD5//b/+f/5//f//f8HAAsACQAGAAsAEwAOAPv/7v/2/wUAEgAMAP3/9v/+/wsAEgAPABAADwAFAP3/+//+//v/9P/u//P/AAALAAoADAAVABYACQAAAAMAEAAUAAoAAQD7//L/6f/s/wAACgACAP7/AQARABsAFQAMAA8AEQAIAPf/4P/Z/+b/9/8FAAUA/v/9/wAACAATABEACgABAPn/+P8AAAsADAAAAPX/+P8AAAgAEAAQAAwABAD6//r//////wAABAANAA4ABgAAAAIACwATABcAFAAQAAcA/f/6//3//f/9//r/+f/z/+z/7P/9/xcAKwArABkAAgD//wQABgD///L/8//+/wEAAAD9//v//f8DAAwADQAFAPz/+P/8/wAABAAAAPr/9f/v//L/9P/0//3/CAAMAAwACgAAAPX/8f/2////AAD8//X/9v8CAAkAAgADABAAHwAfAAsA9P/r//f/AwACAP7//P/6//v/AgANABYAGQASAAkAAQAAAAAAAgAGAAkACQAFAPf/8P/6/wQACwAPAA4ACQAGAAYABAABAAEAAgAEAAEA9//u//f/BgALAA0ACAD///f/9f/4//7/AQAAAPr/+//7//T/8f/3////BAAIAAoABQD5//L//f8NAA4A/P/t//D//P8AAAAAAAAFAA0ADwAJAAIAAAACAAMAAgAAAPz//f////n/9f/2//r/AgALAA4ADwAKAAMAAAABAAUABgAEAAAA/f/6/wEACQAGAAAA//8BAAkACwAIAAEA+//6//r/+v/6//z/AAAGAAYAAgD///v/+v/6//r//f/+//z//P/2/+//7//4/wEABgACAP////8DAAcADAAMAAkABAD+//f/8v/w//D/9/8EAAsABQD9//v/BwAXABQAAgD1//b/AAACAP//+//7//v/+f/3/wAAEQAXABAABgAAAPv/+f/7/wAABAAIAAUA///7/wAABgANAAoAAwAAAAIABQAGAAAA9//0//r/AAD7//H/7//6/woAEAAJAP//+////wAA/P/0/+v/6P/s//L//f8IAAwABwAAAAAABAAJAAQAAAD+/////f/3//X/+P/8/wAAAAABAAQABwAJAAUAAgACAAAA/P/3//f//P8FAAkABAAAAAEABAAFAAMAAAAAAAAAAAD9//v//P8AAAEAAgADAAgAEQARAAgAAAAAAAYACAACAPv/+f/+//7/+v/6/wAABgAIAAIA+//6////AAD8//j/+f//////+P/w//D/+v8DAAgADQAOAAUA+P/v//H//P8JAAgA/f/1//n/BgAQABIACwAAAP//AAAAAAAAAAACAAcACQAAAPX/8f/3/wQADgAOAAcAAAD9//v//v8DAAIA/P/0//X//f8FAAcAAwACAAgACwAGAAAA/f/+/wAA+v/2//3/CAALAAMA+f/4//3/AgAGAAUAAAD3/+z/6P/v//r///8AAP7/+//7//3//v/+/wAAAgAAAP7/+//1//P/+v///wAA/P/4//z/BAAKAAoABwAEAAEA/f/9/wAAAQADAAAA+//7/wAABAAJAAkABgADAP//+v/8/wAAAQAAAPr/+v///wIAAwAAAP3/BAAOABIADQACAPf/9f/9/wIABAD///j/+v8AAAUABwAGAAgABwACAAAA/P/6//j/+P/3//j/9//z//X//v8FAAgAAQD9//7/AgAGAAIA/P/7//7/AAD5//D/7v/4/wUACwAHAAAA/f8AAAQABQABAP3//v8AAAAA/v/7//v//v8CAAoAEAAPAAQA+//5//3////+//v/+f/9/wAAAAAAAAQACQANAAsABAD//wAABgAHAAIA+//2//X/9v/4//r//f///wEABAAGAAUAAAD//wAAAAD9//b/8f/0//z/BQAHAAEA+f/3//z/AgADAP//+f/7//7//P/3//T/+v8DAAcAAgD+//7/AwAHAAUAAAD+//7//P/5//f/9//6//3//v/+////AQAGAAkACQAJAAgAAwD7//X/9////wIA///6//v/AAACAAEAAAAAAAMABQACAP7/+v/4//n//P/9//z/+P/z//P/+v8CAAcABQAAAP3/+//4//n/+v/7//v/+v/8//r/9v/3//3/BQAHAAMAAAAAAAIAAAD9//z///8AAP///f/8//7/AQAGAAkABwACAP7/+//9/wIABAACAP7/+//8//7///8AAAQACwANAAoAAwD+//z///8BAAIAAAD4//P/+f8BAAcACAAHAAcACAADAAAAAAADAAMA///4//f/+f/5//v//f8AAAEAAAABAAQABAAAAPr/9v/3//n/+//6//j/+f/9/wAAAwAFAAUABAABAAAA///9//v/+//7//z//f/9////AAABAAUABwAHAAUAAQD+//7/AAAAAP//+//4//j/+////wMABgAGAAUA", "next": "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FQAoABAABQAIAO//5P/m/9b/1f/s//r/8v/0//3/JwBYADoACAD+/wAACwAiABQA7//m/+f/9P///9n/uf/c/wUAGwAvADIAMAA7ADEA6f+3/7P/yv8YACIA5v/d/+r//P8iACoAFQAYABgAEAAJAPL/4P/s//v/6//j//n/CwAQAAUA6P/r/yAALgAGANn/tv+5/+f//P/+/xoANABHAEUAHwDw/+D/0/+p/6X/tv+//+r/HQA0ADkAQAA6ADkAKwDu/93/9//o/97/8P/3/xEAHgD5/9j/4f///ycATQAwAPP/4P/V/83/5/8GABcAQwBEAB8ALgAtAAoA/v/j/67/tv/S/9j/+v/4/+H/BQAjACAANgA8ABcACwAKAPX/9f/5/9j/yf/N/9D//v8qACIAEQARAOX/xv/j//D/BQAZABQAIQApAAoA+/8kADcAHwD//+L/7P8NAP3/zf/H/9f/4f8EAC4ANgArABEA9f/3/+7/5P8AABoACAD9/wUA9f/9/wsA+f/w//7/EwAfABAA5f/a/+j/5f/s//r/CwArAD8AJgDu/87/2v/p/+n/0/+0/8n/+P8VAC8ANwArACUAIAAKAPr/4//K/8v/xv/A/83/6/8GABcAJAAxADUAOAAyABUA+f/T/73/3/8AAB0AMAAlABkADgAAAAIA///8/wIA9P/v/+X/yf/I/9H/5f8HABQAHwA4AC8ABgDd/77/t//K/+r/7//q//L/AQAYAB0AHgAnADEAJAD4/8j/kv9+/57/wv/k/xEAMgA5ADMAIQASABkAGAABAPv/8f/n/+//3//O/9b/9f8ZACgAMAAsACcAKQAOAOL/zP++/8T/4//h/93/BwAtADwAQAAkAPz//P/8/+n/4//a/9b/+P8DAOr/9f8PACQAPgA6ABAA8v/v/+X/7P/3//D/AwAWAPj/6v8TADEAOAAsAAYA8v/9//j/6//1//P///80AEgAIwD//93/u//M/9f/yv/p//r/5v/v//v/+v8SABsA///1//j/8v8BAAoA4f/S//H//v8EAAYA9/8AACUAJgAUABEAAgD3//3/5//E/9n/AAAWADYAJgD+/wwAEgD0/+3/5v/b//r/EQD6/+7/8//7/ycAOAALAAEAGAAbACEAIAD0/9L/4f/n/+3/9v/o//f/KQA1ACwAOAAoABQAFwD7/97/8P/3//z/FAAEAPP/BwARAAwA/f/e/8H/wP/T/+X/9v/7/+b/8P8aACMAJgAqABcAFQAOAO3/5//x/+P/4v/4//3/+f8CABIAFgAMAPr/+/8MAAYA8//u/+L/2f/7/yAAHwATAAQAAgARAAkA9v/w/+v/7f/0//n//f8CABIAIAAoACQAEwAKAAcAAgD7//3/+P/0/wgAGgAiACMAEgD5/+z/7f/5/wQAAQD+/wMACAAFAAQABAD+/+3/3v/k//P/+//5//H/8v/4//3/EAAlACEADAD5/+//9v/8//T/6//k/9//5v/8/xUAJAAeAA0A9v/j/+D/7P/6//P/2f/R/93/7f8IAB4AHAAUAAgA+/8BAA0AAQDp/9f/2f/1/w0AFAAVABUAEAANABYAEwAGAAQA///x/+j/5P/p/wQAFwATABAADQAKABcAIgAWAPr/2//N/9v/7v/z/wMAHAAjACIAHwAVABUAHQAJAOf/2P/W/+z/DAAIAPH/6P/1/xoAPQAyABAA/v/n/9D/0P/V/+D/+v8IAAAA+/8BAAwAGQAVAPT/3//h/+z//P////H/7v/5/wEAEgAkABwAFQARAPn/4P/e/+3/BQAMAP3/9/8LABsAHwAfABQACgALAAUA/v////r/7P/r//P/+P8JABgAFAASABAACgAMAAYA9v/v/+3/4v/d/+v/BQAkADEAIQAMAAMA/////wEA+f/t/+3/8f/0//j/9P/1/wIABwAFAAUABQAHAAUA9f/m/+v/9/8CAAsABQD6/wIAFAAUAAQA8v/p/+n/5f/f/+H/5f/y/wsAHwAhACAAJgAoABoA/P/f/9L/0f/X/+D/6f/0/wUAFAAdACcAKQAgABkAEAACAPr/8//t/+v/6v/t//r/DgAfACQAGQAMABIAGgAMAPH/2v/Q/9n/8f8CAAcADgAYACcAJwAPAAAA+v/u/+z/8v/z//b//f8BAAIAAwAGABUAIAATAP7/9f/0//X/+v8BAAQADQATAA4ADgAHAPv/AQAHAP7/9v/z//P/+f///wIACwASABAAEQATAA4ADQAOAAIA9v/0/+//7//1//b/AAATABgAEwAPAAgACQASABAADAAMAAgA+//v/+P/3P/s/wQACQAMABAADAAQABYADAAGAAUA+P/x/+//6P/v//v/9//6/wMABAANABsAGAALAAgACQAOABEAAQDx//b//f8AAP//9P/0/wgAEwAMAAgAAgD9/wgADAD8//X/+f/+/wQABAD4//r/CQAJAAQA+//q/+7//P/9//v//v8EABIAGwAHAO//7v/6/wYACQD+//b//P8DAAAA+v/3/wAAFQAdAA8AAADx/+f/6P/n/+P/7P8AAAoABwABAPv/AgAQAA4AAwAAAPr/8v/r/93/3v/2/wYADwAZABUAEAAUABMACAD8//j//P/8/+//3v/f//X/CQAUAB0AIQAgABgAAADt/+n/5v/t//b/8//z/wIAEAAXABUAEAAXAB0ADADu/9v/2P/d/+r/+f///wgAFgAeACEAGwAQAA0ABgDw/9//3//p//f/AwAEAAgAEQAYABcAEgAMAP//9f/v/+L/3//r//j/BQAHAAYAEQAgAB4ADQD6/+n/6P/v/+n/5v/t//f/BAAPABcAHQAmACMADAD1/+T/5v/8/wMA9P/r/+7/+v8NABMACQAMABYADwAHAP3/6//p//H/7//o/+f/7v8AABUAFAAKAAsADAAQABQABQD0//T/9v/2//7/AQD//wwAEgAKAAkACAAEAAgA///u/+7/9/8AAA0AEQAGAAAAAQAFABUAIQAUAAIA/v/7//r////2/+v/9f/9/wEACQAGAAQAEQAPAAEA/v8DAAsAEgAEAOv/6//6/wQADAAIAPn/9v8AAAQAAQD6/+z/7P/6//r/9/8AAAgAEgAVAAAA8f/4/////v/8/+//6v///xEAEAAIAPr/9f8BAAYA/v/+/wEA/v8CAAQA/v8FAA0ABgABAPv/8P/t//L/8v/z//X/8//9/xEAHgAiABwACwD8//j/+P/1//H/7P/r//j/AgACAAcADwAVAB4AGwAGAPn/8//q/+b/4v/d/+//DwAlACMADQD6//v/DQAZAA4A9v/j/9z/4//o/+v/AAAhACwAIAAPAAMABwAMAP7/6v/f/+D/9P8IAAQA+P/5/wgAHAAjABgACgABAPT/6P/m/+f/7v8BAAsABAACAAoAEgAWAA8A/v/4//b/8f/0//n/+/8DAAsACwAOABUAEgALAAYA+//1//z//P/2//j/+//6/wQACgAJABIAGgAXAA0A/v/8/wsAEgAHAPb/8f/5/wUACgAFAAMACgAPAAwACgAHAAMAAwD5/+z/9f8DAA8AFQD//+f/6f/2/wUADQAEAPn//P8EAAYABgABAP7/BgALAAIA+P/8/wAAAAAAAPf/9/8GAAkACQAMAAUAAQAFAAMA+//3//X/9v/8////BQARABMACwAFAAQAAgAJABAABwD///n/8f/6/woAEQAXABYACAACAAUABAACAP3/8f/0/wIACQALAAkABwAKAA0ACwAFAAgACQABAPv/7v/j/+z/+v8IABQAEAAGAAQABgADAP///f/+/woAEAACAPf/+v8CAAMA//8AAAUAEAAWAA0AAADw/+7/AQAFAPf/8P/u//H/9//5//T/+P///wIABgADAPj/9//5//v/AAAEAAYACAAIAAAA9v/4//z/AwAQABUAFQAYABAAAgD4/+//6//y//3/AgACAPr/9f/8/wAAAgAMABIADgAJAAYA/v/1//X/9//7/wAA+f/1//j/+/8DAAcAAwAGAA4ADgADAPb/7P/p//L/+////wMAAAD8//r/9v/u/+7/AAAJAAQA+v/u/+7/9v/1//P/+f8DAAgADAAKAP//+v/6//n/9//y//L/+/8CAAIA///7//r/CQAZABIACAABAPv/AgAFAPn/8v/1//n//v////n/+/8HAA8AFAARAAYAAgABAPz/9P/0//3/BAAOABQADAADAAQACwASAA0A/f/x//D/8P/z//j/+P///wwADgANAA4ADQANABEACgD5//T/8//x//H/6//k/+3/AAAMABMAFAANAAsABwD5//T/8v/r/+r/7P/p/+z/+P8EAAsADAAGAAcADAAFAP3/+P/r/+X/7v/4////DAAQAAwAFAAQAAUACQAGAP3//v/8//b/9v/2//X/+/8GAAkADwAYABoAGgALAPH/5f/t//b/+f/9/wAACAAVABcAFAARAAgABwAIAPn/7f/t//L/+f/8//3/AAAJABMADwAFAAAA+v/8/wIA+P/o/+P/5v/w/wAACQAQABkAGAASAA4AAgD6//n/9f/0//L/8v/6/wQABgAAAAQADAAJAAgAAwDy/+r/5f/h/+X/8P/4//3/BQAKAAkACQADAAEAAgD7//T/9P/1//H/8/8BAA8AGQAdABwAHgAVAAEA9v/w/+7/9f8BAAcACAALAAwADQAPAAwACwAKAAAA9v/y/+3/6P/t//T/9v/+/wYACgAPAAkA/f/+/wcABwABAPT/5P/i/+//+/8FAA4AEQAVABMABwD+//7/+//0/+7/6f/s//b/+P/0//f//f8CAAkACAAAAAAA/f/w/+v/7P/t//n/BAACAAEA///8/wIACgAIAAMA/v/3//H/8f/v//H//P8DAAYAEgAZABcAEwAEAPP/9v/+/////v/2//L///8HAAcADQAPAA8AEgAKAPb/7f/0//v/AQAFAP7/+/8EAAUABAABAPr//v8JAAQA/v////X/7P/x//f///8KAAsABQD///X/8P/3/wAA///+//3/+f/8////9v/1//b/8v/6/wYACQALAAcAAAAAAP7/+v/9/wIAAQACAAQAAQD//wMABwAHAAYABAD/////AgABAAAA+//0//3/BQACAAAAAAAAAAMAAgABAAQABgAGAAgABQD6//j//v/7//f/+P/5//v/BQAKAAUABAABAP3//v/7//X/9v/3//T/8//1//r/BQANABAAEAAMAAgABgACAPz/9v/1//n///8CAAIABAAJAAsABwACAP//+v/4//f/9v///wQA/v/8//n/+f8AAAYACAAEAP///P/5//v/+P/6/wUACgARABoAGAAMAAQAAAD7//7/AAABAAcABwAGAAsABwADAAcACQAHAAIAAAD8//n/+//3//j/AwADAAAABAAFAAUACQAEAPr/+//4//b/+f/z//P//P8BAAkADAAHAAEAAAADAAEAAQAFAAMABAAAAPT/7P/t//X/AQAHAP3/+/8DAAEAAQD8//D/8v/9/wMAAAD8//r/9v/5/wEABQAKAAsAAwACAAMA//8CAAsADgAMAAgA/f/9/wQABAAGAAMA+P/4/wQACgAGAAQAAgACAAgABQD//wIA/v/7/wMA/v/y//f////9//z/+//4////DAASAAsA+P/p/+r/8f/2//r//P/+/wcAEAAPAAcAAQD8//X/9P/5//z/+v/1//T/+f/8//7/BAACAPr/9//z//H/+f/6/+//7f/0//r/AAAAAP7/AwAKAAUA/v8AAAQABgAIAAUAAQD///v///8OABUAEQAOAAsACQAHAAUABAD+//X/8v/y//T/+/////3/+/8CABEAGAAUAAsA/f/1//j/+f/9/wMA/v/6/wQABwAFAAsAEAAUABUABgD5//r/9v/1//z/AgAHAAwADQAKAAYABwABAPr/+//9//z/+f/y/+z/7f/3/wkAFwAXAA0ABQACAAQACgAIAP//9f/t/+//+P/+/wcACQACAP3//P8AAP//+//8//b/9f/6//b/+P8BAAMADQAWABQAEAAMAA4ADQABAPb/9P/+/wYABAAGAAwADgAMAAoACQAKAAoACwAIAAEA+//9//3/8v/s/+//9v8EAA0ACQAFAAEAAQAFAAQA/P/z//X///8DAAMA/P/2/wEABgD8//X/+P8CAAoABgD4/+//9P8AAAcAAQD6//z/AwAGAAUAAADx/+n/7P/0////AwD+//z//P8AAAcAEAAOAAUAAgD6//b/+//9////AwAFAAgADgATABAACwADAPv/9//6/wEAAgAAAPj/8v/3////CQAMABEAFwAQAAYA+f/v/+7/8v/4//T/9P8CAA0ADwAIAAEAAQAGAAcAAAD6//v/AAAFAAkADAAOABoAHgAWAAsA+v/3/wAA/f/t/+D/5v/t//b/AwAFAAQACAAQABQACAD8//3/+//r/+D/4f/l//X/AwAFAAIABAALABMAGwAPAAAA+v/s/+j/9f/+/wQADQAVABEAEwAXABMAEgAKAPn/7//s/+r/7//3//7/BwAKAAkADQANAAQA9v/v/+z/6v/u/+r/5v/y//r/AAAFAA0AGwAjAB0AEQACAPH/7v/y//P/9f/5/wAABAAGAAMA+f/9/wcACQAMAAMA6f/c/9//3//g/+z/+f8HAA8ACgAAAPr//P8BAAcABQD8/wIACQADAAMAAwACAAkAEgATABcAGQAMAP//9f/u//H/+v8DAAQAAwACAP3///8AAAEABAAAAP3/+//2//f//f8CAA0AGwAYAA8AEQANAAQAAQADAP7/9f/z//P/9f/1//D/9/8AAAQADAAMAPz/8v/4////CQARAAcA+//7//T/6P/o/+//9/8CAAYA+//7/wYACgAMAA4AEAAWABkAEAAAAPL/5v/n//f//f8AAAoADgAKAAIA+v/3//r/BgAHAAAA8f/f/+n//P8IABEAFAAVAAoA/P/6//n/9//2//v/AAD6//7/CgAPABsAIQAdABoAEwALAAgABgD6//L/AAAKAAoADAAFAPr//P8CAAgACwAAAOv/5f/m/+b/7P/6/wYADQAKAPj/8/8AAAUADQAJAPz/+v/6//j/8v/z/wEACQARABQAEAANAAcABwACAO//6f/1/wQAEwAUAP//7v/3/wwAFQAUAAsA+//x/+T/4f/l/+z//v8JABQAFgAQAB0AIwAdABUACAAEAAIABAD6/+r/6//4/woAEAARABIACAADAAMABQD///T/9v/u/+r/7v/u//r/BgAHAAEA/P/3//j//v/3//H/9//0//r/DQAWABwAIAAbABMACQD+/+7/5v/w/+//7//1//n/DwATAAsACQD6//T/9f/z/+//5//t//D/9v8AAPn//P8AAAYADwAFAPv/+P///wUA/////wIACQAYABcADAAEAP3/+/8CAP//9//2//7/BgABAPn/9v/2/wYAEgAIAPz/9f/3//f/8//3//3/AgAJAAQA/f/6//n//f/9//3/+v/w//T/9v/1//7//P/9/wsAFgAXABAAAwD6/wUADAACAAQA/v/0//f/9f/x//b/AQAIAAoABQD3/+z/5v/t/+z/3f/h/+v/9v8AAP//BgAPAB0AHwANAAAA9f/v//L////5/+7/AQAQABsAHQAWAAcAFAA1ACYAEgALAPr/4f/d/+L/9P8fADYAKwALAAcAAQD2//b/4f/A/53/Zv92/zYAVACV/4n/OACmAI8AZAAPAMH/uf+4/6D/f/+5/wQAHQAgADoAZQA/APH/8f81ACEA3v/S/+D/1P+t/6X/yf8IAA4A4v/a/zIAdgBDACoADADv/wAA/P/1//r/EwA0AFMAagBwAFEAGwAKACsATAAsAPH/yv+s/4r/if+3/8n/xf/a//n/9P/V/9T/3P/L/+b/CwD0/97/xP+q/73/4P8GADQAOQAiAC4AWwB7AHIAXAA4ACMAMwA1AD0AQgBCAGEAWgAkABkAAQDT/+z/CwD8/+P/3//V/9L/+P8hACsAFgANAAQA2f+9/9H/7v/v/+f/3f/Z/+D/5//u/+3//f8aAB4AJAAsABsAAQDn/+j/AAACAPf/7f/x/wkAHQAdAAAA2P+//9H//v8QAAkAAgAGAA0ABAD5//v/CAASAA0ABQD2/+b/5//4/w8AIQA6ADsAFwD6/+X/6P8IABkAHQAOAPL/5v/y//3/8P/w/wQADwAdACcAJwAjAAoA7f/u////AgD4//f/8f/q//b/CwAlAC4AIQATAAUA///t/9D/yP/M/9X/5v/9/wEA7P/q//j/BgAVACwANgAmABIA/v/+/wIA+P/t/+z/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"};
/* the recordings live inside this file (as in the sound picker), so they cannot go missing on upload or fail to load */
const dec=new (window.OfflineAudioContext||window.webkitOfflineAudioContext)(1,1,44100);
for(const n in W)dec.decodeAudioData(Uint8Array.from(atob(W[n]),c=>c.charCodeAt(0)).buffer,a=>REC[n]=a);
const rec=n=>{const c=ctx(),s=c.createBufferSource();s.buffer=REC[n];s.connect(out);s.start()};
const last={};
const press=a=>{a=String(a);const t=performance.now();if(t-(last[a]||0)<180)return;last[a]=t;const m=era();log.push(m+' '+a);
 const n=a==='play'&&/pause/i.test(document.getElementById('play').textContent)?'pause':a;ctx();if((m!=='retro'||n==='next'||n==='play'||n==='pause')&&REC[n])rec(n);else BUTTON[n]?.(ERA[m])};
let step=null,tick=0;
const volume=v=>{const s=Math.round(v*20);if(step===null||s===step){step=s;return}step=s;const t=performance.now();if(t-tick<45)return;tick=t;
 const m=era(),p=.7+v*.7;log.push(m+' volume');
 if(m==='modern')tone(900+700*v,.025,.16);else hiss((700+500*v)*(m==='hifi'?1.3:1),1,.012,.16)}; /* quiet detent */
const vol=document.getElementById('vol');step=Math.round(vol.value*20);
vol.addEventListener('input',()=>volume(+vol.value));
/* on-screen buttons */
addEventListener('click',e=>{const b=e.target.closest?.('button');if(!b)return;const a=b.dataset.rpm||b.id;if(a in PITCH)press(a)},true); /* the hidden speed button stays silent, or 33 would also play the 45 sound */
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
const paint=e=>{if(!(e instanceof HTMLElement)||e.dataset.th||/^(CANVAS|IMG|IFRAME|SCRIPT|STYLE)$/.test(e.tagName)||e.closest('.model-pick,#yt,.skel'))return;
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
const add=()=>['.welcome','.plpage'].forEach(put1);
const put1=root=>{
 if(document.querySelector(root+' .to-contact'))return;
 const b=[...document.querySelectorAll(root+' button,'+root+' a')].find(e=>e.textContent.trim()==='How to use'&&e.offsetWidth);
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

/* ===== my queue and saved queues ===== */
function playQueued(i){const i0=crate.indexOf(cur);if(i0>=0)anchor=i0;const[t]=upNext.splice(i,1);drawQ();put(t)}
function enqueue(t,first){upNext[first?'unshift':'push']({...t,el:null});drawQ();toast(first?'Playing next':'Added to queue')}
const slim=a=>a.filter(t=>t.src==='youtube').map(({src,id,title,artist,color})=>({src,id,title,artist,color}));
const sKey=()=>'vy-saved:'+(uid||'guest');
const readS=k=>{try{return JSON.parse(localStorage.getItem(k))||[]}catch{return[]}};
const writeS=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
upNext=readS('vy-queue');
const qBtn=Object.assign(document.createElement('button'),{className:'q-btn',type:'button'});
const qBox=Object.assign(document.createElement('aside'),{className:'q-box',hidden:true});qBox.setAttribute('aria-label','My queue');
document.body.append(qBtn,qBox);
const mk=(tag,text,fn,to)=>{const n=document.createElement(tag);n.textContent=text;if(fn){n.type='button';n.onclick=e=>{e.stopPropagation();fn()}}to.append(n);return n};
function putSaved(list){writeS(sKey(),list);if(fb&&uid)profile().set({saved:list},{merge:true}).catch(()=>toast('Saved on this device only.'));drawQ()}
function drawQ(){writeS('vy-queue',slim(upNext));qBtn.textContent='My queue ('+upNext.length+')';if(qBox.hidden)return;
 qBox.textContent='';mk('h3','My queue',0,qBox);
 if(!upNext.length)mk('p','Search for a song, then choose Play next or Add to queue.',0,qBox);
 upNext.forEach((t,i)=>{const r=mk('div','',0,qBox);mk('button',t.title,()=>playQueued(i),r);
  if(i)mk('button','↑',()=>{upNext.splice(i-1,0,...upNext.splice(i,1));drawQ()},r).ariaLabel='Move up';
  mk('button','✕',()=>{upNext.splice(i,1);drawQ()},r).ariaLabel='Remove'});
 if(upNext.length){const r=mk('div','',0,qBox),name=mk('input','',0,r);name.placeholder='Playlist name';
  mk('button','Save as playlist',()=>{const songs=slim([...(cur?[cur]:[]),...upNext]);if(!songs.length)return toast('Files from this device can’t be saved.');
   putSaved([...readS(sKey()),{name:name.value.trim()||'My mix',songs}]);toast('Playlist saved')},r);
  mk('button','Clear queue',()=>{upNext=[];drawQ()},qBox)}
 mk('h3','Saved playlists',0,qBox);const all=readS(sKey());if(!all.length)mk('p','Nothing saved yet.',0,qBox);
 all.forEach((l,i)=>{const r=mk('div','',0,qBox);mk('button',l.name+' ('+l.songs.length+')',()=>{upNext=l.songs.map(t=>({...t}));playQueued(0)},r);
  mk('button','Delete',()=>{if(r.dataset.sure)putSaved(all.filter((_,j)=>j!==i));else{r.dataset.sure=1;r.lastChild.textContent='Tap again'}},r)})}
qBtn.onclick=async()=>{qBox.hidden=!qBox.hidden;drawQ();if(!qBox.hidden&&fb&&uid)try{const d=(await profile().get()).data();if(d?.saved){writeS(sKey(),d.saved);drawQ()}}catch{}};
drawQ();
