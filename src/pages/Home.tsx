import { Hero } from '../sections/home/Hero'
import { ServicesOverview } from '../sections/home/ServicesOverview'
import { OdooHighlight } from '../sections/home/OdooHighlight'
import { WhyChooseUs } from '../sections/home/WhyChooseUs'
import { StatsBand } from '../sections/home/StatsBand'
import { TestimonialsSection } from '../sections/home/TestimonialsSection'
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
      <StatsBand />
      <ServicesOverview />
      <OdooHighlight />
      <WhyChooseUs />
      <TestimonialsSection />
      <CtaBand
        title="Ready to build something your business can rely on?"
        description="Tell us about your project and we'll respond within one business day with next steps."
      />
    </>
  )
}
