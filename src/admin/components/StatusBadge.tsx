import type { MessageStatus } from '../types'

const styles: Record<MessageStatus, { label: string; className: string }> = {
  new: { label: 'New', className: 'bg-gold-100 text-gold-800' },
  read: { label: 'Read', className: 'bg-navy-100 text-navy-700' },
  archived: { label: 'Archived', className: 'bg-plum-100 text-plum-700' },
}

export function StatusBadge({ status }: { status: MessageStatus }) {
  const { label, className } = styles[status]

  return (
    <span
      className={`inline-flex shrink-0 items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${className}`}
    >
      {label}
    </span>
  )
}
