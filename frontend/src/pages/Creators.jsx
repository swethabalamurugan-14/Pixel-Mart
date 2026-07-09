import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CREATORS } from '../data/assets'
import Footer from '../components/Footer'

/* ─── Creator card ───────────────────────────────────── */
function CreatorCard({ creator }) {
  const [following, setFollowing] = useState(false)
  const [c1, c2] = creator.color.split(',')

  return (
    <div
      className="rounded-2xl p-6 border text-center transition-all duration-300 hover:-translate-y-1"
      style={{ background:'var(--bg3)', borderColor:'var(--border)' }}
      onMouseEnter={e => {
        e.currentTarget.style.borderColor = 'rgba(139,92,246,0.4)'
        e.currentTarget.style.boxShadow   = '0 0 40px rgba(139,92,246,0.18)'
      }}
      onMouseLeave={e => {
        e.currentTarget.style.borderColor = 'var(--border)'
        e.currentTarget.style.boxShadow   = 'none'
      }}
    >
      {/* Avatar */}
      <div className="relative w-[72px] h-[72px] rounded-full mx-auto mb-3 flex items-center justify-center
                      text-[24px] font-black border-[3px]"
           style={{ background:`linear-gradient(135deg,${c1},${c2})`, borderColor:'rgba(139,92,246,0.4)' }}>
        {creator.avatar}
        {creator.verified && (
          <span className="absolute bottom-0 right-0 w-5 h-5 rounded-full flex items-center justify-center
                           text-[10px] border-2 font-bold"
                style={{ background:'var(--a1)', borderColor:'var(--bg3)', color:'#fff' }}>
            ✓
          </span>
        )}
      </div>

      <h3 className="text-[16px] font-bold mb-1" style={{ fontFamily:'Syne,sans-serif' }}>{creator.name}</h3>
      <p className="text-[12px] mb-1" style={{ color:'var(--text3)' }}>{creator.handle}</p>
      <p className="text-[11px] font-semibold px-3 py-1 rounded-full inline-block mb-4"
         style={{ background:'rgba(139,92,246,0.12)', color:'#a78bfa' }}>
        {creator.specialty}
      </p>

      {/* Stats */}
      <div className="flex justify-center gap-5 mb-5">
        <div className="text-center">
          <div className="text-[16px] font-black" style={{ fontFamily:'Syne,sans-serif' }}>{creator.assets}</div>
          <div className="text-[10px] uppercase tracking-widest" style={{ color:'var(--text3)' }}>Assets</div>
        </div>
        <div className="w-px" style={{ background:'var(--border)' }} />
        <div className="text-center">
          <div className="text-[16px] font-black" style={{ fontFamily:'Syne,sans-serif', color:'#34d399' }}>
            {creator.sales}
          </div>
          <div className="text-[10px] uppercase tracking-widest" style={{ color:'var(--text3)' }}>Sales</div>
        </div>
        <div className="w-px" style={{ background:'var(--border)' }} />
        <div className="text-center">
          <div className="text-[16px] font-black" style={{ fontFamily:'Syne,sans-serif' }}>
            {creator.totalSales.toLocaleString()}
          </div>
          <div className="text-[10px] uppercase tracking-widest" style={{ color:'var(--text3)' }}>Total Sales</div>
        </div>
      </div>

      <button
        onClick={() => setFollowing(!following)}
        className="w-full py-2 rounded-xl text-[13px] font-semibold border transition-all duration-200"
        style={following ? {
          background:   'linear-gradient(135deg,#8b5cf6,#06b6d4)',
          borderColor:  'transparent',
          color:        '#fff',
        } : {
          background:   'rgba(139,92,246,0.1)',
          borderColor:  'rgba(139,92,246,0.4)',
          color:        '#a78bfa',
        }}
      >
        {following ? '✓ Following' : '+ Follow'}
      </button>
    </div>
  )
}

