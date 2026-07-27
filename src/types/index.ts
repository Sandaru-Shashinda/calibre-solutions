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

/** A business area with the team's combined years of experience in it. */
export interface ExperienceArea {
  /** Combined years of experience, rendered as `{years}+`. */
  years: number
  /** Business area name, e.g. "Accounting & Finance". */
  area: string
  icon: LucideIcon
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
