import {useEffect,useRef} from 'react'; import {motion,useScroll,useSpring,useTransform,useVelocity} from 'framer-motion'; import {reduced} from '../animations/motion';
function Motes(){
 const ref=useRef();
 useEffect(()=>{
  const c=ref.current,ctx=c.getContext('2d');let w,h,raf;const still=reduced(),N=innerWidth<700?22:38;
  const sp=document.createElement('canvas');sp.width=sp.height=32;const sg=sp.getContext('2d'),gr=sg.createRadialGradient(16,16,0,16,16,16);
  gr.addColorStop(0,'rgba(255,228,150,1)');gr.addColorStop(.35,'rgba(255,190,70,.5)');gr.addColorStop(1,'rgba(255,170,40,0)');sg.fillStyle=gr;sg.fillRect(0,0,32,32);
  const fit=()=>{w=c.width=innerWidth;h=c.height=innerHeight};fit();
  const P=Array.from({length:N},()=>({x:Math.random()*w,y:Math.random()*h,z:.3+Math.random()*.9,s:5+Math.random()*12,ph:Math.random()*6.28}));
  let ly=scrollY;
  const draw=t=>{if(!still)raf=requestAnimationFrame(draw);const dy=scrollY-ly;ly=scrollY;ctx.clearRect(0,0,w,h);
   for(const q of P){if(!still){q.y-=.15*q.z+dy*.25*q.z;q.x+=Math.sin(t/2000+q.ph)*.15}
    if(q.y<-20)q.y=h+20;if(q.y>h+20)q.y=-20;if(q.x<-20)q.x=w+20;if(q.x>w+20)q.x=-20;
    ctx.globalAlpha=.25+.35*Math.sin(t/900+q.ph)**2;ctx.drawImage(sp,q.x-q.s,q.y-q.s,q.s*2,q.s*2)}};
  draw(0);addEventListener('resize',fit);
  return()=>{cancelAnimationFrame(raf);removeEventListener('resize',fit)}},[]);
 return <canvas ref={ref} className="motes"/>}
// Golden light that reacts to scroll: drifting glows, beams that sway with scroll direction, rising motes and a progress line.
export default function Lighting(){
 const {scrollY,scrollYProgress}=useScroll(),p=useSpring(scrollYProgress,{stiffness:60,damping:20,mass:.6}),vel=useSpring(useVelocity(scrollY),{stiffness:80,damping:25});
 useEffect(()=>scrollYProgress.on('change',v=>document.documentElement.style.setProperty('--sp',v.toFixed(3))),[scrollYProgress]);
 const o1x=useTransform(p,[0,1],['-10vw','80vw']),o1y=useTransform(p,[0,1],['0vh','90vh']),o2x=useTransform(p,[0,1],['85vw','5vw']),o2y=useTransform(p,[0,1],['80vh','10vh']);
 const beam=(base,k)=>useTransform([p,vel],([a,b])=>base+a*k+b/2500*10);
 const r1=beam(-20,14),r2=beam(14,-10),r3=beam(-6,8),glow=useTransform(vel,v=>.1+Math.min(Math.abs(v)/3000,1)*.14);
 return <div className="lighting" aria-hidden="true">
  <motion.i className="orb" style={{x:o1x,y:o1y}}/><motion.i className="orb two" style={{x:o2x,y:o2y}}/>
  <motion.i className="beam" style={{left:'12%',rotate:r1,opacity:glow}}/><motion.i className="beam" style={{left:'48%',rotate:r2,opacity:glow}}/><motion.i className="beam" style={{left:'80%',rotate:r3,opacity:glow}}/>
  <Motes/></div>}
