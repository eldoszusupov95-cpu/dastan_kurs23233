import React, { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext.jsx'
import { FOODS, ZONES } from '../data/data.js'

function CardModal({ open, onClose }) {
  const { saveCard, toast, t } = useApp()
  const fmtN = v => v.replace(/\D/g,'').replace(/(.{4})/g,'$1 ').trim().slice(0,19)
  const fmtE = v => { const d=v.replace(/\D/g,'').slice(0,4); return d.length>2?d.slice(0,2)+'/'+d.slice(2):d }
  const ctype = n => { const s=n.replace(/\s/g,''); if(/^4/.test(s))return'visa'; if(/^5[1-5]/.test(s))return'mc'; return'other' }
  const GRAD = { visa:'linear-gradient(135deg,#1a1f71,#0057a8)', mc:'linear-gradient(135deg,#eb001b,#f79e1b)', other:'linear-gradient(135deg,#374151,#6b7280)' }
  const [num,setNum]=useState(''); const [name,setName]=useState(''); const [exp,setExp]=useState(''); const [cvv,setCvv]=useState(''); const [flip,setFlip]=useState(false); const [err,setErr]=useState({})
  if(!open) return null
  const ct = ctype(num)
  function save() {
    const e={}
    if(num.replace(/\s/g,'').length!==16)e.num=t('cardErrNum')
    if(!name.trim())e.name=t('cardErrName')
    if(exp.length<5)e.exp=t('cardErrExp')
    if(cvv.length<3)e.cvv=t('cardErrCvv')
    setErr(e); if(Object.keys(e).length)return
    saveCard({number:num,name:name.toUpperCase(),expiry:exp,type:ct})
    toast(t('cardSaved')); onClose()
  }
  return (
    <div onClick={onClose} style={{ position:'fixed', inset:0, background:'rgba(0,0,0,.5)', zIndex:400, display:'flex', alignItems:'flex-end', animation:'fadeOv .2s' }}>
      <div onClick={e=>e.stopPropagation()} style={{ background:'var(--bg)', borderRadius:'24px 24px 0 0', padding:'18px 18px 32px', width:'100%', animation:'slideUp .3s cubic-bezier(.34,1.56,.64,1)', maxHeight:'90vh', overflowY:'auto' }}>
        <div style={{ width:38, height:4, borderRadius:2, background:'var(--bd)', margin:'0 auto 14px' }}/>
        <div style={{ fontSize:17, fontWeight:900, marginBottom:16 }}>{t('cardTitle')}</div>
        <div style={{ width:'100%', maxWidth:300, height:160, borderRadius:16, background:GRAD[ct], padding:'16px 20px', color:'#fff', boxShadow:'0 10px 32px rgba(0,0,0,.3)', margin:'0 auto 18px', transform:flip?'rotateY(180deg)':'rotateY(0)', transition:'transform .5s' }}>
          <div style={{ display:'flex', justifyContent:'space-between', marginBottom:16, fontSize:11, opacity:.8 }}><span>Быстро</span><span style={{ fontWeight:900 }}>{ct==='visa'?'VISA':ct==='mc'?'MC':'CARD'}</span></div>
          <div style={{ width:36, height:26, borderRadius:4, background:'rgba(255,184,0,.5)', marginBottom:12 }}/>
          <div style={{ fontSize:15, fontWeight:700, letterSpacing:3, marginBottom:12, fontFamily:'monospace' }}>{(num||'•••• •••• •••• ••••').padEnd(19,'•').slice(0,19)}</div>
          <div style={{ display:'flex', justifyContent:'space-between', fontSize:11 }}>
            <div><div style={{ opacity:.6, fontSize:9 }}>HOLDER</div><div style={{ fontWeight:700 }}>{name||'YOUR NAME'}</div></div>
            <div><div style={{ opacity:.6, fontSize:9 }}>EXPIRES</div><div style={{ fontWeight:700 }}>{exp||'MM/YY'}</div></div>
          </div>
        </div>
        {[
          { lbl:t('cardNumber'), val:num, set:v=>setNum(fmtN(v)), ph:t('cardNumPh'), max:19, type:'tel', ek:'num' },
          { lbl:t('cardName'),   val:name,set:v=>setName(v.toUpperCase()), ph:t('cardNamePh'), max:26, type:'text', ek:'name' },
        ].map(f => (
          <div key={f.ek} style={{ marginBottom:12 }}>
            <div style={{ fontSize:11, fontWeight:800, color:'var(--mu)', textTransform:'uppercase', letterSpacing:.4, marginBottom:5 }}>{f.lbl}</div>
            <input value={f.val} onChange={e=>f.set(e.target.value)} placeholder={f.ph} maxLength={f.max} type={f.type}
              style={{ width:'100%', padding:'11px 13px', borderRadius:10, border:`1.5px solid ${err[f.ek]?'var(--r)':'var(--bd)'}`, background:'var(--bg)', fontSize:14, color:'var(--ink)', outline:'none', fontFamily:'Inter,monospace' }}/>
            {err[f.ek] && <div style={{ fontSize:11, color:'var(--r)', marginTop:4 }}>{err[f.ek]}</div>}
          </div>
        ))}
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:12, marginBottom:12 }}>
          <div>
            <div style={{ fontSize:11, fontWeight:800, color:'var(--mu)', textTransform:'uppercase', letterSpacing:.4, marginBottom:5 }}>{t('cardExpiry')}</div>
            <input value={exp} onChange={e=>setExp(fmtE(e.target.value))} placeholder={t('cardExpPh')} maxLength={5} style={{ width:'100%', padding:'11px 13px', borderRadius:10, border:`1.5px solid ${err.exp?'var(--r)':'var(--bd)'}`, background:'var(--bg)', fontSize:14, color:'var(--ink)', outline:'none', fontFamily:'monospace' }}/>
            {err.exp && <div style={{ fontSize:11, color:'var(--r)', marginTop:4 }}>{err.exp}</div>}
          </div>
          <div>
            <div style={{ fontSize:11, fontWeight:800, color:'var(--mu)', textTransform:'uppercase', letterSpacing:.4, marginBottom:5 }}>{t('cardCvv')}</div>
            <input value={cvv} onChange={e=>setCvv(e.target.value.replace(/\D/g,'').slice(0,3))} placeholder={t('cardCvvPh')} maxLength={3} type="password" onFocus={()=>setFlip(true)} onBlur={()=>setFlip(false)} style={{ width:'100%', padding:'11px 13px', borderRadius:10, border:`1.5px solid ${err.cvv?'var(--r)':'var(--bd)'}`, background:'var(--bg)', fontSize:14, color:'var(--ink)', outline:'none' }}/>
            {err.cvv && <div style={{ fontSize:11, color:'var(--r)', marginTop:4 }}>{err.cvv}</div>}
          </div>
        </div>
        <button onClick={save} style={{ width:'100%', padding:14, borderRadius:50, border:'none', background:'var(--g)', color:'#fff', fontSize:15, fontWeight:900, cursor:'pointer', marginBottom:10 }}>{t('cardSave')}</button>
        <button onClick={onClose} style={{ width:'100%', padding:12, borderRadius:50, border:'1.5px solid var(--bd)', background:'transparent', color:'var(--ink2)', fontSize:14, fontWeight:700, cursor:'pointer' }}>{t('sucClose')}</button>
      </div>
    </div>
  )
}

