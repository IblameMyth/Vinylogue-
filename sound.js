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
