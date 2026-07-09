import { useParams, useNavigate, Link } from 'react-router-dom'
import { useState, useEffect } from 'react'
import api from '../lib/api'
import AssetCard from '../components/AssetCard'
import { useCart } from '../context/CartContext'
import Footer from '../components/Footer'
import { Search, Lock, Package, Infinity as InfinityIcon, RefreshCw, ShoppingCart, Zap, Star, StarHalf, FileType2 } from 'lucide-react'

/* ─── Category accent colours (mirrors AssetCard) ───── */
const CAT_COLORS = {
  UI:        '#8b5cf6',
  Icons:     '#0891b2',
  Animation: '#ea580c',
  Fonts:     '#0d9488',
  '3D':      '#db2777',
}

/* ─── Star rating display ────────────────────────────── */
function Stars({ rating }) {
  const full  = Math.floor(rating)
  const half  = rating % 1 >= 0.5
  const empty = 5 - full - (half ? 1 : 0)
  return (
    <span className="flex items-center gap-1" aria-label={`${rating} out of 5 stars`}>
      {Array(full).fill(0).map((_,i) => <Star key={`f${i}`} size={16} fill="var(--amber)" color="var(--amber)"/>)}
      {half && <StarHalf key="h" size={16} fill="var(--amber)" color="var(--amber)"/>}
      {Array(empty).fill(0).map((_,i) => <Star key={`e${i}`} size={16} color="var(--text3)"/>)}
    </span>
  )
}

/* ─── File list row ──────────────────────────────────── */
function FileRow({ filename }) {
  const ext = filename.split('.').pop().toUpperCase()
  const extColors = { FIG:'#a78bfa', ZIP:'#34d399', PDF:'#f87171', JSON:'#60a5fa', JS:'#fbbf24' }
  return (
    <div
      className="flex items-center justify-between px-4 py-3 rounded-xl border transition-colors hover:bg-white/5"
      style={{ background:'rgba(255,255,255,0.03)', borderColor:'var(--border)' }}
    >
      <div className="flex items-center gap-3">
        <span
          className="text-[10px] font-black px-2 py-0.5 rounded-md flex items-center gap-1"
          style={{ background: extColors[ext] ? `${extColors[ext]}20` : 'rgba(255,255,255,0.08)', color: extColors[ext] || 'var(--text2)' }}
        >
          <FileType2 size={12}/> {ext}
        </span>
        <span className="text-sm font-semibold" style={{ color:'var(--text2)' }}>{filename}</span>
      </div>
      <span className="text-xs font-bold uppercase tracking-widest" style={{ color:'var(--text3)' }}>Included</span>
    </div>
  )
}

