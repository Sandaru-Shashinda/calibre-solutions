import { motion } from 'framer-motion'
import { Quote } from 'lucide-react'
import { testimonials } from '../../data/testimonials'
import { SectionHeading } from '../../components/SectionHeading'

/** Client testimonials — placeholder quotes styled as real, attributed proof points. */
export function TestimonialsSection() {
  return (
    <section className="bg-navy-50 py-24">
      <div className="container-page flex flex-col gap-14">
        <SectionHeading
          eyebrow="Client Voices"
          title="Trusted by teams who need software that works"
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <motion.figure
              key={testimonial.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: index * 0.08, ease: 'easeOut' }}
              className="flex flex-col gap-6 rounded-2xl border border-navy-100 bg-white p-7 shadow-soft"
            >
              <Quote className="h-8 w-8 text-gold-500" aria-hidden="true" />
              <blockquote className="flex-1 text-navy-700">"{testimonial.quote}"</blockquote>
              <figcaption className="flex items-center gap-3 border-t border-navy-100 pt-5">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-navy-900 text-sm font-bold text-gold-400">
                  {testimonial.initials}
                </span>
                <div>
                  <div className="text-sm font-bold text-navy-950">{testimonial.name}</div>
                  <div className="text-xs text-navy-500">
                    {testimonial.role}, {testimonial.company}
                  </div>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  )
}
