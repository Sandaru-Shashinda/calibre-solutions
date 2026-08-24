import { useState } from 'react'
import { NavLink, Outlet } from 'react-router-dom'
import { Inbox, LogOut, Menu, X, type LucideIcon } from 'lucide-react'
import { Logo } from '../../components/Logo'
import { useAdminAuth } from '../lib/authContext'

interface AdminNavItem {
  to: string
  label: string
  icon: LucideIcon
}

/**
 * The panel's navigation. Adding a section later means adding an entry here and
 * a matching `<Route>` in AdminApp — the shell needs no other changes.
 */
const navItems: AdminNavItem[] = [{ to: '/admin/messages', label: 'Messages', icon: Inbox }]

const navLinkClasses = ({ isActive }: { isActive: boolean }) =>
  `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
    isActive ? 'bg-gold-500 text-navy-950' : 'text-navy-200 hover:bg-navy-800 hover:text-white'
  }`

/** Sidebar shell for every signed-in admin page. */
export function AdminLayout() {
  const { admin, signOut } = useAdminAuth()
  const [mobileNavOpen, setMobileNavOpen] = useState(false)

  const sidebar = (
    <div className="flex h-full flex-col gap-8 bg-navy-900 p-5">
      <div className="flex items-center justify-between">
        {/* Doubles as the way back to the public site — Logo links to "/". */}
        <Logo dark />
        <button
          type="button"
          onClick={() => setMobileNavOpen(false)}
          className="rounded-md p-1 text-navy-300 hover:text-white lg:hidden"
          aria-label="Close navigation"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      <nav className="flex flex-1 flex-col gap-1" aria-label="Admin sections">
        {navItems.map(({ to, label, icon: Icon }) => (
          <NavLink key={to} to={to} className={navLinkClasses} onClick={() => setMobileNavOpen(false)}>
            <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="border-t border-navy-800 pt-4">
        <p className="truncate text-sm font-semibold text-white">{admin?.name}</p>
        <p className="mb-3 truncate text-xs text-navy-400">{admin?.email}</p>
        <button
          type="button"
          onClick={() => void signOut()}
          className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-navy-200 transition-colors hover:bg-navy-800 hover:text-white"
        >
          <LogOut className="h-4 w-4" aria-hidden="true" />
          Sign out
        </button>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-navy-50 lg:flex">
      {/* Fixed rail on desktop; the same markup slides in as a drawer on mobile. */}
      <aside className="hidden w-64 shrink-0 lg:block">
        <div className="fixed inset-y-0 left-0 w-64">{sidebar}</div>
      </aside>

      {mobileNavOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            className="absolute inset-0 bg-navy-950/60"
            onClick={() => setMobileNavOpen(false)}
            aria-label="Close navigation"
          />
          <div className="absolute inset-y-0 left-0 w-64">{sidebar}</div>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-center gap-3 border-b border-navy-200 bg-white px-4 py-3 lg:hidden">
          <button
            type="button"
            onClick={() => setMobileNavOpen(true)}
            className="rounded-md p-2 text-navy-700 hover:bg-navy-100"
            aria-label="Open navigation"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
          <span className="font-display text-sm font-bold text-navy-900">Admin</span>
        </header>

        <main className="min-w-0 flex-1 p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
