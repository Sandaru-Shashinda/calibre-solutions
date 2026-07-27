import { motion } from 'framer-motion'
import { ShieldCheck, CheckCircle2, Briefcase, Wallet, Handshake, Lightbulb } from 'lucide-react'
import { PageHero } from '../components/PageHero'
import { PageMeta } from '../components/PageMeta'
import { SectionHeading } from '../components/SectionHeading'
import { CtaBand } from '../components/CtaBand'
import { Badge } from '../components/Badge'
import {
  odooModules,
  odooProcess,
  odooIndustries,
  odooServiceOfferings,
  odooKeyFeatures,
} from '../data/odoo'
import { industryExperience } from '../data/experience'

/** The four pillars of the Odoo partnership offer, each with a lead-in, proof points, and a close. */
const partnershipPillars = [
  {
    title: 'Industry Knowledge that gives you an advantage',
    icon: Briefcase,
    items: industryExperience.map((item) => `${item.years}+ Years in ${item.area}`),
    outro:
      'We understand your processes, terminology and business challenges — making requirement gathering faster, smoother and more accurate.',
  },
  {
    title: 'Business Friendly Pricing',
    icon: Wallet,
    intro: 'Launching your ERP journey should not strain your budget.',
    items: [
      '1 Year Free Annual Software Maintenance',
      'Exclusive Launch Discounts',
      'Flexible instalment-based pricing',
      'Transparent Pricing with no hidden costs',
    ],
    outro: 'Invest in growth today while paying at a pace that works for your business.',
  },
  {
    title: 'Your Success is our Priority',
    icon: Handshake,
    intro: 'We build long-term partnerships that go beyond go-live.',
    items: [
      'Long-term Partnership',
      'Dedicated Support',
      'Fast Response Times',
      'Continuous Improvements',
      'Proactive Communication',
    ],
    outro:
      'Your success is our success, and we are committed to helping your business grow every step of the way.',
  },
  {
    title: 'You Imagine It, We Build It',
    icon: Lightbulb,
    intro:
      'No two businesses operate the same way. That\'s why we create solutions tailored specifically to your workflows.',
    items: [
      'Odoo ERP Customization',
      'Business Process Consulting',
      'Custom Development',
      'Third Party Integrations',
      'Reports & Dashboards',
    ],
    outro: 'Let\'s build an ERP solution that works the way your business does.',
  },
]

