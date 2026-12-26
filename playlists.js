/* Playlists as a full page with search and a way back to the player */
const plPage=document.createElement('section');plPage.className='plpage';plPage.hidden=true;plPage.setAttribute('aria-label','Your playlists');
plPage.innerHTML='<div class="pl-head"><button class="chip" type="button">‹ Back to player</button><h2>Your playlists</h2><input type="search" placeholder="Search your playlists" aria-label="Search your playlists"></div><p role="status" hidden>No playlist matches that name.</p>';
document.body.append(plPage);plPage.append($('pls'));$('pls').hidden=false;
const plFind=plPage.querySelector('input');
function plFilter(){const t=plFind.value.trim().toLowerCase();let shown=0,all=0;$('pls').querySelectorAll('.track').forEach(b=>{const on=b.textContent.toLowerCase().includes(t);b.hidden=!on;all++;if(on)shown++});plPage.querySelector('p[role]').hidden=!all||shown>0}
plFind.oninput=plFilter;new MutationObserver(plFilter).observe($('pls'),{childList:true});
function openPlaylists(){panel(null);plFind.value='';plPage.hidden=false;drawLibrary();dispatchEvent(new Event('plopen'))}
function closePlaylists(){if(plPage.hidden)return;plPage.hidden=true;dispatchEvent(new Event('plclose'))}
plPage.querySelector('button').onclick=closePlaylists;
addEventListener('keydown',e=>{if(e.key==='Escape')closePlaylists()});
/* choosing a playlist returns to the player */
$('pls').addEventListener('click',e=>{if(e.target.closest('.track')){closePlaylists();toast('Loading playlist…')}});
/* the mood and recently played cards make way for a playlists card */
(()=>{const side=document.querySelector('.side');side.querySelectorAll(':scope>.card').forEach(c=>{if(['Pick a mood','Recently played'].includes(c.querySelector('h4')?.textContent))c.remove()});
const card=document.createElement('section');card.className='card glass pl-card';card.innerHTML='<h4>Your playlists</h4><button class="chip" type="button">Open playlists</button>';card.lastChild.onclick=openPlaylists;side.append(card)})();
