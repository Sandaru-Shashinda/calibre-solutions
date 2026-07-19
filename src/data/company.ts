import { Linkedin, Twitter, Facebook, Instagram } from 'lucide-react'
import type { SocialLink } from '../types'

export const companyInfo = {
  name: 'Calibre Software Solutions',
  shortName: 'Calibre',
  tagline: 'Engineering software that moves business forward.',
  email: 'hello@calibresoftware.com',
  phone: '+1 (555) 018-2947',
  address: '221 Meridian Avenue, Suite 400, Austin, TX 78701',
}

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
