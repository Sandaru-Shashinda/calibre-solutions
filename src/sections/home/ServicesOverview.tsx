import { services } from '../../data/services'
import { SectionHeading } from '../../components/SectionHeading'
import { ServiceCard } from '../../components/ServiceCard'
import { Button } from '../../components/Button'

/** Home page services grid — surfaces all offerings with a link through to the full Services page. */
export function ServicesOverview() {
  return (
    <section className="bg-white py-24">
      <div className="container-page flex flex-col gap-14">
        <SectionHeading
          eyebrow="What We Do"
          title="Full-stack software expertise, under one roof"
          description="From custom enterprise platforms to flagship Odoo ERP delivery, our teams cover the full lifecycle of your software — strategy, design, build, and support."
        />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <ServiceCard key={service.slug} service={service} index={index} />
          ))}
        </div>

        <div className="flex justify-center">
          <Button to="/services" variant="secondary" showArrow>
            View All Services
          </Button>
        </div>
      </div>
    </section>
  )
}
