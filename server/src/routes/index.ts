import { Router } from 'express'
import mongoose from 'mongoose'
import { contactRouter } from './contact.routes.js'
import { authRouter } from './auth.routes.js'
import { adminMessagesRouter } from './adminMessages.routes.js'
import { requireAuth } from '../middleware/requireAuth.js'

export const apiRouter = Router()

/** Liveness probe for nginx / uptime checks / `pm2 start` smoke tests. */
apiRouter.get('/health', (_req, res) => {
  const dbUp = mongoose.connection.readyState === 1

  res.status(dbUp ? 200 : 503).json({
    status: dbUp ? 'ok' : 'degraded',
    database: dbUp ? 'connected' : 'disconnected',
    uptime: Math.round(process.uptime()),
  })
})

// Public surface: the contact form, and the login endpoints.
apiRouter.use('/contact', contactRouter)
apiRouter.use('/auth', authRouter)

// Everything below /api/admin is authenticated by this one line. New admin
// features mount here and inherit the guard rather than declaring their own.
apiRouter.use('/admin', requireAuth)
apiRouter.use('/admin/messages', adminMessagesRouter)
