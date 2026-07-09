import { useState } from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { ASSETS } from '../data/assets'
import Footer from '../components/Footer'
import { LayoutDashboard, Users, ShieldCheck, FileText, Settings, ShieldAlert, CheckCircle, XCircle, Send, Activity, UserCheck, Search, Download, DollarSign, ShoppingBag, Clock } from 'lucide-react'
import toast from 'react-hot-toast'

const TABS = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'users', label: 'Users', icon: Users },
  { id: 'assets', label: 'Asset Moderation', icon: ShieldCheck },
  { id: 'orders', label: 'Orders', icon: ShoppingBag },
  { id: 'reports', label: 'Reports', icon: FileText },
  { id: 'settings', label: 'Platform Settings', icon: Settings },
]

/* ─── Demo users ────────────────────────────────────────── */
const DEMO_USERS = [
  { id: 1, name: 'Sarah Chen', email: 'sarah@example.com', role: 'creator', status: 'active', joined: 'Jan 2026', assets: 12, sales: '$4,820' },
  { id: 2, name: 'Marcus Webb', email: 'marcus@example.com', role: 'creator', status: 'active', joined: 'Dec 2025', assets: 8, sales: '$2,100' },
  { id: 3, name: 'Jamie Reeves', email: 'jamie@example.com', role: 'buyer', status: 'active', joined: 'Feb 2026', assets: 0, sales: '-' },
  { id: 4, name: 'Priya Sharma', email: 'priya@example.com', role: 'creator', status: 'pending', joined: 'Mar 2026', assets: 3, sales: '$340' },
  { id: 5, name: 'Alex Torres', email: 'alex@example.com', role: 'buyer', status: 'banned', joined: 'Nov 2025', assets: 0, sales: '-' },
  { id: 6, name: 'Kenji Nakamura', email: 'kenji@example.com', role: 'creator', status: 'active', joined: 'Jan 2026', assets: 20, sales: '$8,700' },
]

/* ─── Demo orders ──────────────────────────────────────── */
const DEMO_ORDERS = [
  { id: 'ORD-001', user: 'Sarah Chen', email: 'sarah@example.com', product: 'Aurora UI Kit', price: 49, status: 'completed', date: 'Mar 20, 2026' },
  { id: 'ORD-002', user: 'Jamie Reeves', email: 'jamie@example.com', product: 'Minimal Icon Pack', price: 19, status: 'completed', date: 'Mar 19, 2026' },
  { id: 'ORD-003', user: 'Alex Torres', email: 'alex@example.com', product: 'Neon 3D Bundle', price: 89, status: 'pending', date: 'Mar 18, 2026' },
  { id: 'ORD-004', user: 'Marcus Webb', email: 'marcus@example.com', product: 'Glass UI System', price: 69, status: 'completed', date: 'Mar 17, 2026' },
  { id: 'ORD-005', user: 'Priya Sharma', email: 'priya@example.com', product: 'Typography Pack', price: 29, status: 'refunded', date: 'Mar 15, 2026' },
  { id: 'ORD-006', user: 'Kenji Nakamura', email: 'kenji@example.com', product: 'Motion Pack Pro', price: 129, status: 'completed', date: 'Mar 14, 2026' },
]

/* ─── Stat card ─────────────────────────────────────────── */
function StatCard({ icon: Icon, label, value, color, delta }) {
  return (
    <div className="rounded-3xl p-6 border transition-all duration-300" style={{ background: 'var(--bg3)', borderColor: 'var(--border)' }}>
      <div className="flex items-center justify-between mb-4">
        <div className="w-12 h-12 rounded-xl flex items-center justify-center border shadow-lg"
          style={{ background: color + '15', borderColor: color + '30', color: color }}>
          <Icon size={24} />
        </div>
        {delta && (
          <span className="text-[11px] font-black uppercase tracking-widest px-2.5 py-1 rounded shadow-sm"
            style={{ background: 'rgba(16,185,129,0.15)', color: '#34d399' }}>{delta}</span>
        )}
      </div>
      <div className="text-3xl font-black tracking-tight text-white mb-1" style={{ fontFamily: 'Syne,sans-serif' }}>{value}</div>
      <div className="text-xs uppercase tracking-widest font-bold" style={{ color: 'var(--text3)' }}>{label}</div>
    </div>
  )
}

