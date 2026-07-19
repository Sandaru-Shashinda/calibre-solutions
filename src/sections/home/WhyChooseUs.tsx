import { motion } from 'framer-motion'
import { whyChooseUs } from '../../data/whyChooseUs'
import { SectionHeading } from '../../components/SectionHeading'

/** Dark navy "Why Choose Us" section with white feature cards. */
export function WhyChooseUs() {
  return (
    <section className="relative overflow-hidden bg-navy-950 py-24">
      <div className="absolute inset-0 bg-grid-pattern bg-[size:44px_44px]" aria-hidden="true" />

      <div className="container-page relative flex flex-col gap-14">
        <SectionHeading
          eyebrow="Why Calibre"
          title="A team built to deliver, not just advise"
          description="We combine deep technical expertise with a genuinely collaborative process — so every solution we build is one your team can trust and grow with."
          dark
        />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {whyChooseUs.map((item, index) => {
            const Icon = item.icon
            const isPlum = index % 2 === 1
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: index * 0.06, ease: 'easeOut' }}
                className="group flex flex-col gap-4 rounded-2xl bg-white p-6 shadow-lifted transition-transform duration-300 hover:-translate-y-1"
              >
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl bg-navy-900 transition-colors ${
                    isPlum
                      ? 'text-plum-400 group-hover:bg-plum-500 group-hover:text-white'
                      : 'text-gold-400 group-hover:bg-gold-500 group-hover:text-navy-950'
                  }`}
                >
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-bold text-navy-950">{item.title}</h3>
                <p className="text-sm text-navy-600">{item.description}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
