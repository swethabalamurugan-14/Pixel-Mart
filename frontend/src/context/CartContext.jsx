import { createContext, useContext, useState, useEffect } from 'react'
import api, { getToken } from '../lib/api'

/**
 * CartProvider — Real backend edition
 * ─────────────────────────────────────
 * - On mount (if logged in): syncs cart from GET /api/cart
 * - add()     → POST /api/cart/add + updates local state
 * - remove()  → DELETE /api/cart/remove/:id + updates local state
 * - clearCart()→ DELETE /api/cart/clear + creates order POST /api/orders
 * - Falls back to in-memory for unauthenticated users
 */

const CartCtx = createContext(null)

export function CartProvider({ children }) {
  const [items,   setItems]   = useState([])
  const [open,    setOpen]    = useState(false)
  const [ordered, setOrdered] = useState([])  // snapshot of last order for Dashboard

  /* ── Sync cart from backend on mount ── */
  useEffect(() => {
    const syncCart = async () => {
      if (!getToken()) return  // not logged in — use in-memory only
      try {
        const data = await api.get('/cart')
        setItems(data.items || [])
      } catch {
        // silent — maybe not logged in yet, in-memory fallback
      }
    }
    syncCart()
  }, [])

  const add = async (item) => {
    const id = item._id || item.id
    // Optimistic update — add to local state immediately
    if (!items.find(i => (i._id || i.id) === id)) {
      setItems(p => [...p, item])
    }
    // Sync to backend if logged in
    if (getToken()) {
      try {
        const data = await api.post('/cart/add', { assetId: id })
        setItems(data.items || [])  // authoritative list from backend
      } catch {
        // silent — optimistic state stays
      }
    }
  }

  const remove = async (id) => {
    setItems(p => p.filter(i => (i._id || i.id) !== id))  // optimistic
    if (getToken()) {
      try {
        const data = await api.delete(`/cart/remove/${id}`)
        setItems(data.items || [])
      } catch {}
    }
  }

  const clearCart = async () => {
    setOrdered([...items])
    setItems([])
    if (getToken()) {
      try {
        await api.post('/orders', {})     // create order from current cart
        await api.delete('/cart/clear')   // clear cart on backend
      } catch {}
    }
  }

  const total = items.reduce((s, i) => s + i.price, 0)

  return (
    <CartCtx.Provider value={{ items, add, remove, clearCart, ordered, total, open, setOpen }}>
      {children}
    </CartCtx.Provider>
  )
}

export const useCart = () => useContext(CartCtx)
