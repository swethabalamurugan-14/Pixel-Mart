import { createContext, useContext, useState, useEffect } from 'react'
import api, { setToken, removeToken, getToken } from '../lib/api'

/**
 * AuthProvider — Real backend edition
 * ─────────────────────────────────────
 * login()    → calls POST /api/auth/register (register) OR POST /api/auth/login
 *              stores JWT in localStorage['pixelmart_token']
 * logout()   → removes token, clears user state
 * On mount   → if a token already exists, fetches GET /api/auth/me to restore session
 *
 * user shape: { id, name, email, role, avatar }
 * role values: 'buyer' | 'creator' | 'both' | 'admin'
 *
 * login() now accepts a second `isRegister` argument:
 *   login({ name, email, password, role }, true)  → register
 *   login({ email, password })                     → login
 *
 * Throws on failure so Auth.jsx can catch and toast the error.
 */

const AuthCtx = createContext(null)

export function AuthProvider({ children }) {
  const [user,    setUser]    = useState(null)
  const [loading, setLoading] = useState(true)  // true while restoring session on mount

  /* ── Restore session from existing token on page load ── */
  useEffect(() => {
    const restore = async () => {
      const token = getToken()
      if (!token) { setLoading(false); return }
      try {
        const data = await api.get('/auth/me')
        setUser(data.user)
      } catch {
        // Token expired or invalid — clear it
        removeToken()
        setUser(null)
      } finally {
        setLoading(false)
      }
    }
    restore()
  }, [])

  /**
   * login({ name, email, password, role }, isRegister?)
   * Calls the correct endpoint, saves token, and sets user state.
   * Throws an Error if the server rejects the request.
   */
  const login = async (credentials, isRegister = false) => {
    const endpoint = isRegister ? '/auth/register' : '/auth/login'
    const data = await api.post(endpoint, credentials)   // throws on 4xx/5xx
    setToken(data.token)
    setUser(data.user)
    return data.user
  }

  /** logout — removes JWT and clears user state */
  const logout = () => {
    removeToken()
    setUser(null)
  }

  /* ── Role helpers (same API as before) ── */
  const isBuyer   = user?.role === 'buyer'   || user?.role === 'both'
  const isCreator = user?.role === 'creator' || user?.role === 'both'
  const isAdmin   = user?.role === 'admin'
  const isBoth    = user?.role === 'both'

  return (
    <AuthCtx.Provider value={{ user, login, logout, loading, isBuyer, isCreator, isAdmin, isBoth }}>
      {children}
    </AuthCtx.Provider>
  )
}

export const useAuth = () => useContext(AuthCtx)
