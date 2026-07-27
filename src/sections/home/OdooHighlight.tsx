import { motion } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'
import { Badge } from '../../components/Badge'
import { Button } from '../../components/Button'
import { odooModules } from '../../data/odoo'

const highlights = [
  'Certified Odoo implementation partner',
  'Industry experience that understands your business',
  'Exclusive discounts and flexible installment plans',
  'Dedicated to long-term partnerships',
  'Tailored solutions built around your workflows',
  'End-to-end guidance, from strategy through to support',
]

/** Home page highlight banner for the Odoo ERP partnership — the flagship offering. */
export function OdooHighlight() {
  return (
    <section className="bg-navy-50 py-24">
      <div className="container-page grid grid-cols-1 items-center gap-14 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="flex flex-col gap-6"
        >
          <Badge>Flagship Offering</Badge>
          <h2 className="text-3xl text-navy-950 sm:text-4xl">
            Your official Odoo ERP implementation partner
          </h2>
          <p className="text-lg text-navy-600">
            We help growing businesses replace spreadsheets and disconnected tools with a
            single, unified Odoo platform — covering sales, accounting, inventory, HR, and
            manufacturing in one system built around how your team actually works.
          </p>

          <ul className="flex flex-col gap-3">
            {highlights.map((item) => (
              <li key={item} className="flex items-start gap-3 text-navy-700">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-gold-600" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-col gap-4 pt-2 sm:flex-row">
            <Button to="/odoo-partnership" showArrow>
              Explore Odoo Partnership
            </Button>
            <Button to="/contact" variant="ghost">
              Talk to an Odoo Expert
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, delay: 0.15, ease: 'easeOut' }}
          className="grid grid-cols-2 gap-4"
        >
          {odooModules.slice(0, 6).map((module, index) => {
            const Icon = module.icon
            const isPlum = index % 2 === 1
            return (
              <div
                key={module.name}
                className="flex flex-col gap-3 rounded-2xl border border-navy-100 bg-white p-5 shadow-soft transition-all hover:-translate-y-1 hover:shadow-card"
              >
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-lg bg-navy-900 ${
                    isPlum ? 'text-plum-400' : 'text-gold-400'
                  }`}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <span className="text-sm font-bold text-navy-950">{module.name}</span>
              </div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
