import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import Footer from '../components/Footer'
import { ShoppingCart, Lock, Zap, Infinity, X, CheckCircle2, Package, RefreshCw } from 'lucide-react'
import toast from 'react-hot-toast'
import api from '../lib/api'

/* ─── Steps ─────────────────────────────────────────────── */
const STEPS = ['Review Cart', 'Payment Details', 'Confirmation']

export default function Cart() {
  const { items, remove, total, clearCart } = useCart()
  const { user } = useAuth()
  const navigate  = useNavigate()
  const [step,   setStep]   = useState(0)
  const [paying, setPaying] = useState(false)
  const [form,   setForm]   = useState({
    email: user?.email || '', name: user?.name || '',
    card: '', expiry: '', cvv: '',
  })

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))
  const toast_style = { style: { background:'#0a0a14', color:'white', border:'1px solid var(--border)' } }

  const handleCheckout = async () => {
    // Client-side validation
    if (!form.name.trim() || !form.email.trim() || !form.card.trim() || !form.expiry.trim() || !form.cvv.trim()) {
      return toast.error('Please fill in all billing details.', toast_style)
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(form.email)) {
      return toast.error('Please provide a valid email format.', toast_style)
    }
    if (form.card.replace(/\s+/g, '').length < 15) {
      return toast.error('Invalid card number length.', toast_style)
    }

    setPaying(true)
    try {
      // Step 1: Create payment intent (real Stripe or simulated)
      const intentData = await api.post('/payment/create-intent', {})
      
      // Step 2: Confirm payment + create Order in MongoDB
      await api.post('/payment/confirm', {
        paymentIntentId: intentData.clientSecret,
      })

      // Step 3: Clear local cart state
      clearCart()
      setStep(2)
      toast.success('Payment successfully processed!', toast_style)
    } catch (err) {
      toast.error(err.message || 'Payment failed. Please try again.', toast_style)
    } finally {
      setPaying(false)
    }
  }


  const inputStyle = {
    background:  'rgba(255,255,255,0.04)',
    borderColor: 'var(--border2)',
    color:       'var(--text)',
  }
  const focusFn = e => { e.target.style.borderColor='var(--p1)'; e.target.style.boxShadow='0 0 0 3px rgba(139,92,246,0.15)' }
  const blurFn  = e => { e.target.style.borderColor='var(--border2)'; e.target.style.boxShadow='none' }

  return (
    <div className="page-enter min-h-screen" style={{ background:'var(--bg)' }}>

      {/* ── Header ── */}
      <div className="border-b py-12 relative overflow-hidden"
        style={{ background:'var(--bg2)', borderColor:'var(--border)' }}>
        <div className="absolute -top-16 right-1/3 w-[400px] h-[260px] rounded-full blur-[80px] pointer-events-none"
          style={{ background:'rgba(139,92,246,0.1)' }}/>
        <div className="max-w-[900px] mx-auto px-6 relative z-10">
          <div className="flex items-center gap-2 text-sm mb-5 font-semibold" style={{ color:'var(--text3)' }}>
            <Link to="/" className="hover:text-purple-400 transition-colors">Home</Link>
            <span>/</span>
            <span style={{ color:'var(--text2)' }}>Checkout</span>
          </div>
          <h1 className="text-[clamp(28px,4vw,44px)] font-black tracking-tight mb-6 flex items-center gap-3"
            style={{ fontFamily:'Syne,sans-serif' }}>
            {step === 2 && <CheckCircle2 size={40} className="text-green-400" />}
            {step === 2 ? 'Order Complete!' : 'Checkout'}
          </h1>

          {/* Step indicator */}
          {step < 2 && (
            <div className="flex items-center gap-3">
              {STEPS.map((s, i) => (
                <div key={s} className="flex items-center gap-2">
                  <div
                    className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold border transition-all duration-200"
                    style={{
                      background:  i <= step ? 'linear-gradient(135deg,#8b5cf6,#06b6d4)' : 'transparent',
                      borderColor: i <= step ? 'transparent' : 'var(--border2)',
                      color:       i <= step ? '#fff' : 'var(--text3)',
                    }}
                  >
                    {i < step ? <CheckCircle2 size={14}/> : i + 1}
                  </div>
                  <span className="text-sm font-semibold" style={{ color: i === step ? 'var(--text)' : 'var(--text3)' }}>{s}</span>
                  {i < STEPS.length - 2 && <span className="ml-2 mr-1 font-bold" style={{ color:'var(--border2)' }}>→</span>}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* ── Body ── */}
      <div className="max-w-[900px] mx-auto px-6 py-10 animate-fade-in-up">

        {/* ── Step 0: Review cart ── */}
        {step === 0 && (
          <div className="grid gap-8 md:grid-cols-[1fr_340px] items-start">
            {/* Items */}
            <div>
              {items.length === 0 ? (
                <div className="flex flex-col items-center py-20 text-center border rounded-3xl" style={{ borderColor:'var(--border2)', background:'var(--bg2)' }}>
                  <ShoppingCart size={64} className="mb-6 opacity-30 text-purple-400" />
                  <h3 className="text-xl font-bold mb-2 tracking-tight" style={{ fontFamily:'Syne,sans-serif' }}>Your cart is entirely empty</h3>
                  <p className="text-sm mb-6 font-medium" style={{ color:'var(--text3)' }}>Deploy some logic assets before checking out.</p>
                  <Link to="/browse" className="btn-primary px-8 py-3 text-[14px] shadow-[0_4px_20px_rgba(139,92,246,0.3)]">Browse Marketplace</Link>
                </div>
              ) : (
                <>
                  <h2 className="text-[15px] font-bold mb-4 uppercase tracking-widest text-gray-400">
                    {items.length} item{items.length !== 1 ? 's' : ''} staged for purchase
                  </h2>
                  <div className="flex flex-col gap-3">
                    {items.map(item => {
                      const [c1,c2] = (item.color || '#7c3aed,#06b6d4').split(',')
                      const itemId  = item._id || item.id
                      return (
                        <div key={itemId}
                          className="flex items-center gap-4 p-4 rounded-2xl border transition-all hover:bg-white/5"
                          style={{ background:'var(--bg3)', borderColor:'var(--border)' }}>
                          <div className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg"
                            style={{ background:`linear-gradient(135deg,${c1}30,${c2}44)` }}>
                            {item.emoji || '🎨'}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-[16px] font-black tracking-tight">{item.title}</p>
                            <p className="text-[11px] uppercase tracking-wider font-bold mt-1" style={{ color:'var(--text3)' }}>
                              by {typeof item.author === 'object' ? item.author?.name : item.author} • {item.category}
                            </p>
                          </div>
                          <p className="text-[18px] font-black" style={{ color:'#8b5cf6' }}>${item.price}</p>
                          <button
                            onClick={() => remove(itemId)}
                            className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-500 hover:text-red-400 hover:bg-red-500/10 transition-colors ml-2"
                          >
                            <X size={16} />
                          </button>
                        </div>
                      )
                    })}
                  </div>
                </>
              )}
            </div>

            {/* Order summary */}
            {items.length > 0 && (
              <div className="rounded-3xl p-6 border sticky top-[100px] shadow-lg"
                style={{ background:'var(--bg2)', borderColor:'var(--border2)' }}>
                <h3 className="text-[18px] font-black mb-5 tracking-tight" style={{ fontFamily:'Syne,sans-serif' }}>Order Overview</h3>
                {items.map(item => (
                  <div key={item.id} className="flex justify-between text-[13px] py-3 border-b border-dashed"
                    style={{ borderColor:'var(--border2)' }}>
                    <span className="truncate mr-3 max-w-[160px] font-semibold" style={{ color:'var(--text2)' }}>{item.title}</span>
                    <span className="font-bold flex-shrink-0">${item.price}</span>
                  </div>
                ))}
                <div className="flex justify-between items-center pt-5 mb-6">
                  <span className="text-sm font-bold uppercase tracking-wider" style={{ color:'var(--text2)' }}>Total Due</span>
                  <span className="text-[26px] font-black" style={{ fontFamily:'Syne,sans-serif', color:'#8b5cf6' }}>
                    ${total}
                  </span>
                </div>
                <button
                  className="bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-400 hover:to-cyan-400 text-white font-black shadow-[0_4px_20px_rgba(139,92,246,0.3)] w-full justify-center text-[15px] py-4 rounded-xl transition-transform hover:-translate-y-1"
                  onClick={() => setStep(1)}
                >
                  Proceed to Checkout →
                </button>
                <div className="flex items-center justify-center gap-4 mt-6">
                  {[
                    { label: 'Secure', icon: Lock },
                    { label: 'Instant', icon: Zap },
                    { label: 'Lifetime', icon: Infinity },
                  ].map(b => (
                    <div key={b.label} className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-gray-500">
                      <b.icon size={12} className="text-purple-400"/> {b.label}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* ── Step 1: Payment ── */}
        {step === 1 && (
          <div className="grid gap-8 md:grid-cols-[1fr_340px] items-start">
            <div>
              <h2 className="text-2xl font-black mb-6 tracking-tight" style={{ fontFamily:'Syne,sans-serif' }}>Billing Authorization</h2>

              {/* Contact */}
              <div className="rounded-3xl p-6 border mb-5 shadow-inner" style={{ background:'var(--bg2)', borderColor:'var(--border)' }}>
                <p className="text-xs font-bold uppercase tracking-widest mb-5 flex items-center gap-2 text-purple-400"><Lock size={14}/> Contact Profile</p>
                <div className="grid grid-cols-2 gap-4">
                  {[['Full Name','text','name','Your legal name'],['Email Address','email','email','client@example.com']].map(([lbl,type,key,ph]) => (
                    <div key={key}>
                      <label className="block text-xs font-bold uppercase tracking-wider mb-2" style={{ color:'var(--text2)' }}>{lbl}</label>
                      <input type={type} placeholder={ph} value={form[key]}
                        onChange={e => set(key, e.target.value)}
                        className="w-full px-4 py-3.5 rounded-xl text-sm border font-semibold"
                        style={inputStyle} onFocus={focusFn} onBlur={blurFn}/>
                    </div>
                  ))}
                </div>
              </div>

              {/* Card */}
              <div className="rounded-3xl p-6 border mb-6 shadow-inner" style={{ background:'var(--bg2)', borderColor:'var(--border)' }}>
                <p className="text-xs font-bold uppercase tracking-widest mb-5 flex items-center gap-2 text-cyan-400"><Zap size={14}/> Node Payment Card</p>
                <div className="mb-4">
                  <label className="block text-xs font-bold uppercase tracking-wider mb-2" style={{ color:'var(--text2)' }}>Card Sequence</label>
                  <input type="text" placeholder="4242 4242 4242 4242" value={form.card}
                    onChange={e => set('card', e.target.value)}
                    className="w-full px-4 py-3.5 rounded-xl text-sm border font-semibold tracking-widest"
                    style={inputStyle} onFocus={focusFn} onBlur={blurFn}/>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  {[['Expiry','text','expiry','MM / YY'],['Security CVV','password','cvv','•••']].map(([lbl,type,key,ph]) => (
                    <div key={key}>
                      <label className="block text-xs font-bold uppercase tracking-wider mb-2" style={{ color:'var(--text2)' }}>{lbl}</label>
                      <input type={type} placeholder={ph} value={form[key]}
                        onChange={e => set(key, e.target.value)}
                        className="w-full px-4 py-3.5 rounded-xl text-sm border font-semibold"
                        style={inputStyle} onFocus={focusFn} onBlur={blurFn}/>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex gap-4">
                <button
                  className="bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-400 hover:to-cyan-400 text-white font-black shadow-[0_4px_20px_rgba(139,92,246,0.3)] px-8 py-3.5 rounded-xl transition-transform hover:-translate-y-1 flex-[2] disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0"
                  onClick={handleCheckout}
                  disabled={paying}
                >
                  {paying ? 'Processing...' : `Authorize $${total} USD`}
                </button>
                <button className="flex-1 bg-white/5 hover:bg-white/10 text-white font-bold border border-white/10 px-6 py-3.5 rounded-xl transition-colors" onClick={() => setStep(0)}>
                  Go Back
                </button>
              </div>
            </div>

            {/* Mini summary */}
            <div className="rounded-3xl p-6 border sticky top-[100px]" style={{ background:'var(--bg3)', borderColor:'var(--border)' }}>
              <h3 className="text-[16px] font-black mb-4 tracking-tight" style={{ fontFamily:'Syne,sans-serif' }}>Architecture Cart Summary</h3>
              {items.map(item => (
                <div key={item.id} className="flex justify-between text-[13px] py-2 border-b border-dashed" style={{ borderColor:'var(--border2)' }}>
                  <span className="truncate mr-2 max-w-[140px] font-semibold" style={{ color:'var(--text2)' }}>{item.title}</span>
                  <span className="font-bold flex-shrink-0">${item.price}</span>
                </div>
              ))}
              <div className="flex justify-between items-center pt-4 mt-2">
                <span className="text-[12px] font-bold uppercase tracking-wider" style={{ color:'var(--text2)' }}>Total</span>
                <span className="text-[22px] font-black" style={{ fontFamily:'Syne,sans-serif', color:'#8b5cf6' }}>${total}</span>
              </div>
            </div>
          </div>
        )}

        {/* ── Step 2: Confirmation ── */}
        {step === 2 && (
          <div className="flex flex-col items-center text-center py-16 animate-fade-in-up">
            {/* Animated checkmark */}
            <div className="w-28 h-28 rounded-3xl flex items-center justify-center text-5xl mb-8 border-2 shadow-[0_10px_40px_rgba(16,185,129,0.2)]"
              style={{ background:'rgba(16,185,129,0.1)', borderColor:'rgba(16,185,129,0.3)' }}>
              <CheckCircle2 size={48} className="text-emerald-400" />
            </div>
            <h2 className="text-4xl font-black mb-4 tracking-tight" style={{ fontFamily:'Syne,sans-serif' }}>
              Execution Complete!
            </h2>
            <p className="text-[15px] mb-2 font-medium" style={{ color:'var(--text2)', maxWidth:480 }}>
              Transaction successfully validated, <strong className="text-purple-400">{form.name || user?.name || 'framework client'}</strong>. Your logic blocks have been deployed to your dashboard library.
            </p>
            <p className="text-[12px] font-bold uppercase tracking-widest mb-10 text-gray-500">
              Receipt broadcasted to {form.email || user?.email}
            </p>

            {/* What's next */}
            <div className="w-full max-w-[500px] rounded-3xl p-8 border mb-10 text-left" style={{ background:'var(--bg2)', borderColor:'var(--border)' }}>
              <h3 className="text-lg font-black mb-6 tracking-tight uppercase" style={{ fontFamily:'Syne,sans-serif' }}>Integration Protocol</h3>
              {[
                { icon: Package,   title: 'Assets mounted to Node Library', desc: 'Securely extract them anytime dynamically from your dash.' },
                { icon: Zap,       title: 'Instant Extraction enabled',     desc: 'Execute direct download injections over secure channels.' },
                { icon: RefreshCw, title: 'Lifetime Framework Syncs',       desc: 'Automated patch push notifications mapped strictly to you.' },
              ].map((b, i) => (
                <div key={i} className="flex gap-4 mb-4 last:mb-0 items-start">
                  <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-purple-400 flex-shrink-0">
                     <b.icon size={18} />
                  </div>
                  <div>
                    <p className="text-[14px] font-bold text-white mb-0.5">{b.title}</p>
                    <p className="text-[12px] font-medium text-gray-400">{b.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex gap-4 w-full max-w-[500px]">
              <Link to="/dashboard" className="bg-emerald-500 hover:bg-emerald-400 text-black shadow-[0_4px_20px_rgba(16,185,129,0.3)] flex-1 text-center font-black text-[14px] py-4 rounded-xl transition-transform hover:-translate-y-1">
                Access Library Matrix
              </Link>
              <Link to="/browse" className="bg-white/5 border border-white/10 hover:bg-white/10 text-white flex-1 text-center font-bold text-[14px] py-4 rounded-xl transition-colors">
                Return to Marketplace
              </Link>
            </div>
          </div>
        )}
      </div>

      <Footer />
    </div>
  )
}
