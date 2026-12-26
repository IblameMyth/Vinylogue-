/* PBR textures, studio reflections and large working controls */
(()=>{
const T=THREE,M=window.RM;if(!M)return;
const ui=document.querySelector('.model-pick'),btn=()=>ui.querySelector('[aria-pressed=true]'),was=btn().dataset.m,go=m=>ui.querySelector(`[data-m=${m}]`).click();
go('modern');
const cv=(w,h,draw)=>{const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),c);return c};
const tx=c=>{const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=R.capabilities.getMaxAnisotropy();return t};
/* seamless value noise */
const N=256,rnd=Float32Array.from({length:N*N},Math.random);
const noise=(x,y,p)=>{const i=Math.floor(x),j=Math.floor(y),f=x-i,g=y-j,s=f*f*(3-2*f),t=g*g*(3-2*g),v=(a,b)=>rnd[((b%p+p)%p%N)*N+(a%p+p)%p%N];
 return (v(i,j)*(1-s)+v(i+1,j)*s)*(1-t)+(v(i,j+1)*(1-s)+v(i+1,j+1)*s)*t};
/* one height field gives colour, normal and roughness maps */
function surface(fn,n=512,depth=3){const H=new Float32Array(n*n),col=cv(n,n,()=>{}),nor=cv(n,n,()=>{}),rou=cv(n,n,()=>{});
 const a=col.getContext('2d').createImageData(n,n),b=nor.getContext('2d').createImageData(n,n),c=rou.getContext('2d').createImageData(n,n);
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){const i=y*n+x,[h,rgb,r]=fn(x/n,y/n);H[i]=h;a.data.set([...rgb,255],i*4);c.data.set([r,r,r,255],i*4)}
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){const dx=H[y*n+(x+1)%n]-H[y*n+(x+n-1)%n],dy=H[((y+1)%n)*n+x]-H[((y+n-1)%n)*n+x],l=Math.hypot(dx*depth,dy*depth,1);
  b.data.set([128-dx*depth/l*127,128+dy*depth/l*127,128+127/l,255],(y*n+x)*4)}
 col.getContext('2d').putImageData(a,0,0);nor.getContext('2d').putImageData(b,0,0);rou.getContext('2d').putImageData(c,0,0);
 return{map:tx(col),normalMap:tx(nor),roughnessMap:tx(rou)}}
/* figured wood: warped growth rings, dark latewood lines, open pores and a slow shimmer */
const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t),cl=x=>Math.min(1,Math.max(0,x));
const wood=(dark,mid,light)=>surface((u,v)=>{
 const warp=noise(u*2,v*3,3)*.9+noise(u*8,v*8,8)*.22+noise(u*24,v*24,24)*.05,
 f=((v*9+warp*1.7)%1+1)%1,late=Math.pow(f,6),ring=noise(u*2,v*24+warp*4,24),
 fine=noise(u*12,v*256,256),pore=noise(u*96,v*256,256)>.74?1:0,shine=noise(u*12+warp,v*3,12);
 let c=mix(mid,light,cl((ring-.35)*1.8+(shine-.5)*.45));
 c=mix(c,dark,cl(late*.85+(fine-.55)*.9+pore*.45));
 return[fine*.12-pore*.22-late*.06,c,cl((95+pore*110+late*25)/255)*255]},1024,2);
const oak=wood([48,18,5],[138,72,28],[196,126,62]),teak=wood([36,13,5],[112,52,24],[170,92,44]),walnut=wood([16,8,4],[68,37,21],[134,82,46]);
const leather=surface((u,v)=>{const a=noise(u*48,v*48,48),b=noise(u*128,v*128,128),h=Math.abs(a-.5)*2.2+b*.5;return[h,[20+h*22,18+h*18,19+h*18],185-h*55]});
const brushed=surface((u,v)=>{const s=noise(u*4,v*256,256)*.6+noise(u*16,v*256,256)*.4;return[s*.12,[255,255,255],150+s*105]});
/* studio environment: dark room with large softboxes, so metal and lacquer show real highlights */
{const e=new T.Scene();e.background=new T.Color(0x34302c);
 for(const[x,y,z,w,h,c,i]of[[0,9,1,10,7,0xfff4e6,1.5],[-9,3,3,2,9,0xffffff,1.8],[9,4,-2,3,8,0xcfe0ff,1.2],[0,2,-10,14,1,0xffd2a0,1],[2,1,10,8,3,0xffffff,.5],[0,-8,0,20,20,0x6b4a36,.8]]){
  const q=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(i),side:2}));q.position.set(x,y,z);q.lookAt(0,0,0);e.add(q)}
 S.environment=new T.PMREMGenerator(R).fromScene(e,.02).texture;
 S.traverse(o=>{if(o.isDirectionalLight){o.shadow.mapSize.set(2048,2048);o.shadow.map?.dispose();o.shadow.map=null;o.shadow.bias=-.0004;o.shadow.radius=3;o.color.set(0xfff0dd)}})}
