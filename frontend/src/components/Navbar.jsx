import { useState, useEffect, useRef } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'
import { Menu, ShoppingCart, LayoutDashboard, Settings, Package, Upload, LogOut, ChevronDown } from 'lucide-react'
import toast from 'react-hot-toast'

// Only for Guests
const GUEST_ITEMS = [
  { id: 'home',        to: '/',             label: 'Home' },
  { id: 'marketplace', to: '/browse',       label: 'Marketplace' },
  { id: 'features',    to: '/features',     label: 'Features' },
  { id: 'contact',     to: '/contact',      label: 'Contact / Help' }
]

export default function Navbar({ onLogin, onRegister, toggleSidebar }) {
  const { user, logout } = useAuth()
  const { items, setOpen, clearCart } = useCart()
  const { pathname } = useLocation()
  const navigate = useNavigate()
  
  const [scrolled, setScrolled] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const dropdownRef = useRef(null)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleLogout = () => {
    setDropdownOpen(false)
    toast.success("Securely logged out.", { style:{ background:'#0a0a14', color:'white', border:'1px solid var(--border)' }})
    clearCart()
    logout()
    navigate('/')
  }

  return (
    <header className="sticky top-0 z-[100] border-b transition-shadow duration-300"
            style={{ 
              background: 'rgba(7,7,15,0.92)', 
              backdropFilter: 'blur(20px) saturate(1.5)', 
              borderColor: 'var(--border)', 
              boxShadow: scrolled ? '0 4px 30px rgba(0,0,0,0.5)' : 'none' 
            }}>
      <div className="flex items-center justify-between px-6 h-[68px] max-w-[1400px] mx-auto">
        
        {/* Left: Logo & Burger */}
        <div className="flex items-center gap-4">
          {user && (
            <button onClick={toggleSidebar} className="text-gray-400 hover:text-white transition-colors" aria-label="Toggle menu">
              <Menu size={24} />
            </button>
          )}
          
          <Link to="/" className="flex items-center gap-2.5 no-underline flex-shrink-0">
            <div className="w-[34px] h-[34px] rounded-[9px] flex items-center justify-center font-bold text-white shadow-[0_4px_15px_rgba(139,92,246,0.3)] transition-transform hover:scale-105"
                 style={{ background: 'linear-gradient(135deg,#8b5cf6,#06b6d4)' }}>
              ⬡
            </div>
            <span className="text-[20px] font-black grad-text tracking-tight" style={{ fontFamily:'Syne,sans-serif' }}>
              PixelMart
            </span>
          </Link>
        </div>

        {/* Center: Guest Nav */}
        <div className="hidden md:flex flex-1 items-center justify-center">
          {!user && (
            <nav className="flex items-center gap-6">
              {GUEST_ITEMS.map(({ to, label, id }) => {
                const baseTo = to.split('?')[0]
                const isActive = baseTo === '/' ? pathname === '/' : pathname === baseTo || pathname.startsWith(baseTo + '/')
                return (
                  <NavLink key={id} to={to} end={to === '/'} className="text-sm font-semibold transition-colors duration-200"
                    style={{ color: isActive ? '#a78bfa' : 'var(--text2)' }}
                    onMouseEnter={e => { if (!isActive) e.currentTarget.style.color = 'var(--text)' }}
                    onMouseLeave={e => { if (!isActive) e.currentTarget.style.color = 'var(--text2)' }}>
                    {label}
                  </NavLink>
                )
              })}
            </nav>
          )}
        </div>

        {/* Right: cart + auth */}
        <div className="flex items-center gap-5">
          {(!user || user.role === 'buyer' || user.role === 'both') && (
             <button onClick={() => setOpen(true)} className="relative flex items-center justify-center text-gray-400 hover:text-purple-400 transition-colors">
               <ShoppingCart size={22} />
               {items.length > 0 && (
                 <span className="absolute -top-1.5 -right-2.5 w-[18px] h-[18px] rounded-full text-[10px] font-bold text-white flex items-center justify-center shadow-lg"
                    style={{ background:'var(--red)' }}>
                   {items.length}
                 </span>
               )}
             </button>
          )}

          {!user ? (
            <div className="flex items-center gap-2 border-l pl-5" style={{ borderColor:'var(--border)' }}>
              <button className="text-[13px] px-3 py-2 font-semibold text-gray-300 hover:text-white transition-colors" onClick={onLogin}>Login</button>
              <button className="btn-primary text-[13px] px-4 py-2 rounded-lg" onClick={onRegister}>Sign Up</button>
            </div>
          ) : (
            <div className="relative border-l pl-5 hidden md:block" style={{ borderColor:'var(--border)' }} ref={dropdownRef}>
               <button onClick={() => setDropdownOpen(!dropdownOpen)} className="flex items-center gap-3 hover:bg-white/5 py-1 px-2 -mr-2 rounded-xl transition-colors">
                 <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-purple-500 to-cyan-400 flex items-center justify-center font-bold shadow-[0_2px_10px_rgba(139,92,246,0.3)] text-sm text-white">
                   {user.name[0].toUpperCase()}
                 </div>
                 <div className="hidden lg:flex flex-col text-left">
                   <span className="text-[13px] font-bold text-white leading-none">{user.name}</span>
                   <span className="text-[10px] uppercase tracking-widest text-cyan-400 font-bold mt-1 leading-none">{user.role}</span>
                 </div>
                 <ChevronDown size={14} className={`text-gray-400 transition-transform duration-300 ${dropdownOpen ? 'rotate-180' : ''}`} />
               </button>

               {/* Render Dropdown */}
               {dropdownOpen && (
                 <div className="absolute top-full right-0 mt-4 w-[240px] bg-[#0a0a14] border rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.6)] flex flex-col z-50 animate-fade-in-up" style={{ borderColor:'var(--border)' }}>
                   <div className="px-5 py-4 border-b bg-white/5" style={{ borderColor:'var(--border)' }}>
                     <p className="text-[15px] font-black tracking-tight text-white mb-0.5">{user.name}</p>
                     <p className="text-[11px] text-gray-400 font-semibold">{user.email}</p>
                   </div>
                   <div className="p-2 flex flex-col gap-1">
                     <Link to={user.role === 'creator' ? '/seller' : '/dashboard'} onClick={()=>setDropdownOpen(false)} 
                           className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13px] font-bold text-gray-400 hover:text-white hover:bg-white/5 transition-all">
                       <LayoutDashboard size={16} className="text-purple-400"/> Dashboard Overview
                     </Link>

                     {user.role !== 'creator' && (
                       <Link to="/cart" onClick={()=>setDropdownOpen(false)} 
                             className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13px] font-bold text-gray-400 hover:text-white hover:bg-white/5 transition-all">
                         <Package size={16} className="text-pink-400" /> My Orders Central
                       </Link>
                     )}
                     {user.role !== 'buyer' && (
                       <Link to="/seller" onClick={()=>setDropdownOpen(false)} 
                             className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13px] font-bold text-gray-400 hover:text-white hover:bg-white/5 transition-all">
                         <Upload size={16} className="text-green-400" /> Upload Asset Studio
                       </Link>
                     )}
                   </div>
                   <div className="p-2 border-t" style={{ borderColor:'var(--border)' }}>
                     <button onClick={handleLogout} className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13px] font-bold text-red-400 hover:text-white hover:bg-red-500/20 transition-all w-full text-left">
                       <LogOut size={16} /> Secure Logout
                     </button>
                   </div>
                 </div>
               )}
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
