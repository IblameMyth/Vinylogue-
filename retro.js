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
 (function walk(o){if(!o.visible||o===lid)return;
  if(o.isMesh&&o.material.depthWrite!==false&&!o.material.isShadowMaterial){const g=o.geometry;g.boundingBox||g.computeBoundingBox();const{min,max}=g.boundingBox;
   for(const x of[min.x,max.x])for(const y of[min.y,max.y])for(const z of[min.z,max.z]){v.set(x,y,z).applyMatrix4(o.matrixWorld).project(C);x0=Math.min(x0,v.x);x1=Math.max(x1,v.x);y0=Math.min(y0,v.y);y1=Math.max(y1,v.y)}}
  o.children.forEach(walk)})(S);
 if(x1<x0)return;
 if(mode==='modern'&&innerWidth>760&&x0>-.99&&x1<.99&&y0>-.99&&y1<.99){view=null;return}
 const top=Math.max(0,ui.getBoundingClientRect().bottom-el.getBoundingClientRect().top+8),free=Math.max(.3,(h-top-8)/h);
 const k=Math.min(1.94/(x1-x0),2*free/(y1-y0),1.5),mid=-(top-8)/h;
 const want=[k,k*(x0+x1)/2*w/2,(mid-k*(y0+y1)/2)*h/2];
 /* zoom out at once so nothing gets sliced; ease everything else */
 if(!view||view[3]!==mode||view[4]!==w+'x'+h)view=[...want,mode,w+'x'+h];
 else{view[0]=want[0]<view[0]?want[0]:view[0]+(want[0]-view[0])*.08;for(const i of[1,2])view[i]+=(want[i]*view[0]/want[0]-view[i])*.25}
 C.zoom=view[0];C.setViewOffset(w,h,view[1],view[2],w,h);C.updateProjectionMatrix()}
let view=null;(function frame(){requestAnimationFrame(frame);fit()})();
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
})();
