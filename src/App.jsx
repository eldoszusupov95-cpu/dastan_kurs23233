import React from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { AppProvider, useApp } from './context/AppContext.jsx'
import AuthPage    from './pages/AuthPage.jsx'
import HomePage    from './pages/HomePage.jsx'
import SearchPage  from './pages/SearchPage.jsx'
import CartPage    from './pages/CartPage.jsx'
import ChatList    from './pages/ChatList.jsx'
import ChatWin     from './pages/ChatWin.jsx'
import TrackPage   from './pages/TrackPage.jsx'
import ProfilePage    from './pages/ProfilePage.jsx'
import RestaurantPage from './pages/RestaurantPage.jsx'
import BottomNav      from './components/BottomNav.jsx'
import Toasts      from './components/Toasts.jsx'

function Guard({ children }) {
  const { user } = useApp()
  const loc = useLocation()
  if (!user) return <Navigate to="/auth" state={{ from: loc }} replace />
  return children
}

const TABS = ['/', '/cart', '/chat', '/profile']

function Shell() {
  const { user } = useApp()
  const loc = useLocation()
  const showNav = user && TABS.includes(loc.pathname)

  return (
    <div style={{ width:'100%', height:'100%', display:'flex', flexDirection:'column', background:'var(--bg)', overflow:'hidden' }}>
      <div style={{ flex:1, minHeight:0, display:'flex', flexDirection:'column' }}>
        <Routes>
          <Route path="/auth"       element={<AuthPage />} />
          <Route path="/"           element={<Guard><HomePage /></Guard>} />
          <Route path="/search"     element={<Guard><SearchPage /></Guard>} />
          <Route path="/cart"       element={<Guard><CartPage /></Guard>} />
          <Route path="/chat"       element={<Guard><ChatList /></Guard>} />
          <Route path="/chat/:mode" element={<Guard><ChatWin /></Guard>} />
          <Route path="/restaurant/:id" element={<Guard><RestaurantPage /></Guard>} />
          <Route path="/track"          element={<Guard><TrackPage /></Guard>} />
          <Route path="/profile"    element={<Guard><ProfilePage /></Guard>} />
          <Route path="*"           element={<Navigate to={user?'/':'/auth'} replace />} />
        </Routes>
      </div>
      {showNav && <BottomNav />}
      <Toasts />
    </div>
  )
}

export default function App() {
  return <AppProvider><Shell /></AppProvider>
}
