import { useState, useEffect } from 'react'
import { Link, Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import api from '../lib/api'
import Footer from '../components/Footer'
import { LayoutDashboard, Folder, Upload, Wallet, Settings, Box, CheckCircle, Eye, HandCoins, ArrowUpRight, CopyPlus, Image as ImageIcon } from 'lucide-react'
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts'
import toast from 'react-hot-toast'

/* ─── Stat card ─────────────────────────────────────────── */
function StatCard({ icon: Icon, label, value, color, sub }) {
  return (
    <div className="rounded-2xl p-6 border transition-all hover:-translate-y-1 shadow-lg"
      style={{ background:'var(--bg3)', borderColor:'var(--border)' }}>
      <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-4 border"
        style={{ background: color+'15', color: color, borderColor: color+'30' }}>
        <Icon size={20} />
      </div>
      <div className="text-[28px] font-black mb-1 tracking-tight" style={{ fontFamily:'Syne,sans-serif', color:'white' }}>{value}</div>
      <div className="text-[12px] uppercase tracking-wider font-bold mb-1" style={{ color: color }}>{label}</div>
      {sub && <div className="text-[11px] font-medium" style={{ color:'var(--text3)' }}>{sub}</div>}
    </div>
  )
}

/* ─── Upload form with Draft mode ───────────────────────── */
function UploadForm() {
  const [form, setForm] = useState(() => {
    try {
      const draft = localStorage.getItem('pixelmart_draft')
      return draft ? JSON.parse(draft) : { title: '', description: '', category: 'UI', price: '', version: '1.0.0', tags: '' }
    } catch { return { title: '', description: '', category: 'UI', price: '', version: '1.0.0', tags: '' } }
  })
  
  const [isDraft,      setIsDraft]      = useState(false)
  const [submitted,    setSubmitted]    = useState(false)
  const [submitting,   setSubmitting]   = useState(false)
  const [imageUrl,     setImageUrl]     = useState('')
  const [fileUrl,      setFileUrl]      = useState('')
  const [uploadingImg, setUploadingImg] = useState(false)
  const [uploadingZip, setUploadingZip] = useState(false)
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))
  const API_BASE = 'http://localhost:5000/api'
  const getToken = () => localStorage.getItem('pixelmart_token')

  useEffect(() => {
    localStorage.setItem('pixelmart_draft', JSON.stringify(form))
  }, [form])

  const uploadFile = async (file, endpoint, setUploading, onSuccess) => {
    setUploading(true)
    try {
      const fd = new FormData()
      fd.append(endpoint === '/upload/image' ? 'image' : 'file', file)
      const res = await fetch(API_BASE + endpoint, {
        method: 'POST',
        headers: { Authorization: `Bearer ${getToken()}` },
        body: fd,
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.message || 'Upload failed')
      onSuccess(data.url)
      toast.success(endpoint === '/upload/image' ? 'Preview image uploaded!' : 'ZIP file uploaded!',
        { id: 'upload_ok', style: { background:'#0a0a14', color:'white', border:'1px solid var(--border)' } })
    } catch (err) {
      toast.error(err.message, { style: { background:'#0a0a14', color:'white', border:'1px solid var(--border)' } })
    } finally {
      setUploading(false)
    }
  }

  const handleSubmit = async (draft = false) => {
    if (!form.title.trim() || !form.price || !form.category.trim()) {
      return toast.error('Asset Title, Category, and Price are mandatory.', { style: { background:'#0a0a14', color:'white', border:'1px solid var(--border)' } })
    }
    setSubmitting(true)
    try {
      const res = await fetch(`${API_BASE}/assets`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${getToken()}`,
        },
        body: JSON.stringify({
          title:       form.title,
          description: form.description,
          category:    form.category,
          price:       Number(form.price),
          version:     form.version,
          tags:        form.tags.split(',').map(t => t.trim()).filter(Boolean),
          image:       imageUrl,
          status:      draft ? 'draft' : 'pending',
        }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.message || 'Submission failed')
      setIsDraft(draft)
      setSubmitted(true)
      localStorage.removeItem('pixelmart_draft')
      toast.success(draft ? 'Draft saved!' : 'Asset submitted for moderation!',
        { style: { background:'#0a0a14', color:'white', border:'1px solid var(--border)' } })
    } catch (err) {
      toast.error(err.message, { style: { background:'#0a0a14', color:'white', border:'1px solid var(--border)' } })
    } finally {
      setSubmitting(false)
    }
  }

  
  if (submitted) {
    return (
      <div className="flex flex-col items-center py-20 text-center animate-fade-in-up">
        <CheckCircle size={64} className="text-green-500 mb-6" />
        <h3 className="text-2xl font-black mb-2 tracking-tight" style={{ fontFamily:'Syne,sans-serif' }}>{isDraft ? 'Draft Saved Successfully' : 'Asset Submitted for Moderation!'}</h3>
        <p className="text-sm mb-8 max-w-sm text-gray-400 font-medium leading-relaxed">
          {isDraft ? 'Your node framework remains hidden from the public marketplace.' : 'Your logic asset is pending review by our AI moderators and will compile live within seconds.'}
        </p>
        <button className="bg-white hover:bg-gray-200 text-black px-8 py-3.5 rounded-xl font-bold transition-transform hover:-translate-y-1 shadow-[0_4px_20px_rgba(255,255,255,0.2)]" onClick={() => setSubmitted(false)}>
          Push Another Asset
        </button>
      </div>
    )
  }

  return (
    <div className="animate-fade-in-up max-w-[900px]">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-[26px] font-black tracking-tight" style={{ fontFamily:'Syne,sans-serif' }}>Upload Node Definition</h2>
          <p className="text-sm text-gray-400 font-medium">Define marketplace visibility parameters for your framework.</p>
        </div>
      </div>

      <div className="grid gap-8 md:grid-cols-[1fr_340px]">
        <div className="flex flex-col gap-6">
          <div className="rounded-3xl p-6 border shadow-inner" style={{ background:'var(--bg2)', borderColor:'var(--border)' }}>
            <label className="block text-[11px] font-bold uppercase tracking-widest mb-3 text-cyan-400">Component Nomenclature</label>
            <input type="text" placeholder="e.g. Plasma Animation Engine" value={form.title} onChange={e => set('title', e.target.value)}
              className="w-full px-5 py-3.5 rounded-xl text-[14px] font-semibold border outline-none text-white focus:bg-white/5 transition-all"
              style={{ background:'rgba(255,255,255,0.02)', borderColor:'var(--border2)' }}
              onFocus={e => { e.target.style.borderColor='#06b6d4'; e.target.style.boxShadow='0 0 0 4px rgba(6,182,212,0.1)' }}
              onBlur={e => { e.target.style.borderColor='var(--border2)'; e.target.style.boxShadow='none' }} />
          </div>

          <div className="rounded-3xl p-6 border shadow-inner" style={{ background:'var(--bg2)', borderColor:'var(--border)' }}>
            <label className="block text-[11px] font-bold uppercase tracking-widest mb-3 text-purple-400">Technical Description</label>
            <textarea placeholder="Outline payload mechanics and use-cases..." value={form.description} onChange={e => set('description', e.target.value)} rows={6}
              className="w-full px-5 py-4 rounded-xl text-[14px] font-medium border outline-none text-white focus:bg-white/5 transition-all resize-none"
              style={{ background:'rgba(255,255,255,0.02)', borderColor:'var(--border2)' }}
              onFocus={e => { e.target.style.borderColor='#8b5cf6'; e.target.style.boxShadow='0 0 0 4px rgba(139,92,246,0.1)' }}
              onBlur={e => { e.target.style.borderColor='var(--border2)'; e.target.style.boxShadow='none' }} />
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <div className="rounded-3xl p-6 border shadow-inner" style={{ background:'var(--bg2)', borderColor:'var(--border)' }}>
             <label className="block text-[11px] font-bold uppercase tracking-widest mb-3 text-gray-400">Matrix Parameters</label>
             <div className="flex flex-col gap-4">
                <div>
                   <p className="text-[10px] uppercase font-bold text-gray-500 mb-1.5 tracking-wider">Category</p>
                   <select value={form.category} onChange={e => set('category', e.target.value)}
                     className="w-full px-4 py-3 rounded-lg text-[13px] font-bold border outline-none cursor-pointer"
                     style={{ background:'rgba(255,255,255,0.04)', borderColor:'var(--border)' }}>
                     {['UI','Icons','Animation','Fonts','3D','Templates'].map(c => <option key={c}>{c}</option>)}
                   </select>
                </div>
                <div className="grid grid-cols-2 gap-3">
                   <div>
                     <p className="text-[10px] uppercase font-bold text-gray-500 mb-1.5 tracking-wider">Price (USD)</p>
                     <input type="number" placeholder="29" value={form.price} onChange={e => set('price', e.target.value)}
                       className="w-full px-4 py-3 rounded-lg text-[14px] font-black border outline-none text-white focus:border-green-400 transition-colors"
                       style={{ background:'rgba(255,255,255,0.04)', borderColor:'var(--border)' }} />
                   </div>
                   <div>
                     <p className="text-[10px] uppercase font-bold text-gray-500 mb-1.5 tracking-wider">Patch Ver.</p>
                     <input type="text" placeholder="1.0.0" value={form.version} onChange={e => set('version', e.target.value)}
                       className="w-full px-4 py-3 rounded-lg text-[13px] font-bold border outline-none text-gray-300 focus:border-cyan-400 transition-colors"
                       style={{ background:'rgba(255,255,255,0.04)', borderColor:'var(--border)' }} />
                   </div>
                </div>
             </div>
          </div>

          <div className="rounded-3xl p-6 border shadow-inner" style={{ background:'var(--bg2)', borderColor:'var(--border)' }}>
             <label className="block text-[11px] font-bold uppercase tracking-widest mb-3 text-gray-400">Payload Source</label>
             <div className="grid grid-cols-2 gap-3">
               <label className="h-[90px] rounded-xl border border-dashed flex flex-col items-center justify-center cursor-pointer hover:border-cyan-400 hover:bg-cyan-500/5 transition-all" style={{ borderColor:'var(--border2)', background:'rgba(255,255,255,0.02)' }}>
                 <input type="file" accept="image/*" className="hidden" onChange={() => toast.success("Preview Graphic indexed successfully.", { id: 'img_ok', style:{ background:'#0a0a14', color:'white', border:'1px solid var(--border)' }})} />
                 <ImageIcon size={20} className="text-gray-500 mb-2" />
                 <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Image</p>
               </label>
               <label className="h-[90px] rounded-xl border border-dashed flex flex-col items-center justify-center cursor-pointer hover:border-purple-400 hover:bg-purple-500/5 transition-all" style={{ borderColor:'var(--border2)', background:'rgba(255,255,255,0.02)' }}>
                 <input type="file" accept=".zip,.rar,.tar" className="hidden" onChange={() => toast.success("Encrypted Runtime payload indexed.", { id: 'zip_ok', style:{ background:'#0a0a14', color:'white', border:'1px solid var(--border)' }})} />
                 <Box size={20} className="text-gray-500 mb-2" />
                 <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">.ZIP</p>
               </label>
             </div>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-4 mt-8 pt-8 border-t" style={{ borderColor:'var(--border)' }}>
        <button
          className="bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-400 hover:to-cyan-400 text-white font-black shadow-[0_4px_20px_rgba(139,92,246,0.3)] px-10 py-4 rounded-2xl transition-transform hover:-translate-y-1 text-[15px] disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0"
          onClick={() => handleSubmit(false)}
          disabled={submitting}>
          {submitting ? 'Submitting...' : 'Submit Asset'}
        </button>
        <button
          className="px-10 py-4 rounded-2xl font-bold border border-white/10 hover:bg-white/5 transition-colors text-white text-[15px] disabled:opacity-60"
          onClick={() => handleSubmit(true)}
          disabled={submitting}>
          Save as Draft
        </button>
      </div>
    </div>
  )
}

/* ─── Main component ────────────────────────────────────── */
export default function SellerDashboard() {
  const { user } = useAuth()
  const location = useLocation()
  
  // Extract global navigation intent
  const validTabs = ['overview', 'assets', 'upload', 'earnings']
  const requestedTab = new URLSearchParams(location.search).get('tab') || 'overview'
  const tab = validTabs.includes(requestedTab) ? requestedTab : 'overview'

  const [headerVisible, setHeaderVisible] = useState(true)

  // Scroll visibility logic
  useEffect(() => {
    let lastScrollY = window.scrollY
    const handleScroll = () => {
      const currentScrollY = window.scrollY
      if (currentScrollY > lastScrollY && currentScrollY > 150) {
        setHeaderVisible(false) // Scrolling down securely hides Header
      } else if (currentScrollY < lastScrollY) {
        setHeaderVisible(true) // Scrolling up restores
      }
      lastScrollY = currentScrollY
    }
    
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  if (!user) return <Navigate to="/auth" replace />
  if (user.role === 'buyer') return <Navigate to="/dashboard" replace />
  if (user.role === 'admin') return <Navigate to="/admin" replace />

  // ── Real API state ─────────────────────────────────
  // eslint-disable-next-line react-hooks/rules-of-hooks
  const [stats,         setStats]         = useState({ activeAssets:0, totalRevenue:0, totalSales:0, totalViews:0, pendingBalance:0 })
  // eslint-disable-next-line react-hooks/rules-of-hooks
  const [myAssets,      setMyAssets]      = useState([])
  // eslint-disable-next-line react-hooks/rules-of-hooks
  const [earningsTrend, setEarningsTrend] = useState([])
  // eslint-disable-next-line react-hooks/rules-of-hooks
  const [loadingStats,  setLoadingStats]  = useState(true)

  // eslint-disable-next-line react-hooks/rules-of-hooks
  useEffect(() => {
    const fetchSellerData = async () => {
      try {
        const [statsRes, assetsRes, earningsRes] = await Promise.all([
          api.get('/seller/stats'),
          api.get('/seller/assets'),
          api.get('/seller/earnings'),
        ])
        setStats(statsRes.stats || {})
        setMyAssets(assetsRes.assets || [])
        setEarningsTrend(earningsRes.data || [])
      } catch (err) {
        console.error('Seller data fetch error:', err.message)
      } finally {
        setLoadingStats(false)
      }
    }
    if (user) fetchSellerData()
  }, [user])

  const totalEarnings = earningsTrend.reduce((s, m) => s + (m.amount || 0), 0)
  // Fallback chart shape if no earnings yet
  const chartData = earningsTrend.length > 0
    ? earningsTrend
    : [{ month: 'No data', amount: 0 }]

  return (
    <div className="page-enter min-h-screen" style={{ background:'var(--bg)' }}>

      {/* ── Scroll-Aware Header ── */}
      <div 
        className={`border-b relative overflow-hidden transition-all duration-500 ease-in-out origin-top ${headerVisible ? 'opacity-100 max-h-[300px] py-12' : 'opacity-0 max-h-0 py-0 border-transparent'}`} 
        style={{ background:'var(--bg2)', borderColor:'var(--border)' }}>
        <div className="absolute -top-16 right-1/4 w-[600px] h-[400px] rounded-full blur-[100px] pointer-events-none" style={{ background:'rgba(16,185,129,0.06)' }} />
        <div className="max-w-[1240px] mx-auto px-8 relative z-10 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <div className="w-20 h-20 rounded-[20px] shadow-[0_4px_30px_rgba(16,185,129,0.3)] flex items-center justify-center text-[32px] font-black border border-white/10"
                 style={{ background:'linear-gradient(135deg,#10b981,#0891b2)', color:'white' }}>
              {user.name[0].toUpperCase()}
            </div>
            <div>
              <h1 className="text-4xl font-black tracking-tight text-white mb-1.5 drop-shadow-lg" style={{ fontFamily:'Syne,sans-serif' }}>
                {user.name}
              </h1>
              <div className="flex items-center gap-2">
                 <span className="text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded bg-green-500/10 text-green-400 border border-green-500/20 shadow-inner inline-block">
                   Verified Architect Level 2
                 </span>
                 <span className="text-[10px] font-black uppercase tracking-widest text-cyan-500 px-3 py-1">
                   {myAssets.length} Nodes Active
                 </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Full Width Body (Internal Sidebar Purged) ── */}
      <div className="max-w-[1240px] mx-auto px-8 py-12">
        
          {/* ── Overview ── */}
          {tab === 'overview' && (
            <div className="animate-fade-in-up">
              <div className="flex items-center justify-between mb-8">
                 <h2 className="text-[28px] font-black tracking-tight text-white" style={{ fontFamily:'Syne,sans-serif' }}>Executive Overview</h2>
                 <Link to="/seller?tab=upload" className="bg-white/10 hover:bg-white/15 border border-white/10 text-white px-5 py-2.5 rounded-xl font-bold flex items-center gap-2 transition-colors text-[13px]">
                   <Upload size={16}/> Push New Component
                 </Link>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
                <StatCard icon={Box} label="Active Blocks" value={myAssets.length} color="#8b5cf6" />
                <StatCard icon={HandCoins} label="Gross Returns" value={`$${totalEarnings.toLocaleString()}`} color="#10b981" sub="Lifetime" />
                <StatCard icon={ArrowUpRight} label="License Syncs" value={EARNINGS_TREND.reduce((s, m) => s + m.amount/29, 0).toFixed(0)} color="#f59e0b" />
                <StatCard icon={Eye} label="Impressions" value="113.8K" color="#0ea5e9" sub="Last 6 quarters" />
              </div>

              {/* Advanced Revenue Chart */}
              <div className="mb-10 rounded-3xl p-8 border hover:border-white/20 transition-colors shadow-2xl" style={{ background:'var(--bg2)', borderColor:'var(--border)' }}>
                <div className="flex justify-between items-center mb-8">
                  <div>
                    <h3 className="text-xl font-black tracking-tight text-white mb-1.5" style={{ fontFamily:'Syne,sans-serif' }}>Yield Generation</h3>
                    <p className="text-[11px] text-gray-500 font-bold tracking-widest uppercase">Monthly Delta vs Traffic Index</p>
                  </div>
                  <div className="text-right">
                    <p className="text-3xl font-black text-green-400 tracking-tighter drop-shadow-sm">${EARNINGS_TREND[5].amount.toLocaleString()}</p>
                    <p className="text-[11px] font-black uppercase tracking-wider text-green-500 mt-1 bg-green-500/10 inline-block px-2 py-0.5 rounded border border-green-500/20 px-2 shadow-inner">+20.6% vs Epoch</p>
                  </div>
                </div>
                <div className="h-[320px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={EARNINGS_TREND} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
                      <defs>
                        <linearGradient id="colorEarnings" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#10b981" stopOpacity={0.6}/>
                          <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" vertical={false} />
                      <XAxis dataKey="month" stroke="var(--text3)" fontSize={11} tickLine={false} axisLine={false} dy={10} fontWeight="bold"/>
                      <YAxis stroke="var(--text3)" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value}`} dx={-10} fontWeight="bold"/>
                      <Tooltip contentStyle={{ background: '#0a0a14', border: '1px solid var(--border)', borderRadius: '16px', boxShadow:'0 10px 40px rgba(0,0,0,0.5)' }} itemStyle={{ color: '#34d399', fontWeight: 'bold' }} />
                      <Area type="monotone" dataKey="amount" stroke="#10b981" strokeWidth={4} fillOpacity={1} fill="url(#colorEarnings)" activeDot={{ r: 6, fill: 'white' }} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Data Table: Top Performing Assets */}
              <h3 className="text-xl font-black tracking-tight text-white mb-5" style={{ fontFamily:'Syne,sans-serif' }}>Matrix Execution Analytics</h3>
              <div className="rounded-3xl border overflow-hidden shadow-xl" style={{ background:'var(--bg2)', borderColor:'var(--border)' }}>
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b border-white/5 text-[11px] font-bold uppercase tracking-widest text-gray-500 bg-black/40">
                      <th className="px-6 py-5">Logic Component</th>
                      <th className="px-6 py-5">Total Dist</th>
                      <th className="px-6 py-5">Conversion</th>
                      <th className="px-6 py-5 text-right">Gross Output</th>
                    </tr>
                  </thead>
                  <tbody>
                    {myAssets.sort((a,b) => b.sales - a.sales).slice(0, 3).map((item, i) => (
                      <tr key={item.id} className="border-b border-white/5 last:border-0 hover:bg-white/5 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-[14px] flex items-center justify-center text-2xl bg-black/50 border border-white/10 shadow-inner">{item.emoji}</div>
                            <div>
                              <p className="text-[14px] font-bold text-white mb-0.5">{item.title}</p>
                              <p className="text-[11px] uppercase tracking-wider font-bold text-cyan-400">{item.category}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-sm font-black text-gray-300">{item.sales.toLocaleString()} Syncs</td>
                        <td className="px-6 py-4">
                          <span className="text-[11px] font-bold text-cyan-400 bg-cyan-500/10 px-2.5 py-1 rounded border border-cyan-500/20 shadow-inner inline-block">
                            {((item.sales/item.views)*100).toFixed(1)}% Yield
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right font-black text-green-400 text-[16px] tracking-tight">
                          ${(item.price * item.sales).toLocaleString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ── My Assets ── */}
          {tab === 'assets' && (
            <div className="animate-fade-in-up">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-[28px] font-black tracking-tight text-white mb-1" style={{ fontFamily:'Syne,sans-serif' }}>Compiled Frameworks</h2>
                <div className="flex gap-2 bg-[#04040a] border border-white/5 p-1 rounded-xl shadow-inner">
                   <button className="px-5 py-2 rounded-lg text-xs font-bold bg-white/10 text-white shadow-sm">Active (5)</button>
                   <button className="px-5 py-2 rounded-lg text-xs font-bold text-gray-500 hover:text-white transition-colors">Drafts (1)</button>
                </div>
              </div>
              <div className="grid gap-4">
                {myAssets.map(item => {
                  return (
                    <div key={item.id} className="flex flex-col sm:flex-row sm:items-center gap-5 p-5 rounded-3xl border hover:border-white/20 transition-all hover:bg-white/5 hover:-translate-y-1 shadow-md"
                      style={{ background:'var(--bg2)', borderColor:'var(--border)' }}>
                      <div className="w-20 h-20 rounded-2xl flex items-center justify-center text-4xl flex-shrink-0 bg-black/40 border border-white/10 overflow-hidden shadow-inner">
                        {item.img ? <img src={item.img} className="w-full h-full object-cover" alt="" /> : item.emoji}
                      </div>
                      <div className="flex-1 min-w-0 px-2">
                        <p className="text-[17px] font-black text-white mb-1 tracking-tight">{item.title}</p>
                        <p className="text-[11px] text-gray-500 uppercase tracking-widest font-bold">
                          Root Node: {item.category} <span className="mx-2 text-white/20">•</span> Runtime {item.version}
                        </p>
                      </div>
                      <div className="flex items-center gap-6">
                         <div className="text-right">
                            <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mb-1.5">Node State</p>
                            <span className="text-[10px] font-black tracking-widest px-3 py-1 rounded bg-green-500/10 text-green-400 border border-green-500/20 uppercase shadow-inner">
                              Broadcasting
                            </span>
                         </div>
                         <div className="h-10 w-px bg-white/10 hidden sm:block"></div>
                         <p className="font-black text-2xl text-white w-20 text-right tracking-tighter">${item.price}</p>
                         <div className="flex gap-2.5 pl-2">
                           <button className="p-2.5 rounded-xl border border-white/10 bg-[#04040a] hover:bg-white/10 text-gray-400 transition-all shadow-sm"><CopyPlus size={16}/></button>
                           <Link to={`/asset/${item.id}`} className="p-2.5 rounded-xl border border-cyan-500/20 bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 transition-all shadow-inner"><Eye size={16}/></Link>
                         </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          )}

          {/* ── Upload ── */}
          {tab === 'upload' && <UploadForm />}

          {/* ── Earnings & Wallet ── */}
          {tab === 'earnings' && (
            <div className="animate-fade-in-up">
              <h2 className="text-[28px] font-black tracking-tight text-white mb-8" style={{ fontFamily:'Syne,sans-serif' }}>Wallet Routing</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
                <div className="rounded-3xl p-10 border shadow-2xl bg-gradient-to-br from-[#10b981]/10 to-[#0891b2]/5 border-[#10b981]/20 relative overflow-hidden transition-all hover:border-[#10b981]/40">
                  <div className="absolute top-0 right-0 w-48 h-48 bg-[#10b981]/10 rounded-full blur-[60px]"></div>
                   <p className="text-[11px] font-bold uppercase tracking-widest text-[#10b981] mb-2 flex items-center gap-2">
                      <Wallet size={14}/> Node Liquidity Pool
                   </p>
                   <p className="text-6xl font-black text-white tracking-tighter mb-10 drop-shadow-md">$2,450.50</p>
                   <button className="bg-gradient-to-r from-[#10b981] to-[#059669] hover:from-[#059669] hover:to-[#047857] text-white px-10 py-4 rounded-2xl font-black transition-transform w-full sm:w-auto text-[15px] shadow-[0_10px_30px_rgba(16,185,129,0.3)] hover:-translate-y-1" onClick={() => toast.success("Treasury successfully initiated withdrawal pipeline!", { style:{ background:'#0a0a14', color:'white', border:'1px solid var(--border)' }})}>
                     Execute Treasury Pull
                   </button>
                </div>
                
                <div className="rounded-3xl p-10 border shadow-xl hover:border-white/20 transition-colors" style={{ background:'var(--bg2)', borderColor:'var(--border)' }}>
                   <p className="text-[11px] font-bold uppercase tracking-widest text-gray-500 mb-3 flex items-center justify-between">
                     Pending Escrow Block <span className="bg-orange-500/10 px-2 py-0.5 rounded text-[10px] text-orange-400 border border-orange-500/20 shadow-inner inline-block">T+14 LOCK</span>
                   </p>
                   <p className="text-5xl font-black text-gray-100 tracking-tighter mb-8 drop-shadow-sm opacity-80">$840.00</p>
                   
                   <div className="space-y-4">
                      <div className="flex justify-between items-center text-[13px] border-t border-white/5 pt-4">
                         <span className="text-gray-500 font-bold uppercase tracking-wider">Gross Capital Generated</span>
                         <span className="font-black text-white text-[15px]">${totalEarnings.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between items-center text-[13px] border-t border-white/5 pt-4">
                         <span className="text-gray-500 font-bold uppercase tracking-wider">Automated Release Node</span>
                         <span className="font-black text-white text-[15px]">1st of Month</span>
                      </div>
                   </div>
                </div>
              </div>

              <div className="rounded-3xl border overflow-hidden shadow-xl" style={{ borderColor:'var(--border)', background:'var(--bg2)' }}>
                <table className="w-full text-left">
                  <thead>
                    <tr className="bg-black/30 border-b border-white/5 text-[10px] font-bold uppercase tracking-widest text-gray-500">
                      {['Ledger Block','Validated Gross','Compiled Syncs','Execution Logic'].map(h => <th key={h} className="px-8 py-5">{h}</th>)}
                    </tr>
                  </thead>
                  <tbody>
                    {[...EARNINGS_TREND].reverse().map((m, i) => (
                      <tr key={m.month} className="border-b border-white/5 last:border-0 hover:bg-white/5 transition-colors">
                        <td className="px-8 py-5 font-bold text-white text-[13px]">{m.month} 2026</td>
                        <td className="px-8 py-5 font-black text-green-400 text-[15px]">${m.amount.toLocaleString()}</td>
                        <td className="px-8 py-5 font-bold text-gray-400 text-[13px]">{m.views > 20000 ? Math.floor(m.amount/29) : 24} Node Passes</td>
                        <td className="px-8 py-5">
                          {i === 0 ? (
                            <span className="text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded bg-yellow-500/10 text-yellow-500 border border-yellow-500/20 shadow-inner flex items-center gap-1.5 w-max"><span className="w-1.5 h-1.5 bg-yellow-500 rounded-full animate-pulse"></span> Verifying</span>
                          ) : (
                            <span className="text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded bg-green-500/10 text-green-400 border border-green-500/20 shadow-inner w-max block">Clearance Met</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

      </div>

      <Footer />
    </div>
  )
}
