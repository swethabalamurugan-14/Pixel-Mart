import { useState, useEffect } from 'react'
import AppRoutes from './routes/AppRoutes'
import Navbar    from './components/Navbar'
import Sidebar   from './components/Sidebar'
import CartDrawer from './components/CartDrawer'
import AuthModal  from './components/AuthModal'
import NotifBar   from './components/NotifBar'
import { useAuth } from './context/AuthContext'
import { Toaster } from 'react-hot-toast'

export default function App() {
  const [authPanel, setAuthPanel] = useState(null)
  
  // Track Sidebar state across all devices
  const [isSidebarOpen, setIsSidebarOpen] = useState(typeof window !== 'undefined' ? window.innerWidth >= 768 : true)
  
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) setIsSidebarOpen(true)
      else setIsSidebarOpen(false)
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])
  
  const { user } = useAuth()

  return (
    <div className="min-h-screen flex flex-col" style={{ background: 'var(--bg)' }}>
      <Toaster position="bottom-right" toastOptions={{ 
        style: { background: '#1e1e2d', color: '#fff', border: '1px solid rgba(255,255,255,0.1)' }
      }} />
      <NotifBar />
      <Navbar
        onLogin={()  => setAuthPanel('login')}
        onRegister={() => setAuthPanel('register')}
        toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
      />
      {authPanel && <AuthModal mode={authPanel} onClose={() => setAuthPanel(null)} />}
      <CartDrawer />
      
      <div className="flex flex-1 overflow-hidden">
        {user && (
          <Sidebar isOpen={isSidebarOpen} closeSidebar={() => setIsSidebarOpen(false)} />
        )}
        <main className="flex-1 min-w-0 overflow-y-auto">
          <AppRoutes />
        </main>
      </div>
    </div>
  )
}
