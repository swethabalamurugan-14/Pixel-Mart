import { useState, useEffect } from 'react'

const MESSAGES = [
  '🎉 New: Aurora UI Kit just dropped — 40% off launch price!',
  '🏆 PixelMart creators earned $1M+ in 2025',
  '⚡ Flash Sale: All icon packs 25% off today only',
]

export default function NotifBar() {
  const [visible, setVisible] = useState(true)
  const [idx,     setIdx]     = useState(0)

  useEffect(() => {
    const t = setInterval(() => setIdx(i => (i + 1) % MESSAGES.length), 5000)
    return () => clearInterval(t)
  }, [])

  if (!visible) return null

  return (
    <div
      className="relative flex items-center justify-center gap-2 px-6 py-2.5
                 text-white text-[13px] font-semibold"
      style={{ background: 'linear-gradient(135deg,#6d28d9,#0891b2)' }}
    >
      <span>📣</span>
      <span>{MESSAGES[idx]}</span>
      <button
        onClick={() => setVisible(false)}
        className="absolute right-4 w-6 h-6 rounded-full flex items-center justify-center
                   text-[12px] transition-colors duration-200 hover:bg-white/20"
        style={{ background: 'rgba(255,255,255,0.15)' }}
        aria-label="Dismiss"
      >
        ✕
      </button>
    </div>
  )
}
