import {useRef,useEffect} from 'react'; import {useFrame,useThree} from '@react-three/fiber';
import {reduced,walker} from '../animations/motion';
const M=({c,r=.65,...p})=><mesh {...p}>{p.children}<meshStandardMaterial color={c} roughness={r}/></mesh>;
const Disc=({y,r,h,c,s=40})=><M c={c} position={[0,y,0]}><cylinderGeometry args={[r,r,h,s]}/></M>;
const Ball=({p,s,c})=><M c={c} position={p} scale={s} r={.35}><sphereGeometry args={[1,20,16]}/></M>;
export function Model({refs={}}){
 const limb=(k,x,y,len,hand)=><group ref={refs[k]} position={[x,y,0]}>
  <M c="#7a3f1d" position={[0,-len/2,0]}><capsuleGeometry args={[.07,len,4,10]}/></M>
  <Ball p={[0,-len-.05,hand?0:.08]} s={hand?[.16,.16,.16]:[.2,.12,.28]} c={hand?'#fff3da':'#4a2512'}/></group>;
 return <group>
  <M c="#e39a45" position={[0,.45,0]} scale={[1,.72,1]}><sphereGeometry args={[1,40,24,0,Math.PI*2,0,Math.PI/2]}/></M>
  <Disc y={.42} r={1} h={.08} c="#f2c077"/>
  {[[0,1.17,0],[.4,1.07,.2],[-.45,1.04,.1],[.15,1.05,-.45],[-.2,1.11,.3]].map((p,i)=><Ball key={i} p={p} s={[.08,.04,.05]} c="#fff0c9"/>)}
  <Disc y={.31} r={1.1} h={.1} c="#8fa83a" s={11}/><Disc y={.2} r={1.02} h={.1} c="#d9481f"/>
  <M c="#ffc233" position={[0,.11,0]} rotation={[0,Math.PI/4,0]}><boxGeometry args={[1.55,.07,1.55]}/></M>
  <Disc y={-.07} r={1.03} h={.28} c="#5c2c15"/><Disc y={-.38} r={.97} h={.32} c="#d98c3c"/>
  <group ref={refs.eyes} position={[0,.73,.9]}>{[-.3,.3].map(x=><group key={x} position={[x,0,0]}>
   <Ball p={[0,0,0]} s={[.14,.17,.1]} c="#2b1409"/><Ball p={[.05,.06,.09]} s={[.045,.045,.03]} c="#ffffff"/></group>)}</group>
  <M c="#7a2a12" position={[0,.55,1]} rotation={[0,0,Math.PI]}><torusGeometry args={[.17,.04,8,24,Math.PI]}/></M>
  {[-.55,.55].map(x=><Ball key={x} p={[x,.56,.83]} s={[.12,.07,.05]} c="#e8663d"/>)}
  {limb('al',-1.05,.15,.5,true)}{limb('ar',1.05,.15,.5,true)}{limb('ll',-.4,-.55,.35)}{limb('lr',.4,-.55,.35)}
 </group>}
const DUR={wave:2.4,jump:1.5,spin:1.3,hearts:2.6},ease=p=>p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2,lerp=(a,b,k)=>a+(b-a)*k;
export default function Walker(){
 const g=useRef(),refs={al:useRef(),ar:useRef(),ll:useRef(),lr:useRef(),eyes:useRef()};
 const {size}=useThree(), s=useRef({x:null,goal:0,mode:'walk',start:0,pending:null,next:4,face:0});
 const range=()=>Math.max(0,size.width/2-55), pick=()=>{s.current.goal=(Math.random()*2-1)*range()};
 useEffect(()=>{
  const on=e=>{if(DUR[e.detail])s.current.pending=e.detail};
  let last=0; const scroll=()=>{const i=Math.floor((scrollY+innerHeight/2)/innerHeight);
   if(i!==last){last=i;if(s.current.mode==='walk')s.current.goal=(i%2?-1:1)*range()}};
  addEventListener('burger',on);addEventListener('scroll',scroll,{passive:true});
  return()=>{removeEventListener('burger',on);removeEventListener('scroll',scroll)}},[size.width]);
 useFrame(({clock},d)=>{
  const t=clock.elapsedTime,a=s.current,still=reduced(),m=range(),k=size.width<700?26:36;
  if(a.x===null){a.x=m;pick()}
  if(a.pending){a.mode=a.pending;a.start=t;a.pending=null}   // buttons always work, even with reduced motion
  let p=0;
  if(a.mode!=='walk'){p=(t-a.start)/DUR[a.mode];if(p>=1){a.mode='walk';p=0;a.next=t+6+Math.random()*4;pick()}}
  if(!still&&a.mode==='walk'&&t>a.next){a.mode=['wave','jump','spin'][Math.random()*3|0];a.start=t;p=0}
  const dx=Math.max(-m,Math.min(m,a.goal))-a.x, walking=!still&&a.mode==='walk';
  if(walking){a.x+=Math.sign(dx)*Math.min(Math.abs(dx),Math.min(d,.05)*(70+Math.min(Math.abs(dx),300)*.5));if(Math.abs(dx)<3)pick()}
  const step=walking?Math.sin(t*10):0;
  let lift=Math.abs(step)*5,sx=1,sy=1,spin=0,tilt=step*.07,wave=0,up=0,squint=1,pulse=1;
  if(a.mode==='jump'){const h=Math.abs(Math.sin(p*Math.PI*2)),st=1+(h-.45)*.22;lift+=h*k*1.9;sy=st;sx=1/Math.sqrt(st);up=1}
  else if(a.mode==='spin'){spin=ease(p)*Math.PI*2;lift+=Math.sin(p*Math.PI)*k*.5;up=.6}
  else if(a.mode==='wave'){wave=Math.min(1,Math.sin(p*Math.PI)*4);tilt=Math.sin(t*6)*.04*wave}
  else if(a.mode==='hearts'){const e=Math.min(1,Math.sin(p*Math.PI)*4);lift+=Math.abs(Math.sin(t*7))*k*.25*e;tilt=Math.sin(t*7)*.1*e;pulse=1+Math.sin(t*14)*.04*e;squint=1-.55*e;up=1.3*e}
  const gy=-size.height/2+k*1.25+8+lift;
  g.current.scale.set(k*sx*pulse,k*sy*pulse,k*sx*pulse);
  g.current.position.set(a.x,gy,0);
  a.face+=((walking?Math.sign(dx)*.6:0)-a.face)*.1;
  g.current.rotation.set(.08,a.face+spin,tilt);
  refs.ll.current.rotation.x=step*.8;refs.lr.current.rotation.x=-step*.8;
  refs.al.current.rotation.set(-step*.6,0,-.5-up*1.8);
  refs.ar.current.rotation.set(step*.6,0,lerp(.5+up*1.8,2.5+Math.sin(t*12)*.4,wave));
  refs.eyes.current.scale.y=(t%3.5<.13?.1:1)*squint;
  // Screen position for the hearts and speech bubble overlay (strip is pinned to the bottom of the viewport).
  const pageY=y=>innerHeight-size.height/2-y;
  walker.x=size.width/2+a.x;walker.y=pageY(gy+k*.35);walker.top=pageY(gy+k*1.4);walker.ready=true;
 });
 return <group ref={g}><Model refs={refs}/></group>}
