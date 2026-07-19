import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, X } from 'lucide-react'

interface ToastProps {
  message: string
  visible: boolean
  onDismiss: () => void
}

/** Minimal, self-contained success toast — no external UI library required. */
export function Toast({ message, visible, onDismiss }: ToastProps) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-live="polite"
          initial={{ opacity: 0, y: 20, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.96 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className="fixed bottom-6 right-6 z-[100] flex items-center gap-3 rounded-xl border border-navy-100 bg-white px-5 py-4 shadow-lifted"
        >
          <CheckCircle2 className="h-5 w-5 shrink-0 text-green-600" aria-hidden="true" />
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
