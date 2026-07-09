import { useState } from 'react'
import { Link } from 'react-router-dom'
import Footer from '../components/Footer'

/* ─── FAQ data ──────────────────────────────────────────── */
const FAQS = [
  {
    q: 'What file formats are included with each asset?',
    a: 'It depends on the asset. UI kits typically include .fig (Figma), .sketch, and sometimes React components. Icon sets come as SVG, PNG, and icon font. 3D assets include .blend, .glb, and PNG renders. Every product page lists exactly what\'s included in the "Files included" section.',
  },
  {
    q: 'Can I use PixelMart assets in commercial projects?',
    a: 'Yes — every asset on PixelMart comes with a commercial licence by default. You can use it in client work, apps, marketing materials, and SaaS products. Reselling or redistributing the files themselves requires an Extended Licence.',
  },
  {
    q: 'How do I download an asset after purchasing?',
    a: 'Go to your Dashboard → Purchases and click the "Download" button next to the asset. Download links are available forever — you can re-download any time from your purchase history.',
  },
  {
    q: 'How do I become a creator and sell my assets?',
    a: 'Sign up or log in, then select "Sell Assets" as your account type. You\'ll have access to the Seller Dashboard where you can upload assets, set prices, and track your earnings. Assets go live after a short review (usually within 24 hours).',
  },
  {
    q: 'What is the revenue share for creators?',
    a: 'Creators keep 80% of every sale. PixelMart takes a 20% platform fee to cover hosting, payment processing, fraud protection, and discovery. Payouts are processed weekly.',
  },
  {
    q: 'I found a bug or have a feature request. Where do I report it?',
    a: 'Use the contact form on this page or email support@pixelmart.io. For bug reports, include your browser, OS, and a description of the issue. We aim to respond within 24 hours.',
  },
]

/* ─── Support channels ──────────────────────────────────── */
const CHANNELS = [
  { icon:'📧', title:'Email Support',   desc:'support@pixelmart.io',    action:'Send email',   color:'#8b5cf6', link:'mailto:support@pixelmart.io' },
  { icon:'💬', title:'Live Chat',       desc:'Mon–Fri, 9am–6pm UTC',    action:'Open chat',    color:'#06b6d4', link:'#' },
  { icon:'📖', title:'Documentation',   desc:'Guides and API reference', action:'Read docs',    color:'#10b981', link:'#' },
  { icon:'🐛', title:'Bug Reports',     desc:'GitHub Issues tracker',    action:'File a bug',   color:'#f59e0b', link:'#' },
]

