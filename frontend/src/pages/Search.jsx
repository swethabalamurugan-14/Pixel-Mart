import { useState, useEffect, useMemo } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import { ASSETS } from '../data/assets'
import AssetCard from '../components/AssetCard'
import Footer from '../components/Footer'

/* ─── Category pill filter ─────────────────────────────── */
const CATEGORIES = ['All', 'UI', 'Icons', 'Animation', 'Fonts', '3D']

export default function Search() {
  const [searchParams, setSearchParams] = useSearchParams()
  const query    = searchParams.get('q') || ''
  const [category, setCategory] = useState('All')

  // Reset category when query changes
  useEffect(() => { setCategory('All') }, [query])

  // Filter assets by search query + category
  const results = useMemo(() => {
    const q = query.toLowerCase().trim()
    return ASSETS.filter(a => {
      const matchesQuery =
        !q ||
        a.title.toLowerCase().includes(q)  ||
        a.author.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q) ||
        (a.tags || []).some(t => t.toLowerCase().includes(q)) ||
        (a.description || '').toLowerCase().includes(q)
      const matchesCat = category === 'All' || a.category === category
      return matchesQuery && matchesCat
    })
  }, [query, category])

  return (
    <div className="page-enter">

      {/* ── Header ── */}
      <div
        className="relative border-b py-14 overflow-hidden"
        style={{ background: 'var(--bg2)', borderColor: 'var(--border)' }}
      >
        <div
          className="absolute -top-16 left-1/4 w-[440px] h-[280px] rounded-full blur-[80px] pointer-events-none"
          style={{ background: 'rgba(139,92,246,0.1)' }}
        />
        <div className="max-w-[1180px] mx-auto px-6 relative z-10">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm mb-5" style={{ color: 'var(--text3)' }}>
            <Link to="/" className="hover:text-slate-400 transition-colors">Home</Link>
            <span>/</span>
            <span style={{ color: 'var(--text2)' }}>Search</span>
          </div>

          {query ? (
            <>
              <h1
                className="text-[clamp(28px,4vw,48px)] font-black tracking-tight mb-3"
                style={{ fontFamily: 'Syne,sans-serif' }}
              >
                Results for{' '}
                <span className="grad-text">"{query}"</span>
              </h1>
              <p style={{ color: 'var(--text2)' }}>
                {results.length} asset{results.length !== 1 ? 's' : ''} found
              </p>
            </>
          ) : (
            <>
              <h1
                className="text-[clamp(28px,4vw,48px)] font-black tracking-tight mb-3"
                style={{ fontFamily: 'Syne,sans-serif' }}
              >
                Search PixelMart
              </h1>
              <p style={{ color: 'var(--text2)' }}>
                Use the search bar above to find assets, creators, and more.
              </p>
            </>
          )}
        </div>
      </div>

      {/* ── Body ── */}
      <div className="max-w-[1180px] mx-auto px-6 py-12">

        {/* Category pills */}
        {query && (
          <div className="flex items-center gap-2 flex-wrap mb-8">
            <span className="text-xs font-bold uppercase tracking-widest mr-2" style={{ color: 'var(--text3)' }}>
              Filter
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
                }}
              >
                {c}
              </button>
            ))}
          </div>
        )}

        {/* Results grid */}
        {query && results.length > 0 && (
          <div
            className="grid gap-5"
            style={{ gridTemplateColumns: 'repeat(auto-fill,minmax(270px,1fr))' }}
          >
            {results.map(a => <AssetCard key={a.id} asset={a} />)}
          </div>
        )}

        {/* Empty state */}
        {query && results.length === 0 && (
          <div className="flex flex-col items-center justify-center py-28 text-center">
            <div className="text-6xl mb-5 opacity-30">🔍</div>
            <h3
              className="text-xl font-bold mb-2"
              style={{ fontFamily: 'Syne,sans-serif' }}
            >
              No results for "{query}"
            </h3>
            <p className="text-sm mb-6 max-w-xs" style={{ color: 'var(--text3)' }}>
              Try different keywords, or browse all assets.
            </p>
            <Link to="/browse" className="btn-primary px-6 py-2.5 text-sm">
              Browse All Assets
            </Link>
          </div>
        )}

        {/* No query yet */}
        {!query && (
          <div className="py-16">
            <p
              className="text-sm font-bold uppercase tracking-widest mb-8"
              style={{ color: 'var(--p1)' }}
            >
              Popular categories
            </p>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-6">
              {['UI', 'Icons', 'Animation', 'Fonts', '3D', 'Templates'].map((cat, i) => {
                const COLORS = ['#8b5cf6','#0891b2','#ea580c','#0d9488','#db2777','#f59e0b']
                const EMOJIS = ['🎨','⚡','🎬','✍️','🌐','📐']
                return (
                  <Link
                    key={cat}
                    to={`/browse?category=${cat}`}
                    className="flex flex-col items-center gap-3 py-8 rounded-2xl border text-center
                               transition-all duration-200 hover:-translate-y-1 cursor-pointer"
                    style={{ background: 'var(--bg3)', borderColor: 'var(--border)' }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = COLORS[i] + '88' }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)' }}
                  >
                    <span className="text-3xl">{EMOJIS[i]}</span>
                    <span className="text-sm font-semibold">{cat}</span>
                  </Link>
                )
              })}
            </div>
          </div>
        )}
      </div>

      <Footer />
    </div>
  )
}
