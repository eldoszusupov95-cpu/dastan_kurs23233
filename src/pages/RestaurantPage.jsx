import React, { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useApp } from '../context/AppContext.jsx'
import { RESTS, FOODS } from '../data/data.js'
import FoodCard from '../components/FoodCard.jsx'

export default function RestaurantPage() {
  const nav = useNavigate()
  const { id } = useParams()
  const { t, fmt, cartCount } = useApp()
  const [fav, setFav] = useState(false)
  const [imgOk, setImgOk] = useState(true)

  const rest = RESTS.find(r => r.id === id)
  const foods = FOODS.filter(f => f.rest === rest?.name)

  if (!rest) {
    return (
      <div style={{ display:'flex', flexDirection:'column', height:'100%', alignItems:'center', justifyContent:'center', gap:12 }}>
        <div style={{ fontSize:48 }}>😔</div>
        <div style={{ fontSize:16, fontWeight:800 }}>Ресторан табылган жок</div>
        <button onClick={() => nav('/')} style={{ padding:'10px 24px', borderRadius:50, border:'none', background:'var(--g)', color:'#fff', fontSize:14, fontWeight:800, cursor:'pointer' }}>
          Башкыга →
        </button>
      </div>
    )
  }

  return (
    <div style={{ display:'flex', flexDirection:'column', height:'100%', minHeight:0, background:'var(--bg)', overflow:'hidden' }}>

      {/* Scroll body */}
      <div style={{ flex:1, minHeight:0, overflowY:'auto' }}>

        {/* Hero сүрөт */}
        <div style={{ height:200, position:'relative', background:'var(--gl)', overflow:'hidden', flexShrink:0 }}>
          {imgOk
            ? <img
                src={rest.img}
                alt={rest.name}
                style={{ width:'100%', height:'100%', objectFit:'cover', display:'block' }}
                onError={() => setImgOk(false)}
              />
            : <div style={{ width:'100%', height:'100%', display:'flex', alignItems:'center', justifyContent:'center', fontSize:64 }}>🍽</div>
          }

          {/* Градиент үстүнө */}
          <div style={{ position:'absolute', inset:0, background:'linear-gradient(to bottom, rgba(0,0,0,.35) 0%, transparent 40%, rgba(0,0,0,.5) 100%)' }}/>

          {/* Артка баскычы */}
          <button
            onClick={() => nav(-1)}
            style={{
              position:'absolute', top:14, left:14,
              width:36, height:36, borderRadius:'50%',
              background:'rgba(255,255,255,.9)', border:'none',
              display:'flex', alignItems:'center', justifyContent:'center',
              fontSize:16, cursor:'pointer', zIndex:2,
            }}
          >←</button>

          {/* Сүйүктүүлөр баскычы */}
          <button
            onClick={() => setFav(v => !v)}
            style={{
              position:'absolute', top:14, right:14,
              width:36, height:36, borderRadius:'50%',
              background:'rgba(255,255,255,.9)', border:'none',
              display:'flex', alignItems:'center', justifyContent:'center',
              fontSize:16, cursor:'pointer', zIndex:2,
            }}
          >{fav ? '❤️' : '🤍'}</button>

          {/* Badge */}
          {rest.badge && (
            <div style={{
              position:'absolute', top:14, left:58,
              padding:'4px 10px', borderRadius:20, fontSize:11,
              fontWeight:900, background:rest.bc||'#ef4444', color:'#fff', zIndex:2,
            }}>{rest.badge}</div>
          )}

          {/* Ресторан аты ылдый */}
          <div style={{ position:'absolute', bottom:14, left:14, right:14, zIndex:2 }}>
            <div style={{ fontSize:22, fontWeight:900, color:'#fff', textShadow:'0 1px 4px rgba(0,0,0,.4)' }}>{rest.name}</div>
            <div style={{ display:'flex', alignItems:'center', gap:8, marginTop:4 }}>
              <span style={{ fontSize:13, color:'rgba(255,255,255,.9)', fontWeight:700 }}>⭐ {rest.rating}</span>
              <span style={{ width:4, height:4, borderRadius:'50%', background:'rgba(255,255,255,.5)', display:'inline-block' }}/>
              <span style={{ fontSize:13, color:'rgba(255,255,255,.9)' }}>🕐 {rest.time} мин</span>
            </div>
          </div>
        </div>

        {/* Теги */}
        {rest.tags.length > 0 && (
          <div style={{ display:'flex', gap:6, padding:'12px 14px 0', flexWrap:'wrap' }}>
            {rest.tags.map(tg => (
              <span key={tg} style={{
                background:'var(--gl)', color:'#15803d',
                padding:'5px 12px', borderRadius:20, fontSize:12, fontWeight:700,
              }}>{tg}</span>
            ))}
          </div>
        )}

        {/* Меню аталышы */}
        <div style={{ padding:'16px 14px 8px', fontSize:16, fontWeight:900, color:'var(--ink)' }}>
          🍽 Меню
          <span style={{ fontSize:12, color:'var(--mu)', fontWeight:500, marginLeft:8 }}>
            {foods.length} блюдо
          </span>
        </div>

        {/* Тамактар */}
        {foods.length > 0 ? (
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:10, padding:'0 14px' }}>
            {foods.map(f => <FoodCard key={f.id} food={f} />)}
          </div>
        ) : (
          <div style={{ padding:'40px 16px', textAlign:'center', color:'var(--mu)' }}>
            <div style={{ fontSize:48, marginBottom:10 }}>🍽</div>
            <div style={{ fontSize:14 }}>Меню азырынча бош</div>
          </div>
        )}

        <div style={{ height:20 }} />
      </div>

      {/* Себетке өтүү баскычы — эгер себетте нерсе болсо */}
      {cartCount > 0 && (
        <div style={{ padding:'10px 14px', background:'var(--card)', borderTop:'1px solid var(--bd)', flexShrink:0 }}>
          <button
            onClick={() => nav('/cart')}
            style={{
              width:'100%', padding:13, borderRadius:50, border:'none',
              background:'var(--g)', color:'#fff', fontSize:15, fontWeight:900,
              cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', gap:8,
            }}
          >
            🛒 {t('cartTitle')} ({cartCount})
          </button>
        </div>
      )}
    </div>
  )
}
