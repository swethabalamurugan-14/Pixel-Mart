import { useState, useEffect } from 'react'
import { NavLink, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'
import { Home, Compass, LayoutDashboard, Paintbrush, ShoppingCart, LogOut, Briefcase, Settings, Phone, ChevronDown } from 'lucide-react'
import toast from 'react-hot-toast'

const ALL_ITEMS = [
  { id: 'home',      to: '/',             icon: Home,            label: 'Home',             roles: [] },
  { id: 'browse',    to: '/browse',       icon: Compass,         label: 'Marketplace',      roles: ['buyer', 'both', 'admin', 'creator'] },
  { id: 'dashboard', to: '/dashboard',    icon: LayoutDashboard, label: 'User Dashboard',   roles: ['buyer', 'both'],
    subItems: [
      { id: 'overview',  to: '/dashboard?tab=overview',  label: 'Overview' },
      { id: 'purchases', to: '/dashboard?tab=purchases', label: 'My Library' },
      { id: 'wishlist',  to: '/dashboard?tab=wishlist',  label: 'Wishlist' }
    ]
  },
  { id: 'seller',    to: '/seller',       icon: Paintbrush,      label: 'Seller Dashboard', roles: ['creator', 'both'],
    subItems: [
      { id: 'overview', to: '/seller?tab=overview', label: 'Overview' },
      { id: 'assets',   to: '/seller?tab=assets',   label: 'My Assets' },
      { id: 'upload',   to: '/seller?tab=upload',   label: 'Upload Asset' },
      { id: 'earnings', to: '/seller?tab=earnings', label: 'Earnings' }
    ]
  },
  { id: 'cart',      to: '/cart',         icon: ShoppingCart,    label: 'Cart',             roles: ['buyer', 'both'] },
  { id: 'orders',    to: '/orders',       icon: Briefcase,       label: 'Orders',           roles: ['buyer', 'both'] },
  { id: 'admin',     to: '/admin',        icon: Settings,        label: 'Admin Panel',      roles: ['admin'] },
  { id: 'contact',   to: '/contact',      icon: Phone,           label: 'Contact / Help',   roles: [] },
]

export default function Sidebar({ isOpen, closeSidebar }) {
  const { user, logout, isAdmin } = useAuth()
  const { clearCart } = useCart()
  const navigate = useNavigate()
  const location = useLocation()
  
  const [expanded, setExpanded] = useState({ 
    seller: location.pathname === '/seller',
    dashboard: location.pathname === '/dashboard' 
  })

  // Auto-expand if we land directly on a nested route
  useEffect(() => {
    if (location.pathname === '/seller') setExpanded(prev => ({ ...prev, seller: true }))
    if (location.pathname === '/dashboard') setExpanded(prev => ({ ...prev, dashboard: true }))
  }, [location.pathname])

  if (!user) return null

  const handleLogout = () => {
    toast((t) => (
      <div className="flex flex-col gap-3">
        <p className="font-bold text-sm tracking-tight text-white mb-2">Are you sure you want to securely logout?</p>
        <div className="flex justify-end gap-3">
          <button className="px-4 py-2 text-[12px] font-bold rounded-lg border border-white/10 hover:bg-white/10 transition-colors" onClick={() => toast.dismiss(t.id)}>
             Cancel
          </button>
          <button className="px-4 py-2 text-[12px] font-bold rounded-lg bg-red-500 hover:bg-red-400 text-white transition-colors shadow-lg shadow-red-500/20" 
             onClick={() => {
                toast.dismiss(t.id)
                clearCart()
                logout()
                navigate('/')
                if(closeSidebar) closeSidebar()
                toast.success("Successfully logged out.", { style:{ background:'#0a0a14', color:'white', border:'1px solid var(--border)' }})
             }}>
             Confirm Logout
          </button>
        </div>
      </div>
    ), { duration: 6000, style: { background:'#0a0a14', color:'white', border:'1px solid var(--border)', borderRadius:'16px', padding:'20px' } })
  }

  const roleKey = isAdmin ? 'admin' : user.role
  const items = ALL_ITEMS.filter(item => item.roles.length === 0 || item.roles.includes(roleKey))

  const toggleExpand = (id) => {
    setExpanded(prev => ({ ...prev, [id]: !prev[id] }))
  }

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden" onClick={closeSidebar} />
      )}
      
      {/* Desktop: sticky column that responds to isOpen via width. Mobile: fixed slide-in overlay */}
      <aside className={`
        bg-[#07070f] border-r border-white/5 flex flex-col flex-shrink-0 transition-all duration-300
        fixed z-50 top-[68px] bottom-0 left-0 w-[200px]
        md:sticky md:top-0 md:h-screen md:z-10 md:translate-x-0
        ${isOpen
          ? 'translate-x-0 md:w-[200px]'
          : '-translate-x-full md:w-0 md:overflow-hidden md:border-transparent'
        }
      `}>
        
        <div className="w-[200px] flex-1 overflow-y-auto px-3 py-5 flex flex-col gap-1 scrollbar-none">
          <p className="text-[10px] font-bold uppercase tracking-[0.15em] px-3 mb-2 text-gray-500">
            Navigation
          </p>
          {items.map(item => {
            const Icon = item.icon
            const hasSub = !!item.subItems
            const isExpanded = expanded[item.id]

            // Check if active based on path mapping
            const isActiveParent = location.pathname.startsWith(item.to) && item.to !== '/' || (item.to === '/' && location.pathname === '/')

            if (hasSub) {
              return (
                <div key={item.id} className="flex flex-col">
                  {/* Accordion Trigger */}
                  <button 
                    onClick={() => toggleExpand(item.id)}
                    className={`flex items-center justify-between w-full gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 ${isActiveParent && !isExpanded ? 'bg-purple-500/10 text-purple-400 font-bold border border-purple-500/20 shadow-inner' : 'text-gray-400 hover:text-white hover:bg-white/5 font-medium border border-transparent'}`}
                  >
                    <div className="flex items-center gap-3">
                      <Icon size={18} className={`flex-shrink-0 ${isActiveParent ? 'text-purple-400' : ''}`} />
                      <span className="text-[13px]">{item.label}</span>
                    </div>
                    <ChevronDown size={16} className={`transition-transform duration-300 ${isExpanded ? 'rotate-180 text-white' : 'text-gray-500'}`} />
                  </button>

                  {/* Dropdown Items */}
                  <div className={`overflow-hidden transition-all duration-300 ease-in-out ${isExpanded ? 'max-h-[300px] opacity-100 mt-1' : 'max-h-0 opacity-0'}`}>
                    <div className="flex flex-col gap-1 mt-1 border-l-2 border-white/10 ml-[21px] pl-4">
                      {item.subItems.map(subItem => {
                        const searchTab = new URLSearchParams(location.search).get('tab') || 'overview'
                        const isSubActive = subItem.to.includes(`tab=${searchTab}`)
                        return (
                          <NavLink
                            key={subItem.id}
                            to={subItem.to}
                            onClick={() => { if(window.innerWidth < 768) closeSidebar() }}
                            className={`px-3 py-2 rounded-lg text-[12px] transition-all ${isSubActive ? 'bg-cyan-500/15 text-cyan-400 font-semibold shadow-inner border border-cyan-500/20' : 'text-gray-500 hover:text-white hover:bg-white/5 border border-transparent'}`}
                          >
                            {subItem.label}
                          </NavLink>
                        )
                      })}
                    </div>
                  </div>
                </div>
              )
            }

            return (
              <NavLink 
                key={item.id} 
                to={item.to} 
                end={item.to === '/'} 
                onClick={() => { if(window.innerWidth < 768) closeSidebar() }}
                className={({isActive}) => `flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 ${isActive ? 'bg-purple-500/15 text-purple-400 font-bold border border-purple-500/20 shadow-inner' : 'text-gray-400 hover:text-white hover:bg-white/5 font-medium border border-transparent'}`}
              >
                <Icon size={18} className="flex-shrink-0" />
                <span className="text-[13px]">{item.label}</span>
              </NavLink>
            )
          })}
        </div>

        <div className="border-t border-white/5 mt-auto bg-[#04040a] w-[200px]">
          {/* User profile strip */}
          <div className="p-3">
            <div className="flex items-center gap-2.5 mb-2 px-2 py-1.5 hover:bg-white/5 rounded-xl transition-colors cursor-pointer">
              <div className="w-8 h-8 flex-shrink-0 rounded-full bg-gradient-to-tr from-purple-500 to-cyan-400 flex items-center justify-center font-black shadow-[0_4px_15px_rgba(139,92,246,0.3)] text-white text-[12px]">
                {user.name[0].toUpperCase()}
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-[12px] font-bold text-white leading-tight truncate">{user.name}</span>
                <span className="text-[9px] uppercase tracking-wider text-cyan-400 font-bold">{user.role}</span>
              </div>
            </div>
            <button onClick={handleLogout} className="flex items-center gap-2 w-full px-2 py-1.5 text-red-500/80 hover:bg-red-500/10 hover:text-red-400 rounded-xl transition-colors text-[12px] font-semibold">
              <LogOut size={14} />
              Secure Logout
            </button>
          </div>
        </div>
      </aside>
    </>
  )
}
