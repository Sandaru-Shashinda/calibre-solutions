import {
  Building2,
  Globe,
  Smartphone,
  FlaskConical,
  Compass,
  Rocket,
  Boxes,
  Users,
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
    slug: 'research-and-development',
    title: 'Research and Development',
    description: 'Driving innovation through continuous exploration and development.',
    longDescription:
      'Our R&D team explores emerging technologies and validates new product ideas through rapid prototyping, giving you a low-risk path to test what is next for your business.',
    icon: FlaskConical,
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
    slug: 'it-strategic-consultancy',
    title: 'IT Strategic Consultancy',
    description: 'Strategic guidance for leveraging technology to achieve your business goals.',
    longDescription:
      'We work alongside your leadership team to build a technology roadmap that aligns IT investment with business outcomes — covering architecture, tooling, security, and team structure.',
    icon: Compass,
  },
  {
    slug: 'incubation',
    title: 'Incubation',
    description: 'Nurturing ideas and fostering growth for a thriving future.',
    longDescription:
      'From concept to MVP, we partner with founders and internal innovation teams to turn early-stage ideas into fundable, buildable products — combining strategy, design, and engineering.',
    icon: Rocket,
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
  {
    slug: 'build-your-engineering-team',
    title: 'Build Your Engineering Team',
    description: 'Bringing top-notch talent onboard to accelerate project delivery.',
    longDescription:
      'Need to scale fast? We embed vetted engineers, designers, and project managers directly into your team — or assemble a dedicated squad to own delivery end-to-end.',
    icon: Users,
  },
]
