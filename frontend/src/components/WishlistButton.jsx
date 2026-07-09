import { FaHeart, FaRegHeart } from 'react-icons/fa'
import { useWishlist } from '../context/WishlistContext'

/**
 * WishlistButton — reusable heart toggle
 * ────────────────────────────────────────
 * Props:
 *   asset        — the full asset object (must have _id or id)
 *   size         — icon size (default 14)
 *   className    — extra classes on the outer <button>
 *
 * Usage:
 *   <WishlistButton asset={asset} />
 *
 * Reads wishlist state from WishlistContext.
 * Calls toggleWishlist(id) which handles add/remove + toast.
 * Heart icon updates instantly on click.
 */
export default function WishlistButton({ asset, size = 14, className = '' }) {
    const { isWishlisted, toggleWishlist } = useWishlist()

    const assetId = String(asset._id || asset.id)
    const wished = isWishlisted(assetId)

    return (
        <button
            className={`w-[30px] h-[30px] rounded-[7px] flex items-center justify-center border
                  transition-all duration-200 ${className}`}
            style={{
                background: 'rgba(7,7,15,0.75)',
                backdropFilter: 'blur(8px)',
                borderColor: wished ? 'rgba(239,68,68,0.5)' : 'var(--border)',
            }}
            onClick={(e) => {
                e.stopPropagation()
                toggleWishlist(assetId)
            }}
            aria-label={wished ? 'Remove from wishlist' : 'Add to wishlist'}
            title={wished ? 'Remove from wishlist' : 'Add to wishlist'}
        >
            {wished
                ? <FaHeart size={size} color="#ef4444" className="wishlist-icon-active" />
                : <FaRegHeart size={size} color="#9ca3af" />
            }
        </button>
    )
}
