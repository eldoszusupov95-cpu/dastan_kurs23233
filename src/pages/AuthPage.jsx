import React, { useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext.jsx'

export default function AuthPage() {
  const nav = useNavigate()
  const { doLogin, doRegister, loginUser, toast, t } = useApp()

  const [tab,     setTab]     = useState('l')
  const [err,     setErr]     = useState('')
  const [loading, setLoading] = useState(false)

  const [showLP, setShowLP] = useState(false)
  const [showRP, setShowRP] = useState(false)

  // Баардык input useRef — iOS тамга жутпайт
  const lEmailRef = useRef(null)
  const lPassRef  = useRef(null)
  const nameRef   = useRef(null)
  const rPassRef  = useRef(null)

  // Телефон жана Email — controlled (форматтоо керек)
  const [rPhone, setRPh] = useState('')
  const [rEmail, setRE]  = useState('')

  // ── Login ──────────────────────────────────────────────────────────────────
  async function onLogin(e) {
    e.preventDefault()
    setErr('')
    const email = lEmailRef.current?.value?.trim() || ''
    const pass  = lPassRef.current?.value || ''
    if (!email) { setErr(t('errEmail')); return }
    if (!pass)  { setErr(t('errPass'));  return }
    setLoading(true)
    try {
      await doLogin(email, pass)
      nav('/', { replace: true })
    } catch (ex) {
      setErr(ex.message === 'network' ? t('errNet') : t('errAuth'))
    } finally { setLoading(false) }
  }

  // ── Register ───────────────────────────────────────────────────────────────
  async function onReg(e) {
    e.preventDefault()
    setErr('')
    const name = nameRef.current?.value?.trim() || ''
    const pass = rPassRef.current?.value || ''
    if (!name)                    { setErr(t('errName'));     return }
    if (rPhone.trim().length < 9) { setErr(t('errPhone'));    return }
    if (!rEmail.includes('@'))    { setErr(t('errEmailFmt')); return }
    if (pass.length < 6)          { setErr(t('errPassLen'));  return }
    setLoading(true)
    try {
      await doRegister(name, '+996' + rPhone.trim(), rEmail.trim(), pass)
      nav('/', { replace: true })
    } catch (ex) {
      // email_taken — бул email менен колдонуучу бар
      if (ex.message === 'email_taken') {
        setErr(t('errEmailTaken'))
      } else {
        setErr(t('errReg'))
      }
    } finally { setLoading(false) }
  }

  // ── Стилдер ────────────────────────────────────────────────────────────────
  const S = {
    width: '100%', padding: '12px 44px 12px 44px',
    borderRadius: 10, border: '1.5px solid var(--bd)',
    background: 'var(--bg)', fontSize: 14, color: 'var(--ink)',
    outline: 'none', fontFamily: 'Inter, sans-serif',
    WebkitAppearance: 'none', appearance: 'none', boxSizing: 'border-box',
  }
  const SNR = { ...S, padding: '12px 12px 12px 44px' }
  const fo = e => (e.target.style.borderColor = 'var(--g)')
  const bl = e => (e.target.style.borderColor = 'var(--bd)')

  // ── Icon row ───────────────────────────────────────────────────────────────
  const Row = ({ icon, children }) => (
    <div style={{ position: 'relative', marginBottom: 10 }}>
      <span style={{
        position: 'absolute', left: 13, top: '50%',
        transform: 'translateY(-50%)', fontSize: 16,
        pointerEvents: 'none', zIndex: 1,
      }}>{icon}</span>
      {children}
    </div>
  )

  // ── Пароль талаасы — көрсөтүү/жашыруу баскычы менен ─────────────────────
  const PassRow = ({ inputRef, show, setShow, placeholder, autoComplete }) => (
    <div style={{ position: 'relative', marginBottom: 10 }}>
      <span style={{
        position: 'absolute', left: 13, top: '50%',
        transform: 'translateY(-50%)', fontSize: 16,
        pointerEvents: 'none', zIndex: 1,
      }}>🔒</span>
      <input
        ref={inputRef}
        type={show ? 'text' : 'password'}
        placeholder={placeholder}
        autoComplete={autoComplete}
        autoCorrect="off"
        autoCapitalize="none"
        autoSave="off"
        spellCheck="false"
        data-form-type="other"
        style={S}
        onFocus={fo} onBlur={bl}
      />
      <button type="button" onClick={() => setShow(v => !v)} style={{
        position: 'absolute', right: 12, top: '50%',
        transform: 'translateY(-50%)',
        background: 'none', border: 'none', cursor: 'pointer',
        fontSize: 18, padding: '4px', lineHeight: 1,
        color: 'var(--mu)', zIndex: 2,
      }}>{show ? '🙈' : '👁'}</button>
    </div>
  )

  const Lbl = ({ children, required }) => (
    <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--mu)', marginBottom: 4 }}>
      {children}{required && <span style={{ color: 'var(--r)' }}> *</span>}
    </div>
  )

  return (
    <div style={{
      width: '100%', height: '100%',
      background: 'linear-gradient(160deg,#16A34A,#15803D 45%,#14532D)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: 20, overflowY: 'auto', overflowX: 'hidden',
    }}>
      <div style={{
        background: 'var(--card)', borderRadius: 28, padding: '26px 22px',
        width: '100%', maxWidth: 360, flexShrink: 0,
        boxShadow: '0 24px 60px rgba(0,0,0,.28)',
        animation: 'popIn .5s cubic-bezier(.34,1.56,.64,1)',
      }}>

        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: 4 }}>
          <div style={{ fontSize: 30, fontWeight: 900, color: 'var(--g)' }}>{t('appName')}</div>
          <div style={{ fontSize: 12, color: 'var(--mu)', marginTop: 2 }}>{t('appTag')}</div>
        </div>

        {/* Tabs */}
        <div style={{
          display: 'flex', background: 'var(--bg)',
          borderRadius: 50, padding: 3, margin: '17px 0 14px', gap: 3,
        }}>
          {[['l', t('login')], ['r', t('register')]].map(([id, lbl]) => (
            <button key={id} type="button"
              onClick={() => { setTab(id); setErr('') }}
              style={{
                flex: 1, padding: 9, border: 'none', cursor: 'pointer',
                borderRadius: 50, fontSize: 13, fontWeight: 800, transition: 'all .2s',
                background: tab === id ? 'var(--g)' : 'transparent',
                color:      tab === id ? '#fff' : 'var(--mu)',
                boxShadow:  tab === id ? '0 3px 10px rgba(22,163,74,.4)' : 'none',
              }}
            >{lbl}</button>
          ))}
        </div>

        {/* Error */}
        {err && (
          <div style={{
            fontSize: 12, color: 'var(--r)', marginBottom: 10, textAlign: 'center',
            background: '#fef2f2', border: '1px solid #fecaca',
            borderRadius: 8, padding: '8px 12px',
          }}>{err}</div>
        )}

        {/* ══════════ КИРҮҮ ══════════ */}
        {tab === 'l' && (
          <form onSubmit={onLogin}>
            <Row icon="📧">
              <input
                ref={lEmailRef}
                type="email"
                inputMode="email"
                placeholder="Email"
                autoComplete="off"
                autoCorrect="off"
                autoCapitalize="none"
                autoSave="off"
                spellCheck="false"
                data-form-type="other"
                style={SNR}
                onFocus={fo} onBlur={bl}
              />
            </Row>
            <PassRow
              inputRef={lPassRef}
              show={showLP}
              setShow={setShowLP}
              placeholder={t('passPh')}
              autoComplete="off"
            />
            <button type="submit" disabled={loading} style={gBtn}>
              {loading ? '⏳ ' + t('wait') : t('loginBtn')}
            </button>
            <div style={{ display:'flex', alignItems:'center', gap:10, margin:'12px 0', color:'var(--mu)', fontSize:12 }}>
              <div style={{ flex:1, height:1, background:'var(--bd)' }}/>
              <span>же / или</span>
              <div style={{ flex:1, height:1, background:'var(--bd)' }}/>
            </div>
            <button type="button" onClick={() => {
              loginUser({ name:'Элдос', email:'eldoszusupov95@gmail.com', phone:'+996509134424', avatar:`https://api.dicebear.com/7.x/initials/svg?seed=Элдос`, id:'demo' })
              toast('👋 ' + t('welcome') + ' Элдос!')
              nav('/', { replace: true })
            }} style={oBtn}>{t('demoBtn')}</button>
          </form>
        )}

        {/* ══════════ КАТТАЛУУ ══════════ */}
        {tab === 'r' && (
          <form onSubmit={onReg}>

            {/* 1. Аты-жөн */}
            <Lbl required>{t('namePh')}</Lbl>
            <Row icon="👤">
              <input
                ref={nameRef}
                type="text"
                inputMode="text"
                placeholder={t('namePh')}
                autoComplete="off"
                autoCorrect="off"
                autoCapitalize="none"
                autoSave="off"
                spellCheck="false"
                data-form-type="other"
                style={SNR}
                onFocus={fo} onBlur={bl}
              />
            </Row>

            {/* 2. Телефон */}
            <Lbl required>{t('phonePh')}</Lbl>
            <div style={{ display:'flex', gap:8, marginBottom:10 }}>
              <div style={{
                background: 'var(--bg)', border: '1.5px solid var(--bd)',
                borderRadius: 10, padding: '0 10px', fontSize: 12, fontWeight: 700,
                display: 'flex', alignItems: 'center', gap: 4,
                height: 46, flexShrink: 0, color: 'var(--ink)', whiteSpace: 'nowrap',
              }}>🇰🇬 +996</div>
              <div style={{ position: 'relative', flex: 1 }}>
                <span style={{
                  position: 'absolute', left: 13, top: '50%',
                  transform: 'translateY(-50%)', fontSize: 16,
                  pointerEvents: 'none', zIndex: 1,
                }}>📱</span>
                <input
                  value={rPhone}
                  onChange={e => setRPh(e.target.value.replace(/[^0-9]/g, '').slice(0, 10))}
                  type="text"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  placeholder="700 000 000"
                  autoComplete="off"
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck="false"
                  maxLength={10}
                  style={SNR}
                  onFocus={fo} onBlur={bl}
                />
              </div>
            </div>

            {/* 3. Email */}
            <Lbl required>Email</Lbl>
            <Row icon="📧">
              <input
                value={rEmail}
                onChange={e => setRE(e.target.value)}
                type="email"
                inputMode="email"
                placeholder="example@mail.com"
                autoComplete="off"
                autoCorrect="off"
                autoCapitalize="none"
                spellCheck="false"
                style={SNR}
                onFocus={fo} onBlur={bl}
              />
            </Row>

            {/* 4. Сырсөз */}
            <Lbl required>{t('passPh')}</Lbl>
            <PassRow
              inputRef={rPassRef}
              show={showRP}
              setShow={setShowRP}
              placeholder={t('passPh') + ' (мин. 6)'}
              autoComplete="off"
            />

            <button type="submit" disabled={loading} style={gBtn}>
              {loading ? '⏳ ' + t('wait') : t('regBtn')}
            </button>
          </form>
        )}

        <div style={{ textAlign:'center', fontSize:11, color:'var(--mu)', marginTop:12, lineHeight:1.5 }}>
          {t('agreeWith')} <a href="#!" style={{ color:'var(--g)' }}>{t('terms')}</a> {t('agreeLink')}
        </div>
      </div>
    </div>
  )
}

const gBtn = {
  width: '100%', padding: 13, borderRadius: 50, border: 'none',
  background: 'var(--g)', color: '#fff', fontSize: 15, fontWeight: 800,
  cursor: 'pointer', marginTop: 2,
  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
}
const oBtn = {
  width: '100%', padding: 12, borderRadius: 50,
  border: '1.5px solid var(--g)', background: 'transparent',
  color: 'var(--g)', fontSize: 14, fontWeight: 700, cursor: 'pointer',
}
