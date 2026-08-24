import { z } from 'zod'
import { MESSAGE_STATUSES } from '../models/Message.js'

/**
 * The same rule set as `src/lib/validateContactForm.ts` on the frontend, with
 * the same wording. The client copy exists for instant feedback; this one is
 * the actual gate, because anything can POST to the API directly.
 */
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const trimmed = (schema: z.ZodString) => z.string().transform((value) => value.trim()).pipe(schema)

export const contactMessageSchema = z.object({
  name: trimmed(
    z
      .string()
      .min(1, 'Please enter your name.')
      .min(2, 'Name must be at least 2 characters.')
      .max(120, 'Name must be under 120 characters.'),
  ),
  email: trimmed(
    z
      .string()
      .min(1, 'Please enter your email address.')
      .regex(EMAIL_PATTERN, 'Please enter a valid email address.')
      .max(254, 'Email address is too long.'),
  ),
  subject: trimmed(
    z
      .string()
      .min(1, 'Please enter a subject.')
      .max(200, 'Subject must be under 200 characters.'),
  ),
  message: trimmed(
    z
      .string()
      .min(1, 'Please enter a message.')
      .min(10, 'Message must be at least 10 characters.')
      .max(5000, 'Message must be under 5,000 characters.'),
  ),
})

export type ContactMessageInput = z.infer<typeof contactMessageSchema>

export const loginSchema = z.object({
  email: trimmed(z.string().min(1, 'Please enter your email address.')),
  password: z.string().min(1, 'Please enter your password.'),
})

export const updateMessageSchema = z.object({
  status: z.enum(MESSAGE_STATUSES),
})

export const listMessagesQuerySchema = z.object({
  // 'all' is the explicit opt-out; omitting the param means the same thing.
  status: z.enum([...MESSAGE_STATUSES, 'all']).default('all'),
  search: z.string().trim().max(120).default(''),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
})

export type ListMessagesQuery = z.infer<typeof listMessagesQuerySchema>
