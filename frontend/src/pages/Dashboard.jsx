import { useState, useEffect } from 'react'
import { Link, Navigate, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'
import Footer from '../components/Footer'
import { Package, Heart, Sparkles, Download, Folder } from 'lucide-react'
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts'
import toast from 'react-hot-toast'
import api from '../lib/api'

/* ─── Reusable stat card ────────────────────────────── */
function StatCard({ icon: Icon, label, value, color }) {
  return (
    <div className="rounded-2xl p-6 border transition-all duration-300 shadow-xl hover:-translate-y-1"
         style={{ background:'var(--bg3)', borderColor:'var(--border)' }}>
      <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-4 border"
           style={{ background: color + '15', color, borderColor: color+'30' }}>
        <Icon size={20} />
      </div>
      <div className="text-[28px] font-black mb-1 leading-tight tracking-tight" style={{ fontFamily:'Syne,sans-serif', color }}>
        {value}
      </div>
      <div className="text-[12px] font-bold tracking-wider uppercase" style={{ color:'var(--text2)' }}>{label}</div>
    </div>
  )
}

/* ─── Library Card ────────────────────────────────── */
function LibraryCard({ item }) {
  const handleDownload = (e) => {
    e.stopPropagation()
    toast.success(`Download requested for ${item.title}`, { style:{ background:'#0a0a14', color:'white', border:'1px solid var(--border)' }})
  }
  const navigate = useNavigate()
  const assetId = item._id || item.id

  return (
    <div className="group flex flex-col rounded-3xl border overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-purple-500/50 hover:shadow-[0_12px_40px_rgba(139,92,246,0.15)] cursor-pointer"
         style={{ background:'var(--bg2)', borderColor:'var(--border)' }}
         onClick={() => navigate(`/asset/${assetId}`)}>
      <div className="aspect-[4/3] w-full bg-black/40 relative flex items-center justify-center overflow-hidden border-b border-white/5">
        {item.image ? (
          <img src={item.image} alt={item.title} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-duration-500 group-hover:scale-110" />
        ) : (
          <div className="text-[70px] group-hover:scale-110 transition-transform duration-500">{item.emoji}</div>
        )}
        <div className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 backdrop-blur-sm z-10">
          <button onClick={handleDownload}
            className="flex items-center gap-2 bg-gradient-to-r from-purple-500 to-cyan-500 text-white px-5 py-3 rounded-2xl font-black shadow-[0_4px_20px_rgba(139,92,246,0.3)] hover:scale-105 transition-transform">
            <Download size={18} /> Download
          </button>
        </div>
      </div>
      <div className="p-5 flex flex-col flex-1">
        <h4 className="font-black text-[17px] text-white line-clamp-1 mb-1 tracking-tight">{item.title}</h4>
        <p className="text-[11px] font-bold uppercase tracking-widest text-gray-500 mb-4">
          by <span className="text-purple-400">{typeof item.author === 'object' ? item.author?.name : item.author}</span>
        </p>
        <div className="mt-auto flex items-center justify-between border-t border-white/5 pt-4">
          <span className="text-[10px] uppercase tracking-widest font-bold px-3 py-1.5 rounded-lg bg-white/5 text-gray-300 border border-white/5 flex items-center">
            <Folder size={12} className="inline mr-2 text-cyan-400" /> {item.category}
          </span>
          <button className="w-8 h-8 rounded-lg flex items-center justify-center bg-white/5 hover:bg-pink-500/20 text-gray-400 hover:text-pink-400 transition-colors border border-transparent hover:border-pink-500/30">
            <Heart size={14} />
          </button>
        </div>
      </div>
    </div>
  )
}

/* ─── Skeleton card ─────────────────────────────────── */
function SkeletonCard() {
  return (
    <div className="rounded-3xl border overflow-hidden animate-pulse" style={{ background:'var(--bg2)', borderColor:'var(--border)' }}>
      <div className="aspect-[4/3] bg-white/5" />
      <div className="p-5"><div className="h-4 bg-white/10 rounded mb-2 w-3/4" /><div className="h-3 bg-white/5 rounded w-1/2" /></div>
    </div>
  )
}

/* ─── Main component ─────────────────────────────── */
export default function Dashboard() {
  const { user } = useAuth()
  const { ordered } = useCart()
  const navigate   = useNavigate()
  const location   = useLocation()

  const validTabs  = ['overview', 'purchases', 'wishlist']
  const requestedTab = new URLSearchParams(location.search).get('tab') || 'overview'
  const tab = validTabs.includes(requestedTab) ? requestedTab : 'overview'

  const [headerVisible,     setHeaderVisible]     = useState(true)
  const [collectionFilter,  setCollectionFilter]  = useState('All')

  // ── Real API state ──────────────────────────────
  const [purchases,  setPurchases]  = useState([])
  const [wishlist,   setWishlist]   = useState([])
  const [spendData,  setSpendData]  = useState([])
  const [loadingPurchases, setLoadingPurchases] = useState(true)
  const [loadingWishlist,  setLoadingWishlist]  = useState(true)
  const [loadingSpend,     setLoadingSpend]     = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [purRes, wishRes, spendRes] = await Promise.all([
          api.get('/users/me/purchases'),
          api.get('/users/me/wishlist'),
          api.get('/users/me/spending'),
        ])
        // Merge with any just-placed cart orders (optimistic UI)
        const cartItems = (ordered || []).map(a => ({ ...a, fromCart: true }))
        const allPurchases = [...cartItems, ...(purRes.purchases || [])]
        // deduplicate by _id / id
        const seen = new Set()
        const unique = allPurchases.filter(a => {
          const key = a._id || a.id
          if (seen.has(key)) return false
          seen.add(key)
          return true
        })
        setPurchases(unique)
        setWishlist(wishRes.assets || [])
        setSpendData(spendRes.data || [])
      } catch (err) {
        console.error('Dashboard fetch error:', err.message)
      } finally {
        setLoadingPurchases(false)
        setLoadingWishlist(false)
        setLoadingSpend(false)
      }
    }
    if (user) fetchData()
  }, [user, ordered])

  // Scroll-hide header
  useEffect(() => {
    let lastScrollY = window.scrollY
    const handleScroll = () => {
      const cur = window.scrollY
      if (cur > lastScrollY && cur > 150) setHeaderVisible(false)
      else if (cur < lastScrollY)         setHeaderVisible(true)
      lastScrollY = cur
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  if (!user) return <Navigate to="/auth" replace />
  if (user.role === 'creator') return <Navigate to="/seller" replace />
  if (user.role === 'admin')   return <Navigate to="/admin"  replace />

  const COLLECTIONS = ['All', 'UI', '3D', 'Icons', 'Animation', 'Fonts']
  const filteredPurchases = collectionFilter === 'All'
    ? purchases
    : purchases.filter(p => p.category === collectionFilter)

  // Fallback spend data if no orders yet
  const chartData = spendData.length > 0
    ? spendData
    : [{ name: 'No data', spent: 0 }]

  return (
    <div className="page-enter min-h-screen" style={{ background:'var(--bg)' }}>

      {/* ── Scroll-Aware Header ── */}
      <div className={`border-b relative overflow-hidden transition-all duration-500 ease-in-out origin-top ${headerVisible ? 'opacity-100 max-h-[300px] py-12' : 'opacity-0 max-h-0 py-0 border-transparent'}`}
           style={{ background:'var(--bg2)', borderColor:'var(--border)' }}>
        <div className="absolute -top-16 right-1/4 w-[400px] h-[300px] rounded-full blur-[90px] pointer-events-none" style={{ background:'rgba(139,92,246,0.12)' }} />
        <div className="max-w-[1240px] mx-auto px-8 relative z-10 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <div className="w-20 h-20 rounded-[20px] flex items-center justify-center text-[32px] font-black border border-white/10 shadow-[0_10px_40px_rgba(139,92,246,0.3)]"
                 style={{ background:'linear-gradient(135deg,#8b5cf6,#06b6d4)', color:'white' }}>
              {user.name[0].toUpperCase()}
            </div>
            <div>
              <h1 className="text-4xl font-black tracking-tight drop-shadow-lg" style={{ fontFamily:'Syne,sans-serif', color:'white' }}>
                {user.name}
              </h1>
              <p className="text-[13px] font-bold tracking-wider mt-1 flex items-center gap-3" style={{ color:'var(--text2)' }}>
                {user.email}
                <span className="opacity-30">|</span>
                <span className="text-[10px] text-cyan-400 font-black uppercase tracking-widest px-2.5 py-1 rounded bg-cyan-500/10 border border-cyan-500/20">PREMIUM BUYER</span>
              </p>
            </div>
          </div>
          <Link to="/browse" className="bg-white/10 hover:bg-white/15 border border-white/10 text-white font-bold text-[14px] px-8 py-3.5 rounded-2xl shadow-[0_4px_20px_rgba(139,92,246,0.2)] hover:-translate-y-1 transition-transform tracking-wide">
            Browse Marketplace
          </Link>
        </div>
      </div>

      {/* ── Body ── */}
      <div className="max-w-[1240px] mx-auto px-8 py-10">

        {/* ── Overview ── */}
        {tab === 'overview' && (
          <div className="animate-fade-in-up">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-[28px] font-black tracking-tight" style={{ fontFamily:'Syne,sans-serif', color:'white' }}>My Overview</h2>
              <Link to="/dashboard?tab=purchases" className="hidden sm:flex text-[12px] font-bold uppercase tracking-widest text-[#8b5cf6] hover:text-[#a78bfa] transition-colors bg-purple-500/10 border border-purple-500/20 px-4 py-2 rounded-lg items-center gap-2">
                View Library <Package size={14}/>
              </Link>
            </div>

            {/* Stat cards */}
            <div className="grid grid-cols-2 gap-5 mb-10 md:grid-cols-4">
              <StatCard icon={Package}  label="Purchased Assets" value={loadingPurchases ? '—' : purchases.length}  color="#8b5cf6" />
              <StatCard icon={Heart}    label="Wishlist Items"    value={loadingWishlist  ? '—' : wishlist.length}   color="#ec4899" />
              <StatCard icon={Sparkles} label="Reviews Given"     value="0"                                          color="#eab308" />
              <StatCard icon={Download} label="Downloads"         value={loadingPurchases ? '—' : purchases.length}  color="#06b6d4" />
            </div>

            {/* Spending Chart */}
            <div className="mb-12 rounded-3xl p-10 border shadow-2xl hover:border-white/20 transition-colors" style={{ background:'var(--bg2)', borderColor:'var(--border)' }}>
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8">
                <div>
                  <h3 className="text-xl font-black tracking-tight text-white mb-1.5" style={{ fontFamily:'Syne,sans-serif' }}>Spending History</h3>
                  <p className="text-[11px] text-gray-500 font-bold tracking-widest uppercase">Monthly Expenditure</p>
                </div>
                <span className="text-[12px] px-4 py-2 rounded-xl bg-purple-500/10 text-purple-400 font-black border border-purple-500/20 tracking-wider flex items-center gap-2">
                  ${spendData.reduce((s, d) => s + (d.spent || 0), 0)} Total Spent
                </span>
              </div>
              <div className="h-[260px] w-full">
                {loadingSpend ? (
                  <div className="h-full flex items-center justify-center">
                    <div className="w-8 h-8 rounded-full border-4 border-purple-500/30 border-t-purple-500 animate-spin" />
                  </div>
                ) : (
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={chartData} margin={{ top:10, right:0, left:-20, bottom:0 }}>
                      <defs>
                        <linearGradient id="colorSpent" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%"  stopColor="#8b5cf6" stopOpacity={0.6}/>
                          <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" vertical={false} />
                      <XAxis dataKey="name" stroke="var(--text3)" fontSize={11} tickLine={false} axisLine={false} dy={10} fontWeight="bold"/>
                      <YAxis stroke="var(--text3)" fontSize={11} tickLine={false} axisLine={false} tickFormatter={v => `$${v}`} dx={-10} fontWeight="bold"/>
                      <Tooltip contentStyle={{ background:'#0a0a14', border:'1px solid var(--border)', borderRadius:'16px' }} itemStyle={{ color:'#a78bfa', fontWeight:'bold' }}/>
                      <Area type="monotone" dataKey="spent" stroke="#8b5cf6" strokeWidth={4} fillOpacity={1} fill="url(#colorSpent)" activeDot={{ r:6, fill:'#06b6d4', strokeWidth:0 }}/>
                    </AreaChart>
                  </ResponsiveContainer>
                )}
              </div>
            </div>

            {/* Recent Purchases */}
            <div className="flex items-end justify-between mb-6">
              <div>
                <h3 className="text-[24px] font-black tracking-tight text-white mb-1" style={{ fontFamily:'Syne,sans-serif' }}>Recently Purchased</h3>
                <p className="text-[11px] font-bold text-gray-500 tracking-widest uppercase">Available for Download</p>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              {loadingPurchases
                ? Array(4).fill(0).map((_, i) => <SkeletonCard key={i} />)
                : purchases.length === 0
                  ? (
                    <div className="col-span-4 flex flex-col items-center py-16 text-center border rounded-3xl border-dashed border-white/10">
                      <Package size={40} className="text-gray-600 opacity-40 mb-4" />
                      <p className="font-bold text-white mb-2">No purchases yet</p>
                      <Link to="/browse" className="btn-primary px-6 py-2.5 text-sm mt-2">Browse Marketplace</Link>
                    </div>
                  )
                  : purchases.slice(0, 4).map((item, i) => <LibraryCard key={i} item={item} />)
              }
            </div>

            {/* Recommendations (static fallback since no algo yet) */}
            {purchases.length > 0 && (
              <div className="pt-10 border-t" style={{ borderColor:'var(--border)' }}>
                <h3 className="text-[22px] font-black tracking-tight text-white mb-2" style={{ fontFamily:'Syne,sans-serif' }}>Recommended for You</h3>
                <p className="text-[13px] font-bold text-gray-500 mb-6">Based on your purchase history</p>
                <Link to="/browse" className="btn-primary px-8 py-3 text-[14px]">Explore Marketplace →</Link>
              </div>
            )}
          </div>
        )}

        {/* ── My Library (Purchases) ── */}
        {tab === 'purchases' && (
          <div className="animate-fade-in-up">
            <h2 className="text-[32px] font-black mb-6 tracking-tight" style={{ fontFamily:'Syne,sans-serif', color:'white' }}>My Library</h2>
            <div className="flex gap-2.5 mb-10 overflow-x-auto pb-4 scrollbar-none">
              {COLLECTIONS.map(c => (
                <button key={c} onClick={() => setCollectionFilter(c)}
                  className={`px-6 py-3 rounded-xl text-[13px] font-bold transition-all whitespace-nowrap border cursor-pointer ${collectionFilter === c ? 'bg-gradient-to-r from-purple-500 to-cyan-500 text-white border-transparent shadow-[0_4px_20px_rgba(139,92,246,0.3)]' : 'bg-[#04040a] text-gray-400 border-white/10 hover:bg-white/10 hover:text-white'}`}>
                  {c}
                </button>
              ))}
            </div>
            {loadingPurchases ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {Array(8).fill(0).map((_, i) => <SkeletonCard key={i} />)}
              </div>
            ) : filteredPurchases.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-32 rounded-3xl border border-dashed text-center" style={{ background:'var(--bg2)', borderColor:'rgba(255,255,255,0.1)' }}>
                <Package size={32} className="text-gray-600 opacity-60 mb-4" />
                <p className="font-black text-xl text-white mb-2">No assets in this category</p>
                <Link to="/browse" className="bg-white/10 border border-white/10 hover:bg-white/20 text-white text-[13px] font-bold px-8 py-3.5 rounded-xl transition-colors mt-4">Browse Marketplace</Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredPurchases.map((item, i) => <LibraryCard key={i} item={item} />)}
              </div>
            )}
          </div>
        )}

        {/* ── Wishlist ── */}
        {tab === 'wishlist' && (
          <div className="animate-fade-in-up">
            <h2 className="text-[32px] font-black mb-8 tracking-tight" style={{ fontFamily:'Syne,sans-serif', color:'white' }}>My Wishlist</h2>
            {loadingWishlist ? (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {Array(4).fill(0).map((_, i) => <SkeletonCard key={i} />)}
              </div>
            ) : wishlist.length === 0 ? (
              <div className="flex flex-col items-center py-24 text-center border rounded-3xl border-dashed border-white/10">
                <Heart size={40} className="text-gray-600 opacity-40 mb-4" />
                <p className="font-bold text-white mb-2">Your wishlist is empty</p>
                <Link to="/browse" className="btn-primary px-6 py-2.5 text-sm mt-2">Discover Assets</Link>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {wishlist.map(item => <LibraryCard key={item._id || item.id} item={item} />)}
              </div>
            )}
          </div>
        )}

      </div>
      <Footer />
    </div>
  )
}
