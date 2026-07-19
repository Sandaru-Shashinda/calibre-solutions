import type { LucideIcon } from 'lucide-react'

export interface NavLink {
  label: string
  path: string
}

export interface Service {
  slug: string
  title: string
  description: string
  longDescription: string
  icon: LucideIcon
  flagship?: boolean
}

export interface WhyChooseUsItem {
  title: string
  description: string
  icon: LucideIcon
}

export interface Testimonial {
  name: string
  role: string
  company: string
  quote: string
  initials: string
}

export interface Stat {
  label: string
  value: number
  suffix: string
}

export interface OdooModule {
  name: string
  description: string
  icon: LucideIcon
}

export interface OdooProcessStep {
  step: string
  title: string
  description: string
}

export interface Industry {
  name: string
  icon: LucideIcon
}

export interface SocialLink {
  label: string
  href: string
  icon: LucideIcon
}
