import { Router } from 'express'
import { AdminUser, serializeAdmin, verifyPassword } from '../models/AdminUser.js'
import { loginSchema } from '../lib/schemas.js'
import { validateBody } from '../middleware/validate.js'
import { loginLimiter } from '../middleware/rateLimits.js'
import { ApiError } from '../lib/ApiError.js'
import { AUTH_COOKIE, clearSessionCookie, issueSessionCookie, readSessionToken } from '../lib/token.js'

export const authRouter = Router()

/** POST /api/auth/login */
authRouter.post('/login', loginLimiter, validateBody(loginSchema), async (req, res) => {
  const { email, password } = req.body

  const admin = await AdminUser.findOne({ email: email.toLowerCase() }).select('+passwordHash')

  // A wrong email and a wrong password give the same response, so the endpoint
  // can't be used to discover which address is the admin's.
  const passwordMatches = admin ? await verifyPassword(password, admin.passwordHash) : false

  if (!admin || !passwordMatches) {
    throw new ApiError(401, 'Incorrect email or password.', { code: 'invalid_credentials' })
  }

  admin.lastLoginAt = new Date()
  await admin.save()

  issueSessionCookie(res, { sub: admin._id.toString(), email: admin.email })

  res.json({ admin: serializeAdmin(admin) })
})

/** POST /api/auth/logout — safe to call without a session. */
authRouter.post('/logout', (_req, res) => {
  clearSessionCookie(res)
  res.json({ ok: true })
})

/**
 * GET /api/auth/me — how the admin panel restores a session on page load.
 *
 * Unauthenticated callers get `{ admin: null }` rather than a 401: this is the
 * "are we signed in?" probe, and a failure here is an expected answer, not an
 * error the UI should surface.
 */
authRouter.get('/me', async (req, res) => {
  const session = readSessionToken(req.cookies?.[AUTH_COOKIE])

  if (!session) {
    res.json({ admin: null })
    return
  }

  // Re-read the account so a deleted admin's still-valid token stops working.
  const admin = await AdminUser.findById(session.sub)

  if (!admin) {
    clearSessionCookie(res)
    res.json({ admin: null })
    return
  }

  res.json({ admin: serializeAdmin(admin) })
})
