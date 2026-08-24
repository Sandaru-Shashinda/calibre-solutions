import { useCallback, useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, Inbox, Loader2, RefreshCw, Search } from 'lucide-react'
import { PageMeta } from '../../components/PageMeta'
import { ApiRequestError } from '../../lib/apiClient'
import { StatusBadge } from '../components/StatusBadge'
import { MessageDetail } from '../components/MessageDetail'
import * as adminApi from '../lib/adminApi'
import { useMessages } from '../lib/useMessages'
import { useAdminAuth } from '../lib/authContext'
import { formatRelative } from '../lib/formatDate'
import type { AdminMessage, MessageStatus } from '../types'

type StatusFilter = MessageStatus | 'all'

const filters: { value: StatusFilter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'new', label: 'New' },
  { value: 'read', label: 'Read' },
  { value: 'archived', label: 'Archived' },
]

export default function AdminMessages() {
  const { handleExpiredSession } = useAdminAuth()

  const [status, setStatus] = useState<StatusFilter>('all')
  const [searchInput, setSearchInput] = useState('')
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)

  const [selected, setSelected] = useState<AdminMessage | null>(null)
  const [mutating, setMutating] = useState(false)
  const [actionError, setActionError] = useState('')

  const { data, loading, error, refresh } = useMessages({ status, search, page })

  // Debounced so typing a search term doesn't fire a request per keystroke.
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setSearch(searchInput)
      setPage(1)
    }, 350)

    return () => window.clearTimeout(timer)
  }, [searchInput])

  /** Shared error handling for the three mutations below. */
  const runMutation = useCallback(
    async (action: () => Promise<void>) => {
      setMutating(true)
      setActionError('')

      try {
        await action()
        refresh()
      } catch (caught) {
        if (caught instanceof ApiRequestError && caught.isUnauthorized) {
          handleExpiredSession()
          return
        }
        setActionError(caught instanceof ApiRequestError ? caught.message : 'That action failed.')
      } finally {
        setMutating(false)
      }
    },
    [refresh, handleExpiredSession],
  )

  function openMessage(message: AdminMessage) {
    setSelected(message)

    // Opening a message is what "read" means, so the status follows the action
    // rather than needing a separate button.
    if (message.status === 'new') {
      void runMutation(async () => {
        const { message: updated } = await adminApi.updateMessageStatus(message.id, 'read')
        setSelected(updated)
      })
    }
  }

  function changeStatus(id: string, next: MessageStatus) {
    void runMutation(async () => {
      const { message: updated } = await adminApi.updateMessageStatus(id, next)
      setSelected(updated)
    })
  }

  function removeMessage(id: string) {
    // A hard delete with no undo, so it gets a confirmation. Archiving is the
    // reversible option and is one click away in the same panel.
    const confirmed = window.confirm(
      'Delete this message permanently? Archive it instead if you might need it later.',
    )
    if (!confirmed) return

    void runMutation(async () => {
      await adminApi.deleteMessage(id)
      setSelected(null)
    })
  }

  function changeFilter(next: StatusFilter) {
    setStatus(next)
    setPage(1)
  }

  const messages = data?.items ?? []
  const showEmptyState = !loading && messages.length === 0 && !error

  return (
    <>
      <PageMeta title="Messages — Calibre Admin" description="Contact form submissions." />

      <div className="mx-auto flex max-w-5xl flex-col gap-6">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl font-bold text-navy-900">Messages</h1>
            <p className="mt-1 text-sm text-navy-500">
              {data
                ? `${data.total} ${data.total === 1 ? 'message' : 'messages'}${
                    data.unread > 0 ? ` · ${data.unread} new` : ''
                  }`
                : 'Loading…'}
            </p>
          </div>

          <button
            type="button"
            onClick={refresh}
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-lg border border-navy-200 bg-white px-4 py-2 text-sm font-semibold text-navy-700 transition-colors hover:bg-navy-100 disabled:opacity-60"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} aria-hidden="true" />
            Refresh
          </button>
        </header>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-1 rounded-lg bg-white p-1 shadow-soft" role="tablist">
            {filters.map((filter) => (
              <button
                key={filter.value}
                type="button"
                role="tab"
                aria-selected={status === filter.value}
                onClick={() => changeFilter(filter.value)}
                className={`rounded-md px-3.5 py-1.5 text-sm font-semibold transition-colors ${
                  status === filter.value
                    ? 'bg-navy-900 text-white'
                    : 'text-navy-600 hover:bg-navy-100'
                }`}
              >
                {filter.label}
                {filter.value === 'new' && data && data.unread > 0 && (
                  <span className="ml-1.5 rounded-full bg-gold-500 px-1.5 py-0.5 text-xs font-bold text-navy-950">
                    {data.unread}
                  </span>
                )}
              </button>
            ))}
          </div>

          <div className="relative sm:w-72">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-navy-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchInput}
              onChange={(event) => setSearchInput(event.target.value)}
              placeholder="Search name, email, subject…"
              aria-label="Search messages"
              className="w-full rounded-lg border border-navy-200 bg-white py-2.5 pl-9 pr-3 text-sm text-navy-900 placeholder:text-navy-400 focus:border-navy-400 focus-visible:ring-2 focus-visible:ring-gold-500"
            />
          </div>
        </div>

        {(error || actionError) && (
          <p role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
            {error || actionError}
          </p>
        )}

        {loading && !data ? (
          <div className="flex items-center justify-center rounded-xl bg-white py-16 shadow-soft">
            <Loader2 className="h-6 w-6 animate-spin text-navy-400" aria-label="Loading messages" />
          </div>
        ) : showEmptyState ? (
          <div className="flex flex-col items-center gap-2 rounded-xl bg-white px-6 py-16 text-center shadow-soft">
            <Inbox className="h-8 w-8 text-navy-300" aria-hidden="true" />
            <p className="font-semibold text-navy-800">No messages here</p>
            <p className="text-sm text-navy-500">
              {search || status !== 'all'
                ? 'Try a different filter or search term.'
                : 'Submissions from the contact form will appear here.'}
            </p>
          </div>
        ) : (
          <ul className="flex flex-col gap-2">
            {messages.map((message) => (
              <li key={message.id}>
                <button
                  type="button"
                  onClick={() => openMessage(message)}
                  className={`flex w-full flex-col gap-1.5 rounded-xl border-l-4 bg-white p-4 text-left shadow-soft transition-shadow hover:shadow-card ${
                    message.status === 'new' ? 'border-l-gold-500' : 'border-l-transparent'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <span
                      className={`min-w-0 truncate text-sm ${
                        message.status === 'new'
                          ? 'font-bold text-navy-900'
                          : 'font-semibold text-navy-700'
                      }`}
                    >
                      {message.name}
                      <span className="ml-2 font-normal text-navy-400">{message.email}</span>
                    </span>
                    <span className="shrink-0 text-xs text-navy-400">
                      {formatRelative(message.createdAt)}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <StatusBadge status={message.status} />
                    <span className="min-w-0 truncate text-sm font-medium text-navy-800">
                      {message.subject}
                    </span>
                  </div>

                  <p className="line-clamp-1 text-sm text-navy-500">{message.message}</p>
                </button>
              </li>
            ))}
          </ul>
        )}

        {data && data.totalPages > 1 && (
          <nav className="flex items-center justify-between gap-4" aria-label="Pagination">
            <p className="text-sm text-navy-500">
              Page {data.page} of {data.totalPages}
            </p>
            <div className="flex gap-2">
              <PageButton
                onClick={() => setPage((current) => Math.max(1, current - 1))}
                disabled={data.page <= 1 || loading}
                label="Previous page"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                Previous
              </PageButton>
              <PageButton
                onClick={() => setPage((current) => current + 1)}
                disabled={data.page >= data.totalPages || loading}
                label="Next page"
              >
                Next
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </PageButton>
            </div>
          </nav>
        )}
      </div>

      {selected && (
        <MessageDetail
          message={selected}
          busy={mutating}
          onClose={() => setSelected(null)}
          onSetStatus={(next) => changeStatus(selected.id, next)}
          onDelete={() => removeMessage(selected.id)}
        />
      )}
    </>
  )
}

function PageButton({
  onClick,
  disabled,
  label,
  children,
}: {
  onClick: () => void
  disabled: boolean
  label: string
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      className="inline-flex items-center gap-1 rounded-lg border border-navy-200 bg-white px-3 py-2 text-sm font-semibold text-navy-700 transition-colors hover:bg-navy-100 disabled:opacity-40"
    >
      {children}
    </button>
  )
}
