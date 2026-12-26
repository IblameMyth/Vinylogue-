/* put a Contact button on the welcome page, beside "How to use" */
(()=>{const add=()=>{for(const b of document.querySelectorAll('button,a')){if(b.textContent.trim()!=='How to use'||b.parentElement.querySelector('.to-contact'))continue;
 const a=document.createElement('a');a.href='contact.html';a.textContent='Contact';a.className=b.className+' to-contact';a.style.cssText='text-decoration:none;display:inline-flex;align-items:center;justify-content:center';b.after(a)}};
new MutationObserver(add).observe(document.body,{childList:true,subtree:true});add()})();
