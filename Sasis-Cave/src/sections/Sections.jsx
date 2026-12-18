import {useState} from 'react'; import {motion,useScroll,useTransform} from 'framer-motion';
import Stage from '../components/Scene'; import {Tilt} from '../components/UI'; import {act,rise,stagger} from '../animations/motion';
export function Hero(){const {scrollY}=useScroll(),y=useTransform(scrollY,[0,700],[0,120]),b=useTransform(scrollY,[0,700],[0,-100]);
 return <header id="home" className="hero"><motion.div className="blob" style={{y:b}}/>
  <motion.div {...rise}><h1>Step into the cave. Eat something golden.</h1><p>Smash burgers, cheesy pizza, creamy pasta, thick shakes and fresh donuts, cooked when you order and delivered warm. Say hi to Bun, our walking burger.</p>
  <a className="btn" href="#menu">Order now</a> <button className="btn ghost" onClick={()=>act('wave')}>Wave at Bun</button></motion.div>
  <motion.div style={{y}}><Stage kind="burger" scale={1.25} className="big"/></motion.div></header>}
export const About=()=><section id="about" className="about"><motion.div {...rise}><Stage kind="donut"/></motion.div>
 <motion.div {...rise}><h2>A small kitchen with a warm glow</h2><p>Sasi's Cave is built around one rule: cook it when you order it. Patties are smashed on a hot griddle, sauces are stirred by hand, and dessert is never an afterthought.</p><p>Pull up a seat, scroll slowly and watch the lights warm up as you go.</p></motion.div></section>;
export const Features=()=><section id="features" className="features"><h2>Why people come back</h2><div className="grid">
 {[['Smashed to order','Thin edges, deep crust, juicy middle.'],['Baked fresh','Soft buns, pizza dough and donuts, baked in small batches.'],['Golden fries','Cut thick and fried twice for crunch.']].map(([t,d],i)=>
 <motion.div key={t} {...stagger(i)}><Tilt className="card"><h3>{t}</h3><p>{d}</p></Tilt></motion.div>)}</div></section>;
export const Gallery=()=><section id="gallery" className="gallery"><h2>Fresh off the counter</h2><p>Move your pointer over a dish, or drag a finger across it, to turn it.</p><div className="grid">
 {[['fries','Sunny fries','Cut thick, fried twice, salted while hot.'],['shake','Caramel shake','Cold, thick and swirled with caramel.'],['donut','Cocoa donut','Glazed, then finished with sprinkles.']].map(([k,n,d],i)=>
 <motion.div key={k} {...stagger(i)}><Tilt className="card dark"><Stage kind={k}/><h3>{n}</h3><p>{d}</p></Tilt></motion.div>)}</div></section>;
const TRICKS=[['wave','👋 Wave','Bun says hello!'],['jump','⬆️ Jump','Boing!'],['spin','🌀 Spin','Round and round!'],['hearts','❤️ Hearts','Bun sends the love!']];
export function Play(){const [msg,set]=useState('Pick a trick and watch Bun at the bottom of your screen.'),[on,setOn]=useState('');
 const go=(k,m)=>{act(k);set(m);setOn(k);setTimeout(()=>setOn(o=>o===k?'':o),1500)};
 return <section id="play" className="play"><motion.div {...rise}><h2>Boss the burger around</h2><p aria-live="polite">{msg}</p>
  <div className="actions">{TRICKS.map(([k,l,m])=><motion.button key={k} className={'btn'+(on===k?' fire':'')} whileHover={{y:-6,rotate:-3}} whileTap={{scale:.9}} onClick={()=>go(k,m)}>{l}</motion.button>)}</div></motion.div></section>}
export const Footer=()=><footer><p>Sasi's Cave ❤️ Made warm, served with a wave.</p><a href="#home">Back to top</a></footer>;
