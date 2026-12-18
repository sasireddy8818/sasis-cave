import {MENU,STEPS,photo,fee as feeFor} from '../../shared/menu';
import {useEffect,useState} from 'react'; import {motion,AnimatePresence} from 'framer-motion';
import {Tilt} from '../components/UI'; import {act} from '../animations/motion';

const CATS=[['all','All'],['burger','Burgers'],['pizza','Pizza'],['pasta','Pasta'],['fries','Fries'],['snack','Snacks'],['shake','Shakes'],['donut','Donuts'],['cafe','Cafe & desserts']];
const EMOJI={burger:'🍔',pizza:'🍕',pasta:'🍝',fries:'🍟',snack:'🌮',shake:'🥤',donut:'🍩',cafe:'🥞'};
export const money=n=>'₹'+n;

export function useCart(){
 const [cart,set]=useState(()=>{try{return JSON.parse(localStorage.getItem('cave-cart')||localStorage.getItem('bun-cart'))||{}}catch{return {}}});
 useEffect(()=>{try{localStorage.setItem('cave-cart',JSON.stringify(cart))}catch{}},[cart]);
 const [menu,setMenu]=useState(MENU);
 useEffect(()=>{const f=()=>fetch('/api/menu').then(r=>r.ok?r.json():Promise.reject()).then(setMenu).catch(()=>{});f();const t=setInterval(f,15000);return()=>clearInterval(t)},[]);
 const change=(id,d)=>set(c=>{const n={...c,[id]:(c[id]||0)+d};if(n[id]<=0)delete n[id];return n});
 const lines=menu.filter(m=>cart[m.id]).map(m=>({...m,qty:cart[m.id]}));
 const sub=lines.reduce((s,l)=>s+l.price*l.qty,0), fee=feeFor(sub);
 return {menu,cart,change,lines,sub,fee,total:sub+fee,count:lines.reduce((s,l)=>s+l.qty,0),clear:()=>set({})};
}

function Qty({qty,id,name,change}){
 return qty?<div className="qty"><button aria-label={'Remove one '+name} onClick={()=>change(id,-1)}>−</button><b>{qty}</b><button aria-label={'Add one '+name} onClick={()=>change(id,1)}>+</button></div>
  :<button className="btn" onClick={()=>{change(id,1);act('jump')}}>Add</button>;
}

function Photo({m}){
 const [st,set]=useState('load');
 return <div className={'photo '+st}>{st!=='err'&&<img src={photo(m.img,640)} srcSet={`${photo(m.img,400)} 400w, ${photo(m.img,640)} 640w, ${photo(m.img,900)} 900w`} sizes="(max-width:520px) 92vw, (max-width:1000px) 45vw, 260px"
  alt={m.name} width="640" height="480" loading="lazy" decoding="async" onLoad={()=>set('ok')} onError={()=>set('err')}/>}
  {st==='err'&&<div className="nophoto" role="img" aria-label={m.name}><span>{EMOJI[m.kind]||'🍽️'}</span><small>Photo unavailable</small></div>}
  <span className={'vm '+(m.veg?'v':'n')}><i/>{m.veg?'Veg':'Non-veg'}</span></div>;
}

export function Menu({shop}){
 const [cat,setCat]=useState('all'),[q,setQ]=useState(''),[veg,setVeg]=useState(false);
 const items=shop.menu.filter(m=>(cat==='all'||m.kind===cat)&&(!veg||m.veg)&&m.name.toLowerCase().includes(q.trim().toLowerCase()));
 return <section id="menu" className="menu-sec"><h2>Order your food</h2><p>Free delivery on orders of {money(399)} or more.</p>
  <div className="filters"><div className="cats" role="group" aria-label="Categories">{CATS.map(([k,l])=><button key={k} className={'chip'+(cat===k?' on':'')} aria-pressed={cat===k} onClick={()=>setCat(k)}>{l}</button>)}</div>
   <div className="tools"><input type="search" placeholder="Search dishes" aria-label="Search dishes" value={q} onChange={e=>setQ(e.target.value)}/>
   <label className="veg"><input type="checkbox" checked={veg} onChange={e=>setVeg(e.target.checked)}/> Veg only</label>
   <span className="count" aria-live="polite">{items.length} {items.length===1?'dish':'dishes'}</span></div></div>
  {items.length===0&&<p>No dishes match. Clear the search or choose All.</p>}
  <div className="menu-grid">{items.map(m=><Tilt key={m.id} className="card dish"><Photo m={m}/>
   <div className="body"><h3>{m.name}</h3><div className="row"><b className="price">{money(m.price)}</b>{m.available?<Qty qty={shop.cart[m.id]} id={m.id} name={m.name} change={shop.change}/>:<em>Sold out</em>}</div></div></Tilt>)}</div></section>;
}

