import type { RequestHandler } from 'express'
import { ApiError } from '../lib/ApiError.js'
import { AUTH_COOKIE, readSessionToken } from '../lib/token.js'

/**
 * Gate for every admin route. Mount it on the router, not per-handler, so a
 * new admin endpoint is protected by where it is registered rather than by
 * remembering to add a guard.
 */
export const requireAuth: RequestHandler = (req, _res, next) => {
  const session = readSessionToken(req.cookies?.[AUTH_COOKIE])

  if (!session) {
    next(ApiError.unauthorized('Your session has expired. Please sign in again.'))
    return
  }

  req.admin = session
  next()
}
