import { motion } from 'framer-motion'

interface SectionHeadingProps {
  eyebrow?: string
  title: string
  description?: string
  align?: 'left' | 'center'
  dark?: boolean
}

/**
 * Standardized heading block used at the top of every page section —
 * keeps eyebrow / title / description spacing and typography consistent.
 */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
  dark = false,
}: SectionHeadingProps) {
  const alignment = align === 'center' ? 'text-center items-center mx-auto' : 'text-left items-start'

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`flex flex-col gap-4 max-w-2xl ${alignment}`}
    >
      {eyebrow && (
        <span
          className={`text-xs font-bold uppercase tracking-widest ${
            dark ? 'text-gold-400' : 'text-gold-600'
          }`}
        >
          {eyebrow}
        </span>
      )}
      <h2 className={`text-3xl sm:text-4xl ${dark ? 'text-white' : 'text-navy-950'}`}>
        {title}
      </h2>
      {description && (
        <p className={`text-lg ${dark ? 'text-navy-200' : 'text-navy-600'}`}>{description}</p>
      )}
    </motion.div>
  )
}
