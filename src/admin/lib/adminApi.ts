import { apiDelete, apiGet, apiPatch, apiPost } from '../../lib/apiClient'
import type { AdminAccount, AdminMessage, MessageListPage, MessageListParams, MessageStatus } from '../types'

/**
 * Every admin call the panel makes, in one place. Adding a feature means adding
 * a function here and a route under `/api/admin` on the server — the auth
 * cookie is handled by the browser, so nothing else needs wiring.
 */

export function login(email: string, password: string): Promise<{ admin: AdminAccount }> {
  return apiPost('/auth/login', { email, password })
}

export function logout(): Promise<{ ok: boolean }> {
  return apiPost('/auth/logout')
}

/** Returns `{ admin: null }` rather than failing when there is no session. */
export function fetchSession(): Promise<{ admin: AdminAccount | null }> {
  return apiGet('/auth/me')
}

export function listMessages({ status, search, page }: MessageListParams): Promise<MessageListPage> {
  const query = new URLSearchParams({ status, page: String(page) })
  if (search.trim()) query.set('search', search.trim())

  return apiGet(`/admin/messages?${query.toString()}`)
}

export function updateMessageStatus(id: string, status: MessageStatus): Promise<{ message: AdminMessage }> {
  return apiPatch(`/admin/messages/${id}`, { status })
}

export function deleteMessage(id: string): Promise<{ ok: boolean; id: string }> {
  return apiDelete(`/admin/messages/${id}`)
}
