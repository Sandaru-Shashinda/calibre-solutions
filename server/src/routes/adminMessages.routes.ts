import { Router } from 'express'
import { isValidObjectId, type FilterQuery } from 'mongoose'
import { Message, serializeMessage, type MessageAttributes } from '../models/Message.js'
import { listMessagesQuerySchema, updateMessageSchema } from '../lib/schemas.js'
import { validateBody } from '../middleware/validate.js'
import { ApiError } from '../lib/ApiError.js'

export const adminMessagesRouter = Router()

/** Makes a user-typed search term safe to drop into a RegExp. */
function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

/**
 * GET /api/admin/messages — the inbox listing.
 *
 * Paginated because the collection only grows; the panel requests 20 at a time
 * and the totals come back with the page so the UI can render "1–20 of 137"
 * without a second round trip.
 */
adminMessagesRouter.get('/', async (req, res) => {
  const parsed = listMessagesQuerySchema.safeParse(req.query)
  if (!parsed.success) throw ApiError.badRequest('Invalid query parameters.')

  const { status, search, page, limit } = parsed.data

  const filter: FilterQuery<MessageAttributes> = {}
  if (status !== 'all') filter.status = status

  if (search) {
    const pattern = new RegExp(escapeRegex(search), 'i')
    filter.$or = [{ name: pattern }, { email: pattern }, { subject: pattern }, { message: pattern }]
  }

  const [items, total, unread] = await Promise.all([
    Message.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit),
    Message.countDocuments(filter),
    Message.countDocuments({ status: 'new' }),
  ])

  res.json({
    items: items.map(serializeMessage),
    page,
    limit,
    total,
    totalPages: Math.max(1, Math.ceil(total / limit)),
    unread,
  })
})

/** GET /api/admin/messages/:id */
adminMessagesRouter.get('/:id', async (req, res) => {
  const message = await findMessageOr404(req.params.id)
  res.json({ message: serializeMessage(message) })
})

/** PATCH /api/admin/messages/:id — the only mutable field is `status`. */
adminMessagesRouter.patch('/:id', validateBody(updateMessageSchema), async (req, res) => {
  const message = await findMessageOr404(req.params.id)

  message.status = req.body.status
  await message.save()

  res.json({ message: serializeMessage(message) })
})

/** DELETE /api/admin/messages/:id — a hard delete; archiving is the soft option. */
adminMessagesRouter.delete('/:id', async (req, res) => {
  const message = await findMessageOr404(req.params.id)
  await message.deleteOne()

  res.json({ ok: true, id: req.params.id })
})

/**
 * A malformed id would make `findById` throw a CastError, which the error
 * handler could only report as a 500 — so the shape is checked first and both
 * "not an id" and "no such id" come back as the same 404.
 */
async function findMessageOr404(id: unknown) {
  if (typeof id !== 'string' || !isValidObjectId(id)) {
    throw ApiError.notFound('That message no longer exists.')
  }

  const message = await Message.findById(id)
  if (!message) throw ApiError.notFound('That message no longer exists.')

  return message
}
