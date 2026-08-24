import type { ErrorRequestHandler, RequestHandler } from 'express'
import { ApiError } from '../lib/ApiError.js'
import { isProduction } from '../config/env.js'

export const notFoundHandler: RequestHandler = (req, res) => {
  res.status(404).json({
    error: { code: 'not_found', message: `No route for ${req.method} ${req.path}` },
  })
}

/**
 * Single exit point for every failure. Express 5 forwards rejected promises
 * here automatically, so handlers can stay `async` without try/catch.
 *
 * Only `ApiError` messages are echoed back; anything else is logged in full
 * and reported as a generic 500, so a driver message or stack trace never
 * reaches the browser.
 */
export const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  if (err instanceof ApiError) {
    res.status(err.status).json({
      error: {
        code: err.code,
        message: err.message,
        ...(err.fieldErrors ? { fieldErrors: err.fieldErrors } : {}),
      },
    })
    return
  }

  // Malformed JSON from body-parser — a client fault, not a server one.
  if (err instanceof SyntaxError && 'body' in err) {
    res.status(400).json({ error: { code: 'invalid_json', message: 'Request body is not valid JSON.' } })
    return
  }

  console.error('[error]', err)

  res.status(500).json({
    error: {
      code: 'internal_error',
      message: 'Something went wrong on our end. Please try again.',
      ...(isProduction ? {} : { detail: err instanceof Error ? err.message : String(err) }),
    },
  })
}
