import { useParams, useNavigate, Link } from 'react-router-dom'
import { FEATURES_DATA } from '../data/assets'
import Footer from '../components/Footer'

/**
 * FeatureDetail
 * ─────────────
 * Route: /features/:slug
 *
 * Reads :slug via useParams(), finds the matching entry in FEATURES_DATA,
 * then renders the full detail page.
 *
 * Structure:
 *   breadcrumb bar
 *   hero section   — icon · title · tagline · body copy
 *   benefits grid  — 4 benefit cards
 *   other features — the other cards, still clickable
 *   CTA section
 *   Footer
 */
export default function FeatureDetail() {
  const { slug }   = useParams()
  const navigate   = useNavigate()
  const feature    = FEATURES_DATA.find(f => f.slug === slug)

  /* ── 404 ── */
  if (!feature) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-5 page-enter">
        <div className="text-7xl opacity-30">🔍</div>
        <h1 className="text-2xl font-black" style={{ fontFamily:'Syne,sans-serif' }}>
          Feature not found
        </h1>
        <p className="text-sm" style={{ color:'var(--text3)' }}>
          No feature with the slug "{slug}" exists.
        </p>
        <button className="btn-primary mt-2" onClick={() => navigate('/features')}>
          ← Back to Features
        </button>
      </div>
    )
  }

  const { icon, title, desc, color, detail } = feature
  const others = FEATURES_DATA.filter(f => f.slug !== slug)

  return (
    <div className="page-enter">

      {/* ── Breadcrumb ── */}
      <div className="border-b" style={{ background:'var(--bg2)', borderColor:'var(--border)' }}>
        <div className="max-w-[1180px] mx-auto px-6 py-4 flex items-center gap-2 text-sm"
             style={{ color:'var(--text3)' }}>
          <Link to="/"         className="hover:text-slate-400 transition-colors">Home</Link>
          <span>/</span>
          <Link to="/features" className="hover:text-slate-400 transition-colors">Features</Link>
          <span>/</span>
          <span style={{ color:'var(--text2)' }}>{title}</span>
        </div>
      </div>

      {/* ── Hero ── */}
      <section className="relative overflow-hidden py-20 border-b"
               style={{ background:'var(--bg2)', borderColor:'var(--border)' }}>
        {/* Ambient glow — coloured by the feature's accent */}
        <div className="absolute -top-24 right-1/4 w-[600px] h-[400px] rounded-full blur-[100px] pointer-events-none opacity-30"
             style={{ background: color }} />
        <div className="absolute bottom-0 left-0 w-[400px] h-[300px] rounded-full blur-[100px] pointer-events-none opacity-10"
             style={{ background: color }} />

        <div className="max-w-[1180px] mx-auto px-6 relative z-10">
          <div className="max-w-[760px]">
            {/* Icon badge */}
            <div
              className="w-20 h-20 rounded-3xl flex items-center justify-center text-4xl mb-8 border"
              style={{ background:`${color}18`, borderColor:`${color}40` }}
            >
              {icon}
            </div>

            {/* Tagline pill */}
            <p
              className="text-[12px] font-bold uppercase tracking-widest mb-4 inline-flex items-center gap-2"
              style={{ color }}
            >
              <span
                className="w-1.5 h-1.5 rounded-full"
                style={{ background: color, display:'inline-block' }}
              />
              Platform Feature
            </p>

            {/* Title */}
            <h1
              className="text-[clamp(36px,5vw,64px)] font-black tracking-tight leading-[1.05] mb-5"
              style={{ fontFamily:'Syne,sans-serif' }}
            >
              {title}
            </h1>

            {/* Tagline */}
            <p
              className="text-xl font-semibold mb-6 leading-snug"
              style={{ color }}
            >
              {detail.tagline}
            </p>

            {/* Body */}
            <p className="text-[17px] leading-relaxed" style={{ color:'var(--text2)' }}>
              {detail.body}
            </p>
          </div>
        </div>
      </section>

      {/* ── Benefits grid ── */}
      <section className="py-20">
        <div className="max-w-[1180px] mx-auto px-6">
          <p
            className="text-[12px] font-bold uppercase tracking-widest mb-4"
            style={{ color: 'var(--p1)' }}
          >
            What you get
          </p>
          <h2
            className="text-[clamp(26px,3.5vw,40px)] font-black tracking-tight mb-12"
            style={{ fontFamily:'Syne,sans-serif' }}
          >
            Benefits at a glance
          </h2>

          <div className="grid grid-cols-2 gap-5">
            {detail.benefits.map(b => (
              <BenefitCard key={b.heading} benefit={b} color={color} />
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA banner ── */}
      <section className="py-20" style={{ background:'#0a0a15' }}>
        <div className="max-w-[1180px] mx-auto px-6">
          <div
            className="relative rounded-3xl p-16 text-center overflow-hidden border"
            style={{ borderColor:`${color}44` }}
          >
            {/* Background glow */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{ background:`linear-gradient(135deg,${color}12,transparent)` }}
            />
            <div
              className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[200px] rounded-full blur-[80px] opacity-30 pointer-events-none"
              style={{ background: color }}
            />

            <div className="relative z-10">
              <span className="text-5xl block mb-5">{icon}</span>
              <h2
                className="text-[clamp(26px,4vw,48px)] font-black tracking-tight mb-4"
                style={{ fontFamily:'Syne,sans-serif' }}
              >
                {detail.tagline}
              </h2>
              <p className="text-base mb-10 max-w-[480px] mx-auto" style={{ color:'var(--text2)' }}>
                {desc}
              </p>
              <div className="flex gap-4 justify-center flex-wrap">
                <button
                  className="btn-primary text-[15px] px-8 py-3.5"
                  onClick={() => navigate(detail.cta.route)}
                >
                  {detail.cta.label}
                </button>
                <button
                  className="btn-outline text-[15px] px-8 py-3.5"
                  onClick={() => navigate('/features')}
                >
                  ← All Features
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Other features strip ── */}
      <section className="py-20">
        <div className="max-w-[1180px] mx-auto px-6">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p
                className="text-[12px] font-bold uppercase tracking-widest mb-3"
                style={{ color:'var(--p1)' }}
              >
                Explore more
              </p>
              <h2
                className="text-[clamp(24px,3.5vw,38px)] font-black tracking-tight"
                style={{ fontFamily:'Syne,sans-serif' }}
              >
                Other platform features
              </h2>
            </div>
            <button
              className="text-sm font-semibold transition-colors hover:text-white"
              style={{ color:'#a78bfa' }}
              onClick={() => navigate('/features')}
            >
              View all →
            </button>
          </div>

          <div className="grid grid-cols-3 gap-5">
            {others.slice(0, 6).map(f => (
              <OtherFeatureCard key={f.slug} feature={f} />
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

/* ─── BenefitCard ────────────────────────────────────── */
function BenefitCard({ benefit, color }) {
  return (
    <div
      className="group rounded-2xl p-7 border transition-all duration-300"
      style={{ background:'var(--bg3)', borderColor:'var(--border)' }}
      onMouseEnter={e => {
        e.currentTarget.style.borderColor = `${color}55`
        e.currentTarget.style.boxShadow   = `0 12px 40px rgba(0,0,0,0.3), 0 0 30px ${color}18`
      }}
      onMouseLeave={e => {
        e.currentTarget.style.borderColor = 'var(--border)'
        e.currentTarget.style.boxShadow   = 'none'
      }}
    >
      {/* Icon + heading row */}
      <div className="flex items-center gap-3 mb-4">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center text-lg flex-shrink-0 border"
          style={{ background:`${color}18`, borderColor:`${color}35` }}
        >
          {benefit.icon}
        </div>
        <h3
          className="text-[15px] font-bold"
          style={{ fontFamily:'Syne,sans-serif' }}
        >
          {benefit.heading}
        </h3>
      </div>

      {/* Description */}
      <p className="text-[14px] leading-relaxed" style={{ color:'var(--text2)' }}>
        {benefit.text}
      </p>
    </div>
  )
}

/* ─── OtherFeatureCard ───────────────────────────────── */
/**
 * Compact clickable card for the "Other platform features" strip.
 * Deliberately smaller than the main grid cards on Features.jsx —
 * icon on the left, title + desc on the right.
 */
function OtherFeatureCard({ feature }) {
  const navigate = useNavigate()
  const { icon, title, slug, desc, color } = feature

  return (
    <div
      className="group relative rounded-2xl p-6 border overflow-hidden transition-all duration-300
                 hover:-translate-y-1 cursor-pointer"
      style={{ background:'var(--bg3)', borderColor:'var(--border)' }}
      onClick={() => navigate(`/features/${slug}`)}
      role="link"
      aria-label={`Learn more about ${title}`}
      onMouseEnter={e => {
        e.currentTarget.style.borderColor = `${color}55`
        e.currentTarget.style.boxShadow   = `0 16px 50px rgba(0,0,0,0.35), 0 0 30px ${color}18`
      }}
      onMouseLeave={e => {
        e.currentTarget.style.borderColor = 'var(--border)'
        e.currentTarget.style.boxShadow   = 'none'
      }}
    >
      {/* Hover wash */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{ background:`linear-gradient(135deg,${color}08,transparent)` }}
      />

      <div className="flex items-start gap-4 relative z-10">
        <div
          className="w-11 h-11 rounded-xl flex items-center justify-center text-xl flex-shrink-0 border
                     transition-transform duration-300 group-hover:scale-110"
          style={{ background:`${color}18`, borderColor:`${color}35` }}
        >
          {icon}
        </div>
        <div>
          <h3
            className="text-[14px] font-bold mb-1.5"
            style={{ fontFamily:'Syne,sans-serif' }}
          >
            {title}
          </h3>
          <p className="text-[12px] leading-relaxed" style={{ color:'var(--text3)' }}>
            {desc.length > 80 ? desc.slice(0, 80) + '…' : desc}
          </p>
        </div>
      </div>
    </div>
  )
}
