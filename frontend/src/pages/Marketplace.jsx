import { useState, useMemo } from 'react'
import { ASSETS } from '../data/assets'
import AssetCard from '../components/AssetCard'
import Footer from '../components/Footer'

const CATEGORIES = ['All', 'UI', 'Icons', 'Animation', 'Fonts', '3D']
const SORT_OPTIONS = ['Trending', 'Most Popular', 'Newest', 'Price: Low → High', 'Price: High → Low', 'Top Rated']

/* ─── Page header with breadcrumb ───────────────────── */
function PageHeader({ total }) {
  return (
    <div className="relative overflow-hidden border-b py-14"
         style={{ background:'var(--bg2)', borderColor:'var(--border)' }}>
      {/* Subtle gradient blob */}
      <div className="absolute -top-20 left-1/4 w-[400px] h-[300px] rounded-full blur-[80px] pointer-events-none"
           style={{ background:'rgba(139,92,246,0.1)' }} />
      <div className="max-w-[1180px] mx-auto px-6 relative z-10">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm mb-5" style={{ color:'var(--text3)' }}>
          <span className="hover:text-slate-400 transition-colors cursor-pointer">Home</span>
          <span>/</span>
          <span style={{ color:'var(--text2)' }}>Marketplace</span>
        </div>
        <div className="flex items-end justify-between">
          <div>
            <h1 className="text-[clamp(34px,5vw,58px)] font-black tracking-tight mb-3"
                style={{ fontFamily:'Syne,sans-serif' }}>
              Marketplace
            </h1>
            <p className="text-base" style={{ color:'var(--text2)' }}>
              {total.toLocaleString()} assets from the world's top creators
            </p>
          </div>
          {/* Live indicator */}
          <div className="flex items-center gap-2 px-4 py-2 rounded-full border text-sm font-medium"
               style={{ background:'rgba(16,185,129,0.1)', borderColor:'rgba(16,185,129,0.3)', color:'#34d399' }}>
            <span className="w-2 h-2 rounded-full bg-emerald-400" style={{ animation:'glowPulse 2s infinite' }} />
            Updated live
          </div>
        </div>
      </div>
    </div>
  )
}

