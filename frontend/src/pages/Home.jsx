import { useNavigate } from 'react-router-dom'
import { useState, useEffect, useRef } from 'react'
import { Search, CreditCard, Rocket, Star, ShieldCheck, Handshake, Mail } from 'lucide-react'
import toast from 'react-hot-toast'
import { useAssets } from '../hooks/useAssets'

/**
 * Custom hook for a simple count-up animation
 */
function useCountUp(end, duration = 2000) {
  const [count, setCount] = useState(0)
  const [hasStarted, setHasStarted] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !hasStarted) {
        setHasStarted(true)
      }
    }, { threshold: 0.1 })
    
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [hasStarted])

  useEffect(() => {
    if (!hasStarted) return
    let start = null
    const step = (timestamp) => {
      if (!start) start = timestamp
      const progress = Math.min((timestamp - start) / duration, 1)
      setCount(Math.floor(progress * end))
      if (progress < 1) {
        window.requestAnimationFrame(step)
      }
    }
    window.requestAnimationFrame(step)
  }, [end, duration, hasStarted])

  return { count, ref }
}

/* ─── Animated Stat pill ──────────────────────────────── */
function StatPill({ value, suffix, label, color }) {
  const { count, ref } = useCountUp(value)
  return (
    <div ref={ref} className="flex flex-col items-center gap-2 px-8 py-8 rounded-3xl border transition-all hover:-translate-y-1 duration-300"
         style={{ background:'rgba(255,255,255,0.02)', borderColor:'var(--border)', boxShadow: '0 8px 32px rgba(0,0,0,0.2)' }}>
      <span className="text-[36px] font-black" style={{ fontFamily:'Syne,sans-serif', color }}>
        {count}{suffix}
      </span>
      <span className="text-[13px] uppercase tracking-[0.2em] font-semibold" style={{ color:'var(--text3)' }}>
        {label}
      </span>
    </div>
  )
}

/* ─── Feature Card ───────────────────────────────────── */
function FeatureCard({ icon, title, desc }) {
  return (
    <div className="flex flex-col gap-3 p-6 rounded-2xl border transition-colors duration-300 hover:border-purple-500/50"
         style={{ background:'rgba(255,255,255,0.03)', borderColor:'var(--border)' }}>
      <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-2"
           style={{ background:'rgba(139,92,246,0.15)', color:'#a78bfa' }}>
        {icon}
      </div>
      <h3 className="text-lg font-bold" style={{ color:'var(--text)' }}>{title}</h3>
      <p className="text-sm leading-relaxed" style={{ color:'var(--text2)' }}>{desc}</p>
    </div>
  )
}

