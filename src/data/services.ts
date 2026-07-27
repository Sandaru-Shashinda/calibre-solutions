import {
  Building2,
  Globe,
  Smartphone,
  Puzzle,
  Workflow,
  Compass,
  Boxes,
  BrainCircuit,
} from 'lucide-react'
import type { Service } from '../types'

export const services: Service[] = [
  {
    slug: 'enterprise-software-solutions',
    title: 'Enterprise Software Solutions',
    description: 'Tailored solutions to elevate business efficiency and productivity.',
    longDescription:
      'We design and build custom enterprise software that fits the way your organization actually works — streamlining operations, connecting disparate systems, and giving your teams the tools to move faster with fewer errors.',
    icon: Building2,
  },
  {
    slug: 'website-design-development',
    title: 'Website Design and Development',
    description: 'Crafting captivating online experiences that resonate with your audience.',
    longDescription:
      'From brand-led marketing sites to complex web applications, our designers and engineers craft fast, accessible, conversion-focused websites that represent your business at its best.',
    icon: Globe,
  },
  {
    slug: 'mobile-application-development',
    title: 'Mobile Application Development',
    description: 'Empowering your business with cutting-edge mobile applications.',
    longDescription:
      'We build native and cross-platform mobile apps that feel fast, look polished, and scale with your user base — from first prototype through to App Store and Play Store launch.',
    icon: Smartphone,
  },
  {
    slug: 'customized-software-solution',
    title: 'Customized Software Solution',
    description: 'Software shaped around your processes instead of the other way around.',
    longDescription:
      'When off-the-shelf products only get you part of the way, we build the missing pieces — custom modules, internal tools, integrations, and reporting designed around your exact processes, and maintained so they keep fitting as your business changes.',
    icon: Puzzle,
  },
  {
    slug: 'workflow-automation-and-designing',
    title: 'Workflow Automation and Designing',
    description: 'Mapping, redesigning, and automating the processes that slow your team down.',
    longDescription:
      'We map how work moves through your business today, redesign the steps that create delays or duplicate effort, and automate the rest — approvals, handovers, notifications, and reporting — so your team spends its time on decisions rather than data entry.',
    icon: Workflow,
  },
  {
    slug: 'ai-services',
    title: 'AI Services',
    description: 'Practical AI features and automation that create measurable business value.',
    longDescription:
      'From intelligent process automation to custom copilots, predictive analytics, and LLM-powered features embedded in your existing products, our AI practice builds solutions grounded in real business problems, not hype.',
    icon: BrainCircuit,
  },
  {
    slug: 'it-consultancy',
    title: 'IT Consultancy',
    description: 'Practical guidance on the technology decisions that shape your business.',
    longDescription:
      'We work alongside your leadership team to build a technology roadmap that aligns IT investment with business outcomes — covering architecture, tooling, security, and team structure, with honest advice on what to build, what to buy, and what to leave alone.',
    icon: Compass,
  },
  {
    slug: 'odoo-erp-solutions',
    title: 'Odoo ERP Solutions',
    description: 'Odoo implementation, customization, and integration — our flagship offering.',
    longDescription:
      'As an official Odoo partner, we deliver end-to-end ERP implementations, custom module development, third-party integrations, and ongoing support across the full Odoo suite.',
    icon: Boxes,
    flagship: true,
  },
]
