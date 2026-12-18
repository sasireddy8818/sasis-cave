import {useEffect,useRef,useState} from 'react'; import {motion,useMotionValue,useSpring,useScroll} from 'framer-motion';
import {mouse} from '../animations/motion';
export function Tilt({children,className=''}){
 const cfg={stiffness:200,damping:20},x=useSpring(0,cfg),y=useSpring(0,cfg);
 return <motion.div className={'tilt '+className} style={{rotateX:x,rotateY:y,transformPerspective:800}} whileHover={{scale:1.03}} whileTap={{scale:.99}}
  onPointerMove={e=>{const el=e.currentTarget,r=el.getBoundingClientRect(),px=(e.clientX-r.left)/r.width,py=(e.clientY-r.top)/r.height;
   y.set((px-.5)*14);x.set(-(py-.5)*14);el.style.setProperty('--gx',px*100+'%');el.style.setProperty('--gy',py*100+'%')}}
  onPointerLeave={()=>{x.set(0);y.set(0)}}>{children}</motion.div>}
// Gold ring + warm spotlight that follow the pointer. On touch screens there is no ring; the spotlight follows the finger and taps make a golden ripple.
export function Cursor(){
 const x=useMotionValue(-300),y=useMotionValue(-300),cfg={stiffness:300,damping:28},slow={stiffness:70,damping:20};
 const rx=useSpring(x,cfg),ry=useSpring(y,cfg),sx=useSpring(x,slow),sy=useSpring(y,slow);
 const [hot,setHot]=useState(false),[rip,setRip]=useState([]),[touch,setTouch]=useState(false),[down,setDown]=useState(false),n=useRef(0),t=useRef();
 useEffect(()=>{
  const move=e=>{x.set(e.clientX);y.set(e.clientY);mouse.x=e.clientX/innerWidth*2-1;mouse.y=-(e.clientY/innerHeight*2-1);
   setTouch(e.pointerType==='touch');const h=!!e.target.closest?.('a,button,input,textarea,select,label,.card');setHot(p=>p===h?p:h)};
  const press=e=>{move(e);setDown(true);clearTimeout(t.current);const id=++n.current;setRip(r=>[...r.slice(-4),{id,x:e.clientX,y:e.clientY}]);setTimeout(()=>setRip(r=>r.filter(q=>q.id!==id)),800)};
  const lift=()=>{clearTimeout(t.current);t.current=setTimeout(()=>setDown(false),900)};
  addEventListener('pointermove',move,{passive:true});addEventListener('pointerdown',press,{passive:true});addEventListener('pointerup',lift);addEventListener('pointercancel',lift);
  return()=>{removeEventListener('pointermove',move);removeEventListener('pointerdown',press);removeEventListener('pointerup',lift);removeEventListener('pointercancel',lift);clearTimeout(t.current)}},[]);
 return <><motion.div className={'spot'+(touch&&!down?' off':'')} style={{x:sx,y:sy}} aria-hidden="true"/>
  <motion.div className={'cursor'+(hot?' hot':'')} style={{x:rx,y:ry}} aria-hidden="true"/>
  {rip.map(r=><span key={r.id} className="ripple" style={{left:r.x,top:r.y}} aria-hidden="true"/>)}</>}
export function Progress(){const {scrollYProgress}=useScroll();return <motion.div className="progress" style={{scaleX:scrollYProgress}} aria-hidden="true"/>}
export function Nav({count,openCart}){const [open,set]=useState(false);
 return <motion.nav initial={{y:-90}} animate={{y:0}} transition={{type:'spring',damping:20}} aria-label="Main"><a className="logo" href="#home" onClick={()=>set(false)}>Sasi's Cave <span className="beat">❤️</span></a>
  <div className={open?'links open':'links'}>{['Menu','About','Features','Gallery','Play','Reviews'].map(n=><a key={n} href={'#'+n.toLowerCase()} onClick={()=>set(false)}>{n}</a>)}</div>
  <button className="cart-btn" onClick={openCart}>Cart ({count})</button>
  <button className="menu" aria-expanded={open} onClick={()=>set(!open)}>{open?'Close':'Menu'}</button></motion.nav>}
