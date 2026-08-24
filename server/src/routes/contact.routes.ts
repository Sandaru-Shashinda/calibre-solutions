import { Router } from 'express'
import { Message } from '../models/Message.js'
import { contactMessageSchema } from '../lib/schemas.js'
import { validateBody } from '../middleware/validate.js'
import { contactLimiter } from '../middleware/rateLimits.js'

export const contactRouter = Router()

/**
 * POST /api/contact — the public contact form.
 *
 * The response deliberately carries no data beyond an acknowledgement: nothing
 * a visitor submits needs to be read back, and keeping the response empty means
 * this endpoint can never be used to enumerate stored messages.
 */
contactRouter.post('/', contactLimiter, validateBody(contactMessageSchema), async (req, res) => {
  const { name, email, subject, message } = req.body

  await Message.create({
    name,
    email,
    subject,
    message,
    status: 'new',
    ip: req.ip ?? null,
    userAgent: req.get('user-agent')?.slice(0, 500) ?? null,
  })

  res.status(201).json({ ok: true })
})