/* keep the grain at one scale on every box face */
const fit=g=>{if(g.type!=='BoxGeometry'||g.userData.uv)return;g.userData.uv=1;const{width:w,height:h,depth:d}=g.parameters,u=g.attributes.uv,s=[[d,h],[d,h],[w,d],[w,d],[w,h],[w,h]];
 for(let i=0;i<u.count;i++){const[a,b]=s[i>>2];u.setXY(i,u.getX(i)*a/4,u.getY(i)*b/4)}};
const skin=(m,set,color,o={})=>{Object.assign(m,set,{color:new T.Color(color),roughness:1,bumpMap:null,normalScale:new T.Vector2(.6,.6)},o);m.needsUpdate=true};
const done=new Set();
for(const[root,set]of[[M.G,oak],[M.H,teak],[M.P,walnut]])root.traverse(o=>{const m=o.material;if(!o.isMesh||!m)return;
 const box=o.geometry.type==='BoxGeometry';
 if(box&&m.clearcoat&&m.map){fit(o.geometry);if(!done.has(m))skin(m,set,0xffffff,{roughness:.75,clearcoat:1,clearcoatRoughness:.07,envMapIntensity:.75})}
 else if(box&&m.bumpMap&&!m.map){fit(o.geometry);if(!done.has(m))skin(m,leather,0xffffff,{roughness:.8,clearcoat:.25,clearcoatRoughness:.4})}
 else if(m.metalness===1&&!done.has(m)){m.roughnessMap=brushed.roughnessMap;m.roughness=.3;m.needsUpdate=true}
 done.add(m)});
