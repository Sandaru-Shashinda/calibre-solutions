import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { Loader2 } from 'lucide-react'
import { useAdminAuth } from '../lib/authContext'

/**
 * Route guard for the panel.
 *
 * This is a convenience, not the security boundary — the API rejects every
 * unauthenticated `/api/admin` request on its own, which is what actually
 * protects the data. Rendering nothing until the session probe resolves avoids
 * flashing the login screen at an admin who is already signed in.
 */
export function RequireAdmin() {
  const { status } = useAdminAuth()
  const location = useLocation()

  if (status === 'checking') {
    return (
      <div className="flex min-h-screen items-center justify-center bg-navy-50">
        <Loader2 className="h-6 w-6 animate-spin text-navy-400" aria-label="Loading" />
      </div>
    )
  }

  if (status === 'anonymous') {
    // `state.from` lets the login page send them back where they were headed.
    return <Navigate to="/admin/login" replace state={{ from: location.pathname }} />
  }

  return <Outlet />
}
