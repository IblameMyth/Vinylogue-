/* Contact button on the welcome page: a matching key in one row with "How to use" */
(()=>{
const PROPS=['background','color','border','border-radius','box-shadow','padding','font','letter-spacing','text-transform','text-shadow'];
const add=()=>{
 if(document.querySelector('.to-contact'))return;
 const b=[...document.querySelectorAll('button,a')].find(e=>e.textContent.trim()==='How to use'&&e.offsetWidth);
 if(!b)return;
 const s=getComputedStyle(b),row=document.createElement('div'),a=document.createElement('a');
 const centred=getComputedStyle(b.parentElement).textAlign==='center'||getComputedStyle(b.parentElement).alignItems==='center';
 row.className='contact-row';row.style.cssText=`display:flex;flex-wrap:wrap;gap:14px;align-items:center;justify-content:${centred?'center':'flex-start'};margin:${s.margin}`;
 a.href='contact.html';a.textContent='Contact';a.className='to-contact';a.dataset.th=1;
 b.before(row);row.append(b,a);b.style.margin='0';
 const fit=()=>{const c=getComputedStyle(b);
  for(const p of PROPS)a.style.setProperty(p,c.getPropertyValue(p),'important');
  Object.assign(a.style,{display:'inline-flex',alignItems:'center',justifyContent:'center',boxSizing:'border-box',textDecoration:'none',minWidth:b.offsetWidth+'px',height:b.offsetHeight+'px'})};
 fit();setTimeout(fit,500);setTimeout(fit,1500);addEventListener('resize',fit);
};
new MutationObserver(add).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['class','hidden','style']});
addEventListener('load',add);add();
})();
