import jwt from 'jsonwebtoken'
import type { Response } from 'express'
import { env, isProduction } from '../config/env.js'

export const AUTH_COOKIE = 'calibre_admin_session'

export interface SessionPayload {
  sub: string
  email: string
}

/**
 * The session lives in an httpOnly cookie rather than localStorage, so a
 * script injected into the admin page cannot read the token. `sameSite: lax`
 * blocks it from riding along on cross-site requests, which is what stands in
 * for CSRF protection here — every mutating admin route is same-origin.
 */
export function issueSessionCookie(res: Response, payload: SessionPayload): void {
  const maxAgeMs = env.SESSION_TTL_HOURS * 60 * 60 * 1000

  const token = jwt.sign(payload, env.JWT_SECRET, {
    expiresIn: `${env.SESSION_TTL_HOURS}h`,
  })

  res.cookie(AUTH_COOKIE, token, {
    httpOnly: true,
    // Requires HTTPS in production; left off in dev so http://localhost works.
    secure: isProduction,
    sameSite: 'lax',
    path: '/',
    maxAge: maxAgeMs,
  })
}

export function clearSessionCookie(res: Response): void {
  res.clearCookie(AUTH_COOKIE, {
    httpOnly: true,
    secure: isProduction,
    sameSite: 'lax',
    path: '/',
  })
}

/** Returns the payload for a valid token, or `null` for a missing/expired one. */
export function readSessionToken(token: string | undefined): SessionPayload | null {
  if (!token) return null

  try {
    const decoded = jwt.verify(token, env.JWT_SECRET)
    if (typeof decoded === 'string' || !decoded.sub) return null

    return { sub: String(decoded.sub), email: String(decoded.email ?? '') }
  } catch {
    return null
  }
}