export default function OdooPartnership() {
  return (
    <>
      <PageMeta
        title="Odoo Partnership — Calibre Software Solutions"
        description="Calibre Software Solutions is an official Odoo implementation partner, delivering ERP implementation, customization, migration, and support across CRM, Accounting, Inventory, HR, Sales, Manufacturing, and eCommerce."
      />

      <PageHero eyebrow="Flagship Offering" title="Your official Odoo ERP partner, end to end" description="Odoo is the world's most flexible open-source ERP suite. We implement, customize, and support it so your business runs on one connected platform — not a patchwork of disconnected tools.">
        <div className="mt-2">
          <Badge className="border-gold-500/40 bg-white/5 text-gold-400 backdrop-blur">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            Official Odoo Partner
          </Badge>
        </div>
      </PageHero>

      {/* What is Odoo */}
      <section className="bg-white py-24">
        <div className="container-page grid grid-cols-1 gap-14 lg:grid-cols-2 lg:items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="flex flex-col gap-5"
          >
            <span className="text-xs font-bold uppercase tracking-widest text-gold-600">
              What is Odoo?
            </span>
            <h2 className="text-3xl text-navy-950 sm:text-4xl">
              One open, modular ERP platform for your entire business
            </h2>
            <p className="text-navy-600">
              Odoo is an all-in-one suite of business applications — CRM, accounting,
              inventory, HR, sales, manufacturing, and eCommerce — that share a single
              database. Instead of stitching together separate tools, Odoo gives every
              department a connected view of the same real-time data.
            </p>
            <p className="text-navy-600">
              Its open, modular architecture means you only deploy the apps you need today,
              and add more as you grow, without the disruptive replatforming that legacy
              ERPs demand.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
            className="grid grid-cols-2 gap-4 sm:grid-cols-3"
          >
            {odooModules.slice(0, 6).map((module) => {
              const Icon = module.icon
              return (
                <div
                  key={module.name}
                  className="flex flex-col items-center gap-2 rounded-2xl border border-navy-100 bg-navy-50 p-5 text-center transition-all hover:-translate-y-1 hover:border-gold-300 hover:bg-white hover:shadow-card"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-navy-900 text-gold-400">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="text-sm font-bold text-navy-950">{module.name}</span>
                </div>
              )
            })}
          </motion.div>
        </div>
      </section>

      {/* Key platform features */}
      <section className="bg-white pb-24">
        <div className="container-page flex flex-col gap-14">
          <SectionHeading
            eyebrow="Platform Strengths"
            title="Why Odoo outperforms a patchwork of point solutions"
          />
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {odooKeyFeatures.map((feature, index) => {
              const Icon = feature.icon
              const isPlum = index % 2 === 1
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.5, delay: index * 0.06, ease: 'easeOut' }}
                  className="flex flex-col gap-4 rounded-2xl border border-navy-100 p-6 transition-all hover:-translate-y-1 hover:shadow-card"
                >
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl bg-navy-900 ${
                      isPlum ? 'text-plum-400' : 'text-gold-400'
                    }`}
                  >
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-bold text-navy-950">{feature.title}</h3>
                  <p className="text-sm text-navy-600">{feature.description}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Odoo modules detail */}
      <section className="bg-navy-50 py-24">
        <div className="container-page flex flex-col gap-14">
          <SectionHeading
            eyebrow="Modules We Implement"
            title="Every core business function, natively connected"
            description="We configure and customize the Odoo modules your business actually needs — each one integrated out of the box with the rest of the suite."
          />
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {odooModules.map((module, index) => {
              const Icon = module.icon
              const isPlum = index % 3 === 1
              return (
                <motion.div
                  key={module.name}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.5, delay: (index % 6) * 0.06, ease: 'easeOut' }}
                  className="flex flex-col gap-4 rounded-2xl border border-navy-100 bg-white p-6 shadow-soft"
                >
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl bg-navy-900 ${
                      isPlum ? 'text-plum-400' : 'text-gold-400'
                    }`}
                  >
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-bold text-navy-950">{module.name}</h3>
                  <p className="text-sm text-navy-600">{module.description}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Service offerings: implementation, customization, migration, support */}
      <section className="bg-white py-24">
        <div className="container-page flex flex-col gap-14">
          <SectionHeading
            eyebrow="Our Odoo Services"
            title="Implementation, customization, migration & support"
            description="Whether you're starting fresh, extending an existing instance, or migrating off a legacy system, we cover the full Odoo lifecycle."
          />
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {odooServiceOfferings.map((offering, index) => {
              const Icon = offering.icon
              return (
                <motion.div
                  key={offering.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.5, delay: index * 0.06, ease: 'easeOut' }}
                  className="flex flex-col gap-4 rounded-2xl border border-navy-100 p-6 transition-all hover:-translate-y-1 hover:shadow-card"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-50 text-navy-800">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-bold text-navy-950">{offering.title}</h3>
                  <p className="text-sm text-navy-600">{offering.description}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Implementation process */}
      <section className="relative overflow-hidden bg-navy-950 py-24">
        <div className="absolute inset-0 bg-grid-pattern bg-[size:44px_44px]" aria-hidden="true" />
        <div className="container-page relative flex flex-col gap-14">
          <SectionHeading
            eyebrow="How We Work"
            title="A proven implementation process"
            description="Every Odoo engagement follows a structured process designed to minimize risk and keep your business running throughout the transition."
            dark
          />
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {odooProcess.map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: index * 0.06, ease: 'easeOut' }}
                className="flex flex-col gap-3 rounded-2xl bg-white/5 p-6 backdrop-blur"
              >
                <span className="font-display text-3xl font-extrabold text-gold-400">{step.step}</span>
                <h3 className="text-lg font-bold text-white">{step.title}</h3>
                <p className="text-sm text-navy-200">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why partner with us */}
      <section className="bg-white py-24">
        <div className="container-page flex flex-col gap-14">
          <SectionHeading
            eyebrow="Why Partner With Us"
            title="Odoo expertise, delivered with real accountability"
            description="Plenty of firms can install Odoo. Fewer can configure it to fit a business precisely, price it fairly, and stay on to support it as your needs evolve."
          />

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {partnershipPillars.map((pillar, index) => {
              const Icon = pillar.icon
              const isPlum = index % 2 === 1
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.5, delay: (index % 2) * 0.08, ease: 'easeOut' }}
                  className="flex h-full flex-col gap-5 rounded-3xl border border-navy-100 bg-navy-50 p-8 transition-shadow hover:shadow-card"
                >
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl bg-navy-900 ${
                      isPlum ? 'text-plum-400' : 'text-gold-400'
                    }`}
                  >
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>

                  <h3 className="text-xl font-bold text-navy-950">{pillar.title}</h3>

                  {pillar.intro && <p className="text-sm text-navy-600">{pillar.intro}</p>}

                  <ul className="flex flex-1 flex-col gap-2.5">
                    {pillar.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-navy-800">
                        <CheckCircle2
                          className={`mt-0.5 h-4 w-4 shrink-0 ${isPlum ? 'text-plum-500' : 'text-gold-600'}`}
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="border-t border-navy-200/60 pt-4 text-sm font-medium text-navy-700">
                    {pillar.outro}
                  </p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Industries served */}
      <section className="bg-navy-50 py-24">
        <div className="container-page flex flex-col gap-14">
          <SectionHeading
            eyebrow="Industries Served"
            title="Odoo implementations across sectors"
            description="We are experts in deploying Odoo for businesses with very different operational needs — each configuration built around the industry's specific workflows."
          />
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {odooIndustries.map((industry, index) => {
              const Icon = industry.icon
              return (
                <motion.div
                  key={industry.name}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.4, delay: index * 0.05, ease: 'easeOut' }}
                  className="flex flex-col items-center gap-3 rounded-2xl border border-navy-100 bg-white p-6 text-center shadow-soft"
                >
                  <Icon className="h-7 w-7 text-navy-800" aria-hidden="true" />
                  <span className="text-sm font-semibold text-navy-900">{industry.name}</span>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      <CtaBand
        title="Ready to run your business on Odoo?"
        description="Talk to our Odoo practice about your current systems and where you want to be — no obligation, just honest scoping."
        primaryLabel="Book an Odoo Consultation"
      />
    </>
  )
}
