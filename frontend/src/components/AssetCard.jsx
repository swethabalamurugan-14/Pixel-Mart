import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import WishlistButton from './WishlistButton'

/**
 * AssetCard
 * ─────────
 * Reusable card used on both the Home page (trending strip)
 * and the full Marketplace page grid.
 *
 * Clicking the card body navigates to /asset/:id.
 * The wishlist heart and overlay buttons call e.stopPropagation()
 * so they never trigger the card-level navigation.
 *
 * Props:
 *   asset  — object from ASSETS data array
 */
export default function AssetCard({ asset }) {
  const { add } = useCart()
  const navigate = useNavigate()

  const assetId = String(asset._id || asset.id)

  const catColors = {
    UI: '#8b5cf6',
    Icons: '#0891b2',
    Animation: '#ea580c',
    Fonts: '#0d9488',
    '3D': '#db2777',
  }
  const catColor = catColors[asset.category] || '#8b5cf6'

  // Build a subtle gradient background for the thumbnail from the asset's color pair
  const [c1, c2] = asset.color.split(',')
  const thumbGrad = `linear-gradient(135deg, ${c1}30, ${c2}44)`

  return (
    <article
      className="group asset-card-wrap rounded-2xl overflow-hidden border transition-all duration-300 cursor-pointer"
      style={{ background: 'var(--bg3)', borderColor: 'var(--border)' }}
      onClick={() => navigate(`/asset/${asset._id || asset.id}`)}
      role="button"
      aria-label={`View details for ${asset.title}`}
    >
      {/* ── Thumbnail ── */}
      <div className="relative overflow-hidden" style={{ height: 180 }}>
        {asset.image ? (
          <img
            src={asset.image}
            alt={asset.title}
            className="asset-thumb-img w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            style={{ display: 'block' }}
            onError={e => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex' }}
          />
        ) : null}
        {/* Fallback emoji gradient (always present, hidden when image loads) */}
        <div
          className="asset-thumb-img w-full h-full flex items-center justify-center text-5xl"
          style={{ background: thumbGrad, display: asset.image ? 'none' : 'flex' }}
        >
          {asset.emoji}
        </div>
        {/* Bottom gradient overlay for readability */}
        <div className="absolute inset-x-0 bottom-0 h-12 pointer-events-none"
          style={{ background: 'linear-gradient(to top, rgba(7,7,15,0.7), transparent)' }} />

        {/* Category badge */}
        <span
          className="absolute top-3 left-3 text-[11px] font-bold text-white px-3 py-1 rounded-full"
          style={{ background: catColor }}
        >
          {asset.category}
        </span>

        {/* Trending/Sale/Hot badge */}
        {asset.badge && (
          <span
            className="absolute top-3 right-10 text-[11px] font-bold text-white px-3 py-1 rounded-full"
            style={{ background: '#f59e0b' }}
          >
            {asset.badge}
          </span>
        )}

        {/* Wishlist heart — reusable WishlistButton */}
        <WishlistButton
          asset={asset}
          className="absolute top-2.5 right-2.5"
        />

        {/* Hover overlay — Add to Cart / Preview */}
        <div className="asset-overlay rounded-none">
          <button
            className="btn-primary text-[13px] px-4 py-2"
            onClick={e => { e.stopPropagation(); add(asset) }}
          >
            Add to Cart
          </button>
          <button
            className="text-[13px] px-4 py-2 rounded-xl font-semibold transition-all duration-200
                       border border-white/20 text-white hover:bg-white/10"
          >
            Preview
          </button>
        </div>
      </div>

      {/* ── Info ── */}
      <div className="p-4">
        <h3 className="font-bold text-[15px] mb-1" style={{ fontFamily: 'Syne,sans-serif', color: 'var(--text)' }}>
          {asset.title}
        </h3>
        <p className="text-[12px] mb-3" style={{ color: 'var(--text3)' }}>
          by <span style={{ color: 'var(--text2)' }}>{asset.author}</span>
        </p>
        <div className="flex items-center justify-between">
          <span className="text-[18px] font-black" style={{ fontFamily: 'Syne,sans-serif', color: '#a78bfa' }}>
            ${asset.price}
          </span>
          <div className="flex items-center gap-2">
            <span className="text-[12px] font-semibold" style={{ color: 'var(--amber)' }}>
              ⭐ {asset.rating}
            </span>
            <span className="text-[11px]" style={{ color: 'var(--text3)' }}>
              ({asset.sales.toLocaleString()})
            </span>
          </div>
        </div>
      </div>
    </article>
  )
}