S.children.forEach(o=>{if(o.isMesh&&o.geometry.type==='ExtrudeGeometry'){skin(o.material,walnut,0xffffff,{metalness:0,roughness:.45,clearcoat:1,clearcoatRoughness:.08});for(const k of['map','normalMap','roughnessMap']){const t=o.material[k]=walnut[k].clone();t.repeat.set(.14,.14);t.needsUpdate=true}}});
for(const m of[metal,gold]){m.roughnessMap=brushed.roughnessMap;m.roughness=.34;m.metalness=1;m.needsUpdate=true}
R.toneMapping===T.NoToneMapping&&(R.toneMappingExposure=1);
M.G.traverse(o=>{const m=o.material;if(o.isMesh&&o.geometry.type==='LatheGeometry'&&m.map){Object.assign(m,{bumpMap:walnut.roughnessMap,bumpScale:.008,clearcoat:1,clearcoatRoughness:.07,envMapIntensity:.8});m.needsUpdate=true}});
/* controls */
const add2=(geo,m,x,y,z,p)=>{const o=add(geo,m,x,y,z,p);return o};
const std=o=>new T.MeshStandardMaterial(o);
const text=(lines,bg,fg,w=256,h=256)=>cv(w,h,g=>{g.fillStyle=bg;g.fillRect(0,0,w,h);g.fillStyle=fg;g.textAlign='center';g.textBaseline='middle';lines.forEach(([t,s,y])=>{g.font=`700 ${s}px sans-serif`;g.fillText(t,w/2,y*h)})});
const flat=(w,h,c,x,y,z,p)=>{const o=add(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tx(c),toneMapped:false}),x,y,z,p);o.rotation.x=-Math.PI/2;return o};
const ctl=[],lamps=[],dials=[];
for(const[root,y,z,body,trim]of[[M.G,-2.45,4.85,oak,0xc9a056],[M.H,-2.95,4,teak,0xd5d8dc],[M.P,-1.15,4.45,leather,0xd5d8dc]]){
 const d=new T.Group();d.position.set(0,y,z);root.add(d);
 const shell=std({...body,roughness:.6}),rim=std({color:trim,metalness:1,roughness:.28,roughnessMap:brushed.roughnessMap});
 const bx=new T.BoxGeometry(9.2,.45,1.6);fit(bx);add(bx,shell,0,0,0,d);
 add(new T.BoxGeometry(9,.05,1.42),rim,0,.24,0,d);
 [['prev','|◀◀','BACK',-3.7],['play','▶ ❚❚','PLAY',-2.55],['next','▶▶|','NEXT',-1.4],['mute','✕','MUTE',-.25],['33','33','RPM',.9],['45','45','RPM',2.05]].forEach(([act,i,t,x])=>{
  const red=act==='play',lamp=std({color:trim,metalness:1,roughness:.2,emissive:0xff8a20,emissiveIntensity:0});
  add(new T.TorusGeometry(.49,.06,16,64),lamp,x,.29,-.08,d).rotation.x=Math.PI/2;
  const k=new T.Group();k.position.set(x,.4,-.08);d.add(k);
  add(new T.CylinderGeometry(.43,.46,.26,64),std({color:red?0x9d1c1c:0x17161a,roughness:.25,metalness:.2}),0,0,0,k);
  flat(.64,.64,text([[i,88,.38],[t,54,.75]],red?'#9d1c1c':'#17161a','#fff8e6'),0,.132,0,k);
  ctl.push({o:k,act});lamps.push({act,lamp})});
 const k=new T.Group();k.position.set(3.55,.55,-.08);d.add(k);
 add(new T.CylinderGeometry(.56,.62,.55,72),rim,0,0,0,k);
 for(let i=0;i<48;i++){const a=i/48*6.283;add(new T.BoxGeometry(.035,.5,.05),rim,Math.cos(a)*.6,0,Math.sin(a)*.6,k).rotation.y=-a}
 add(new T.BoxGeometry(.09,.04,.42),std({color:0x111111}),0,.29,-.3,k);
 const c=cv(256,64,()=>{}),plate=flat(1.3,.32,c,3.55,.275,.62,d);dials.push({k,c,t:plate.material.map});ctl.push({o:k,act:'vol'})}
M.vols.forEach(o=>ctl.push({o,act:'vol'}));ctl.push({o:fader,act:'vol'});
M.sets.retro.length=M.sets.case.length=0;
for(const root of[M.G,M.P])root.children.forEach((o,i)=>{if(o.userData.act){o.visible=false;const c=root.children[i-1];if(c)c.visible=false}});
/* modern: lit VU meters on the front of the plinth */
const vu=[];
for(const x of[-2.7,2.7]){const g=new T.Group();g.position.set(x,-.36,3.215);S.add(g);
 add(new T.BoxGeometry(1.35,.52,.03),metal,0,0,0,g);
 const face=cv(512,192,c=>{c.fillStyle='#f3dfae';c.fillRect(0,0,512,192);c.strokeStyle='#2a1d0c';c.lineWidth=4;for(let i=0;i<=20;i++){const a=(i/20-.5)*1.7;c.strokeStyle=i>15?'#b3261e':'#2a1d0c';c.beginPath();c.moveTo(256+Math.sin(a)*190,235-Math.cos(a)*190);c.lineTo(256+Math.sin(a)*(i%5?170:155),235-Math.cos(a)*(i%5?170:155));c.stroke()}c.fillStyle='#2a1d0c';c.font='700 38px serif';c.textAlign='center';c.fillText('VU',256,150)});
 add(new T.PlaneGeometry(1.24,.44),new T.MeshBasicMaterial({map:tx(face)}),0,0,.02,g);
 const n=new T.Group();n.position.set(0,-.2,.03);g.add(n);add(new T.BoxGeometry(.015,.34,.006),std({color:0x8c1c14}),0,.17,0,n);vu.push(n)}
