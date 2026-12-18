import {useRef,useState,useEffect} from 'react'; import {Canvas,useFrame} from '@react-three/fiber';
import {Model} from '../characters/Burger'; import {reduced,mouse} from '../animations/motion';
export const Lights=()=><><hemisphereLight args={['#ffe7b8','#8a4a20',1.6]}/><directionalLight position={[3,5,6]} intensity={2.2} color="#ffd9a0"/><pointLight position={[-3,2,4]} intensity={12} color="#ffb347"/></>;
const T=({c,p,r,children})=><mesh position={p} rotation={r}>{children}<meshStandardMaterial color={c} roughness={.5}/></mesh>;
const Fries=()=><group><T c="#c9501c" p={[0,-.6,0]}><cylinderGeometry args={[.8,.55,1.2,4]}/></T>
 {Array.from({length:16},(_,i)=><T key={i} c="#f6b93b" p={[(i%4-1.5)*.22,.35+(i*7%5)*.08,((i/4|0)-1.5)*.2]} r={[0,0,(1.5-i%4)*.1]}><boxGeometry args={[.14,1.2,.14]}/></T>)}</group>;
const Shake=()=><group><T c="#b9773f" p={[0,-.4,0]}><cylinderGeometry args={[.7,.5,1.6,32]}/></T>
 {[0,1,2].map(i=><T key={i} c="#fff0d2" p={[0,.45+i*.25,0]} r={[Math.PI/2,0,0]}><torusGeometry args={[.5-i*.17,.18,12,32]}/></T>)}
 <T c="#d9481f" p={[.25,1.2,0]} r={[0,0,-.3]}><cylinderGeometry args={[.07,.07,1.3]}/></T></group>;
const Donut=()=><group rotation={[-.6,0,0]}><T c="#d98c3c"><torusGeometry args={[.9,.45,24,48]}/></T><T c="#5c2c15" p={[0,0,.16]}><torusGeometry args={[.9,.36,24,48]}/></T>
 {Array.from({length:22},(_,i)=><T key={i} c={i%2?'#ffc233':'#fff0d2'} p={[Math.cos(i)*(.75+i%3*.14),Math.sin(i)*(.75+i%3*.14),.52]} r={[0,0,i*2]}><capsuleGeometry args={[.03,.1]}/></T>)}</group>;
const kinds={burger:<Model/>,fries:<Fries/>,shake:<Shake/>,donut:<Donut/>};
function Float({children,scale}){const g=useRef();
 useFrame(({clock})=>{if(reduced())return;const t=clock.elapsedTime;
  g.current.position.y=Math.sin(t*1.5)*.12;
  g.current.rotation.y+=(mouse.x*.9+Math.sin(t*.6)*.35-g.current.rotation.y)*.06;
  g.current.rotation.x+=(.15-mouse.y*.35-g.current.rotation.x)*.06});
 return <group ref={g} scale={scale}>{children}</group>}
export default function Stage({kind,scale=1,className=''}){
 const box=useRef(),[on,set]=useState(false);
 useEffect(()=>{const o=new IntersectionObserver(([e])=>set(e.isIntersecting));o.observe(box.current);return()=>o.disconnect()},[]);
 return <div ref={box} className={'stage '+className} role="img" aria-label={'3D '+kind}>
  {on&&<Canvas dpr={[1,1.5]} camera={{position:[0,0,6],fov:35}}><Lights/><Float scale={scale}>{kinds[kind]}</Float></Canvas>}</div>}
