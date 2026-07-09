import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'

/* ── Existing pages ── */
import Home          from '../pages/Home'
import Marketplace   from '../pages/Marketplace'
import Features      from '../pages/Features'
import FeatureDetail from '../pages/FeatureDetail'
import Creators      from '../pages/Creators'
import AssetDetails  from '../pages/AssetDetails'

/* ── New pages ── */
import Browse          from '../pages/Browse'
import Search          from '../pages/Search'
import Auth            from '../pages/Auth'
import Dashboard       from '../pages/Dashboard'
import SellerDashboard from '../pages/SellerDashboard'
import Cart            from '../pages/Cart'
import Orders          from '../pages/Orders'
import AdminPanel      from '../pages/AdminPanel'
import Contact         from '../pages/Contact'
import Settings        from '../pages/Settings'

/* ── Auth guard ── */
import ProtectedRoute from '../auth/ProtectedRoute'

/**
 * AppRoutes — central route registry
 * ────────────────────────────────────
 * Protected routes are wrapped with <ProtectedRoute allowedRoles={[...]}>
 *
 *   /dashboard  → buyer OR both
 *   /seller     → creator OR both
 *   /cart       → any logged-in user
 *   /admin      → admin only
 */
export default function AppRoutes() {
  const { pathname } = useLocation()

  // Scroll to top on every route change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])

  return (
    <Routes>
      {/* ── Public ── */}
      <Route path="/"               element={<Home />}          />
      <Route path="/browse"         element={<Browse />}        />
      <Route path="/marketplace"    element={<Marketplace />}   />
      <Route path="/asset/:id"      element={<AssetDetails />}  />
      <Route path="/features"       element={<Features />}      />
      <Route path="/features/:slug" element={<FeatureDetail />} />
      <Route path="/creators"       element={<Creators />}      />
      <Route path="/search"         element={<Search />}        />
      <Route path="/auth"           element={<Auth />}          />
      <Route path="/contact"        element={<Contact />}       />

      {/* ── Protected: buyer or both ── */}
      <Route path="/dashboard" element={
        <ProtectedRoute allowedRoles={['buyer', 'both']}>
          <Dashboard />
        </ProtectedRoute>
      } />

      {/* ── Protected: creator or both ── */}
      <Route path="/seller" element={
        <ProtectedRoute allowedRoles={['creator', 'both']}>
          <SellerDashboard />
        </ProtectedRoute>
      } />

      {/* ── Protected: any logged-in user ── */}
      <Route path="/cart" element={
        <ProtectedRoute allowedRoles={['buyer', 'creator', 'both', 'admin']}>
          <Cart />
        </ProtectedRoute>
      } />
      <Route path="/orders" element={
        <ProtectedRoute allowedRoles={['buyer', 'creator', 'both', 'admin']}>
          <Orders />
        </ProtectedRoute>
      } />
      <Route path="/settings" element={
        <ProtectedRoute allowedRoles={['buyer', 'creator', 'both', 'admin']}>
          <Settings />
        </ProtectedRoute>
      } />

      {/* ── Protected: admin only ── */}
      <Route path="/admin" element={
        <ProtectedRoute allowedRoles={['admin']}>
          <AdminPanel />
        </ProtectedRoute>
      } />

      {/* ── Catch-all ── */}
      <Route path="*" element={<Home />} />
    </Routes>
  )
}