go(was);if(was!=='modern'){keys.length=0;keys.push(...M.sets[was])}
/* one pointer handler, ahead of every other listener */
const el=R.domElement,vol=$('vol'),rc=new T.Raycaster(),p=new T.Vector2();el.style.touchAction='none';
const shown=o=>{for(;o;o=o.parent)if(!o.visible)return false;return true};
const pick=e=>{const r=el.getBoundingClientRect();p.set((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2);S.updateMatrixWorld();rc.setFromCamera(p,C);
 let best,d=1e9;for(const c of ctl){if(!shown(c.o))continue;const h=rc.intersectObject(c.o,true)[0];if(h&&h.distance<d){d=h.distance;best=c}}return best};
const set=v=>{vol.value=Math.max(0,Math.min(1,v));vol.dispatchEvent(new Event('input'));toast('Volume '+Math.round(vol.value*100)+'%')};
const run=a=>{if(a==='play')cur?setPlay(!playing):crate[0]?put(crate[0]):toast('Search for a song first');else if(+a){if(+a!==rpm)$('speed').click()}else $(a).click()};
let turn=null;
addEventListener('pointerdown',e=>{if(e.target!==el)return;const c=pick(e);if(!c)return;e.stopPropagation();
 if(c.act==='vol'){el.setPointerCapture(e.pointerId);turn={x:e.clientX,y:e.clientY,v:+vol.value,moved:false};
  if(c.o.userData.crank){const r=el.getBoundingClientRect(),w=c.o.parent.getWorldPosition(new T.Vector3()),
   face=new T.Vector3(0,0,1).applyQuaternion(c.o.parent.getWorldQuaternion(new T.Quaternion())).dot(C.getWorldPosition(new T.Vector3()).sub(w).normalize());
   w.project(C);const cx=r.left+(w.x+1)/2*r.width,cy=r.top+(1-w.y)/2*r.height;
   /* seen nearly edge-on a circle is unreadable, so fall back to a straight drag */
   if(Math.abs(face)>.35)turn.ring={cx,cy,dir:Math.sign(face),a:Math.atan2(e.clientY-cy,e.clientX-cx)}}}
 else{const y=c.o.position.y;if(!c.busy){c.busy=true;c.o.position.y-=.09;setTimeout(()=>{c.o.position.y=y;c.busy=false},140)}run(c.act)}},true);
addEventListener('pointermove',e=>{if(!turn){if(e.target===el&&!e.buttons)el.style.cursor=pick(e)?'pointer':'';return}e.stopPropagation();const d=e.clientX-turn.x+turn.y-e.clientY;if(Math.hypot(e.clientX-turn.x,e.clientY-turn.y)>4)turn.moved=true;if(!turn.moved)return;
 const g=turn.ring;if(!g){set(turn.v+d/160);return}
 const a=Math.atan2(e.clientY-g.cy,e.clientX-g.cx),step=Math.atan2(Math.sin(a-g.a),Math.cos(a-g.a));g.a=a;set(+vol.value+g.dir*step/4.7)},true);
addEventListener('pointerup',e=>{if(!turn)return;e.stopPropagation();if(!turn.moved)set(turn.v>=.99?0:turn.v+.1);turn=null},true);
addEventListener('pointercancel',()=>turn=null,true);
el.addEventListener('wheel',e=>{if(pick(e)?.act!=='vol')return;e.preventDefault();set(+vol.value-Math.sign(e.deltaY)*.05)},{passive:false});
let last=-1;
(function tick(t){requestAnimationFrame(tick);const v=+vol.value;
 for(const{act,lamp}of lamps)lamp.emissiveIntensity=(act==='play'&&playing)||+act===rpm||(act==='mute'&&!v)?.9:0;
 for(const d of dials)d.k.rotation.y=-(v-.5)*4.7;
 if(v!==last){last=v;for(const d of dials){const g=d.c.getContext('2d');g.fillStyle='#14100c';g.fillRect(0,0,256,64);g.fillStyle='#fff8e6';g.font='700 36px sans-serif';g.textAlign='center';g.fillText('VOL '+Math.round(v*100)+'%',128,45);d.t.needsUpdate=true}}
 vu.forEach((n,i)=>{const to=playing&&v?.75-v*(.7+.5*noise(t/130,i*7,256)):.75;n.rotation.z+=(to-n.rotation.z)*.2})})(0);
})();
