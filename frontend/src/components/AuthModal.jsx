import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

/**
 * AuthModal
 * ──────────
 * 3-step flow for both Login and Register:
 *
 *   REGISTER:  Step 1 (role cards) → Step 2 (name/email/password) → done
 *   LOGIN:     Step 1 (role cards) → Step 2 (email/password)      → done
 *
 * Roles:
 *   buyer   — Browse, Cart, User Dashboard
 *   creator — Seller Dashboard, Upload Asset
 *   both    — everything above
 *
 * On success: redirected to the correct dashboard for the role.
 * Session is persisted in localStorage by AuthContext.
 */

/* ─── Role option cards data ──────────────────────────── */
const ROLE_OPTIONS = [
  {
    value: 'buyer',
    icon:  '🛍️',
    title: 'Buyer',
    desc:  'Browse & buy premium digital assets',
    color: '#8b5cf6',
    glow:  'rgba(139,92,246,0.2)',
  },
  {
    value: 'creator',
    icon:  '🎨',
    title: 'Creator',
    desc:  'Upload & sell your digital products',
    color: '#06b6d4',
    glow:  'rgba(6,182,212,0.2)',
  },
  {
    value: 'both',
    icon:  '⚡',
    title: 'Both',
    desc:  'Buy assets AND sell your own work',
    color: '#10b981',
    glow:  'rgba(16,185,129,0.2)',
  },
]

/* ─── Shared input style helper ──────────────────────── */
const inputBase = {
  background:  'rgba(255,255,255,0.04)',
  borderColor: 'var(--border2)',
  color:       'var(--text)',
}

