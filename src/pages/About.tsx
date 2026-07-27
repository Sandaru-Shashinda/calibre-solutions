import { motion } from 'framer-motion'
import { Target, Eye, Users } from 'lucide-react'
import { SectionHeading } from '../components/SectionHeading'
import { CtaBand } from '../components/CtaBand'
import { PageMeta } from '../components/PageMeta'
import { values, teamPlaceholder, companyMission, companyVision } from '../data/company'
import { industryExperience } from '../data/experience'
import { AnimatedCounter } from '../components/AnimatedCounter'
import { PageHero } from '../components/PageHero'

export default function About() {
  return (
    <>
      <PageMeta
        title="About Us — Calibre Software Solutions"
        description="Learn about Calibre Software Solutions' story, mission, vision, and the values that guide how we build software for our clients."
      />

      <PageHero
        eyebrow="About Calibre"
        title="Engineers and strategists, working as one team"
        description="Calibre Software Solutions was founded to close the gap between ambitious business goals and the software built to support them."
      />

      {/* Company story */}
      <section className="bg-white py-24">
        <div className="container-page grid grid-cols-1 gap-14 lg:grid-cols-2 lg:items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="flex flex-col gap-5"
          >
            <span className="text-xs font-bold uppercase tracking-widest text-gold-600">Our Story</span>
            <h2 className="text-3xl text-navy-950 sm:text-4xl">
              Built by engineers who were tired of software that didn't fit
            </h2>
            <p className="text-navy-600">
              Calibre started with a simple observation: most businesses were paying for
              software that forced them to change how they worked, instead of software built
              around how they already operated. We set out to build a firm that treats
              every engagement as a genuine partnership — one where the solution is shaped
              by the client's reality, not a vendor's template.
            </p>
            <p className="text-navy-600">
              That approach led us naturally to Odoo. As an open, modular ERP platform, it
              gives us the flexibility to build systems tailored to each client while
              avoiding the cost and lock-in of fully custom platforms. Today, Odoo
              implementation sits alongside our custom software, web, and mobile practices
              as the core of what we do.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
            className="grid grid-cols-2 gap-4"
          >
            {[
              { label: 'Founded on the principle of', value: 'Partnership over vendorship' },
              { label: 'Core specialization', value: 'Odoo ERP delivery' },
              { label: 'Approach', value: 'Collaborative & transparent' },
              { label: 'Focus', value: 'Measurable business outcomes' },
            ].map((item) => (
              <div
                key={item.label}
                className="flex flex-col gap-2 rounded-2xl border border-navy-100 bg-navy-50 p-6"
              >
                <span className="text-xs font-semibold uppercase tracking-wide text-navy-500">
                  {item.label}
                </span>
                <span className="text-base font-bold text-navy-950">{item.value}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Mission & vision */}
      <section className="bg-navy-50 py-24">
        <div className="container-page grid grid-cols-1 gap-6 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="flex flex-col gap-4 rounded-2xl border border-navy-100 bg-white p-8 shadow-soft"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-900 text-gold-400">
              <Target className="h-6 w-6" aria-hidden="true" />
            </div>
            <h3 className="text-2xl text-navy-950">Our Mission</h3>
            <p className="text-navy-600">{companyMission}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: 0.1, ease: 'easeOut' }}
            className="flex flex-col gap-4 rounded-2xl border border-navy-100 bg-white p-8 shadow-soft"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-900 text-gold-400">
              <Eye className="h-6 w-6" aria-hidden="true" />
            </div>
            <h3 className="text-2xl text-navy-950">Our Vision</h3>
            <p className="text-navy-600">{companyVision}</p>
          </motion.div>
        </div>
      </section>

      {/* Combined industry experience */}
      <section className="relative overflow-hidden bg-navy-950 py-24">
        <div className="absolute inset-0 bg-grid-pattern bg-[size:44px_44px]" aria-hidden="true" />
        <div className="container-page relative flex flex-col gap-14">
          <SectionHeading
            eyebrow="Combined Industry Experience"
            title="Experience that spans every function of your business"
            description="Our consultants and engineers bring decades of combined, hands-on experience across the disciplines an ERP and software partner has to genuinely understand."
            dark
          />
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {industryExperience.map((item, index) => {
              const Icon = item.icon
              const isPlum = index % 3 === 1
              return (
                <motion.div
                  key={item.area}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.5, delay: index * 0.06, ease: 'easeOut' }}
                  className="flex items-center gap-5 rounded-2xl bg-white/5 p-6 backdrop-blur"
                >
                  <span
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10 ${
                      isPlum ? 'text-plum-300' : 'text-gold-400'
                    }`}
                  >
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <div className="flex flex-col">
                    <span className="font-display text-3xl font-extrabold text-white">
                      <AnimatedCounter value={item.years} suffix="+" />
                    </span>
                    <span className="text-sm text-navy-200">Years in {item.area}</span>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-white py-24">
        <div className="container-page flex flex-col gap-14">
          <SectionHeading eyebrow="What We Stand For" title="The values behind every engagement" />
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: index * 0.06, ease: 'easeOut' }}
                className="rounded-2xl border border-navy-100 p-6"
              >
                <h3 className="text-lg font-bold text-navy-950">{value.title}</h3>
                <p className="mt-2 text-sm text-navy-600">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team placeholder */}
      <section className="bg-navy-50 py-24">
        <div className="container-page flex flex-col gap-14">
          <SectionHeading
            eyebrow="Our Team"
            title="A cross-functional team behind every delivery"
            description="Every engagement is backed by dedicated strategy, engineering, Odoo, and design practices working in lockstep."
          />
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {teamPlaceholder.map((team, index) => (
              <motion.div
                key={team.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: index * 0.06, ease: 'easeOut' }}
                className="flex flex-col items-center gap-3 rounded-2xl border border-navy-100 bg-white p-8 text-center shadow-soft"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-navy-900 text-gold-400">
                  <Users className="h-7 w-7" aria-hidden="true" />
                </div>
                <h3 className="text-base font-bold text-navy-950">{team.name}</h3>
                <p className="text-sm text-navy-500">{team.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Let's build a partnership, not just a project"
        description="Reach out to talk through your goals — we'll tell you honestly whether we're the right fit."
      />
    </>
  )
}