function WaModal({ open, onClose, summary }) {
  const { waNum, setWaNum, toast, t } = useApp()
  const [num, setNum] = useState(waNum||'')
  if(!open) return null
  function send() {
    const cl = num.replace(/\D/g,'')
    if(cl.length<9){ return }
    setWaNum(num)
    const ph = cl.startsWith('996')?cl:'996'+cl.replace(/^0/,'')
    const msg = encodeURIComponent(`🛵 Быстро — Буйрутма!\n──────────────\n${summary}\n──────────────\n⏱ ~20 мин ✅`)
    window.open(`https://wa.me/${ph}?text=${msg}`,'_blank')
    toast(t('waSent')); onClose()
  }
  return (
    <div onClick={onClose} style={{ position:'fixed', inset:0, background:'rgba(0,0,0,.5)', zIndex:350, display:'flex', alignItems:'flex-end', animation:'fadeOv .2s' }}>
      <div onClick={e=>e.stopPropagation()} style={{ background:'var(--bg)', borderRadius:'24px 24px 0 0', padding:'18px 18px 32px', width:'100%', animation:'slideUp .3s cubic-bezier(.34,1.56,.64,1)' }}>
        <div style={{ width:38, height:4, borderRadius:2, background:'var(--bd)', margin:'0 auto 14px' }}/>
        <div style={{ display:'flex', alignItems:'center', gap:12, marginBottom:14 }}>
          <div style={{ width:46, height:46, borderRadius:'50%', background:'linear-gradient(135deg,#25D366,#128C7E)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:22 }}>📱</div>
          <div><div style={{ fontSize:16, fontWeight:900 }}>{t('waTitle')}</div><div style={{ fontSize:12, color:'var(--mu)', marginTop:2 }}>{t('waSub')}</div></div>
        </div>
        <div style={{ background:'linear-gradient(135deg,#e8f5e9,#c8e6c9)', borderRadius:12, padding:'10px 13px', marginBottom:14, border:'1px solid #a5d6a7' }}>
          <div style={{ fontSize:11, fontWeight:800, color:'#1b5e20', marginBottom:4 }}>📋 Буйрутма:</div>
          <div style={{ fontSize:12, color:'#2e7d32', whiteSpace:'pre-line', lineHeight:1.7 }}>{summary}</div>
        </div>
        <div style={{ display:'flex', gap:8, marginBottom:12 }}>
          <div style={{ background:'var(--bg)', border:'1.5px solid var(--bd)', borderRadius:10, padding:'11px 12px', fontSize:12, fontWeight:700, display:'flex', alignItems:'center', gap:4, whiteSpace:'nowrap', flexShrink:0 }}>🇰🇬 +996</div>
          <input autoFocus value={num} onChange={e=>setNum(e.target.value)} placeholder={t('waPh')} type="tel" onKeyDown={e=>e.key==='Enter'&&send()} style={{ flex:1, padding:'11px 13px', borderRadius:10, border:'1.5px solid var(--bd)', background:'var(--bg)', fontSize:14, color:'var(--ink)', outline:'none' }}/>
        </div>
        <button onClick={send} style={{ width:'100%', padding:14, borderRadius:50, border:'none', background:'linear-gradient(135deg,#25D366,#128C7E)', color:'#fff', fontSize:15, fontWeight:900, cursor:'pointer', marginBottom:10 }}>📱 WhatsApp аркылуу жөнөтүү</button>
        <button onClick={onClose} style={{ width:'100%', padding:12, borderRadius:50, border:'1.5px solid var(--bd)', background:'transparent', color:'var(--mu)', fontSize:14, fontWeight:700, cursor:'pointer' }}>{t('waSkip')}</button>
      </div>
    </div>
  )
}

export default function CartPage() {
  const nav = useNavigate()
  const { cart, changeQty, removeItem, clearCart, zone, setZone, payM, setPayM, promo, setPromo, savedCard, loyalty, addOrder, t, fmt, fmtN, sym, lang, zL, toast, PROMOS } = useApp()
  const [promoInp, setPromoInp] = useState('')
  const [promoMsg, setPromoMsg] = useState({text:'',ok:false})
  const [showCard, setShowCard] = useState(false)
  const [showWA,   setShowWA]   = useState(false)
  const [waSumm,   setWaSumm]   = useState('')
  const [useLoy,   setUseLoy]   = useState(false)

  const keys = Object.keys(cart)
  const cnt  = keys.reduce((s,id)=>s+cart[id],0)

  const {foodTotal,totalWeight} = useMemo(()=>({
    foodTotal:   keys.reduce((s,id)=>{const f=FOODS.find(x=>x.id===+id);return s+(f?f.p*cart[id]:0)},0),
    totalWeight: keys.reduce((s,id)=>{const f=FOODS.find(x=>x.id===+id);return s+(f?f.w*cart[id]:0)},0),
  }),[cart,keys])

  const heavy   = totalWeight>5?50:0
  const pm      = promo?PROMOS[promo]:null
  const disc    = pm?(pm.free?0:Math.round(foodTotal*pm.d)):0
  const loyDisc = useLoy?Math.min(loyalty,Math.round(foodTotal*.1)):0
  const delCost = pm?.free?0:(ZONES[zone].p+heavy)
  const grand   = Math.max(0,foodTotal-disc-loyDisc+delCost)
  const earnPts = Math.floor(grand*.01)

  function applyPromo() {
    const c=promoInp.trim().toUpperCase()
    if(PROMOS[c]){setPromo(c);setPromoMsg({text:`✅ ${PROMOS[c].label} ${t('promoOk')}`,ok:true});toast(t('promoToast'))}
    else{setPromo(null);setPromoMsg({text:t('promoErr'),ok:false})}
  }
  function buildSumm() {
    return keys.map(id=>{const f=FOODS.find(x=>x.id===+id);return f?`${f.e} ${f.name} ×${cart[id]} — ${fmt(f.p*cart[id])}`:''}).filter(Boolean).join('\n')+`\n\n💰 ${t('total')}: ${fmt(grand)}`
  }
  function checkout() {
    if(!keys.length){toast(t('cartEmpty2'));return}
    const num=Math.floor(Math.random()*90000)+10000
    addOrder({num,date:new Date().toLocaleString('ru'),total:grand,items:keys.length,status:'prog',zone:zL(zone),pay:payM,summary:buildSumm()})
    setWaSumm(buildSumm()); clearCart(); setPromoInp(''); setPromoMsg({text:'',ok:false}); setShowWA(true)
  }

  if(!keys.length) return (
    <div style={{ display:'flex', flexDirection:'column', height:'100%', minHeight:0, background:'var(--bg)', overflow:'hidden' }}>
      <div style={{ background:'var(--card)', padding:'11px 15px', borderBottom:'1px solid var(--bd)', flexShrink:0 }}>
        <div style={{ fontSize:16, fontWeight:800 }}>{t('cartTitle')}</div>
      </div>
      <div style={{ flex:1, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', padding:'40px 24px', textAlign:'center' }}>
        <div style={{ fontSize:72, marginBottom:14 }}>🛒</div>
        <div style={{ fontSize:17, fontWeight:800 }}>{t('cartEmpty')}</div>
        <div style={{ fontSize:13, color:'var(--mu)', margin:'6px 0 18px' }}>{t('cartEmptySub')}</div>
        <button onClick={()=>nav('/')} style={{ padding:'13px 32px', borderRadius:50, border:'none', background:'var(--g)', color:'#fff', fontSize:15, fontWeight:800, cursor:'pointer' }}>{t('toMenu')}</button>
      </div>
    </div>
  )

  return (
    <div style={{ display:'flex', flexDirection:'column', height:'100%', minHeight:0, background:'var(--bg)', overflow:'hidden' }}>
      <div style={{ background:'var(--card)', padding:'11px 15px', display:'flex', alignItems:'center', borderBottom:'1px solid var(--bd)', flexShrink:0 }}>
        <div style={{ fontSize:16, fontWeight:800, flex:1 }}>{t('cartTitle')}</div>
        <div style={{ fontSize:12, color:'var(--mu)', fontWeight:700 }}>{cnt}{t('cartItems')}</div>
      </div>
      <div style={{ flex:1, minHeight:0, overflowY:'auto' }}>
        <div style={{ height:8 }}/>
        {keys.map(id=>{
          const f=FOODS.find(x=>x.id===+id); if(!f)return null; const qty=cart[id]
          return(
            <div key={id} style={{ background:'var(--card)', borderRadius:14, padding:12, display:'flex', gap:11, alignItems:'center', margin:'0 14px 9px', boxShadow:'var(--s1)', border:'1px solid var(--bd)' }}>
              <div style={{ width:58, height:58, borderRadius:10, overflow:'hidden', flexShrink:0, background:'var(--gl)', position:'relative' }}>
                <img src={f.img} alt={f.name} style={{ width:'100%', height:'100%', objectFit:'cover' }} onError={e=>{e.target.style.display='none'}}/>
                <div style={{ position:'absolute', inset:0, display:'flex', alignItems:'center', justifyContent:'center', fontSize:26 }}>{f.e}</div>
              </div>
              <div style={{ flex:1, minWidth:0 }}>
                <div style={{ fontSize:13, fontWeight:800, whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>{f.name}</div>
                <div style={{ fontSize:11, color:'var(--mu)', marginTop:2 }}>{fmt(f.p)} · {f.rest}</div>
                <div style={{ display:'flex', alignItems:'center', gap:7, marginTop:7 }}>
                  <button onClick={()=>changeQty(f.id,-1)} style={qb}>−</button>
                  <span style={{ fontSize:14, fontWeight:800, minWidth:18, textAlign:'center' }}>{qty}</span>
                  <button onClick={()=>changeQty(f.id,1)} style={qb}>+</button>
                </div>
              </div>
              <div style={{ fontSize:14, fontWeight:900, color:'var(--g)', flexShrink:0, textAlign:'right' }}>{fmtN(f.p*qty)}<br/><span style={{ fontSize:10, color:'var(--mu)' }}>{sym}</span></div>
              <button onClick={()=>removeItem(f.id)} style={{ border:'none', background:'none', color:'var(--mu)', fontSize:15, cursor:'pointer', padding:3 }}>✕</button>
            </div>
          )
        })}

        {/* Promo */}
        <div style={{ display:'flex', gap:7, margin:'0 14px 5px' }}>
          <input value={promoInp} onChange={e=>setPromoInp(e.target.value)} placeholder={t('promoPh')} onKeyDown={e=>e.key==='Enter'&&applyPromo()}
            style={{ flex:1, padding:'10px 13px', borderRadius:50, border:'1.5px solid var(--bd)', background:'var(--card)', fontSize:13, color:'var(--ink)', outline:'none' }}
            onFocus={e=>e.target.style.borderColor='var(--g)'} onBlur={e=>e.target.style.borderColor='var(--bd)'}/>
          <button onClick={applyPromo} style={{ padding:'10px 16px', borderRadius:50, background:'var(--g)', color:'#fff', border:'none', cursor:'pointer', fontSize:12, fontWeight:800 }}>OK</button>
        </div>
        {promoMsg.text && <div style={{ fontSize:12, padding:'0 14px', marginBottom:6, color:promoMsg.ok?'var(--g)':'var(--r)' }}>{promoMsg.text}</div>}
        <div style={{ display:'flex', gap:6, padding:'0 14px', marginBottom:10, overflowX:'auto', scrollbarWidth:'none' }}>
          {['БЫСТРО10','ЖАНЫ20','БЕКЕР','FOODASH20'].map(c=>(
            <div key={c} onClick={()=>{setPromo(c);setPromoInp(c);setPromoMsg({text:`✅ ${PROMOS[c].label} ${t('promoOk')}`,ok:true});toast(t('promoToast'))}}
              style={{ padding:'6px 12px', borderRadius:50, border:'1.5px dashed var(--bd)', background:'var(--card)', fontSize:11, fontWeight:800, color:'var(--g)', cursor:'pointer', whiteSpace:'nowrap', flexShrink:0 }}>{c}</div>
          ))}
        </div>

        {/* Loyalty */}
        {loyalty>0 && (
          <div style={{ margin:'0 14px 10px', background:'linear-gradient(135deg,#fef9c3,#fef08a)', border:'1px solid #fbbf24', borderRadius:12, padding:'11px 13px' }}>
            <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}>
              <div>
                <div style={{ fontSize:13, fontWeight:800, color:'#92400e' }}>{t('loyaltyLabel')}: {loyalty} {t('loyaltyPts')}</div>
                <div style={{ fontSize:11, color:'#a16207', marginTop:2 }}>{t('loyaltyInfo')}</div>
              </div>
              <button onClick={()=>setUseLoy(u=>!u)} style={{ padding:'7px 14px', borderRadius:50, border:'none', background:useLoy?'#d97706':'#f59e0b', color:'#fff', fontSize:12, fontWeight:800, cursor:'pointer' }}>
                {useLoy?t('loyaltyUsed'):t('loyaltyUse')}
              </button>
            </div>
            {useLoy && <div style={{ fontSize:12, color:'#92400e', marginTop:6 }}>−{fmt(loyDisc)} ✅</div>}
          </div>
        )}

        {/* Zone */}
        <SH2>{t('zoneTitle')}</SH2>
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:8, padding:'0 14px', marginBottom:10 }}>
          {Object.entries(ZONES).map(([k,v])=>(
            <div key={k} onClick={()=>setZone(k)} style={{ padding:11, borderRadius:12, cursor:'pointer', textAlign:'center', border:`1.5px solid ${zone===k?'var(--g)':'var(--bd)'}`, background:zone===k?'var(--gl)':'var(--card)' }}>
              <div style={{ fontSize:12, fontWeight:800 }}>{zL(k)}</div>
              <div style={{ fontSize:11, color:'var(--g)', marginTop:2, fontWeight:700 }}>{fmt(v.p)}</div>
            </div>
          ))}
        </div>

        {/* Payment */}
        <SH2>{t('payTitle')}</SH2>
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:7, padding:'0 14px', marginBottom:10 }}>
          {[['cash',t('cash')],['card',t('card')],['mbank',t('mbank')],['opay',t('opay')]].map(([k,lbl])=>(
            <div key={k} onClick={()=>setPayM(k)} style={{ padding:9, borderRadius:11, cursor:'pointer', textAlign:'center', fontSize:12, fontWeight:700, border:`1.5px solid ${payM===k?'var(--g)':'var(--bd)'}`, color:payM===k?'var(--g)':'var(--ink2)', background:payM===k?'var(--gl)':'var(--card)' }}>{lbl}</div>
          ))}
        </div>

        {/* Card block */}
        {payM==='card' && (
          <div style={{ margin:'0 14px 12px', padding:'12px 14px', background:'var(--card)', borderRadius:12, border:'1px solid var(--bd)' }}>
            {savedCard?(
              <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}>
                <div>
                  <div style={{ fontSize:11, color:'var(--mu)', marginBottom:2 }}>{t('savedCard')}</div>
                  <div style={{ fontSize:14, fontWeight:800, letterSpacing:2 }}>•••• •••• •••• {savedCard.number.replace(/\s/g,'').slice(-4)}</div>
                  <div style={{ fontSize:11, color:'var(--mu)', marginTop:2 }}>{savedCard.name} · {savedCard.expiry}</div>
                </div>
                <button onClick={()=>setShowCard(true)} style={{ padding:'7px 13px', borderRadius:50, border:'1.5px solid var(--g)', background:'transparent', color:'var(--g)', fontSize:12, fontWeight:800, cursor:'pointer' }}>{t('changeCard')}</button>
              </div>
            ):(
              <div style={{ textAlign:'center' }}>
                <div style={{ fontSize:13, color:'var(--mu)', marginBottom:8 }}>{t('noCard')}</div>
                <button onClick={()=>setShowCard(true)} style={{ padding:'9px 20px', borderRadius:50, border:'none', background:'var(--g)', color:'#fff', fontSize:13, fontWeight:800, cursor:'pointer' }}>{t('addCard')}</button>
              </div>
            )}
          </div>
        )}

        {/* Summary */}
        <div style={{ background:'var(--card)', borderRadius:14, margin:'0 14px 12px', padding:14, boxShadow:'var(--s1)', border:'1px solid var(--bd)' }}>
          <SR l={t('subtotal')} r={fmt(foodTotal)}/>
          {disc>0&&<SR l={`🎁 ${pm?.label}`} r={`−${fmt(disc)}`} c="var(--g)"/>}
          {loyDisc>0&&<SR l="🏆 Loyalty" r={`−${fmt(loyDisc)}`} c="#d97706"/>}
          <SR l={`${t('delivery')} (${zL(zone)})`} r={pm?.free?<span style={{color:'var(--g)'}}>{t('freeShip')}</span>:fmt(delCost)}/>
          {heavy>0&&<div style={{ background:'#fef3c7', border:'1px solid #fde68a', borderRadius:9, padding:'8px 11px', fontSize:11, color:'#92400e', margin:'6px 0' }}>{t('heavy')} {fmt(heavy)}</div>}
          <div style={{ display:'flex', justifyContent:'space-between', padding:'12px 0 4px', fontSize:17, fontWeight:900, borderTop:'1px solid var(--bd)', marginTop:8 }}>
            <span>{t('total')}</span><span style={{ color:'var(--g)' }}>{fmt(grand)}</span>
          </div>
          <div style={{ fontSize:11, color:'var(--mu)', textAlign:'center', marginTop:4 }}>🏆 {t('loyaltyEarn')} +{earnPts} {t('loyaltyPts')}</div>
        </div>

        <div style={{ padding:'0 14px 16px' }}>
          <button onClick={checkout} style={{ width:'100%', padding:14, borderRadius:50, border:'none', background:'var(--g)', color:'#fff', fontSize:15, fontWeight:900, cursor:'pointer', boxShadow:'0 5px 18px rgba(22,163,74,.42)' }}>
            {t('checkoutBtn')} — {fmt(grand)} 🚀
          </button>
        </div>
      </div>
      <CardModal open={showCard} onClose={()=>setShowCard(false)}/>
      <WaModal   open={showWA}   onClose={()=>{setShowWA(false);nav('/track')}} summary={waSumm}/>
    </div>
  )
}
const qb  = { width:26, height:26, borderRadius:'50%', border:'1.5px solid var(--bd)', background:'var(--bg)', cursor:'pointer', fontSize:14, display:'flex', alignItems:'center', justifyContent:'center', color:'var(--g)' }
const SH2 = ({children}) => <div style={{ padding:'6px 14px', fontSize:13, fontWeight:800 }}>{children}</div>
const SR  = ({l,r,c}) => <div style={{ display:'flex', justifyContent:'space-between', padding:'6px 0', fontSize:13, color:c||'var(--ink2)' }}><span>{l}</span><span>{r}</span></div>
