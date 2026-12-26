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
 else if(m==='case'){wood(1);hiss(1800,8,.03,.5,.07);tone(1400,.03,.15,'square',.07)} /* suitcase: thud, then the latches */
 else{wood(.7);tone(78,.3,.6,'sine',0,55)}};                                             /* large cabinet: deeper */

/* old decks: a soft, muffled key press. No buzzy waveforms or high ringing, which sounded cheap */
const PITCH={play:.94,next:1.04,prev:.96,mute:.9,33:1,45:1.08,shuffle:1.06,repeat:1.02};
const thock=(p,body,top,gain=1)=>{tone(body*p,.07,.32*gain,'sine',0,body*.6*p);hiss(top*p,.8,.018,.22*gain);tone(body*.8*p,.05,.1*gain,'sine',.045,body*.5*p)}; /* down, then a quieter release */
const VOICE={
 retro:p=>thock(p,170,900),      /* wood and brass: deepest */
 case: p=>thock(p,210,1200),     /* suitcase key */
 hifi: p=>thock(p,250,1500,.85), /* cassette-deck key: a little lighter */
 modern:p=>{hiss(4200*p,2,.008,.45);tone(660*p,.09,.24,'sine',0,600*p)}};                                        /* soft tap, unchanged */
const last={};
const press=a=>{a=String(a);const t=performance.now();if(t-(last[a]||0)<180)return;last[a]=t;const m=era();log.push(m+' '+a);
 VOICE[m](PITCH[a]||1)};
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
