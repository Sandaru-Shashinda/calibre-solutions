import { Hero } from '../sections/home/Hero'
import { ServicesOverview } from '../sections/home/ServicesOverview'
import { OdooHighlight } from '../sections/home/OdooHighlight'
import { WhyChooseUs } from '../sections/home/WhyChooseUs'
import { ExperienceBand } from '../sections/home/ExperienceBand'
import { CtaBand } from '../components/CtaBand'
import { PageMeta } from '../components/PageMeta'

export default function Home() {
  return (
    <>
      <PageMeta
        title="Calibre Software Solutions — Enterprise Software & Odoo ERP Experts"
        description="Calibre Software Solutions builds enterprise software, web and mobile products, and delivers full-cycle Odoo ERP implementations as an official Odoo partner."
      />
      <Hero />
      <ExperienceBand />
      <ServicesOverview />
      <OdooHighlight />
      <WhyChooseUs />
      <CtaBand
        title="Ready to build something your business can rely on?"
        description="Tell us about your project and we'll respond within one business day with next steps."
      />
    </>
  )
}
