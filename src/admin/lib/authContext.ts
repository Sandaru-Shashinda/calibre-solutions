import { createContext, useContext } from 'react'
import type { AdminAccount } from '../types'

export interface AuthState {
  admin: AdminAccount | null
  /** `checking` covers the initial session probe, before we know either way. */
  status: 'checking' | 'authenticated' | 'anonymous'
  signIn: (email: string, password: string) => Promise<void>
  signOut: () => Promise<void>
  /** Drops local session state after the API reports a 401 mid-session. */
  handleExpiredSession: () => void
}

/**
 * Kept apart from the provider component so this module exports no components —
 * a file mixing the two breaks React Fast Refresh during development.
 */
export const AuthContext = createContext<AuthState | null>(null)

export function useAdminAuth(): AuthState {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAdminAuth must be used inside <AuthProvider>.')

  return context
}
