import {useEffect,useState} from 'react'; import {AnimatePresence,motion} from 'framer-motion'; import {walker} from '../animations/motion';
const SAY={wave:'Hi there! 👋',jump:'Boing!',spin:'Wheee!',hearts:'Love you too! ❤️'},E=['❤️','🧡','💛','💖'];let n=0;
// Speech bubble and hearts shown around the 3D burger when a trick is triggered.
export default function Reactions(){
 const [items,set]=useState([]);
 useEffect(()=>{const on=e=>{const k=e.detail;if(!SAY[k])return;const id=++n,x=walker.ready?walker.x:innerWidth/2,y=walker.ready?walker.y:innerHeight-90,top=walker.ready?walker.top:innerHeight-170;
   const hearts=k==='hearts'?Array.from({length:14},(_,i)=>{const a=i/14*Math.PI*2+Math.random()*.4,r=50+Math.random()*45;return{i,e:E[i%4],dx:Math.cos(a)*r,dy:Math.sin(a)*r*.7-20,rot:(Math.random()-.5)*50,d:i*.05}}):[];
   set(c=>[...c.slice(-3),{id,k,x,y,top,hearts}]);setTimeout(()=>set(c=>c.filter(q=>q.id!==id)),2600)};
  addEventListener('burger',on);return()=>removeEventListener('burger',on)},[]);
 return <div className="fx" aria-hidden="true"><AnimatePresence>{items.map(it=><motion.div key={it.id} exit={{opacity:0}}>
  <motion.span className="bubble" style={{left:Math.max(80,Math.min(innerWidth-80,it.x)),top:Math.max(70,it.top)}} initial={{opacity:0,scale:.5,y:10}} animate={{opacity:[0,1,1,0],scale:[.5,1.1,1,1],y:0}} transition={{duration:2.2,times:[0,.12,.8,1]}}>{SAY[it.k]}</motion.span>
  {it.hearts.map(h=><motion.span key={h.i} className="heart" style={{left:it.x,top:it.y}} initial={{opacity:0,scale:0,x:0,y:0}}
   animate={{opacity:[0,1,1,0],scale:[0,1.3,1,.8],x:[0,h.dx,h.dx*1.15],y:[0,h.dy,h.dy-110],rotate:[0,h.rot]}} transition={{duration:2,delay:h.d,ease:'easeOut'}}>{h.e}</motion.span>)}
 </motion.div>)}</AnimatePresence></div>}
