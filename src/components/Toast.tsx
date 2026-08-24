import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, AlertTriangle, X } from 'lucide-react'

type ToastVariant = 'success' | 'error'

interface ToastProps {
  message: string
  visible: boolean
  onDismiss: () => void
  variant?: ToastVariant
}

const variantStyles: Record<ToastVariant, { icon: typeof CheckCircle2; iconClass: string }> = {
  success: { icon: CheckCircle2, iconClass: 'text-green-600' },
  error: { icon: AlertTriangle, iconClass: 'text-red-600' },
}

/** Minimal, self-contained toast — no external UI library required. */
export function Toast({ message, visible, onDismiss, variant = 'success' }: ToastProps) {
  const { icon: Icon, iconClass } = variantStyles[variant]

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          // An error needs to interrupt a screen reader; a success confirmation
          // can wait for a natural pause.
          role={variant === 'error' ? 'alert' : 'status'}
          aria-live={variant === 'error' ? 'assertive' : 'polite'}
          initial={{ opacity: 0, y: 20, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.96 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className="fixed bottom-6 right-6 z-[100] flex max-w-[calc(100vw-3rem)] items-center gap-3 rounded-xl border border-navy-100 bg-white px-5 py-4 shadow-lifted sm:max-w-md"
        >
          <Icon className={`h-5 w-5 shrink-0 ${iconClass}`} aria-hidden="true" />
          <p className="text-sm font-medium text-navy-900">{message}</p>
          <button
            type="button"
            onClick={onDismiss}
            aria-label="Dismiss notification"
            className="ml-2 rounded-md p-1 text-navy-400 hover:text-navy-700"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
