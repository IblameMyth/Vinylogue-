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
let level=0;(function tick(t=0){requestAnimationFrame(tick);
 const want=playing?.45+.3*Math.abs(Math.sin(t/190))+.2*Math.abs(Math.sin(t/73)):0;level+=(want-level)*.14;
 needle.rotation.z=.8-level*1.6;glows.forEach((l,i)=>l.intensity=.35+level*.5+Math.sin(t/300+i*2)*.05);
 under.material.color.set(getComputedStyle(document.documentElement).getPropertyValue('--hot').trim());under.material.opacity=.12+level*.16})();
})();
