import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function RestCard({ rest }) {
  const nav = useNavigate()
  const [fav, setFav] = useState(false)
  const [ok,  setOk]  = useState(true)

  return (
    <div
      onClick={() => nav(`/restaurant/${rest.id}`)}
      style={{ background:'var(--card)', borderRadius:16, overflow:'hidden', boxShadow:'var(--s1)', border:'1px solid var(--bd)', margin:'0 14px 12px', cursor:'pointer' }}
    >
      <div style={{ height:140, position:'relative', background:'var(--gl)', overflow:'hidden' }}>
        {ok ? <img src={rest.img} alt={rest.name} style={{ width:'100%', height:'100%', objectFit:'cover', display:'block' }} onError={() => setOk(false)} />
             : <div style={{ width:'100%', height:'100%', display:'flex', alignItems:'center', justifyContent:'center', fontSize:52 }}>🍽</div>}
        {rest.badge && <div style={{ position:'absolute', top:9, left:9, padding:'4px 10px', borderRadius:20, fontSize:10, fontWeight:900, background:rest.bc||'#ef4444', color:'#fff' }}>{rest.badge}</div>}
        <button onClick={e=>{e.stopPropagation();setFav(f=>!f)}} style={{ position:'absolute', top:9, right:9, width:28, height:28, borderRadius:'50%', background:'rgba(255,255,255,.9)', border:'none', fontSize:13, cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center' }}>
          {fav?'❤️':'🤍'}
        </button>
      </div>
      <div style={{ padding:'11px 13px' }}>
        <div style={{ fontSize:14, fontWeight:800 }}>{rest.name}</div>
        <div style={{ display:'flex', alignItems:'center', gap:6, marginTop:3, fontSize:12, color:'var(--mu)' }}>
          <span>⭐ {rest.rating}</span>
          <span style={{ width:3, height:3, borderRadius:'50%', background:'var(--bd)', display:'inline-block' }}/>
          <span>{rest.time} мин</span>
        </div>
        {rest.tags.length > 0 && (
          <div style={{ display:'flex', gap:5, marginTop:6, flexWrap:'wrap' }}>
            {rest.tags.map(tg => <span key={tg} style={{ background:'var(--gl)', color:'#15803d', padding:'3px 8px', borderRadius:20, fontSize:10, fontWeight:700 }}>{tg}</span>)}
          </div>
        )}
      </div>
    </div>
  )
}
