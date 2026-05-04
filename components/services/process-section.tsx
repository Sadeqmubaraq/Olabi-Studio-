'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

// Process steps
const steps = [
  {
    number: '01',
    title: 'Consultation',
    description: 'We start with a detailed consultation to understand your vision, goals, and creative direction.',
  },
  {
    number: '02',
    title: 'Planning',
    description: 'Our team develops a comprehensive plan including location scouting, mood boards, and scheduling.',
  },
  {
    number: '03',
    title: 'Production',
    description: 'The shoot day arrives! Our professional team captures your vision with precision and creativity.',
  },
  {
    number: '04',
    title: 'Delivery',
    description: 'We carefully edit and deliver your final images or video through a beautiful online gallery.',
  },
]

// Process section showing our workflow
export function ProcessSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' })

  return (
    <section ref={sectionRef} className="py-24 md:py-32 bg-card">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <p className="text-sm uppercase tracking-[0.3em] text-gold mb-4">
            How We Work
          </p>
          <h2 className="text-3xl md:text-5xl font-serif text-foreground mb-6">
            Our Process
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            A streamlined process designed to bring your creative vision to life 
            with minimal stress and maximum results.
          </p>
        </motion.div>

        {/* Process Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 + index * 0.1 }}
              className="relative"
            >
              {/* Connecting line for desktop */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 left-full w-full h-px bg-border -translate-y-1/2 z-0" />
              )}
              
              <div className="relative z-10">
                <span className="text-5xl md:text-6xl font-serif text-gold/20 mb-4 block">
                  {step.number}
                </span>
                <h3 className="text-xl font-serif text-foreground mb-3">
                  {step.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
