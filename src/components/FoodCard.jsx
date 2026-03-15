import React, { useState } from 'react'
import { useApp } from '../context/AppContext.jsx'

export default function FoodCard({ food }) {
  const { addToCart, changeQty, cart, toast, t, fmtN, sym, favs, toggleFav } = useApp()
  const [imgOk, setImgOk] = useState(true)

  const qty   = cart[food.id] || 0   // себеттеги саны
  const isFav = favs.has(food.id)

  const onAdd = e => {
    e.stopPropagation()
    addToCart(food.id)
    if (qty === 0) toast('✅ ' + food.name + t('addedToast'))
  }

  const onMinus = e => {
    e.stopPropagation()
    changeQty(food.id, -1)
  }

  const onFav = e => {
    e.stopPropagation()
    toggleFav(food.id)
    toast(isFav ? t('removedFav') : t('addedFav'))
  }

  return (
    <div style={{
      background: 'var(--card)', borderRadius: 14, overflow: 'hidden',
      boxShadow: 'var(--s1)', border: '1px solid var(--bd)',
    }}>
      {/* Сүрөт */}
      <div style={{ height: 118, position: 'relative', background: 'var(--gl)', overflow: 'hidden' }}>
        {imgOk
          ? <img
              src={food.img} alt={food.name}
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              onError={() => setImgOk(false)}
            />
          : <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 52 }}>
              {food.e}
            </div>
        }
        {/* ❤️ баскычы */}
        <button onClick={onFav} style={{
          position: 'absolute', top: 7, right: 7,
          width: 28, height: 28, borderRadius: '50%',
          background: 'rgba(255,255,255,.92)', border: 'none',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 13, cursor: 'pointer', zIndex: 2,
        }}>
          {isFav ? '❤️' : '🤍'}
        </button>
        {/* Себеттеги сан — жогорку сол */}
        {qty > 0 && (
          <div style={{
            position: 'absolute', top: 7, left: 7,
            background: 'var(--g)', color: '#fff',
            minWidth: 22, height: 22, borderRadius: 11,
            fontSize: 11, fontWeight: 900,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            padding: '0 5px', zIndex: 2,
          }}>{qty}</div>
        )}
      </div>

      {/* Маалымат */}
      <div style={{ padding: '9px 10px' }}>
        <div style={{ fontSize: 12, fontWeight: 800, lineHeight: 1.3, color: 'var(--ink)', marginBottom: 2 }}>
          {food.name}
        </div>
        <div style={{ fontSize: 10, color: 'var(--mu)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', marginBottom: 7 }}>
          {food.rest}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          {/* Баа */}
          <div style={{ fontSize: 15, fontWeight: 900, color: 'var(--g)' }}>
            {fmtN(food.p)} <span style={{ fontSize: 10, color: 'var(--mu)', fontWeight: 600 }}>{sym}</span>
          </div>

          {/* Эгер себетте жок — + баскычы */}
          {qty === 0 ? (
            <button onClick={onAdd} style={{
              width: 30, height: 30, borderRadius: '50%', border: 'none',
              background: 'var(--g)', color: '#fff', fontSize: 20,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 3px 8px rgba(22,163,74,.4)',
              transition: 'all .18s', cursor: 'pointer',
            }}>+</button>
          ) : (
            /* Эгер себетте бар — − сан + баскычтары */
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <button onClick={onMinus} style={{
                width: 26, height: 26, borderRadius: '50%',
                border: '1.5px solid var(--g)', background: 'transparent',
                color: 'var(--g)', fontSize: 16, fontWeight: 900,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer', lineHeight: 1,
              }}>−</button>
              <span style={{ fontSize: 14, fontWeight: 900, color: 'var(--ink)', minWidth: 16, textAlign: 'center' }}>
                {qty}
              </span>
              <button onClick={onAdd} style={{
                width: 26, height: 26, borderRadius: '50%',
                border: 'none', background: 'var(--g)', color: '#fff',
                fontSize: 18, fontWeight: 900,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: '0 2px 6px rgba(22,163,74,.4)',
                cursor: 'pointer', lineHeight: 1,
              }}>+</button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
