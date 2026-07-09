import { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { ASSETS } from '../data/assets'
import AssetCard from '../components/AssetCard'
import Footer from '../components/Footer'

/* ── Category and sort constants ── */
const CATEGORIES = ['All', 'UI', 'Icons', 'Animation', 'Fonts', '3D']
const SORT_OPTIONS = [
  { value: 'trending',   label: 'Trending'          },
  { value: 'newest',     label: 'Newest'             },
  { value: 'price-asc',  label: 'Price: Low → High'  },
  { value: 'price-desc', label: 'Price: High → Low'  },
  { value: 'rating',     label: 'Top Rated'          },
  { value: 'popular',    label: 'Most Popular'        },
]

/* ── Category accent colours ── */
const CAT_COLOR = {
  UI: '#8b5cf6', Icons: '#0891b2', Animation: '#ea580c',
  Fonts: '#0d9488', '3D': '#db2777',
}

/* ── Page header ── */
function PageHeader({ total }) {
  return (
    <div
      className="relative overflow-hidden border-b py-16"
      style={{ background: 'var(--bg2)', borderColor: 'var(--border)' }}
    >
      {/* Decorative blobs */}
      <div
        className="absolute -top-20 left-1/3 w-[500px] h-[320px] rounded-full blur-[90px] pointer-events-none"
        style={{ background: 'rgba(139,92,246,0.12)' }}
      />
      <div className="max-w-[1180px] mx-auto px-6 relative z-10">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm mb-5" style={{ color: 'var(--text3)' }}>
          <span>Home</span><span>/</span>
          <span style={{ color: 'var(--text2)' }}>Browse Assets</span>
        </div>

        <div className="flex items-end justify-between gap-6 flex-wrap">
          <div>
            <p
              className="text-[12px] font-bold uppercase tracking-widest mb-3"
              style={{ color: 'var(--p1)' }}
            >
              Browse All Assets
            </p>
            <h1
              className="text-[clamp(32px,5vw,56px)] font-black tracking-tight mb-3"
              style={{ fontFamily: 'Syne, sans-serif' }}
            >
              Discover <span className="grad-text">Premium</span> Assets
            </h1>
            <p className="text-base" style={{ color: 'var(--text2)' }}>
              {total.toLocaleString()} assets handpicked from the world's best creators
            </p>
          </div>

          {/* Live badge */}
          <div
            className="flex items-center gap-2 px-4 py-2 rounded-full border text-sm font-medium"
            style={{
              background:   'rgba(16,185,129,0.1)',
              borderColor:  'rgba(16,185,129,0.3)',
              color:        '#34d399',
            }}
          >
            <span
              className="w-2 h-2 rounded-full"
              style={{ background: '#34d399', animation: 'glowPulse 2s infinite' }}
            />
            Updated live
          </div>
        </div>
      </div>
    </div>
  )
}

/* ── Category pill row ── */
function CategoryPills({ active, onChange }) {
  return (
    <div className="flex items-center gap-2 flex-wrap">
      <span
        className="text-[11px] font-bold uppercase tracking-widest mr-1"
        style={{ color: 'var(--text3)' }}
      >
        Category
      </span>
      {CATEGORIES.map(c => (
        <button
          key={c}
          onClick={() => onChange(c)}
          className="px-4 py-1.5 rounded-full text-[13px] font-medium border transition-all duration-200"
          style={{
            background:  active === c ? 'linear-gradient(135deg,#8b5cf6,#06b6d4)' : 'transparent',
            borderColor: active === c ? 'transparent' : 'var(--border)',
            color:       active === c ? '#fff' : 'var(--text2)',
            fontWeight:  active === c ? 700 : 500,
          }}
        >
          {c}
        </button>
      ))}
    </div>
  )
}

/* ── Browse page ── */
export default function Browse() {
  const navigate = useNavigate()

  const [category,  setCategory]  = useState('All')
  const [sort,      setSort]      = useState('trending')
  const [maxPrice,  setMaxPrice]  = useState('')
  const [minRating, setMinRating] = useState('')
  const [search,    setSearch]    = useState('')

  /* Filter + sort — memoised */
  const results = useMemo(() => {
    let list = ASSETS.filter(a => {
      const matchCat    = category === 'All' || a.category === category
      const matchSearch = !search  ||
        a.title.toLowerCase().includes(search.toLowerCase()) ||
        a.author.toLowerCase().includes(search.toLowerCase()) ||
        a.tags?.some(t => t.toLowerCase().includes(search.toLowerCase()))
      const matchPrice  = !maxPrice  || a.price  <= Number(maxPrice)
      const matchRating = !minRating || a.rating >= Number(minRating)
      return matchCat && matchSearch && matchPrice && matchRating
    })

    switch (sort) {
      case 'price-asc':  return [...list].sort((a, b) => a.price  - b.price)
      case 'price-desc': return [...list].sort((a, b) => b.price  - a.price)
      case 'rating':     return [...list].sort((a, b) => b.rating - a.rating)
      case 'popular':    return [...list].sort((a, b) => b.sales  - a.sales)
      default:           return list
    }
  }, [category, sort, maxPrice, minRating, search])

  const clearAll = () => {
    setCategory('All'); setSort('trending')
    setMaxPrice(''); setMinRating(''); setSearch('')
  }

  const hasFilters = category !== 'All' || search || maxPrice || minRating

  /* Inline input style */
  const inputStyle = {
    background:  'rgba(255,255,255,0.04)',
    borderColor: 'var(--border2)',
    color:       'var(--text)',
  }

  return (
    <div className="page-enter">
      <PageHeader total={ASSETS.length} />

      <div className="max-w-[1180px] mx-auto px-6 py-12">

        {/* ── Filter bar ── */}
        <div
          className="rounded-2xl p-6 mb-8 border"
          style={{ background: 'var(--bg3)', borderColor: 'var(--border2)' }}
        >
          {/* Row 1: search + sort */}
          <div className="flex gap-3 mb-5 flex-wrap">
            <div className="relative flex-1 min-w-[200px]">
              <span
                className="absolute left-4 top-1/2 -translate-y-1/2 text-base pointer-events-none"
                style={{ color: 'var(--text3)' }}
              >🔍</span>
              <input
                className="w-full pl-11 pr-4 py-3 rounded-xl text-sm border transition-all duration-200"
                style={inputStyle}
                placeholder="Filter by title, author or tag…"
                value={search}
                onChange={e => setSearch(e.target.value)}
                onFocus={e  => { e.target.style.borderColor = 'var(--p1)'; e.target.style.boxShadow = '0 0 0 3px rgba(139,92,246,0.15)' }}
                onBlur={e   => { e.target.style.borderColor = 'var(--border2)'; e.target.style.boxShadow = 'none' }}
              />
              {search && (
                <button
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors"
                  onClick={() => setSearch('')}
                >✕</button>
              )}
            </div>

            <select
              className="px-4 py-3 rounded-xl text-sm border transition-all duration-200"
              style={{ ...inputStyle, minWidth: 190 }}
              value={sort}
              onChange={e => setSort(e.target.value)}
            >
              {SORT_OPTIONS.map(o => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
          </div>

          {/* Row 2: categories + price + rating */}
          <div className="flex items-center gap-2.5 flex-wrap">
            <CategoryPills active={category} onChange={setCategory} />

            <div className="w-px h-6 mx-1" style={{ background: 'var(--border)' }} />

            <span className="text-[11px] font-bold uppercase tracking-widest" style={{ color: 'var(--text3)' }}>
              Max $
            </span>
            <input
              className="w-[72px] px-3 py-1.5 rounded-lg text-[13px] border"
              style={inputStyle}
              placeholder="Any"
              value={maxPrice}
              onChange={e => setMaxPrice(e.target.value)}
            />

            <span className="text-[11px] font-bold uppercase tracking-widest" style={{ color: 'var(--text3)' }}>
              Min ⭐
            </span>
            <input
              className="w-[64px] px-3 py-1.5 rounded-lg text-[13px] border"
              style={inputStyle}
              placeholder="Any"
              value={minRating}
              onChange={e => setMinRating(e.target.value)}
            />
          </div>
        </div>

        {/* ── Results bar ── */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-sm" style={{ color: 'var(--text2)' }}>
            Showing{' '}
            <span className="font-bold text-white">{results.length}</span>{' '}
            {results.length === 1 ? 'asset' : 'assets'}
            {search     && <> matching "<span className="text-purple-400">{search}</span>"</>}
            {category !== 'All' && <> in <span className="text-cyan-400">{category}</span></>}
          </p>
          {hasFilters && (
            <button
              onClick={clearAll}
              className="text-[13px] font-medium transition-colors hover:text-white"
              style={{ color: 'var(--text3)' }}
            >
              Clear filters ✕
            </button>
          )}
        </div>

        {/* ── Category quick-links ── */}
        {category === 'All' && !search && (
          <div className="flex gap-3 flex-wrap mb-8">
            {CATEGORIES.filter(c => c !== 'All').map(c => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className="flex items-center gap-2 px-4 py-2 rounded-xl text-[13px] font-medium border transition-all duration-200 hover:scale-105"
                style={{
                  background:  `${CAT_COLOR[c]}15`,
                  borderColor: `${CAT_COLOR[c]}40`,
                  color:        CAT_COLOR[c],
                }}
              >
                {c}
              </button>
            ))}
          </div>
        )}

        {/* ── Asset grid ── */}
        {results.length > 0 ? (
          <div
            className="grid gap-5"
            style={{ gridTemplateColumns: 'repeat(auto-fill,minmax(270px,1fr))' }}
          >
            {results.map(a => <AssetCard key={a.id} asset={a} />)}
          </div>
        ) : (
          /* Empty state */
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="text-6xl mb-5 opacity-30">🔍</div>
            <h3
              className="text-xl font-bold mb-2"
              style={{ fontFamily: 'Syne, sans-serif' }}
            >
              No assets found
            </h3>
            <p className="text-sm mb-6" style={{ color: 'var(--text3)' }}>
              Try adjusting your filters or{' '}
              <button
                className="text-purple-400 hover:underline"
                onClick={() => navigate('/search?q=' + encodeURIComponent(search))}
              >
                run a full search
              </button>
            </p>
            <button className="btn-outline px-6 py-2.5 text-sm" onClick={clearAll}>
              Clear all filters
            </button>
          </div>
        )}
      </div>

      <Footer />
    </div>
  )
}