/* ─── Status badge ──────────────────────────────────────── */
function StatusBadge({ status }) {
  const map = {
    active: { bg: 'rgba(16,185,129,0.15)', text: '#34d399', label: 'Active' },
    pending: { bg: 'rgba(245,158,11,0.15)', text: '#f59e0b', label: 'Pending Review' },
    banned: { bg: 'rgba(239,68,68,0.15)', text: '#ef4444', label: 'Banned' },
    rejected: { bg: 'rgba(239,68,68,0.15)', text: '#ef4444', label: 'Rejected' },
  }
  const s = map[status] || map.pending
  return (
    <span className="text-[10px] font-black tracking-widest px-2.5 py-1 rounded uppercase shadow-sm border"
      style={{ background: s.bg, color: s.text, borderColor: s.text + '20' }}>{s.label}</span>
  )
}

/* ─── Main ──────────────────────────────────────────────── */
export default function AdminPanel() {
  const { user } = useAuth()
  const [tab, setTab] = useState('overview')
  const [users, setUsers] = useState(DEMO_USERS)
  const [assetStatuses, setAssetStatuses] = useState(
    Object.fromEntries(ASSETS.map(a => [a.id, a.id === '3' || a.id === '4' ? 'pending' : 'active']))
  )
  const [userFilter, setUserFilter] = useState('all')
  const [searchVal, setSearchVal] = useState('')
  const [announcement, setAnnouncement] = useState('')

  // Role guard
  if (!user) return <Navigate to="/auth" replace />
  if (user.role !== 'admin') return <Navigate to="/dashboard" replace />

  const toggleUser = (id, status) => {
    setUsers(u => u.map(x => x.id === id ? { ...x, status } : x))
    toast.success(`User status updated to ${status}.`)
  }

  const handleBroadcast = () => {
    if (!announcement.trim()) return
    toast("Global Announcement Broadcasted to all generic clients!", { icon: '📢', style: { background: '#ef4444', color: 'white', fontWeight: 'bold' } })
    setAnnouncement('')
  }

  const filteredUsers = users.filter(u => {
    const matchRole = userFilter === 'all' || u.role === userFilter
    const matchSearch = !searchVal || u.name.toLowerCase().includes(searchVal.toLowerCase()) || u.email.toLowerCase().includes(searchVal.toLowerCase())
    return matchRole && matchSearch
  })

  return (
    <div className="page-enter min-h-screen" style={{ background: 'var(--bg)' }}>

      {/* ── Header ── */}
      <div className="border-b py-10 relative overflow-hidden"
        style={{ background: 'var(--bg2)', borderColor: 'var(--border)' }}>
        <div className="absolute -top-16 right-1/4 w-[500px] h-[300px] rounded-full blur-[100px] pointer-events-none" style={{ background: 'rgba(239,68,68,0.08)' }} />
        <div className="max-w-[1180px] mx-auto px-6 relative z-10 flex items-center justify-between">
          <div className="flex items-center gap-5">
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center border shadow-[0_4px_30px_rgba(239,68,68,0.2)]"
              style={{ background: 'linear-gradient(135deg,#ef4444,#8b5cf6)', borderColor: 'rgba(239,68,68,0.4)', color: 'white' }}>
              <ShieldAlert size={28} />
            </div>
            <div>
              <h1 className="text-3xl font-black tracking-tight text-white mb-1" style={{ fontFamily: 'Syne,sans-serif' }}>System Administrator</h1>
              <p className="text-xs font-bold uppercase tracking-widest text-red-400">
                Active Session: {user.name}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 px-5 py-2.5 rounded-xl border text-sm font-bold shadow-inner" style={{ background: 'rgba(16,185,129,0.1)', borderColor: 'rgba(16,185,129,0.3)', color: '#34d399' }}>
            <span className="w-2 h-2 rounded-full bg-emerald-400" style={{ animation: 'glowPulse 2s infinite' }} />
            All systems operational
          </div>
        </div>
      </div>

      {/* ── Body ── */}
      <div className="max-w-[1180px] mx-auto px-6 py-10 flex flex-col md:flex-row gap-8">

        {/* Sidebar */}
        <aside className="w-full md:w-[240px] flex-shrink-0">
          <nav className="flex flex-col gap-1.5 sticky top-[90px]">
            {TABS.map(t => {
              const Icon = t.icon
              return (
                <button key={t.id} onClick={() => setTab(t.id)}
                  className={`flex items-center gap-3 px-4 py-3.5 rounded-xl text-[14px] font-bold text-left transition-all duration-200 group ${tab === t.id ? 'bg-red-500/15 text-red-400 border border-red-500/30 shadow-[0_0_15px_rgba(239,68,68,0.1)]' : 'text-gray-400 border border-transparent hover:bg-white/5 hover:text-white'}`}>
                  <Icon size={18} className={tab === t.id ? 'text-red-400' : 'text-gray-500 group-hover:text-gray-300'} />
                  {t.label}
                </button>
              )
            })}
          </nav>
        </aside>

        {/* Content */}
        <main className="flex-1 min-w-0">

          {/* ── Overview ── */}
          {tab === 'overview' && (
            <div className="animate-fade-in-up">
              <h2 className="text-2xl font-black mb-6 text-white" style={{ fontFamily: 'Syne,sans-serif' }}>Platform Global Metrics</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                <StatCard icon={Users} label="Total Users" value="12,840" color="#8b5cf6" delta="+4.2%" />
                <StatCard icon={DollarSign} label="Monthly Revenue" value="$48,200" color="#10b981" delta="+12%" />
                <StatCard icon={Activity} label="Total Assets" value={ASSETS.length} color="#0891b2" />
                <StatCard icon={ShieldAlert} label="Pending Reviews" value={Object.values(assetStatuses).filter(s => s === 'pending').length} color="#f59e0b" delta="Action Req." />
              </div>

              {/* General Broadcast System */}
              <div className="mb-8 rounded-3xl p-8 border hover:border-red-500/30 transition-colors" style={{ background: 'var(--bg2)', borderColor: 'var(--border)' }}>
                <h3 className="text-lg font-black text-white mb-2 tracking-tight">Platform Announcement Manager</h3>
                <p className="text-[13px] text-gray-400 mb-6 font-medium">Broadcast a global alert banner (NotifBar) to all active clients immediately. Use for Flash Sales or Maintenance triggers.</p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <input type="text" value={announcement} onChange={e => setAnnouncement(e.target.value)} placeholder="e.g. ⚡ FLASH SALE: 50% OFF UNTIL MIDNIGHT"
                    className="flex-1 rounded-xl px-5 py-3.5 text-sm border focus:outline-none text-white transition-all font-semibold"
                    style={{ background: 'rgba(255,255,255,0.02)', borderColor: 'var(--border2)' }}
                    onFocus={e => { e.target.style.borderColor = '#ef4444'; e.target.style.boxShadow = '0 0 0 4px rgba(239,68,68,0.1)' }}
                    onBlur={e => { e.target.style.borderColor = 'var(--border2)'; e.target.style.boxShadow = 'none' }} />
                  <button onClick={handleBroadcast} className="bg-red-500 hover:bg-red-400 text-white font-bold px-8 py-3.5 rounded-xl transition-colors shadow-[0_4px_20px_rgba(239,68,68,0.3)] flex items-center justify-center gap-2 w-full sm:w-auto">
                    Broadcast Global <Send size={16} />
                  </button>
                </div>
              </div>

              {/* Recent activity feed */}
              <h3 className="text-[14px] uppercase tracking-widest font-bold mb-4 mt-10" style={{ color: 'var(--text2)' }}>Live Server Activity Feed</h3>
              <div className="rounded-3xl border overflow-hidden" style={{ borderColor: 'var(--border)', background: 'var(--bg2)' }}>
                {[
                  { icon: ShieldCheck, text: 'Review passed for asset: "Aurora UI Kit"', time: '2 min ago', color: '#10b981' },
                  { icon: UserCheck, text: 'New verified creator account created', time: '14 min ago', color: '#06b6d4' },
                  { icon: DollarSign, text: 'Automated Platform Payout processed', time: '1 hr ago', color: '#f59e0b' },
                  { icon: ShieldAlert, text: 'DMCA Takedown Notice received', time: '3 hrs ago', color: '#ef4444' },
                  { icon: LayoutDashboard, text: 'System backup executed successfully', time: '5 hrs ago', color: '#8b5cf6' },
                ].map((item, i, arr) => (
                  <div key={i} className="flex items-center gap-4 px-6 py-4 hover:bg-white/5 transition-colors"
                    style={{ borderBottom: i < arr.length - 1 ? '1px solid var(--border)' : 'none' }}>
                    <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ background: item.color + '15', color: item.color, border: `1px solid ${item.color}30` }}><item.icon size={16} /></div>
                    <span className="text-sm font-semibold flex-1 text-white">{item.text}</span>
                    <span className="text-[11px] font-bold uppercase tracking-wider flex-shrink-0" style={{ color: 'var(--text3)' }}>{item.time}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ── Users ── */}
          {tab === 'users' && (
            <div className="animate-fade-in-up">
              <h2 className="text-2xl font-black mb-6 text-white" style={{ fontFamily: 'Syne,sans-serif' }}>User Matrix Control</h2>

              {/* Filters */}
              <div className="flex flex-col sm:flex-row gap-3 mb-6">
                <div className="relative flex-1 max-w-sm">
                  <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                  <input type="text" placeholder="Search user ID or email…" value={searchVal} onChange={e => setSearchVal(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 rounded-xl text-sm border focus:outline-none text-white transition-all shadow-inner font-semibold"
                    style={{ background: 'rgba(255,255,255,0.03)', borderColor: 'var(--border2)' }}
                    onFocus={e => { e.target.style.borderColor = '#ef4444'; e.target.style.boxShadow = '0 0 0 3px rgba(239,68,68,0.1)' }} onBlur={e => { e.target.style.borderColor = 'var(--border2)'; e.target.style.boxShadow = 'none' }} />
                </div>
                <div className="flex gap-2 bg-white/5 p-1.5 rounded-xl border border-white/5">
                  {['all', 'buyer', 'creator'].map(r => (
                    <button key={r} onClick={() => setUserFilter(r)}
                      className={`px-5 py-1.5 rounded-lg text-[12px] font-bold capitalize transition-all ${userFilter === r ? 'bg-red-500/20 text-red-400 border border-red-500/30' : 'text-gray-400 border border-transparent hover:text-white'}`}>
                      {r === 'all' ? 'All Roles' : r}
                    </button>
                  ))}
                </div>
              </div>

              {/* Table */}
              <div className="rounded-3xl border overflow-auto" style={{ borderColor: 'var(--border)', background: 'var(--bg2)' }}>
                <table className="w-full min-w-[700px] text-sm text-left">
                  <thead>
                    <tr className="bg-white/5 border-b border-white/10 text-[11px] font-bold uppercase tracking-wider text-gray-500">
                      {['User Context', 'Account Role', 'Status Tracker', 'Lifetime Metrics', 'Security Action'].map(h => (
                        <th key={h} className="px-6 py-4">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {filteredUsers.map((u, i) => (
                      <tr key={u.id} className="border-b border-white/5 last:border-0 hover:bg-white/5 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-xl flex items-center justify-center text-sm font-black shadow-lg"
                              style={{ background: 'linear-gradient(135deg,#8b5cf6,#06b6d4)', color: 'white' }}>
                              {u.name[0]}
                            </div>
                            <div>
                              <p className="font-bold text-[14px] text-white line-clamp-1">{u.name}</p>
                              <p className="text-[11px] font-semibold text-gray-500">{u.email}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded border shadow-sm"
                            style={{
                              background: u.role === 'creator' ? 'rgba(139,92,246,0.15)' : 'rgba(6,182,212,0.12)',
                              borderColor: u.role === 'creator' ? 'rgba(139,92,246,0.3)' : 'rgba(6,182,212,0.3)', color: u.role === 'creator' ? '#a78bfa' : '#22d3ee'
                            }}>
                            {u.role}
                          </span>
                        </td>
                        <td className="px-6 py-4"><StatusBadge status={u.status} /></td>
                        <td className="px-6 py-4">
                          <p className="text-[13px] font-black text-green-400 mb-0.5">{u.sales}</p>
                          <p className="text-[11px] font-semibold text-gray-500">{u.assets} Assets Published</p>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex flex-wrap gap-2">
                            {u.status !== 'active' ? (
                              <button onClick={() => toggleUser(u.id, 'active')}
                                className="text-[11px] font-bold px-3 py-1.5 rounded flex items-center gap-1.5 transition-colors hover:bg-green-500/20"
                                style={{ borderColor: 'rgba(16,185,129,0.3)', color: '#34d399', background: 'rgba(16,185,129,0.1)' }}>
                                <CheckCircle size={14} /> Activate
                              </button>
                            ) : (
                              <div className="w-[90px]"></div>
                            )}
                            {u.status !== 'banned' && (
                              <button onClick={() => toggleUser(u.id, 'banned')}
                                className="text-[11px] font-bold px-3 py-1.5 rounded flex items-center gap-1.5 transition-colors hover:bg-red-500/20"
                                style={{ borderColor: 'rgba(239,68,68,0.3)', color: '#f87171', background: 'rgba(239,68,68,0.1)' }}>
                                <XCircle size={14} /> Force Ban
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ── Asset Moderation ── */}
          {tab === 'assets' && (
            <div className="animate-fade-in-up">
              <h2 className="text-2xl font-black mb-6 text-white" style={{ fontFamily: 'Syne,sans-serif' }}>Content Approval Queue</h2>
              <div className="grid gap-4">
                {ASSETS.map(a => {
                  const status = assetStatuses[a.id]
                  return (
                    <div key={a.id} className="flex flex-col sm:flex-row sm:items-center gap-5 p-5 rounded-3xl border hover:border-white/20 transition-all font-semibold"
                      style={{ background: 'var(--bg3)', borderColor: status === 'pending' ? 'rgba(245,158,11,0.3)' : 'var(--border)' }}>
                      <div className="w-16 h-16 rounded-xl flex items-center justify-center text-4xl flex-shrink-0 bg-black/40 border border-white/5 overflow-hidden relative">
                        {a.img ? <img src={a.img} className="w-full h-full object-cover" alt="" /> : a.emoji}
                        {status === 'pending' && <div className="absolute inset-0 bg-yellow-500/20 mix-blend-screen"></div>}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-[16px] font-bold text-white mb-1">{a.title}</p>
                        <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">
                          Creator: {a.author} • Category: {a.category}
                        </p>
                      </div>
                      <div className="flex items-center gap-6">
                        <div className="text-right">
                          <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-1">Status</p>
                          <StatusBadge status={status} />
                        </div>
                        <div className="h-8 w-px bg-white/10 hidden sm:block"></div>
                        <p className="w-16 text-right font-black text-xl text-green-400">${a.price}</p>
                        <div className="flex gap-2">
                          {status !== 'active' && (
                            <button onClick={() => { setAssetStatuses(s => ({ ...s, [a.id]: 'active' })); toast.success('Asset officially Approved on marketplace.') }}
                              className="w-10 h-10 flex items-center justify-center rounded-xl bg-green-500/10 text-green-400 border border-green-500/30 hover:bg-green-500 hover:text-black transition-colors" title="Approve">
                              <CheckCircle size={18} />
                            </button>
                          )}
                          <button onClick={() => { setAssetStatuses(s => ({ ...s, [a.id]: 'rejected' })); toast.error('Asset submission Rejected.') }}
                            className="w-10 h-10 flex items-center justify-center rounded-xl bg-red-500/10 text-red-400 border border-red-500/30 hover:bg-red-500 hover:text-white transition-colors" title="Reject">
                            <XCircle size={18} />
                          </button>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          )}

          {/* ── Orders ── */}
          {tab === 'orders' && (
            <div className="animate-fade-in-up">
              <h2 className="text-2xl font-black mb-6 text-white" style={{ fontFamily: 'Syne,sans-serif' }}>Orders Management</h2>

              {/* Summary strip */}
              <div className="grid grid-cols-3 gap-4 mb-8">
                {[
                  { label: 'Total Orders', value: DEMO_ORDERS.length, color: '#8b5cf6', icon: ShoppingBag },
                  { label: 'Completed', value: DEMO_ORDERS.filter(o => o.status === 'completed').length, color: '#10b981', icon: CheckCircle },
                  { label: 'Pending', value: DEMO_ORDERS.filter(o => o.status === 'pending').length, color: '#f59e0b', icon: Clock },
                ].map(s => (
                  <div key={s.label} className="rounded-2xl p-5 border" style={{ background: 'var(--bg3)', borderColor: 'var(--border)' }}>
                    <div className="flex items-center justify-between mb-3">
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center border"
                        style={{ background: s.color + '15', borderColor: s.color + '30', color: s.color }}>
                        <s.icon size={20} />
                      </div>
                    </div>
                    <div className="text-2xl font-black text-white mb-1" style={{ fontFamily: 'Syne,sans-serif' }}>{s.value}</div>
                    <div className="text-[11px] font-bold uppercase tracking-widest" style={{ color: 'var(--text3)' }}>{s.label}</div>
                  </div>
                ))}
              </div>

              {/* Table */}
              <div className="rounded-3xl border overflow-auto" style={{ borderColor: 'var(--border)', background: 'var(--bg2)' }}>
                <table className="w-full min-w-[700px] text-sm text-left">
                  <thead>
                    <tr className="bg-white/5 border-b border-white/10 text-[11px] font-bold uppercase tracking-wider text-gray-500">
                      {['Order ID', 'Customer', 'Product', 'Price', 'Status', 'Date'].map(h => (
                        <th key={h} className="px-6 py-4">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {DEMO_ORDERS.map(order => {
                      const statusMap = {
                        completed: { bg: 'rgba(16,185,129,0.15)', text: '#34d399', label: 'Completed' },
                        pending: { bg: 'rgba(245,158,11,0.15)', text: '#f59e0b', label: 'Pending' },
                        refunded: { bg: 'rgba(239,68,68,0.15)', text: '#f87171', label: 'Refunded' },
                      }
                      const s = statusMap[order.status] || statusMap.pending
                      return (
                        <tr key={order.id} className="border-b border-white/5 last:border-0 hover:bg-white/5 transition-colors">
                          <td className="px-6 py-4">
                            <span className="text-[11px] font-black tracking-widest text-gray-500">{order.id}</span>
                          </td>
                          <td className="px-6 py-4">
                            <p className="font-bold text-[14px] text-white">{order.user}</p>
                            <p className="text-[11px] font-semibold text-gray-500">{order.email}</p>
                          </td>
                          <td className="px-6 py-4">
                            <span className="text-[13px] font-semibold text-white">{order.product}</span>
                          </td>
                          <td className="px-6 py-4">
                            <span className="text-[15px] font-black text-green-400">${order.price}</span>
                          </td>
                          <td className="px-6 py-4">
                            <span className="text-[10px] font-black tracking-widest px-2.5 py-1 rounded border"
                              style={{ background: s.bg, color: s.text, borderColor: s.text + '20' }}>
                              {s.label}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <span className="text-[12px] font-semibold text-gray-500">{order.date}</span>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ── Reports ── */}
          {tab === 'reports' && (
            <div className="animate-fade-in-up">
              <h2 className="text-2xl font-black mb-6 text-white" style={{ fontFamily: 'Syne,sans-serif' }}>Automated Insights</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
                {[
                  { label: 'Revenue Audits', icon: DollarSign, desc: 'Generated spreadsheets tracking lifetime commissions', color: '#10b981' },
                  { label: 'User Churn Maps', icon: Users, desc: 'Registration metrics mapped against idle accounts', color: '#8b5cf6' },
                  { label: 'Asset Velocity', icon: Activity, desc: 'High-demand asset categories shifting over 30 days', color: '#0ea5e9' },
                  { label: 'Fraud Logs', icon: ShieldAlert, desc: 'Detected payment reversals, chargebacks, and bans', color: '#ef4444' },
                ].map(r => (
                  <div key={r.label} className="rounded-3xl p-6 border transition-all duration-300 hover:-translate-y-2 hover:scale-[1.01] group cursor-pointer"
                    style={{ background: 'var(--bg3)', borderColor: 'var(--border)' }}>
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform group-hover:scale-110 shadow-lg border"
                        style={{ background: r.color + '15', color: r.color, borderColor: r.color + '30' }}><r.icon size={24} /></div>
                      <div className="flex-1">
                        <p className="text-[16px] font-black text-white mb-1 tracking-tight">{r.label}</p>
                        <p className="text-[13px] font-medium text-gray-400 mb-4">{r.desc}</p>
                        <button className="text-[12px] font-bold uppercase tracking-widest text-white px-4 py-2 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-colors flex items-center gap-2">
                          Export Report <Download size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ── Platform Settings ── */}
          {tab === 'settings' && (
            <div className="animate-fade-in-up">
              <h2 className="text-2xl font-black mb-6 text-white" style={{ fontFamily: 'Syne,sans-serif' }}>System Environment Variables</h2>
              {[
                { title: 'Core Infrastructure Protocol', fields: [['Hostname Schema', 'text', 'PixelMart Enterprise'], ['Internal Router Address', 'email', 'admin-routing@pixelmart.io'], ['Platform Tax Commission (%)', 'number', '20']] },
                { title: 'Strict Security Layers', fields: [['Maximum Authentication Failures', 'number', '5'], ['Client Access Timeout Lifecycle (min)', 'number', '60']] },
              ].map((section, idx) => (
                <div key={section.title} className="rounded-3xl p-8 border mb-6" style={{ background: 'var(--bg2)', borderColor: 'var(--border)' }}>
                  <h3 className="text-[16px] font-black uppercase tracking-widest text-white mb-6 flex items-center gap-2 border-b border-white/5 pb-4">
                    <span className="w-6 h-6 rounded bg-red-500/20 text-red-500 flex items-center justify-center text-xs shadow-sm">{idx + 1}</span>
                    {section.title}
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {section.fields.map(([lbl, type, def]) => (
                      <div key={lbl}>
                        <label className="block text-xs font-bold uppercase tracking-wider mb-2 text-gray-500">{lbl}</label>
                        <input type={type} defaultValue={def}
                          className="w-full px-5 py-3.5 rounded-xl text-sm border focus:outline-none text-white transition-all font-semibold shadow-inner"
                          style={{ background: 'rgba(255,255,255,0.02)', borderColor: 'var(--border2)' }}
                          onFocus={e => { e.target.style.borderColor = '#ef4444'; e.target.style.boxShadow = '0 0 0 3px rgba(239,68,68,0.1)' }}
                          onBlur={e => { e.target.style.borderColor = 'var(--border2)'; e.target.style.boxShadow = 'none' }} />
                      </div>
                    ))}
                  </div>
                  <button className="bg-white text-black mt-8 text-[13px] font-bold px-8 py-3.5 rounded-xl shadow-[0_5px_20px_rgba(255,255,255,0.1)] hover:-translate-y-1 transition-transform">Commit Engine Alterations</button>
                </div>
              ))}
            </div>
          )}

        </main>
      </div>

      <Footer />
    </div>
  )
}
