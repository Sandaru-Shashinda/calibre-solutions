/**
 * Thin fetch wrapper shared by the public contact form and the admin panel.
 *
 * Requests always go to a relative `/api/...` path, never an absolute URL: the
 * Vite dev proxy and nginx both map that path to the Express server, so the
 * browser stays on one origin and the httpOnly session cookie travels with
 * every admin request without any CORS or token plumbing.
 */

/** Error shape the API returns for every non-2xx response. */
interface ApiErrorBody {
  error?: {
    code?: string
    message?: string
    fieldErrors?: Record<string, string>
  }
}

export class ApiRequestError extends Error {
  /** HTTP status, or 0 when the request never reached the server at all. */
  readonly status: number
  readonly code: string
  readonly fieldErrors: Record<string, string> | undefined

  constructor(
    status: number,
    message: string,
    options: { code?: string; fieldErrors?: Record<string, string> } = {},
  ) {
    super(message)
    this.name = 'ApiRequestError'
    this.status = status
    this.code = options.code ?? 'error'
    this.fieldErrors = options.fieldErrors
  }

  /**
   * True when the server was unreachable — offline, DNS failure, API down.
   * This is what the contact form keys its `mailto:` fallback off, so a visitor
   * can still get a message through while the backend is having a bad day.
   */
  get isNetworkError(): boolean {
    return this.status === 0
  }

  get isUnauthorized(): boolean {
    return this.status === 401
  }
}

export async function apiRequest<T>(path: string, init: RequestInit = {}): Promise<T> {
  let response: Response

  try {
    response = await fetch(`/api${path}`, {
      ...init,
      // Send and accept the session cookie. Same-origin already implies this,
      // but it is explicit so a future cross-origin deployment still works.
      credentials: 'include',
      headers: {
        Accept: 'application/json',
        ...(init.body ? { 'Content-Type': 'application/json' } : {}),
        ...init.headers,
      },
    })
  } catch {
    throw new ApiRequestError(0, 'Could not reach the server.', { code: 'network_error' })
  }

  if (response.status === 204) return undefined as T

  // A proxy misconfiguration or a crashed API can return HTML where JSON is
  // expected; treat an unparseable body as an empty one rather than throwing a
  // SyntaxError that says nothing useful.
  const body = (await response.json().catch(() => ({}))) as T & ApiErrorBody

  if (!response.ok) {
    throw new ApiRequestError(
      response.status,
      body.error?.message ?? 'Something went wrong. Please try again.',
      { code: body.error?.code, fieldErrors: body.error?.fieldErrors },
    )
  }

  return body as T
}

export function apiGet<T>(path: string): Promise<T> {
  return apiRequest<T>(path)
}

export function apiPost<T>(path: string, body?: unknown): Promise<T> {
  return apiRequest<T>(path, {
    method: 'POST',
    ...(body === undefined ? {} : { body: JSON.stringify(body) }),
  })
}

export function apiPatch<T>(path: string, body: unknown): Promise<T> {
  return apiRequest<T>(path, { method: 'PATCH', body: JSON.stringify(body) })
}

export function apiDelete<T>(path: string): Promise<T> {
  return apiRequest<T>(path, { method: 'DELETE' })
}
