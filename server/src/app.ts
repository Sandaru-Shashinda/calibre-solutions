import express from 'express'
import helmet from 'helmet'
import cors from 'cors'
import cookieParser from 'cookie-parser'
import { env } from './config/env.js'
import { apiRouter } from './routes/index.js'
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js'

export function createApp() {
  const app = express()

  // Behind nginx, req.ip must resolve to the real client or every visitor
  // shares the proxy's address and the rate limiters become useless. `1` means
  // "trust exactly one proxy hop" — deliberately not `true`, which would let a
  // client spoof X-Forwarded-For.
  if (env.TRUST_PROXY) app.set('trust proxy', 1)

  app.disable('x-powered-by')

  // This process only ever serves JSON, so the browser-facing CSP and frame
  // policies that helmet defaults to are irrelevant here; the useful parts are
  // the transport and content-type headers.
  app.use(helmet({ contentSecurityPolicy: false, crossOriginResourcePolicy: { policy: 'same-site' } }))

  // In the standard deployment nginx serves the site and the API from one
  // origin, so CORS never comes into play and CORS_ORIGINS stays empty. It's
  // here for the case where the panel is hosted separately.
  if (env.CORS_ORIGINS.length > 0) {
    app.use(
      cors({
        origin: env.CORS_ORIGINS,
        // Required for the session cookie to travel cross-origin.
        credentials: true,
      }),
    )
  }

  // 100kb is far more than the 5,000-character message cap needs, and small
  // enough that a large body is rejected before it reaches a handler.
  app.use(express.json({ limit: '100kb' }))
  app.use(cookieParser())

  app.use('/api', apiRouter)

  app.use(notFoundHandler)
  app.use(errorHandler)

  return app
}
