import { motion } from 'framer-motion'
import { stats } from '../../data/stats'
import { AnimatedCounter } from '../../components/AnimatedCounter'

/** Slim stats band showing key company metrics with animated counters. */
export function StatsBand() {
  return (
    <section className="border-y border-navy-100 bg-white py-16">
      <div className="container-page grid grid-cols-2 gap-8 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: index * 0.08, ease: 'easeOut' }}
            className="flex flex-col items-center gap-1 text-center"
          >
            <span className="text-4xl font-display font-extrabold text-navy-950 sm:text-5xl">
              <AnimatedCounter value={stat.value} suffix={stat.suffix} />
            </span>
            <span className="text-sm font-medium text-navy-500">{stat.label}</span>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
