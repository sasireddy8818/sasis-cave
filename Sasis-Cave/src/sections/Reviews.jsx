import {useEffect,useMemo,useState} from 'react'; import {AnimatePresence,motion} from 'framer-motion'; import {act,rise} from '../animations/motion';
const LS='cave-reviews', readLocal=()=>{try{return JSON.parse(localStorage.getItem(LS))||[]}catch{return []}};
const Stars=({n,big})=><span className={'stars-ro'+(big?' big':'')} role="img" aria-label={n+' out of 5 stars'}>{[1,2,3,4,5].map(i=><span key={i} className={i<=Math.round(n)?'on':''}>★</span>)}</span>;
const NOTE={server:"Reviews are saved on the Sasi's Cave server and every visitor can see them.",
 local:"The review server can't be reached, so reviews are saved only in this browser (localStorage). Other visitors won't see them.",check:'Checking where reviews can be saved…'};
export default function Reviews(){
 const [list,setList]=useState([]),[mode,setMode]=useState('check'),[rating,setRating]=useState(0),[hover,setHover]=useState(0),[name,setName]=useState(''),[text,setText]=useState('');
 const [msg,setMsg]=useState(''),[busy,setBusy]=useState(false),[all,setAll]=useState(false);
 useEffect(()=>{fetch('/api/reviews').then(r=>r.ok?r.json():Promise.reject()).then(d=>{if(!Array.isArray(d))throw 0;setList(d);setMode('server')}).catch(()=>{setList(readLocal());setMode('local')})},[]);
 const avg=useMemo(()=>list.length?list.reduce((s,r)=>s+r.rating,0)/list.length:0,[list]);
 const submit=async e=>{e.preventDefault();setMsg('');
  const body={name:name.trim(),rating,comment:text.trim()};
  if(!rating)return setMsg('Choose a star rating first.');
  if(!body.name)return setMsg('Enter your name.');
  if(body.comment.length<3)return setMsg('Write a short review (at least 3 characters).');
  setBusy(true);let saved=null,where=mode;
  try{if(mode==='server'){const r=await fetch('/api/reviews',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
    const d=await r.json().catch(()=>({}));if(!r.ok){setMsg(d.error||'Review not sent. Try again.');setBusy(false);return}saved=d}}
  catch{where='local';setMode('local')}
  if(!saved){saved={id:Date.now()+'-'+Math.random().toString(36).slice(2,8),at:new Date().toISOString(),...body};
   try{localStorage.setItem(LS,JSON.stringify([saved,...readLocal()].slice(0,100)))}catch{setMsg('This browser blocked storage, so the review could not be saved.');setBusy(false);return}where='local'}
  setList(l=>[saved,...l]);setRating(0);setName('');setText('');setBusy(false);act('hearts');
  setMsg(where==='server'?"Thank you! Your review is saved on the Sasi's Cave server.":'Thank you! Saved on this device only, because the server could not be reached.')};
 const shown=all?list:list.slice(0,9),shownStar=hover||rating;
 return <section id="reviews" className="reviews"><motion.div {...rise}><h2>REVIEW OUR CAVE – SASI'S CAVE</h2>
  <p>Tell us what you ate and how it felt. {list.length>0&&<><Stars n={avg} big/> <b>{avg.toFixed(1)}</b> from {list.length} {list.length===1?'review':'reviews'}</>}</p></motion.div>
  <div className="rev-grid"><motion.form {...rise} onSubmit={submit} noValidate>
   <fieldset className="rate"><legend>Your rating</legend><div className="stars" onMouseLeave={()=>setHover(0)}>{[1,2,3,4,5].map(i=>
    <button type="button" key={i} className={i<=shownStar?'on':''} aria-label={i+(i===1?' star':' stars')} aria-pressed={rating===i} onMouseEnter={()=>setHover(i)} onClick={()=>setRating(i)}>★</button>)}</div></fieldset>
   <label>Your name<input value={name} onChange={e=>setName(e.target.value)} maxLength="40" autoComplete="name"/></label>
   <label>Your review<textarea rows="4" value={text} onChange={e=>setText(e.target.value)} maxLength="500"/></label>
   <p className="note" role="status">{msg}</p>
   <button className="btn" disabled={busy}>{busy?'Sending…':'Submit review'}</button>
   <p className="note small">{NOTE[mode]}</p></motion.form>
  <div className="rev-list" aria-live="polite">{list.length===0&&<p className="empty">No reviews yet. Be the first to review our cave.</p>}
   <AnimatePresence initial={false}>{shown.map(r=><motion.article layout key={r.id} className="card rev" initial={{opacity:0,y:30,scale:.96}} animate={{opacity:1,y:0,scale:1}} exit={{opacity:0}} transition={{duration:.45}}>
    <header><span className="av" aria-hidden="true">{r.name.trim().charAt(0).toUpperCase()}</span><div><h3>{r.name}</h3><Stars n={r.rating}/></div><time dateTime={r.at}>{new Date(r.at).toLocaleDateString()}</time></header>
    <p>{r.comment}</p></motion.article>)}</AnimatePresence>
   {list.length>9&&<button className="btn ghost" onClick={()=>setAll(!all)}>{all?'Show fewer':`Show all ${list.length} reviews`}</button>}</div></div></section>}
