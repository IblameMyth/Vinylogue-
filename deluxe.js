/* turn the cranks in circles (other controls are handled in retro.js) */
(()=>{
const T=THREE,M=window.RM;if(!M)return;
const el=R.domElement,vol=$('vol'),rc=new T.Raycaster(),p=new T.Vector2();el.style.touchAction='none';
const shown=o=>{for(;o;o=o.parent)if(!o.visible)return false;return true};
let turn=null;
addEventListener('pointerdown',e=>{if(e.target!==el)return;const r=el.getBoundingClientRect();
 p.set((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2);S.updateMatrixWorld();rc.setFromCamera(p,C);
 const k=M.vols.find(o=>o.userData.crank&&shown(o)&&rc.intersectObject(o,true).length);if(!k)return;
 e.stopPropagation();el.setPointerCapture(e.pointerId);
 const w=k.parent.getWorldPosition(new T.Vector3()),face=new T.Vector3(0,0,1).applyQuaternion(k.parent.getWorldQuaternion(new T.Quaternion())).dot(C.getWorldPosition(new T.Vector3()).sub(w).normalize());
 w.project(C);const cx=r.left+(w.x+1)/2*r.width,cy=r.top+(1-w.y)/2*r.height;
 /* seen nearly edge-on a circle is unreadable, so use a straight drag */
 turn={x:e.clientX,y:e.clientY,cx,cy,ring:Math.abs(face)>.35&&Math.sign(face),a:Math.atan2(e.clientY-cy,e.clientX-cx)}},true);
addEventListener('pointermove',e=>{if(!turn)return;e.stopPropagation();let d;
 if(turn.ring){const a=Math.atan2(e.clientY-turn.cy,e.clientX-turn.cx);d=turn.ring*Math.atan2(Math.sin(a-turn.a),Math.cos(a-turn.a))/4.7;turn.a=a}
 else{d=(e.clientX-turn.x-e.clientY+turn.y)/180;turn.x=e.clientX;turn.y=e.clientY}
 vol.value=Math.max(0,Math.min(1,+vol.value+d));vol.dispatchEvent(new Event('input'));toast('Volume '+Math.round(vol.value*100)+'%')},true);
for(const n of['pointerup','pointercancel'])addEventListener(n,e=>{if(turn){e.stopPropagation();turn=null}},true);
})();
