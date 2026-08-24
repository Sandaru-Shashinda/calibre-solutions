import { Navigate, Route, Routes } from 'react-router-dom'
import { AuthProvider } from './lib/AuthProvider'
import { RequireAdmin } from './components/RequireAdmin'
import { AdminLayout } from './components/AdminLayout'
import AdminLogin from './pages/AdminLogin'
import AdminMessages from './pages/AdminMessages'

/**
 * The admin panel, mounted at `/admin/*` and kept entirely separate from the
 * marketing Layout — no navbar, no footer, its own shell.
 *
 * Paths here are relative to `/admin`. Adding a section is two lines: a route
 * inside `<AdminLayout>` and an entry in `navItems` in AdminLayout.tsx.
 */
export default function AdminApp() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="login" element={<AdminLogin />} />

        <Route element={<RequireAdmin />}>
          <Route element={<AdminLayout />}>
            <Route index element={<Navigate to="/admin/messages" replace />} />
            <Route path="messages" element={<AdminMessages />} />
          </Route>
        </Route>

        {/* Unknown admin paths go to the panel rather than the public 404. */}
        <Route path="*" element={<Navigate to="/admin" replace />} />
      </Routes>
    </AuthProvider>
  )
}
