import { Link } from 'react-router-dom'
import { Mail, MapPin, Phone, ShieldCheck } from 'lucide-react'
import { Logo } from '../components/Logo'
import { navLinks } from '../data/navigation'
import { services } from '../data/services'
import { companyInfo, socialLinks } from '../data/company'

// Flagship (Odoo) always shown, then fill up to 6 with the rest in order.
const footerServices = [
  ...services.filter((service) => service.flagship),
  ...services.filter((service) => !service.flagship),
].slice(0, 6)

/** Site-wide footer with company info, quick links, services, and social icons. */
export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-navy-950 text-navy-200">
      <div className="container-page py-16">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* Company info */}
          <div className="flex flex-col gap-4 lg:col-span-1">
            <Logo dark />
            <p className="text-sm font-semibold leading-relaxed text-navy-200">
              {companyInfo.tagline}
            </p>
            <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-gold-500/30 bg-gold-500/10 px-3 py-1 text-xs font-semibold text-gold-400">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              Official Odoo Partner
            </span>
            <div className="flex gap-3 pt-1">
              {socialLinks.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-navy-800 text-navy-300 transition-colors hover:border-gold-500 hover:text-gold-400"
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <nav aria-label="Quick links">
            <h3 className="text-sm font-bold uppercase tracking-wide text-white">Quick Links</h3>
            <ul className="mt-4 flex flex-col gap-2.5">
              {navLinks.map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="text-sm text-navy-300 transition-colors hover:text-gold-400">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Services */}
          <nav aria-label="Services">
            <h3 className="text-sm font-bold uppercase tracking-wide text-white">Services</h3>
            <ul className="mt-4 flex flex-col gap-2.5">
              {footerServices.map((service) => (
                <li key={service.slug}>
                  <Link
                    to={`/services#${service.slug}`}
                    className="text-sm text-navy-300 transition-colors hover:text-gold-400"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wide text-white">Contact</h3>
            <ul className="mt-4 flex flex-col gap-3">
              <li className="flex items-start gap-2.5 text-sm text-navy-300">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" aria-hidden="true" />
                {companyInfo.address}
              </li>
              <li className="flex items-center gap-2.5 text-sm text-navy-300">
                <Phone className="h-4 w-4 shrink-0 text-gold-400" aria-hidden="true" />
                <a href={`tel:${companyInfo.phone.replace(/[^\d+]/g, '')}`} className="hover:text-gold-400">
                  {companyInfo.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5 text-sm text-navy-300">
                <Mail className="h-4 w-4 shrink-0 text-gold-400" aria-hidden="true" />
                <a href={`mailto:${companyInfo.email}`} className="hover:text-gold-400">
                  {companyInfo.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-navy-800 pt-8 sm:flex-row">
          <p className="text-xs text-navy-400">
            &copy; {year} {companyInfo.name}. All rights reserved.
          </p>
          <p className="text-xs text-navy-400">Built with React, Vite &amp; Tailwind CSS.</p>
        </div>
      </div>
    </footer>
  )
}
