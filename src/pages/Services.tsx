import { motion } from 'framer-motion'
import { services } from '../data/services'
import { PageHero } from '../components/PageHero'
import { PageMeta } from '../components/PageMeta'
import { CtaBand } from '../components/CtaBand'
import { Button } from '../components/Button'
import { Badge } from '../components/Badge'

export default function Services() {
  return (
    <>
      <PageMeta
        title="Services — Calibre Software Solutions"
        description="Explore Calibre Software Solutions' full range of services, from enterprise software and web development to mobile apps and flagship Odoo ERP delivery."
      />

      <PageHero
        eyebrow="Our Services"
        title="Every discipline your software needs, in one partner"
        description="We combine strategy, design, and engineering to deliver software that solves real business problems — with Odoo ERP as our flagship, deepest area of expertise."
      />

      <section className="bg-white py-24">
        <div className="container-page flex flex-col gap-10">
          {services.map((service) => {
            const Icon = service.icon

            return (
              <motion.article
                key={service.slug}
                id={service.slug}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
                className={`scroll-mt-24 grid grid-cols-1 items-center gap-8 rounded-3xl border p-8 sm:p-10 lg:grid-cols-[auto,1fr] ${
                  service.flagship
                    ? 'border-gold-300 bg-gradient-to-br from-gold-50 to-white'
                    : 'border-navy-100 bg-white'
                }`}
              >
                <div
                  className={`flex h-16 w-16 items-center justify-center rounded-2xl ${
                    service.flagship ? 'bg-navy-900 text-gold-400' : 'bg-navy-50 text-navy-800'
                  }`}
                >
                  <Icon className="h-8 w-8" aria-hidden="true" />
                </div>

                <div className="flex flex-col gap-3">
                  <div className="flex flex-wrap items-center gap-3">
                    <h2 className="text-2xl text-navy-950">{service.title}</h2>
                    {service.flagship && <Badge>Flagship Offering</Badge>}
                  </div>
                  <p className="text-navy-600">{service.longDescription}</p>
                  {service.flagship && (
                    <div className="pt-2">
                      <Button to="/odoo-partnership" variant="secondary" size="md" showArrow>
                        See the Odoo Partnership page
                      </Button>
                    </div>
                  )}
                </div>
              </motion.article>
            )
          })}
        </div>
      </section>

      <section className="bg-navy-50 py-20">
        <div className="container-page flex flex-col items-center gap-6 text-center">
          <h2 className="max-w-xl text-2xl text-navy-950 sm:text-3xl">
            Not sure which service fits your project?
          </h2>
          <p className="max-w-lg text-navy-600">
            Tell us what you're trying to solve and we'll recommend the right approach —
            no obligation, no generic sales pitch.
          </p>
          <Button to="/contact" showArrow>
            Talk to Our Experts for Free
          </Button>
        </div>
      </section>

      <CtaBand
        title="Curious about our flagship Odoo practice?"
        description="See how we implement, customize, and support Odoo ERP for growing businesses."
        primaryLabel="Explore Odoo Partnership"
        primaryTo="/odoo-partnership"
        secondaryLabel="Contact Us"
        secondaryTo="/contact"
      />
    </>
  )
}
