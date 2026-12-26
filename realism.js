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
/* glossy vinyl with fine grooves */
grooves.anisotropy=R.capabilities.getMaxAnisotropy();
face.material=new THREE.MeshPhysicalMaterial({map:grooves,bumpMap:grooves,bumpScale:.012,roughness:.3,metalness:.25,clearcoat:.7,clearcoatRoughness:.22,envMapIntensity:.7});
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