function Track({id,reset}){
 const [o,set]=useState(null),[err,setErr]=useState('');
 useEffect(()=>{const f=()=>fetch('/api/orders/'+id).then(r=>r.ok?r.json():Promise.reject()).then(d=>{set(d);setErr('')}).catch(()=>setErr('Cannot reach the shop. Retrying…'));f();const t=setInterval(f,4000);return()=>clearInterval(t)},[id]);
 const step=o?.step||0;
 return <div><h3>Order {id.slice(0,8)}</h3><p aria-live="polite">{err||(!o?'Loading…':o.cancelled?'This order was cancelled.':`${STEPS[step]}. Pay ₹${o.total} in cash on delivery.`)}</p>
  <div className="road"><motion.span animate={{left:`${step/3*88}%`}}>🛵</motion.span></div>
  <ol>{STEPS.map((x,i)=><li key={x} className={i<=step?'done':''}>{x}</li>)}</ol><button className="btn" onClick={reset}>Start a new order</button></div>;
}

export function Cart({shop,open,close}){
 const [id,setId]=useState(()=>{try{return localStorage.getItem('cave-order')||localStorage.getItem('bun-order')}catch{return null}});
 const [view,setView]=useState(id?'track':'cart'),[err,setErr]=useState(''),[busy,setBusy]=useState(false);
 const remember=v=>{setId(v);try{v?localStorage.setItem('cave-order',v):(localStorage.removeItem('cave-order'),localStorage.removeItem('bun-order'))}catch{}};
 useEffect(()=>{const f=e=>e.key==='Escape'&&close();addEventListener('keydown',f);return()=>removeEventListener('keydown',f)},[close]);
 const place=async e=>{e.preventDefault();setBusy(true);setErr('');
  const body={...Object.fromEntries(new FormData(e.target)),items:shop.lines.map(l=>({id:l.id,qty:l.qty}))};
  try{const r=await fetch('/api/orders',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});const d=await r.json();
   if(!r.ok)throw new Error(d.error);remember(d.id);shop.clear();setView('track');act('jump')}
  catch(x){setErr(x.message||'Order not sent. Try again.')}finally{setBusy(false)}};
 return <AnimatePresence>{open&&<><motion.div className="shade" onClick={close} initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}/>
  <motion.aside className="drawer" role="dialog" aria-label="Your order" initial={{x:'100%'}} animate={{x:0}} exit={{x:'100%'}}>
   <div className="row"><h2>Your order</h2><button className="chip" onClick={close}>Close</button></div>
   {view==='track'?<Track id={id} reset={()=>{remember(null);setView('cart');close()}}/>:!shop.count?<p>Your cart is empty. Add a dish from the menu.</p>:<>
    {shop.lines.map(l=><div className="row line" key={l.id}><span className="lname">{l.img&&<img src={photo(l.img,120)} alt="" width="52" height="52" loading="lazy" onError={e=>{e.currentTarget.style.display='none'}}/>}<span>{l.name}<br/><b>{money(l.price*l.qty)}</b></span></span><Qty qty={l.qty} id={l.id} name={l.name} change={shop.change}/></div>)}
    <p>Items {money(shop.sub)}<br/>Delivery {shop.fee?money(shop.fee):'Free'}<br/><b>Total {money(shop.total)}</b></p>
    {view==='cart'?<button className="btn" onClick={()=>setView('pay')}>Go to checkout</button>:
    <form onSubmit={place}><label>Name<input name="name" required maxLength="60" autoComplete="name"/></label>
     <label>Mobile number<input name="phone" required type="tel" pattern="[6-9][0-9]{9}" title="10-digit mobile number" autoComplete="tel-national"/></label>
     <label>Delivery address<textarea name="address" required maxLength="300" rows="3" autoComplete="street-address"/></label>
     <label>PIN code<input name="pin" required inputMode="numeric" pattern="[1-9][0-9]{5}" title="6-digit PIN code"/></label>
     <p role="alert">{err}</p><button className="btn" disabled={busy}>Place order (cash on delivery)</button></form>}</>}
  </motion.aside></>}</AnimatePresence>;
}
