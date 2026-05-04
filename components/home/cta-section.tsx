'use client'

import { useRef } from 'react'
import Link from 'next/link'
import { motion, useInView } from 'framer-motion'

// Call-to-action section with background image
export function CTASection() {
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' })

  return (
    <section 
      ref={sectionRef}
      className="relative py-32 md:py-48 overflow-hidden"
    >
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1542038784456-1ea8e935640e?w=1920&q=80)',
        }}
      >
        <div className="absolute inset-0 bg-background/80" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto text-center"
        >
          <p className="text-sm uppercase tracking-[0.3em] text-gold mb-6">
            Ready to Create?
          </p>
          
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-serif text-foreground mb-8 leading-tight text-balance">
            Let&apos;s Tell Your Story Together
          </h2>
          
          <p className="text-lg text-muted-foreground mb-10 leading-relaxed">
            Whether you&apos;re planning a wedding, launching a brand, or capturing 
            life&apos;s precious moments, we&apos;re here to bring your vision to life.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact"
              className="px-10 py-4 bg-gold text-primary-foreground uppercase tracking-widest text-sm hover:bg-gold-light transition-colors"
            >
              Start Your Project
            </Link>
            <Link
              href="/portfolio"
              className="px-10 py-4 border border-foreground/30 text-foreground uppercase tracking-widest text-sm hover:border-gold hover:text-gold transition-colors"
            >
              View Portfolio
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
