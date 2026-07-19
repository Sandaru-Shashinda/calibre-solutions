import type { ReactNode } from 'react'

interface BadgeProps {
  children: ReactNode
  className?: string
}

/** Small pill label — used for eyebrows, tags, and the "Official Odoo Partner" badge. */
export function Badge({ children, className = '' }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border border-gold-500/30 bg-gold-50 px-3 py-1 text-xs font-semibold text-gold-700 ${className}`}
    >
      {children}
    </span>
  )
}