/* ─── Search & filter bar ────────────────────────────── */
function FilterBar({ search, setSearch, category, setCategory, sort, setSort, maxPrice, setMaxPrice, minRating, setMinRating }) {
  return (
    <div className="rounded-2xl p-6 mb-8 border"
         style={{ background:'var(--bg3)', borderColor:'var(--border2)' }}>
      {/* Row 1 — search + sort */}
      <div className="flex gap-3 mb-5">
        <div className="relative flex-1">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-lg pointer-events-none"
                style={{ color:'var(--text3)' }}>🔍</span>
          <input
            className="w-full pl-12 pr-4 py-3 rounded-xl text-sm border transition-all duration-200"
            style={{
              background:  'rgba(255,255,255,0.04)',
              borderColor: 'var(--border2)',
              color:       'var(--text)',
            }}
            placeholder="Search assets, creators, keywords…"
            value={search}
            onChange={e => setSearch(e.target.value)}
            onFocus={e  => { e.target.style.borderColor='var(--p1)'; e.target.style.boxShadow='0 0 0 3px rgba(139,92,246,0.15)' }}
            onBlur={e   => { e.target.style.borderColor='var(--border2)'; e.target.style.boxShadow='none' }}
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
          style={{
            background:  'rgba(255,255,255,0.04)',
            borderColor: 'var(--border2)',
            color:       'var(--text2)',
            minWidth:    180,
          }}
          value={sort}
          onChange={e => setSort(e.target.value)}
        >
          {SORT_OPTIONS.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>

      {/* Row 2 — categories + price + rating */}
      <div className="flex items-center gap-2.5 flex-wrap">
        <span className="text-[11px] font-bold uppercase tracking-widest mr-1" style={{ color:'var(--text3)' }}>
          Category
        </span>
        {CATEGORIES.map(c => (
          <button
            key={c}
            onClick={() => setCategory(c)}
            className="px-4 py-1.5 rounded-full text-[13px] font-medium border transition-all duration-200"
            style={{
              background:  category === c ? 'linear-gradient(135deg,#8b5cf6,#06b6d4)' : 'transparent',
              borderColor: category === c ? 'transparent' : 'var(--border)',
              color:       category === c ? '#fff' : 'var(--text2)',
              fontWeight:  category === c ? '700' : '500',
            }}
          >
            {c}
          </button>
        ))}

        <div className="w-px h-6 mx-1" style={{ background:'var(--border)' }} />

        <span className="text-[11px] font-bold uppercase tracking-widest" style={{ color:'var(--text3)' }}>
          Max $
        </span>
        <input
          className="w-[72px] px-3 py-1.5 rounded-lg text-[13px] border"
          style={{ background:'rgba(255,255,255,0.04)', borderColor:'var(--border)', color:'var(--text)' }}
          placeholder="Any"
          value={maxPrice}
          onChange={e => setMaxPrice(e.target.value)}
        />

        <span className="text-[11px] font-bold uppercase tracking-widest" style={{ color:'var(--text3)' }}>
          Min ⭐
        </span>
        <input
          className="w-[64px] px-3 py-1.5 rounded-lg text-[13px] border"
          style={{ background:'rgba(255,255,255,0.04)', borderColor:'var(--border)', color:'var(--text)' }}
          placeholder="Any"
          value={minRating}
          onChange={e => setMinRating(e.target.value)}
        />
      </div>
    </div>
  )
}

/* ─── Results info bar ───────────────────────────────── */
function ResultsBar({ count, search, category, onClear }) {
  const hasFilters = search || category !== 'All'
  return (
    <div className="flex items-center justify-between mb-6">
      <p className="text-sm" style={{ color:'var(--text2)' }}>
        Showing <span className="font-bold text-white">{count}</span>{' '}
        {count === 1 ? 'asset' : 'assets'}
        {search && <> matching "<span className="text-purple-400">{search}</span>"</>}
        {category !== 'All' && <> in <span className="text-cyan-400">{category}</span></>}
      </p>
      {hasFilters && (
        <button
          onClick={onClear}
          className="text-[13px] font-medium transition-colors hover:text-white"
          style={{ color:'var(--text3)' }}
        >
          Clear filters ✕
        </button>
      )}
    </div>
  )
}

/* ─── Marketplace page ───────────────────────────────── */
export default function Marketplace() {
  const [search,    setSearch]    = useState('')
  const [category,  setCategory]  = useState('All')
  const [sort,      setSort]      = useState('Trending')
  const [maxPrice,  setMaxPrice]  = useState('')
  const [minRating, setMinRating] = useState('')

  const clearFilters = () => {
    setSearch(''); setCategory('All')
    setMaxPrice(''); setMinRating('')
  }

  // Filter + sort — memoised so it only recalculates when deps change
  const filtered = useMemo(() => {
    let results = ASSETS.filter(a => {
      const matchCat    = category === 'All' || a.category === category
      const matchSearch = !search ||
        a.title.toLowerCase().includes(search.toLowerCase()) ||
        a.author.toLowerCase().includes(search.toLowerCase())
      const matchPrice  = !maxPrice  || a.price  <= Number(maxPrice)
      const matchRating = !minRating || a.rating >= Number(minRating)
      return matchCat && matchSearch && matchPrice && matchRating
    })

    switch (sort) {
      case 'Most Popular':        return [...results].sort((a,b) => b.sales  - a.sales)
      case 'Price: Low → High':   return [...results].sort((a,b) => a.price  - b.price)
      case 'Price: High → Low':   return [...results].sort((a,b) => b.price  - a.price)
      case 'Top Rated':           return [...results].sort((a,b) => b.rating - a.rating)
      default:                    return results  // Trending = default order
    }
  }, [search, category, sort, maxPrice, minRating])

  return (
    <div className="page-enter">
      <PageHeader total={ASSETS.length} />

      <div className="max-w-[1180px] mx-auto px-6 py-12">
        <FilterBar
          search={search}       setSearch={setSearch}
          category={category}   setCategory={setCategory}
          sort={sort}           setSort={setSort}
          maxPrice={maxPrice}   setMaxPrice={setMaxPrice}
          minRating={minRating} setMinRating={setMinRating}
        />

        <ResultsBar
          count={filtered.length}
          search={search}
          category={category}
          onClear={clearFilters}
        />

        {filtered.length > 0 ? (
          <div className="grid gap-5" style={{ gridTemplateColumns:'repeat(auto-fill,minmax(270px,1fr))' }}>
            {filtered.map(a => <AssetCard key={a.id} asset={a} />)}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="text-6xl mb-5 opacity-30">🔍</div>
            <h3 className="text-xl font-bold mb-2" style={{ fontFamily:'Syne,sans-serif' }}>No assets found</h3>
            <p className="text-sm mb-6" style={{ color:'var(--text3)' }}>
              Try adjusting your filters or search term.
            </p>
            <button className="btn-outline px-6 py-2.5 text-sm" onClick={clearFilters}>
              Clear all filters
            </button>
          </div>
        )}
      </div>

      <Footer />
    </div>
  )
}
