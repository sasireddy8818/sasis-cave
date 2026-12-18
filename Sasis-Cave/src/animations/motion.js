export const reduced=()=>typeof matchMedia!=='undefined'&&matchMedia('(prefers-reduced-motion: reduce)').matches;
export const act=name=>window.dispatchEvent(new CustomEvent('burger',{detail:name}));
export const rise={initial:{opacity:0,y:50},whileInView:{opacity:1,y:0},viewport:{once:true,amount:.15},transition:{duration:.7,ease:[.22,1,.36,1]}};
export const stagger=i=>({...rise,transition:{...rise.transition,delay:Math.min(i,6)*.09}});
// Pointer position (-1..1) shared by every 3D scene, and the walking burger's screen position (used by hearts and speech bubbles).
export const mouse={x:0,y:0};
export const walker={x:0,y:0,top:0,ready:false};
