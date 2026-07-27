import { Linkedin, Twitter, Facebook, Instagram } from 'lucide-react'
import type { SocialLink } from '../types'

export const companyInfo = {
  name: 'Calibre Software Solutions',
  shortName: 'CSS',
  tagline: 'Expanding Your Horizons',
  email: 'company@calibresolutions.tech',
  phone: '+94 77 492 4278',
  address: '342/2/1, Rukattanagahawatta Rd, Himbutana, Mulleriyawa New Town',
  businessHours: '24/7',
}

/** Mission statement — used on the Home hero and the About page. */
export const companyMission =
  'To empower businesses with exceptional digital experiences through tailored solutions that go beyond standard implementation. By combining innovation, expertise, and a unified technology platform, we help organizations streamline operations, unlock growth, and confidently achieve their business goals.'

/** Vision statement — used on the About page. */
export const companyVision =
  'To expand the horizons of businesses by delivering innovative technology, strategic expertise, and transformative solutions that create lasting value and shape a smarter future.'

export const socialLinks: SocialLink[] = [
  { label: 'LinkedIn', href: 'https://linkedin.com', icon: Linkedin },
  { label: 'Twitter', href: 'https://twitter.com', icon: Twitter },
  { label: 'Facebook', href: 'https://facebook.com', icon: Facebook },
  { label: 'Instagram', href: 'https://instagram.com', icon: Instagram },
]

export const values = [
  {
    title: 'Integrity',
    description: 'We give honest technical advice, even when it means recommending a smaller scope.',
  },
  {
    title: 'Craftsmanship',
    description: 'We hold our code, design, and delivery to a standard we would sign our name to.',
  },
  {
    title: 'Partnership',
    description: 'We measure success by our clients\' outcomes, not just by contracts closed.',
  },
  {
    title: 'Curiosity',
    description: 'We invest in new tools and techniques so our clients never fall behind.',
  },
]

export const teamPlaceholder = [
  { name: 'Executive Leadership', role: 'Strategy & Client Partnerships' },
  { name: 'Engineering', role: 'Platform, Web, and Mobile Delivery' },
  { name: 'Odoo Practice', role: 'ERP Implementation & Support' },
  { name: 'Design', role: 'Product & Brand Experience' },
]
