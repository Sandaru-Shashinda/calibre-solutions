import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import * as adminApi from './adminApi'
import { AuthContext, type AuthState } from './authContext'
import type { AdminAccount } from '../types'

/**
 * Holds the signed-in admin for the panel.
 *
 * The session itself lives in an httpOnly cookie that JavaScript cannot read,
 * so on every page load the panel asks the server who it is. That single probe
 * is why a refresh doesn't drop the session, and why a server-side expiry or a
 * cleared cookie takes effect immediately.
 */
export function AuthProvider({ children }: { children: ReactNode }) {
  const [admin, setAdmin] = useState<AdminAccount | null>(null)
  const [status, setStatus] = useState<AuthState['status']>('checking')

  useEffect(() => {
    let active = true

    adminApi
      .fetchSession()
      .then(({ admin: session }) => {
        if (!active) return
        setAdmin(session)
        setStatus(session ? 'authenticated' : 'anonymous')
      })
      .catch(() => {
        // A failed probe (API down, network error) is treated as signed out —
        // the login screen surfaces the real error when they try to sign in.
        if (!active) return
        setAdmin(null)
        setStatus('anonymous')
      })

    return () => {
      active = false
    }
  }, [])

  const signIn = useCallback(async (email: string, password: string) => {
    const { admin: session } = await adminApi.login(email, password)
    setAdmin(session)
    setStatus('authenticated')
  }, [])

  const signOut = useCallback(async () => {
    // Clear locally even if the request fails — the cookie expires server-side
    // regardless, and leaving the panel looking signed in is worse.
    await adminApi.logout().catch(() => {})
    setAdmin(null)
    setStatus('anonymous')
  }, [])

  const handleExpiredSession = useCallback(() => {
    setAdmin(null)
    setStatus('anonymous')
  }, [])

  const value = useMemo<AuthState>(
    () => ({ admin, status, signIn, signOut, handleExpiredSession }),
    [admin, status, signIn, signOut, handleExpiredSession],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
