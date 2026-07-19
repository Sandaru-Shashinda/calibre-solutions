import {
  Users2,
  Calculator,
  Warehouse,
  UserCog,
  ShoppingCart,
  Factory,
  Store,
  Search,
  PenTool,
  Wrench,
  Rocket,
  LifeBuoy,
  Landmark,
  Truck,
  Stethoscope,
  UtensilsCrossed,
  GraduationCap,
  ShoppingBag,
  ClipboardList,
  ShoppingBasket,
  MonitorSmartphone,
  Headset,
  Megaphone,
  ClipboardCheck,
  Repeat,
  FileText,
  Blocks,
  RefreshCw,
  Zap,
  ShieldCheck,
} from 'lucide-react'
import type { OdooModule, OdooProcessStep, Industry, WhyChooseUsItem } from '../types'

export const odooModules: OdooModule[] = [
  {
    name: 'CRM',
    description: 'Track leads, manage pipelines, and close deals with a fully configurable sales workflow.',
    icon: Users2,
  },
  {
    name: 'Accounting',
    description: 'Real-time financial reporting, invoicing, and multi-currency accounting built for compliance.',
    icon: Calculator,
  },
  {
    name: 'Inventory',
    description: 'Warehouse management with barcode scanning, multi-location stock, and automated replenishment.',
    icon: Warehouse,
  },
  {
    name: 'HR',
    description: 'Employee records, recruitment, time off, and appraisals in one connected people platform.',
    icon: UserCog,
  },
  {
    name: 'Sales',
    description: 'Quotes, orders, and contracts with e-signature and automated upselling built in.',
    icon: ShoppingCart,
  },
  {
    name: 'Manufacturing',
    description: 'Bills of materials, work orders, and shop-floor control for lean, traceable production.',
    icon: Factory,
  },
  {
    name: 'eCommerce',
    description: 'A storefront natively connected to inventory, accounting, and CRM — no sync layer required.',
    icon: Store,
  },
  {
    name: 'Project',
    description: 'Plan, track, and bill project work with timesheets, task boards, and profitability reporting.',
    icon: ClipboardList,
  },
  {
    name: 'Purchase',
    description: 'Automate purchase orders, vendor pricing, and replenishment tied directly to inventory levels.',
    icon: ShoppingBasket,
  },
  {
    name: 'Point of Sale',
    description: 'A fast, offline-capable POS that syncs sales, stock, and accounting in real time.',
    icon: MonitorSmartphone,
  },
  {
    name: 'Helpdesk',
    description: 'Ticketing, SLAs, and customer support workflows connected to sales and project history.',
    icon: Headset,
  },
  {
    name: 'Marketing Automation',
    description: 'Build multi-step campaigns and email flows driven by real CRM and sales data.',
    icon: Megaphone,
  },
  {
    name: 'Quality',
    description: 'Quality control checkpoints and alerts built directly into manufacturing and inventory flows.',
    icon: ClipboardCheck,
  },
  {
    name: 'Subscriptions',
    description: 'Recurring billing, contract renewals, and churn tracking for subscription-based revenue.',
    icon: Repeat,
  },
  {
    name: 'Documents',
    description: 'Centralized document management with approval workflows and automated e-signature requests.',
    icon: FileText,
  },
]

export const odooKeyFeatures: WhyChooseUsItem[] = [
  {
    title: 'Truly Modular',
    description: 'Deploy only the apps you need today and activate more as you grow — no rip-and-replace required.',
    icon: Blocks,
  },
  {
    title: 'Single Source of Truth',
    description: 'Every module shares one database, so sales, stock, and finance are always in sync in real time.',
    icon: RefreshCw,
  },
  {
    title: 'Fast to Deploy',
    description: 'Standard modules configure in weeks, not months, thanks to Odoo\'s mature, pre-built application suite.',
    icon: Zap,
  },
  {
    title: 'Open & Extensible',
    description: 'Built on an open framework, so custom development stays maintainable and upgrade-safe over time.',
    icon: ShieldCheck,
  },
]

export const odooProcess: OdooProcessStep[] = [
  {
    step: '01',
    title: 'Discovery & Scoping',
    description:
      'We map your current processes, identify gaps, and define the modules and customizations needed for a system that fits your business, not the other way around.',
  },
  {
    step: '02',
    title: 'Solution Design',
    description:
      'Our architects design your data model, integrations, and workflows, producing a clear implementation blueprint before a single line of configuration begins.',
  },
  {
    step: '03',
    title: 'Configuration & Customization',
    description:
      'We configure standard Odoo modules and build custom apps where needed, keeping close to core to protect your upgrade path.',
  },
  {
    step: '04',
    title: 'Data Migration',
    description:
      'Clean, validated migration from your legacy systems — spreadsheets, older ERPs, or bespoke software — with full reconciliation before go-live.',
  },
  {
    step: '05',
    title: 'Training & Go-Live',
    description:
      'Hands-on training for your team paired with a phased rollout plan that minimizes disruption to daily operations.',
  },
  {
    step: '06',
    title: 'Ongoing Support',
    description:
      'Post-launch monitoring, version upgrades, and a support desk that knows your configuration — not a generic ticket queue.',
  },
]

export const odooIndustries: Industry[] = [
  { name: 'Retail & eCommerce', icon: ShoppingBag },
  { name: 'Manufacturing', icon: Factory },
  { name: 'Logistics & Distribution', icon: Truck },
  { name: 'Healthcare', icon: Stethoscope },
  { name: 'Hospitality & Food Service', icon: UtensilsCrossed },
  { name: 'Professional Services', icon: Landmark },
  { name: 'Education', icon: GraduationCap },
  { name: 'Wholesale Trade', icon: Warehouse },
]

export const odooServiceOfferings: WhyChooseUsItem[] = [
  {
    title: 'Implementation',
    description:
      'Full-cycle Odoo deployments from discovery to go-live, configured around the way your teams actually work.',
    icon: Rocket,
  },
  {
    title: 'Customization',
    description:
      'Custom modules, workflows, and reports built on Odoo\'s framework to cover the gaps standard apps leave behind.',
    icon: PenTool,
  },
  {
    title: 'Migration',
    description:
      'Version upgrades and migrations from legacy ERPs or earlier Odoo releases, with zero data loss and minimal downtime.',
    icon: Wrench,
  },
  {
    title: 'Integration',
    description:
      'Connect Odoo to your existing stack — payment gateways, shipping carriers, marketplaces, and internal tools.',
    icon: Search,
  },
  {
    title: 'Support & Maintenance',
    description:
      'Ongoing technical support, performance tuning, and version upgrades from a team that knows your instance.',
    icon: LifeBuoy,
  },
]
