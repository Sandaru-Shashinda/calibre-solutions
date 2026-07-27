import { motion } from 'framer-motion'
import { industryExperience } from '../../data/experience'
import { AnimatedCounter } from '../../components/AnimatedCounter'

/**
 * Band showcasing the team's combined years of experience per business area —
 * replaces generic vanity metrics with the depth clients actually ask about.
 */
export function ExperienceBand() {
  return (
    <section className="border-y border-navy-100 bg-white py-16">
      <div className="container-page flex flex-col gap-12">
        <div className="flex flex-col items-center gap-3 text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-gold-600">
            Combined Industry Experience
          </span>
          <h2 className="max-w-2xl text-2xl text-navy-950 sm:text-3xl">
            Decades of hands-on experience across the functions your business runs on
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-6">
          {industryExperience.map((item, index) => (
            <motion.div
              key={item.area}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: index * 0.08, ease: 'easeOut' }}
              className="flex flex-col items-center gap-1.5 text-center"
            >
              <span className="font-display text-4xl font-extrabold text-navy-950 sm:text-5xl">
                <AnimatedCounter value={item.years} suffix="+" />
              </span>
              <span className="text-xs font-semibold uppercase tracking-wide text-gold-600">
                Years in
              </span>
              <span className="text-sm font-bold text-navy-800">{item.area}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
