import { useState } from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import Footer from '../components/Footer'
import toast from 'react-hot-toast'

export default function Settings() {
  const { user } = useAuth()
  const [settings, setSettings] = useState({ name: user?.name || '', email: user?.email || '', bio: 'Digital architect mapping UI frameworks.', newsletter: true })

  if (!user) return <Navigate to="/auth" replace />

  const handleSave = () => {
    toast.success("Account profile successfully synchronized.", { style:{ background:'#0a0a14', color:'white', border:'1px solid var(--border)' }})
  }

  const handlePayoutSave = () => {
    toast.success("Encrypted Payout routes signed directly to ledger.", { style:{ background:'#0a0a14', color:'white', border:'1px solid var(--border)' }})
  }

  return (
    <div className="page-enter min-h-screen" style={{ background:'var(--bg)' }}>
      {/* ── Scroll-Aware Page Header ── */}
      <div className="border-b relative overflow-hidden py-12" style={{ background:'var(--bg2)', borderColor:'var(--border)' }}>
        <div className="absolute -top-16 right-1/4 w-[400px] h-[300px] rounded-full blur-[90px] pointer-events-none" style={{ background:'rgba(16,185,129,0.1)' }} />
        <div className="max-w-[800px] mx-auto px-8 relative z-10">
          <h1 className="text-4xl font-black tracking-tight drop-shadow-lg mb-2" style={{ fontFamily:'Syne,sans-serif', color:'white' }}>
            Account Settings
          </h1>
          <p className="text-[13px] font-bold tracking-widest text-gray-500 uppercase">Manage your unified PixelMart identity.</p>
        </div>
      </div>

      <div className="max-w-[800px] mx-auto px-8 py-10">
        
        {/* Core Settings Block */}
        <div className="rounded-3xl p-10 border shadow-2xl relative overflow-hidden mb-8" style={{ background:'var(--bg2)', borderColor:'var(--border)' }}>
           <h3 className="text-[14px] font-black tracking-widest text-white mb-6 border-b border-white/5 pb-4 uppercase">Profile Synchronization Target</h3>
           <div className="space-y-6 relative z-10">
              {[
                {lbl: 'Global Identifier', type: 'text', key: 'name', val: user.name},
                {lbl: 'Email Transport Array', type: 'email', key: 'email', val: user.email},
                {lbl: 'Metadata String', type: 'text', key: 'bio', val: 'Digital architect mapping UI frameworks.'}
              ].map(({lbl, type, key, val}) => (
                <div key={key}>
                  <label className="block text-[11px] font-bold uppercase tracking-widest mb-2.5 text-cyan-400">{lbl}</label>
                  <input type={type} placeholder={val} value={settings[key] || ''} onChange={e => setSettings(s => ({ ...s, [key]: e.target.value }))}
                    className="w-full px-5 py-4 rounded-xl text-[14px] font-semibold border transition-all duration-300 outline-none text-white focus:bg-white/5 shadow-inner"
                    style={{ background:'rgba(255,255,255,0.02)', borderColor:'var(--border2)' }}
                    onFocus={e => { e.target.style.borderColor='#06b6d4'; e.target.style.boxShadow='0 0 0 4px rgba(6,182,212,0.1)' }}
                    onBlur={e => { e.target.style.borderColor='var(--border2)'; e.target.style.boxShadow='none' }}
                  />
                </div>
              ))}
           </div>
           
           <div className="flex items-center gap-5 mt-10 pt-8 border-t border-white/10 relative z-10">
              <div className={`w-14 h-7 rounded-full transition-colors duration-300 cursor-pointer relative ${settings.newsletter ? 'bg-gradient-to-r from-purple-500 to-cyan-500 shadow-[0_0_15px_rgba(6,182,212,0.4)]' : 'bg-white/10 border border-white/20 shadow-inner'}`}
                   onClick={() => setSettings(s => ({ ...s, newsletter: !s.newsletter }))}>
                <div className="absolute top-1 w-5 h-5 rounded-full bg-white transition-all duration-300 shadow-sm"
                     style={{ left: settings.newsletter ? '30px' : '4px' }} />
              </div>
              <div>
                 <span className="text-[14px] font-black text-white tracking-wide block mb-0.5">Automated Broadcast Triggers</span>
                 <span className="text-[11px] font-bold tracking-wider uppercase text-gray-500">Inject logic patches directly to inbox nodes.</span>
              </div>
           </div>
           
           <button onClick={handleSave} className="mt-8 relative z-10 bg-white hover:bg-gray-200 text-black text-[14px] font-black px-10 py-4 rounded-2xl hover:-translate-y-1 transition-transform shadow-[0_4px_30px_rgba(255,255,255,0.2)]">Sign Profile Configuration Lock</button>
        </div>

        {/* Conditional Seller Block */}
        {(user.role === 'creator' || user.role === 'both') && (
           <div className="rounded-3xl p-10 border shadow-2xl relative overflow-hidden mb-8" style={{ background:'var(--bg2)', borderColor:'var(--border)' }}>
             <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-purple-500/5 rounded-full blur-[80px] pointer-events-none"></div>
             <h3 className="text-[14px] font-black mb-8 text-purple-400 uppercase tracking-widest border-b border-white/10 pb-4">Authorized Ledger Destinations</h3>
             {[['PayPal Access Key','email','architect@pixelmart.io'],['IBAN Routing String','text','GB29 NWBK 6016 1331 9268 19'],['Stripe Access Node','text','acct_1OuXXXX']].map(([lbl,type,ph]) => (
               <div key={lbl} className="mb-6 relative z-10">
                 <label className="block text-[11px] font-bold uppercase tracking-widest mb-2.5" style={{ color: 'var(--text3)' }}>{lbl}</label>
                 <input type={type} placeholder={ph}
                   className="w-full px-5 py-4 rounded-xl text-[14px] font-semibold border outline-none text-white focus:bg-white/5 transition-all"
                   style={{ background:'rgba(255,255,255,0.02)', borderColor:'var(--border2)' }}
                   onFocus={e => { e.target.style.borderColor='#8b5cf6'; e.target.style.boxShadow='0 0 0 4px rgba(139,92,246,0.1)' }}
                   onBlur={e => { e.target.style.borderColor='var(--border2)'; e.target.style.boxShadow='none' }}
                   />
               </div>
             ))}
             <button onClick={handlePayoutSave} className="mt-6 relative z-10 bg-purple-500 hover:bg-purple-400 text-white text-[14px] font-black px-10 py-4 rounded-2xl hover:-translate-y-1 transition-transform shadow-[0_4px_30px_rgba(139,92,246,0.2)]">Lock Payment Routing</button>
           </div>
        )}

        {/* Danger zone */}
        <div className="rounded-3xl p-10 border" style={{ background:'rgba(239,68,68,0.03)', borderColor:'rgba(239,68,68,0.15)' }}>
           <h3 className="text-[14px] uppercase tracking-widest font-black mb-2 text-red-500">Danger Zone</h3>
           <p className="text-[13px] font-bold mb-8 text-gray-400 max-w-lg leading-relaxed">Permanently format your account, actively cached datasets, and all associated architectural records from the network.</p>
           <button className="text-[13px] font-black px-8 py-4 rounded-2xl border transition-all duration-300 hover:bg-red-500 hover:text-white"
             style={{ borderColor:'rgba(239,68,68,0.3)', color:'#f87171', background:'rgba(239,68,68,0.05)' }}
             onClick={() => toast.error("Termination routines locked by Administrator.", { style:{ background:'#0a0a14', color:'white', border:'1px solid var(--border)' }})}>
             Execute Account Termination
           </button>
        </div>

      </div>
      <Footer />
    </div>
  )
}
