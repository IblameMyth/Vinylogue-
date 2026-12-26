/* put a Contact button on the welcome page, beside "How to use" */
(()=>{const add=()=>{for(const b of document.querySelectorAll('button,a')){if(b.textContent.trim()!=='How to use'||b.parentElement.querySelector('.to-contact'))continue;
 const a=document.createElement('a');a.href='contact.html';a.textContent='Contact';a.className='th-key to-contact';a.dataset.th=1;b.after(a);
 const fit=()=>{const s=getComputedStyle(b);a.style.cssText=`text-decoration:none;display:inline-flex;align-items:center;justify-content:center;box-sizing:border-box;vertical-align:top;width:${b.offsetWidth}px;height:${b.offsetHeight}px;font:${s.font};margin:${s.margin}`};fit();setTimeout(fit,500);addEventListener('resize',fit)}};
new MutationObserver(add).observe(document.body,{childList:true,subtree:true});add()})();
