import { useEffect, useRef } from 'react'
import { Archive, Inbox, Loader2, Mail, Trash2, X } from 'lucide-react'
import { StatusBadge } from './StatusBadge'
import { formatAbsolute } from '../lib/formatDate'
import type { AdminMessage, MessageStatus } from '../types'

interface MessageDetailProps {
  message: AdminMessage
  busy: boolean
  onClose: () => void
  onSetStatus: (status: MessageStatus) => void
  onDelete: () => void
}

/**
 * Slide-over panel showing one message in full.
 *
 * Full-width on mobile and a fixed rail on desktop, so there is one
 * implementation rather than a modal and a split-pane that can disagree.
 */
export function MessageDetail({ message, busy, onClose, onSetStatus, onDelete }: MessageDetailProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  // Escape closes the panel, and focus moves into it on open so a keyboard user
  // isn't left tabbing through the list behind the overlay.
  useEffect(() => {
    closeButtonRef.current?.focus()

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') onClose()
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  const replyHref = `mailto:${message.email}?subject=${encodeURIComponent(`Re: ${message.subject}`)}`

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <button
        type="button"
        className="absolute inset-0 bg-navy-950/40"
        onClick={onClose}
        aria-label="Close message"
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-label={`Message from ${message.name}`}
        className="relative flex h-full w-full max-w-xl flex-col bg-white shadow-lifted"
      >
        <header className="flex items-start gap-3 border-b border-navy-100 p-5">
          <div className="min-w-0 flex-1">
            <div className="mb-2 flex items-center gap-2">
              <StatusBadge status={message.status} />
              <span className="text-xs text-navy-500">{formatAbsolute(message.createdAt)}</span>
            </div>
            <h2 className="font-display text-lg font-bold leading-snug text-navy-900">
              {message.subject}
            </h2>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            className="rounded-md p-1.5 text-navy-400 transition-colors hover:bg-navy-50 hover:text-navy-700"
            aria-label="Close message"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </header>

        <div className="min-h-0 flex-1 overflow-y-auto p-5">
          <dl className="mb-6 grid grid-cols-[auto,1fr] gap-x-4 gap-y-2 text-sm">
            <dt className="font-semibold text-navy-500">From</dt>
            <dd className="min-w-0 break-words text-navy-900">{message.name}</dd>

            <dt className="font-semibold text-navy-500">Email</dt>
            <dd className="min-w-0 break-words">
              <a
                href={replyHref}
                className="font-medium text-gold-600 underline underline-offset-2 hover:text-gold-700"
              >
                {message.email}
              </a>
            </dd>
          </dl>

          {/* The message is stored exactly as typed, so the visitor's own line
              breaks are preserved rather than collapsed into one paragraph. */}
          <p className="whitespace-pre-wrap break-words text-sm leading-relaxed text-navy-800">
            {message.message}
          </p>
        </div>

        <footer className="flex flex-wrap items-center gap-2 border-t border-navy-100 bg-navy-50 p-4">
          <a
            href={replyHref}
            className="inline-flex items-center gap-2 rounded-lg bg-navy-900 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-navy-800"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            Reply
          </a>

          {message.status === 'archived' ? (
            <ActionButton onClick={() => onSetStatus('read')} disabled={busy} icon={Inbox}>
              Restore
            </ActionButton>
          ) : (
            <ActionButton onClick={() => onSetStatus('archived')} disabled={busy} icon={Archive}>
              Archive
            </ActionButton>
          )}

          {message.status === 'read' && (
            <ActionButton onClick={() => onSetStatus('new')} disabled={busy} icon={Inbox}>
              Mark unread
            </ActionButton>
          )}

          <ActionButton
            onClick={onDelete}
            disabled={busy}
            icon={Trash2}
            className="ml-auto text-red-600 hover:bg-red-50 hover:text-red-700"
          >
            Delete
          </ActionButton>

          {busy && <Loader2 className="h-4 w-4 animate-spin text-navy-400" aria-label="Working" />}
        </footer>
      </aside>
    </div>
  )
}

function ActionButton({
  onClick,
  disabled,
  icon: Icon,
  children,
  className = '',
}: {
  onClick: () => void
  disabled: boolean
  icon: typeof Archive
  children: React.ReactNode
  className?: string
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex items-center gap-2 rounded-lg border border-navy-200 bg-white px-4 py-2 text-sm font-semibold text-navy-700 transition-colors hover:bg-navy-100 disabled:opacity-50 ${className}`}
    >
      <Icon className="h-4 w-4" aria-hidden="true" />
      {children}
    </button>
  )
}
