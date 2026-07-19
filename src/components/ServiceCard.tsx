import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Service } from '../types'

interface ServiceCardProps {
  service: Service
  index?: number
}

/** Card used for each service on the Home and Services pages. */
export function ServiceCard({ service, index = 0 }: ServiceCardProps) {
  const Icon = service.icon

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: index * 0.06, ease: 'easeOut' }}
    >
      <Link
        to={`/services#${service.slug}`}
        className={`group relative flex h-full flex-col gap-4 rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lifted ${
          service.flagship
            ? 'border-gold-300 bg-gradient-to-br from-gold-50 to-white shadow-card'
            : 'border-navy-100 bg-white shadow-soft hover:border-navy-200'
        }`}
      >
        {service.flagship && (
          <span className="absolute -top-3 right-5 rounded-full bg-gold-500 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-navy-950 shadow-soft">
            Flagship
          </span>
        )}

        <div
          className={`flex h-12 w-12 items-center justify-center rounded-xl ${
            service.flagship ? 'bg-navy-900 text-gold-400' : 'bg-navy-50 text-navy-800'
          }`}
        >
          <Icon className="h-6 w-6" aria-hidden="true" />
        </div>

        <div className="flex-1">
          <h3 className="text-lg font-bold text-navy-950">{service.title}</h3>
          <p className="mt-2 text-sm text-navy-600">{service.description}</p>
        </div>

        <span className="inline-flex items-center gap-1 text-sm font-semibold text-navy-800">
          Learn more
          <ArrowUpRight
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </span>
      </Link>
    </motion.div>
  )
}
