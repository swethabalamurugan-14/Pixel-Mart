import { createContext, useContext, useState, useEffect } from 'react'
import toast from 'react-hot-toast'

/**
 * WishlistContext
 * ───────────────
 * Persists wishlist in localStorage (key: 'pixelmart_wishlist').
 * Works for guest users. Can be extended to sync with backend
 * (POST/DELETE /api/users/me/wishlist/:assetId) when user is logged in.
 *
 * Provides:
 *   wishlist           — array of asset id strings
 *   toggleWishlist(id) — add if absent, remove if present (with toast)
 *   isWishlisted(id)   — boolean check using .some()
 */

const STORAGE_KEY = 'pixelmart_wishlist'
const WishlistCtx = createContext(null)

export function WishlistProvider({ children }) {
    const [wishlist, setWishlist] = useState(() => {
        try {
            const stored = localStorage.getItem(STORAGE_KEY)
            return stored ? JSON.parse(stored) : []
        } catch {
            return []
        }
    })

    // Sync to localStorage on every change
    useEffect(() => {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(wishlist))
        } catch {
            // Storage unavailable — silent fail
        }
    }, [wishlist])

    /** isWishlisted — uses .some() for explicit id comparison */
    const isWishlisted = (id) => wishlist.some((x) => x === String(id))

    /**
     * toggleWishlist
     * ─────────────
     * Checks current state OUTSIDE the updater (reads `wishlist` directly)
     * so React StrictMode double-invocation cannot cause add→remove in one click.
     * The toast also fires exactly once per real user interaction.
     */
    const toggleWishlist = (id) => {
        const strId = String(id)
        const alreadyIn = wishlist.some((x) => x === strId)

        if (alreadyIn) {
            setWishlist(wishlist.filter((x) => x !== strId))
            toast('Removed from Wishlist', {
                icon: '🤍',
                style: {
                    background: '#1e1e2d',
                    color: '#fff',
                    border: '1px solid rgba(255,255,255,0.1)',
                },
            })
        } else {
            setWishlist([...wishlist, strId])
            toast.success('Added to Wishlist', {
                icon: '❤️',
                style: {
                    background: '#1e1e2d',
                    color: '#fff',
                    border: '1px solid rgba(255,255,255,0.1)',
                },
            })
        }
    }

    return (
        <WishlistCtx.Provider value={{ wishlist, setWishlist, toggleWishlist, isWishlisted }}>
            {children}
        </WishlistCtx.Provider>
    )
}

export const useWishlist = () => useContext(WishlistCtx)