export default function AuthModal({ mode, onClose }) {
  const { login }  = useAuth()
  const navigate   = useNavigate()

  const [panel, setPanel] = useState(mode)   // 'login' | 'register'
  const [step,  setStep]  = useState(1)       // 1 = role select, 2 = form
  const [error, setError] = useState('')

  const [form, setForm] = useState({
    name:     '',
    email:    '',
    password: '',
    role:     '',           // must be chosen before Step 2
  })

  const set = (key, val) => setForm(f => ({ ...f, [key]: val }))

  // ── Step 1 → Step 2 ──────────────────────────────────────
  const handleRoleNext = () => {
    if (!form.role) { setError('Please choose a role to continue.'); return }
    setError('')
    setStep(2)
  }

  // ── Final submit ─────────────────────────────────────────
  const handleSubmit = () => {
    if (!form.email.trim())    { setError('Email is required.');    return }
    if (!form.password.trim()) { setError('Password is required.'); return }
    if (panel === 'register' && !form.name.trim()) {
      setError('Name is required.')
      return
    }

    const name = form.name.trim() || form.email.split('@')[0] || 'User'
    login({ name, email: form.email.trim(), password: form.password, role: form.role })
    onClose()

    // Redirect based on role
    if (form.role === 'creator') navigate('/seller')
    else if (form.role === 'buyer') navigate('/dashboard')
    else navigate('/dashboard')   // 'both' → buyer dashboard first
  }

  // ── Switch panel → reset to step 1 ───────────────────────
  const switchPanel = (to) => {
    setPanel(to)
    setStep(1)
    setError('')
    setForm({ name:'', email:'', password:'', role:'' })
  }

  // ── Shared focus/blur ring ────────────────────────────────
  const focusRing  = e => { e.target.style.borderColor = 'var(--p1)'; e.target.style.boxShadow = '0 0 0 3px rgba(139,92,246,0.15)' }
  const blurRing   = e => { e.target.style.borderColor = 'var(--border2)'; e.target.style.boxShadow = 'none' }

  return (
    <div
      className="fixed inset-0 z-[2000] flex items-center justify-center"
      style={{ background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(8px)' }}
      onClick={onClose}
    >
      <div
        className="relative w-[480px] max-w-[94vw] rounded-[24px] border"
        style={{
          background:    'var(--bg2)',
          borderColor:   'var(--border2)',
          animation:     'fadeUp 0.22s ease forwards',
          boxShadow:     '0 32px 80px rgba(0,0,0,0.6)',
        }}
        onClick={e => e.stopPropagation()}
      >
        {/* ── Close button ── */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-lg flex items-center justify-center
                     text-slate-400 border transition-all duration-200 hover:text-white z-10"
          style={{ background:'rgba(255,255,255,0.04)', borderColor:'var(--border)' }}
        >
          ✕
        </button>

        {/* ── Step indicator pills ── */}
        <div className="flex items-center justify-center gap-2 pt-7 pb-0 px-8">
          {[1, 2].map(n => (
            <div
              key={n}
              className="transition-all duration-300 rounded-full"
              style={{
                width:      step === n ? 24 : 8,
                height:     8,
                background: step === n
                  ? 'linear-gradient(135deg,#8b5cf6,#06b6d4)'
                  : 'rgba(255,255,255,0.12)',
              }}
            />
          ))}
        </div>

        <div className="p-8 pt-5">

          {/* ════════ STEP 1 — role selection ════════ */}
          {step === 1 && (
            <>
              {/* Heading */}
              <div className="text-center mb-6">
                <h2 className="text-[22px] font-black mb-1.5" style={{ fontFamily:'Syne,sans-serif' }}>
                  {panel === 'login' ? 'Welcome back 👋' : 'Join PixelMart ✨'}
                </h2>
                <p className="text-sm" style={{ color:'var(--text2)' }}>
                  {panel === 'login'
                    ? 'Sign in as — who are you today?'
                    : "First, tell us how you'll use PixelMart"}
                </p>
              </div>

              {/* Error */}
              {error && (
                <div
                  className="mb-4 px-4 py-2.5 rounded-xl text-sm font-medium border"
                  style={{ background:'rgba(239,68,68,0.1)', borderColor:'rgba(239,68,68,0.3)', color:'#f87171' }}
                >
                  {error}
                </div>
              )}

              {/* Role cards */}
              <div className="flex flex-col gap-3 mb-6">
                {ROLE_OPTIONS.map(opt => {
                  const chosen = form.role === opt.value
                  return (
                    <button
                      key={opt.value}
                      onClick={() => { set('role', opt.value); setError('') }}
                      className="flex items-center gap-4 px-5 py-4 rounded-2xl border text-left
                                 transition-all duration-200 w-full"
                      style={{
                        background:  chosen ? `${opt.glow}` : 'rgba(255,255,255,0.02)',
                        borderColor: chosen ? opt.color : 'var(--border)',
                        boxShadow:   chosen ? `0 0 0 1px ${opt.color}` : 'none',
                        transform:   chosen ? 'scale(1.01)' : 'scale(1)',
                      }}
                    >
                      {/* Icon circle */}
                      <div
                        className="w-11 h-11 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                        style={{ background: chosen ? `${opt.color}25` : 'rgba(255,255,255,0.05)', border: `1px solid ${opt.color}40` }}
                      >
                        {opt.icon}
                      </div>

                      {/* Text */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span
                            className="text-[15px] font-bold"
                            style={{ color: chosen ? opt.color : 'var(--text)' }}
                          >
                            {opt.title}
                          </span>
                          {opt.value === 'both' && (
                            <span
                              className="text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider"
                              style={{ background:'rgba(16,185,129,0.15)', color:'#34d399' }}
                            >
                              Popular
                            </span>
                          )}
                        </div>
                        <p className="text-[12px] mt-0.5" style={{ color:'var(--text3)' }}>{opt.desc}</p>
                      </div>

                      {/* Check circle */}
                      <div
                        className="w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all duration-200"
                        style={{
                          borderColor: chosen ? opt.color : 'var(--border2)',
                          background:  chosen ? opt.color : 'transparent',
                        }}
                      >
                        {chosen && <span className="text-white text-[10px] font-bold">✓</span>}
                      </div>
                    </button>
                  )
                })}
              </div>

              {/* Next button */}
              <button
                className="btn-primary w-full justify-center text-[15px] py-3.5"
                onClick={handleRoleNext}
              >
                Continue →
              </button>

              {/* Switch panel */}
              <p className="text-center mt-4 text-sm" style={{ color:'var(--text2)' }}>
                {panel === 'login' ? (
                  <>No account?{' '}
                    <span className="text-purple-400 font-semibold cursor-pointer hover:underline"
                          onClick={() => switchPanel('register')}>
                      Create one free
                    </span>
                  </>
                ) : (
                  <>Already have an account?{' '}
                    <span className="text-purple-400 font-semibold cursor-pointer hover:underline"
                          onClick={() => switchPanel('login')}>
                      Sign in
                    </span>
                  </>
                )}
              </p>
            </>
          )}

          {/* ════════ STEP 2 — form fields ════════ */}
          {step === 2 && (
            <>
              {/* Header with back button */}
              <div className="flex items-center gap-3 mb-6">
                <button
                  onClick={() => { setStep(1); setError('') }}
                  className="w-8 h-8 rounded-lg flex items-center justify-center border transition-all duration-200
                             text-slate-400 hover:text-white flex-shrink-0"
                  style={{ background:'rgba(255,255,255,0.04)', borderColor:'var(--border)' }}
                >
                  ←
                </button>
                <div>
                  <h2 className="text-[20px] font-black leading-tight" style={{ fontFamily:'Syne,sans-serif' }}>
                    {panel === 'login' ? 'Sign in' : 'Create account'}
                  </h2>
                  {/* Show chosen role as a badge */}
                  {form.role && (() => {
                    const opt = ROLE_OPTIONS.find(o => o.value === form.role)
                    return (
                      <div className="flex items-center gap-1.5 mt-1">
                        <span className="text-[11px]">{opt.icon}</span>
                        <span className="text-[12px] font-semibold" style={{ color: opt.color }}>
                          {opt.title}
                        </span>
                        <span className="text-[11px]" style={{ color:'var(--text3)' }}>account</span>
                      </div>
                    )
                  })()}
                </div>
              </div>

              {/* Error */}
              {error && (
                <div
                  className="mb-4 px-4 py-2.5 rounded-xl text-sm font-medium border"
                  style={{ background:'rgba(239,68,68,0.1)', borderColor:'rgba(239,68,68,0.3)', color:'#f87171' }}
                >
                  {error}
                </div>
              )}

              {/* Name — register only */}
              {panel === 'register' && (
                <div className="mb-4">
                  <label className="block text-xs font-semibold mb-1.5" style={{ color:'var(--text2)' }}>
                    Full Name
                  </label>
                  <input
                    type="text"
                    placeholder="Your name"
                    value={form.name}
                    onChange={e => set('name', e.target.value)}
                    className="w-full px-4 py-3 rounded-xl text-sm border transition-all duration-200"
                    style={inputBase}
                    onFocus={focusRing} onBlur={blurRing}
                  />
                </div>
              )}

              {/* Email */}
              <div className="mb-4">
                <label className="block text-xs font-semibold mb-1.5" style={{ color:'var(--text2)' }}>
                  Email address
                </label>
                <input
                  type="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={e => set('email', e.target.value)}
                  className="w-full px-4 py-3 rounded-xl text-sm border transition-all duration-200"
                  style={inputBase}
                  onFocus={focusRing} onBlur={blurRing}
                />
              </div>

              {/* Password */}
              <div className="mb-6">
                <label className="block text-xs font-semibold mb-1.5" style={{ color:'var(--text2)' }}>
                  Password
                </label>
                <input
                  type="password"
                  placeholder="••••••••"
                  value={form.password}
                  onChange={e => set('password', e.target.value)}
                  className="w-full px-4 py-3 rounded-xl text-sm border transition-all duration-200"
                  style={inputBase}
                  onFocus={focusRing} onBlur={blurRing}
                />
              </div>

              {/* Submit */}
              <button
                className="btn-primary w-full justify-center text-[15px] py-3.5"
                onClick={handleSubmit}
              >
                {panel === 'login' ? 'Sign In →' : 'Create Account →'}
              </button>

              {/* Switch panel */}
              <p className="text-center mt-4 text-sm" style={{ color:'var(--text2)' }}>
                {panel === 'login' ? (
                  <>No account?{' '}
                    <span className="text-purple-400 font-semibold cursor-pointer hover:underline"
                          onClick={() => switchPanel('register')}>
                      Create one free
                    </span>
                  </>
                ) : (
                  <>Already have an account?{' '}
                    <span className="text-purple-400 font-semibold cursor-pointer hover:underline"
                          onClick={() => switchPanel('login')}>
                      Sign in
                    </span>
                  </>
                )}
              </p>
            </>
          )}

        </div>
      </div>
    </div>
  )
}
