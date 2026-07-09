import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

/**
 * ProtectedRoute
 * ───────────────
 * Wraps any route that requires authentication or a specific role.
 *
 * Props:
 *   children     — the page component to render when access is granted
 *   allowedRoles — array of role strings that may access this route
 *                  e.g. ['buyer','both']  or  ['creator','both']  or  ['admin']
 *                  Leave empty / omit to require only authentication (any role).
 *   redirectTo   — where to send an unauthorised user (default: '/auth')
 *
 * Logic:
 *   1. Not logged in          → redirect to /auth
 *   2. Logged in, wrong role  → redirect to redirectTo (default '/')
 *   3. Logged in, right role  → render children
 *
 * Usage in AppRoutes.jsx:
 *   <Route path="/dashboard" element={
 *     <ProtectedRoute allowedRoles={['buyer','both']}>
 *       <Dashboard />
 *     </ProtectedRoute>
 *   } />
 *
 *   <Route path="/seller" element={
 *     <ProtectedRoute allowedRoles={['creator','both']}>
 *       <SellerDashboard />
 *     </ProtectedRoute>
 *   } />
 *
 *   <Route path="/admin" element={
 *     <ProtectedRoute allowedRoles={['admin']}>
 *       <AdminPanel />
 *     </ProtectedRoute>
 *   } />
 */
export default function ProtectedRoute({
  children,
  allowedRoles = [],
  redirectTo   = '/',
}) {
  const { user } = useAuth()

  // ── 1. Must be logged in ──────────────────────────────
  if (!user) {
    return <Navigate to="/auth" replace />
  }

  // ── 2. Role check (skip when allowedRoles is empty) ───
  if (allowedRoles.length > 0 && !allowedRoles.includes(user.role)) {
    // Give a helpful redirect per role rather than always going home
    if (user.role === 'creator') return <Navigate to="/seller"    replace />
    if (user.role === 'buyer')   return <Navigate to="/dashboard" replace />
    if (user.role === 'admin')   return <Navigate to="/admin"     replace />
    return <Navigate to={redirectTo} replace />
  }

  // ── 3. Access granted ─────────────────────────────────
  return children
}
