import { useState, useEffect, useRef } from 'react'
export default function useTimer(ms = 7200000) {
  const end = useRef(Date.now() + ms)
  const [d, setD] = useState('02:00:00')
  useEffect(() => {
    const tick = () => {
      const l = Math.max(0, end.current - Date.now())
      const h = String(Math.floor(l/3600000)).padStart(2,'0')
      const m = String(Math.floor(l%3600000/60000)).padStart(2,'0')
      const s = String(Math.floor(l%60000/1000)).padStart(2,'0')
      setD(`${h}:${m}:${s}`)
    }
    tick(); const id = setInterval(tick, 1000); return () => clearInterval(id)
  }, [])
  return d
}
