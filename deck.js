/* empty deck: the look from the screen recording (black head blocks and twin tone arms) instead of the purple square */
(()=>{
const box=(x,y,w,h)=>[0,6,12].map(i=>`<rect x="${x+i}" y="${y+i}" width="${w-2*i}" height="${h-2*i}" fill="${i?'none':'#0d0d0d'}" stroke="#2c2c2c" stroke-width="2"/>`).join('');
const head=(x,y)=>`<rect x="-15" y="-18" width="30" height="36" rx="5" fill="#151515" stroke="#bbb" stroke-width="1.2" transform="translate(${x} ${y}) rotate(36)"/>`;
const pivot=(x,y)=>`<circle cx="${x}" cy="${y}" r="19" fill="#777"/><circle cx="${x}" cy="${y}" r="10" fill="#ddd"/>`;
const arm=d=>`<path d="${d}" fill="none" stroke="#d9dde2" stroke-width="7" stroke-linecap="round"/>`;
const art=`<svg class="deck-art" viewBox="0 0 418 320" preserveAspectRatio="xMinYMin meet">${box(25,0,50,50)}${box(18,43,182,50)}
<path d="M82 92L112 44h22l-28 48z" fill="#fff" opacity=".16"/>
${arm('M255 22C280 75 270 120 237 168')}${arm('M263 64C285 120 275 170 245 209')}${pivot(255,22)}${pivot(263,64)}${head(236,169)}${head(244,210)}</svg>`;
const css=document.createElement('style');css.textContent=`
.deck-art{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:1;overflow:visible}
.deck-cover{background:none!important;box-shadow:none!important;border-color:transparent!important;position:relative;z-index:2}
.deck-cover::before,.deck-cover::after,.deck-cover>:not(button){visibility:hidden}`;
document.head.append(css);
const run=()=>{
 const label=[...document.querySelectorAll('.th-card *')].find(e=>!e.children.length&&e.textContent.trim()==='No record yet'&&e.offsetWidth);
 const card=label?.closest('.th-card');
 /* a song is loaded: give the panel back its cover art */
 document.querySelectorAll('.deck-art').forEach(s=>{if(s.parentElement!==card){s.parentElement.querySelector('.deck-cover')?.classList.remove('deck-cover');s.remove()}});
 if(!card)return;
 const cover=[...card.querySelectorAll('*')].find(e=>e.querySelector(':scope button')&&e.offsetWidth>=100&&e.offsetWidth<=240&&Math.abs(e.offsetWidth-e.offsetHeight)<3);
 if(!cover)return;
 cover.classList.add('deck-cover');
 if(getComputedStyle(card).position==='static')card.style.position='relative';
 if(!card.querySelector('.deck-art'))card.insertAdjacentHTML('beforeend',art);
};
let q=false;const soon=()=>{if(!q){q=true;requestAnimationFrame(()=>{q=false;run()})}};
new MutationObserver(soon).observe(document.body,{subtree:true,childList:true,characterData:true});
addEventListener('load',soon);setTimeout(soon,1500);soon();
})();
