export const MESSAGE_STATUSES = ['new', 'read', 'archived'] as const
export type MessageStatus = (typeof MESSAGE_STATUSES)[number]

/** A contact-form submission, as returned by `serializeMessage` on the server. */
export interface AdminMessage {
  id: string
  name: string
  email: string
  subject: string
  message: string
  status: MessageStatus
  createdAt: string
  updatedAt: string
}

export interface AdminAccount {
  id: string
  email: string
  name: string
  lastLoginAt: string | null
}

export interface MessageListPage {
  items: AdminMessage[]
  page: number
  limit: number
  total: number
  totalPages: number
  /** Count of `new` messages across the whole collection, not just this page. */
  unread: number
}

export interface MessageListParams {
  status: MessageStatus | 'all'
  search: string
  page: number
}
