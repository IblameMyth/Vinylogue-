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