/* ─── FAQ accordion item ────────────────────────────────── */
function FaqItem({ faq, isOpen, onToggle }) {
  return (
    <div
      className="border rounded-2xl overflow-hidden transition-all duration-200"
      style={{ borderColor: isOpen ? 'rgba(139,92,246,0.4)' : 'var(--border)', background:'var(--bg3)' }}
    >
      <button
        className="w-full flex items-center justify-between px-6 py-5 text-left transition-colors"
        onClick={onToggle}
      >
        <span className="text-[15px] font-semibold pr-4">{faq.q}</span>
        <span
          className="text-lg flex-shrink-0 transition-transform duration-200"
          style={{ transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)', color: isOpen ? '#a78bfa' : 'var(--text3)' }}
        >
          +
        </span>
      </button>
      {isOpen && (
        <div className="px-6 pb-5 border-t" style={{ borderColor:'var(--border)' }}>
          <p className="text-[14px] leading-relaxed pt-4" style={{ color:'var(--text2)' }}>
            {faq.a}
          </p>
        </div>
      )}
    </div>
  )
}

/* ─── Main ──────────────────────────────────────────────── */
export default function Contact() {
  const [openFaq, setOpenFaq] = useState(0)
  const [form, setForm]       = useState({ name:'', email:'', subject:'general', message:'' })
  const [sent, setSent]       = useState(false)

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const handleSend = () => {
    if (form.name && form.email && form.message) setSent(true)
  }

  const inputStyle = {
    background:  'rgba(255,255,255,0.04)',
    borderColor: 'var(--border2)',
    color:       'var(--text)',
  }
  const focusFn = e => { e.target.style.borderColor='var(--p1)'; e.target.style.boxShadow='0 0 0 3px rgba(139,92,246,0.15)' }
  const blurFn  = e => { e.target.style.borderColor='var(--border2)'; e.target.style.boxShadow='none' }

  return (
    <div className="page-enter">

      {/* ── Header ── */}
      <div className="relative border-b py-16 overflow-hidden"
        style={{ background:'var(--bg2)', borderColor:'var(--border)' }}>
        <div className="absolute -top-20 right-1/4 w-[500px] h-[320px] rounded-full blur-[90px] pointer-events-none"
          style={{ background:'rgba(6,182,212,0.09)' }}/>
        <div className="max-w-[1180px] mx-auto px-6 relative z-10">
          <div className="flex items-center gap-2 text-sm mb-5" style={{ color:'var(--text3)' }}>
            <Link to="/" className="hover:text-slate-400 transition-colors">Home</Link>
            <span>/</span>
            <span style={{ color:'var(--text2)' }}>Help &amp; Contact</span>
          </div>
          <div className="max-w-[640px]">
            <p className="text-[12px] font-bold uppercase tracking-widest mb-4" style={{ color:'var(--a1)' }}>
              Support
            </p>
            <h1 className="text-[clamp(32px,5vw,58px)] font-black tracking-tight mb-5"
              style={{ fontFamily:'Syne,sans-serif' }}>
              How can we <span className="grad-text">help you?</span>
            </h1>
            <p className="text-lg leading-relaxed" style={{ color:'var(--text2)' }}>
              Find answers in our FAQ, or reach out through any of the support channels below.
              We typically respond within one business day.
            </p>
          </div>
        </div>
      </div>

      {/* ── Support channels ── */}
      <section className="py-16">
        <div className="max-w-[1180px] mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {CHANNELS.map(c => (
              <a
                key={c.title}
                href={c.link}
                className="flex flex-col p-6 rounded-2xl border transition-all duration-200 hover:-translate-y-1 cursor-pointer no-underline"
                style={{ background:'var(--bg3)', borderColor:'var(--border)' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = c.color+'66' }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)' }}
              >
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl mb-4 border"
                  style={{ background: c.color+'20', borderColor: c.color+'40' }}>{c.icon}</div>
                <h3 className="text-[15px] font-bold mb-1" style={{ fontFamily:'Syne,sans-serif' }}>{c.title}</h3>
                <p className="text-[13px] mb-3 flex-1" style={{ color:'var(--text2)' }}>{c.desc}</p>
                <span className="text-[13px] font-semibold transition-colors" style={{ color: c.color }}>
                  {c.action} →
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ + Contact form ── */}
      <section className="pb-20">
        <div className="max-w-[1180px] mx-auto px-6">
          <div className="grid gap-12 md:grid-cols-[1fr_440px] items-start">

            {/* FAQ */}
            <div>
              <p className="text-[12px] font-bold uppercase tracking-widest mb-3" style={{ color:'var(--p1)' }}>
                FAQ
              </p>
              <h2 className="text-[clamp(24px,3.5vw,36px)] font-black tracking-tight mb-8"
                style={{ fontFamily:'Syne,sans-serif' }}>
                Frequently asked questions
              </h2>
              <div className="flex flex-col gap-3">
                {FAQS.map((faq, i) => (
                  <FaqItem
                    key={i}
                    faq={faq}
                    isOpen={openFaq === i}
                    onToggle={() => setOpenFaq(openFaq === i ? -1 : i)}
                  />
                ))}
              </div>
            </div>

            {/* Contact form */}
            <div className="sticky top-24">
              <p className="text-[12px] font-bold uppercase tracking-widest mb-3" style={{ color:'var(--a1)' }}>
                Contact Us
              </p>
              <h2 className="text-[clamp(22px,3vw,30px)] font-black tracking-tight mb-6"
                style={{ fontFamily:'Syne,sans-serif' }}>
                Send a message
              </h2>

              {sent ? (
                <div className="rounded-2xl p-8 border flex flex-col items-center text-center"
                  style={{ background:'var(--bg3)', borderColor:'rgba(16,185,129,0.3)' }}>
                  <div className="text-4xl mb-3">✅</div>
                  <h3 className="text-[17px] font-bold mb-2" style={{ fontFamily:'Syne,sans-serif' }}>Message sent!</h3>
                  <p className="text-sm" style={{ color:'var(--text2)' }}>
                    We'll get back to you at {form.email} within 24 hours.
                  </p>
                  <button className="btn-outline mt-5 text-[13px] px-5 py-2.5" onClick={() => { setSent(false); setForm({ name:'', email:'', subject:'general', message:'' }) }}>
                    Send another
                  </button>
                </div>
              ) : (
                <div className="rounded-2xl p-7 border" style={{ background:'var(--bg3)', borderColor:'var(--border2)' }}>
                  {/* Name */}
                  <div className="mb-4">
                    <label className="block text-xs font-semibold mb-1.5" style={{ color:'var(--text2)' }}>Your name</label>
                    <input type="text" placeholder="Jane Smith" value={form.name}
                      onChange={e => set('name', e.target.value)}
                      className="w-full px-4 py-3 rounded-xl text-sm border transition-all"
                      style={inputStyle} onFocus={focusFn} onBlur={blurFn}/>
                  </div>

                  {/* Email */}
                  <div className="mb-4">
                    <label className="block text-xs font-semibold mb-1.5" style={{ color:'var(--text2)' }}>Email address</label>
                    <input type="email" placeholder="jane@example.com" value={form.email}
                      onChange={e => set('email', e.target.value)}
                      className="w-full px-4 py-3 rounded-xl text-sm border transition-all"
                      style={inputStyle} onFocus={focusFn} onBlur={blurFn}/>
                  </div>

                  {/* Subject */}
                  <div className="mb-4">
                    <label className="block text-xs font-semibold mb-1.5" style={{ color:'var(--text2)' }}>Subject</label>
                    <select value={form.subject} onChange={e => set('subject', e.target.value)}
                      className="w-full px-4 py-3 rounded-xl text-sm border"
                      style={inputStyle}>
                      <option value="general">General inquiry</option>
                      <option value="billing">Billing &amp; payments</option>
                      <option value="technical">Technical issue</option>
                      <option value="creator">Creator account</option>
                      <option value="dmca">DMCA / Copyright</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  {/* Message */}
                  <div className="mb-5">
                    <label className="block text-xs font-semibold mb-1.5" style={{ color:'var(--text2)' }}>Message</label>
                    <textarea
                      placeholder="Describe your issue or question in detail…"
                      rows={5}
                      value={form.message}
                      onChange={e => set('message', e.target.value)}
                      className="w-full px-4 py-3 rounded-xl text-sm border resize-none transition-all"
                      style={inputStyle} onFocus={focusFn} onBlur={blurFn}
                    />
                  </div>

                  <button className="btn-primary w-full justify-center text-[14px] py-3.5" onClick={handleSend}>
                    Send Message →
                  </button>

                  <p className="text-center text-[12px] mt-4" style={{ color:'var(--text3)' }}>
                    We'll respond within 24 business hours.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
