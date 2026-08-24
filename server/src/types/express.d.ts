import type { SessionPayload } from '../lib/token.js'

declare global {
  namespace Express {
    interface Request {
      /** Set by `requireAuth` — present only on authenticated admin routes. */
      admin?: SessionPayload
    }
  }
}

export {}
