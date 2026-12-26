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
const today=el('div','tile t-today','<h3>Today</h3><div class="nums"><p><b>0</b>minutes listened</p></div>');
const hist=el('div','tile t-hist','<h3>Recently played</h3><div></div>');
grid.prepend(find);grid.append(today,hist);
const drawHist=()=>{const h=read('history',[]),box=hist.lastChild;box.textContent=h.length?'':'Songs you play will show up here.';h.forEach(f=>btn(box,f[2],()=>load([f])))};drawHist();

/* player: action row with save, share, queue, A to B loop, stop after song */
const row=el('div','actions');let a=null,b=null,stop=false;
btn(row,'♡ Save',()=>$('fav').click());
btn(row,'Share',()=>{if(cur?.src!=='youtube')return toast('Play a YouTube song first');const url='https://youtu.be/'+cur.id;
 navigator.share?navigator.share({title:cur.title,url}).catch(()=>{}):navigator.clipboard.writeText(url).then(()=>toast('Link copied'),()=>toast('Could not copy'))});
const q=btn(row,'Queue',()=>document.querySelector('.m-nav [data-view=more]').click(),'chip only-phone');
const loop=btn(row,'Loop A–B',()=>{if(!cur)return toast('Play a song first');const p=P[cur.src].pos()[0];
 if(a===null){a=p;loop.textContent='Set end B'}else if(b===null&&p>a+1){b=p;loop.textContent='Clear loop'}else{a=b=null;loop.textContent='Loop A–B'}});
const last=btn(row,'Stop after song',()=>{stop=!stop;last.classList.toggle('on',stop)});
const go=next;next=()=>{if(stop){stop=false;last.classList.remove('on');setPlay(false);return}go()};
const phone=matchMedia('(max-width:760px)'),place=()=>(phone.matches?document.body:document.querySelector('.studio.ctl')).append(row);phone.addEventListener('change',place);place();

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

let prev,day=read('day',{});
setInterval(()=>{const d=new Date().toDateString();if(day.d!==d)day={d,s:0};
 if(playing){day.s++;store.set('day',JSON.stringify(day))}today.querySelector('b').textContent=Math.floor(day.s/60);
 if(cur&&cur!==prev){prev=cur;a=b=null;loop.textContent='Loop A–B';if(cur.src==='youtube'){const item=asItem(cur);store.set('history',JSON.stringify([item,...read('history',[]).filter(f=>f[1]!==cur.id)].slice(0,8)));drawHist()}}
 saved.hidden=$('favs').hidden;tools.hidden=$('list').hidden||!crate.length},1000);
setInterval(()=>{if(!cur)return;const[p,d]=P[cur.src].pos();if(b!==null&&p>=b)P[cur.src].to(a);line.style.width=(d?p/d*100:0)+'%'},250);
})();
