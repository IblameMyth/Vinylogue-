/* Studio components for the dashboard, player, song panel and playlists page */
(()=>{
const el=(tag,cls,html='')=>{const e=document.createElement(tag);e.className=cls;e.innerHTML=html;return e};
const w=document.querySelector('.welcome'),side=document.querySelector('.side'),right=document.querySelector('.side.right');
const read=k=>{try{return JSON.parse(store.get(k))}catch{return null}};
const chip=(to,text,fn,cls='chip')=>{const b=el('button',cls);b.type='button';b.textContent=text;b.onclick=fn;to.append(b);return b};
const enter=()=>{if(!w.hidden)w.querySelector('#w-skip').click()};
const playSong=f=>{enter();let t=crate.find(x=>x.id===f[1]);if(!t){addTrack(...f);t=crate[crate.length-1]}put(t)};

/* dashboard bento: library, continue listening, saved songs, moods */
const dash=el('section','studio-grid',`<div class="tile t-lib"><h3>Your library</h3><div class="nums"><p><b></b>saved songs</p><p><b></b>playlists</p></div></div>
<div class="tile t-last"><h3>Continue listening</h3><p></p></div><div class="tile t-fav"><h3>Saved songs</h3><div></div></div><div class="tile t-mood"><h3>Play a mood</h3><div></div></div>`);
w.querySelector('.cta').after(dash);
const $d=s=>dash.querySelector(s),resume=chip($d('.t-last'),'Play',()=>{const l=read('last');if(l)playSong(l)},'main');
for(const[n,s]of[['Bollywood','old hindi classics'],['Lo-fi','lofi chill'],['Romantic','romantic hits'],['Party','party hits']])chip($d('.t-mood div'),n,()=>{enter();$('q').value=s;search(true)},'mood');
let drawn='';
function dashDraw(){const l=read('last'),n=session?.lists?.length||0,key=JSON.stringify([l,favs,n]);if(key===drawn)return;drawn=key;
 const nums=dash.querySelectorAll('.nums b');nums[0].textContent=favs.length;nums[1].textContent=n;
 $d('.t-last p').textContent=l?l[2]+', '+l[3]:'Your last song will wait here.';resume.hidden=!l;
 const box=$d('.t-fav div');box.textContent=favs.length?'':'Tap ♡ on a song to keep it here.';favs.slice(-4).reverse().forEach(f=>chip(box,f[2],()=>playSong(f)))}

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

setInterval(()=>{dashDraw();queueDraw();left.textContent=until?Math.ceil((until-Date.now())/6e4)+' min left':'';
 if(cur?.src==='youtube')store.set('last',JSON.stringify(['youtube',cur.id,cur.title,cur.artist]))},700);
})();
