/**
 * An error that is safe to show a client, carrying the status code to send.
 *
 * Anything thrown that is *not* an ApiError is treated by the error handler as
 * an internal fault: logged in full, reported as a generic 500. That split
 * keeps stack traces and driver messages out of API responses by default.
 */
export class ApiError extends Error {
  readonly status: number
  readonly code: string
  readonly fieldErrors: Record<string, string> | undefined

  constructor(
    status: number,
    message: string,
    options: { code?: string; fieldErrors?: Record<string, string> } = {},
  ) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.code = options.code ?? 'error'
    this.fieldErrors = options.fieldErrors
  }

  static badRequest(message: string, fieldErrors?: Record<string, string>) {
    return new ApiError(400, message, { code: 'bad_request', fieldErrors })
  }

  static unauthorized(message = 'You need to sign in to do that.') {
    return new ApiError(401, message, { code: 'unauthorized' })
  }

  static notFound(message = 'Not found.') {
    return new ApiError(404, message, { code: 'not_found' })
  }

  static tooManyRequests(message = 'Too many requests. Please try again shortly.') {
    return new ApiError(429, message, { code: 'rate_limited' })
  }
}
