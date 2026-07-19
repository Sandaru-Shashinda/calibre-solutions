import { motion } from 'framer-motion'
import { Button } from './Button'

interface CtaBandProps {
  title: string
  description: string
  primaryLabel?: string
  primaryTo?: string
  secondaryLabel?: string
  secondaryTo?: string
}

/** Reusable closing call-to-action band, used across multiple pages. */
export function CtaBand({
  title,
  description,
  primaryLabel = 'Start Your Project',
  primaryTo = '/contact',
  secondaryLabel = 'View Our Services',
  secondaryTo = '/services',
}: CtaBandProps) {
  return (
    <section className="relative overflow-hidden bg-navy-900 py-20">
      <div
        className="absolute -top-24 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-gold-500/10 blur-3xl"
        aria-hidden="true"
      />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="container-page relative flex flex-col items-center gap-6 text-center"
      >
        <h2 className="max-w-2xl text-3xl text-white sm:text-4xl">{title}</h2>
        <p className="max-w-xl text-lg text-navy-200">{description}</p>
        <div className="flex flex-col gap-4 pt-2 sm:flex-row">
          <Button to={primaryTo} size="lg" showArrow>
            {primaryLabel}
          </Button>
          <Button
            to={secondaryTo}
            size="lg"
            variant="ghost"
            className="border-white/20 text-white hover:border-white hover:bg-white/10"
          >
            {secondaryLabel}
          </Button>
        </div>
      </motion.div>
    </section>
  )
}
