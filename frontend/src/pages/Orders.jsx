import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Package, CheckCircle2, Download, ShoppingBag } from 'lucide-react'
import Footer from '../components/Footer'
import { useAuth } from '../context/AuthContext'
import api from '../lib/api'

/* ─── Format date ─────────────────────────────────────── */
function formatDate(iso) {
  if (!iso) return '—'
  return new Date(iso).toLocaleDateString('en-US', { year:'numeric', month:'short', day:'numeric' })
}

/* ─── Status badge ─────────────────────────────────────── */
function StatusBadge({ status }) {
  const colors = {
    completed: { bg:'rgba(16,185,129,0.1)', color:'#34d399', border:'rgba(16,185,129,0.3)', label:'Completed' },
    pending:   { bg:'rgba(245,158,11,0.1)',  color:'#fbbf24', border:'rgba(245,158,11,0.3)',  label:'Pending'   },
    refunded:  { bg:'rgba(239,68,68,0.1)',   color:'#f87171', border:'rgba(239,68,68,0.3)',   label:'Refunded'  },
  }
  const s = colors[status] || colors.pending
  return (
    <span className="text-[11px] font-black uppercase tracking-widest px-3 py-1 rounded-full"
          style={{ background: s.bg, color: s.color, border:`1px solid ${s.border}` }}>
      {s.label}
    </span>
  )
}

export default function Orders() {
  const { user } = useAuth()
  const [orders,  setOrders]  = useState([])
  const [loading, setLoading] = useState(true)
  const [error,   setError]   = useState(null)

  useEffect(() => {
    const fetchOrders = async () => {
      if (!user) return
      setLoading(true)
      try {
        const data = await api.get('/orders')
        setOrders(data.orders || [])
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    fetchOrders()
  }, [user])

  return (
    <div className="page-enter min-h-screen" style={{ background: 'var(--bg)' }}>

      {/* Header */}
      <div className="border-b py-12 relative overflow-hidden"
           style={{ background: 'var(--bg2)', borderColor: 'var(--border)' }}>
        <div className="absolute -top-16 left-1/4 w-[400px] h-[260px] rounded-full blur-[80px] pointer-events-none"
             style={{ background: 'rgba(6,182,212,0.08)' }} />
        <div className="max-w-[900px] mx-auto px-6 relative z-10">
          <div className="flex items-center gap-2 text-sm mb-5 font-semibold" style={{ color: 'var(--text3)' }}>
            <Link to="/" className="hover:text-purple-400 transition-colors">Home</Link>
            <span>/</span>
            <span style={{ color: 'var(--text2)' }}>My Orders</span>
          </div>
          <h1 className="text-[clamp(28px,4vw,44px)] font-black tracking-tight flex items-center gap-3"
              style={{ fontFamily: 'Syne,sans-serif' }}>
            <ShoppingBag className="text-cyan-400" size={36} />
            My Orders
          </h1>
          {!loading && (
            <p className="mt-2 text-sm font-medium" style={{ color: 'var(--text3)' }}>
              {orders.length} order{orders.length !== 1 ? 's' : ''}
            </p>
          )}
        </div>
      </div>

      {/* Body */}
      <div className="max-w-[900px] mx-auto px-6 py-10 animate-fade-in-up">

        {/* Loading */}
        {loading && (
          <div className="flex flex-col gap-4">
            {Array(3).fill(0).map((_, i) => (
              <div key={i} className="rounded-2xl border h-32 animate-pulse" style={{ background:'var(--bg2)', borderColor:'var(--border)' }} />
            ))}
          </div>
        )}

        {/* Error */}
        {error && !loading && (
          <div className="flex flex-col items-center py-16 text-center">
            <div className="text-5xl mb-4">⚠️</div>
            <h3 className="text-xl font-bold mb-2">Could not load orders</h3>
            <p className="text-sm" style={{ color:'var(--text3)' }}>{error}</p>
          </div>
        )}

        {/* Empty */}
        {!loading && !error && orders.length === 0 && (
          <div className="flex flex-col items-center py-24 text-center border rounded-3xl"
               style={{ borderColor: 'var(--border2)', background: 'var(--bg2)' }}>
            <Package size={64} className="mb-6 opacity-30 text-purple-400" />
            <h3 className="text-xl font-bold mb-2 tracking-tight" style={{ fontFamily: 'Syne,sans-serif' }}>No orders yet</h3>
            <p className="text-sm mb-6 font-medium" style={{ color: 'var(--text3)' }}>
              Browse the marketplace and make your first purchase.
            </p>
            <Link to="/browse" className="btn-primary px-8 py-3 text-[14px] shadow-[0_4px_20px_rgba(139,92,246,0.3)]">
              Browse Marketplace
            </Link>
          </div>
        )}

        {/* Orders list */}
        {!loading && !error && orders.length > 0 && (
          <div className="flex flex-col gap-5">
            {orders.map(order => (
              <div key={order._id} className="rounded-2xl border overflow-hidden"
                   style={{ background: 'var(--bg2)', borderColor: 'var(--border)' }}>

                {/* Order header */}
                <div className="flex items-center justify-between px-6 py-4 border-b"
                     style={{ background: 'rgba(255,255,255,0.02)', borderColor: 'var(--border)' }}>
                  <div className="flex items-center gap-3">
                    <CheckCircle2 size={18} className="text-emerald-400" />
                    <span className="text-[13px] font-black tracking-tight text-white">
                      #{order._id.slice(-8).toUpperCase()}
                    </span>
                    <span className="text-[11px] font-bold uppercase tracking-widest" style={{ color: 'var(--text3)' }}>
                      {formatDate(order.createdAt)}
                    </span>
                  </div>
                  <StatusBadge status={order.status} />
                </div>

                {/* Order items */}
                <div className="px-6 py-4 flex flex-col gap-3">
                  {order.items.map((item, idx) => {
                    const asset = item.asset || {}
                    return (
                      <div key={idx} className="flex items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                               style={{ background: 'rgba(139,92,246,0.1)' }}>
                            {asset.emoji || '🎨'}
                          </div>
                          <div>
                            <p className="text-[14px] font-bold text-white">{item.title || asset.title || 'Unknown Asset'}</p>
                            <p className="text-[11px] uppercase tracking-wider font-bold" style={{ color: 'var(--text3)' }}>
                              {asset.category || '—'}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          <span className="text-[15px] font-black" style={{ color: '#a78bfa' }}>${item.price}</span>
                          <button
                            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[12px] font-bold transition-colors"
                            style={{ background:'rgba(6,182,212,0.1)', color:'#22d3ee', border:'1px solid rgba(6,182,212,0.2)' }}
                            onClick={() => alert('Download will be available when file upload is connected')}>
                            <Download size={13} /> Download
                          </button>
                        </div>
                      </div>
                    )
                  })}
                </div>

                {/* Order footer */}
                <div className="flex items-center justify-between px-6 py-3 border-t"
                     style={{ borderColor: 'var(--border)', background: 'rgba(255,255,255,0.01)' }}>
                  <span className="text-[12px] font-bold uppercase tracking-widest" style={{ color: 'var(--text3)' }}>
                    Order Total
                  </span>
                  <span className="text-[20px] font-black" style={{ fontFamily:'Syne,sans-serif', color:'#8b5cf6' }}>
                    ${order.total}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <Footer />
    </div>
  )
}
