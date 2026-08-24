import rateLimit, { type Options } from 'express-rate-limit'
import { ApiError } from '../lib/ApiError.js'

/**
 * Both limiters key on IP, which requires `trust proxy` to be set correctly
 * when nginx is in front (see TRUST_PROXY) — otherwise every visitor shares
 * the proxy's address and one spammer locks out the whole site.
 */
const shared: Partial<Options> = {
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  handler: (_req, _res, next) => {
    next(ApiError.tooManyRequests())
  },
}

/** The contact form is the only unauthenticated write, so it is the spam target. */
export const contactLimiter = rateLimit({
  ...shared,
  windowMs: 15 * 60 * 1000,
  limit: 5,
  message: undefined,
})

/** Slows password guessing without locking out an admin who fat-fingers a login. */
export const loginLimiter = rateLimit({
  ...shared,
  windowMs: 15 * 60 * 1000,
  limit: 10,
  // A correct password shouldn't burn attempts, so only failures count.
  skipSuccessfulRequests: true,
})
