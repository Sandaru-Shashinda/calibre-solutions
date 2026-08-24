import type { RequestHandler } from 'express'
import type { ZodType } from 'zod'
import { ApiError } from '../lib/ApiError.js'

/** Flattens Zod issues into the `{ field: message }` shape the UI renders. */
export function toFieldErrors(issues: { path: PropertyKey[]; message: string }[]) {
  const fieldErrors: Record<string, string> = {}

  for (const issue of issues) {
    const field = issue.path.join('.')
    // Keep the first issue per field: it is the most specific one, and the UI
    // only has room for a single message under each input.
    if (field && !fieldErrors[field]) fieldErrors[field] = issue.message
  }

  return fieldErrors
}

/**
 * Replaces `req.body` with the parsed, stripped result of a Zod schema, so
 * handlers only ever see fields the schema declares — an extra key in the
 * request body can never reach a mongoose write.
 */
export function validateBody<T>(schema: ZodType<T>): RequestHandler {
  return (req, _res, next) => {
    const result = schema.safeParse(req.body)

    if (!result.success) {
      next(ApiError.badRequest('Please correct the highlighted fields.', toFieldErrors(result.error.issues)))
      return
    }

    req.body = result.data
    next()
  }
}
