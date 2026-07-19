import { Mail, MapPin, Phone, Clock } from 'lucide-react'
import { PageHero } from '../components/PageHero'
import { PageMeta } from '../components/PageMeta'
import { ContactForm } from '../sections/contact/ContactForm'
import { companyInfo } from '../data/company'

const contactDetails = [
  { icon: MapPin, label: 'Office', value: companyInfo.address },
  { icon: Phone, label: 'Phone', value: companyInfo.phone, href: `tel:${companyInfo.phone.replace(/[^\d+]/g, '')}` },
  { icon: Mail, label: 'Email', value: companyInfo.email, href: `mailto:${companyInfo.email}` },
  { icon: Clock, label: 'Business Hours', value: 'Mon – Fri, 9:00 AM – 6:00 PM CT' },
]

export default function Contact() {
  return (
    <>
      <PageMeta
        title="Contact Us — Calibre Software Solutions"
        description="Get in touch with Calibre Software Solutions to discuss enterprise software, web and mobile development, or Odoo ERP implementation for your business."
      />

      <PageHero
        eyebrow="Get In Touch"
        title="Let's talk about your project"
        description="Whether you have a scoped brief or just a problem worth solving, we'd like to hear about it. Fill out the form and we'll respond within one business day."
      />

      <section className="bg-white py-24">
        <div className="container-page grid grid-cols-1 gap-12 lg:grid-cols-5">
          {/* Form */}
          <div className="rounded-3xl border border-navy-100 bg-white p-8 shadow-soft lg:col-span-3 sm:p-10">
            <h2 className="text-2xl text-navy-950">Send us a message</h2>
            <p className="mt-2 text-sm text-navy-500">
              Fields marked are required — we'll never share your details with third parties.
            </p>
            <div className="mt-8">
              <ContactForm />
            </div>
          </div>

          {/* Company info + map */}
          <div className="flex flex-col gap-8 lg:col-span-2">
            <div className="rounded-3xl border border-navy-100 bg-navy-50 p-8">
              <h2 className="text-lg font-bold text-navy-950">Company Information</h2>
              <ul className="mt-6 flex flex-col gap-5">
                {contactDetails.map((detail) => {
                  const Icon = detail.icon
                  return (
                    <li key={detail.label} className="flex items-start gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-navy-900 text-gold-400">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <div className="text-xs font-semibold uppercase tracking-wide text-navy-500">
                          {detail.label}
                        </div>
                        {detail.href ? (
                          <a href={detail.href} className="text-sm font-medium text-navy-900 hover:text-gold-600">
                            {detail.value}
                          </a>
                        ) : (
                          <div className="text-sm font-medium text-navy-900">{detail.value}</div>
                        )}
                      </div>
                    </li>
                  )
                })}
              </ul>
            </div>

            {/* Map placeholder */}
            <div
              className="flex h-64 flex-col items-center justify-center gap-2 rounded-3xl border border-navy-100 bg-navy-100 text-navy-500"
              role="img"
              aria-label={`Map showing the location of our office at ${companyInfo.address}`}
            >
              <MapPin className="h-8 w-8" aria-hidden="true" />
              <span className="text-sm font-medium">Map preview unavailable</span>
              <span className="text-xs">{companyInfo.address}</span>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
