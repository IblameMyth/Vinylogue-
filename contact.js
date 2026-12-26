/* Contact key on the welcome page: a copy of "How to use", so it has the final look from the first frame */
(()=>{
const add=()=>{
 if(document.querySelector('.to-contact'))return;
 const b=[...document.querySelectorAll('button,a')].find(e=>e.textContent.trim()==='How to use'&&e.offsetWidth);
 if(!b)return;
 const s=getComputedStyle(b),p=getComputedStyle(b.parentElement),row=document.createElement('div'),c=b.cloneNode(false);
 const centred=p.textAlign==='center'||p.alignItems==='center';
 row.style.cssText=`display:flex;flex-wrap:wrap;gap:14px;align-items:center;justify-content:${centred?'center':'flex-start'};margin:${s.margin}`;
 c.removeAttribute('id');c.textContent='Contact';
 if(c.tagName==='A')c.href='contact.html';else{c.type='button';c.onclick=()=>location.href='contact.html'}
 const sync=()=>{c.className=b.className+' to-contact'};sync();
 new MutationObserver(sync).observe(b,{attributes:true,attributeFilter:['class']});
 b.before(row);row.append(b,c);b.style.margin=c.style.margin='0';
};
new MutationObserver(add).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['class','hidden','style']});
addEventListener('load',add);add();
})();
