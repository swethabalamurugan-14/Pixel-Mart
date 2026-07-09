import { useCart } from '../context/CartContext'

export default function CartDrawer() {
  const { items, remove, total, open, setOpen } = useCart()

  return (
    <>
      {/* Backdrop */}
      {open && (
        <div
          className="fixed inset-0 z-[1400]"
          style={{ background: 'rgba(0,0,0,0.55)' }}
          onClick={() => setOpen(false)}
        />
      )}

      {/* Drawer */}
      <aside className={`cart-drawer ${open ? 'open' : ''}`}>
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b" style={{ borderColor:'var(--border)' }}>
          <h2 className="text-[18px] font-bold" style={{ fontFamily:'Syne,sans-serif' }}>
            Your Cart{' '}
            {items.length > 0 && (
              <span className="text-[13px] font-normal" style={{ color:'var(--text3)' }}>
                ({items.length} item{items.length !== 1 ? 's' : ''})
              </span>
            )}
          </h2>
          <button
            onClick={() => setOpen(false)}
            className="w-8 h-8 rounded-lg flex items-center justify-center border transition-all duration-200
                       text-slate-400 hover:text-white text-sm"
            style={{ background:'rgba(255,255,255,0.04)', borderColor:'var(--border)' }}
          >
            ✕
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-5">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center py-16">
              <div className="text-5xl mb-4 opacity-30">🛒</div>
              <p style={{ color:'var(--text3)' }}>Your cart is empty.</p>
              <p className="text-sm mt-1" style={{ color:'var(--text3)' }}>Browse the marketplace to add assets.</p>
            </div>
          ) : (
            items.map(item => {
              const [c1, c2] = item.color.split(',')
              return (
                <div key={item.id} className="flex gap-3.5 py-4 border-b" style={{ borderColor:'var(--border)' }}>
                  <div
                    className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
                    style={{ background: `linear-gradient(135deg,${c1}30,${c2}44)` }}
                  >
                    {item.emoji}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold truncate">{item.title}</p>
                    <p className="text-xs mt-0.5" style={{ color:'var(--text3)' }}>by {item.author}</p>
                    <p className="text-[15px] font-bold mt-1" style={{ color:'#a78bfa' }}>${item.price}</p>
                  </div>
                  <button
                    onClick={() => remove(item.id)}
                    className="text-xs self-start mt-1 transition-colors duration-200 hover:text-red-400"
                    style={{ color:'var(--text3)' }}
                    aria-label="Remove item"
                  >
                    ✕
                  </button>
                </div>
              )
            })
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="p-5 border-t" style={{ borderColor:'var(--border)' }}>
            <div className="flex justify-between items-center mb-4">
              <span className="text-sm" style={{ color:'var(--text2)' }}>Total</span>
              <span className="text-[22px] font-black" style={{ fontFamily:'Syne,sans-serif', color:'#a78bfa' }}>
                ${total}
              </span>
            </div>
            <button className="btn-primary w-full justify-center text-[15px] py-3">
              Checkout →
            </button>
          </div>
        )}
      </aside>
    </>
  )
}
