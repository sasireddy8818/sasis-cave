import {useCallback,useEffect,useState} from 'react'; import {STEPS} from '../../shared/menu';
export default function Admin(){
 const [key,setKey]=useState(''),[orders,setOrders]=useState(null),[menu,setMenu]=useState([]),[reviews,setReviews]=useState([]),[err,setErr]=useState('');
 const call=useCallback(async(url,body,method)=>{const r=await fetch(url,{method:method||(body?'PATCH':'GET'),headers:{'x-admin-key':key,'Content-Type':'application/json'},body:body&&JSON.stringify(body)});
  const d=await r.json();if(!r.ok)throw new Error(d.error);return d},[key]);
 const load=useCallback(async()=>{try{setOrders(await call('/api/admin/orders'));setMenu(await call('/api/menu'));setReviews(await call('/api/reviews'));setErr('')}catch(e){setErr(e.message)}},[call]);
 const patch=async(url,body,method)=>{try{await call(url,body,method);load()}catch(e){setErr(e.message)}};
 useEffect(()=>{if(!orders)return;const t=setInterval(load,5000);return()=>clearInterval(t)},[!!orders,load]);
 if(!orders)return <section><h2>Kitchen</h2><form onSubmit={e=>{e.preventDefault();load()}}><label>Passcode<input type="password" value={key} onChange={e=>setKey(e.target.value)}/></label><button className="btn">Open kitchen</button><p>{err}</p></form></section>;
 return <section><h2>Orders</h2><p>{err||'Updates every 5 seconds.'}</p>{!orders.length&&<p>No orders yet.</p>}
  <div className="menu-grid">{orders.map(o=><div className="card" key={o.id}><h3>{o.name}, {'₹'+o.total}</h3>
   <p>{new Date(o.at).toLocaleString()}<br/><a href={'tel:'+o.phone}>{o.phone}</a><br/>{o.address}, {o.pin}</p>
   <p>{o.lines.map(l=>`${l.qty} × ${l.name}`).join(', ')}</p>
   <select aria-label="Status" value={o.step} disabled={o.cancelled} onChange={e=>patch('/api/admin/orders/'+o.id,{step:+e.target.value})}>{STEPS.map((s,i)=><option key={s} value={i}>{s}</option>)}</select>
   <button className="chip" onClick={()=>patch('/api/admin/orders/'+o.id,{cancelled:!o.cancelled})}>{o.cancelled?'Restore':'Cancel order'}</button></div>)}</div>
  <h2>Menu</h2>{menu.map(m=><p className="row" key={m.id}><span>{m.name}</span><label>Price ₹<input type="number" min="1" defaultValue={m.price} onBlur={e=>+e.target.value!==m.price&&patch('/api/admin/menu/'+m.id,{price:+e.target.value})}/></label>
   <button className="chip" onClick={()=>patch('/api/admin/menu/'+m.id,{available:!m.available})}>{m.available?'Mark sold out':'Mark available'}</button></p>)}
  <h2>Reviews</h2>{!reviews.length&&<p>No reviews yet.</p>}{reviews.map(r=><p className="row" key={r.id}><span>{'★'.repeat(r.rating)} {r.name}: {r.comment}</span>
   <button className="chip" onClick={()=>patch('/api/admin/reviews/'+r.id,{}, 'DELETE')}>Delete</button></p>)}</section>;
}
