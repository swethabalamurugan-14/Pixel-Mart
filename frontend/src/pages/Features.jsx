import { useNavigate } from 'react-router-dom'
import { FEATURES_DATA } from '../data/assets'
import Footer from '../components/Footer'
import {
  Palette,
  Code2,
  Upload,
  Briefcase,
} from 'lucide-react'

/* ─── Single feature card ────────────────────────────── */
function FeatureCard({ icon, title, slug, desc, color, index }) {
  const navigate = useNavigate()

  return (
    <div
      className="group relative rounded-2xl p-8 border overflow-hidden transition-all duration-300
                 hover:-translate-y-1.5 cursor-pointer"
      style={{
        background: 'var(--bg3)',
        borderColor: 'var(--border)',
        animationDelay: `${index * 0.07}s`,
      }}
      onClick={() => navigate(`/features/${slug}`)}
      role="link"
      aria-label={`Learn more about ${title}`}
      onMouseEnter={e => {
        e.currentTarget.style.borderColor = `${color}66`
        e.currentTarget.style.boxShadow = `0 20px 60px rgba(0,0,0,0.4), 0 0 40px ${color}22`
      }}
      onMouseLeave={e => {
        e.currentTarget.style.borderColor = 'var(--border)'
        e.currentTarget.style.boxShadow = 'none'
      }}
    >
      {/* Hover gradient wash */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-400 pointer-events-none"
        style={{ background: `linear-gradient(135deg,${color}0a,transparent)` }} />

      {/* Icon */}
      <div
        className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl mb-5 border transition-all duration-300
                   group-hover:scale-110"
        style={{ background: `${color}20`, borderColor: `${color}40` }}
      >
        {icon}
      </div>

      {/* Title + description */}
      <h3 className="text-[17px] font-bold mb-3 relative z-10" style={{ fontFamily: 'Syne,sans-serif' }}>
        {title}
      </h3>
      <p className="text-[14px] leading-relaxed relative z-10 mb-4" style={{ color: 'var(--text2)' }}>
        {desc}
      </p>

      {/* Arrow indicator */}
      <span
        className="relative z-10 inline-flex items-center gap-1.5 text-[12px] font-semibold
                   opacity-0 group-hover:opacity-100 transition-opacity duration-200"
        style={{ color }}
      >
        Learn more
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none"
          className="transition-transform duration-200 group-hover:translate-x-0.5">
          <path d="M1 7h12M8 3l5 4-5 4" stroke="currentColor" strokeWidth="1.6"
            strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    </div>
  )
}

/* ─── "Who is PixelMart for?" cards ─────────────────── */
const AUDIENCE_CARDS = [
  {
    icon: Palette,
    title: 'Designers',
    desc: 'Find UI kits, icons, templates, and design resources to speed up your workflow.',
    color: '#8b5cf6',
  },
  {
    icon: Code2,
    title: 'Developers',
    desc: 'Use ready-made assets like UI components, icons, and templates to build applications faster.',
    color: '#06b6d4',
  },
  {
    icon: Upload,
    title: 'Creators',
    desc: 'Sell your digital assets, grow your audience, and earn passive income.',
    color: '#10b981',
  },
  {
    icon: Briefcase,
    title: 'Businesses',
    desc: 'Access high-quality digital assets for branding, marketing, and product development.',
    color: '#f59e0b',
  },
]

function AudienceCard({ icon: Icon, title, desc, color, index }) {
  return (
    <div
      className="group relative rounded-2xl p-8 border overflow-hidden transition-all duration-300
                 hover:-translate-y-2 cursor-default"
      style={{
        background: 'var(--bg3)',
        borderColor: 'var(--border)',
        animationDelay: `${index * 0.08}s`,
      }}
      onMouseEnter={e => {
        e.currentTarget.style.borderColor = `${color}55`
        e.currentTarget.style.boxShadow = `0 20px 60px rgba(0,0,0,0.4), 0 0 30px ${color}22`
      }}
      onMouseLeave={e => {
        e.currentTarget.style.borderColor = 'var(--border)'
        e.currentTarget.style.boxShadow = 'none'
      }}
    >
      {/* Hover gradient wash */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{ background: `linear-gradient(135deg, ${color}0d, transparent)` }}
      />

      {/* Icon */}
      <div
        className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5 border
                   transition-transform duration-300 group-hover:scale-110 relative z-10"
        style={{ background: `${color}20`, borderColor: `${color}40`, color }}
      >
        <Icon size={26} />
      </div>

      {/* Title */}
      <h3
        className="text-[18px] font-bold mb-3 relative z-10"
        style={{ fontFamily: 'Syne,sans-serif' }}
      >
        {title}
      </h3>

      {/* Description */}
      <p
        className="text-[14px] leading-relaxed relative z-10"
        style={{ color: 'var(--text2)' }}
      >
        {desc}
      </p>
    </div>
  )
}

/* ─── Features page ──────────────────────────────────── */
export default function Features() {
  return (
    <div className="page-enter">
      {/* ── Page header ── */}
      <div className="relative border-b py-16 overflow-hidden"
        style={{ background: 'var(--bg2)', borderColor: 'var(--border)' }}>
        <div className="absolute -top-20 right-1/4 w-[500px] h-[300px] rounded-full blur-[80px] pointer-events-none"
          style={{ background: 'rgba(6,182,212,0.1)' }} />
        <div className="max-w-[1180px] mx-auto px-6 relative z-10">
          <div className="flex items-center gap-2 text-sm mb-5" style={{ color: 'var(--text3)' }}>
            <span>Home</span><span>/</span>
            <span style={{ color: 'var(--text2)' }}>Features</span>
          </div>
          <div className="max-w-[680px]">
            <p className="text-[12px] font-bold uppercase tracking-widest mb-4" style={{ color: 'var(--a1)' }}>
              Platform Features
            </p>
            <h1 className="text-[clamp(34px,5vw,60px)] font-black tracking-tight mb-5"
              style={{ fontFamily: 'Syne,sans-serif' }}>
              Built different,{' '}
              <span className="grad-text">by design</span>
            </h1>
            <p className="text-lg leading-relaxed" style={{ color: 'var(--text2)' }}>
              Every feature on PixelMart exists for one reason: to make buying and selling
              digital assets better than anywhere else.
            </p>
          </div>
        </div>
      </div>

      {/* ── Feature cards grid ── */}
      <section className="py-20">
        <div className="max-w-[1180px] mx-auto px-6">
          <div className="grid grid-cols-3 gap-5">
            {FEATURES_DATA.map((f, i) => (
              <FeatureCard key={f.title} {...f} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ── "Who is PixelMart for?" section ── */}
      <section className="py-20" style={{ background: '#0a0a15' }}>
        <div className="max-w-[1180px] mx-auto px-6">
          {/* Section header */}
          <div className="text-center mb-14">
            <p className="text-[12px] font-bold uppercase tracking-widest mb-3" style={{ color: 'var(--a1)' }}>
              Built for everyone
            </p>
            <h2
              className="text-[clamp(26px,4vw,44px)] font-black tracking-tight"
              style={{ fontFamily: 'Syne,sans-serif' }}
            >
              Who is PixelMart for?
            </h2>
            <p className="text-base mt-4 max-w-[480px] mx-auto" style={{ color: 'var(--text2)' }}>
              Whether you create, build, or grow — there's a place for you on PixelMart.
            </p>
          </div>

          {/* 4-card responsive grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {AUDIENCE_CARDS.map((card, i) => (
              <AudienceCard key={card.title} {...card} index={i} />
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
