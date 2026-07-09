import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import toast from 'react-hot-toast'
import { Hand, Sparkles, ShoppingBag, Paintbrush, Eye, EyeOff } from 'lucide-react'

export default function Auth() {
  const { login, user } = useAuth()
  const navigate        = useNavigate()
  const [tab,  setTab]  = useState('login')
  const [form, setForm] = useState({ name:'', email:'', password:'', role:'buyer' })
  const [showPassword, setShowPassword] = useState(false)
  const [submitting,   setSubmitting]   = useState(false)

  if (user) {
    const dest = user.role === 'admin' ? '/admin' : user.role === 'creator' ? '/seller' : '/dashboard'
    navigate(dest, { replace: true })
    return null
  }

  const set = (key, val) => setForm(f => ({ ...f, [key]: val }))

  const toastStyle = { style: { background: '#0a0a14', color: 'white', border: '1px solid var(--border)' } }

  const handleSubmit = async () => {
    // Client-side validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!form.email || !emailRegex.test(form.email))
      return toast.error('Please enter a valid email address.', toastStyle)
    if (!form.password || form.password.length < 6)
      return toast.error('Password must be at least 6 characters.', toastStyle)
    if (tab === 'register' && !form.name.trim())
      return toast.error('Full Name is required to register.', toastStyle)

    setSubmitting(true)
    try {
      const isRegister = tab === 'register'
      const credentials = isRegister
        ? { name: form.name.trim(), email: form.email, password: form.password, role: form.role }
        : { email: form.email, password: form.password }

      const loggedInUser = await login(credentials, isRegister)

      toast.success(
        isRegister ? `Welcome to PixelMart, ${loggedInUser.name}! 🎉` : `Welcome back, ${loggedInUser.name}!`,
        toastStyle
      )

      // Navigate based on role returned from the server
      const dest = loggedInUser.role === 'admin' ? '/admin'
                 : loggedInUser.role === 'creator' ? '/seller'
                 : '/dashboard'
      navigate(dest)
    } catch (err) {
      // Server error message (e.g. "An account with this email already exists")
      toast.error(err.message || 'Authentication failed. Please try again.', toastStyle)
    } finally {
      setSubmitting(false)
    }
  }

  const inputStyle = {
    background:  'rgba(255,255,255,0.04)',
    borderColor: 'var(--border2)',
    color:       'var(--text)',
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-16" style={{ background: 'var(--bg)' }}>
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] rounded-full blur-[120px] pointer-events-none opacity-20"
           style={{ background: 'linear-gradient(135deg,#8b5cf6,#06b6d4)' }} />

      <div className="w-full max-w-[460px] relative z-10 animate-fade-in-up">
        {/* Logo */}
        <div className="flex items-center justify-center gap-2.5 mb-8">
          <Link to="/" className="flex items-center gap-2.5 no-underline transition-transform hover:scale-105">
            <div className="w-[34px] h-[34px] rounded-[9px] flex items-center justify-center font-black shadow-[0_4px_15px_rgba(139,92,246,0.3)] text-white"
                 style={{ background: 'linear-gradient(135deg,#8b5cf6,#06b6d4)' }}>⬡</div>
            <span className="text-[22px] font-black grad-text tracking-tight" style={{ fontFamily:'Syne,sans-serif' }}>PixelMart</span>
          </Link>
        </div>

        {/* Card */}
        <div className="rounded-[24px] p-8 border shadow-[0_20px_60px_rgba(0,0,0,0.5)]" style={{ background: 'var(--bg2)', borderColor: 'var(--border2)' }}>
          {/* Tab switcher */}
          <div className="flex rounded-xl p-1 mb-8 border" style={{ background: 'rgba(255,255,255,0.03)', borderColor: 'var(--border)' }}>
            {[['login','Sign In'],['register','Create Account']].map(([t, label]) => (
              <button key={t} onClick={() => { setTab(t) }}
                className="flex-1 py-2.5 rounded-lg text-sm font-semibold transition-all duration-300"
                style={{
                  background:  tab === t ? 'var(--bg3)' : 'transparent',
                  color:       tab === t ? 'white' : 'var(--text3)',
                  border:      tab === t ? '1px solid var(--border2)' : '1px solid transparent',
                  boxShadow:   tab === t ? '0 4px 10px rgba(0,0,0,0.2)' : 'none'
                }}>
                {label}
              </button>
            ))}
          </div>

          <h1 className="text-[24px] font-black mb-1 flex items-center gap-2 tracking-tight text-white" style={{ fontFamily:'Syne,sans-serif' }}>
            {tab === 'login' ? <>Welcome back <Hand size={24} className="text-yellow-400"/></> : <>Join PixelMart <Sparkles size={24} className="text-purple-400"/></>}
          </h1>
          <p className="text-sm mb-7 font-medium" style={{ color:'var(--text2)' }}>
            {tab === 'login' ? 'Securely access your digital ecosystem.' : 'Deploy your creative storefront in seconds.'}
          </p>

          {tab === 'register' && (
            <div className="mb-4">
              <label className="block text-xs font-bold uppercase tracking-wider mb-2 text-gray-400">Full Name</label>
              <input type="text" placeholder="Your name" value={form.name} onChange={e => set('name', e.target.value)}
                className="w-full px-5 py-3.5 rounded-[12px] text-sm border focus:outline-none transition-all" style={inputStyle}
                onFocus={e => { e.target.style.borderColor='var(--p1)'; e.target.style.boxShadow='0 0 0 3px rgba(139,92,246,0.15)' }}
                onBlur={e => { e.target.style.borderColor='var(--border2)'; e.target.style.boxShadow='none' }} />
            </div>
          )}

          <div className="mb-4">
            <label className="block text-xs font-bold uppercase tracking-wider mb-2 text-gray-400">Email Address</label>
            <input type="email" placeholder="you@example.com" value={form.email} onChange={e => set('email', e.target.value)}
              className="w-full px-5 py-3.5 rounded-[12px] text-sm border focus:outline-none transition-all" style={inputStyle}
              onFocus={e => { e.target.style.borderColor='var(--p1)'; e.target.style.boxShadow='0 0 0 3px rgba(139,92,246,0.15)' }}
              onBlur={e => { e.target.style.borderColor='var(--border2)'; e.target.style.boxShadow='none' }} />
          </div>

          <div className="mb-6 relative">
            <label className="block text-xs font-bold uppercase tracking-wider mb-2 text-gray-400">Password</label>
            <input type={showPassword ? 'text' : 'password'} placeholder="••••••••" value={form.password} onChange={e => set('password', e.target.value)}
              className="w-full px-5 py-3.5 pr-12 rounded-[12px] text-sm border focus:outline-none transition-all" style={inputStyle}
              onFocus={e => { e.target.style.borderColor='var(--p1)'; e.target.style.boxShadow='0 0 0 3px rgba(139,92,246,0.15)' }}
              onBlur={e => { e.target.style.borderColor='var(--border2)'; e.target.style.boxShadow='none' }} />
            <button onClick={() => setShowPassword(!showPassword)} type="button" className="absolute right-4 top-[42px] text-gray-400 hover:text-white transition-colors cursor-pointer">
              {showPassword ? <EyeOff size={18}/> : <Eye size={18}/>}
            </button>
          </div>

          {tab === 'register' && (
            <div className="mb-8">
              <label className="block text-xs font-bold uppercase tracking-wider mb-3 text-gray-400">Account Type</label>
              <div className="grid grid-cols-3 gap-3">
                {[['buyer', ShoppingBag, 'Buy Assets'], ['creator', Paintbrush, 'Sell Assets'], ['both', Sparkles, 'Buy & Sell']].map(([r, Icon, label]) => (
                  <button key={r} onClick={() => set('role', r)}
                    className="py-4 rounded-xl text-[11px] uppercase tracking-wider font-bold border transition-all duration-300 flex flex-col items-center gap-2"
                    style={{ background: form.role === r ? 'rgba(139,92,246,0.15)' : 'white/5', borderColor: form.role === r ? 'var(--p1)' : 'var(--border2)', color: form.role === r ? '#a78bfa' : 'var(--text2)' }}>
                    <Icon size={20} className={form.role === r ? 'text-purple-400' : 'text-gray-500'}/> {label}
                  </button>
                ))}
              </div>
            </div>
          )}


          <button
            className="bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-400 hover:to-cyan-400 text-white shadow-[0_4px_20px_rgba(139,92,246,0.3)] w-full justify-center text-[15px] py-4 rounded-xl font-black mt-1 transition-transform hover:-translate-y-1 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0"
            onClick={handleSubmit}
            disabled={submitting}
          >
            {submitting
              ? (tab === 'login' ? 'Authenticating...' : 'Creating account...')
              : (tab === 'login' ? 'Authenticate Access →' : 'Deploy Account →')}
          </button>

          <div className="flex items-center gap-4 my-6">
            <div className="flex-1 h-px bg-white/10" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-gray-500">OR CONTINUE VIA</span>
            <div className="flex-1 h-px bg-white/10" />
          </div>

          {/* Social buttons (UI only) */}
          <div className="flex gap-3">
            {[['G','Google','#ea580c'],['𝕏','Twitter','#475569'],['in','LinkedIn','#0891b2']].map(([icon,name,color]) => (
              <button key={name} className="flex-1 py-3 rounded-xl text-sm font-bold border transition-all duration-300 flex items-center justify-center gap-2"
                style={{ background:'rgba(255,255,255,0.03)', borderColor:'var(--border2)', color:'var(--text2)' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = color + '88'; e.currentTarget.style.color = 'white' }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border2)'; e.currentTarget.style.color = 'var(--text2)' }}>
                <span className="font-black text-lg">{icon}</span> {name}
              </button>
            ))}
          </div>
        </div>

        <p className="text-center mt-6 text-[13px] font-semibold text-gray-400">
          {tab === 'login' ? (
            <>Unregistered? <span className="cursor-pointer text-purple-400 hover:text-purple-300 transition-colors" onClick={() => setTab('register')}>Deploy your framework instantly.</span></>
          ) : (
             <>Active Node? <span className="cursor-pointer text-purple-400 hover:text-purple-300 transition-colors" onClick={() => setTab('login')}>Authenticate bounds here.</span></>
          )}
        </p>
      </div>
    </div>
  )
}