/* ─── Product Card ───────────────────────────────────── */
function ProductCard({ item, onClick }) {
  return (
    <div 
      onClick={onClick}
      className="group cursor-pointer flex flex-col rounded-2xl border overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(139,92,246,0.15)]"
      style={{ background:'var(--bg2)', borderColor:'var(--border)' }}>
      <div className="aspect-video w-full overflow-hidden relative">
        <img src={item.img} alt={item.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
        <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-300" />
      </div>
      <div className="p-5 flex justify-between items-center">
        <h4 className="font-bold text-[16px]" style={{ color:'var(--text)' }}>{item.title}</h4>
        <span className="font-black text-[15px] px-3 py-1 rounded-full" 
              style={{ background:'rgba(6,182,212,0.15)', color:'#22d3ee' }}>
          {item.price}
        </span>
      </div>
    </div>
  )
}

/* ─── Home page ──────────────────────────────────────── */
export default function Home() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')

  const [subscribing, setSubscribing] = useState(false)

  const handleSubscribe = async () => {
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast.error('Please enter a valid email address.')
      return
    }
    setSubscribing(true)
    try {
      const res = await fetch('http://localhost:5000/api/newsletter/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.message)
      toast.success('Subscribed! Check your inbox for a confirmation email. 🎉')
      setEmail('')
    } catch (err) {
      toast.error(err.message || 'Subscription failed. Please try again.')
    } finally {
      setSubscribing(false)
    }
  }


  // Fetch top 3 trending assets from the real backend
  const { assets: featuredRaw } = useAssets({ sort: 'Trending', limit: 3 })
  const FEATURED_ASSETS = featuredRaw.map(a => ({
    id:    a._id,
    title: a.title,
    price: `$${a.price}`,
    img:   a.image,
  }))


  return (
    <div className="flex flex-col w-full text-center relative overflow-hidden" style={{ background: 'var(--bg)' }}>

      {/* Background glow mesh for hero */}
      <div className="absolute top-[-100px] left-1/2 -translate-x-1/2 w-[1000px] h-[600px] pointer-events-none"
           style={{ background:'radial-gradient(circle, rgba(139,92,246,0.15) 0%, rgba(0,0,0,0) 70%)' }} />

      {/* ════════ 1. HERO SECTION ════════ */}
      <section className="relative z-10 pt-28 pb-20 px-6 max-w-[800px] mx-auto animate-fade-in-up">
        {/* Tagline Badge */}
        <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full mb-8 text-xs font-bold uppercase tracking-widest border"
             style={{ background:'rgba(6,182,212,0.1)', borderColor:'rgba(6,182,212,0.3)', color:'#22d3ee' }}>
          <span className="w-2 h-2 rounded-full" style={{ background:'#22d3ee', animation:'glowPulse 2s infinite' }} />
          The Ultimate Creative Hub
        </div>

        <h1 className="font-black leading-[1.1] tracking-tight mb-8"
            style={{ fontFamily:'Syne,sans-serif', fontSize:'clamp(42px,6vw,72px)', color:'var(--text)' }}>
          Buy, Sell &amp; License <br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">
            Premium Digital Assets
          </span>
        </h1>

        <p className="text-lg leading-relaxed mb-12 mx-auto"
           style={{ color:'var(--text2)', maxWidth:540 }}>
          A modern marketplace for designers, developers, and artists to discover, buy, and sell high-quality digital resources.
        </p>

        <div className="flex gap-4 justify-center flex-wrap">
          <button className="btn-primary text-[16px] px-10 py-4 shadow-[0_0_20px_rgba(139,92,246,0.4)]"
                  onClick={() => navigate('/browse')}>
            Browse Assets
          </button>
          <button className="btn-outline text-[16px] px-10 py-4 hover:bg-white/5"
                  onClick={() => navigate('/auth')}>
            Start Selling
          </button>
        </div>
      </section>

      {/* ════════ 3. ANIMATED STATS ════════ */}
      <section className="py-12 px-6 max-w-[1000px] mx-auto w-full z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StatPill value={12} suffix="K+" label="Assets"   color="#a78bfa" />
          <StatPill value={2}  suffix="K+" label="Creators" color="#22d3ee" />
          <StatPill value={4}  suffix=".8" label="Rating"   color="#fbbf24" />
        </div>
      </section>

      {/* Divider */}
      <div className="w-full max-w-[1000px] h-px mx-auto my-12" style={{ background:'linear-gradient(90deg, transparent, var(--border2), transparent)' }} />

      {/* ════════ 4. FEATURED ASSETS ════════ */}
      <section className="py-16 px-6 max-w-[1200px] mx-auto w-full z-10">
        <div className="mb-12 flex flex-col items-center">
          <h2 className="text-3xl font-black mb-4" style={{ fontFamily:'Syne,sans-serif' }}>Featured Assets</h2>
          <p style={{ color:'var(--text2)' }}>Hand-picked premium resources for your next project.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
          {FEATURED_ASSETS.map(item => (
            <ProductCard key={item.id} item={item} onClick={() => navigate(`/asset/${item.id}`)} />
          ))}
        </div>
      </section>

      {/* ════════ 2. HOW IT WORKS ════════ */}
      <section className="py-20 px-6 max-w-[1200px] mx-auto w-full z-10">
        <div className="mb-12">
          <h2 className="text-3xl font-black mb-4" style={{ fontFamily:'Syne,sans-serif' }}>How It Works</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
          <FeatureCard icon={<Search size={24} />} title="1. Browse Assets" desc="Explore thousands of curated digital products across multiple carefully organized categories." />
          <FeatureCard icon={<CreditCard size={24} />} title="2. Purchase & Download" desc="Checkout securely using Stripe or PayPal and get instant access to your source files." />
          <FeatureCard icon={<Rocket size={24} />} title="3. Sell Your Designs" desc="Open a creator storefront, set your prices, and earn industry-leading 80% commissions." />
        </div>
      </section>

      {/* ════════ 5. WHY CHOOSE PIXELMART ════════ */}
      <section className="py-20 px-6 max-w-[1200px] mx-auto w-full z-10">
        <div className="p-10 rounded-3xl border flex flex-col md:flex-row items-center gap-12"
             style={{ background:'rgba(255,255,255,0.02)', borderColor:'var(--border)' }}>
          <div className="flex-1 text-left">
            <h2 className="text-3xl font-black mb-6" style={{ fontFamily:'Syne,sans-serif' }}>Why Choose Us?</h2>
            <ul className="flex flex-col gap-6">
              <li className="flex gap-4 items-start">
                <div className="pt-1"><Star size={24} className="text-yellow-400 fill-yellow-400/20" /></div>
                <div>
                  <h4 className="font-bold text-lg">High-Quality Assets</h4>
                  <p className="text-sm" style={{ color:'var(--text2)' }}>Every asset is manually vetted for quality, usability, and design.</p>
                </div>
              </li>
              <li className="flex gap-4 items-start">
                <div className="pt-1"><ShieldCheck size={24} className="text-purple-400" /></div>
                <div>
                  <h4 className="font-bold text-lg">Secure Platform</h4>
                  <p className="text-sm" style={{ color:'var(--text2)' }}>Bank-grade encryption and secure digital product delivery.</p>
                </div>
              </li>
              <li className="flex gap-4 items-start">
                <div className="pt-1"><Handshake size={24} className="text-cyan-400" /></div>
                <div>
                  <h4 className="font-bold text-lg">Creator-Friendly</h4>
                  <p className="text-sm" style={{ color:'var(--text2)' }}>We put creators first with an incredible 80% profit share.</p>
                </div>
              </li>
            </ul>
          </div>
          <div className="flex-1 relative group">
             <div className="relative overflow-hidden rounded-2xl border shadow-2xl"
                  style={{ borderColor: 'rgba(139,92,246,0.3)', boxShadow: '0 0 40px rgba(139,92,246,0.15), 0 20px 60px rgba(0,0,0,0.5)' }}>
               {/* Real image */}
               <img
                 src="/why-choose-us.png"
                 alt="PixelMart digital design workspace"
                 className="w-full object-cover transition-transform duration-700 group-hover:scale-105"
                 style={{ aspectRatio: '4/3', display: 'block' }}
               />
               {/* Dark overlay with gradient */}
               <div className="absolute inset-0 pointer-events-none"
                    style={{ background: 'linear-gradient(135deg, rgba(139,92,246,0.15) 0%, rgba(6,182,212,0.08) 50%, rgba(0,0,0,0.3) 100%)' }} />
               {/* Glow border pulse */}
               <div className="absolute inset-0 rounded-2xl pointer-events-none transition-opacity duration-500 opacity-0 group-hover:opacity-100"
                    style={{ boxShadow: 'inset 0 0 30px rgba(139,92,246,0.2)' }} />
               {/* Floating badge */}
               <div className="absolute bottom-4 left-4 flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold backdrop-blur-md"
                    style={{ background: 'rgba(7,7,15,0.75)', border: '1px solid rgba(139,92,246,0.4)', color: '#a78bfa' }}>
                 <span className="w-1.5 h-1.5 rounded-full bg-purple-400" style={{ animation: 'glowPulse 2s infinite' }} />
                 Premium Quality Guaranteed
               </div>
             </div>
          </div>
        </div>
      </section>

      {/* ════════ 6. TESTIMONIALS ════════ */}
      <section className="py-16 px-6 max-w-[1000px] mx-auto w-full z-10">
        <h2 className="text-3xl font-black mb-10" style={{ fontFamily:'Syne,sans-serif' }}>Loved by Creators</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
          <div className="p-8 rounded-2xl border" style={{ background:'var(--bg2)', borderColor:'var(--border)' }}>
            <div className="flex gap-1 mb-4 text-yellow-400"><Star size={16} fill="currentColor"/><Star size={16} fill="currentColor"/><Star size={16} fill="currentColor"/><Star size={16} fill="currentColor"/><Star size={16} fill="currentColor"/></div>
            <p className="text-lg italic mb-6" style={{ color:'var(--text2)' }}>"PixelMart is my go-to platform. The quality of UI kits here has saved me hundreds of hours of design work."</p>
            <div className="flex items-center gap-3">
               <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center font-bold text-purple-400">S</div>
               <div>
                 <h4 className="font-bold text-sm">Sarah J.</h4>
                 <p className="text-xs text-gray-400">Senior UI Designer</p>
               </div>
            </div>
          </div>
          <div className="p-8 rounded-2xl border" style={{ background:'var(--bg2)', borderColor:'var(--border)' }}>
            <div className="flex gap-1 mb-4 text-yellow-400"><Star size={16} fill="currentColor"/><Star size={16} fill="currentColor"/><Star size={16} fill="currentColor"/><Star size={16} fill="currentColor"/><Star size={16} fill="currentColor"/></div>
            <p className="text-lg italic mb-6" style={{ color:'var(--text2)' }}>"Selling my 3D assets on PixelMart has been a complete game-changer for my independent income stream."</p>
            <div className="flex items-center gap-3">
               <div className="w-10 h-10 rounded-full bg-cyan-500/20 flex items-center justify-center font-bold text-cyan-400">M</div>
               <div>
                 <h4 className="font-bold text-sm">Mike T.</h4>
                 <p className="text-xs text-gray-400">Freelance 3D Artist</p>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* ════════ 7. NEWSLETTER ════════ */}
      <section className="py-24 px-6 max-w-[800px] mx-auto w-full z-10">
        <div className="flex flex-col items-center">
          <div className="mb-6 p-4 rounded-full bg-white/5 border border-white/10"><Mail size={32} className="text-purple-400" /></div>
          <h2 className="text-3xl font-black mb-4" style={{ fontFamily:'Syne,sans-serif' }}>Stay in the loop</h2>
          <p className="mb-8" style={{ color:'var(--text2)' }}>Get weekly updates on new premium assets and exclusive creator discounts.</p>
          <div className="flex w-full max-w-[400px] gap-2">
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Enter your email" 
                   className="flex-1 px-4 py-3 rounded-xl border outline-none focus:border-purple-500 transition-colors"
                   style={{ background:'rgba(255,255,255,0.05)', borderColor:'var(--border)', color:'white' }} />
            <button onClick={handleSubscribe} className="btn-primary px-6 rounded-xl font-bold">Subscribe</button>
          </div>
        </div>
      </section>

    </div>
  )
}
