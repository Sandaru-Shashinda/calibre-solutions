import { Briefcase, Calculator, Handshake, Code2, UserCog, Factory } from 'lucide-react'
import type { ExperienceArea } from '../types'

/**
 * Combined years of hands-on experience across the business areas our team
 * covers. Surfaced on the Home page band, the About page, and the Odoo
 * Partnership page — keep this list as the single source of truth.
 */
export const industryExperience: ExperienceArea[] = [
  { years: 20, area: 'ERP Consulting', icon: Briefcase },
  { years: 12, area: 'Accounting & Finance', icon: Calculator },
  { years: 10, area: 'Sales & Customer Relationships', icon: Handshake },
  { years: 7, area: 'Development & Customization', icon: Code2 },
  { years: 5, area: 'Human Resources', icon: UserCog },
  { years: 4, area: 'Logistics & Manufacturing', icon: Factory },
]
