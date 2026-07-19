import type { ReactNode } from 'react'
import { motion } from 'framer-motion'

interface PageHeroProps {
  eyebrow?: string
  title: string
  description?: string
  children?: ReactNode
}

/** Compact dark hero banner used at the top of interior pages (About, Services, Odoo, Contact). */
export function PageHero({ eyebrow, title, description, children }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-navy-950 py-20 sm:py-24">
      <div className="absolute inset-0 bg-grid-pattern bg-[size:44px_44px]" aria-hidden="true" />
      <div
        className="absolute -top-32 right-0 h-96 w-96 rounded-full bg-gold-500/10 blur-3xl"
        aria-hidden="true"
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="container-page relative flex flex-col items-center gap-5 text-center"
      >
        {eyebrow && (
          <span className="text-xs font-bold uppercase tracking-widest text-gold-400">{eyebrow}</span>
        )}
        <h1 className="max-w-3xl text-4xl text-white sm:text-5xl">{title}</h1>
        {description && <p className="max-w-2xl text-lg text-navy-200">{description}</p>}
        {children}
      </motion.div>
    </section>
  )
}
