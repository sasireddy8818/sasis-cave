import {Menu,Cart,useCart} from './sections/Order';
import {useCallback,useEffect,useState} from 'react'; import {Canvas} from '@react-three/fiber'; import {MotionConfig,AnimatePresence,motion} from 'framer-motion';
import Walker from './characters/Burger'; import Stage,{Lights} from './components/Scene'; import {Nav,Cursor,Progress} from './components/UI';
import Lighting from './components/Lighting'; import Reactions from './components/Reactions';
import {Hero,About,Features,Gallery,Play,Footer} from './sections/Sections'; import Reviews from './sections/Reviews';
// Sections glow gently as they pass through the middle of the screen (works scrolling down and up).
function useSectionLight(ready){useEffect(()=>{if(!ready)return;
 const o=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('lit',e.isIntersecting)),{rootMargin:'-30% 0px -30% 0px'});
 document.querySelectorAll('main>section,main>header').forEach(el=>o.observe(el));return()=>o.disconnect()},[ready])}
export default function App(){const [loading,set]=useState(true),[open,setOpen]=useState(false),shop=useCart(),close=useCallback(()=>setOpen(false),[]);
 useEffect(()=>{const t=setTimeout(()=>set(false),1600);return()=>clearTimeout(t)},[]);
 useSectionLight(!loading);
 return <MotionConfig reducedMotion="user">
  <AnimatePresence>{loading&&<motion.div className="loader" exit={{opacity:0,scale:1.1}}><Stage kind="burger"/><p>Lighting the cave…</p><div className="bar"><i/></div></motion.div>}</AnimatePresence>
  <Progress/><Lighting/><Nav count={shop.count} openCart={()=>setOpen(true)}/>
  <main><Hero/><Menu shop={shop}/><About/><Features/><Gallery/><Play/><Reviews/></main><Footer/>
  <div className="walker" aria-hidden="true"><Canvas orthographic dpr={[1,1.5]} camera={{position:[0,0,500],far:2000}} style={{pointerEvents:'none'}}><Lights/><Walker/></Canvas></div>
  <Reactions/><Cart shop={shop} open={open} close={close}/><Cursor/></MotionConfig>}
