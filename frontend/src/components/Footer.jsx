import { Link } from 'react-router-dom'

const COLS = [
  { title:'Product', links:['Marketplace','Categories','Trending','New Arrivals'] },
  { title:'Company', links:['About Us','Careers','Blog','Press'] },
  { title:'Support', links:['Help Center','Contact Us','System Status','Community'] },
  { title:'Legal',   links:['Privacy Policy','Terms of Service','Cookie Policy','Licenses'] },
]

export default function Footer() {
  return (
    <footer className="border-t mt-0" style={{ background:'var(--bg2)', borderColor:'var(--border)' }}>
      <div className="max-w-[1180px] mx-auto px-6 pt-16 pb-8">
        <div className="grid gap-10 mb-14" style={{ gridTemplateColumns:'2fr 1fr 1fr 1fr 1fr' }}>
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-2.5 mb-4 no-underline">
              <div
                className="w-[34px] h-[34px] rounded-[9px] flex items-center justify-center text-[17px]"
                style={{ background:'linear-gradient(135deg,#8b5cf6,#06b6d4)' }}
              >
                ⬡
              </div>
              <span className="text-xl font-black grad-text" style={{ fontFamily:'Syne,sans-serif' }}>PixelMart</span>
            </Link>
            <p className="text-sm leading-relaxed max-w-[220px]" style={{ color:'var(--text2)' }}>
              The world's most curated marketplace for premium digital assets.
            </p>
            <div className="flex gap-2.5 mt-5">
              {['𝕏','in','𝔾','▶'].map(s => (
                <div
                  key={s}
                  className="w-9 h-9 rounded-[9px] flex items-center justify-center text-sm border
                             transition-all duration-200 cursor-pointer hover:border-purple-500"
                  style={{ background:'rgba(255,255,255,0.04)', borderColor:'var(--border)' }}
                >
                  {s}
                </div>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {COLS.map(col => (
            <div key={col.title}>
              <h4 className="text-[12px] font-bold uppercase tracking-widest mb-4" style={{ color:'var(--text)' }}>
                {col.title}
              </h4>
              {col.links.map(l => (
                <a
                  key={l} href="#"
                  className="block text-sm mb-2.5 transition-all duration-200 hover:translate-x-1"
                  style={{ color:'var(--text2)' }}
                  onMouseEnter={e => e.target.style.color='var(--text)'}
                  onMouseLeave={e => e.target.style.color='var(--text2)'}
                >
                  {l}
                </a>
              ))}
            </div>
          ))}
        </div>

        <div
          className="flex items-center justify-between pt-7 border-t text-[13px]"
          style={{ borderColor:'var(--border)', color:'var(--text3)' }}
        >
          <span>© 2025 PixelMart Inc. All rights reserved.</span>
          <div className="flex gap-5">
            {['Privacy','Terms','Cookies'].map(l => (
              <a key={l} href="#" className="transition-colors hover:text-slate-400" style={{ color:'var(--text3)' }}>{l}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
