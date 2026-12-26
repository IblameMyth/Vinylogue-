/* Realism pass for the turntable: lighting, materials and small hardware */
(()=>{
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
face.material=new THREE.ShaderMaterial({uniforms:{prof:{value:pt}},
vertexShader:`varying vec2 p;varying vec3 wp,ax,ay,an;
void main(){p=position.xy;ax=normalize(mat3(modelMatrix)*vec3(1.,0.,0.));ay=normalize(mat3(modelMatrix)*vec3(0.,1.,0.));an=normalize(mat3(modelMatrix)*vec3(0.,0.,1.));
vec4 w=modelMatrix*vec4(position,1.);wp=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
fragmentShader:`uniform sampler2D prof;varying vec2 p;varying vec3 wp,ax,ay,an;
void main(){
 float r=length(p),a=atan(p.y,p.x),u=(r-.95)/1.63;
 vec4 g=texture2D(prof,vec2(u,.5));float flatBand=g.g;
 vec2 d=p/max(r,.001);
 vec3 T=normalize(ay*d.x-ax*d.y),B=normalize(ax*d.x+ay*d.y),V=normalize(cameraPosition-wp);
 /* loudness of the music shows as faint darker and lighter patches */
 float music=.82+.18*sin(r*23.+sin(a*3.+r*7.)*1.6)*sin(r*9.-a*2.);
 vec3 col=vec3(.006,.006,.007)+g.r*.012;
 vec3 L[2];L[0]=normalize(vec3(-.55,.62,-.56));L[1]=normalize(vec3(.75,.55,.36));
 vec3 C[2];C[0]=vec3(1.,.93,.84);C[1]=vec3(.72,.82,1.);
 for(int i=0;i<2;i++){
  vec3 H=normalize(L[i]+V);
  float th=dot(T,H),s=sqrt(max(0.,1.-th*th));
  float sharp=pow(s,60.),soft=pow(s,9.);
  float grain=.35+1.3*g.r*g.r;
  float tint=dot(B,H)*9.+r*5.;
  vec3 iris=1.+.16*cos(tint+vec3(0.,2.1,4.2));
  col+=C[i]*iris*(sharp*.34+soft*.07)*grain*music*(1.-flatBand);
  col+=C[i]*pow(max(dot(an,H),0.),140.)*(.05+.55*flatBand);
 }
 float f=pow(1.-max(dot(an,V),0.),4.);col+=vec3(.16,.15,.22)*f;
 col+=vec3(.09)*smoothstep(.025,0.,abs(r-2.555));
 gl_FragColor=vec4(col,1.);
}`});
labelMat.color.set(0xc8c8c8);labelMat.roughness=.9;

const put3=(geo,m,x,y,z,p=S)=>{const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p.add(o);return o};
/* strobe dots on the platter rim */
const dotGeo=new THREE.BoxGeometry(.028,.028,.012),dotMat=new THREE.MeshStandardMaterial({color:0x111111,roughness:.6});
for(let i=0;i<160;i++){const a=i/160*Math.PI*2;put3(dotGeo,dotMat,-1+Math.cos(a)*2.79,.13,Math.sin(a)*2.79).rotation.y=Math.PI/2-a}
/* knurled counterweight */
for(let i=0;i<48;i++){const a=i/48*Math.PI*2,r=put3(new THREE.BoxGeometry(.016,.016,.34),metal,Math.cos(a)*.302,Math.sin(a)*.302,-.66,arm);r.rotation.z=a}
/* slotted screws in the four corners */
for(const x of[-3.9,3.9])for(const z of[-2.8,2.8]){put3(new THREE.CylinderGeometry(.09,.1,.035,32),metal,x,.02,z);put3(new THREE.BoxGeometry(.13,.006,.022),dotMat,x,.041,z).rotation.y=Math.random()*3}
})();
