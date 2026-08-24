const absoluteFormatter = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
})

/** e.g. "27 Jul 2026, 14:32" — used wherever the exact time matters. */
export function formatAbsolute(iso: string): string {
  return absoluteFormatter.format(new Date(iso))
}

/**
 * Compact age for the inbox list: "just now", "14m", "3h", "2d", then a plain
 * date once a week has passed, since "37d" stops being meaningful.
 */
export function formatRelative(iso: string): string {
  const then = new Date(iso).getTime()
  const seconds = Math.max(0, Math.round((Date.now() - then) / 1000))

  if (seconds < 60) return 'just now'

  const minutes = Math.floor(seconds / 60)
  if (minutes < 60) return `${minutes}m ago`

  const hours = Math.floor(minutes / 60)
  if (hours < 24) return `${hours}h ago`

  const days = Math.floor(hours / 24)
  if (days < 7) return `${days}d ago`

  return absoluteFormatter.format(new Date(iso)).split(',')[0] ?? ''
}
