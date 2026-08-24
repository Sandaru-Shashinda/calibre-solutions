import { useState, type FormEvent } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { Loader2, Lock } from 'lucide-react'
import { PageMeta } from '../../components/PageMeta'
import { ApiRequestError } from '../../lib/apiClient'
import { useAdminAuth } from '../lib/authContext'

const fieldClasses =
  'w-full rounded-lg border border-navy-200 bg-white px-4 py-3 text-sm text-navy-900 placeholder:text-navy-400 transition-colors focus:border-navy-400 focus-visible:ring-2 focus-visible:ring-gold-500 disabled:bg-navy-50'

export default function AdminLogin() {
  const { status, signIn } = useAdminAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  // Reached by typing /admin/login while already signed in.
  if (status === 'authenticated') return <Navigate to="/admin/messages" replace />

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (submitting) return

    setError('')
    setSubmitting(true)

    try {
      await signIn(email, password)

      const from = (location.state as { from?: string } | null)?.from
      navigate(from ?? '/admin/messages', { replace: true })
    } catch (caught) {
      // A single message for every failure mode: the server already refuses to
      // say whether it was the email or the password that was wrong.
      setError(
        caught instanceof ApiRequestError
          ? caught.message
          : 'Could not sign in. Please try again.',
      )
      setPassword('')
      setSubmitting(false)
    }
  }

  return (
    <>
      <PageMeta title="Admin Sign In — Calibre Software Solutions" description="Administrator access." />

      <div className="flex min-h-screen items-center justify-center bg-navy-900 px-4 py-12">
        <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lifted">
          <div className="mb-8 flex flex-col items-center text-center">
            <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gold-500">
              <Lock className="h-5 w-5 text-navy-950" aria-hidden="true" />
            </span>
            <h1 className="font-display text-2xl font-bold text-navy-900">Admin Sign In</h1>
            <p className="mt-1 text-sm text-navy-500">Calibre Software Solutions</p>
          </div>

          <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-5">
            {error && (
              <p role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
                {error}
              </p>
            )}

            <div className="flex flex-col gap-1.5">
              <label htmlFor="admin-email" className="text-sm font-semibold text-navy-800">
                Email
              </label>
              <input
                id="admin-email"
                name="email"
                type="email"
                autoComplete="username"
                required
                autoFocus
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={submitting}
                className={fieldClasses}
                placeholder="admin@calibresolutions.tech"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="admin-password" className="text-sm font-semibold text-navy-800">
                Password
              </label>
              <input
                id="admin-password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={submitting}
                className={fieldClasses}
                placeholder="••••••••••••"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-navy-900 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy-800 disabled:opacity-60"
            >
              {submitting && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
              {submitting ? 'Signing in…' : 'Sign in'}
            </button>
          </form>
        </div>
      </div>
    </>
  )
}