/* ─── AssetDetails page ──────────────────────────────── */
export default function AssetDetails() {
  const { id }     = useParams()
  const navigate   = useNavigate()
  const { add, items } = useCart()

  const [asset,   setAsset]   = useState(null)
  const [related, setRelated] = useState([])
  const [loading, setLoading] = useState(true)
  const [notFound, setNotFound] = useState(false)

  useEffect(() => {
    const fetchAsset = async () => {
      setLoading(true)
      try {
        const data = await api.get(`/assets/${id}`)
        setAsset(data.asset)
        // Fetch related assets in same category
        const rel = await api.get(`/assets?category=${data.asset.category}&limit=4`)
        setRelated(rel.assets.filter(a => a._id !== data.asset._id).slice(0, 3))
      } catch {
        setNotFound(true)
      } finally {
        setLoading(false)
      }
    }
    fetchAsset()
  }, [id])

  /* ── Loading state ── */
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 rounded-full border-4 border-purple-500/30 border-t-purple-500 animate-spin" />
          <p className="text-sm font-medium" style={{ color: 'var(--text3)' }}>Loading asset…</p>
        </div>
      </div>
    )
  }

  /* ── 404 state ── */
  if (notFound || !asset) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 page-enter">
        <div className="w-24 h-24 rounded-full flex items-center justify-center bg-white/5 border border-white/10 mb-4">
          <Search size={40} className="text-purple-400 opacity-50" />
        </div>
        <h1 className="text-3xl font-black tracking-tight" style={{ fontFamily:'Syne,sans-serif' }}>Asset not found</h1>
        <p className="text-sm font-medium" style={{ color:'var(--text3)' }}>The asset with ID "{id}" does not exist.</p>
        <button className="btn-primary px-8 py-3.5 mt-4 text-[14px]" onClick={() => navigate('/browse')}>
          Return to Marketplace
        </button>
      </div>
    )
  }

  const [c1, c2]   = asset.color.split(',')
  const catColor   = CAT_COLORS[asset.category] || '#8b5cf6'
  const thumbGrad  = `linear-gradient(135deg, ${c1}30, ${c2}44)`
  const inCart     = items.some(i => (i._id || i.id) === (asset._id || asset.id))

  return (
    <div className="page-enter">

      {/* ── Breadcrumb ── */}
      <div className="border-b" style={{ background:'var(--bg2)', borderColor:'var(--border)' }}>
        <div className="max-w-[1180px] mx-auto px-6 py-4 flex items-center gap-3 text-[13px] font-bold uppercase tracking-wider text-gray-500">
          <Link to="/" className="hover:text-purple-400 transition-colors">Home</Link>
          <span>/</span>
          <Link to="/browse" className="hover:text-purple-400 transition-colors">Marketplace</Link>
          <span>/</span>
          <span className="text-gray-300">{asset.title}</span>
        </div>
      </div>

      {/* ── Main content ── */}
      <div className="max-w-[1180px] mx-auto px-6 py-12">
        <div className="grid gap-10" style={{ gridTemplateColumns:'1fr 400px', alignItems:'start' }}>

          {/* ── LEFT: preview + tabs ── */}
          <div className="animate-fade-in-up">
            <div className="w-full rounded-3xl flex items-center justify-center mb-6 relative overflow-hidden border"
                 style={{ height:380, background: thumbGrad, borderColor:'var(--border2)' }}>
              <div className="absolute inset-0 pointer-events-none" style={{ background:`radial-gradient(ellipse at 50% 50%, ${c1}22, transparent 70%)` }}/>
              <span className="relative z-10 select-none text-[130px]" style={{ filter:'drop-shadow(0 8px 32px rgba(0,0,0,0.4))' }}>
                {asset.emoji}
              </span>

              <span className="absolute top-5 left-5 text-[11px] font-black uppercase tracking-widest text-white px-4 py-2 rounded-lg" style={{ background: catColor }}>
                {asset.category}
              </span>
              {asset.badge && (
                <span className="absolute top-5 left-32 text-[11px] font-black uppercase tracking-widest text-white px-4 py-2 rounded-lg" style={{ background:'#f59e0b' }}>
                  {asset.badge}
                </span>
              )}
            </div>

            <div className="rounded-3xl p-8 mb-6 border" style={{ background:'var(--bg3)', borderColor:'var(--border)' }}>
              <h2 className="text-[17px] font-black tracking-tight mb-4 uppercase" style={{ fontFamily:'Syne,sans-serif' }}>Asset Description</h2>
              <p className="text-[15px] leading-relaxed font-medium" style={{ color:'var(--text2)' }}>
                {asset.description}
              </p>
            </div>


            <div className="mb-2" />

            <div className="rounded-3xl p-8 border" style={{ background:'var(--bg3)', borderColor:'var(--border)' }}>
              <h2 className="text-[17px] font-black tracking-tight mb-6 uppercase" style={{ fontFamily:'Syne,sans-serif' }}>Files included</h2>
              <div className="flex flex-col gap-3">{asset.files.map(f => <FileRow key={f} filename={f} />)}</div>
            </div>
          </div>

          {/* ── RIGHT: purchase panel ── */}
          <div className="sticky top-[90px] flex flex-col gap-4 animate-fade-in-up">

            {/* Price card */}
            <div className="rounded-3xl p-8 border shadow-[0_10px_40px_rgba(0,0,0,0.4)]" style={{ background:'var(--bg2)', borderColor:'var(--border2)' }}>
              <h1 className="text-[32px] font-black tracking-tight leading-tight mb-2" style={{ fontFamily:'Syne,sans-serif' }}>{asset.title}</h1>
              <p className="text-[13px] font-semibold mb-6 flex items-center gap-1.5" style={{ color:'var(--text3)' }}>
                Deployed by{' '}
                <span className="cursor-pointer hover:underline text-purple-400 font-bold" onClick={() => navigate('/creators')}>{asset.author}</span>
              </p>

              <div className="flex items-center gap-3 mb-6 bg-white/5 w-max px-3 py-1.5 rounded-lg border border-white/10">
                <Stars rating={asset.rating} />
                <span className="text-[14px] font-black" style={{ color:'var(--amber)' }}>{asset.rating}</span>
                <span className="text-[11px] uppercase tracking-wider font-bold" style={{ color:'var(--text3)' }}>({asset.sales.toLocaleString()} sales)</span>
              </div>

              <div className="flex items-end gap-2 mb-8">
                <span className="text-[48px] font-black leading-none tracking-tighter" style={{ fontFamily:'Syne,sans-serif', color:'#a78bfa' }}>${asset.price}</span>
                <span className="text-[11px] font-bold uppercase tracking-widest mb-1.5" style={{ color:'var(--text3)' }}>One-time · Commercial</span>
              </div>

              <div className="flex flex-col gap-3">
                <button className="bg-white/5 hover:bg-white/10 border border-white/10 text-white font-bold w-full justify-center text-[14px] py-4 rounded-xl flex items-center gap-2 transition-colors disabled:opacity-50"
                        onClick={() => add(asset)} disabled={inCart}>
                  {inCart ? <>Added to Cart</> : <><ShoppingCart size={18}/> Push into Cart</>}
                </button>
                <button className="bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-400 hover:to-purple-400 font-black w-full justify-center text-[14px] py-4 rounded-xl shadow-[0_4px_20px_rgba(6,182,212,0.3)] transition-transform hover:-translate-y-1 flex items-center gap-2 text-white"
                        onClick={() => { add(asset); navigate('/cart') }}>
                  <Zap size={18}/> Direct Unlock — ${asset.price}
                </button>
              </div>
            </div>

            {/* Meta info card */}
            <div className="rounded-3xl p-6 border" style={{ background:'var(--bg3)', borderColor:'var(--border)' }}>
              {[
                ['Version Build',    asset.version],
                ['Last Patch', asset.updated],
                ['Engine Category',   asset.category],
                ['Licence Scope',    'Commercial Node'],
                ['SLA Support',    '6 Months included'],
              ].map(([label, value]) => (
                <div key={label} className="flex justify-between items-center py-3 border-b border-dashed last:border-b-0" style={{ borderColor:'var(--border)' }}>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-gray-500">{label}</span>
                  <span className="text-[13px] font-black" style={{ color:'var(--text2)' }}>{value}</span>
                </div>
              ))}
            </div>

            {/* Trust badges */}
            <div className="rounded-3xl p-6 border" style={{ background:'var(--bg3)', borderColor:'var(--border)' }}>
              {[
                [Lock, 'Secure encrypted tunnel checkout'],
                [Package, 'Instant extraction post-purchase'],
                [InfinityIcon,  'Lifetime node access to source'],
                [RefreshCw, 'Free matrix updates · v' + asset.version],
              ].map(([Icon, text]) => (
                <div key={text} className="flex items-center gap-4 py-2.5">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-white/5 border border-white/10 text-purple-400">
                    <Icon size={14}/>
                  </div>
                  <span className="text-[12px] font-bold text-gray-400">{text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Related assets ── */}
        {related.length > 0 && (
          <div className="mt-20 border-t pt-16" style={{ borderColor:'var(--border)' }}>
            <div className="flex items-end justify-between mb-8">
              <div>
                <p className="text-[11px] font-black uppercase tracking-widest mb-2" style={{ color:'var(--p1)' }}>Correlated Engine Nodes</p>
                <h2 className="text-[clamp(28px,3vw,36px)] font-black tracking-tight text-white mb-2" style={{ fontFamily:'Syne,sans-serif' }}>
                  Similar {asset.category} Logic
                </h2>
              </div>
              <button className="text-[13px] font-bold uppercase tracking-wider transition-colors hover:text-white pb-3 border-b-2 border-transparent hover:border-purple-400"
                style={{ color:'#a78bfa' }} onClick={() => navigate('/browse')}>
                Load Matrix →
              </button>
            </div>
            <div className="grid gap-5" style={{ gridTemplateColumns:'repeat(auto-fill,minmax(270px,1fr))' }}>
              {related.map(a => <AssetCard key={a.id} asset={a} />)}
            </div>
          </div>
        )}
      </div>

      <Footer />
    </div>
  )
}
