/* When a searched song ends, carry on with related songs, not the rest of the search results.
   YouTube's API no longer offers "related videos", so we search by the song's artist or film. */
(()=>{
const clean=s=>s.toLowerCase().replace(/[^\p{L}\p{M}\p{N}]+/gu,' ').trim();
const parts=t=>t.split(/[|:–—(\[\])]|\s-\s/).map(s=>s.trim()).filter(s=>clean(s));
const JUNK=/\b(official|video|audio|lyric|lyrics|lyrical|full|song|hd|4k)\b/i;
const LABEL=/t-series|yrf|saregama|sony|zee|tips|speed records|warner|universal|vevo|music|records|youtube|your link/i;
const played=new Set();

/* the song's own name: the title part that best matches what was typed */
function songName(title){
 const words=clean(searched).split(' '),score=p=>words.filter(w=>clean(p).split(' ').includes(w)).length;
 return clean(parts(title).sort((a,b)=>score(b)-score(a))[0]||title)}

async function related(seed){
 let{title,artist}=seed;
 if(artist==='From your link'){const[v]=await yapi('videos',{part:'snippet',id:seed.id});if(v){title=plain(v.snippet.title);artist=v.snippet.channelTitle.replace(/ - Topic$|VEVO$/,'')}}
 const name=songName(title);
 let hints=parts(title).filter(p=>!clean(p).includes(name)&&!JUNK.test(p)).slice(0,2).join(' ');
 if(!hints&&!LABEL.test(artist))hints=artist;
 const found=await find(hints?hints+' hits':'songs like '+name);
 const names=new Set([name]);
 return found.filter(f=>{const n=songName(f[2]);
  if(f[4]||f[1]===seed.id||played.has(f[1])||clean(f[2]).includes(name)||names.has(n))return false;
  names.add(n);return true})}

const usualNext=next;let loading=false;
next=async()=>{
 const seed=cur;
 const repeating=rep===2||(rep===1&&replayed!==seed);
 const needs=seed?.mode==='search'||(seed?.mode==='related'&&crate.indexOf(seed)===crate.length-1);
 if(repeating||!needs)return usualNext();
 if(loading)return;
 loading=true;played.add(seed.id);playing=false;say('Finding related songs…');
 try{
  const found=await related(seed);
  if(cur!==seed||playing)return; /* the listener picked or replayed something meanwhile */
  if(!found.length)return say('No related songs found. Search for another song.');
  $('list').textContent='';crate=[];
  found.forEach(f=>{addTrack(...f);crate[crate.length-1].mode='related'});
  say('Playing related songs.');await put(crate[0]);
 }catch(e){say(e.message);toast(e.message)}finally{loading=false}};

/* mark songs that came from the search box */
const usualSearch=search;
search=async autoplay=>{
 const link=/(?:v=|youtu\.be\/|shorts\/)[\w-]{11}/.test($('q').value);
 const done=usualSearch(autoplay);
 if(link){const t=crate[crate.length-1];if(t)t.mode='search'}
 await done;
 if(!link)crate.forEach(t=>t.mode='search');
 played.clear()};
})();
