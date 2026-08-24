import { Schema, model, type InferSchemaType, type HydratedDocument } from 'mongoose'

export const MESSAGE_STATUSES = ['new', 'read', 'archived'] as const
export type MessageStatus = (typeof MESSAGE_STATUSES)[number]

/**
 * A contact-form submission from the public site.
 *
 * `status` drives the admin inbox: submissions land as `new`, become `read`
 * when opened, and `archived` when dealt with. Archived messages are kept
 * rather than deleted so an enquiry can always be traced back later.
 */
const messageSchema = new Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 120 },
    email: { type: String, required: true, trim: true, lowercase: true, maxlength: 254 },
    subject: { type: String, required: true, trim: true, maxlength: 200 },
    message: { type: String, required: true, trim: true, maxlength: 5000 },

    status: {
      type: String,
      enum: MESSAGE_STATUSES,
      default: 'new',
      required: true,
      index: true,
    },

    // Request metadata, captured for abuse triage only. The IP is stored raw
    // because it is only ever visible to the single admin, and is what makes a
    // spam wave traceable; drop this field if you would rather not retain it.
    ip: { type: String, default: null },
    userAgent: { type: String, default: null, maxlength: 500 },
  },
  { timestamps: true },
)

// The inbox is always "newest first, optionally filtered by status", so a
// compound index covers both the default listing and every status tab.
messageSchema.index({ status: 1, createdAt: -1 })
messageSchema.index({ createdAt: -1 })

export type MessageAttributes = InferSchemaType<typeof messageSchema>
export type MessageDocument = HydratedDocument<MessageAttributes>

export const Message = model('Message', messageSchema)

/** Shape sent to the admin panel — mirrors `AdminMessage` on the frontend. */
export function serializeMessage(doc: MessageDocument) {
  return {
    id: doc._id.toString(),
    name: doc.name,
    email: doc.email,
    subject: doc.subject,
    message: doc.message,
    status: doc.status as MessageStatus,
    createdAt: doc.createdAt.toISOString(),
    updatedAt: doc.updatedAt.toISOString(),
  }
}