/* ─── Top creator spotlight (first card, larger) ─────── */
function TopCreatorSpotlight() {
  const top = CREATORS[2] // Priya — highest sales
  const navigate = useNavigate()
  const [c1, c2] = top.color.split(',')
  const [following, setFollowing] = useState(false)

  return (
    <div className="relative rounded-3xl p-10 border overflow-hidden mb-12"
         style={{ background:'var(--bg3)', borderColor:'rgba(139,92,246,0.3)' }}>
      <div className="absolute inset-0 pointer-events-none"
           style={{ background:'linear-gradient(135deg,rgba(139,92,246,0.08),rgba(6,182,212,0.05))' }} />
      <div className="absolute -top-10 -right-10 w-[300px] h-[300px] rounded-full blur-[80px] opacity-20"
           style={{ background:`linear-gradient(135deg,${c1},${c2})` }} />

      <div className="relative z-10 flex items-center gap-10">
        {/* Big avatar */}
        <div className="w-[100px] h-[100px] rounded-full flex items-center justify-center text-4xl font-black
                        border-[4px] flex-shrink-0"
             style={{ background:`linear-gradient(135deg,${c1},${c2})`, borderColor:'rgba(139,92,246,0.5)' }}>
          {top.avatar}
        </div>

        <div className="flex-1">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase
                          tracking-widest border mb-3"
               style={{ background:'rgba(251,191,36,0.12)', borderColor:'rgba(251,191,36,0.3)', color:'#fbbf24' }}>
            👑 Creator of the Month
          </div>
          <h3 className="text-2xl font-black mb-1" style={{ fontFamily:'Syne,sans-serif' }}>
            {top.name}
          </h3>
          <p className="text-sm mb-1" style={{ color:'var(--text3)' }}>{top.handle}</p>
          <p className="text-sm font-semibold" style={{ color:'#a78bfa' }}>{top.specialty}</p>
        </div>

        <div className="flex gap-8">
          {[
            [top.assets, 'Assets',      'var(--text)'],
            [top.sales,  'Total Sales', '#34d399'],
            ['4.9★',     'Avg Rating',  '#fbbf24'],
          ].map(([val, lbl, color]) => (
            <div key={lbl} className="text-center">
              <div className="text-[28px] font-black mb-1" style={{ fontFamily:'Syne,sans-serif', color }}>{val}</div>
              <div className="text-[11px] uppercase tracking-widest" style={{ color:'var(--text3)' }}>{lbl}</div>
            </div>
          ))}
        </div>

        <div className="flex gap-3">
          <button
            onClick={() => setFollowing(!following)}
            className="px-5 py-2.5 rounded-xl text-sm font-semibold border transition-all duration-200"
            style={following ? {
              background:'linear-gradient(135deg,#8b5cf6,#06b6d4)', borderColor:'transparent', color:'#fff',
            } : {
              background:'rgba(139,92,246,0.1)', borderColor:'rgba(139,92,246,0.4)', color:'#a78bfa',
            }}
          >
            {following ? '✓ Following' : '+ Follow'}
          </button>
          <button className="btn-primary text-sm px-5 py-2.5"
                  onClick={() => navigate('/marketplace')}>
            View Assets
          </button>
        </div>
      </div>
    </div>
  )
}

/* ─── Creators page ──────────────────────────────────── */
export default function Creators() {
  const navigate = useNavigate()
  const [search, setSearch] = useState('')

  const filtered = CREATORS.filter(c =>
    !search ||
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.specialty.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="page-enter">
      {/* ── Page header ── */}
      <div className="relative border-b py-16 overflow-hidden"
           style={{ background:'var(--bg2)', borderColor:'var(--border)' }}>
        <div className="absolute -top-10 left-1/3 w-[400px] h-[300px] rounded-full blur-[80px] pointer-events-none"
             style={{ background:'rgba(139,92,246,0.1)' }} />
        <div className="max-w-[1180px] mx-auto px-6 relative z-10">
          <div className="flex items-center gap-2 text-sm mb-5" style={{ color:'var(--text3)' }}>
            <span>Home</span><span>/</span>
            <span style={{ color:'var(--text2)' }}>Creators</span>
          </div>
          <div className="flex items-end justify-between">
            <div>
              <p className="text-[12px] font-bold uppercase tracking-widest mb-3" style={{ color:'var(--p1)' }}>
                Community
              </p>
              <h1 className="text-[clamp(34px,5vw,60px)] font-black tracking-tight mb-3"
                  style={{ fontFamily:'Syne,sans-serif' }}>
                Top Creators
              </h1>
              <p className="text-base" style={{ color:'var(--text2)' }}>
                Discover the talented designers powering PixelMart
              </p>
            </div>
            <button className="btn-primary text-sm px-5 py-2.5">
              Become a Creator →
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-[1180px] mx-auto px-6 py-12">
        {/* Spotlight */}
        <TopCreatorSpotlight />

        {/* Search bar */}
        <div className="relative mb-8 max-w-[480px]">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-lg pointer-events-none"
                style={{ color:'var(--text3)' }}>🔍</span>
          <input
            className="w-full pl-12 pr-4 py-3 rounded-xl text-sm border transition-all duration-200"
            style={{ background:'rgba(255,255,255,0.04)', borderColor:'var(--border2)', color:'var(--text)' }}
            placeholder="Search creators by name or specialty…"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>

        {/* Grid */}
        <div className="grid grid-cols-4 gap-5">
          {filtered.map(c => <CreatorCard key={c.id} creator={c} />)}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20">
            <div className="text-5xl mb-4 opacity-30">👤</div>
            <p style={{ color:'var(--text3)' }}>No creators match your search.</p>
          </div>
        )}

        {/* Become a creator CTA */}
        <div className="mt-16 rounded-3xl p-12 border text-center relative overflow-hidden"
             style={{ borderColor:'rgba(6,182,212,0.3)' }}>
          <div className="absolute inset-0 pointer-events-none"
               style={{ background:'linear-gradient(135deg,rgba(6,182,212,0.07),rgba(139,92,246,0.05))' }} />
          <div className="relative z-10">
            <h2 className="text-[clamp(24px,4vw,40px)] font-black tracking-tight mb-3"
                style={{ fontFamily:'Syne,sans-serif' }}>
              Ready to share your work?
            </h2>
            <p className="text-base mb-8 max-w-[400px] mx-auto" style={{ color:'var(--text2)' }}>
              Join 2,000+ creators earning an 80% revenue share on every sale.
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <button className="btn-primary text-[15px] px-8 py-3.5">
                Apply as Creator
              </button>
              <button className="btn-outline text-[15px] px-8 py-3.5"
                      onClick={() => navigate('/features')}>
                View Creator Benefits
              </button>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
