/* Ambient backdrop taken from the current cover, and a seek bar that fills as the song plays */
(()=>{const amb=document.createElement('div');amb.id='ambient';amb.setAttribute('aria-hidden','true');document.body.prepend(amb);
let shown='';setInterval(()=>{const id=cur?.src==='youtube'?cur.id:'';if(id!==shown){shown=id;amb.style.backgroundImage=id?`url(https://i.ytimg.com/vi/${id}/hqdefault.jpg)`:'';amb.classList.toggle('on',!!id)}
 const s=$('seek');s.style.setProperty('--fill',s.value/10+'%')},250)})();
