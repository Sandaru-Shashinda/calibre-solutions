import { motion } from 'framer-motion'
import { ShieldCheck, Sparkles } from 'lucide-react'
import { Button } from '../../components/Button'
import { Badge } from '../../components/Badge'

/** Home page hero — headline, subtext, and primary CTAs. */
export function Hero() {
  return (
    <section className="relative overflow-hidden bg-navy-950">
      {/* Decorative grid + glow background */}
      <div className="absolute inset-0 bg-grid-pattern bg-[size:44px_44px]" aria-hidden="true" />
      <div
        className="absolute -top-40 right-0 h-[32rem] w-[32rem] rounded-full bg-gold-500/10 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-32 -left-32 h-[28rem] w-[28rem] rounded-full bg-navy-600/30 blur-3xl"
        aria-hidden="true"
      />

      <div className="container-page relative flex flex-col items-center gap-8 py-24 text-center sm:py-32">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <Badge className="border-gold-500/40 bg-white/5 text-gold-400 backdrop-blur">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            Official Odoo Partner
          </Badge>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: 'easeOut' }}
          className="max-w-4xl text-5xl text-white sm:text-6xl lg:text-7xl"
        >
          Expanding Your Horizons
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: 'easeOut' }}
          className="max-w-3xl text-lg text-navy-200"
        >
          Our mission is to empower businesses with exceptional digital experiences through
          tailored solutions that go beyond standard implementation. By combining innovation,
          expertise, and a unified technology platform, we help organizations streamline
          operations, unlock growth, and confidently achieve their business goals.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3, ease: 'easeOut' }}
          className="flex flex-col gap-4 sm:flex-row"
        >
          <Button to="/contact" size="lg" showArrow>
            Start Your Project
          </Button>
          <Button to="/odoo-partnership" size="lg" variant="ghost" className="border-white/20 text-white hover:border-white hover:bg-white/10">
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            Explore Odoo Partnership
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
